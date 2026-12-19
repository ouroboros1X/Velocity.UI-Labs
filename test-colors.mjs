import assert from "node:assert/strict"
import {
  ratio,
  generate,
  scale,
  hex,
  parse,
  pack,
  unpack,
  modes,
  ink,
  formats,
} from "./app/velocity-1/engine.ts"
assert(Math.abs(ratio("#fff", "#000") - 21) < 1e-6)
assert.equal(ratio("#123", "#123"), 1)
assert.equal(hex(parse("hsv(120,100,100)")), "#00FF00")
assert.equal(hex(parse("cmyk(0,100,100,0)")), "#FF0000")
assert.equal(formats(parse("#ffaa0080")).HEX, "#ffaa0080")
assert.throws(() => parse("oops"))
assert.equal(unpack("abcd"), null)
for (const i of modes.keys()) {
  const a = generate(10, i)
  assert.deepEqual(unpack(pack(a)), a)
  for (const x of a) assert(ratio(x, ink(x)) >= 4.5)
}
assert.equal(scale("#ffffff").length, 11)
console.log("Color tests passed")
