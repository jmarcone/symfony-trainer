import { useMemo } from "react";
import { questionsDB } from "@/data/questions";

export function useQuestionFilter(selectedTag: string) {
  const allTags = useMemo(() => {
    const tags = new Set<string>();
    questionsDB.forEach((q) => q.tags.forEach((t) => tags.add(t)));
    return Array.from(tags).sort();
  }, []);

  const filteredQuestions = useMemo(() => {
    if (selectedTag === "all") return questionsDB;
    return questionsDB.filter((q) => q.tags.includes(selectedTag));
  }, [selectedTag]);

  return { allTags, filteredQuestions, totalQuestions: questionsDB.length };
}
