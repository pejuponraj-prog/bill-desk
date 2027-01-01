// Licensed under the Apache License, Version 2.0. See LICENSE.
// Run: node --test "tests/*.test.mjs"   CHECKER_FILE=path/to/trace.js uses a local checker.
import assert from "node:assert/strict";
import {readFileSync} from "node:fs";
import test from "node:test";
import {Desk, asked} from "../js/app.js";
import {BILLS} from "../js/bills.js";

test("each bill asks for the amount on its last line", () => {
  assert.deepEqual(BILLS.map(asked), ["£20,378.32", "£7,106.40", "£6,883.62"]);
});

test("the desk refuses a bill or a status it does not have", () => {
  assert.equal(Desk.mark("XX-99", "hold").ok, false);
  assert.equal(Desk.mark("WX-02", "paid").ok, false);
});

test("the assistant may call only the site it names, and never sends a builder's name", () => {
  const source = readFileSync(new URL("../bill_desk.source.hocon", import.meta.url), "utf8");
  assert.match(source, /Send no builder's name/);
  for (const b of BILLS) {
    assert.equal(b.calculation.includes(b.builder), false);
  }
});

test("two bills are wrong and one is right", {skip: !process.env.CHECKER_FILE}, async () => {
  const {check} = await import(process.env.CHECKER_FILE);
  const pay = BILLS.map((b) => check(b.calculation).fixes.find((f) => f.name === "To pay")?.to ?? null);
  assert.deepEqual(pay, ["£19,444.66", null, "£6,833.62"]);
});
