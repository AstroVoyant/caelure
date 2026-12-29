import { useEffect, useState, type FormEvent } from "react";
import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { ArrowLeft, Eye, EyeOff, Loader2, Mail } from "lucide-react";

import VoidLogo from "@/components/VoidLogo";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/contexts/AuthContext";
import { supabase } from "@/integrations/supabase/client";
import { canCreateAccount, joinDetailsSchema, joinEmailSchema, joinErrorMessage } from "@/lib/join";

const TITLE = "Create your account | Élanor Caelure";
const DESCRIPTION =
  "Your application to Caelure was approved? Confirm the email you applied with and create your member account.";

export const Route = createFileRoute("/join")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: JoinPage,
});

type Step = "email" | "details" | "sent";
type FieldErrors = { email?: string; displayName?: string; password?: string; confirmPassword?: string };

function JoinPage() {
  const navigate = useNavigate();
  const { user, signUp } = useAuth();
  const [step, setStep] = useState<Step>("email");
  const [email, setEmail] = useState("");
  const [displayName, setDisplayName] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [busy, setBusy] = useState(false);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [notice, setNotice] = useState<{ kind: "not-approved" | "error"; text: string } | null>(null);

  useEffect(() => {
    if (user) void navigate({ to: "/onboarding" });
  }, [user, navigate]);

  const checkEmail = async () => {
    const parsed = joinEmailSchema.safeParse(email);
    if (!parsed.success) {
      setErrors({ email: parsed.error.issues[0]?.message ?? "Please enter a valid email address" });
      return;
    }
    setErrors({});
    setNotice(null);
    setBusy(true);
    try {
      const { data, error } = await supabase.rpc("is_membership_approved", { _email: parsed.data });
      if (error) {
        setNotice({ kind: "error", text: "We couldn't check your application. Please try again." });
        return;
      }
      if (canCreateAccount(data)) {
        setEmail(parsed.data);
        setStep("details");
      } else {
        setNotice({
          kind: "not-approved",
          text: "There is no approved application for this address yet. Applications are reviewed by hand — please use the same email you applied with.",
        });
      }
    } finally {
      setBusy(false);
    }
  };

  const createAccount = async () => {
    const parsed = joinDetailsSchema.safeParse({ displayName, password, confirmPassword });
    if (!parsed.success) {
      const next: FieldErrors = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0];
        if (key === "displayName" || key === "password" || key === "confirmPassword") next[key] ??= issue.message;
      }
      setErrors(next);
      return;
    }
    setErrors({});
    setNotice(null);
    setBusy(true);
    try {
      const { error } = await signUp(email, parsed.data.password, parsed.data.displayName || undefined);
      if (error) {
        setNotice({ kind: "error", text: joinErrorMessage(error.message) });
        return;
      }
      setStep("sent");
    } finally {
      setBusy(false);
    }
  };

  const onSubmit = (e: FormEvent) => {
    e.preventDefault();
    void (step === "email" ? checkEmail() : createAccount());
  };

  const subtitle =
    step === "sent"
      ? "One last step — confirm your email."
      : step === "details"
        ? "Your application is approved. Choose how you sign in."
        : "Enter the email you applied with.";

  return (
    <div className="min-h-screen flex items-center justify-center p-4 void-pattern">
      <div className="w-full max-w-md">
        <div className="flex justify-center mb-8">
          <VoidLogo />
        </div>

        <div className="glass-card p-8">
          <h1 className="text-2xl font-display font-bold text-center text-foreground mb-2">Create your account</h1>
          <p className="text-center text-muted-foreground text-sm italic mb-6">{subtitle}</p>

          {step === "sent" ? (
            <div className="text-center space-y-4">
              <div className="h-16 w-16 mx-auto bg-primary/20 rounded-full flex items-center justify-center">
                <Mail className="h-8 w-8 text-primary" aria-hidden="true" />
              </div>
              <p className="text-muted-foreground text-sm">
                We've sent a confirmation link to <strong className="text-foreground">{email}</strong>. Open it, then
                sign in with your new password.
              </p>
              <p className="text-muted-foreground text-xs">
                Nothing after a few minutes? Check your spam folder — if you already have an account, sign in instead.
              </p>
              <Button asChild className="w-full">
                <Link to="/auth">Go to sign in</Link>
              </Button>
            </div>
          ) : (
            <form onSubmit={onSubmit} className="space-y-4" noValidate>
              <div className="space-y-2">
                <Label htmlFor="join-email">Email</Label>
                <Input
                  id="join-email"
                  type="email"
                  autoComplete="email"
                  value={email}
                  disabled={step === "details"}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    setErrors({});
                    setNotice(null);
                  }}
                  placeholder="you@example.com"
                  aria-invalid={errors.email ? true : undefined}
                  className={`bg-secondary border-border ${errors.email ? "border-destructive" : ""}`}
                />
                {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
                {step === "details" && (
                  <button
                    type="button"
                    onClick={() => {
                      setStep("email");
                      setNotice(null);
                      setErrors({});
                    }}
                    className="text-xs text-muted-foreground underline underline-offset-4 hover:text-foreground"
                  >
                    Use a different email
                  </button>
                )}
              </div>

              {step === "details" && (
                <>
                  <div className="space-y-2">
                    <Label htmlFor="join-name">Display name</Label>
                    <Input
                      id="join-name"
                      autoComplete="name"
                      value={displayName}
                      onChange={(e) => setDisplayName(e.target.value)}
                      placeholder="How the House addresses you"
                      className={`bg-secondary border-border ${errors.displayName ? "border-destructive" : ""}`}
                    />
                    {errors.displayName && <p className="text-sm text-destructive">{errors.displayName}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="join-password">Password</Label>
                    <div className="relative">
                      <Input
                        id="join-password"
                        type={showPassword ? "text" : "password"}
                        autoComplete="new-password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                        placeholder="At least 8 characters"
                        aria-invalid={errors.password ? true : undefined}
                        className={`bg-secondary border-border pr-10 ${errors.password ? "border-destructive" : ""}`}
                      />
                      <button
                        type="button"
                        onClick={() => setShowPassword((v) => !v)}
                        aria-label={showPassword ? "Hide password" : "Show password"}
                        className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
                      >
                        {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                      </button>
                    </div>
                    {errors.password && <p className="text-sm text-destructive">{errors.password}</p>}
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="join-confirm">Confirm password</Label>
                    <Input
                      id="join-confirm"
                      type={showPassword ? "text" : "password"}
                      autoComplete="new-password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      placeholder="Repeat your password"
                      aria-invalid={errors.confirmPassword ? true : undefined}
                      className={`bg-secondary border-border ${errors.confirmPassword ? "border-destructive" : ""}`}
                    />
                    {errors.confirmPassword && <p className="text-sm text-destructive">{errors.confirmPassword}</p>}
                  </div>
                </>
              )}

              {notice && (
                <div role="alert" className="rounded-md border border-destructive/40 bg-destructive/10 p-3 text-sm text-foreground">
                  <p>{notice.text}</p>
                  {notice.kind === "not-approved" && (
                    <Link to="/apply" className="mt-2 inline-block underline underline-offset-4">
                      Apply for membership
                    </Link>
                  )}
                </div>
              )}

              <Button type="submit" className="w-full" disabled={busy}>
                {busy ? (
                  <Loader2 className="h-4 w-4 animate-spin" aria-label="Please wait" />
                ) : step === "details" ? (
                  "Create account"
                ) : (
                  "Check my application"
                )}
              </Button>
            </form>
          )}

          {step !== "sent" && (
            <Link
              to="/auth"
              className="mt-6 flex items-center justify-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Already have an account? Sign in
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}
