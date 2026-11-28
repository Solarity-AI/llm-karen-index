import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { loadData } from "./helpers.mjs";

const { SAMPLE, BOARD, ASOF } = loadData();
const db = JSON.parse(readFileSync(new URL("../data/models.json", import.meta.url), "utf8"));

test("the board has exactly 10 models, most Karen first", () => {
  assert.equal(BOARD.length, 10);
  const s = BOARD.map(b => b.score ?? -1);
  assert.deepEqual(s, [...s].sort((a, b) => b - a));
});

test("data.js matches data/models.json (sample flag and date)", () => {
  assert.equal(SAMPLE, !!db.sample);
  assert.equal(ASOF, db.asOf);
});

test("every shown measurement has a https source", () => {
  for (const b of BOARD) for (const m of b.meas) assert.match(m.source, /^https:\/\//, `${b.company} ${m.benchmark}`);
});

test("the page shows a sample banner that app.js turns on for sample data", () => {
  const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
  const app = readFileSync(new URL("../app.js", import.meta.url), "utf8");
  assert.match(html, /id="sample"[^>]*hidden/);
  assert.match(app, /getElementById\("sample"\)\.hidden=!SAMPLE/);
});
