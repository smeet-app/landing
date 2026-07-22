'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { cn } from '@/features/shared/lib/utils';
import {
  Bot,
  Calendar,
  Brain,
  DollarSign,
  Rocket,
  Target,
  FolderOpen,
  Mail,
  LucidePresentation,
} from 'lucide-react';

/**
 * TODO:
 * StepScreenshot neededFlow it comes fromDesign Your Revenue StreamsEvent types page with real pricingS1 — Sarah booking setupControl Your Calendar Like a ProCalendar with availability rulesS1 or M3Turn Meetings Into Instant RevenuePayment/invoice screenJ3 or S1Deploy Your Personal Booking AgentPublic booking pageS1 or E1
 */

const features = [
  {
    step: 'Step 1',
    title: 'Design Your Revenue Streams',
    content:
      'Create customized Event Types for consultations, coaching sessions, or strategy calls. Each becomes a powerful booking funnel tailored to your expertise and pricing.',
    icon: <Rocket className="h-6 w-6" />,
    image:
      'https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?q=80&w=2070&auto=format&fit=crop',
  },
  {
    step: 'Step 2',
    title: 'Control Your Calendar Like a Pro',
    content:
      'Define your availability across multiple calendars and time zones. Attach custom intake forms to gather exactly the information you need from each client.',
    icon: <Calendar className="h-6 w-6" />,
    image:
      'https://images.unsplash.com/photo-1618761714954-0b8cd0026356?q=80&w=2070&auto=format&fit=crop',
  },
  {
    step: 'Step 3',
    title: 'Turn Meetings Into Instant Revenue',
    content:
      'Link your Stripe or bank accounts through Plaid. Set custom rates for different meeting types and let the system handle payments automatically.',
    icon: <DollarSign className="h-6 w-6" />,
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop',
  },
  {
    step: 'Step 4',
    title: 'Deploy Your Personal Booking Agent',
    content:
      'Give your AI agent custom instructions, then share your public booking URL. Clients can book directly or chat with your intelligent agent that handles everything from scheduling to payments.',
    icon: <Bot className="h-6 w-6" />,
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=2070&auto=format&fit=crop',
  },
];

const features2 = [
  {
    "icon": <Brain className="size-5" />,
    "title": "AI Meeting Analysis",
    "desc": "Every session is automatically transcribed, summarized, and broken into chapters. Key questions, commitments, and action items extracted, nothing slips through."
  },
  {
    "icon": <FolderOpen className="size-5" />,
    "title": "Client Case Management",
    "desc": "Every client gets a permanent record. Meeting history, notes, files, goals, and payments, all in one timeline you can search and query with AI."
  },
  {
    "icon": <DollarSign className="size-5" />,
    "title": "Booking & Payments",
    "desc": "Create event types, set your rates, connect Stripe. Clients book and pay in one flow, you get the invoice automatically."
  },
  {
    "icon": <Target className="size-5" />,
    "title": "Goal Tracking",
    "desc": "Set client goals with milestones and attach them to sessions. Track progress over time with structured sheets and meeting links."
  },
  {
    "icon": <Mail className="size-5" />,
    "title": "Email Agent",
    "desc": "Import client emails from Gmail, let AI categorize and summarize threads, and attach conversations directly to the client case."
  },
  {
    "icon": <LucidePresentation className="size-5" />,
    "title": "Slide Studio",
    "desc": "Build polished post-session presentations for clients. Templates, AI-generated content, and a present mode, ready in minutes."
  }
]

function Features() {
  return (
    <section id="features" className="relative py-16">
      <div className="mx-auto max-w-screen-xl px-4 md:px-8">
        {/* Section header */}
        <div className="relative mx-auto mb-12 max-w-2xl text-center">
          <h3 className="mb-3 text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">
            Everything your client relationship needs
          </h3>
          <p className="text-foreground/55">
          From the first booking to the last follow-up! Smeet keeps every session, insight, and goal in one place.          </p>
        </div>

        <div className="relative mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {features2.map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.07, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="group rounded-3xl border border-border/60 bg-card/85 p-6 backdrop-blur-xl transition-all duration-300 hover:bg-card/95 hover:border-border/80 hover:shadow-[0_8px_32px_-8px_rgba(0,0,0,0.08)] dark:hover:shadow-[0_8px_32px_-8px_rgba(0,0,0,0.3)]"
            >
              <div className="mb-4 inline-flex h-10 w-10 items-center justify-center rounded-2xl border border-border/60 bg-background/60 text-foreground/70 transition-colors group-hover:text-foreground">
                {item.icon}
              </div>
              <h4 className="mb-2 text-base font-semibold tracking-tight">
                {item.title}
              </h4>
              <p className="text-sm text-muted-foreground leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function FeatureSteps() {
  const [currentFeature, setCurrentFeature] = useState(0);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      if (progress < 100) {
        setProgress((prev) => prev + 100 / (4000 / 100));
      } else {
        setCurrentFeature((prev) => (prev + 1) % features.length);
        setProgress(0);
      }
    }, 100);

    return () => clearInterval(timer);
  }, [progress]);

  return (
    <div className="px-4 py-8 md:px-8 md:py-12">
      <Features />

      <div className="mx-auto w-full max-w-7xl mt-8">
        {/* Section header */}
        <div className="relative mx-auto mb-14 max-w-2xl text-center">
          <h2 className="mb-3 text-3xl font-semibold tracking-tight md:text-4xl lg:text-5xl">
            Turn Your Expertise Into Revenue
          </h2>
          <p className="text-foreground/55">
            Create revenue-generating Event Types, set smart availability rules, connect your payment systems, and let AI agents handle everything from booking to billing.
          </p>
        </div>

        <div className="flex flex-col gap-8 md:grid md:grid-cols-2 md:gap-12">
          {/* Steps list */}
          <div className="order-2 space-y-6 md:order-1">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                className="flex items-start gap-5 cursor-pointer"
                initial={{ opacity: 0.35, x: -12 }}
                animate={{
                  opacity: index === currentFeature ? 1 : 0.35,
                  x: 0,
                  scale: index === currentFeature ? 1.02 : 1,
                }}
                transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => { setCurrentFeature(index); setProgress(0); }}
              >
                <motion.div
                  className={cn(
                    'flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border transition-all duration-300',
                    index === currentFeature
                      ? 'border-foreground/30 bg-foreground/10 text-foreground'
                      : 'border-border/60 bg-muted/60 text-muted-foreground',
                  )}
                >
                  {feature.icon}
                </motion.div>

                <div className="flex-1 pt-0.5">
                  <h3 className="mb-1 text-base font-semibold md:text-lg">
                    {feature.title}
                  </h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {feature.content}
                  </p>
                  {/* Progress bar under active step */}
                  {index === currentFeature && (
                    <div className="mt-3 h-0.5 w-full overflow-hidden rounded-full bg-border/40">
                      <motion.div
                        className="h-full rounded-full bg-foreground/40"
                        style={{ width: `${progress}%` }}
                      />
                    </div>
                  )}
                </div>
              </motion.div>
            ))}
          </div>

          {/* Image panel */}
          <div className="relative order-1 md:order-2">
            <div className="relative h-[220px] overflow-hidden rounded-3xl border border-border/60 bg-card/50 backdrop-blur-xl md:h-[320px] lg:h-[420px]">
              {/* Top edge highlight */}
              <div className="pointer-events-none absolute inset-x-0 top-0 z-10 h-px bg-gradient-to-r from-transparent via-foreground/20 to-transparent" />

              <AnimatePresence mode="wait">
                {features.map(
                  (feature, index) =>
                    index === currentFeature && (
                      <motion.div
                        key={index}
                        className="absolute inset-0 overflow-hidden rounded-3xl"
                        initial={{ y: 60, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        exit={{ y: -60, opacity: 0 }}
                        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      >
                        <img
                          src={feature.image}
                          alt={feature.title}
                          className="h-full w-full object-cover transition-transform duration-500 hover:scale-105"
                        />
                        <div className="from-background via-background/30 absolute inset-0 bg-gradient-to-t to-transparent" />

                        <div className="absolute bottom-4 left-4 rounded-2xl border border-border/60 bg-background/80 px-3 py-1.5 backdrop-blur-xl">
                          <span className="text-xs font-medium text-foreground/70">
                            {feature.step}
                          </span>
                        </div>
                      </motion.div>
                    ),
                )}
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
