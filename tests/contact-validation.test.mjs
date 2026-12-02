import test from "node:test";
import assert from "node:assert/strict";
import { escapeHtml, validateContactPayload } from "../src/lib/contact-validation.ts";

const inquiries = ["general-inquiry", "digital-product-engineering"];

test("accepts valid enquiry and normalises email", () => {
  const result = validateContactPayload({
    name: "Ada Lovelace",
    email: " ADA@example.com ",
    organization: "Analytical Engines",
    inquiry: "general-inquiry",
    message: "I would like to discuss a project.",
    website: "",
  }, inquiries);
  assert.equal(result.success, true);
  if (result.success) assert.equal(result.data.email, "ada@example.com");
});

test("rejects invalid email", () => {
  const result = validateContactPayload({
    name: "Ada", email: "invalid", inquiry: "general-inquiry",
    message: "A sufficiently long message.",
  }, inquiries);
  assert.equal(result.success, false);
});

test("rejects unknown enquiry category", () => {
  const result = validateContactPayload({
    name: "Ada", email: "ada@example.com", inquiry: "admin",
    message: "A sufficiently long message.",
  }, inquiries);
  assert.equal(result.success, false);
});

test("rejects messages outside supported length", () => {
  const result = validateContactPayload({
    name: "Ada", email: "ada@example.com", inquiry: "general-inquiry",
    message: "short",
  }, inquiries);
  assert.equal(result.success, false);
});

test("escapes HTML special characters", () => {
  assert.equal(
    escapeHtml("<script>alert('x')</script>"),
    "&lt;script&gt;alert(&#039;x&#039;)&lt;/script&gt;",
  );
});
