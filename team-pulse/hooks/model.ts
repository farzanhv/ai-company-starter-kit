import type { RoleId, RoleState, Team, View } from '../types'

export const ROLES: RoleId[] = [
  'orchestrator',
  'cto',
  'developer',
  'junior',
  'designer',
  'pm',
  'advisor',
  'marketing',
  'tester',
  'ux',
]

const BY_TYPE: Record<string, RoleId> = {
  orchestrator: 'orchestrator',
  cto: 'cto',
  developer: 'developer',
  'junior-developer': 'junior',
  designer: 'designer',
  'product-manager': 'pm',
  advisor: 'advisor',
  'marketing-sales': 'marketing',
  'user-tester': 'tester',
  'ux-advisor': 'ux',
}

/** Maps an agent type (maybe `plugin:name`) to a team role; other types have none. */
export const roleOfType = (type: string | undefined): RoleId | undefined =>
  type ? BY_TYPE[type.split(':').pop()!.toLowerCase()] : undefined

/** Agent file names (`.claude/agents/<type>.md`) and their roles; the orchestrator is the session. */
export const AGENT_FILES = Object.entries(BY_TYPE).filter(([, r]) => r !== 'orchestrator')

/** `claude-opus-5-5[1m]` or `Opus 5.5` -> `Opus 5.5`; a bare alias (`opus`) -> `Opus`; anything else as given. */
export const modelLabel = (id: string): string => {
  const m = /(opus|sonnet|haiku)(?:[-\s](\d+)(?:[-.](\d{1,2})(?!\d))?)?/i.exec(id)
  if (!m) return id.replace(/[^\w .-]/g, '')
  const name = m[1][0].toUpperCase() + m[1].slice(1).toLowerCase()
  return m[2] ? `${name} ${m[2]}${m[3] ? `.${m[3]}` : ''}` : name
}

const version = (label: string): number => {
  const [major = 0, minor = 0] = (label.split(' ')[1] ?? '').split('.').map(Number)
  return major * 100 + minor
}

/** A bare family (`Opus`) with the newest version any role ran on: an alias is the same model for every role. */
export const newestSeen = (label: string, seen: Team['models']): string =>
  Object.values(seen).reduce(
    (best, l) => (l.startsWith(`${label} `) && version(l) > version(best) ? l : best),
    label,
  )

/** The `model:` of an agent file's front matter; `inherit` or none is undefined. */
export const fileModel = (text: string): string | undefined => {
  const front = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text)?.[1]
  const model = front && /^model:\s*['"]?([^'"\s]+)/m.exec(front)?.[1]
  return model && model !== 'inherit' ? model : undefined
}

/** Sets a role's model label; a bare family never replaces a known version of it. */
export const modelled = (team: Team, role: RoleId, label: string): Team => {
  const cur = team.models[role]
  if (cur === label || cur?.startsWith(`${label} `)) return team
  return { ...team, models: { ...team.models, [role]: label } }
}

/** New work a model request cost: fresh input, output and cache writes. Cache reads re-count the whole context on every step, so they are left out. */
export const tokensOf = (u: { input_tokens: number; output_tokens: number; cache_creation_input_tokens: number }): number =>
  (u.input_tokens || 0) + (u.output_tokens || 0) + (u.cache_creation_input_tokens || 0)

/** The count as drawn: nothing under 25, steps of 50 below 1k, `12.3k` to 100k, whole `k` above; equal text means no new drawing. */
export const tokenText = (count: number): string => {
  if (!(count >= 25)) return ''
  if (count < 1000) return String(Math.round(count / 50) * 50 || 50)
  const k = count / 1000
  return k < 100 ? `${k.toFixed(1)}k` : `${Math.round(k)}k`
}

export const HANDOVER_MS = 3500
// A turn this quiet reads as waiting; long, so thinking between tool calls does not flicker.
export const QUIET_MS = 15000
// A finished role stays lit this long, so a one-second job is still seen.
export const LINGER_MS = 4000

export const emptyTeam = (): Team => ({
  roles: Object.fromEntries(
    ROLES.map(r => [r, { state: 'idle', since: 0, handedAt: 0, doneAt: 0 }]),
  ) as Team['roles'],
  isTurnOpen: false,
  lastMainAt: 0,
  models: {},
  tokens: {},
  shown: {},
})

const withRole = (
  team: Team,
  role: RoleId,
  patch: (r: Team['roles'][RoleId]) => Team['roles'][RoleId],
): Team => ({ ...team, roles: { ...team.roles, [role]: patch(team.roles[role]) } })

const setState = (team: Team, role: RoleId, state: RoleState, now: number): Team =>
  team.roles[role].state === state
    ? team
    : withRole(team, role, r => ({ ...r, state, since: now }))

export const spawned = (team: Team, role: RoleId, now: number): Team =>
  withRole(team, role, r => ({ ...r, state: 'working', since: now, handedAt: now, doneAt: 0 }))

/** Marks a role done; `settled` turns it idle once it has lingered. */
export const finished = (team: Team, role: RoleId, now: number): Team =>
  team.roles[role].state === 'idle' || team.roles[role].doneAt
    ? team
    : withRole(team, role, r => ({ ...r, doneAt: now }))

/** A tool call: wakes an idle role; nothing about the call is kept. */
export const pulsed = (team: Team, role: RoleId, now: number): Team => {
  const r = team.roles[role]
  const next =
    r.state === 'idle' || r.doneAt
      ? withRole(team, role, x => ({ ...x, state: 'working', since: x.state === 'idle' ? now : x.since, doneAt: 0 }))
      : team
  return role === 'orchestrator' ? { ...next, lastMainAt: now } : next
}

export const turn = (team: Team, isOpen: boolean, now: number): Team => {
  const t = { ...team, isTurnOpen: isOpen, lastMainAt: now }
  return setState(t, 'orchestrator', isOpen ? 'working' : 'idle', now)
}

/** Adds one model request's counts to a role's total; no drawing is made. */
export const tokened = (team: Team, role: RoleId, usage: Parameters<typeof tokensOf>[0]): Team => {
  const add = tokensOf(usage)
  return add > 0 ? { ...team, tokens: { ...team.tokens, [role]: (team.tokens[role] ?? 0) + add } } : team
}

/**
 * Hands a role's total to the drawing once its job is finished (idle or lingering).
 * While it works the drawing keeps the total from before; the next prompt's work
 * is added on top of the same total, so the count only grows through the session.
 */
export const counted = (team: Team): Team => {
  const shown = { ...team.shown }
  let isChanged = false
  for (const r of ROLES) {
    const v = team.roles[r]
    if ((v.state === 'idle' || v.doneAt) && shown[r] !== team.tokens[r] && team.tokens[r] !== undefined) {
      shown[r] = team.tokens[r]
      isChanged = true
    }
  }
  return isChanged ? { ...team, shown } : team
}

/** Reconciles with the engine's own agent list: type + status only. */
export const synced = (
  team: Team,
  agents: { type: string; status: string }[],
  now: number,
): Team => {
  const seen = new Map<RoleId, RoleState>()
  for (const a of agents) {
    const role = roleOfType(a.type)
    if (!role || role === 'orchestrator') continue
    const state: RoleState =
      a.status === 'running' || a.status === 'pending'
        ? 'working'
        : a.status === 'waiting'
          ? 'waiting'
          : 'idle'
    const prev = seen.get(role)
    if (prev !== 'working') seen.set(role, state)
  }
  let next = team
  for (const role of ROLES) {
    if (role === 'orchestrator') continue
    const state = seen.get(role) ?? 'idle'
    if (state !== 'idle') {
      next = setState(next, role, state, now)
      if (next.roles[role].doneAt) next = withRole(next, role, r => ({ ...r, doneAt: 0 }))
    } else next = finished(next, role, now)
  }
  return next
}

/** Time-based settling: a quiet turn means waiting; a lingered role goes idle. */
export const settled = (team: Team, now: number): Team => {
  let next = team
  if (team.isTurnOpen) {
    next = setState(
      next,
      'orchestrator',
      now - team.lastMainAt > QUIET_MS ? 'waiting' : 'working',
      now,
    )
  }
  for (const role of ROLES) {
    const r = next.roles[role]
    if (r.doneAt && now - r.doneAt >= LINGER_MS) {
      next = withRole(setState(next, role, 'idle', now), role, x => ({ ...x, doneAt: 0 }))
    }
  }
  return next
}

/**
 * What the pane draws, and nothing that ticks: every new drawing reloads the
 * pane's frame, so the view changes only when a role's look really does. A
 * hand-over keeps its start time, and the drawing ends it on its own.
 */
export const project = (team: Team, now: number): View => ({
  roles: Object.fromEntries(
    ROLES.map(r => {
      const v = team.roles[r]
      const handedAt = r !== 'orchestrator' && v.state === 'working' ? v.handedAt : 0
      return [r, { state: v.state, handedAt }]
    }),
  ) as View['roles'],
  order: ROLES.filter(r => team.roles[r].state === 'working').sort(
    (a, b) => team.roles[a].since - team.roles[b].since,
  ),
  models: team.models,
  tokens: Object.fromEntries(
    ROLES.flatMap(r => {
      const text = tokenText(team.shown[r] ?? 0)
      return text ? [[r, text]] : []
    }),
  ),
  at: now,
})

/** True while a role's hand-over line still shows at the view's time. */
export const isHanded = (view: View, role: RoleId): boolean =>
  view.roles[role].handedAt > 0 && view.at - view.roles[role].handedAt < HANDOVER_MS

/** The view without its time: equal keys draw the same picture. */
export const viewKey = (view: View): string => JSON.stringify({ ...view, at: 0 })
