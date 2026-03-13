import type { Question } from "@/types";
import { BrowseQuestionCard } from "./BrowseQuestionCard";

interface BrowseViewProps {
  filteredQuestions: Question[];
}

export function BrowseView({ filteredQuestions }: BrowseViewProps) {
  return (
    <div className="space-y-6">
      {filteredQuestions.map((q) => (
        <BrowseQuestionCard key={q.id} question={q} />
      ))}
    </div>
  );
}
