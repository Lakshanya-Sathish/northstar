"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTA() {
    return (
        <section className="bg-white py-28">
            <div className="mx-auto max-w-6xl px-6">

                <motion.div
                    initial={{ opacity: 0, y: 25 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="relative overflow-hidden rounded-[40px] bg-gradient-to-br from-[var(--primary)] via-[var(--secondary)] to-[var(--primary)] px-8 py-20 text-center text-white shadow-2xl md:px-20"
                >
                    {/* Background Glow */}
                    <div className="absolute -left-20 -top-20 h-60 w-60 rounded-full bg-white/10 blur-3xl" />
                    <div className="absolute -right-20 -bottom-20 h-72 w-72 rounded-full bg-white/10 blur-3xl" />

                    <div className="relative z-10">
                        <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium backdrop-blur">
                            Ready to Begin?
                        </span>

                        <h2 className="mt-8 text-4xl font-bold md:text-6xl">
                            Your future deserves
                            <br />
                            more than guesswork.
                        </h2>

                        <p className="mx-auto mt-6 max-w-2xl text-lg leading-8 text-white/85">
                            Discover careers that match your strengths, understand what skills
                            to build next, and receive a personalized roadmap—all in just a
                            few minutes.
                        </p>

                        <Link
                            href="/assessment"
                            className="group mt-10 inline-flex items-center gap-2 rounded-full bg-white px-8 py-4 font-semibold text-[var(--primary)] transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                        >
                            Start Free

                            <ArrowRight
                                size={18}
                                className="transition-transform group-hover:translate-x-1"
                            />
                        </Link>
                    </div>

                </motion.div>

            </div>
        </section>
    );
}