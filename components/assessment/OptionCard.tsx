import { Option } from "@/types/assessment";

interface OptionCardProps {
    option: Option;
    selected: boolean;
    onClick: () => void;
}

export default function OptionCard({
    option,
    selected,
    onClick,
}: OptionCardProps) {
    return (
        <button
            onClick={onClick}
            className={`rounded-2xl p-6 text-left transition ${selected
                    ? "border-2 border-[#6E2F45] bg-[#FFF5F7]"
                    : "border-2 border-[#E8E3DA] bg-white hover:border-[#6E2F45]"
                }`}
        >
            <div className="flex items-start gap-4">
                <div className="mt-1 text-[#6E2F45]">{option.icon}</div>
                <div className="flex-1">
                    <h3 className="font-semibold text-[#3D352F]">{option.title}</h3>
                    <p className="mt-1 text-sm text-[#72685F]">{option.description}</p>
                </div>
            </div>
        </button>
    );
} 