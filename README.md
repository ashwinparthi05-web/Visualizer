# ALGOVISTA — Dual-Mode DSA Visualizer Studio & Algorithm Game Arena

A precision dark-mode laboratory for visualizing data structures and algorithms with **immutable execution traces**, **zero-lag 5-language code synchronization** (Python, Rust, C, C#, Java), Web Audio synthesis, and an interactive **Game Arena**.

## Quick Start

> **Prerequisite:** Node.js 18+ (`npm`).

```bash
npm install
npm run dev
```

To type-check and build for production:

```bash
npm run typecheck
npm run build
npm run preview
```

## Architecture

- **Immutable Trace Engine (`src/types/trace.ts`, `src/engines/`)**: Every algorithm executes deterministically into `ExecutionFrame[]`. Studio playback, timeline scrubbing, backward stepping, mid-execution language switching, and Arena answer validation all derive from this single source of truth.
- **Zero-Lag 5-Language Code Follower (`src/components/CodeFollowerPanel.tsx`)**: Exact 1-based `lineMap` entries synchronize **Python, Rust, C, C#, and Java** without losing `stepIndex`.
- **Dual-Mode Workspace**:
  - **Visualizer Studio (`/studio`)**: Custom inputs, speed scaling (`0.25x`–`4x`), timeline scrubber, live Variable Watch table, Recursion Call Stack, Big-O telemetry, and 16 Blueprint algorithm specs.
  - **Game Arena (`/arena`)**: Gamified challenge hub with 3-heart lives, streak multipliers (`1x`–`3x`), progressive hints, error feedback, victory telemetry, and `localStorage` XP persistence.
- **Web Audio API Synthesizer (`src/utils/audio.ts`)**: Zero-dependency procedural tones mapped logarithmically from `180Hz` to `880Hz`, pointer ticks, swap chords, victory arpeggios, and error wobble.

## Complete 200-Algorithm Catalog Across 14 Categories

Every algorithm from `#001` to `#200` is implemented with deterministic `ExecutionFrame[]` trace generation, synchronized 5-language source code (Python, Rust, C, C#, Java), and interactive Game Arena challenges:

1. **Sorting Algorithms** (`#001–#020`, 20 engines)
2. **Searching & Selection** (`#021–#034`, 14 engines)
3. **Arrays, Two Pointers & Sliding Window** (`#035–#048`, 14 engines)
4. **Linked Lists** (`#049–#058`, 10 engines)
5. **Stacks, Queues & Monotonic Structures** (`#059–#070`, 12 engines)
6. **Hashing & Probabilistic Data Structures** (`#071–#082`, 12 engines)
7. **Binary Trees & Balanced Trees** (`#083–#100`, 18 engines)
8. **Heaps, Tries & Range Query Structures** (`#101–#116`, 16 engines)
9. **Graph Traversal & Connectivity** (`#117–#134`, 18 engines)
10. **Shortest Paths, MST & Network Flow** (`#135–#150`, 16 engines)
11. **Dynamic Programming** (`#151–#170`, 20 engines)
12. **Greedy & Backtracking** (`#171–#182`, 12 engines)
13. **String Matching, Alignment & Compression** (`#183–#192`, 10 engines)
14. **Number Theory, Bit Manipulation & Computational Geometry** (`#193–#200`, 8 engines)

## Keyboard Shortcuts

| Key | Action |
| --- | --- |
| `Space` | Play / Pause Studio execution |
| `←` / `→` | Step backward / forward |
| `R` | Reset execution to step 0 |
| `M` | Toggle audio mute |
| `1`–`5` | Switch language (`Python`, `Rust`, `C`, `C#`, `Java`) |
| `/` | Focus catalog search |
| `?` | Open shortcuts modal |

## Modular Design Specifications (`/docs/skills/`)

- `ui-design-system.md`
- `animation-motion-skill.md`
- `audio-synthesis-skill.md`
- `trace-state-machine-skill.md`
- `code-follower-5lang-skill.md`
- `game-arena-mechanics-skill.md`
