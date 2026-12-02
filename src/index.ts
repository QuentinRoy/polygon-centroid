export type Point = { x: number; y: number };

export function polygonCentroid(points: readonly Point[]): Point {
  if (points.length < 3) {
    throw new RangeError("A polygon needs at least 3 points.");
  }

  // Work relative to the first point so large coordinates do not cancel out.
  const origin = points[0];
  const shiftedPoints = points.map((p) => ({
    x: p.x - origin.x,
    y: p.y - origin.y,
  }));

  // Sum over every edge, including the one from the last point back to the
  // first. `cross` is twice the signed area of the triangle between the
  // origin and the edge.
  let twiceArea = 0;
  let momentX = 0;
  let momentY = 0;
  for (let i = 0; i < shiftedPoints.length; i++) {
    const p = shiftedPoints[i];
    const q = shiftedPoints[(i + 1) % shiftedPoints.length];
    const cross = p.x * q.y - q.x * p.y;
    twiceArea += cross;
    momentX += (p.x + q.x) * cross;
    momentY += (p.y + q.y) * cross;
  }

  if (twiceArea === 0) {
    throw new RangeError("The polygon has no area, so it has no centroid.");
  }
  return {
    x: origin.x + momentX / (3 * twiceArea),
    y: origin.y + momentY / (3 * twiceArea),
  };
}
