"use client";

import { useEffect, useState } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/features/shared/components/ui/button";
import { motion } from "framer-motion";
import TextGenerateEffect from "@/features/shared/components/ui/typewriter";
import Link from "next/link";
import Image from "next/image";
import { useTheme } from "next-themes";

export default function HeroSection() {
  const { resolvedTheme } = useTheme();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- mount guard to avoid SSR/theme hydration mismatch
    setMounted(true);
  }, []);

  // ThemeProvider defaultTheme is "dark", so match that on the server /
  // before mount to avoid a hydration mismatch once resolvedTheme is known.
  const isDark = !mounted || resolvedTheme === "dark";
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
      className="relative mx-auto max-w-6xl px-4 pb-16 pt-12"
    >
      {/* Subtle pill badge */}
      <motion.div
        initial={{ opacity: 0, y: -8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="mb-8 flex items-center"
      >
        <span className="inline-flex items-center gap-2 rounded-full border border-border/60 bg-background/60 px-4 py-1.5 text-sm text-muted-foreground backdrop-blur">
          <span className="h-1.5 w-1.5 rounded-full bg-foreground/40" />
          For coaches, consultants, therapists & advisors...for professionals who work for themselves
        </span>
      </motion.div>
      {/* Headline */}
      <div className="relative z-10 mb-6">
        <h1 className="mb-3 text-left text-5xl font-normal tracking-tight md:text-7xl">
          <span className="text-foreground">
            <TextGenerateEffect words="Smart meeting management" />
          </span>
          <br />
          <span className="text-foreground font-medium">
            <TextGenerateEffect words="that remembers everything" />
          </span>
        </h1>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="mb-10 max-w-2xl text-left text-base text-foreground/50 md:text-lg"
        >
          Smeet turns every session into a permanent client record with AI summaries, follow-ups, payments, and goals, all connected to the relationship.
        </motion.p>

        {/* CTA buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="flex flex-col items-start gap-3 sm:flex-row"
        >
          <Button
            size="lg"
            className="rounded-full border boder-border/60 bg-background/10 text-foreground backdrop-blur hover:bg-background/60 px-8"
            asChild
          >
            <Link href="#email-subscription">Join the waitlist</Link>
          </Button>
          <Button
            size="lg"
            variant="outline"
            className="rounded-full border-border/60 bg-background/40 backdrop-blur hover:bg-background/60"
            asChild
          >
            <Link href="#features">
              Client Management · AI Meeting Analysis · Booking & Payments · Goal Tracking <ArrowRight className="ml-2 h-4 w-4" />
            </Link>
          </Button>
        </motion.div>
      </div>

      {/* App screenshot — glass framed */}
      <motion.div
        initial={{ opacity: 0, y: 32 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.65, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="relative mx-auto mt-20 max-w-5xl"
      >
        {/* Glass frame */}
        <div className="relative rounded-3xl border border-border/60 bg-card/50 p-1.5 backdrop-blur-xl shadow-[0_32px_80px_-16px_rgba(0,0,0,0.12)] dark:shadow-[0_32px_80px_-16px_rgba(0,0,0,0.4)]">
          {/* Subtle top edge highlight */}
          <div className="pointer-events-none absolute inset-x-0 top-0 h-px rounded-full bg-gradient-to-r from-transparent via-foreground/20 to-transparent" />

          {/* Fake browser chrome */}
          <div className="flex items-center gap-1.5 rounded-t-2xl border-b border-border/40 bg-background/60 px-4 py-3">
            <div className="h-2.5 w-2.5 rounded-full bg-border/60" />
            <div className="h-2.5 w-2.5 rounded-full bg-border/60" />
            <div className="h-2.5 w-2.5 rounded-full bg-border/60" />
            <div className="mx-auto flex h-6 w-48 items-center justify-center rounded-md border border-border/40 bg-background/40 px-3">
              <span className="text-[10px] text-muted-foreground/60">smeet.app</span>
            </div>
          </div>

          <div className="overflow-hidden rounded-b-2xl">
            <Image
              src={isDark ? "/p5.png" : "/p5-light.png"}
              width={861}
              height={811}
              alt="Smeet Dashboard"
              className=" object-top-left h-full w-full"
            />
          </div>
        </div>

        {/* Subtle glow beneath the card */}
        <div className="pointer-events-none absolute -bottom-8 left-1/2 h-32 w-3/4 -translate-x-1/2 blur-3xl bg-foreground/[0.04]" />
      </motion.div>

      {/* Social proof strip */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 0.6 }}
        className="mt-16 flex flex-wrap items-center justify-center gap-x-10 gap-y-3 text-sm text-muted-foreground"
      >
        {["AI Booking Agent", "Meeting Analysis", "Voice Narration", "Revenue Tracking"].map((item) => (
          <span key={item} className="flex items-center gap-2">
            <span className="h-1 w-1 rounded-full bg-foreground/30" />
            {item}
          </span>
        ))}
      </motion.div>
    </motion.section>
  );
}
