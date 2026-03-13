import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";

interface TopicFilterProps {
  allTags: string[];
  selectedTag: string;
  onTagChange: (tag: string) => void;
  filteredCount: number;
  totalCount: number;
}

export function TopicFilter({
  allTags,
  selectedTag,
  onTagChange,
  filteredCount,
  totalCount,
}: TopicFilterProps) {
  return (
    <div className="mb-8 p-4 bg-slate-800 rounded-lg border border-slate-700">
      <div className="flex flex-col sm:flex-row sm:items-center gap-4">
        <label className="font-medium text-slate-300 whitespace-nowrap">
          Filter by Topic:
        </label>
        <Select value={selectedTag} onValueChange={(v) => onTagChange(v ?? "all")}>
          <SelectTrigger className="w-full bg-slate-900 border-slate-600 text-white">
            <SelectValue />
          </SelectTrigger>
          <SelectContent className="bg-slate-900 border-slate-600">
            <SelectItem value="all">
              All Topics ({totalCount} Questions)
            </SelectItem>
            {allTags.map((tag) => (
              <SelectItem key={tag} value={tag}>
                {tag}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <p className="text-xs text-slate-400 mt-2">
        Showing {filteredCount} out of {totalCount} questions.
      </p>
    </div>
  );
}
