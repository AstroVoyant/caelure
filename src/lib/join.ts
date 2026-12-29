import { z } from "zod";

export const joinEmailSchema = z.string().trim().email("Please enter a valid email address").max(255);

export const joinDetailsSchema = z
  .object({
    displayName: z.string().trim().max(60, "Keep your name under 60 characters"),
    password: z.string().min(8, "Use at least 8 characters").max(72, "Use at most 72 characters"),
    confirmPassword: z.string(),
  })
  .refine((v) => v.password === v.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });

/** Only an explicit "approved" answer from the database opens account creation. */
export function canCreateAccount(approved: unknown): boolean {
  return approved === true;
}

/** Turns a sign-up failure into a sentence the applicant can act on. */
export function joinErrorMessage(message: string): string {
  const m = message.toLowerCase();
  if (m.includes("already registered") || m.includes("already been registered")) {
    return "This address already has an account. Please sign in instead.";
  }
  if (m.includes("membership_not_approved") || m.includes("database error saving new user")) {
    return "There is no approved application for this address yet.";
  }
  if (m.includes("rate limit") || m.includes("security purposes")) {
    return "Too many attempts. Please wait a minute and try again.";
  }
  if (m.includes("weak") || m.includes("pwned")) {
    return "That password is too easy to guess. Please choose a stronger one.";
  }
  return "We couldn't create your account. Please try again.";
}
