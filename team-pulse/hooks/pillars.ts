// The drawing of the team, "Light pillars": every role is a block on a dark
// floor; a busy role rises into a tall pillar of light, hand-overs are trails on the floor.
// Nothing travels: the only motion is glow breathing, dots flowing along a trail or up a
// pillar, and a dashed rim while a role waits.
import type { RoleId, View } from '../types'
import { H, LOOK, STATE_TEXT, W, n, phase } from './look'
import { HANDOVER_MS, ROLES, isHanded } from './model'

const pts = (p: number[][]) => p.map(([x, y]) => `${n(x)},${n(y)}`).join(' ')
const hs = (h: number, s: number, l: number, a = 1) => `hsl(${h} ${s}% ${l}%${a < 1 ? ` / ${a}` : ''})`

const FIELD: { roles: RoleId[]; y: number; xs: number[] }[] = [
  { roles: ['cto', 'orchestrator', 'pm'], y: 102, xs: [64, 170, 276] },
  { roles: ['developer', 'junior', 'designer', 'advisor'], y: 238, xs: [50, 130, 210, 290] },
  { roles: ['tester', 'marketing', 'ux'], y: 372, xs: [64, 170, 276] },
]
const SPOT = {} as Record<RoleId, { x: number; y: number; row: number; col: number }>
FIELD.forEach((line, row) => line.roles.forEach((r, col) => (SPOT[r] = { x: line.xs[col], y: line.y, row, col })))

const CSS = `
svg{--ink:#ece7de;--s:58%;--l:68%;font-family:system-ui,-apple-system,"Noto Sans Arabic","Segoe UI",sans-serif}
.r{--c:hsl(var(--h) var(--s) var(--l))}
.lbl,.mdl,.tok{fill:var(--ink);text-anchor:middle;paint-order:stroke;stroke:#141312;stroke-width:2.4px;stroke-linejoin:round}
.lbl{font-size:11.5px;letter-spacing:.2px}
.mdl{font-size:9px;letter-spacing:.3px}
.tok{font-size:8.5px;letter-spacing:.3px;font-variant-numeric:tabular-nums}
.beam{fill:none;stroke-width:6;stroke-linecap:round;stroke-linejoin:round;opacity:.3}
.flow{fill:none;stroke-width:2.1;stroke-linecap:round;stroke-linejoin:round;stroke-dasharray:1 8;animation:flow 2.2s linear infinite}
.flow.hand{stroke-width:2.8;stroke-dasharray:2 7;animation-duration:1.1s}
.shot{fill:none;stroke:var(--c);stroke-width:2.8;stroke-linecap:round;stroke-dasharray:7 93;animation:shot 3.4s linear infinite}
.shot.hand{stroke-width:3.6;animation-duration:1.5s}
.halo{transform-box:fill-box;transform-origin:center;animation:breathe 3.6s ease-in-out infinite}
.ants{fill:none;stroke:var(--c);stroke-width:1.4;stroke-linecap:round;stroke-dasharray:3 6;animation:flow 1.8s linear infinite}
.handoff{animation:handoff ${HANDOVER_MS / 1000}s linear forwards}
.after{opacity:0;animation:after ${HANDOVER_MS / 1000}s linear forwards}
@keyframes flow{to{stroke-dashoffset:-18}}
@keyframes shot{to{stroke-dashoffset:-100}}
@keyframes breathe{0%,100%{transform:scale(.9);opacity:.55}50%{transform:scale(1.1);opacity:1}}
@keyframes handoff{0%,85%{opacity:1}100%{opacity:0}}
@keyframes after{0%,85%{opacity:0}100%{opacity:1}}
@media (prefers-reduced-motion:reduce){*{animation:none!important}.shot,.handoff{display:none}.after{opacity:1}}

.grid{stroke:#fff;stroke-opacity:.05;stroke-width:1}
.rise{fill:none;stroke:#fff;stroke-opacity:.55;stroke-width:1.2;stroke-linecap:round;stroke-dasharray:1 8;animation:flow 1.5s linear infinite}
`

/** Fixed paints: the dark card, its darker edge, and one glow per role colour. */
const PAINTS =
  `<radialGradient id="bg" cx=".5" cy=".42" r=".8"><stop offset="0" stop-color="#27241f"/><stop offset="1" stop-color="#121110"/></radialGradient>` +
  `<clipPath id="card"><rect width="${W}" height="${H}" rx="16"/></clipPath>` +
  ROLES.map(
    r =>
      `<radialGradient id="h-${r}"><stop offset="0" stop-color="${hs(LOOK[r].hue, 75, 62)}" stop-opacity=".55"/><stop offset="1" stop-color="${hs(LOOK[r].hue, 75, 62)}" stop-opacity="0"/></radialGradient>`,
  ).join('') +
  `<radialGradient id="vg" cx=".5" cy=".5" r=".72"><stop offset=".35" stop-color="#121110" stop-opacity="0"/><stop offset="1" stop-color="#121110" stop-opacity=".96"/></radialGradient>`

const CARD = `<rect width="${W}" height="${H}" rx="16" fill="url(#bg)"/>`

const GRID = (() => {
  let s = ''
  for (let k = -H * 2; k < W + H * 2; k += 40) s += `<path class="grid" d="M${k} 0L${k + H * 2} ${H}M${k} 0L${k - H * 2} ${H}"/>`
  return s
})()

// The free strips of floor: between two blocks of a row (so a trail never runs under the words), and between two rows.
const AISLES = FIELD.map(line => line.xs.slice(1).map((x, i) => (x + line.xs[i]) / 2))
const LANES = [164, 300]

/**
 * A trail on the floor between two roles. Inside one row it runs along the front,
 * clear of the blocks between; to another row it goes down an aisle and along a lane.
 */
const trail = (a: RoleId, b: RoleId, shift = 0): number[][] => {
  const [p, q] = [SPOT[a], SPOT[b]]
  if (p.row > q.row) return trail(b, a, shift).reverse()
  if (p.row === q.row) {
    if (Math.abs(p.col - q.col) < 2) return [[p.x, p.y + 2], [q.x, q.y + 2]]
    const s = Math.sign(q.x - p.x)
    return [[p.x, p.y + 2], [p.x + s * 16, p.y + 14], [q.x - s * 16, q.y + 14], [q.x, q.y + 2]]
  }
  const out = [[p.x, p.y + 2]]
  let x = p.x
  for (let row = p.row; row < q.row; row++) {
    const cost = (ax: number) => Math.abs(ax - x) + Math.abs(q.x - ax) + Math.abs(ax - x) / 1000
    const ax = [...AISLES[row]].sort((u, v) => cost(u) - cost(v))[0] + shift
    out.push(row === p.row ? [ax, p.y + 2 + Math.min(18, Math.abs(ax - x) / 2)] : [ax, LANES[row - 1] + shift])
    out.push([ax, LANES[row] + shift])
    x = ax
  }
  out.push([q.x, LANES[q.row - 1] + shift], [q.x, q.y + 2])
  return out
}

/** The three words of a role, always in this order: label, model, token count (if any). */
const words = (view: View, role: RoleId, x: number, y: number) => {
  const v = view.roles[role]
  const tok = view.tokens[role]
  const idle = v.state === 'idle'
  return (
    `<text class="lbl" x="${n(x)}" y="${n(y + 30)}" opacity="${idle ? 0.62 : 1}" font-weight="${v.state === 'working' ? 600 : 400}">${LOOK[role].en}</text>` +
    `<text class="mdl" x="${n(x)}" y="${n(y + 42)}" opacity="${idle ? 0.4 : 0.66}">${view.models[role] ?? view.models.orchestrator ?? ''}</text>` +
    (tok ? `<text class="tok" x="${n(x)}" y="${n(y + 52)}" opacity="${idle ? 0.36 : 0.56}">${tok}</text>` : '')
  )
}

type Link = { a: RoleId; b: RoleId; isChain: boolean; handedAt: number }

/**
 * Hand-over lines: working roles joined in the order they began, plus the fresh
 * hand-over from the coordinator to whoever just received work.
 */
const linksOf = (view: View): Link[] => {
  const links: Link[] = []
  const order = view.order
  for (let i = 1; i < order.length; i++) links.push({ a: order[i - 1], b: order[i], isChain: true, handedAt: 0 })
  for (const r of ROLES) {
    if (!isHanded(view, r)) continue
    const handedAt = view.roles[r].handedAt
    const dupe = links.find(l => (l.a === 'orchestrator' && l.b === r) || (l.b === 'orchestrator' && l.a === r))
    if (dupe) dupe.handedAt = handedAt
    else links.push({ a: 'orchestrator', b: r, isChain: false, handedAt })
  }
  return links
}

/** A path through the points with soft corners. */
const rounded = (raw: number[][], r: number): string => {
  const p = raw.filter((q, i) => i === 0 || Math.hypot(q[0] - raw[i - 1][0], q[1] - raw[i - 1][1]) > 0.05)
  let d = `M${n(p[0][0])} ${n(p[0][1])}`
  for (let i = 1; i < p.length - 1; i++) {
    const [a, c, b] = [p[i - 1], p[i], p[i + 1]]
    const la = Math.hypot(c[0] - a[0], c[1] - a[1])
    const lb = Math.hypot(b[0] - c[0], b[1] - c[1])
    const ka = Math.min(r, la / 2) / la
    const kb = Math.min(r, lb / 2) / lb
    d += `L${n(c[0] + (a[0] - c[0]) * ka)} ${n(c[1] + (a[1] - c[1]) * ka)}Q${n(c[0])} ${n(c[1])} ${n(c[0] + (b[0] - c[0]) * kb)} ${n(c[1] + (b[1] - c[1]) * kb)}`
  }
  const e = p[p.length - 1]
  return d + `L${n(e[0])} ${n(e[1])}`
}

/**
 * One hand-over trail along the points (from `l.a` to `l.b`): a soft beam, flowing
 * dots and a bright pulse running toward whoever received the work. A fresh
 * hand-over fades out by itself (into its plain trail, if any), so its end is no new drawing.
 */
const drawLink = (l: Link, i: number, now: number, path: number[][]): { def: string; body: string } => {
  const d = rounded(path, 8)
  const [p, q] = [path[0], path[path.length - 1]]
  const id = `g${i}`
  const def =
    `<linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="${n(p[0])}" y1="${n(p[1])}" x2="${n(q[0])}" y2="${n(q[1] + 0.1)}">` +
    `<stop offset="0" stop-color="${hs(LOOK[l.a].hue, 58, 68)}"/><stop offset="1" stop-color="${hs(LOOK[l.b].hue, 58, 68)}"/></linearGradient>`
  const line = (hand: boolean) => {
    const back = hand && l.b === 'orchestrator'
    const dir = back ? ';animation-direction:reverse' : ''
    return (
      `<path d="${d}" class="beam" stroke="url(#${id})"/>` +
      `<path d="${d}" class="flow${hand ? ' hand' : ''}" stroke="url(#${id})" opacity="${hand ? 1 : 0.85}" style="animation-delay:${phase(now, 2.2)}${dir}"/>` +
      `<path d="${d}" pathLength="100" class="shot${hand ? ' hand' : ''} r" style="--h:${LOOK[back ? l.a : l.b].hue};animation-delay:${phase(now, hand ? 1.5 : 3.4)}${dir}"/>`
    )
  }
  if (!l.handedAt) return { def, body: line(false) }
  const into = `style="animation-delay:-${((now - l.handedAt) / 1000).toFixed(2)}s"`
  return { def, body: `<g class="handoff" ${into}>${line(true)}</g>` + (l.isChain ? `<g class="after" ${into}>${line(false)}</g>` : '') }
}

/** The second drawing's SVG; the same view always gives the same text, so nothing redraws on its own. */
export const pillars = (view: View): string => {
  const now = view.at
  let defs = ''
  let floor = ''
  let blocks = ''

  for (const line of FIELD)
    for (const role of line.roles) {
      const state = view.roles[role].state
      const hue = LOOK[role].hue
      const boss = role === 'orchestrator'
      const { x, y } = SPOT[role]
      const [a, b] = boss ? [27, 13.5] : [22, 11]
      const h = state === 'working' ? (boss ? 58 : 50) : state === 'waiting' ? (boss ? 30 : 26) : boss ? 10 : 8
      const t = y - h
      const top = [[x, t - b], [x + a, t], [x, t + b], [x - a, t]]
      const left = [[x - a, y], [x, y + b], [x, t + b], [x - a, t]]
      const right = [[x, y + b], [x + a, y], [x + a, t], [x, t + b]]

      let block = ''
      if (state === 'working') {
        defs +=
          `<linearGradient id="pl-${role}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${hs(hue, 78, 66)}"/><stop offset="1" stop-color="${hs(hue, 65, 30)}" stop-opacity=".7"/></linearGradient>` +
          `<linearGradient id="pr-${role}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${hs(hue, 72, 48)}"/><stop offset="1" stop-color="${hs(hue, 60, 18)}" stop-opacity=".7"/></linearGradient>` +
          `<linearGradient id="ps-${role}" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="${hs(hue, 85, 78)}" stop-opacity=".42"/><stop offset="1" stop-color="${hs(hue, 85, 78)}" stop-opacity="0"/></linearGradient>`
        const delay = phase(now, 3.6, (SPOT[role].row * 3 + SPOT[role].col) * 0.7)
        floor += `<ellipse class="halo" cx="${x}" cy="${y + 3}" rx="${a * 2.5}" ry="${b * 2.5}" fill="url(#h-${role})" style="animation-delay:${delay}"/>`
        block =
          `<ellipse class="halo" cx="${x}" cy="${n(t)}" rx="${a * 2.1}" ry="${a * 1.7}" fill="url(#h-${role})" style="animation-delay:${delay}"/>` +
          `<polygon points="${pts([[x - a * 0.7, t], [x + a * 0.7, t], [x + a * 0.7, t - 16], [x - a * 0.7, t - 16]])}" fill="url(#ps-${role})"/>` +
          `<polygon points="${pts(left)}" fill="url(#pl-${role})"/><polygon points="${pts(right)}" fill="url(#pr-${role})"/>` +
          [-0.5, 0.5]
            .map(
              (k, j) =>
                `<path class="rise" d="M${n(x + a * k)} ${n(y + b / 2 - 2)}L${n(x + a * k)} ${n(t + b / 2 + 3)}" style="animation-delay:${phase(now, 1.5, j * 0.6)}"/>`,
            )
            .join('') +
          `<polygon points="${pts(top)}" fill="${hs(hue, 88, 84)}" stroke="#fff" stroke-opacity=".7" stroke-width="1" stroke-linejoin="round"/>`
      } else if (state === 'waiting') {
        block =
          `<polygon points="${pts(left)}" fill="${hs(hue, 36, 32)}"/><polygon points="${pts(right)}" fill="${hs(hue, 36, 21)}"/>` +
          `<polygon points="${pts(top)}" fill="${hs(hue, 42, 44)}" stroke-linejoin="round"/>` +
          `<polygon points="${pts(top)}" class="ants" style="animation-delay:${phase(now, 1.8)}"/>`
      } else {
        block =
          `<polygon points="${pts(left)}" fill="#2a2723"/><polygon points="${pts(right)}" fill="#1b1917"/>` +
          `<polygon points="${pts(top)}" fill="#35312b" stroke="${hs(hue, 40, 60, 0.42)}" stroke-width="1" stroke-linejoin="round"/>`
      }
      const tok = view.tokens[role]
      blocks +=
        `<g class="r" style="--h:${hue}"><title>${LOOK[role].en} · ${STATE_TEXT[state]}${tok ? ` · ${tok}` : ''}</title>` +
        `<ellipse cx="${x}" cy="${y + 2}" rx="${a + 5}" ry="${b + 3}" fill="#000" opacity=".4"/>` +
        block +
        words(view, role, x, y) +
        `</g>`
    }

  let trails = ''
  const links = linksOf(view)
  links.forEach((l, i) => {
    const d = drawLink(l, i, now, trail(l.a, l.b, (i - (links.length - 1) / 2) * 4))
    defs += d.def
    trails += d.body
  })

  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${W} ${H}">` +
    `<style>${CSS}</style><defs>${PAINTS}${defs}</defs>` +
    CARD +
    `<g clip-path="url(#card)">${GRID}<rect width="${W}" height="${H}" fill="url(#vg)"/>${floor}${trails}${blocks}</g></svg>`
  )
}
