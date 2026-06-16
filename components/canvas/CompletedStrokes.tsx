import React, { memo } from 'react';
import { Path } from 'react-native-svg';
import type { Stroke } from '../../types/drawing';

interface Props {
  strokes: Stroke[];
}

const CompletedStrokes = memo(({ strokes }: Props) => (
  <>
    {strokes.map((s, i) => (
      <Path
        key={i}
        d={s.d}
        stroke={s.color}
        strokeWidth={s.width}
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
      />
    ))}
  </>
));

export default CompletedStrokes;
