import { useState, useCallback } from "react";
import type { Question, OptionInfo } from "@/types";
import { shuffleArray } from "@/lib/utils";
import { QuestionCard } from "./QuestionCard";
import { OptionButton } from "./OptionButton";
import { FeedbackAlert } from "./FeedbackAlert";

interface PracticeViewProps {
  filteredQuestions: Question[];
  totalQuestions: number;
  saveStat: (questionId: number, isCorrect: boolean) => void;
}

export function PracticeView({
  filteredQuestions,
  totalQuestions,
  saveStat,
}: PracticeViewProps) {
  const [currentQuestion, setCurrentQuestion] = useState<Question | null>(null);
  const [options, setOptions] = useState<OptionInfo[]>([]);
  const [isAnswered, setIsAnswered] = useState(false);
  const [selectedOption, setSelectedOption] = useState<OptionInfo | null>(null);

  const loadNextQuestion = useCallback(() => {
    if (filteredQuestions.length === 0) return;
    const idx = Math.floor(Math.random() * filteredQuestions.length);
    const q = filteredQuestions[idx];
    setCurrentQuestion(q);
    setOptions(
      shuffleArray([
        { text: q.correct.text, isCorrect: true, reason: "Correct!" },
        ...q.wrong.map((w) => ({
          text: w.text,
          isCorrect: false,
          reason: w.reason,
        })),
      ])
    );
    setIsAnswered(false);
    setSelectedOption(null);
  }, [filteredQuestions]);

  // Load initial question
  if (!currentQuestion && filteredQuestions.length > 0) {
    const idx = Math.floor(Math.random() * filteredQuestions.length);
    const q = filteredQuestions[idx];
    setCurrentQuestion(q);
    setOptions(
      shuffleArray([
        { text: q.correct.text, isCorrect: true, reason: "Correct!" },
        ...q.wrong.map((w) => ({
          text: w.text,
          isCorrect: false,
          reason: w.reason,
        })),
      ])
    );
  }

  const handleAnswer = (opt: OptionInfo) => {
    if (isAnswered || !currentQuestion) return;
    setIsAnswered(true);
    setSelectedOption(opt);
    saveStat(currentQuestion.id, opt.isCorrect);
  };

  if (!currentQuestion) {
    return (
      <div className="bg-slate-800 rounded-xl p-6 sm:p-8 shadow-lg border border-slate-700 text-center text-slate-400">
        No questions available for this filter.
      </div>
    );
  }

  const getOptionState = (opt: OptionInfo) => {
    if (!isAnswered) return "neutral" as const;
    if (opt === selectedOption && opt.isCorrect) return "correct" as const;
    if (opt === selectedOption && !opt.isCorrect) return "wrong" as const;
    if (opt.isCorrect) return "correct" as const;
    return "neutral" as const;
  };

  return (
    <div className="bg-slate-800 rounded-xl p-6 sm:p-8 shadow-lg border border-slate-700 relative">
      <p className="text-blue-400 text-sm mb-4 font-semibold">
        Practice Mode: Distractors are highly plausible and often describe
        related but incorrect concepts. Read carefully!
      </p>

      <QuestionCard question={currentQuestion} totalQuestions={totalQuestions} />

      <div className="space-y-3">
        {options.map((opt, i) => (
          <OptionButton
            key={i}
            text={opt.text}
            state={getOptionState(opt)}
            disabled={isAnswered}
            onClick={() => handleAnswer(opt)}
          />
        ))}
      </div>

      {isAnswered && selectedOption && (
        <FeedbackAlert
          isCorrect={selectedOption.isCorrect}
          reason={selectedOption.reason}
        />
      )}

      {isAnswered && (
        <div className="mt-8 flex justify-end">
          <button
            onClick={loadNextQuestion}
            className="px-6 py-3 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-lg shadow-md transition-colors flex items-center gap-2"
          >
            Next Question
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
