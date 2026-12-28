import assert from "node:assert/strict";
import test from "node:test";

function mayReadHistory(signedInReader, recordOwner) {
  return signedInReader !== null && signedInReader === recordOwner;
}

test("the owner may read their history", () => {
  assert.equal(mayReadHistory("reader-a", "reader-a"), true);
});

test("another reader may not read the history", () => {
  assert.equal(mayReadHistory("reader-b", "reader-a"), false);
});

test("a visitor who has not signed in is denied", () => {
  assert.equal(mayReadHistory(null, "reader-a"), false);
});
