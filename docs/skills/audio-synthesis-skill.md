# Audio Synthesis Skill — ALGOVISTA

## 1. Architecture
ALGOVISTA uses a zero-dependency **Web Audio API Synthesizer** at `src/utils/audio.ts`. No audio files are bundled or fetched from external CDNs.

## 2. Lifecycle & Mute Controls
- Lazily construct `AudioContext` on the first user gesture (`click`, `keydown`, or `pointerdown`) via `unlockAudio()` so browsers never block playback.
- If `AudioContext` is suspended, call `ctx.resume()` safely inside a try/catch block.
- Persist mute preference to `localStorage` under `algovista_muted_v1`.
- Bind keyboard shortcut `M` to toggle mute globally (ignored inside text inputs).
- Expose `subscribeMute(cb)` so header buttons and indicators stay synchronized.

## 3. Required Synthesis Methods

| Method | Acoustic Profile | Usage |
| --- | --- | --- |
| `playValueTone(value, min, max, durationMs = 110)` | Maps array value logarithmically to `180Hz–880Hz` sine/triangle blend, `5ms` linear attack, exponential release to prevent clicks | Array comparisons, binary search probes, heap inspections |
| `playPointerTick()` | Crisp `520Hz` sine/triangle micro-click (`25ms`) with soft gain | Pointer advances, BFS visits, DP cell focus, linked-list traversal |
| `playSwapChord()` | Dual-tone quick frequency slide (two detuned triangle oscillators sweeping gently) | Array swaps, heap swaps, AVL rotations, valid Arena moves |
| `playSuccessFanfare()` | Ascending C-major arpeggio: `C5 (523.25Hz)`, `E5 (659.25Hz)`, `G5 (783.99Hz)`, `C6 (1046.50Hz)` | Algorithm completion in Studio, challenge victory in Arena |
| `playErrorBuzz()` | Soft `150Hz` sawtooth wobble (`160ms`) through a low-pass filter | Invalid move in Game Arena |

## 4. Safety Guidelines
- Always keep master gain conservative (`0.08`–`0.16`) so playback stays pleasant on headphones.
- Guard every Web Audio call with environment checks (`typeof window !== 'undefined'`) and try/catch blocks so environments without audio output fail silently.
- Never let audio exceptions interrupt state transitions or trace playback.
