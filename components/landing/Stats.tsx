"use client";

import { motion } from "framer-motion";
import {
  Clock3,
  FileText,
  Target,
  Brain,
} from "lucide-react";

const stats = [
  {
    icon: Clock3,
    value: "5 Min",
    label: "Assessment Time",
  },
  {
    icon: FileText,
    value: "14",
    label: "Thoughtfully Designed Questions",
  },
  {
    icon: Target,
    value: "100+",
    label: "Career Paths Analyzed",
  },
  {
    icon: Brain,
    value: "AI",
    label: "Personalized Career Insights",
  },
];

export default function Stats() {
  return (
    <section className="bg-[#F7F4EF] py-24">
      <div className="mx-auto max-w-7xl px-6">

        <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-4">

          {stats.map((stat, index) => {
            const Icon = stat.icon;

            return (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{
                  delay: index * 0.12,
                  duration: 0.5,
                }}
                viewport={{ once: true }}
                whileHover={{
                  y: -8,
                  transition: { duration: 0.2 },
                }}
                className="rounded-3xl border border-[#ECE6DE] bg-white p-8 shadow-sm"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F7F4EF]">
                  <Icon
                    className="text-[#6E2F45]"
                    size={26}
                  />
                </div>

                <h3 className="mt-6 text-4xl font-bold text-[#3D352F]">
                  {stat.value}
                </h3>

                <p className="mt-2 leading-relaxed text-[#72685F]">
                  {stat.label}
                </p>
              </motion.div>
            );
          })}

        </div>

      </div>
    </section>
  );
}