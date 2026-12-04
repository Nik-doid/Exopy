# Design system: "The question, answered"

## Concept
The logo is a mirrored pair of question marks (¿?). Both products turn a question into an answer that shows its source. The site uses that as its grammar:
- Headings phrased as the visitor's question hang a green "¿" in the margin (`.q`).
- The signature visual, the **Retrieval Trace**, shows a question becoming a sourced answer.
- The closing call to action and the empty states set the ¿? pair large, in the same arrangement as the mark.

## Colour (from logo.png, a single flat #49D257)
| Token | Value | Use |
|---|---|---|
| `--green` | #49D257 | Brand fills, marks, highlights, primary button. Never body text on light grounds. |
| `--green-deep` | #19702E | Green text and links on paper (AA). |
| `--green-tint` | #E2F5E2 | Matched passages, knowledge-base fill. |
| `--paper` / `--paper-2` / `--surface` | #F4F3EE / #EBEAE3 / #FBFAF7 | Grounds: page, alternate band, raised panels. |
| `--ink` / `--ink-2` / `--muted` | #0F1310 / #353C36 / #59615A | Text. |
| `--graphite` / `--graphite-2` | #161B17 / #1F2620 | Dark bands (the flagship product, the footer). |
| `--on-dark` / `--on-dark-2` | #EDEFE9 / #B4BBB4 | Text on graphite. |
| `--success` / `--warning` / `--error` | #19702E / #7F4A06 / #B3361F | States. |

Green stays under roughly 8% of any screen. There is no violet, no gradients, no glass and no glow.

## Type
- **Display and headings:** Bricolage Grotesque (variable), weights 720–800, condensed to a font-stretch of 75–90%. The condensed heavy cut echoes the logo's wordmark.
- **Body:** IBM Plex Sans 400/500/600.
- **Data, labels, code:** IBM Plex Mono 400, used only for metadata, document info, sources and status, never as decoration.
- Fluid scale `--step--1` … `--step-5` using clamp(). Tracking is never tighter than -0.035em.

## Layout
- 12-column grid, a max width of 1320px, gutters of `clamp(1.25rem, …, 3rem)`, a 4px spacing scale, section padding of `clamp(4.5rem, …, 9rem)`.
- Rules (1–2px lines) carry the hierarchy instead of card stacks.
- Radii: 2px for tags, 6px for controls, 12px for panels.
- One soft shadow, on demo panels only.

## Motion
- One entrance per page: hero children rise and unblur (`data-enter`, staggered by `--i`).
- The Retrieval Trace and the Slack thread play once when they scroll into view, each with a Replay control.
- Pipeline pulses run three cycles while visible.
- Hover: buttons lift 1px and press on click; underlines draw; linked panels lift 2px.
- `prefers-reduced-motion` shows every visual in its finished state and hides the Replay controls.

## Components
`Nav` (products dropdown, full-screen mobile menu) · `RetrievalTrace` (compact and wide layouts) · `SlackThread` (compact and full) · `Pipeline` · `Ecosystem` · `Needed` · `Status` · `Faq` · `ContactForm` · `CloseCta` · `Footer`.
