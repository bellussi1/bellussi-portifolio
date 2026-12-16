import { test } from "node:test";
import assert from "node:assert/strict";
import { strand } from "../src/scripts/strand.ts";

test("the ribbon converges at one exit without moving its endpoints on pointer input", () => {
  for (const progress of [0, 0.5, 1]) {
    const ends = new Set();
    for (let i = 0; i < 46; i++) {
      const path = strand(i, progress, 0, 0);
      const shifted = strand(i, progress, 200, -150);
      const points = path.match(/-?[\d.]+/g).map(Number);
      assert.equal(points.length, 8);
      assert.equal(points[1], -50);
      assert.equal(points[7], 850);
      ends.add(points[6]);
      assert.notEqual(path, shifted);
      assert.equal(path.split(" C")[0], shifted.split(" C")[0]);
      assert.equal(path.split(" ").slice(-2).join(" "), shifted.split(" ").slice(-2).join(" "));
    }
    assert.equal(ends.size, progress === 1 ? 1 : 46);
  }
});
