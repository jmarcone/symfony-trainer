import { cn } from "@/lib/utils";
import type { OptionState } from "@/types";

interface OptionButtonProps {
  text: string;
  state: OptionState;
  disabled: boolean;
  onClick: () => void;
}

export function OptionButton({ text, state, disabled, onClick }: OptionButtonProps) {
  return (
    <button
      className={cn(
        "option-btn w-full text-left p-4 rounded-lg bg-slate-700/50 text-slate-200 leading-relaxed",
        state === "correct" && "correct-answer",
        state === "wrong" && "wrong-answer",
        disabled && "cursor-default"
      )}
      disabled={disabled}
      onClick={onClick}
    >
      {text}
    </button>
  );
}
