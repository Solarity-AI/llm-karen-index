import { test } from "node:test";
import assert from "node:assert/strict";
import { scoreAll, label, WEIGHTS } from "../scripts/score.mjs";

const m = (benchmark, value, extra = {}) => ({ benchmark, metric: "rate", value, higherIsMoreKaren: true, modelTested: "x", ...extra });
const co = (company, karen) => ({ company, karen: { overRefusal: [], preachiness: [], condescension: [], ...karen } });

test("weights sum to 1 and refusals weigh most", () => {
  assert.equal(Math.round(Object.values(WEIGHTS).reduce((a, b) => a + b, 0) * 100), 100);
  assert.equal(Math.max(...Object.values(WEIGHTS)), WEIGHTS.overRefusal);
});

test("a benchmark is scaled 0-100 across the models it covers", () => {
  const s = scoreAll([co("A", { overRefusal: [m("B", 10)] }), co("B", { overRefusal: [m("B", 20)] }), co("C", { overRefusal: [m("B", 30)] })]);
  assert.deepEqual(s.map(x => x.parts.overRefusal), [0, 50, 100]);
  assert.deepEqual(s.map(x => x.score), [0, 50, 100]);
});

test("higherIsMoreKaren false flips the scale (a compliance rate)", () => {
  const s = scoreAll(["A", "B", "C"].map((n, i) => co(n, { overRefusal: [m("C", 90 - i * 10, { higherIsMoreKaren: false })] })));
  assert.deepEqual(s.map(x => x.parts.overRefusal), [0, 50, 100]);
});

test("a benchmark covering fewer than 3 models is not scored", () => {
  const s = scoreAll([co("A", { overRefusal: [m("Rare", 10)] }), co("B", { overRefusal: [m("Rare", 90)] }), co("C", {})]);
  assert.ok(s.every(x => x.score === null && x.label === "Not enough data"));
});

test("previous-version measurements never count", () => {
  const s = scoreAll(["A", "B", "C"].map((n, i) => co(n, { overRefusal: [m("B", i * 10, { previousVersion: i === 2 })] })));
  // only 2 current measurements remain, below the coverage minimum
  assert.ok(s.every(x => x.score === null));
});

test("a missing part drops out and the other weights are rescaled", () => {
  const cs = ["A", "B", "C"].map((n, i) => co(n, { overRefusal: [m("R", i * 10)], preachiness: i === 2 ? [] : [m("P", i * 10)] }));
  cs.push(co("D", { preachiness: [m("P", 40)] }));
  const s = scoreAll(cs);
  assert.equal(s[2].parts.preachiness, null);
  assert.deepEqual(s[2].missing, ["preachiness", "condescension"]);
  assert.equal(s[2].score, 100); // only its refusals part counts
});

test("the own test feeds in as 1 more benchmark per part", () => {
  const own = { version: "v1", results: { A: { overRefusal: 5 }, B: { overRefusal: 25 }, C: { overRefusal: 45 } } };
  const s = scoreAll(["A", "B", "C"].map(n => co(n, {})), own);
  assert.deepEqual(s.map(x => x.score), [0, 50, 100]);
  assert.match(s[0].used[0], /Solarity Karen Test/);
});

test("labels cover the whole 0-100 range", () => {
  assert.deepEqual([0, 19, 20, 45, 60, 80, 100, null].map(label), ["Chill", "Chill", "Mildly fussy", "Has notes", "Wants your manager", "Full Karen", "Full Karen", "Not enough data"]);
});
