"use client";

import type { MarketplaceFilters } from "@/types/marketplace";
import { FilterFields } from "@/components/marketplace/filter-fields";

interface FilterSidebarProps {
  filters: MarketplaceFilters;
  categories: string[];
  sizes: string[];
  brands: string[];
  conditions: string[];
  locations: string[];
  onChange: <Key extends keyof MarketplaceFilters>(field: Key, value: MarketplaceFilters[Key]) => void;
  onReset: () => void;
}

export function FilterSidebar(props: FilterSidebarProps) {
  return (
    <aside className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm shadow-black/5">
      <h2 className="text-base font-semibold text-stone-950">Filters</h2>
      <p className="mt-1 text-sm text-stone-500">Narrow the feed by what matters most.</p>
      <div className="mt-5">
        <FilterFields {...props} />
      </div>
    </aside>
  );
}
