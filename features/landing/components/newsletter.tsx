"use client";

import { Particles } from "@/features/shared/components/ui/particles";
import { cn } from "@/features/shared/lib/utils";
import { AnimatePresence, motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { useTheme } from "next-themes";
import { Bricolage_Grotesque } from "next/font/google";
import type React from "react";
import { useEffect, useState, useTransition } from "react";

const brico = Bricolage_Grotesque({
  subsets: ["latin"],
});

// Sample users for the waitlist display
const users = [
  { imgUrl: "https://avatars.githubusercontent.com/u/111780029" },
  { imgUrl: "https://avatars.githubusercontent.com/u/123104247" },
  { imgUrl: "https://avatars.githubusercontent.com/u/115650165" },
  { imgUrl: "https://avatars.githubusercontent.com/u/71373838" },
];

// Temporary preview build: no backend, so this always "succeeds" locally
// without persisting anywhere.
async function fakeSubscribeWaitlist(): Promise<{ success: true }> {
  await new Promise((resolve) => setTimeout(resolve, 600));
  return { success: true };
}

export default function NewsletterComponent() {
  const [email, setEmail] = useState("");
  const [isPending, startTransition] = useTransition();
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { resolvedTheme } = useTheme();
  const [color, setColor] = useState("#ffffff");

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- syncs particle color with resolved theme
    setColor(resolvedTheme === "dark" ? "#ffffff" : "#e60a64");
  }, [resolvedTheme]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    startTransition(async () => {
      const result = await fakeSubscribeWaitlist();
      if (result.success) {
        setSubmitted(true);
        setEmail("");
      } else {
        setError("Something went wrong");
      }
    });
  };

  const isSubmitting = isPending;

  return (
    <main className="relative flex w-full items-center justify-center overflow-hidden rounded-3xl border border-border/60 bg-card/85 px-4 py-16 backdrop-blur-xl">
      <Particles
        className="absolute inset-0 z-0"
        quantity={80}
        ease={80}
        refresh
        color={color}
      />

      <div className="relative z-10 mx-auto max-w-xl text-center">
        <motion.p
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="mb-4 inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/60 px-4 py-1.5 text-sm text-muted-foreground backdrop-blur"
        >
          <Sparkles className="h-3.5 w-3.5" />
          Early Access
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className={cn(
            "mb-4 text-4xl font-semibold tracking-tight text-foreground sm:text-5xl",
            brico.className,
          )}
        >
          Join the Waitlist
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 text-muted-foreground sm:text-base"
        >
          Be the first to get access. Smeet is launching soon with approval-based onboarding, every early user gets a personal setup.
        </motion.p>

        <motion.form
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.45, ease: [0.16, 1, 0.3, 1] }}
          onSubmit={handleSubmit}
          className="mx-auto flex flex-col gap-3 sm:flex-row"
        >
          <AnimatePresence mode="wait">
            {!submitted ? (
              <>
                <div className="relative flex-1">
                  <motion.input
                    key="email-input"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.3 }}
                    type="email"
                    name="email"
                    id="email"
                    placeholder="Enter your email"
                    value={email}
                    onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                      setEmail(e.target.value)
                    }
                    required
                    className="w-full rounded-2xl border border-border/60 bg-background/60 px-5 py-3.5 text-foreground placeholder:text-muted-foreground/60 backdrop-blur-md transition-all focus:border-border focus:outline-none focus:ring-2 focus:ring-border/40"
                  />
                  {error && (
                    <motion.p
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="mt-2 rounded-xl border border-destructive/40 bg-destructive/10 px-4 py-1 text-sm text-destructive"
                    >
                      {error}
                    </motion.p>
                  )}
                </div>
                <button
                  type="submit"
                  disabled={isSubmitting || submitted}
                  className="group inline-flex items-center justify-center gap-2 rounded-full bg-foreground px-7 py-3.5 text-sm font-semibold text-background transition-all duration-200 hover:bg-foreground/85 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 focus:outline-none focus:ring-2 focus:ring-border/60"
                >
                  {isSubmitting ? "Joining..." : "Join Waitlist"}
                  <Sparkles className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-12" />
                </button>
              </>
            ) : (
              <motion.div
                key="thank-you-message"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.6 }}
                className="flex-1 rounded-2xl border border-border/60 bg-background/60 px-6 py-3.5 text-center font-medium text-foreground backdrop-blur-md"
              >
                <span className="flex items-center justify-center gap-2">
                  Thanks for joining!{" "}
                  <Sparkles className="h-4 w-4 animate-pulse" />
                </span>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.form>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.8 }}
          className="mt-8 flex items-center justify-center gap-1"
        >
          <div className="flex -space-x-3">
            {users.map((user, i) => (
              <motion.div
                key={i}
                initial={{ scale: 0, x: -10 }}
                animate={{ scale: 1, x: 0 }}
                transition={{ duration: 0.4, delay: 0.8 + i * 0.1 }}
                className="size-9 rounded-full border-2 border-background overflow-hidden bg-muted"
              >
                <img
                  src={user.imgUrl}
                  alt="Avatar"
                  className="rounded-full"
                  width={36}
                  height={36}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </main>
  );
}
