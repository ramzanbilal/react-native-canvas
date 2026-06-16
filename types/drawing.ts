export interface Point {
  x: number;
  y: number;
}

export type StrokeColor = string;
export type StrokeWidth = number;

export interface Stroke {
  d: string;
  color: StrokeColor;
  width: StrokeWidth;
}
