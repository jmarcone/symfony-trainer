import { useState } from "react";
import { Tabs, TabsContent } from "@/components/ui/tabs";
import { Header } from "@/components/layout/Header";
import { TopicFilter } from "@/components/layout/TopicFilter";
import { PracticeView } from "@/components/practice/PracticeView";
import { BrowseView } from "@/components/browse/BrowseView";
import { StatsView } from "@/components/stats/StatsView";
import { useStats } from "@/hooks/useStats";
import { useQuestionFilter } from "@/hooks/useQuestionFilter";
import type { TabId } from "@/types";

export default function App() {
  const [activeTab, setActiveTab] = useState<TabId>("practice");
  const [selectedTag, setSelectedTag] = useState("all");

  const { saveStat, clearStats, computedStats } = useStats();
  const { allTags, filteredQuestions, totalQuestions } =
    useQuestionFilter(selectedTag);

  return (
    <Tabs
      value={activeTab}
      onValueChange={(v) => setActiveTab(v as TabId)}
      className="min-h-screen flex flex-col font-sans antialiased"
    >
      <Header />

      <main className="flex-grow max-w-4xl mx-auto w-full px-4 py-8">
        {activeTab !== "stats" && (
          <TopicFilter
            allTags={allTags}
            selectedTag={selectedTag}
            onTagChange={setSelectedTag}
            filteredCount={filteredQuestions.length}
            totalCount={totalQuestions}
          />
        )}

        <TabsContent value="practice" className="mt-0">
          <PracticeView
            filteredQuestions={filteredQuestions}
            totalQuestions={totalQuestions}
            saveStat={saveStat}
          />
        </TabsContent>

        <TabsContent value="browse" className="mt-0">
          <BrowseView filteredQuestions={filteredQuestions} />
        </TabsContent>

        <TabsContent value="stats" className="mt-0">
          <StatsView
            computedStats={computedStats}
            totalQuestions={totalQuestions}
            clearStats={clearStats}
          />
        </TabsContent>
      </main>
    </Tabs>
  );
}
