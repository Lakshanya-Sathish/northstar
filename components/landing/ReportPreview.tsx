"use client";

import { motion } from "framer-motion";
import {
  ArrowUpRight,
  Brain,
  CheckCircle2,
  Sparkles,
} from "lucide-react";

export default function ReportPreview() {
  return (
    <div className="relative h-[620px] w-full flex items-center justify-center">

      {/* Floating Strength Card */}

      <motion.div
        animate={{ y: [-8, 8, -8] }}
        transition={{
          duration: 6,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -left-6 top-8 w-56 rounded-3xl bg-white p-6 shadow-xl border border-[#ECE6DE]"
      >
        <div className="flex items-center gap-2">

          <Brain
            className="text-[#6E2F45]"
            size={20}
          />

          <h3 className="font-semibold text-[#3D352F]">
            Top Strengths
          </h3>

        </div>

        <div className="mt-5 space-y-3">

          {[
            "Leadership",
            "Creativity",
            "Communication",
          ].map((item) => (
            <div
              key={item}
              className="flex items-center gap-2"
            >
              <CheckCircle2
                size={18}
                className="text-green-600"
              />

              <span className="text-[#72685F]">
                {item}
              </span>
            </div>
          ))}

        </div>
      </motion.div>

      {/* MAIN REPORT */}

      <motion.div
        animate={{ y: [0, -10, 0] }}
        transition={{
          duration: 7,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="relative z-10 w-[430px] rounded-[36px] border border-[#ECE6DE] bg-white p-8 shadow-2xl"
      >

        <div className="flex items-center justify-between">

          <div>

            <p className="text-sm text-[#72685F]">
              AI Career Report
            </p>

            <h2 className="mt-1 text-2xl font-bold text-[#3D352F]">
              Career Match
            </h2>

          </div>

          <Sparkles
            className="text-[#6E2F45]"
            size={24}
          />

        </div>

        <div className="mt-8 space-y-5">
                      {[
            {
              title: "Product Manager",
              score: "95%",
              badge: "Excellent Match",
            },
            {
              title: "UX Designer",
              score: "91%",
              badge: "Strong Match",
            },
            {
              title: "Software Engineer",
              score: "88%",
              badge: "Great Match",
            },
          ].map((career) => (
            <div
              key={career.title}
              className="flex items-center justify-between rounded-2xl border border-[#F1ECE6] bg-[#FCFBF9] p-4 transition-all hover:shadow-md"
            >
              <div>
                <h4 className="font-semibold text-[#3D352F]">
                  {career.title}
                </h4>

                <span className="mt-1 inline-flex rounded-full bg-[#F7F4EF] px-3 py-1 text-xs font-medium text-[#6E2F45]">
                  {career.badge}
                </span>
              </div>

              <div className="text-right">
                <p className="text-2xl font-bold text-[#6E2F45]">
                  {career.score}
                </p>

                <ArrowUpRight
                  size={18}
                  className="ml-auto mt-1 text-green-600"
                />
              </div>
            </div>
          ))}

        </div>

      </motion.div>

      {/* Floating Roadmap Card */}

      <motion.div
        animate={{ y: [8, -8, 8] }}
        transition={{
          duration: 6.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -right-8 bottom-8 w-64 rounded-3xl border border-[#ECE6DE] bg-white p-6 shadow-xl"
      >
        <div className="flex items-center gap-2">

          <Sparkles
            size={20}
            className="text-[#6E2F45]"
          />

          <h3 className="font-semibold text-[#3D352F]">
            Learning Roadmap
          </h3>

        </div>

        <div className="mt-5 space-y-4">

          {[
            "SQL Fundamentals",
            "Product Thinking",
            "UX Foundations",
            "Portfolio Projects",
          ].map((step, index) => (
            <div
              key={step}
              className="flex items-center gap-3"
            >
              <div className="flex h-7 w-7 items-center justify-center rounded-full bg-[#6E2F45] text-xs font-semibold text-white">
                {index + 1}
              </div>

              <p className="text-sm text-[#72685F]">
                {step}
              </p>
            </div>
          ))}

        </div>

      </motion.div>

    </div>
  );
}