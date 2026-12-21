import type { ElementQuery, FoundElement } from 'claude-code'
import { expect, test } from 'claude-code/testing'

import {
  HANDOVER_MS,
  LINGER_MS,
  counted,
  emptyTeam,
  fileModel,
  finished,
  modelLabel,
  newestSeen,
  project,
  pulsed,
  settled,
  spawned,
  synced,
  tokenText,
  tokened,
  tokensOf,
  viewKey,
} from './model'
import { picture } from './picture'
import { pillars } from './pillars'

const PANE = {
  plugin: 'team-pulse',
  component: 'Pane',
  requestId: 'team-pulse',
  props: {
    title: 'Team',
    isFocused: false,
    bodyColumns: 40,
    placement: 'dock',
    scroll: { offset: 0, bodyRows: 20 },
    view: {},
  },
} as const

type Mounted = {
  find: (q: ElementQuery) => Promise<FoundElement | undefined>
  findAll: (q: ElementQuery) => Promise<FoundElement[]>
}
/** Every picture in the pane, in order: frame A's, then frame B's. */
const sources = async (ui: Mounted) => (await ui.findAll({ type: 'Svg' })).map(x => String(x.props.source ?? ''))
const isTopShown = async (ui: Mounted) => (await ui.find({ key: 'b' }))?.props.display === 'flex'
/** The picture the person sees: B when it is shown over A, else A. */
const shown = async (ui: Mounted) => (await sources(ui))[(await isTopShown(ui)) ? 1 : 0] ?? ''

test('the pane draws roles and states only, never task text', async ($, on) => {
  on('command.register', () => ({ value: { command: 'team' } }))
  on('ui.open', () => ({ value: { isPlaced: true } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('agent.spawn', () => ({ agentId: 'a1', model: 'claude-opus-5-5' }))
  on('session.model', () => ({ value: 'claude-sonnet-5-5' }))
  on('store.get', () => ({ value: { designer: 'Haiku 5.5' } }))
  on('store.set', () => ({ value: undefined }))
  on('fs.read', (_, e) => ({
    value: e.path.endsWith('/designer.md') ? '---\nname: designer\nmodel: haiku\n---\nSECRET' : '---\nname: x\n---',
  }))
  on('tool.call', () => ({ result: {} }))
  on('turn.start', (_, e) => ({ turnId: e.turnId }))
  on('clock.every', () => ({ value: { cancel() {} } }))
  on('clock.after', () => ({ value: undefined }))
  on('agent.list', () => ({ value: [] }))

  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  await $.turn.start({ text: 'SECRET TASK TEXT', turnId: 't1' })
  await $.agent.spawn({ subagentType: 'developer', prompt: 'SECRET PROMPT', description: 'SECRET' })
  await $.tool.call({ tool: 'Bash', command: 'echo SECRET' })

  const ui = await $.ui.mount({ ...PANE, surface: 'desktop' })
  const source = await shown(ui)
  expect(source).toContain('Developer')
  expect(source).toContain('Opus 5.5') // the spawned role's resolved model
  expect(source).toContain('Haiku 5.5') // an idle role: its file's family, last-seen version
  expect(source).not.toContain('SECRET')
  await ui.unmount()
})

test('model labels read real ids and agent files', async () => {
  expect(modelLabel('claude-opus-5-5[1m]')).toBe('Opus 5.5')
  expect(modelLabel('claude-sonnet-5-5-20261001')).toBe('Sonnet 5.5')
  expect(modelLabel('Opus 5.5')).toBe('Opus 5.5')
  expect(modelLabel('haiku')).toBe('Haiku')
  expect(fileModel('---\nname: pm\nmodel: opus\n---\nbody model: x')).toBe('opus')
  expect(fileModel('---\nmodel: inherit\n---')).toBe(undefined)
  expect(fileModel('no front matter')).toBe(undefined)
})

test('an idle role shows the newest version any role of its family ran on', async () => {
  const seen = { cto: 'Opus 5.5', designer: 'Opus 5.6', pm: 'Opus 5.5', developer: 'Sonnet 5.5' }
  expect(newestSeen('Opus', seen)).toBe('Opus 5.6')
  expect(newestSeen('Sonnet', seen)).toBe('Sonnet 5.5')
  expect(newestSeen('Haiku', seen)).toBe('Haiku') // never seen: the family only
  expect(newestSeen('Opus 5.5', seen)).toBe('Opus 5.5') // a pinned version stays as written
  expect(newestSeen('Opus', { cto: 'Opus 5.9', pm: 'Opus 5.10' })).toBe('Opus 5.10')
})

test('tool calls and ticking time never make a new drawing', async ($, on) => {
  on('command.register', () => ({ value: { command: 'team' } }))
  on('ui.open', () => ({ value: { isPlaced: true } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('session.model', () => ({ value: 'claude-opus-5-5' }))
  on('store.get', () => ({ value: {} }))
  on('fs.read', () => ({ value: '---\nname: x\n---' }))
  on('fs.exists', () => ({ value: false }))
  on('tool.call', () => ({ result: {} }))
  on('turn.start', (_, e) => ({ turnId: e.turnId }))
  on('clock.every', () => ({ value: { cancel() {} } }))
  on('clock.after', () => ({ value: undefined }))
  on('agent.spawn', () => ({ agentId: 'a2', model: 'claude-opus-5-5' }))
  on('store.set', () => ({ value: undefined }))

  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  await $.turn.start({ text: 'x', turnId: 't1' })
  await $.tool.call({ tool: 'Bash', command: 'true' })
  const ui = await $.ui.mount({ ...PANE, surface: 'desktop' })
  const before = await shown(ui)
  for (let i = 0; i < 5; i++) await $.tool.call({ tool: 'Bash', command: 'true' })
  const after = await shown(ui)
  expect(after).toBe(before)
  // while a real change does draw anew
  await $.agent.spawn({ subagentType: 'cto', prompt: 'x', description: 'x' })
  const spawnedSource = await shown(ui)
  expect(spawnedSource).not.toBe(before)
  expect(spawnedSource).toContain('CTO')
  await ui.unmount()

  // the same team at a later moment is the same picture
  let t = spawned(emptyTeam(), 'cto', 1000)
  t = pulsed(t, 'cto', 1500)
  expect(viewKey(project(t, 9000))).toBe(viewKey(project(t, 12000)))
  expect(pillars(project(t, 9000))).toBe(pillars(project(t, 9000)))
})

test('a finished role stays lit a few seconds, then goes idle', async () => {
  let t = spawned(emptyTeam(), 'developer', 1000)
  t = finished(t, 'developer', 1200)
  expect(settled(t, 1200 + LINGER_MS - 1).roles.developer.state).toBe('working')
  expect(settled(t, 1200 + LINGER_MS).roles.developer.state).toBe('idle')

  // the engine's list no longer showing it counts as finished, not as idle at once
  let s = synced(spawned(emptyTeam(), 'cto', 1000), [], 1500)
  expect(settled(s, 1500 + LINGER_MS - 1).roles.cto.state).toBe('working')
  // and still running keeps it lit with no end time
  s = synced(s, [{ type: 'cto', status: 'running' }], 3000)
  expect(settled(s, 99999).roles.cto.state).toBe('working')
})

test('session start and each spawn make one drawing', async ($, on) => {
  const drawings: unknown[] = []
  on('state.set', { plugin: 'team-pulse', key: 'view' }, (_, e, next) => {
    drawings.push(e.value)
    return next(e)
  })
  on('command.register', () => ({ value: { command: 'team' } }))
  on('ui.open', () => ({ value: { isPlaced: true } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('store.get', () => ({ value: { cto: 'Opus 5.5' } }))
  on('store.set', () => ({ value: undefined }))
  on('fs.read', (_, e) => ({
    value: /\/(cto|designer|advisor)\.md$/.test(e.path)
      ? '---\nmodel: opus\n---'
      : /\/(developer|tester)\.md$/.test(e.path)
        ? '---\nmodel: sonnet\n---'
        : '---\nmodel: haiku\n---',
  }))
  on('fs.exists', () => ({ value: false }))
  on('clock.every', () => ({ value: { cancel() {} } }))
  on('clock.after', () => ({ value: undefined }))
  on('tool.call', () => ({ result: {} }))
  on('agent.spawn', (_, e) => ({ agentId: `a-${e.subagentType}`, model: 'claude-sonnet-5-5' }))

  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  // the agent files load in the background: wait for that one drawing
  for (let i = 0; i < 50 && !drawings.length; i++) await new Promise(r => setTimeout(r, 5))
  expect(drawings.length).toBe(1) // all nine agent files' labels at once

  for (const type of ['developer', 'designer', 'user-tester']) {
    const before = drawings.length
    await $.agent.spawn({ subagentType: type, prompt: 'x', description: 'x' })
    // lit with its real model in one drawing, never the family first
    expect(drawings.length).toBe(before + 1)
  }
  const ui = await $.ui.mount({ ...PANE, surface: 'desktop' })
  expect(await shown(ui)).toContain('Sonnet 5.5')
  await ui.unmount()

  // the hand-over ends inside the drawing: no new view, and a later one has no hand line
  const t = spawned(emptyTeam(), 'developer', 1000)
  expect(viewKey(project(t, 1500))).toBe(viewKey(project(t, 1000 + HANDOVER_MS + 1)))
  expect(pillars(project(t, 1500))).toContain('class="handoff"')
  expect(pillars(project(t, 1000 + HANDOVER_MS + 1))).not.toContain('class="handoff"')
})

test('a new drawing loads unseen, then is shown; the other frame is never redrawn', async ($, on) => {
  let release = () => {}
  const settle = () => new Promise(r => setTimeout(r, 10))
  on('command.register', () => ({ value: { command: 'team' } }))
  on('ui.open', () => ({ value: { isPlaced: true } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('store.get', () => ({ value: {} }))
  on('store.set', () => ({ value: undefined }))
  on('fs.read', () => ({ value: '---\nmodel: opus\n---' }))
  on('fs.exists', () => ({ value: false }))
  on('clock.every', () => ({ value: { cancel() {} } }))
  on('clock.after', () => new Promise(r => (release = () => r({ value: undefined }))))
  on('agent.spawn', (_, e) => ({ agentId: `a-${e.subagentType}`, model: 'claude-opus-5-5' }))

  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  await settle()
  release() // the agent files' drawing: B, over A
  await settle()
  const ui = await $.ui.mount({ ...PANE, surface: 'desktop' })
  expect(await isTopShown(ui)).toBe(true)
  const [, top] = await sources(ui)

  // the CTO's drawing loads into A, under the shown B
  await $.agent.spawn({ subagentType: 'cto', prompt: 'x', description: 'x' })
  let [under, over] = await sources(ui)
  expect(under).toContain('CTO · working')
  expect(over).toBe(top)
  expect(await isTopShown(ui)).toBe(true)
  release()
  await settle()
  expect(await isTopShown(ui)).toBe(false)
  expect(await shown(ui)).toBe(under)

  // the Developer's drawing loads into B, kept hidden; A's source never changes
  await $.agent.spawn({ subagentType: 'developer', prompt: 'x', description: 'x' })
  ;[under, over] = await sources(ui)
  expect(over).toContain('Developer · working')
  expect(await isTopShown(ui)).toBe(false)
  expect(await shown(ui)).toBe(under)
  release()
  await settle()
  expect(await isTopShown(ui)).toBe(true)
  expect(await shown(ui)).toBe(over)
  expect((await sources(ui))[0]).toBe(under)
  await ui.unmount()
})

const use = (input: number, output: number, cache = 0, read = 0) => ({
  input_tokens: input,
  output_tokens: output,
  cache_creation_input_tokens: cache,
  cache_read_input_tokens: read,
})

test('token counts add new work only and round to the drawn text', async () => {
  expect(tokensOf(use(100, 50, 25, 99999))).toBe(175) // cache reads are left out
  expect(tokenText(0)).toBe('')
  expect(tokenText(24)).toBe('')
  expect(tokenText(120)).toBe('100')
  expect(tokenText(12345)).toBe('12.3k')
  expect(tokenText(123456)).toBe('123k')

  let t = spawned(emptyTeam(), 'developer', 1000)
  t = tokened(t, 'developer', use(6000, 4000, 2300))
  t = tokened(t, 'developer', use(0, 0, 0)) // nothing to add
  t = tokened(t, 'orchestrator', use(500, 20))
  expect(t.tokens).toEqual({ developer: 12300, orchestrator: 520 })

  // a working role keeps the count from before; a finished (or idle) role's total is handed over
  const a = counted(t)
  expect(project(a, 9000).tokens).toEqual({ orchestrator: '500' })
  const done = counted(finished(a, 'developer', 5000))
  expect(project(done, 9000).tokens).toEqual({ developer: '12.3k', orchestrator: '500' })

  // the next prompt adds on top of the same total; the drawing keeps 12.3k until the job ends
  let next = spawned(settled(done, 5000 + LINGER_MS), 'developer', 20000)
  next = counted(tokened(next, 'developer', use(10, 10)))
  expect(project(next, 21000).tokens.developer).toBe('12.3k')
  next = counted(finished(tokened(next, 'developer', use(2000, 0)), 'developer', 22000))
  expect(next.tokens.developer).toBe(14320)
  expect(project(next, 23000).tokens.developer).toBe('14.3k')
  // a count that rounds to the same text is the same picture
  expect(viewKey(project(counted(finished(tokened(done, 'developer', use(10, 10)), 'cto', 1)), 9000))).toBe(viewKey(project(done, 9000)))

  const source = pillars(project(done, 9000))
  expect(source.match(/<text class="tok"[^>]*>12\.3k<\/text>/g)?.length).toBe(1)
  expect(/Developer<\/text><text class="mdl"[^>]*>[^<]*<\/text><text class="tok"[^>]*>12\.3k</.test(source)).toBe(true)
  expect(pillars(project(a, 9000))).not.toContain('12.3k')
  expect(pillars(project(emptyTeam(), 0))).not.toContain('class="tok"')
})

test('model steps sum usage per role and make no drawing of their own', async ($, on) => {
  const teams: { tokens: Record<string, number> }[] = []
  const drawings: unknown[] = []
  let usage = use(1000, 500, 0, 90000)
  on('state.set', { plugin: 'team-pulse', key: 'team' }, (_, e, next) => {
    teams.push(e.value as { tokens: Record<string, number> })
    return next(e)
  })
  on('state.set', { plugin: 'team-pulse', key: 'view' }, (_, e, next) => {
    drawings.push(e.value)
    return next(e)
  })
  on('turn.complete', () => ({ text: '' }))
  on('turn.step', async function* (_, e) {
    return { turnId: e.turnId, index: e.index, answer: 'SECRET', toolUses: [], stopReason: 'end_turn', usage: { ...usage, model: 'claude-opus-5-5' } }
  })
  on('command.register', () => ({ value: { command: 'team' } }))
  on('ui.open', () => ({ value: { isPlaced: true } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('store.get', () => ({ value: {} }))
  on('store.set', () => ({ value: undefined }))
  on('fs.read', () => ({ value: '---\nname: x\n---' }))
  on('fs.exists', () => ({ value: false }))
  on('clock.every', () => ({ value: { cancel() {} } }))
  on('clock.after', () => ({ value: undefined }))
  on('agent.spawn', () => ({ agentId: 'a-dev', model: 'claude-sonnet-5-5' }))

  const step = async (agentId?: string) => {
    const s = $.turn.step({ turnId: 't1', index: 0, model: 'claude-opus-5-5', messageCount: 1, agentId })
    let r = await s.next()
    while (!r.done) r = await s.next()
    return r.value
  }

  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  await $.agent.spawn({ subagentType: 'developer', prompt: 'x', description: 'x' })
  const before = drawings.length

  await step() // main loop: the orchestrator
  await step('a-dev')
  usage = use(200, 100)
  await step('a-dev')
  await step('a-unknown') // an agent of no role counts for nobody
  const last = teams[teams.length - 1]
  expect(last.tokens).toEqual({ orchestrator: 1500, developer: 1800 })
  expect(drawings.length).toBe(before) // a total reaches the drawing when its job finishes

  const ui = await $.ui.mount({ ...PANE, surface: 'desktop' })
  expect(await shown(ui)).not.toContain('SECRET')
  expect(await shown(ui)).not.toContain('class="tok"') // jobs still running: nothing yet

  // the main job ends: its total is drawn, the working Developer's is not
  await $.turn.complete({ turnId: 't1', answer: 'SECRET' })
  const done = await shown(ui)
  expect(done).toContain('>1.5k<')
  expect(done).not.toContain('>1.8k<')
  await ui.unmount()
})

test('the pane shows one picture of the team: the light pillars', async ($, on) => {
  const settle = () => new Promise(r => setTimeout(r, 10))
  on('command.register', () => ({ value: { command: 'team' } }))
  on('ui.open', () => ({ value: { isPlaced: true } }))
  on('session.start', (_, e) => ({ cwd: e.cwd }))
  on('session.model', () => ({ value: 'claude-sonnet-5-5' }))
  on('store.get', () => ({ value: {} }))
  on('store.set', () => ({ value: undefined }))
  on('fs.read', () => ({ value: '---\nname: x\n---\nSECRET' }))
  on('fs.exists', () => ({ value: false }))
  on('tool.call', () => ({ result: {} }))
  on('turn.start', (_, e) => ({ turnId: e.turnId }))
  on('clock.every', () => ({ value: { cancel() {} } }))
  on('clock.after', () => ({ value: undefined }))
  on('agent.spawn', () => ({ agentId: 'a1', model: 'claude-opus-5-5' }))
  on('agent.list', () => ({ value: [] }))

  await $.session.start({ cwd: '/', surface: 'desktop', isInteractive: true })
  await $.turn.start({ text: 'SECRET TASK TEXT', turnId: 't1' })
  await $.agent.spawn({ subagentType: 'developer', prompt: 'SECRET PROMPT', description: 'SECRET' })
  await $.tool.call({ tool: 'Bash', command: 'echo SECRET' })
  await settle()

  const ui = await $.ui.mount({ ...PANE, surface: 'desktop' })
  // two frames, each ONE picture of the pillars, and no disc
  const pictures = await sources(ui)
  expect(pictures.length).toBe(2)
  for (const p of pictures) {
    expect(p).toContain('class="grid"') // the pillars' floor
    expect(p.match(/<svg /g)?.length).toBe(1)
  }
  // Only a width is asked for (wider than any pane); no height, so it follows the picture.
  const svgs = await ui.findAll({ type: 'Svg' })
  expect(svgs.map(x => `${x.props.width}x${x.props.height}`)).toEqual(['1200xundefined', '1200xundefined'])
  for (const x of svgs) expect(x.props.source.startsWith('<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="1553" viewBox="0 0 340 440">')).toBe(true)

  const source = await shown(ui)
  expect(source).toContain('<title>Developer · working</title>')
  expect(source).toContain('Opus 5.5')
  expect(source).not.toContain('SECRET')
  expect(source).not.toContain('<script')
  expect(picture(project(emptyTeam(), 0))).toContain('class="grid"')
  // tool calls make no new drawing
  for (let i = 0; i < 3; i++) await $.tool.call({ tool: 'Bash', command: 'true' })
  expect(await shown(ui)).toBe(source)
  await ui.unmount()
})

test('the pillars drawing keeps its markup rules', async () => {
  let t = spawned(emptyTeam(), 'developer', 1000)
  t = tokened(t, 'developer', use(6000, 4000, 2300))
  const running = counted(t)
  const done = counted(finished(running, 'developer', 5000))

  // every role once: title, then label, model and (if any) token count, in that order
  const source = pillars(project(done, 9000))
  expect(source.match(/<title>/g)?.length).toBe(10)
  expect(source.match(/<text class="lbl"/g)?.length).toBe(10)
  expect(source).toContain('<title>Developer · working · 12.3k</title>')
  expect(source).toContain('<title>CTO · idle</title>')
  expect(source.match(/<text class="tok"[^>]*>12\.3k<\/text>/g)?.length).toBe(1)
  expect(/Developer<\/text><text class="mdl"[^>]*>[^<]*<\/text><text class="tok"[^>]*>12\.3k</.test(source)).toBe(true)
  expect(pillars(project(running, 9000))).not.toContain('12.3k')
  expect(pillars(project(emptyTeam(), 0))).not.toContain('class="tok"')

  // a waiting role says so
  const held = synced(spawned(emptyTeam(), 'advisor', 1000), [{ type: 'advisor', status: 'waiting' }], 2000)
  expect(pillars(project(held, 2000))).toContain('<title>Advisor · waiting</title>')

  // the hand-over line is there only during the hand-over
  const fresh = spawned(emptyTeam(), 'developer', 1000)
  expect(pillars(project(fresh, 1500))).toContain('class="handoff"')
  expect(pillars(project(fresh, 1000 + HANDOVER_MS + 1))).not.toContain('class="handoff"')
  expect(pillars(project(emptyTeam(), 0))).not.toContain('class="handoff"')

  // the same view is the same text, and there is no script
  expect(pillars(project(done, 9000))).toBe(source)
  expect(source).not.toContain('<script')
})

test('nothing travels: every pillar keeps its place', async () => {
  let t = spawned(emptyTeam(), 'cto', 1000)
  t = spawned(t, 'developer', 2000)
  // where things stand: every transform and every coordinate, with the loops' own timing left out
  const still = (source: string) => source.replace(/animation-delay:-[\d.]+s/g, '')
  expect(still(pillars(project(t, 105_000)))).toBe(still(pillars(project(t, 60_000))))
})
