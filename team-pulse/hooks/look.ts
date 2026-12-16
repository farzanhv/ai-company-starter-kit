// What both drawings of the team share: the card size, every role's label and colour, and two small helpers.
import type { RoleId } from '../types'

export const W = 340
export const H = 440

export const LOOK: Record<RoleId, { en: string; hue: number }> = {
  orchestrator: { en: 'Orchestrator', hue: 38 },
  cto: { en: 'CTO', hue: 255 },
  developer: { en: 'Developer', hue: 205 },
  junior: { en: 'Junior Dev', hue: 180 },
  designer: { en: 'Designer', hue: 335 },
  pm: { en: 'Product', hue: 150 },
  advisor: { en: 'Advisor', hue: 285 },
  marketing: { en: 'Marketing', hue: 12 },
  tester: { en: 'Tester', hue: 95 },
  ux: { en: 'UX Advisor', hue: 60 },
}

export const STATE_TEXT = { idle: 'idle', working: 'working', waiting: 'waiting' } as const

export const n = (x: number) => x.toFixed(1)

/** Negative delay keeps a loop in phase across redraws, so a redraw never jumps. */
export const phase = (now: number, seconds: number, shift = 0) => `-${((now / 1000 + shift) % seconds).toFixed(2)}s`
