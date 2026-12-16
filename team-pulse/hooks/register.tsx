import { atom, read, update } from 'claude-code'
import type { EngineInterface, Register, Timer } from 'claude-code'

import type { Frames, RoleId, Team, View } from '../types'
import {
  AGENT_FILES,
  ROLES,
  counted,
  emptyTeam,
  fileModel,
  finished,
  isHanded,
  modelLabel,
  modelled,
  project,
  pulsed,
  roleOfType,
  settled,
  spawned,
  synced,
  tokened,
  turn,
  viewKey,
} from './model'
import { SHOWN, picture } from './picture'

const PANE = 'team-pulse'
const team = atom({ plugin: 'team-pulse', key: 'team' } as const, emptyTeam())
// Each write here is a new drawing; on the desktop a new drawing reloads its
// whole frame, which shows as a blink, so it must be rare.
const view = atom({ plugin: 'team-pulse', key: 'view' } as const, project(emptyTeam(), 0))
// What the pane reads, never `team`: two stacked drawings. A new one goes into
// the drawing not shown (under the shown one, or hidden over it) and is shown
// once its frame has had time to load, so the reload is never seen.
const frames = atom({ plugin: 'team-pulse', key: 'frames' } as const, {
  a: project(emptyTeam(), 0),
  b: project(emptyTeam(), 0),
  shown: 'a',
} as Frames)
const SWAP_MS = 500
let swap: Timer | undefined

// agent id -> role, kept only for the life of this module; the engine's own
// agent list fills the gaps after a reload. Holds roles, never task content.
const roleOfAgent = new Map<string, RoleId>()

type Fn = (t: Team, now: number) => Team

// Key of the view last written; starts over on a reload, which costs one redraw.
let drawn = ''

// Test-only trace of each new drawing, on while `team-pulse-trace.on` sits next
// to the mod folder: times, roles, states and models only, never task content.
let tracePath: string | undefined
const traced: string[] = []

const trace = async ($: EngineInterface, v: View) => {
  if (!tracePath) return
  const busy = ROLES.filter(r => v.roles[r].state !== 'idle')
    .map(r => `${r}:${v.roles[r].state}${isHanded(v, r) ? '+hand' : ''}:${v.models[r] ?? ''}`)
  traced.push(`${new Date(v.at).toISOString()} ${busy.join(' ') || '-'}`)
  await $.fs.write(tracePath, traced.slice(-300).join('\n') + '\n')
}

const publish = async ($: EngineInterface, t: Team, now: number) => {
  const next = project(t, now)
  const key = viewKey(next)
  if (key === drawn) return
  drawn = key
  await update($, view, () => next)
  void trace($, next).catch(() => {})
  const f = await update($, frames, x => (x.shown === 'a' ? { ...x, b: next } : { ...x, a: next }))
  const fresh = f.shown === 'a' ? 'b' : 'a'
  swap?.cancel()
  swap = $.clock.after(SWAP_MS, () => void update($, frames, x => ({ ...x, shown: fresh })).catch(() => {}))
}

const set = async ($: EngineInterface, fn: Fn) => {
  const t = await update($, team, x => counted(fn(x, Date.now())))
  await publish($, t, Date.now())
}

// Last model each role really ran on, kept across sessions so an idle role
// can show its version ("Opus 5.5") and not just the family from its file.
const SEEN = 'models'

/** Idle labels: each agent file's model, with the version last seen for that family; one drawing for all. */
const loadModels = async ($: EngineInterface) => {
  const seen = ((await $.store.get(SEEN).catch(() => undefined)) ?? {}) as Team['models']
  const aliases = await Promise.all(
    AGENT_FILES.map(([type]) => $.fs.read(`.claude/agents/${type}.md`).then(fileModel, () => undefined)),
  )
  await set($, t =>
    AGENT_FILES.reduce((x, [, role], i) => {
      const alias = aliases[i]
      if (!alias) return x
      const label = modelLabel(alias)
      const last = seen[role]
      return modelled(x, role, last?.startsWith(`${label} `) ? last : label)
    }, t),
  )
}

const remember = async ($: EngineInterface, role: RoleId, label: string) => {
  const seen = ((await $.store.get(SEEN).catch(() => undefined)) ?? {}) as Team['models']
  if (seen[role] !== label) await $.store.set(SEEN, { ...seen, [role]: label })
}

export const register: Register = on => {
  on('session.start', async ($, e, next) => {
    await $.command.register({
      name: 'team',
      description: 'Show the team pane',
    })
    void $.ui.open({ id: PANE, title: 'Team' })
    void loadModels($).catch(() => {})
    const dir = $.plugin.root.replace(/\/[^/]+\/?$/, '')
    void $.fs
      .exists(`${dir}/team-pulse-trace.on`)
      .then(isOn => (tracePath = isOn ? `${dir}/team-pulse-trace.log` : undefined), () => {})

    $.clock.every(1500, async () => {
      try {
        const agents = await $.agent.list()
        const main = modelLabel(await $.session.model())
        await set($, (t, now) =>
          settled(
            synced(
              modelled(t, 'orchestrator', main),
              agents.map(a => ({ type: a.type, status: a.status })),
              now,
            ),
            now,
          ),
        )
      } catch {
        // the pane is decoration; never disturb the session
      }
    })

    return next(e)
  })

  on('command.run', { command: 'team' }, async $ => {
    await $.ui.open({ id: PANE, title: 'Team' })

    return { text: 'Team pane opened.' }
  })

  on('turn.start', async ($, e, next) => {
    try {
      if (!e.agentId) await set($, (t, now) => turn(t, true, now))
    } catch {}

    return next(e)
  })

  on('turn.complete', async ($, e, next) => {
    try {
      if (!e.agentId) await set($, (t, now) => turn(t, false, now))
      else {
        const role = roleOfAgent.get(e.agentId)
        if (role) await set($, (t, now) => finished(t, role, now))
      }
    } catch {}

    return next(e)
  })

  // One drawing per spawn: the role is marked now but drawn once its real
  // model is known (a failed spawn is drawn by the next tick).
  on('agent.spawn', async ($, e, next) => {
    const role = roleOfType(e.subagentType)
    try {
      if (role) await update($, team, t => spawned(t, role, Date.now()))
    } catch {}
    const result = await next(e)
    if (!role) return result
    if ('agentId' in result && result.agentId) roleOfAgent.set(result.agentId, role)
    const label = 'model' in result && result.model ? modelLabel(result.model) : undefined
    try {
      await set($, t => (label ? modelled(t, role, label) : t))
      if (label) await remember($, role, label)
    } catch {}

    return result
  })

  // A tool call is only a pulse: nothing about it is read or stored.
  on('tool.call', async ($, e, next) => {
    try {
      const role = e.agentId ? roleOfAgent.get(e.agentId) : 'orchestrator'
      if (role) await set($, (t, now) => pulsed(t, role, now))
    } catch {}

    return next(e)
  })

  // Token counts only: a step adds its usage to its role's total and makes no
  // drawing; a finished role's total reaches the drawing with its next change (`counted`).
  on('turn.step', async function* ($, e, next) {
    const result = yield* next(e)
    try {
      const role = e.agentId ? roleOfAgent.get(e.agentId) : 'orchestrator'
      if (role && result.usage) await update($, team, t => tokened(t, role, result.usage!))
    } catch {}

    return result
  })

  on('ui.render', { component: 'Pane', requestId: PANE }, async ($, e) => {
    const { Box, Svg } = $.ui.resolve(e)
    const f = await read($, frames)
    // One picture, the light pillars. It is a plain image (not the interactive frame, which keeps a fixed
    // height and draws the picture small inside it): a width wider than any pane (SHOWN) is shrunk to the
    // pane's width and the height follows the picture.
    // The column is as tall as the pane and centres the picture, and grows (the pane scrolls) when the picture is taller.
    const art = (v: View) => <Svg source={picture(v)} alt="Team at work" width={SHOWN} />

    // Fixed order, so neither frame ever moves: B is painted over A, and hidden while A is shown.
    return (
      <Box flexDirection="column" width="100%" minHeight="100%" flexGrow={1} justifyContent="center">
        <Box key="a" position="relative" width="100%">
          {art(f.a)}
          <Box key="b" position="absolute" top={0} left={0} width="100%" display={f.shown === 'b' ? 'flex' : 'none'}>
            {art(f.b)}
          </Box>
        </Box>
      </Box>
    )
  })
}
