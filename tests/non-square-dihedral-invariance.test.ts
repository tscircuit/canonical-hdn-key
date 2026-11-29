import { expect, test } from "bun:test"
import { KeyComputer } from "../lib/index"

test("non-square rectangles distinguish long-edge vs short-edge ports while preserving 90deg rotation invariance", () => {
  for (const opts of [
    { binsPerSide: 64, ratioBucketsPerOctave: 8 },
    { binsPerSide: 0, ratioBucketsPerOctave: 0 },
  ]) {
    const kc = new KeyComputer(opts)
    const wideLongEdges = kc.computeActualNetKey(
      kc.buildProblem({
        center: { x: 5, y: 1 },
        width: 10,
        height: 2,
        portPoints: [
          { x: 2.5, y: 0, z: 0, rootConnectionName: "n1" },
          { x: 2.5, y: 2, z: 0, rootConnectionName: "n1" },
        ],
      }),
    )
    const wideShortEnds = kc.computeActualNetKey(
      kc.buildProblem({
        center: { x: 5, y: 1 },
        width: 10,
        height: 2,
        portPoints: [
          { x: 10, y: 0.5, z: 0, rootConnectionName: "n1" },
          { x: 0, y: 0.5, z: 0, rootConnectionName: "n1" },
        ],
      }),
    )
    const portraitRotated90 = kc.computeActualNetKey(
      kc.buildProblem({
        center: { x: 1, y: 5 },
        width: 2,
        height: 10,
        portPoints: [
          { x: 2, y: 2.5, z: 0, rootConnectionName: "n1" },
          { x: 0, y: 2.5, z: 0, rootConnectionName: "n1" },
        ],
      }),
    )

    expect(Array.from(wideLongEdges.words)).toEqual(
      Array.from(portraitRotated90.words),
    )
    expect(Array.from(wideLongEdges.words)).not.toEqual(
      Array.from(wideShortEnds.words),
    )
  }
})
