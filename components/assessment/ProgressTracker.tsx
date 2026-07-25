interface ProgressTrackerProps {
    currentQuestion: number;
    totalQuestions: number;
}

export default function ProgressTracker({
    currentQuestion,
    totalQuestions,
}: ProgressTrackerProps) {
    const progress = (currentQuestion / totalQuestions) * 100;

    return (
        <div className="mb-8">
            <div className="h-2 w-full bg-[#E8E3DA] rounded-full overflow-hidden">
                <div
                    className="h-full bg-[#6E2F45] transition-all duration-300"
                    style={{ width: `${progress}%` }}
                />
            </div>
            <p className="mt-2 text-sm text-[#72685F]">
                Progress: {currentQuestion}/{totalQuestions}
            </p>
        </div>
    );
} 