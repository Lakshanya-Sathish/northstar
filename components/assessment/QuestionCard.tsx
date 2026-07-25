"use client";

import { useState } from "react";
import { Question } from "@/types/assessment";
import OptionCard from "./OptionCard";

interface QuestionCardProps {
    question: Question;
    onAnswer: (optionId: string) => void;
}

export default function QuestionCard({
    question,
    onAnswer,
}: QuestionCardProps) {
    const [selectedOption, setSelectedOption] = useState<string | null>(null);

    const handleSelect = (optionId: string) => {
        setSelectedOption(optionId);
        onAnswer(optionId);
    };

    return (
        <div className="rounded-3xl bg-white p-10 shadow-sm border border-[#E8E3DA]">
            {/* Category */}
            <p className="text-sm font-medium uppercase tracking-wider text-[#6E2F45]">
                {question.category}
            </p>

            {/* Question */}
            <h2 className="mt-3 text-3xl font-bold text-[#3D352F]">
                {question.question}
            </h2>

            {/* Description */}
            <p className="mt-3 text-[#72685F]">
                {question.description}
            </p>

            {/* Options */}
            <div className="mt-10 grid grid-cols-2 gap-6">
                {question.options.map((option) => (
                    <OptionCard
                        key={option.id}
                        option={option}
                        selected={selectedOption === option.id}
                        onClick={() => handleSelect(option.id)}
                    />
                ))}
            </div>
        </div>
    );
} 