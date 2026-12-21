const assert = require("node:assert/strict");
const { readFileSync } = require("node:fs");
const manifest = require("../package.json");

const [packed] = JSON.parse(readFileSync(0, "utf8"));
const files = new Set(packed.files.map(({ path }) => path));
for (const entry of [manifest.exports["."], manifest.main, manifest.types]) {
  assert.ok(files.has(entry.replace(/^\.\//, "")), `Missing from npm package: ${entry}`);
}

const elements = require(manifest.name);
assert.equal(typeof elements.FurlpayCheckoutButton, "function");
assert.equal(typeof elements.FurlpaySecureCardInput, "function");
