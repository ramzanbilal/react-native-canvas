import type { Point } from "../types/drawing";

// lerp is linear interpolation to find a mid point value

function lerp(a: number, b: number, t: number): number {
  return a * (1 - t) + b * t;
}

// find the mid point between two points
function mid(a: Point, b: Point): Point {
  return { x: lerp(a.x, b.x, 0.5), y: lerp(a.y, b.y, 0.5) };
}

// nudge each point toward its neighbours to remove sharp corners before drawing and turn them into round corners

function refine(points: Point[]): Point[] {
  if (points.length <= 2) return points;
  return points.map((p, i) => {
    if (i === 0 || i === points.length - 1) return p;
    return mid(mid(points[i - 1], p), mid(p, points[i + 1]));
  });
}

export function buildSmoothPath(points: Point[]): string {
  if (points.length === 0) return "";

  if (points.length === 1) {
    const { x, y } = points[0];
    return `M ${x} ${y} L ${x + 0.1} ${y + 0.1}`;
  }

  const pts = refine(points);
  let d = `M ${pts[0].x} ${pts[0].y}`;

  for (let i = 0; i < pts.length - 1; i++) {
    const anchor = mid(pts[i], pts[i + 1]);
    d += ` Q ${pts[i].x} ${pts[i].y} ${anchor.x} ${anchor.y}`;
  }

  const last = pts[pts.length - 1];
  d += ` L ${last.x} ${last.y}`;

  return d;
}

// M means move to place the pen at the starting position without drawing anything.
// L means line to draw a straight line from the current position to the specified point.
// Q means quadratic Bézier curve draw a curve from the current position to the specified point, using a control point halfway between the current position and the specified point.
