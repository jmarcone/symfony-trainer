import { cn } from "@/lib/utils";
import type { Question, QuestionStat } from "@/types";

interface StatsTableProps {
  perQuestion: Array<{
    questionId: number;
    question: Question;
    stat: QuestionStat;
    accuracy: number;
  }>;
}

export function StatsTable({ perQuestion }: StatsTableProps) {
  if (perQuestion.length === 0) {
    return (
      <div className="bg-slate-800 rounded-lg border border-slate-700 overflow-hidden">
        <div className="p-4 border-b border-slate-700 bg-slate-900/50">
          <h3 className="font-bold text-slate-200">Question Breakdown</h3>
        </div>
        <div className="p-8 text-center text-slate-400">
          No practice data yet. Start practicing!
        </div>
      </div>
    );
  }

  return (
    <div className="bg-slate-800 rounded-lg border border-slate-700 overflow-hidden">
      <div className="p-4 border-b border-slate-700 bg-slate-900/50">
        <h3 className="font-bold text-slate-200">Question Breakdown</h3>
      </div>
      <div className="divide-y divide-slate-700 max-h-[600px] overflow-y-auto">
        {perQuestion.map(({ questionId, question, stat, accuracy }) => {
          const colorClass =
            accuracy >= 80
              ? "text-green-400"
              : accuracy >= 50
                ? "text-yellow-400"
                : "text-red-400";
          const bgClass =
            accuracy >= 80
              ? "bg-green-400"
              : accuracy >= 50
                ? "bg-yellow-400"
                : "bg-red-400";

          return (
            <div
              key={questionId}
              className="p-4 flex items-center justify-between hover:bg-slate-800/50 transition-colors"
            >
              <div className="flex-1 pr-4">
                <h4 className="font-medium text-slate-200">
                  {questionId}. {question.title}
                </h4>
                <p className="text-xs text-slate-400 mt-1">
                  {stat.attempts} attempts, {stat.correct} correct
                </p>
              </div>
              <div className="flex items-center gap-3 w-32 justify-end">
                <span className={cn("font-bold", colorClass)}>
                  {accuracy}%
                </span>
                <div className="w-16 h-2 bg-slate-700 rounded-full overflow-hidden">
                  <div
                    className={cn("h-full", bgClass)}
                    style={{ width: `${accuracy}%` }}
                  />
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
