"use client";

import { motion } from "framer-motion";
import {
  Brain,
  Compass,
  Route,
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI Career Analysis",
    description:
      "Go beyond personality quizzes. Northstar understands your interests, strengths, work style, and goals to recommend careers that genuinely fit you.",
  },
  {
    icon: Compass,
    title: "Personalized Insights",
    description:
      "Receive detailed strength analysis, career compatibility scores, and actionable recommendations tailored to your responses.",
  },
  {
    icon: Route,
    title: "Actionable Roadmap",
    description:
      "Follow a personalized learning path with recommended skills, projects, internships, and milestones to achieve your dream career.",
  },
];

export default function Features() {
  return (
    <section
      id="features"
      className="bg-[var(--background)] py-28"
    >
      <div className="mx-auto max-w-7xl px-6">

        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="rounded-full border border-[var(--border)] bg-white px-4 py-2 text-sm font-medium text-[var(--primary)] shadow-sm">
            Why Northstar?
          </span>

          <h2 className="mt-6 text-4xl font-bold text-[var(--heading)] md:text-5xl">
            More than just a career quiz.
          </h2>

          <p className="mt-6 text-lg leading-8 text-[var(--muted-foreground)]">
            Northstar combines AI, career research, and personalized guidance
            to help students confidently plan their future.
          </p>
        </motion.div>

        {/* Cards */}

        <div className="mt-20 grid gap-8 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  duration: 0.5,
                  delay: index * 0.15,
                }}
                whileHover={{
                  y: -8,
                  scale: 1.02,
                }}
                className="group rounded-3xl border border-[var(--border)] bg-white p-8 shadow-sm transition-all duration-300 hover:border-[var(--primary)]/30 hover:shadow-xl"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[var(--surface-alt)] transition-transform duration-300 group-hover:scale-110 group-hover:bg-[var(--primary)]">
                  <Icon
                    size={30}
                    className="text-[var(--primary)] transition-colors duration-300 group-hover:text-white"
                  />
                </div>

                <h3 className="mt-8 text-2xl font-semibold text-[var(--heading)]">
                  {feature.title}
                </h3>

                <p className="mt-4 leading-8 text-[var(--muted-foreground)]">
                  {feature.description}
                </p>
              </motion.div>
            );
          })}
        </div>

      </div>
    </section>
  );
}