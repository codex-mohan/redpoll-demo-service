import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { test } from "node:test";
import { describeShipment, readState } from "../src/shipments.js";

const payload = (version) =>
  JSON.parse(readFileSync(new URL(`../provider/${version}.json`, import.meta.url), "utf8"));

test("reads the lifecycle field from the provider payload", () => {
  assert.equal(readState(payload("v1.4.0")), "in_transit");
});

test("renders a shipment row", () => {
  assert.deepEqual(describeShipment(payload("v1.4.0")), {
    state: "in_transit",
    label: "In transit",
  });
});
