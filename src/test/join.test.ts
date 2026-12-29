import { describe, expect, it } from "vitest";

import { canCreateAccount, joinDetailsSchema, joinErrorMessage } from "@/lib/join";

describe("Creating an account after approval", () => {
  it("opens account creation only when the database says the email is approved", () => {
    expect(canCreateAccount(true)).toBe(true);
    expect(canCreateAccount(false)).toBe(false);
    expect(canCreateAccount(null)).toBe(false);
    expect(canCreateAccount("approved")).toBe(false);
  });

  it("requires matching passwords", () => {
    const base = { displayName: "Asha", password: "longenough1" };
    expect(joinDetailsSchema.safeParse({ ...base, confirmPassword: "longenough1" }).success).toBe(true);
    expect(joinDetailsSchema.safeParse({ ...base, confirmPassword: "different11" }).success).toBe(false);
  });

  it("explains a refusal by the database as a missing approval", () => {
    expect(joinErrorMessage("Database error saving new user")).toMatch(/no approved application/);
  });
});
