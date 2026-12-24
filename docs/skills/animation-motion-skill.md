# Animation & Motion Skill — ALGOVISTA

## 1. Easing & Duration Scaling
- **Primary Spring Curve:** `cubic-bezier(0.22, 1, 0.36, 1)` (fast deceleration, zero overshoot).
- **Dynamic Speed Scaling:** Every transition duration scales inversely with the user's playback speed selector:
  ```ts
  export function clampDuration(speed: number): number {
    return Math.max(80, Math.min(700, Math.round(450 / Math.max(speed, 0.25))));
  }
  ```
- Apply `durationMs` inline (`transitionDuration: `${durationMs}ms``) so stepping at `0.25x` feels deliberate and pedagogical, while `4x` remains crisp and legible.

## 2. Renderer-Specific Motion Rules

### Arrays / Bars (`ArrayVisualizer`)
- Smooth transitions on height, fill color, glow shadow, and `transform`.
- Active comparison, pivot, or swap elements lift upward by `transform: translateY(-8px)` to establish clear visual hierarchy.
- Swapping elements pulse with Coral/Rose (`#F43F5E`) glow and brief horizontal motion cues.
- Pointer tags (`i`, `j`, `pivot`, `low`, `mid`, `high`, `k`) smoothly follow active indices.

### Graphs (`GraphVisualizer`)
- Animated SVG edge `stroke-dashoffset` pulse (`edge-pulse` keyframes) when `edge.active === true` during relaxation or traversal discovery.
- Nodes scale up (`transform: scale(1.12)`) when popped from Queue/Priority Queue or marked `active`.
- Nodes in the `frontier` role display an animated pulsing outer ring (`frontier-ring` keyframes).
- Confirmed shortest-path / tree edges settle into solid Emerald (`#10B981`).

### Trees & Heaps (`TreeHeapVisualizer`)
- Edges use smooth cubic Bézier SVG curves:
  ```
  M x1 y1 C x1 midY, x2 midY, x2 y2
  ```
  where `midY = (y1 + y2) / 2`.
- Positions transition smoothly during AVL rotations and Heap bubble-up / sift-down steps.
- Pill badges display each node's balance factor (`bf`) on AVL trees or 0-based index (`idx`) on Min-Heaps.

### Matrices / DP Tables (`MatrixVisualizer`)
- Active cell displays a glowing cyan/coral focus ring.
- SVG overlay renders curved dependency arrows with arrowheads from parent subproblem cells—`(i-1, j)`, `(i, j-1)`, `(i-1, j-1)`, or `(i-1, w-wt)`—directly into the active cell `(i, j)`.
- Optional short edge labels (`+1`, `top`, `left`, `take`, `skip`) clarify the recurrence relation at a glance.

### Linked Lists & Stack Chambers
- Linked list cards transition smoothly between `idle`, `active`, `compare`, and `swap` states; reversed pointers curve cleanly underneath nodes so arrow directions never overlap.
- Stack elements slide/fade in cleanly from above with a `TOP` indicator tracking the head of the stack.

## 3. Micro-Feedback & Error Motion
- Wrong answers in Game Arena trigger a crisp horizontal `shake-error` animation (`280ms`) and red border glow.
- Floating `+XP` reward popups drift upward and fade out (`xp-pop` keyframes).
- Code Follower highlights glide cleanly via `scrollIntoView({ block: 'nearest', behavior: 'smooth' })`.

## 4. Accessibility (`prefers-reduced-motion`)
In `src/index.css`, wrap all keyframe animations and transition rules under:
```css
@media (prefers-reduced-motion: reduce) {
  *, *::before, *::after {
    animation-duration: 0.01ms !important;
    animation-iteration-count: 1 !important;
    transition-duration: 0.01ms !important;
    scroll-behavior: auto !important;
  }
}
```
State changes remain 100% legible via semantic color fills, borders, and labels even when motion is disabled.
