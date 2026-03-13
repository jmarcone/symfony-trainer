import { Badge } from "@/components/ui/badge";
import type { Question } from "@/types";

interface QuestionCardProps {
  question: Question;
  totalQuestions: number;
}

export function QuestionCard({ question, totalQuestions }: QuestionCardProps) {
  return (
    <div>
      <div className="flex justify-between items-start mb-6">
        <h2 className="text-xl sm:text-2xl font-bold leading-tight pr-4 text-slate-100">
          Which statement best describes: {question.title}?
        </h2>
        <Badge variant="secondary" className="bg-slate-700 text-slate-300 whitespace-nowrap">
          Q-{question.id} of {totalQuestions}
        </Badge>
      </div>
      <div className="flex flex-wrap gap-2 mb-6">
        {question.tags.map((tag) => (
          <span
            key={tag}
            className="bg-slate-700 text-blue-300 text-xs px-2 py-1 rounded-full border border-slate-600"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
