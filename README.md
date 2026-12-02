# @quentinroy/polygon-centroid

[![CI](https://github.com/QuentinRoy/polygon-centroid/actions/workflows/ci.yml/badge.svg)](https://github.com/QuentinRoy/polygon-centroid/actions/workflows/ci.yml)
[![npm version](https://img.shields.io/npm/v/@quentinroy/polygon-centroid.svg)](https://www.npmjs.com/package/@quentinroy/polygon-centroid)

Find the centroid (the center of mass) of a polygon.

## Install

```sh
npm install @quentinroy/polygon-centroid
```

You need Node 22 or later. The package is an ES module and includes TypeScript types.

## Example

```js
import { polygonCentroid } from "@quentinroy/polygon-centroid";

const centroid = polygonCentroid([
  { x: 0, y: 0 },
  { x: 0, y: 1 },
  { x: 1, y: 1 },
]);
// { x: 0.3333333333333333, y: 0.6666666666666666 }
```

## API

### `polygonCentroid(points)`

Takes an array of `{ x, y }` points, one per corner, in order. Clockwise and counterclockwise both work. The last corner connects back to the first, so you don't need to repeat the first point at the end (though you can).

Returns the centroid as `{ x, y }`.

Throws a `RangeError` if you pass fewer than 3 points, or if the points enclose no area (for example, they all sit on one line).

The polygon's edges must not cross each other. The function doesn't check this, and the result is meaningless for a polygon that crosses itself.

## License

MIT
