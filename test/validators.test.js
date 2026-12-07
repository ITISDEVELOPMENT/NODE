import { test } from "node:test";
import assert from "node:assert/strict";

import { validate } from "../src/middlewares/validate.js";
import { measureSchema } from "../src/validators/schemas.js";
import { ValidationError } from "../src/errors.js";

function run(schema, data, source = "body") {
  const req = { [source]: data };
  validate(schema, source)(req, {}, () => {});
  return req.validated;
}

test("refuse un poids hors de sa plage physique", () => {
  const measure = { timestamp: "2026-10-31T00:00:00Z", weight_kg: 500 };
  assert.throws(() => run(measureSchema, measure), ValidationError);
});

test('refuse un poids qui n\'est pas un nombre, comme "abc"', () => {
  const measure = { timestamp: "2026-10-31T00:00:00Z", weight_kg: "abc" };
  assert.throws(() => run(measureSchema, measure), ValidationError);
});
