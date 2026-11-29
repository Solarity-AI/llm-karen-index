import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const css = readFileSync(new URL("../fonts.css", import.meta.url), "utf8");

test("page loads no third-party resources (fonts are self-hosted)", () => {
  // canonical links are not fetched by browsers, so they are not loads
  const loads = [...html.matchAll(/<(?:link|script)[^>]+(?:href|src)="([^"]+)"[^>]*>/g)].filter(m => !/rel="canonical"/.test(m[0])).map(m => m[1]);
  assert.deepEqual(loads.filter(u => /^https?:|^\/\//.test(u)), []);
  assert.doesNotMatch(css, /https?:\/\//);
});

test("CSP only allows same-origin fonts", () => {
  const csp = html.match(/http-equiv="Content-Security-Policy" content="([^"]+)"/)[1];
  assert.match(csp, /font-src 'self'/);
});

test("the Site workflow deploys every file the page needs", () => {
  const wf = readFileSync(new URL("../.github/workflows/site.yml", import.meta.url), "utf8");
  for (const f of ["index.html", "model.html", "app.js", "render.js", "model.js", "data.js", "fonts.css", "site.css", "robots.txt", "sitemap.xml"]) assert.ok(wf.includes(f), f);
  assert.match(wf, /cp -r fonts/);
});
