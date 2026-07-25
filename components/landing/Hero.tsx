"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import ReportPreview from "./ReportPreview";
import { ArrowRight, Sparkles } from "lucide-react";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-[#F7F4EF]">
      {/* Background Glow */}
      <div className="absolute inset-0 -z-10">
        <div className="absolute right-0 top-0 h-[500px] w-[500px] rounded-full bg-[#6E2F45]/10 blur-3xl" />
        <div className="absolute left-0 bottom-0 h-[400px] w-[400px] rounded-full bg-[#A77B8E]/10 blur-3xl" />
      </div>

      <div className="mx-auto flex min-h-screen max-w-7xl items-center px-6 pt-28 pb-20">

        <div className="grid w-full items-center gap-20 lg:grid-cols-2">

          {/* Left */}

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            {/* Badge */}

            <div className="inline-flex items-center gap-2 rounded-full border border-[#E8E3DA] bg-white px-4 py-2 text-sm font-medium text-[#6E2F45] shadow-sm">
              <Sparkles size={16} />
              AI Career Intelligence
            </div>

            {/* Heading */}

            <h1 className="mt-8 text-5xl font-bold leading-tight text-[#3D352F] md:text-7xl">
              Discover your
              <br />
              direction.
              <br />

              <span className="text-[#6E2F45]">
                Build your future.
              </span>
            </h1>

            {/* Subtitle */}

            <p className="mt-8 max-w-xl text-lg leading-8 text-[#72685F]">
              Northstar analyzes your interests, strengths,
              work style, and career goals to generate
              personalized career recommendations and a
              step-by-step roadmap for your future.
            </p>

            {/* CTA */}

            <div className="mt-10 flex flex-wrap gap-4">

              <Link
                href="/assessment"
                className="group inline-flex items-center gap-2 rounded-full bg-[#6E2F45] px-7 py-4 text-white transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
              >
                Start Free Assessment

                <ArrowRight
                  size={18}
                  className="transition-transform group-hover:translate-x-1"
                />
              </Link>

              <button className="rounded-full border border-[#D9D3CC] bg-white px-7 py-4 font-medium text-[#3D352F] transition hover:shadow-lg">
                View Sample Report
              </button>

            </div>

            {/* Trust */}

            <div className="mt-10 flex flex-wrap gap-6 text-sm text-[#72685F]">

              <span>✓ 14 Questions</span>

              <span>✓ 5 Minutes</span>

              <span>✓ Personalized AI Report</span>

            </div>

          </motion.div>

          {/* Right */}

          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{
              duration: 0.8,
              delay: 0.2,
            }}
          >
            <ReportPreview />
          </motion.div>

        </div>

      </div>
    </section>
  );
}