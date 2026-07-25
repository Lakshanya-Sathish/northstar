import { ArrowLeft, ArrowRight } from "lucide-react";

interface AssessmentFooterProps {
    onPrevious: () => void;
    onNext: () => void;
    disablePrevious: boolean;
    disableNext: boolean;
    isLastQuestion: boolean;
}

export default function AssessmentFooter({
    onPrevious,
    onNext,
    disablePrevious,
    disableNext,
    isLastQuestion,
}: AssessmentFooterProps) {
    return (
        <div className="mx-auto mt-12 flex w-full max-w-5xl items-center justify-between">
            <button
                onClick={onPrevious}
                disabled={disablePrevious}
                className="flex items-center gap-2 rounded-2xl border border-[#E8E3DA] bg-white px-6 py-4 text-[#3D352F] transition hover:bg-[#F7F4EF] disabled:cursor-not-allowed disabled:opacity-40"
            >
                <ArrowLeft size={18} />
                Back
            </button>

            <button
                onClick={onNext}
                disabled={disableNext}
                className="flex items-center gap-2 rounded-2xl bg-[#6E2F45] px-8 py-4 font-medium text-white transition hover:bg-[#5A2638] disabled:cursor-not-allowed disabled:opacity-40"
            >
                {isLastQuestion ? "Discover My Path" : "Continue"}
                <ArrowRight size={18} />
            </button>
        </div>
    );
}
