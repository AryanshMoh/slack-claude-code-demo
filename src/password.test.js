import { describe, expect, test } from "vitest";
import { isStrongPassword } from "./password.js";

describe("isStrongPassword", () => {
  test("rejects passwords shorter than 10 characters", () => {
    expect(isStrongPassword("short")).toBe(false);
  });

  test("rejects passwords without a number", () => {
    expect(isStrongPassword("StrongPass!")).toBe(false);
  });

  test("rejects passwords without a special character", () => {
    expect(isStrongPassword("StrongPass123")).toBe(false);
  });

  test("accepts passwords with length, number, and special character", () => {
    expect(isStrongPassword("StrongPass123!")).toBe(true);
  });
});
