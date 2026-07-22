"use client";

import { AlertCircle, Loader2, LogIn } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { type FormEvent, useState, useTransition } from "react";
import { Button } from "@/features/shared/components/ui/button";
import { Input } from "@/features/shared/components/ui/input";
import { Icons } from "@/features/shared/components/icons";

const NO_ACCOUNT_MESSAGE =
  "No account found. This is a temporary preview build — accounts aren't available yet.";

function AuthProviderButton({
  disabled,
  icon,
  label,
  onClick,
}: {
  disabled?: boolean;
  icon: React.ReactNode;
  label: string;
  onClick?: () => void;
}) {
  return (
    <Button
      variant="outline"
      className="h-10 w-full rounded-full border-border/60 bg-background/40 text-foreground transition-transform duration-300 hover:-translate-y-0.5 hover:bg-background/60 disabled:opacity-60"
      type="button"
      onClick={onClick}
      disabled={disabled}
    >
      {icon}
      {label}
    </Button>
  );
}

export function LoginForm() {
  const [isPasswordlessMode, setIsPasswordlessMode] = useState(true);
  const [showCode, setShowCode] = useState(false);
  const [message, setMessage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isPending, startTransition] = useTransition();

  const backgroundImageUrl = "/images/bg-04.jpg";

  function simulateNoAccount() {
    setError(null);
    setMessage(null);
    startTransition(async () => {
      await new Promise((resolve) => setTimeout(resolve, 700));
      setError(NO_ACCOUNT_MESSAGE);
    });
  }

  function handleCredentialsSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    simulateNoAccount();
  }

  function handlePasswordlessSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!showCode) {
      setError(null);
      setMessage(null);
      startTransition(async () => {
        await new Promise((resolve) => setTimeout(resolve, 700));
        setError(NO_ACCOUNT_MESSAGE);
      });
      return;
    }

    simulateNoAccount();
  }

  return (
    <main className="grid min-h-dvh w-full lg:grid-cols-2">
      <section className="auth-login-pane">
        <div className="mx-auto w-full max-w-lg">
          <div className="grid gap-6">
            <div className="space-y-2 text-center">
              <div className="mx-auto inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/40 px-3 py-1 text-xs uppercase tracking-[0.22em] text-muted-foreground">
                Sign In
              </div>
              <h1 className="text-2xl font-semibold text-foreground sm:text-3xl">
                Access your workspace
              </h1>
              <p className="text-sm text-muted-foreground">
                Use your approved Professional account to enter Smeet.
              </p>
            </div>

            <div className="grid gap-3 sm:grid-cols-2">
              <AuthProviderButton
                icon={<Icons.google className="mr-2 h-4 w-4" />}
                label={isPending ? "Signing in" : "Google"}
                onClick={simulateNoAccount}
                disabled={isPending}
              />
              <AuthProviderButton
                icon={<Icons.microsoft className="mr-2 h-4 w-4" />}
                label="Microsoft"
                disabled
              />
            </div>

            <div className="flex items-center gap-3">
              <div className="h-px flex-1 bg-border/70" />
              <span className="text-[11px] uppercase tracking-[0.24em] text-muted-foreground">
                or
              </span>
              <div className="h-px flex-1 bg-border/70" />
            </div>

            {error ? (
              <div className="flex gap-2 rounded-md border border-destructive/40 bg-destructive/10 px-3 py-2 text-sm text-foreground">
                <AlertCircle className="mt-0.5 size-4 shrink-0 text-destructive" />
                <p>{error}</p>
              </div>
            ) : null}

            {message ? (
              <div className="rounded-md border border-border bg-background/40 px-3 py-2 text-sm text-muted-foreground">
                {message}
              </div>
            ) : null}

            {isPasswordlessMode ? (
              <form className="space-y-6" onSubmit={handlePasswordlessSubmit}>
                <div className="grid gap-2">
                  <h2 className="text-xl font-semibold">Login with Code</h2>
                  <p className="text-sm text-muted-foreground">
                    Enter your email to receive a login code or{" "}
                    <button
                      className="underline underline-offset-4"
                      type="button"
                      onClick={() => {
                        setIsPasswordlessMode(false);
                        setShowCode(false);
                        setError(null);
                        setMessage(null);
                      }}
                    >
                      use password
                    </button>
                  </p>
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium" htmlFor="email-code">
                    Email
                  </label>
                  <Input
                    id="email-code"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    disabled={isPending || showCode}
                    className="h-11 rounded-2xl border-border/60 bg-background/60 px-4"
                  />
                </div>

                {showCode ? (
                  <div className="space-y-2">
                    <label className="text-sm font-medium" htmlFor="code">
                      Login Code
                    </label>
                    <Input
                      id="code"
                      name="code"
                      placeholder="Enter code from email"
                      required
                      disabled={isPending}
                      className="h-11 rounded-2xl border-border/60 bg-background/60 px-4"
                    />
                  </div>
                ) : null}

                <Button
                  type="submit"
                  className="w-full rounded-full"
                  disabled={isPending}
                >
                  {isPending ? <Loader2 className="animate-spin" /> : null}
                  {showCode ? "Verify Code" : "Get Login Code"}
                </Button>
              </form>
            ) : (
              <form className="space-y-6" onSubmit={handleCredentialsSubmit}>
                <div className="grid gap-2">
                  <h2 className="text-xl font-semibold">Sign in</h2>
                  <p className="text-sm text-muted-foreground">
                    Enter your email and password below to sign in
                  </p>
                </div>

                <div className="grid gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium" htmlFor="email">
                      Email
                    </label>
                    <Input
                      id="email"
                      name="email"
                      type="email"
                      autoComplete="email"
                      placeholder="you@mail.com"
                      required
                      disabled={isPending}
                      className="h-11 rounded-2xl border-border/60 bg-background/60 px-4"
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium" htmlFor="password">
                      <span>Password</span>
                      <button
                        type="button"
                        onClick={simulateNoAccount}
                        className="float-right text-xs text-muted-foreground underline underline-offset-4 hover:text-foreground"
                      >
                        Forgot password?
                      </button>
                    </label>
                    <Input
                      id="password"
                      name="password"
                      type="password"
                      autoComplete="current-password"
                      placeholder="******"
                      required
                      disabled={isPending}
                      className="h-11 rounded-2xl border-border/60 bg-background/60 px-4"
                    />
                  </div>
                  <Button
                    className="w-full rounded-full"
                    type="submit"
                    disabled={isPending}
                  >
                    {isPending ? <Loader2 className="animate-spin" /> : null}
                    Sign in
                  </Button>
                </div>
              </form>
            )}

            <div className="flex justify-center">
              <Button
                variant="ghost"
                onClick={() => {
                  setIsPasswordlessMode(!isPasswordlessMode);
                  setShowCode(false);
                  setError(null);
                  setMessage(null);
                }}
                type="button"
                className="h-8 rounded-full px-3 text-xs font-medium text-muted-foreground hover:text-foreground"
              >
                <LogIn className="h-4 w-4" />
                {isPasswordlessMode ? "Use Password" : "Use Passwordless"}
              </Button>
            </div>

            <div className="mt-2 text-center text-sm text-muted-foreground">
              Don&apos;t have an account?{" "}
              <button
                type="button"
                onClick={simulateNoAccount}
                className="text-foreground underline underline-offset-4"
              >
                Sign up
              </button>
              <br />
              or go to{" "}
              <Link
                href="/"
                className="text-foreground underline underline-offset-4"
              >
                home page
              </Link>
              <br />
            </div>
          </div>
        </div>
      </section>

      <section className="sticky top-0 hidden h-dvh min-h-0 bg-muted lg:block">
        <Image
          src={backgroundImageUrl}
          alt=""
          width={1920}
          height={1080}
          priority
          className="h-full w-full object-cover dark:brightness-[0.2] dark:grayscale"
        />
      </section>
    </main>
  );
}
