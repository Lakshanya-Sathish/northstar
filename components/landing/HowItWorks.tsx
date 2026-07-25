"use client";

import { motion } from "framer-motion";
import { ClipboardList, BrainCircuit, Map } from "lucide-react";

const steps = [
    {
        icon: ClipboardList,
        title: "Take the Assessment",
        description:
            "Answer a short set of questions about your interests, strengths, personality, and career goals.",
    },
    {
        icon: BrainCircuit,
        title: "AI Analyzes Your Profile",
        description:
            "Northstar combines your responses with AI-powered insights to identify careers that best match your profile.",
    },
    {
        icon: Map,
        title: "Get Your Roadmap",
        description:
            "Receive personalized career matches, skill recommendations, projects, and a step-by-step learning roadmap.",
    },
];

export default function HowItWorks() {
    return (
        <section
            id="how-it-works"
            className="bg-white py-28"
        >
            <div className="mx-auto max-w-7xl px-6">

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mx-auto max-w-3xl text-center"
                >
                    <span className="rounded-full border border-[var(--border)] bg-[var(--surface-alt)] px-4 py-2 text-sm font-medium text-[var(--primary)]">
                        How It Works
                    </span>

                    <h2 className="mt-6 text-4xl font-bold text-[var(--heading)] md:text-5xl">
                        Three simple steps.
                    </h2>

                    <p className="mt-6 text-lg leading-8 text-[var(--muted-foreground)]">
                        From self-discovery to a personalized career roadmap in just a few
                        minutes.
                    </p>
                </motion.div>

                <div className="relative mt-20 grid gap-8 md:grid-cols-3">

                    <div className="absolute left-0 right-0 top-12 hidden h-0.5 bg-[var(--border)] md:block" />

                    {steps.map((step, index) => {
                        const Icon = step.icon;

                        return (
                            <motion.div
                                key={step.title}
                                initial={{ opacity: 0, y: 25 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{
                                    delay: index * 0.15,
                                }}
                                className="relative rounded-3xl border border-[var(--border)] bg-[var(--background)] p-8 shadow-sm"
                            >
                                <div className="absolute -top-5 left-8 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--primary)] text-sm font-bold text-white shadow-lg">
                                    {index + 1}
                                </div>

                                <div className="mt-6 flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--surface-alt)]">
                                    <Icon
                                        size={30}
                                        className="text-[var(--primary)]"
                                    />
                                </div>

                                <h3 className="mt-8 text-2xl font-semibold text-[var(--heading)]">
                                    {step.title}
                                </h3>

                                <p className="mt-4 leading-8 text-[var(--muted-foreground)]">
                                    {step.description}
                                </p>
                            </motion.div>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}