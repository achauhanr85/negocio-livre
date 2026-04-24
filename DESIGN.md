# Design Brief

## Purpose & Aesthetic
Multi-tenant ERP for distribution businesses (Negocio Livre). Professional, trustworthy, data-centric interface. Utilitarian design prioritizing clarity and information density. Dark sidebar paired with light content area. No decorative elements — clean, structured, audit-ready.

## Tone
Utilitarian + professional. Efficiency over aesthetics. Clear hierarchy, high contrast, information-dense tables and forms.

## Color Palette (OKLCH)
| Role | Light Mode | Dark Mode | Purpose |
|------|-----------|-----------|---------|
| Primary | 0.58 0.21 259 (teal) | 0.68 0.18 259 | Actions, highlights, focus states |
| Secondary | 0.92 0.04 258 (off-white) | 0.2 0.02 256 (dark neutral) | Muted states, backgrounds |
| Accent | 0.6 0.22 264 (cyan) | 0.7 0.19 264 | Active nav items, secondary CTA |
| Destructive | 0.55 0.22 25 (red) | 0.63 0.18 22 | Delete, reject, error states |
| Background | 0.98 0.01 256 (off-white) | 0.095 0.01 256 (dark) | Main content area |
| Sidebar | 0.12 0.01 256 (dark navy) | 0.12 0.01 256 (dark navy) | Navigation container |

## Typography
| Layer | Font | Use | Scale |
|-------|------|-----|-------|
| Display | General Sans | Card titles, section headers, data labels | 16–20px |
| Body | Nunito | Table text, form inputs, descriptions | 13–14px |
| Mono | JetBrains Mono | IDs, codes, system data, amounts | 12–13px |

## Structural Zones
| Zone | Treatment | Detail |
|------|-----------|--------|
| Navbar | Solid white (0.98) with teal accent bar | Distributor switcher, logout, breadcrumb |
| Sidebar | Dark navy (0.12) fixed left, teal on active items | Icon + label navigation, 56px baseline width |
| Content | Light background (0.98) with card grid | Padding 1.5rem, max-width 1200px |
| Cards | Subtle border, no shadow (elevation via border only) | bg-card with 1px border-border |
| Tables | Alternating row backgrounds (muted/40 odd rows) | Clean dividers, high contrast text |
| Footer | Subtle divider, minimal branding | Optional: version, support link |

## Component Patterns
- **Buttons:** Primary (teal bg, white text), Secondary (light bg, teal text), Destructive (red), Ghost (transparent).
- **Form Inputs:** Light bg, 1px border-border, focus ring in primary color.
- **Data Tables:** Striped rows (alternating muted bg), left-aligned text, numeric right-aligned.
- **Cards:** Border-based (no shadow), 6px radius, padding 1rem.
- **Alerts:** Icon + message, colored left border (success=green, warning=orange, error=red).

## Motion
- **Transitions:** All interactive elements use `transition-smooth` (0.3s cubic-bezier).
- **No keyframe animations** — UI movement limited to hover states and transitions.
- **Mobile:** Tap targets minimum 44px, reduced motion respected.

## Constraints
- No gradient fills or decorative blur effects.
- No emoji or illustrations in UI.
- Shadows minimal (shadow-xs only for elevation).
- Dark mode is primary; light mode is fallback (opt-in).
- Data tables maintain high contrast and scannability across all themes.

## Signature Detail
Teal-on-dark sidebar with active item highlight using cyan accent. Clean, auditable interface where every visual decision serves data clarity and efficiency.

## Responsive Breakpoints
- Mobile: 320px–639px (full-width, stacked layout)
- Tablet: 640px–1023px (sidebar collapsible, flexible grid)
- Desktop: 1024px+ (fixed sidebar, 2–3 column grid)
