import assert from "node:assert/strict";
import { test } from "node:test";
import { polygonCentroid } from "./index.ts";

test("finds the center of a square that does not touch the origin", () => {
  assert.deepEqual(
    polygonCentroid([
      { x: 1, y: 1 },
      { x: 3, y: 1 },
      { x: 3, y: 3 },
      { x: 1, y: 3 },
    ]),
    { x: 2, y: 2 },
  );
});

test("stays accurate when the polygon is far from the origin", () => {
  const far = 1e9;
  assert.deepEqual(
    polygonCentroid([
      { x: far, y: far },
      { x: far + 2, y: far },
      { x: far + 2, y: far + 2 },
      { x: far, y: far + 2 },
    ]),
    { x: far + 1, y: far + 1 },
  );
});

test("throws when there are fewer than 3 points", () => {
  assert.throws(() => polygonCentroid([]), RangeError);
  assert.throws(
    () =>
      polygonCentroid([
        { x: 0, y: 0 },
        { x: 1, y: 1 },
      ]),
    RangeError,
  );
});

test("throws when all points are on a line", () => {
  assert.throws(
    () =>
      polygonCentroid([
        { x: 0, y: 0 },
        { x: 1, y: 1 },
        { x: 2, y: 2 },
      ]),
    RangeError,
  );
});

test("finds the centroid of a right-angled triangle", () => {
  assert.deepEqual(
    polygonCentroid([
      { x: 0, y: 0 },
      { x: 0, y: 6 },
      { x: 3, y: 0 },
    ]),
    { x: 1, y: 2 },
  );
});

test("finds the centroid of an L-shaped polygon", () => {
  assert.deepEqual(
    polygonCentroid([
      { x: 0, y: 0 },
      { x: 2, y: 0 },
      { x: 2, y: 2 },
      { x: 6, y: 2 },
      { x: 6, y: 4 },
      { x: 0, y: 4 },
    ]),
    { x: 2.5, y: 2.5 },
  );
});

test("gives the same result for either winding direction", () => {
  assert.deepEqual(
    polygonCentroid([
      { x: 1, y: 3 },
      { x: 3, y: 3 },
      { x: 3, y: 1 },
      { x: 1, y: 1 },
    ]),
    { x: 2, y: 2 },
  );
});

test("accepts a polygon whose first point is repeated at the end", () => {
  assert.deepEqual(
    polygonCentroid([
      { x: 1, y: 1 },
      { x: 3, y: 1 },
      { x: 3, y: 3 },
      { x: 1, y: 3 },
      { x: 1, y: 1 },
    ]),
    { x: 2, y: 2 },
  );
});
