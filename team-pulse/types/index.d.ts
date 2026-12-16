export type RoleId =
  | 'orchestrator'
  | 'designer'
  | 'developer'
  | 'cto'
  | 'pm'
  | 'advisor'
  | 'marketing'
  | 'tester'
  | 'junior'
  | 'ux'

export type RoleState = 'idle' | 'working' | 'waiting'

/** Only roles, states, models and timestamps: never task text, files, code or tool names. */
export type RoleView = {
  state: RoleState
  /** When the role last changed state (ms). */
  since: number
  /** When work was handed over to the role (ms), 0 if never. */
  handedAt: number
  /** When the role finished (ms), 0 while it runs; it stays lit a few seconds after. */
  doneAt: number
}

export type Team = {
  roles: Record<RoleId, RoleView>
  /** True while the main conversation has a turn running. */
  isTurnOpen: boolean
  /** Last main-loop activity (ms). */
  lastMainAt: number
  /** Model label per role ("Opus 5.5"): live from the engine, else the role's agent file. */
  models: Partial<Record<RoleId, string>>
  /** Tokens of new work per role this session, adding up across prompts: numbers only. */
  tokens: Partial<Record<RoleId, number>>
  /** `tokens` as last handed to the drawing: updated when a role's job finishes, not while it runs. */
  shown: Partial<Record<RoleId, number>>
}

/** What the pane draws: no timers, so an unchanged team never redraws. */
export type View = {
  /** `handedAt`: when a working role was handed its work (ms), else 0; fixed, so no redraw ends a hand-over. */
  roles: Record<RoleId, { state: RoleState; handedAt: number }>
  /** Working roles in the order they began. */
  order: RoleId[]
  models: Team['models']
  /** Rounded token text per role (`12.3k`); a role with none has no entry. */
  tokens: Partial<Record<RoleId, string>>
  /** When this view was made (ms); keeps the animations in phase. */
  at: number
}

/** Two stacked drawings: `b` painted over `a`, and hidden while `a` is shown. */
export type Frames = { a: View; b: View; shown: 'a' | 'b' }

declare module 'claude-code' {
  interface PluginState {
    'team-pulse': { team: Team; view: View; frames: Frames }
  }
}
