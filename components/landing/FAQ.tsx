"use client";

import { motion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";

const faqs = [
    {
        question: "Is Northstar free to use?",
        answer:
            "Yes. You can take the assessment and receive your personalized career recommendations for free.",
    },
    {
        question: "How long does the assessment take?",
        answer:
            "Most users complete the assessment in around 5 minutes.",
    },
    {
        question: "How are careers recommended?",
        answer:
            "Northstar analyzes your interests, strengths, work style, and goals using AI to generate personalized career matches and recommendations.",
    },
    {
        question: "Can I retake the assessment?",
        answer:
            "Absolutely. You can retake the assessment whenever your interests or career goals change.",
    },
];

export default function FAQ() {
    const [open, setOpen] = useState<number | null>(0);

    return (
        <section
            id="faq"
            className="bg-[var(--background)] py-28"
        >
            <div className="mx-auto max-w-4xl px-6">

                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center"
                >
                    <span className="rounded-full border border-[var(--border)] bg-white px-4 py-2 text-sm font-medium text-[var(--primary)]">
                        FAQ
                    </span>

                    <h2 className="mt-6 text-4xl font-bold text-[var(--heading)] md:text-5xl">
                        Frequently Asked Questions
                    </h2>

                    <p className="mt-6 text-lg text-[var(--muted-foreground)]">
                        Everything you need to know before getting started.
                    </p>
                </motion.div>

                <div className="mt-16 space-y-4">
                    {faqs.map((faq, index) => (
                        <motion.div
                            key={faq.question}
                            initial={{ opacity: 0, y: 15 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="overflow-hidden rounded-2xl border border-[var(--border)] bg-white shadow-sm"
                        >
                            <button
                                onClick={() =>
                                    setOpen(open === index ? null : index)
                                }
                                className="flex w-full items-center justify-between px-6 py-5 text-left"
                            >
                                <span className="text-lg font-semibold text-[var(--heading)]">
                                    {faq.question}
                                </span>

                                <ChevronDown
                                    className={`transition-transform duration-300 ${open === index ? "rotate-180" : ""
                                        }`}
                                />
                            </button>

                            <div
                                className={`grid transition-all duration-300 ${open === index
                                        ? "grid-rows-[1fr]"
                                        : "grid-rows-[0fr]"
                                    }`}
                            >
                                <div className="overflow-hidden">
                                    <p className="px-6 pb-6 leading-7 text-[var(--muted-foreground)]">
                                        {faq.answer}
                                    </p>
                                </div>
                            </div>

                        </motion.div>
                    ))}
                </div>

            </div>
        </section>
    );
}