import { ChevronRight } from "lucide-react";
import type { CategoryOption } from "@/types/marketplace";
import { cn } from "@/components/ui/cn";

interface CategoryCardProps {
  category: CategoryOption;
  active?: boolean;
  onClick?: () => void;
}

export function CategoryCard({ category, active, onClick }: CategoryCardProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "group flex w-full items-start justify-between rounded-3xl border p-4 text-left transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/5",
        active ? "border-stone-900 bg-stone-900 text-white" : "border-stone-200 bg-white text-stone-900",
      )}
    >
      <div>
        <p className="text-sm font-semibold">{category.name}</p>
        <p className={cn("mt-1 text-sm", active ? "text-stone-200" : "text-stone-500")}>
          {category.description}
        </p>
      </div>
      <ChevronRight
        className={cn("h-4 w-4 transition group-hover:translate-x-0.5", active ? "text-stone-200" : "text-stone-400")}
      />
    </button>
  );
}
