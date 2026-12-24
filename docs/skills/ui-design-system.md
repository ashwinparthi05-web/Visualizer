# UI Design System — ALGOVISTA

## 1. Aesthetic Direction
Precision dark-mode laboratory inspired by Linear, Vercel, Raycast, and Apple Developer tools. Surfaces stay calm and deep so semantic algorithm state colors and active code lines immediately command attention.

## 2. Color Palette (CSS Custom Properties)
Define on `:root` in `src/index.css`:

| Token | Value | Usage |
| --- | --- | --- |
| `--bg-void` | `#060911` | App canvas background |
| `--bg-surface` | `#0C1222` | Panels, sidebars, toolbars |
| `--bg-elevated` | `#131C31` | Cards, dropdowns, active rows, controls |
| `--bg-glass` | `rgba(12, 18, 34, 0.78)` | Sticky nav and overlay surfaces with `backdrop-filter: blur(16px)` |
| `--border-subtle` | `rgba(148, 163, 184, 0.12)` | Hairline dividers and resting card borders |
| `--border-active` | `rgba(6, 182, 212, 0.45)` | Active/focused borders and interactive rings |
| `--text-primary` | `#F1F5F9` | Primary headings, labels, values |
| `--text-secondary` | `#94A3B8` | Descriptions, metadata, secondary actions |
| `--text-muted` | `#64748B` | Captions, line numbers, subtle hints |

## 3. Semantic Algorithm State Colors
Every visualizer shares the same semantic mapping so learners build instant visual fluency across sorting, searching, graphs, trees, and DP:

| State Role | Hex (Fill / Stroke) | Glow (`box-shadow`) |
| --- | --- | --- |
| `idle / default` | `#334155` / `#64748B` | none |
| `active / pointer / pivot` | Electric Cyan `#06B6D4` | `0 0 18px rgba(6, 182, 212, 0.35)` |
| `compare` | Amber `#F59E0B` | `0 0 18px rgba(245, 158, 11, 0.35)` |
| `swap / mutate / write` | Coral/Rose `#F43F5E` | `0 0 18px rgba(244, 63, 94, 0.4)` |
| `sorted / confirmed / shortest` | Emerald `#10B981` | `0 0 16px rgba(16, 185, 129, 0.3)` |
| `visited / frontier / queued` | Indigo `#6366F1` | `0 0 16px rgba(99, 102, 241, 0.3)` |
| `error / wrong-move / cycle` | Red `#EF4444` | `0 0 18px rgba(239, 68, 68, 0.4)` |

## 4. Typography
- **UI Font:** `Inter`, system-ui, -apple-system, sans-serif.
- **Code / Metrics / Indices / Pointers:** `JetBrains Mono`, `Fira Code`, monospace.
- **Tabular Numerals:** Apply `font-variant-numeric: tabular-nums` to step counters, array indices, metrics, variable values, DP matrix cells, timers, and XP counters so values never jitter during rapid playback.

## 5. Layout Dimensions & Responsive Breakpoints
- **Top Navigation Bar:** `56px` height, sticky top (`z-40`), glassmorphic surface (`--bg-glass`), subtle bottom border.
- **Left Catalog Rail:** `290px` fixed on desktop (`>= 1024px`). Converts to a collapsible slide-over drawer with dim backdrop on `< 1024px`.
- **Right Code Follower Rail:** `420px`–`480px` default (`440px`), resizable between `360px` and `560px` via a left-edge drag handle on desktop (`>= 1024px`). Converts to a collapsible tabbed bottom drawer on `< 1024px`.
- **Center Stage:** `flex: 1`, `min-height: 480px`, generous padding, dot-grid subtle background:
  ```css
  background-image: radial-gradient(rgba(148, 163, 184, 0.08) 1px, transparent 1px);
  background-size: 24px 24px;
  ```

## 6. Component Craft Rules
- Keep hairline borders (`1px solid var(--border-subtle)`) and subtle elevation changes instead of heavy drop shadows.
- Every interactive control must have a crisp `:hover` and `:focus-visible` cyan ring state.
- Use Lucide icons sized `14px`–`18px` with consistent `1.75`–`2` stroke width.
- Never allow dead buttons or stub controls: every tab, filter, preset, language switch, and action button updates live state.
