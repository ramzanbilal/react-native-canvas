import React from 'react';
import { Path } from 'react-native-svg';
import type { StrokeColor, StrokeWidth } from '../../types/drawing';

interface Props {
  d: string;
  color: StrokeColor;
  width: StrokeWidth;
}

export default function ActiveStroke({ d, color, width }: Props) {
  if (!d) return null;
  return (
    <Path
      d={d}
      stroke={color}
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      fill="none"
    />
  );
}
