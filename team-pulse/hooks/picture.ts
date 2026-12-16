// The pane's one picture: the light pillars, as one svg document.
import type { View } from '../types'
import { H, W } from './look'
import { pillars } from './pillars'

/** The width asked for, in pixels: more than any pane, so the surface shrinks it to the pane's width; the height follows. */
export const SHOWN = 1200

/** What the pane shows for a view: the light pillars, sized to SHOWN. Same view, same text. */
export const picture = (view: View): string =>
  pillars(view).replace(
    /^<svg xmlns="([^"]*)" viewBox="([^"]*)">/,
    `<svg xmlns="$1" width="${SHOWN}" height="${Math.round((SHOWN * H) / W)}" viewBox="$2">`,
  )
