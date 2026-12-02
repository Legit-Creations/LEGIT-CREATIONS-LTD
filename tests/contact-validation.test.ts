import test from "node:test";
import assert from "node:assert/strict";
import { escapeHtml, validateContactSubmission } from "../src/lib/contact-validation.ts";

const validSubmission = {
  name: "Ada Example",
  email: "ada@example.com",
  organization: "Example Ltd",
  inquiry: "general-inquiry",
  message: "I would like to discuss a project.",
  website: "",
};

test("accepts a valid enquiry and trims submitted values", () => {
  const result = validateContactSubmission({ ...validSubmission, name: "  Ada Example  " });
  assert.equal(result.ok, true);
  if (result.ok) assert.equal(result.value.name, "Ada Example");
});

test("rejects missing required fields", () => {
  assert.equal(validateContactSubmission({ ...validSubmission, message: " " }).ok, false);
});

test("rejects malformed email addresses", () => {
  assert.equal(validateContactSubmission({ ...validSubmission, email: "not-an-email" }).ok, false);
});

test("rejects oversized fields", () => {
  assert.equal(validateContactSubmission({ ...validSubmission, message: "x".repeat(2001) }).ok, false);
});

test("rejects non-string field values", () => {
  assert.equal(validateContactSubmission({ ...validSubmission, name: 42 }).ok, false);
});

test("rejects non-object request bodies", () => {
  assert.equal(validateContactSubmission(null).ok, false);
  assert.equal(validateContactSubmission([]).ok, false);
});

test("escapes HTML metacharacters before email rendering", () => {
  assert.equal(escapeHtml('<script a="b">&\'x\'</script>'), "&lt;script a=&quot;b&quot;&gt;&amp;&#039;x&#039;&lt;/script&gt;");
});
