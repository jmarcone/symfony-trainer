import { useState, useCallback, useMemo } from "react";
import type { QuestionStat, StatsRecord, Question } from "@/types";
import { questionsDB } from "@/data/questions";

const STORAGE_KEY = "seniorDevPrepStats";

function loadStats(): StatsRecord {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : {};
  } catch {
    return {};
  }
}

export function useStats() {
  const [stats, setStats] = useState<StatsRecord>(loadStats);

  const saveStat = useCallback((questionId: number, isCorrect: boolean) => {
    setStats((prev) => {
      const updated = { ...prev };
      const key = String(questionId);
      if (!updated[key]) {
        updated[key] = { attempts: 0, correct: 0 };
      }
      updated[key] = {
        attempts: updated[key].attempts + 1,
        correct: updated[key].correct + (isCorrect ? 1 : 0),
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
      return updated;
    });
  }, []);

  const clearStats = useCallback(() => {
    localStorage.removeItem(STORAGE_KEY);
    setStats({});
  }, []);

  const computedStats = useMemo(() => {
    let totalAttempts = 0;
    let totalCorrect = 0;
    const uniqueAnswered = Object.keys(stats).length;

    const perQuestion: Array<{
      questionId: number;
      question: Question;
      stat: QuestionStat;
      accuracy: number;
    }> = [];

    for (const [qId, data] of Object.entries(stats)) {
      totalAttempts += data.attempts;
      totalCorrect += data.correct;

      const question = questionsDB.find((q) => q.id === Number(qId));
      if (!question) continue;

      const accuracy = Math.round((data.correct / data.attempts) * 100);
      perQuestion.push({
        questionId: Number(qId),
        question,
        stat: data,
        accuracy,
      });
    }

    perQuestion.sort((a, b) => a.accuracy - b.accuracy);

    const overallAccuracy =
      totalAttempts > 0 ? Math.round((totalCorrect / totalAttempts) * 100) : 0;

    return {
      totalAttempts,
      totalCorrect,
      uniqueAnswered,
      overallAccuracy,
      perQuestion,
    };
  }, [stats]);

  return { stats, saveStat, clearStats, computedStats };
}
