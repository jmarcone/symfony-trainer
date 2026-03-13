interface StatsSummaryCardsProps {
  totalAttempts: number;
  overallAccuracy: number;
  uniqueAnswered: number;
  totalQuestions: number;
}

export function StatsSummaryCards({
  totalAttempts,
  overallAccuracy,
  uniqueAnswered,
  totalQuestions,
}: StatsSummaryCardsProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
      <div className="bg-slate-800 p-6 rounded-lg border border-slate-700 text-center">
        <div className="text-3xl font-bold text-white mb-1">
          {totalAttempts}
        </div>
        <div className="text-sm text-slate-400">Total Attempts</div>
      </div>
      <div className="bg-slate-800 p-6 rounded-lg border border-slate-700 text-center">
        <div className="text-3xl font-bold text-blue-400 mb-1">
          {overallAccuracy}%
        </div>
        <div className="text-sm text-slate-400">Overall Accuracy</div>
      </div>
      <div className="bg-slate-800 p-6 rounded-lg border border-slate-700 text-center">
        <div className="text-3xl font-bold text-green-400 mb-1">
          {uniqueAnswered}/{totalQuestions}
        </div>
        <div className="text-sm text-slate-400">Questions Covered</div>
      </div>
    </div>
  );
}
