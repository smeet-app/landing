'use client';
import {
    Accordion,
    AccordionContent,
    AccordionItem,
} from '@/features/shared/components/ui/accordion';
import { cn } from '@/features/shared/lib/utils';
import { Accordion as AccordionPrimitive } from 'radix-ui';
import { motion } from 'framer-motion';
import { PlusIcon } from 'lucide-react';

const items = [
    {
      "id": "1",
      "title": "Is Smeet only for coaches?",
      "content": "No. Smeet is built for any independent professional who meets with clients regularly. Coaches, consultants, therapists, financial advisors, teachers. If client relationships are your business, Smeet is for you."
    },
    {
      "id": "2",
      "title": "How does the AI meeting analysis work?",
      "content": "After each session, Smeet automatically transcribes the recording, generates a structured summary, extracts key questions and commitments, and links everything to the client case. No manual notes needed."
    },
    {
      "id": "3",
      "title": "Can I take payments through Smeet?",
      "content": "Yes. Connect your Stripe account, set your rates per event type, and clients pay at the time of booking. Invoices are generated automatically."
    },
    {
      "id": "4",
      "title": "What is a client case?",
      "content": "A case is a permanent record for each client. Full meeting history, notes, files, goals, payments, and email threads in one timeline. You can also query it with AI: what did this client commit to in January?"
    },
    {
      "id": "5",
      "title": "When will Smeet be available?",
      "content": "We are launching v0.2.0 soon. Join the waitlist and you will be among the first to get access, with approval-based onboarding so every early user gets a great experience."
    },
    {
      "id": "6",
      "title": "How is Smeet different from other platforms?",
      "content": "Some platforms handle scheduling. Some handle notes. Smeet connects the entire client relationship: booking, payment, AI analysis, goals, email, and case history. All in one place."
    }
  ];

const fadeInAnimationVariants = {
    initial: {
        opacity: 0,
        y: 10,
    },
    animate: (index: number) => ({
        opacity: 1,
        y: 0,
        transition: {
            delay: 0.05 * index,
            duration: 0.4,
        },
    }),
};

export default function Faq() {
    return (
        <section className="py-12 md:py-16">
            <div className="container mx-auto max-w-6xl px-4 md:px-6">
                <div className="mb-10 text-center">
                    <motion.h2
                        className="mb-4 text-3xl font-semibold tracking-tight md:text-4xl"
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    >
                        Frequently Asked Questions
                    </motion.h2>
                    <motion.p
                        className="text-muted-foreground mx-auto max-w-2xl"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5, delay: 0.2 }}
                    >
                        Everything you need to know about Smeet and how to use it to manage meetings, bookings, and revenue.
                    </motion.p>
                </div>

                <motion.div
                    className="relative mx-auto max-w-3xl"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.5, delay: 0.3 }}
                >
                    <div className="absolute -top-8 -left-8 -z-10 h-64 w-64 rounded-full bg-foreground/[0.03] blur-3xl" />
                    <div className="absolute -right-8 -bottom-8 -z-10 h-64 w-64 rounded-full bg-foreground/[0.03] blur-3xl" />

                    <Accordion
                        type="single"
                        collapsible
                        className="w-full rounded-3xl border border-border/60 bg-card/85 p-2 backdrop-blur-xl"
                        defaultValue="1"
                    >
                        {items.map((item, index) => (
                            <motion.div
                                key={item.id}
                                custom={index}
                                variants={fadeInAnimationVariants}
                                initial="initial"
                                whileInView="animate"
                                viewport={{ once: true }}
                            >
                                <AccordionItem
                                    value={item.id}
                                    className={cn(
                                        'my-1 overflow-hidden rounded-2xl border-none px-2 transition-all',
                                        'bg-background/40 data-[state=open]:bg-background/60',
                                    )}
                                >
                                    <AccordionPrimitive.Header className="flex">
                                        <AccordionPrimitive.Trigger
                                            className={cn(
                                                'group flex flex-1 items-center justify-between gap-4 py-4 text-left text-base font-medium',
                                                'text-foreground/80 hover:text-foreground transition-all duration-300 outline-none',
                                                'focus-visible:ring-border/60 focus-visible:ring-2',
                                                'data-[state=open]:text-foreground',
                                            )}
                                        >
                                            {item.title}
                                            <PlusIcon
                                                size={18}
                                                className={cn(
                                                    'text-muted-foreground shrink-0 transition-transform duration-300 ease-out',
                                                    'group-data-[state=open]:rotate-45 group-data-[state=open]:text-foreground',
                                                )}
                                                aria-hidden="true"
                                            />
                                        </AccordionPrimitive.Trigger>
                                    </AccordionPrimitive.Header>
                                    <AccordionContent
                                        className={cn(
                                            'text-muted-foreground overflow-hidden pt-0 pb-4',
                                            'data-[state=open]:animate-accordion-down',
                                            'data-[state=closed]:animate-accordion-up',
                                        )}
                                    >
                                        <div className="border-border/30 border-t pt-3">
                                            {item.content}
                                        </div>
                                    </AccordionContent>
                                </AccordionItem>
                            </motion.div>
                        ))}
                    </Accordion>
                </motion.div>
            </div>
        </section>
    );
}
