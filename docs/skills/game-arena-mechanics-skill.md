# Game Arena Mechanics Skill — ALGOVISTA

## 1. Dual-Mode Separation
ALGOVISTA maintains a strict separation between:
- **Visualizer Studio (`/studio`)**: Precision sandbox for custom inputs, scrubbing, recursion inspection, and passive/stepped analysis.
- **Game Arena (`/arena`)**: Gamified challenge hub where players *execute* the algorithm themselves step-by-step while the live 5-language Code Follower highlights the exact line currently in their hands.

## 2. Challenge Hub & Progression
- Present all 12 implemented engines as playable Arena challenges with unique game titles (e.g., *Bubble Duel*, *Midpoint Sniper*, *Wavefront Explorer*, *Shortest Path Navigator*, *Tree Balancer*, *DP Matrix Architect*).
- Persist player progression safely in `localStorage` under `algovista_arena_progress_v1`:
  - `totalXp`: cumulative XP earned.
  - `records[algorithmId]`: `{ completed, bestXp, bestAccuracy, attempts }`.
- Derive rank badges dynamically from `totalXp`:
  - `0+`: Novice Tracer
  - `250+`: Pointer Apprentice
  - `700+`: Graph Tactician
  - `1400+`: Complexity Architect
  - `2500+`: Grandmaster Strategist

## 3. Interactive Gameplay Loop
1. Each challenge initializes at `stepIndex = 0` with `3` hearts, `streak = 0`, `multiplier = 1x`, and `sessionXp = 0`.
2. Non-interactive setup/transition frames (frames without `gameStep`) auto-advance at a brisk, readable pace (`~380ms`) with subtle Web Audio feedback until pausing on the next frame that contains `gameStep` or reaching the final completion frame.
3. Supported `GameChallengeStep.type` interactions:
   - `choose-option`: Player picks the correct algorithmic decision button (e.g., *Swap* vs *Keep*, *Go Left* vs *Go Right*, *Relax Edge* vs *Keep Distance*, *Include* vs *Exclude*).
   - `select-node`: Player clicks directly on the matching bar, graph node, or index inside the visualizer.
   - `select-cell`: Player clicks directly on the target DP matrix cell.
   - `select-pair`: Player clicks the two participating elements in order.
4. Correct answer:
   - Increment `streak` (`multiplier = Math.min(3, 1 + Math.floor(streak / 3))`).
   - Award `Math.round((usedHint ? gameStep.xpReward * 0.6 : gameStep.xpReward) * multiplier)` XP.
   - Play `playSwapChord()` / `playPointerTick()`, trigger floating `+XP` pop animation, and advance to the next frame.
5. Incorrect answer:
   - Lose `1` heart, reset `streak` to `0`, reset multiplier to `1x`.
   - Play `playErrorBuzz()`, trigger `shake-error` animation, briefly flash error highlight on the wrong target.
   - If hearts reach `0`, display the Out-of-Lives summary modal with `"Play Again"`, `"Open in Studio"`, and `"Return to Hub"`.
6. Utility controls during play:
   - **Hint**: Reveals `gameStep.hint` (reduces that step's XP reward to 60%).
   - **Reveal Step**: Shows the correct answer and advances with 0 XP for that step so players never get permanently stuck.
   - **Inspect in Studio**: Opens the exact algorithm at the current frame in `/studio`.

## 4. Victory Telemetry
Completing all interactive decision steps triggers `playSuccessFanfare()`, records the best XP/accuracy in `localStorage`, and opens a crisp Victory Modal displaying Accuracy %, Max Streak, Total XP Earned, and direct actions (`Play Again`, `Open in Studio`, `Next Challenge`).
