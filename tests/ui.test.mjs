import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import vm from "node:vm";
import { loadData } from "./helpers.mjs";

const read = p => readFileSync(new URL(`../${p}`, import.meta.url), "utf8");

test("QA-1: mobile leaderboard keeps all 5 numeric comparison columns accessible inside .board scroll box", () => {
  const html = read("index.html");
  const app = read("app.js");
  const css = read("site.css");
  // The 5 sortable metric columns (overRefusal, preachiness, condescension, pop, aa) must not carry hide-sm
  for (const col of ["overRefusal", "preachiness", "condescension", "pop", "aa"]) {
    const thMatch = html.match(new RegExp(`<th[^>]*data-sort="${col}"[^>]*>`));
    assert.ok(thMatch, `missing header for ${col}`);
    assert.doesNotMatch(thMatch[0], /\bhide-sm\b/, `${col} header should remain visible on mobile`);
  }
  assert.equal((app.match(/class="num hide-sm"/g) || []).length, 0, "numeric cells should remain visible on mobile");
  assert.match(css, /\.board\{[^}]*overflow-x:auto/, ".board must scroll horizontally");
});

test("QA-2: leaderboard supports URL ?sort= and ?dir= state, unsorted affordance arrows, and right-aligned numeric columns", () => {
  const app = read("app.js");
  const css = read("site.css");
  assert.match(css, /th\[aria-sort="none"\]\s*\.arr::after/, "unsorted columns must show a sort affordance");
  assert.match(css, /\.numcol[\s,{][^}]*text-align:right|\.num\{[^}]*text-align:right/, "numeric columns must right-align");

  // Simulate loading index.html with ?sort=preachiness&dir=desc in a minimal DOM stub
  const { BOARD, SAMPLE, ASOF, METHOD, WEIGHTS, MIN_BENCHMARKS } = loadData();
  const els = {
    upd: {}, sample: {}, "m-scored": {}, popmethod: {}, "w-o": {}, "w-p": {}, "w-c": {},
    podium: {}, rows: {}, status: {}, cards: {},
  };
  const ths = ["score", "overRefusal", "preachiness", "condescension", "pop", "aa"].map(k => ({
    dataset: { sort: k },
    attrs: { "aria-sort": k === "score" ? "descending" : "none" },
    setAttribute(name, val) { this.attrs[name] = val; },
    btn: { textContent: k, parentElement: null, addEventListener() {} },
  }));
  ths.forEach(t => { t.btn.parentElement = t; });
  let replacedUrl = null;
  const ctx = {
    BOARD, SAMPLE, ASOF, METHOD, WEIGHTS, MIN_BENCHMARKS,
    location: { search: "?sort=pop&dir=asc", pathname: "/", hash: "" },
    history: { replaceState(_s, _t, url) { replacedUrl = url; } },
    URLSearchParams,
    document: {
      getElementById: id => els[id] || (els[id] = {}),
      querySelectorAll: sel => sel === "th[data-sort]" ? ths : sel === "th[data-sort] button" ? ths.map(t => t.btn) : [],
    },
  };
  vm.createContext(ctx);
  vm.runInContext(read("render.js") + "\n" + app, ctx);
  // OpenAI is pop #1, so when ?sort=pop&dir=asc is respected, GPT-6.2 Astra appears first in #rows
  assert.match(els.rows.innerHTML, /^[\s\S]*?GPT-6\.2 Astra[\s\S]*?Gemini 4 Carbon/, "pop=asc should put #1 OpenAI first");
  const popTh = ths.find(t => t.dataset.sort === "pop");
  assert.equal(popTh.attrs["aria-sort"], "ascending");
  void replacedUrl;
});
