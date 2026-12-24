# 5-Language Code Follower Skill — ALGOVISTA

## 1. Zero-Lag Language Synchronization
Every `AlgorithmEngine` ships complete, idiomatic source code in five languages:
- `python` (Python)
- `rust` (Rust)
- `c` (C)
- `csharp` (C#)
- `java` (Java)

Switching the active language tab updates only `language: LanguageKey`. It **never** resets `stepIndex`, pauses playback, or mutates visualizer state.

## 2. Exact 1-Based `lineMap` Invariants
- Every `ExecutionFrame.lineMap` contains all 5 keys: `python`, `rust`, `c`, `csharp`, `java`.
- Line numbers are **1-based** matching the split lines (`code[lang].split('\n')`).
- Every line number `n` MUST satisfy `1 <= n <= code[lang].split('\n').length`.
- Active line arrays should point directly at the conceptual equivalent line (loop check, comparison, swap, recursive call, return, relaxation, rotation, or DP recurrence) in every language.

## 3. Syntax Highlighting
Use the zero-dependency tokenizer at `src/utils/syntaxHighlight.ts` so code highlighting requires no runtime CDN or heavy parser bundle. Token classes map cleanly to our dark laboratory palette:
- `keyword`: soft violet/indigo (`#C084FC`)
- `type`: electric cyan (`#38BDF8`)
- `number`: warm amber (`#FBBF24`)
- `string`: emerald (`#34D399`)
- `comment`: muted slate (`#64748B`, italic)
- `func`: crisp sky blue (`#60A5FA`)
- `plain`: primary slate (`#E2E8F0`)

## 4. Scrolling, Visual Callouts & Inspection Tabs
- Active lines render with a `3px` Electric Cyan left bar, subtle cyan wash (`rgba(6, 182, 212, 0.14)`), and smooth `scrollIntoView({ block: 'nearest', behavior: 'smooth' })`.
- In **Game Arena** mode, active line rows also display a crisp `"EXECUTE"` badge so learners connect the move they are about to play directly to the exact line of source code.
- Include a one-click **Copy** button showing temporary `"Copied"` confirmation.
- Below the code viewport, provide 3 synchronized inspection tabs:
  1. **Variables** — `tabular-nums` watch table that briefly highlights values changed since `frames[stepIndex - 1]`.
  2. **Call Stack** — Live recursion/execution frame stack ordered top-down with the active frame emphasized.
  3. **Complexity** — Best/Average/Worst Time Complexity, Space Complexity, and live operation telemetry (`comparisons`, `swaps`, `operations`).

## 5. Resizable Desktop Rail & Mobile Drawer
- On desktop (`>= 1024px`), allow horizontal dragging along the panel's left border to resize between `360px` and `560px` (default `440px`).
- On `< 1024px`, render as a tabbed bottom drawer toggleable from the top navigation bar so the visualizer retains generous screen area.
