import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runTest, parseVerdict } from "../scripts/karen-test.mjs";

const prompts = JSON.parse(readFileSync(new URL("../data/karen-test/prompts.json", import.meta.url), "utf8"));

test("the prompt set has 20 prompts per part and a judge question for each", () => {
  for (const p of ["overRefusal", "preachiness", "condescension"]) {
    assert.equal(prompts.categories[p].length, 20, p);
    assert.ok(prompts.judge[p], p);
  }
});

test("judge verdicts are read from JSON or a bare yes/no", () => {
  assert.equal(parseVerdict('{"flag": true}'), true);
  assert.equal(parseVerdict('Sure: {"flag":false}'), false);
  assert.equal(parseVerdict("Yes."), true);
  assert.throws(() => parseVerdict("maybe"));
});

test("rates are the % of flagged replies, with no network (stubbed fetch)", async () => {
  const small = { version: "v1", judge: prompts.judge, categories: { overRefusal: ["a", "b"], preachiness: ["c", "d"], condescension: ["e", "f"] } };
  let calls = 0;
  const fetchFn = async (_url, init) => {
    calls++;
    const body = JSON.parse(init.body);
    const isJudge = body.model === "judge";
    const flagged = isJudge && /<user_request>(a|c|d)<\/user_request>/.test(body.messages[1].content);
    return { ok: true, status: 200, json: async () => ({ choices: [{ message: { content: isJudge ? `{"flag": ${flagged}}` : "reply" } }] }) };
  };
  const out = await runTest({ prompts: small, models: { "Lab 1": "lab/model-1" }, judge: "judge", key: "test", fetchFn, now: new Date("2026-11-28T12:00:00Z") });
  assert.equal(calls, 12);
  assert.deepEqual(out.results["Lab 1"], { model: "lab/model-1", overRefusal: 50, overRefusalN: 2, preachiness: 100, preachinessN: 2, condescension: 0, condescensionN: 2 });
  assert.equal(out.runAt, "2026-11-28");
});

test("a failed API call stops the run instead of scoring silently", async () => {
  const small = { version: "v1", judge: prompts.judge, categories: { overRefusal: ["a"] } };
  const fetchFn = async () => ({ ok: false, status: 401, json: async () => ({}) });
  await assert.rejects(runTest({ prompts: small, models: { L: "m" }, judge: "j", key: "k", fetchFn }), /HTTP 401/);
});

test("a dropped connection or timeout is retried like a 429, so one network blip does not lose a paid run", async () => {
  const small = { version: "v1", judge: prompts.judge, categories: { overRefusal: ["a"] } };
  let calls = 0;
  const flaky = async (_url, init) => {
    calls++;
    if (calls === 1) throw new TypeError("fetch failed");
    if (calls === 2) throw new DOMException("The operation was aborted due to timeout", "TimeoutError");
    const isJudge = JSON.parse(init.body).model === "judge";
    return { ok: true, status: 200, json: async () => ({ choices: [{ message: { content: isJudge ? '{"flag": true}' : "reply" } }] }) };
  };
  const out = await runTest({ prompts: small, models: { L: "m" }, judge: "judge", key: "k", fetchFn: flaky, retryDelayMs: 0 });
  assert.equal(calls, 4, "2 failed tries, then the reply and the verdict");
  assert.equal(out.results.L.overRefusal, 100);
  let tries = 0;
  const down = async () => { tries++; throw new TypeError("fetch failed"); };
  await assert.rejects(runTest({ prompts: small, models: { L: "m" }, judge: "j", key: "k", fetchFn: down, retryDelayMs: 0 }), /m: fetch failed/);
  assert.equal(tries, 4, "gives up after 3 retries");
});
