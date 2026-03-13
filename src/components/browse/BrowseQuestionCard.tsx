import type { Question } from "@/types";

interface BrowseQuestionCardProps {
  question: Question;
}

export function BrowseQuestionCard({ question }: BrowseQuestionCardProps) {
  return (
    <div className="bg-slate-800 p-6 rounded-xl border border-slate-700 shadow-md">
      <div className="flex items-start justify-between mb-3">
        <h3 className="text-xl font-bold text-slate-100">
          {question.id}. {question.title}
        </h3>
      </div>
      <div className="flex flex-wrap gap-2 mb-4">
        {question.tags.map((t) => (
          <span
            key={t}
            className="bg-slate-700 text-slate-300 text-xs px-2 py-1 rounded-full"
          >
            {t}
          </span>
        ))}
      </div>

      <div className="bg-green-900/20 border border-green-800 rounded p-4 mb-4">
        <strong className="text-green-400 block mb-1">Correct Answer:</strong>
        <p className="text-slate-200 leading-relaxed">
          {question.correct.text}
        </p>
      </div>

      <div className="space-y-3">
        <strong className="text-red-400 text-sm block mb-2">
          Common Misconceptions (Tricky Distractors):
        </strong>
        {question.wrong.map((w, i) => (
          <div
            key={i}
            className="bg-slate-900/50 p-3 rounded border border-slate-700"
          >
            <p className="text-slate-300 line-through decoration-red-500/50 decoration-2">
              {w.text}
            </p>
            <p className="text-sm text-slate-400 mt-2 pl-2 border-l-2 border-slate-600">
              <strong>Why it's wrong:</strong> {w.reason}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}
