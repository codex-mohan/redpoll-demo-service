/**
 * Provider contract check.
 *
 * Runs the consumer's expectation against the provider version the service is
 * pinned to. An upstream release that renames a field fails this job, which is
 * exactly what happened in the v1.5.0 release.
 */
import { readFileSync } from "node:fs";
import { describeShipment } from "../src/shipments.js";

const version = JSON.parse(
  readFileSync(new URL("./versions.json", import.meta.url), "utf8"),
).current;
const payload = JSON.parse(
  readFileSync(new URL(`../provider/${version}.json`, import.meta.url), "utf8"),
);

const required = ["state"];
const missing = required.filter((field) => !(field in payload));
console.log(`provider ${version} fields: ${Object.keys(payload).join(", ")}`);

let rendered;
try {
  rendered = describeShipment(payload);
  console.log(`consumer rendered: ${JSON.stringify(rendered)}`);
} catch (error) {
  console.error(`consumer failed: ${error.message}`);
  process.exitCode = 1;
}

if (missing.length) {
  console.error(`::error::provider ${version} removed ${missing.join(", ")}, which the consumer reads`);
  process.exitCode = 1;
}

if (process.exitCode) {
  console.error("contract check failed");
  process.exit(process.exitCode);
}
console.log("contract check passed");
