import test from "node:test";
import assert from "node:assert/strict";
import withPeriscopiq from "../dist/app.plugin.js";
import { createExpoAnalytics } from "../dist/index.js";

test("config plugin returns config unchanged", () => {
  const cfg = { name: "x" };
  assert.equal(withPeriscopiq(cfg), cfg);
});

test("adapter forwards calls to the client", () => {
  const calls = [];
  const client = new Proxy({}, { get: (_, k) => (...a) => calls.push([k, ...a]) });
  const a = createExpoAnalytics(client);
  a.view("home");
  a.value("size", 2, { unit: "kb" });
  a.optOut();
  assert.deepEqual(calls, [["view", "home"], ["value", "size", 2, { unit: "kb" }], ["optOut"]]);
});
