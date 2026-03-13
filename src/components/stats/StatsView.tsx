import { useState } from "react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { StatsSummaryCards } from "./StatsSummaryCards";
import { StatsTable } from "./StatsTable";
import type { Question, QuestionStat } from "@/types";

interface StatsViewProps {
  computedStats: {
    totalAttempts: number;
    totalCorrect: number;
    uniqueAnswered: number;
    overallAccuracy: number;
    perQuestion: Array<{
      questionId: number;
      question: Question;
      stat: QuestionStat;
      accuracy: number;
    }>;
  };
  totalQuestions: number;
  clearStats: () => void;
}

export function StatsView({
  computedStats,
  totalQuestions,
  clearStats,
}: StatsViewProps) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <div className="flex justify-between items-end mb-6">
        <div>
          <h2 className="text-2xl font-bold mb-2 text-slate-100">
            Performance History
          </h2>
          <p className="text-slate-400">
            Data is saved locally in your browser.
          </p>
        </div>
        <AlertDialog open={open} onOpenChange={setOpen}>
          <AlertDialogTrigger asChild>
            <button className="px-4 py-2 border border-red-500/50 text-red-400 hover:bg-red-500/10 rounded-md text-sm transition-colors">
              Clear Data
            </button>
          </AlertDialogTrigger>
          <AlertDialogContent className="bg-slate-800 border-slate-700">
            <AlertDialogHeader>
              <AlertDialogTitle className="text-slate-100">
                Clear all tracking data?
              </AlertDialogTitle>
              <AlertDialogDescription className="text-slate-400">
                Are you sure you want to delete all your tracking data? This
                action cannot be undone.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel className="bg-slate-700 text-slate-300 border-slate-600 hover:bg-slate-600">
                Cancel
              </AlertDialogCancel>
              <AlertDialogAction
                className="bg-red-600 text-white hover:bg-red-500"
                onClick={() => {
                  clearStats();
                  setOpen(false);
                }}
              >
                Delete
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
      </div>

      <StatsSummaryCards
        totalAttempts={computedStats.totalAttempts}
        overallAccuracy={computedStats.overallAccuracy}
        uniqueAnswered={computedStats.uniqueAnswered}
        totalQuestions={totalQuestions}
      />

      <StatsTable perQuestion={computedStats.perQuestion} />
    </div>
  );
}
