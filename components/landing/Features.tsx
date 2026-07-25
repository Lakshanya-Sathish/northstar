"use client";

import { motion } from "framer-motion";
import {
  Brain,
  Compass,
  Route,
  ArrowRight,
} from "lucide-react";

const features = [
  {
    icon: Brain,
    title: "AI Career Analysis",
    description:
      "Go beyond personality quizzes. Northstar understands your interests, strengths, work style, and goals to recommend careers that truly fit you.",
  },
  {
    icon: Compass,
    title: "Personalized Insights",
    description:
      "Receive detailed strengths, improvement areas, and career compatibility scores with explanations tailored to your responses.",
  },
  {
    icon: Route,
    title: "Actionable Roadmap",
    description:
      "Get a step-by-step learning plan with recommended skills, projects, internships, and milestones to reach your dream career.",
  },
];

export default function Features() {
  return (
    <section className="bg-[#FCFBF9] py-28">
      <div className="mx-auto max-w-7xl px-6">

        <motion.div
          initial={{ opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-3xl text-center"
        >
          <span className="rounded-full border border-[#E7E1D9] bg-white px-4 py-2 text-sm font-medium text-[#6E2F45]">
            Why Northstar?
          </span>

          <h2 className="mt-6 text-4xl font-bold text-[#3D352F] md:text-5xl">
            More than a career quiz.
          </h2>

          <p className="mt-6 text-lg leading-8 text-[#72685F]">
            Northstar combines AI, career research, and personalized guidance
            to help you confidently plan your future.
          </p>
        </motion.div>

        <div className="mt-20 grid gap-8 lg:grid-cols-3">

          {features.map((feature, index) => {
            const Icon = feature.icon;

            return (
              <motion.div
                key={feature.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{
                  delay: index * 0.15,
                  duration: 0.5,
                }}
                whileHover={{
                  y: -10,
                }}
                className="group rounded-[32px] border border-[#ECE6DE] bg-white p-8 shadow-sm transition-all hover:shadow-xl"
              >
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F7F4EF] transition group-hover:scale-110">
                  <Icon
                    className="text-[#6E2F45]"
                    size={30}
                  />
                </div>

                <h3 className="mt-8 text-2xl font-semibold text-[#3D352F]">
                  {feature.title}
                </h3>

                <p className="mt-4 leading-8 text-[#72685F]">
                  {feature.description}
                </p>

                <div className="mt-10 flex items-center gap-2 font-medium text-[#6E2F45] opacity-0 transition-all group-hover:opacity-100">
                  Learn More
                  <ArrowRight size={18} />
                </div>

              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}
