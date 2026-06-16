import React, { useCallback, useState } from 'react';
import { View } from 'react-native';
import { GestureDetector } from 'react-native-gesture-handler';
import Svg from 'react-native-svg';
import { COLORS, WIDTHS } from '../constants/drawing';
import { useDrawingGesture } from '../hooks/useDrawingGesture';
import type { Stroke, StrokeColor, StrokeWidth } from '../types/drawing';
import ActiveStroke from '../components/canvas/ActiveStroke';
import CompletedStrokes from '../components/canvas/CompletedStrokes';
import { styles } from '../components/canvas/styles';
import Toolbar from '../components/toolbar/Toolbar';

export default function DrawingCanvas() {
  const [completedStrokes, setCompletedStrokes] = useState<Stroke[]>([]);
  const [activePath, setActivePath] = useState('');
  const [strokeColor, setStrokeColor] = useState<StrokeColor>(COLORS[0]);
  const [strokeWidth, setStrokeWidth] = useState<StrokeWidth>(WIDTHS[0]);

  const handleStrokeCommit = useCallback((stroke: Stroke) => {
    setCompletedStrokes((prev) => [...prev, stroke]);
  }, []);

  const handleCancel = useCallback(() => setActivePath(''), []);

  const handleClear = useCallback(() => {
    setCompletedStrokes([]);
    setActivePath('');
  }, []);

  const { gesture, strokeAtBeginRef } = useDrawingGesture({
    strokeColor,
    strokeWidth,
    onPathUpdate: setActivePath,
    onStrokeCommit: handleStrokeCommit,
    onCancel: handleCancel,
  });

  return (
    <View style={styles.root}>
      <GestureDetector gesture={gesture}>
        <View style={styles.canvasContainer}>
          <Svg style={styles.svg}>
            <CompletedStrokes strokes={completedStrokes} />
            <ActiveStroke
              d={activePath}
              color={strokeAtBeginRef.current.color}
              width={strokeAtBeginRef.current.width}
            />
          </Svg>
        </View>
      </GestureDetector>

      <Toolbar
        strokeColor={strokeColor}
        strokeWidth={strokeWidth}
        onColorChange={setStrokeColor}
        onWidthChange={setStrokeWidth}
        onClear={handleClear}
      />
    </View>
  );
}
