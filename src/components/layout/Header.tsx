import { TabsList, TabsTrigger } from "@/components/ui/tabs";

export function Header() {
  return (
    <header className="bg-slate-800 border-b border-slate-700 sticky top-0 z-10">
      <div className="max-w-4xl mx-auto px-4 py-4 sm:flex sm:items-center sm:justify-between">
        <h1 className="text-xl font-bold text-blue-400 mb-4 sm:mb-0">
          Senior Dev Prep
        </h1>
        <TabsList className="bg-transparent gap-2">
          <TabsTrigger
            value="practice"
            className="px-4 py-2 rounded-md font-medium text-sm transition-colors data-[state=active]:bg-blue-600 data-[state=active]:text-white data-[state=inactive]:text-slate-300 data-[state=inactive]:hover:bg-slate-700"
          >
            Practice
          </TabsTrigger>
          <TabsTrigger
            value="browse"
            className="px-4 py-2 rounded-md font-medium text-sm transition-colors data-[state=active]:bg-blue-600 data-[state=active]:text-white data-[state=inactive]:text-slate-300 data-[state=inactive]:hover:bg-slate-700"
          >
            Browse
          </TabsTrigger>
          <TabsTrigger
            value="stats"
            className="px-4 py-2 rounded-md font-medium text-sm transition-colors data-[state=active]:bg-blue-600 data-[state=active]:text-white data-[state=inactive]:text-slate-300 data-[state=inactive]:hover:bg-slate-700"
          >
            My Stats
          </TabsTrigger>
        </TabsList>
      </div>
    </header>
  );
}
