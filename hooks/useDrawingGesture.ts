import { useRef, useMemo } from "react";
import { Gesture } from "react-native-gesture-handler";
import { buildSmoothPath } from "../utils/smoothing";
import type { Point, Stroke, StrokeColor, StrokeWidth } from "../types/drawing";

interface Options {
  strokeColor: StrokeColor;
  strokeWidth: StrokeWidth;
  onPathUpdate: (path: string) => void;
  onStrokeCommit: (stroke: Stroke) => void;
  onCancel: () => void;
}

export function useDrawingGesture({
  strokeColor,
  strokeWidth,
  onPathUpdate,
  onStrokeCommit,
  onCancel,
}: Options) {
  const pointsRef = useRef<Point[]>([]);
  const strokeAtBeginRef = useRef({ color: strokeColor, width: strokeWidth });
  const callbacksRef = useRef({ onPathUpdate, onStrokeCommit, onCancel });
  callbacksRef.current = { onPathUpdate, onStrokeCommit, onCancel };

  // pan gesture handler to handle the drawing gesture and commit the stroke when the finger is lifted
  // this is standard react-native-gesture-handler API.
  const pan = useMemo(
    () =>
      Gesture.Pan()
        .runOnJS(true)
        .minDistance(2)
        .onBegin((e) => {
          strokeAtBeginRef.current = { color: strokeColor, width: strokeWidth };
          pointsRef.current = [{ x: e.x, y: e.y }];
          callbacksRef.current.onPathUpdate(buildSmoothPath(pointsRef.current));
        })
        .onUpdate((e) => {
          pointsRef.current.push({ x: e.x, y: e.y });
          callbacksRef.current.onPathUpdate(buildSmoothPath(pointsRef.current));
        })
        .onEnd(() => {
          const d = buildSmoothPath(pointsRef.current);
          if (d) {
            callbacksRef.current.onStrokeCommit({
              d,
              color: strokeAtBeginRef.current.color,
              width: strokeAtBeginRef.current.width,
            });
          }
          pointsRef.current = [];
          callbacksRef.current.onPathUpdate("");
        })
        .onFinalize(() => {
          if (pointsRef.current.length > 0) {
            pointsRef.current = [];
            callbacksRef.current.onPathUpdate("");
          }
        }),
    [strokeColor, strokeWidth],
  );

  // Dedicated tap handler — Pan requires movement to activate so it never
  // fires onEnd for a static tap. Tap gesture handles that case reliably.
  const tap = useMemo(
    () =>
      Gesture.Tap()
        .runOnJS(true)
        .onEnd((e) => {
          const d = buildSmoothPath([{ x: e.x, y: e.y }]);
          if (d) {
            callbacksRef.current.onStrokeCommit({
              d,
              color: strokeAtBeginRef.current.color,
              width: strokeAtBeginRef.current.width,
            });
          }
        }),
    [],
  );

  const gesture = useMemo(() => Gesture.Simultaneous(pan, tap), [pan, tap]);

  return { gesture, strokeAtBeginRef };
}
