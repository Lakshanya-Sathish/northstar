"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import ReportPreview from "./ReportPreview";
import { ArrowRight, Sparkles } from "lucide-react";

const badges = [
  "⏱ 5 min",
  "🧠 AI Powered",
  "🎯 Personalized",
  "📈 Career Roadmap",
];

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[var(--background)]">
      {/* Background */}
      <div className="absolute inset-0 -z-10 overflow-hidden">
        <div className="absolute -left-24 bottom-0 h-[420px] w-[420px] rounded-full bg-[var(--primary)]/10 blur-3xl" />
        <div className="absolute -right-20 top-0 h-[520px] w-[520px] rounded-full bg-[var(--secondary)]/10 blur-3xl" />
        <div className="absolute left-1/2 top-1/2 h-[350px] w-[350px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--accent)]/10 blur-3xl" />
      </div>

      <div className="mx-auto flex min-h-screen max-w-7xl items-center px-6 pt-32 pb-20">
        <div className="grid w-full items-center gap-20 lg:grid-cols-2">

          {/* Left */}
          <motion.div
            initial={{ opacity: 0, y: 25 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-white px-4 py-2 text-sm font-medium text-[var(--primary)] shadow-sm">
              <Sparkles size={16} />
              AI Career Intelligence
            </div>

            {/* Heading */}
            <h1 className="mt-8 text-5xl font-bold leading-tight text-[var(--heading)] md:text-7xl">
              Discover the career
              <br />
              you're meant to
              <br />
              <span className="text-[var(--primary)]">build.</span>
            </h1>

            {/* Subtitle */}
            <p className="mt-8 max-w-xl text-lg leading-8 text-[var(--muted-foreground)]">
              Northstar uses AI to understand your interests, strengths,
              personality, and goals—then creates personalized career
              recommendations with a clear roadmap to help you move forward
              confidently.
            </p>

            {/* CTA */}
            <div className="mt-10 flex flex-wrap gap-4">
              <Link
                href="/assessment"
                className="group inline-flex items-center gap-2 rounded-full bg-[var(--primary)] px-7 py-4 font-semibold text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                Start Free

                <ArrowRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>

              <Link
                href="#sample-report"
                className="rounded-full border border-[var(--border)] bg-white px-7 py-4 font-medium text-[var(--heading)] transition-all duration-300 hover:-translate-y-1 hover:shadow-lg"
              >
                View Sample Report
              </Link>
            </div>

            {/* Trust Badges */}
            <div className="mt-10 flex flex-wrap gap-3">
              {badges.map((badge) => (
                <span
                  key={badge}
                  className="rounded-full border border-[var(--border)] bg-white px-4 py-2 text-sm font-medium text-[var(--muted-foreground)] shadow-sm"
                >
                  {badge}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Right */}
          <motion.div
            initial={{ opacity: 0, x: 35 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <ReportPreview />
          </motion.div>

        </div>
      </div>
    </section>
  );
}