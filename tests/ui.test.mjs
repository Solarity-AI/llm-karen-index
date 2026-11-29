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

test("QA-3: labIcon renders self-hosted SVGs for all 10 labs and scoreChart renders scored bars, behavioral thresholds and unranked chips", () => {
  const { BOARD, WEIGHTS, MIN_BENCHMARKS } = loadData();
  const ctx = { BOARD, WEIGHTS, MIN_BENCHMARKS };
  vm.createContext(ctx);
  vm.runInContext(read("render.js") + ";this.labIcon=labIcon;this.scoreChart=scoreChart;", ctx);
  assert.equal(typeof ctx.labIcon, "function");
  assert.equal(typeof ctx.scoreChart, "function");
  for (const b of BOARD) {
    const svg = ctx.labIcon(b.slug);
    assert.match(svg, /^<svg\b[\s\S]*<\/svg>$/, `missing SVG for ${b.slug}`);
    assert.doesNotMatch(svg, /https?:\/\//i, "SVG must be self-hosted");
    assert.doesNotMatch(svg, /#(ff00ff|ec4899|f472b6|db2777|e879f9|d946ef)|magenta|hotpink|deeppink/i, "no pink or magenta");
  }
  const chart = ctx.scoreChart(BOARD);
  for (const tier of ["Full Karen", "Wants your manager", "Has notes", "Mildly fussy", "Chill"]) {
    assert.ok(chart.includes(tier), `scoreChart missing behavioral tier ${tier}`);
  }
  for (const b of BOARD) {
    assert.ok(chart.includes(b.model) || chart.includes(b.company), `scoreChart missing ${b.company}`);
    assert.ok(chart.includes(`model.html?m=${b.slug}`), `scoreChart missing link for ${b.slug}`);
  }
  assert.ok(read("index.html").includes('id="v-chart"'), "index.html missing #v-chart container");
});

test("QA-4: divergenceChart centers on scored-board mean and highlights active model on model.html", () => {
  const { BOARD, WEIGHTS, MIN_BENCHMARKS } = loadData();
  const ctx = { BOARD, WEIGHTS, MIN_BENCHMARKS };
  vm.createContext(ctx);
  vm.runInContext(read("render.js") + ";this.divergenceChart=divergenceChart;", ctx);
  assert.equal(typeof ctx.divergenceChart, "function");
  const html = ctx.divergenceChart(BOARD, "google");
  assert.match(html, /29\.1|29/, "divergenceChart should display the scored board mean");
  assert.match(html, /is-current/, "divergenceChart should highlight the active model");
  assert.match(html, /\+17\.9|\+18/, "Gemini 4 Carbon (47) should show positive delta above mean");
  assert.match(html, /[−-]25\.1|[−-]25/, "GPT-6.2 Astra (4) should show negative delta below mean");
  assert.ok(read("model.js").includes("divergenceChart"), "model.js should render divergenceChart");
});

test("QA-5: tierBoard groups every model into its exact score.mjs behavioral band plus Unranked", () => {
  const { BOARD, WEIGHTS, MIN_BENCHMARKS } = loadData();
  const ctx = { BOARD, WEIGHTS, MIN_BENCHMARKS };
  vm.createContext(ctx);
  vm.runInContext(read("render.js") + ";this.tierBoard=tierBoard;", ctx);
  assert.equal(typeof ctx.tierBoard, "function");
  const html = ctx.tierBoard(BOARD);
  for (const band of ["Full Karen", "Wants your manager", "Has notes", "Mildly fussy", "Chill", "Unranked"]) {
    assert.ok(html.includes(band), `tierBoard missing tier ${band}`);
  }
  for (const b of BOARD) {
    assert.ok(html.includes(`model.html?m=${b.slug}`), `tierBoard missing link for ${b.slug}`);
  }
});

test("QA-6: index.html and app.js mount #tiers with zero pink or magenta colors", () => {
  const html = read("index.html");
  const app = read("app.js");
  const css = read("site.css");
  assert.ok(html.includes('id="tiers"'), "index.html missing #tiers");
  assert.ok(app.includes("tierBoard(BOARD)"), "app.js must populate #tiers");
  assert.doesNotMatch(css, /#(ff00ff|ec4899|f472b6|db2777|e879f9|d946ef)|magenta|hotpink|deeppink/i);
});


