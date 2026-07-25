"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  ArrowLeft,
  ArrowRight,
  Brain,
  BriefcaseBusiness,
  Check,
  Clock3,
  GraduationCap,
  RefreshCw,
  School,
  ShieldCheck,
} from "lucide-react";

const question = {
  category: "About You",
  title: "Which best describes your current stage?",
  description:
    "Choose the option that best represents where you are today.",
};

const options = [
  {
    id: "college",
    title: "College Student",
    description:
      "I'm currently pursuing my undergraduate or postgraduate degree.",
    icon: GraduationCap,
  },
  {
    id: "school",
    title: "High School Student",
    description:
      "I'm exploring careers and planning my future education.",
    icon: School,
  },
  {
    id: "graduate",
    title: "Recent Graduate",
    description:
      "I've recently graduated and I'm looking for opportunities.",
    icon: BriefcaseBusiness,
  },
  {
    id: "switch",
    title: "Career Switcher",
    description:
      "I'm planning to transition into a different career path.",
    icon: RefreshCw,
  },
];

export default function AssessmentPage() {
  const [selected, setSelected] = useState("");

  return (
    <main className="min-h-screen bg-[#F7F4EF]">

      <div className="mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-10 py-12">

        {/* HERO */}

        <motion.section
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: .5 }}
          className="text-center"
        >

          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-3xl bg-[#6E2F45] text-2xl font-bold text-white shadow-lg">
            ✦
          </div>

          <h1 className="mt-5 text-3xl font-bold text-[#3D352F]">
            Northstar
          </h1>

          <p className="mt-2 text-[#72685F]">
            Your path. Clarified.
          </p>

          <h2 className="mx-auto mt-10 max-w-4xl text-6xl font-semibold leading-tight text-[#3D352F]">
            Let's discover your direction.
          </h2>

          <p className="mx-auto mt-6 max-w-3xl text-xl leading-9 text-[#72685F]">
            Answer a few thoughtful questions and our AI will identify careers,
            uncover strengths and build a roadmap tailored specifically for you.
          </p>

          <div className="mt-10 flex justify-center gap-5">

            <div className="flex items-center gap-3 rounded-full bg-white px-6 py-3 shadow-sm">

              <Clock3
                size={18}
                className="text-[#6E2F45]"
              />

              <span className="font-medium text-[#3D352F]">
                3 Minutes
              </span>

            </div>

            <div className="flex items-center gap-3 rounded-full bg-white px-6 py-3 shadow-sm">

              <Brain
                size={18}
                className="text-[#6E2F45]"
              />

              <span className="font-medium text-[#3D352F]">
                AI Powered
              </span>

            </div>

            <div className="flex items-center gap-3 rounded-full bg-white px-6 py-3 shadow-sm">

              <ShieldCheck
                size={18}
                className="text-[#6E2F45]"
              />

              <span className="font-medium text-[#3D352F]">
                Private
              </span>

            </div>

          </div>

        </motion.section>

        {/* PROGRESS */}

        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: .25 }}
          className="mx-auto mt-16 w-full max-w-3xl"
        >

          <div className="flex items-center">

            {[1,2,3,4,5].map((step,index)=>(

              <div
                key={step}
                className="flex flex-1 items-center"
              >

                <div
                  className={`h-4 w-4 rounded-full ${
                    step===1
                      ? "bg-[#6E2F45]"
                      : "bg-[#D8D0C8]"
                  }`}
                />

                {index!==4 && (

                  <div className="mx-2 h-[2px] flex-1 bg-[#D8D0C8]" />

                )}

              </div>

            ))}

          </div>

          <p className="mt-5 text-center font-medium text-[#72685F]">
            Step 1 of 5
          </p>

        </motion.section>

        {/* QUESTION */}

        <motion.section
          initial={{ opacity: 0, y: 25 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: .4 }}
          className="mx-auto mt-14 w-full max-w-6xl rounded-[32px] bg-white p-14 shadow-[0_15px_50px_rgba(0,0,0,.05)]"
        >

          <span className="rounded-full bg-[#F7F4EF] px-4 py-2 text-sm font-semibold text-[#6E2F45]">
            {question.category}
          </span>

          <h2 className="mt-6 text-5xl font-semibold leading-tight text-[#3D352F]">
            {question.title}
          </h2>

          <p className="mt-5 max-w-3xl text-lg leading-8 text-[#72685F]">
            {question.description}
          </p>

          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-2">
                        {options.map((option, index) => {
              const Icon = option.icon;

              const isSelected = selected === option.id;

              return (
                <motion.button
                  key={option.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.5 + index * 0.08,
                  }}
                  whileHover={{
                    y: -6,
                    scale: 1.02,
                  }}
                  whileTap={{
                    scale: 0.98,
                  }}
                  onClick={() => setSelected(option.id)}
                  className={`group relative overflow-hidden rounded-[28px] border p-8 text-left transition-all duration-300
                  ${
                    isSelected
                      ? "border-[#6E2F45] bg-[#FCF8F9] shadow-[0_15px_45px_rgba(110,47,69,0.12)]"
                      : "border-[#E8E3DA] bg-white hover:border-[#6E2F45] hover:shadow-[0_12px_35px_rgba(0,0,0,0.08)]"
                  }`}
                >
                  {/* Selected Border */}

                  {isSelected && (
                    <motion.div
                      layoutId="selected-card"
                      className="absolute inset-0 rounded-[28px] border-2 border-[#6E2F45]"
                    />
                  )}

                  {/* Icon */}

                  <div
                    className={`flex h-16 w-16 items-center justify-center rounded-2xl transition-all duration-300
                    ${
                      isSelected
                        ? "bg-[#6E2F45] text-white"
                        : "bg-[#F7F4EF] text-[#6E2F45]"
                    }`}
                  >
                    <Icon size={30} />
                  </div>

                  {/* Title */}

                  <h3 className="mt-8 text-2xl font-semibold text-[#3D352F]">
                    {option.title}
                  </h3>

                  {/* Description */}

                  <p className="mt-4 leading-7 text-[#72685F]">
                    {option.description}
                  </p>

                  {/* Tick */}

                  <div
                    className={`absolute right-6 top-6 flex h-8 w-8 items-center justify-center rounded-full transition-all duration-300
                    ${
                      isSelected
                        ? "bg-[#6E2F45]"
                        : "bg-[#F7F4EF]"
                    }`}
                  >
                    {isSelected ? (
                      <Check
                        size={18}
                        className="text-white"
                      />
                    ) : (
                      <div className="h-3 w-3 rounded-full border border-[#CFC5BC]" />
                    )}
                  </div>

                  {/* Bottom Accent */}

                  <motion.div
                    animate={{
                      width: isSelected ? "100%" : "0%",
                    }}
                    transition={{
                      duration: .25,
                    }}
                    className="absolute bottom-0 left-0 h-1 bg-[#6E2F45]"
                  />

                </motion.button>
              );
            })}
          </div>

        </motion.section>

        {/* FOOTER */}

        <motion.footer
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{
            delay: .9,
          }}
          className="mx-auto mt-10 flex w-full max-w-6xl items-center justify-between"
        >

          <button
            className="flex items-center gap-2 rounded-2xl border border-[#E8E3DA] bg-white px-6 py-4 text-[#3D352F] shadow-sm transition hover:bg-[#F7F4EF]"
          >
            <ArrowLeft size={18} />

            Back

          </button>

          <button
            disabled={!selected}
            className="flex items-center gap-3 rounded-2xl bg-[#6E2F45] px-8 py-4 font-semibold text-white shadow-lg transition-all duration-300 hover:scale-105 hover:bg-[#5A2638] disabled:cursor-not-allowed disabled:opacity-40"
          >
            Continue

            <ArrowRight size={18} />

          </button>

        </motion.footer>

      </div>

    </main>
  );
}