# draw-canvas

A focused freehand drawing canvas built with Expo (TypeScript), `react-native-svg`, and `react-native-gesture-handler`. Strokes are smooth even during fast scribbling — no external smoothing library is used.

---

## Smoothing Algorithm — Midpoint Quadratic Bézier

Raw touch input arrives as discrete `{x, y}` samples at ~60 Hz. Connecting them with straight lines produces a jagged "connect-the-dots" appearance. The fix is to run every consecutive pair of samples through a **quadratic Bézier curve**:

```
For each pair (points[i], points[i+1]):
  mid = midpoint(points[i], points[i+1])

  SVG command: Q points[i].x points[i].y  mid.x mid.y
               ↑ control point            ↑ end point
```

Because every segment **ends exactly at the midpoint** between two raw samples, consecutive segments share that endpoint. Shared endpoints mean the path is **C1 continuous** — smooth with no kinks — even when samples are far apart (fast scribbling).

The final sample is unreachable by the midpoint loop (it would be the midpoint between itself and nothing), so a straight `L` command closes the gap right under the user's fingertip.

See `utils/smoothing.ts` for the implementation.

---

## Active / Committed Stroke Split

Rendering all strokes in a single React component would re-render the entire stroke history on every touch-move event (~60 fps). For a canvas with many strokes this is expensive.

The solution is to keep two separate data structures:

| Structure | Type | Changes when |
|---|---|---|
| `completedStrokes` | `State<Stroke[]>` | Finger lifts (stroke committed) |
| `activePath` | `State<string>` | Every touch-move event |

`completedStrokes` is rendered by a `React.memo`-wrapped child component (`CompletedStrokes`). Because the array reference only changes when a stroke is committed, `memo` bails out during active drawing — the reconciler skips it entirely, and only the single active `<Path>` element is re-evaluated on each frame.

Raw touch points for the in-progress stroke are accumulated in a `useRef` (no state, no re-render), and only the derived SVG string (`activePath`) is stored in state to drive the active path's render.

---

## Stack

- Expo SDK 56 / React Native 0.85.3
- `react-native-svg` — SVG renderer (`<Svg>`, `<Path>`)
- `react-native-gesture-handler` v2 — pan gesture with `.runOnJS(true)` and `.minDistance(0)`
