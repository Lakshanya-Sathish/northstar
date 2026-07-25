interface AssessmentHeaderProps {
    currentQuestion: number;
    totalQuestions: number;
}

export default function AssessmentHeader({
    currentQuestion,
    totalQuestions,
}: AssessmentHeaderProps) {
    return (
        <div className="mb-8">
            <h1 className="text-3xl font-bold text-[#3D352F]">Career Assessment</h1>
            <p className="mt-2 text-[#72685F]">
                Question {currentQuestion} of {totalQuestions}
            </p>
        </div>
    );
} 