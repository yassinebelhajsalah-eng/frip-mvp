"use client";

import { useEffect, useMemo, useState } from "react";
import { Filter, SlidersHorizontal } from "lucide-react";
import { categories, listings as initialListings } from "@/lib/mock-data";
import { applyFilters, defaultFilters, uniqueValues } from "@/lib/filters";
import { ProductGrid } from "@/components/marketplace/product-grid";
import { SearchBar } from "@/components/marketplace/search-bar";
import { FilterSidebar } from "@/components/marketplace/filter-sidebar";
import { FilterDrawer } from "@/components/marketplace/filter-drawer";
import { EmptyState } from "@/components/marketplace/empty-state";
import { LoadingSkeleton } from "@/components/marketplace/loading-skeleton";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dropdown } from "@/components/ui/dropdown";
import { useMarketplace } from "@/components/marketplace/marketplace-provider";

const sortOptions = [
  { label: "Recommended", value: "recommended" },
  { label: "Newest", value: "newest" },
  { label: "Price: low to high", value: "priceAsc" },
  { label: "Price: high to low", value: "priceDesc" },
] as const;

export default function BrowsePage() {
  const { listings, toggleFavorite } = useMarketplace();
  const [filters, setFilters] = useState(defaultFilters);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const timeout = window.setTimeout(() => setLoading(false), 180);
    return () => window.clearTimeout(timeout);
  }, []);

  const options = useMemo(() => {
    const source = listings.length ? listings : initialListings;
    return {
      categories: ["All", ...categories.map((category) => category.name)],
      sizes: ["All", ...uniqueValues(source, "size")],
      brands: ["All", ...uniqueValues(source, "brand")],
      conditions: ["All", ...uniqueValues(source, "condition")],
      locations: ["All", ...uniqueValues(source, "location")],
    };
  }, [listings]);

  const filteredListings = useMemo(() => applyFilters(listings, filters), [filters, listings]);

  const updateFilter = <Key extends keyof typeof filters>(field: Key, value: typeof filters[Key]) => {
    setFilters((current) => ({ ...current, [field]: value }));
  };

  const resetFilters = () => setFilters(defaultFilters);

  return (
    <div className="space-y-6">
      <section className="rounded-[2rem] border border-stone-200 bg-white p-6 shadow-sm shadow-black/5">
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="space-y-3">
            <Badge tone="info">Browse</Badge>
            <div>
              <h1 className="text-3xl font-semibold text-stone-950">Discover second-hand fashion</h1>
              <p className="mt-2 max-w-2xl text-sm leading-7 text-stone-600">
                Search and filter by category, size, brand, condition, location, and price. The feed is fully local and ready for a FastAPI backend later.
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <Button variant="outline" className="lg:hidden" onClick={() => setMobileFiltersOpen(true)}>
              <Filter className="h-4 w-4" /> Filters
            </Button>
            <Dropdown label={`Sort: ${sortOptions.find((option) => option.value === filters.sort)?.label ?? "Recommended"}`}>
              <div className="space-y-1">
                {sortOptions.map((option) => (
                  <button
                    key={option.value}
                    type="button"
                    onClick={() => updateFilter("sort", option.value)}
                    className={`w-full rounded-xl px-3 py-2 text-left text-sm transition ${
                      filters.sort === option.value ? "bg-stone-900 text-white" : "text-stone-700 hover:bg-stone-100"
                    }`}
                  >
                    {option.label}
                  </button>
                ))}
              </div>
            </Dropdown>
          </div>
        </div>
        <div className="mt-5 max-w-2xl">
          <SearchBar
            compact={false}
            value={filters.query}
            onChange={(event) => updateFilter("query", event.target.value)}
            placeholder="Search by item, brand, or city"
          />
        </div>
      </section>

      <div className="grid gap-6 lg:grid-cols-[320px_minmax(0,1fr)]">
        <div className="hidden lg:block">
          <FilterSidebar {...options} filters={filters} onChange={updateFilter} onReset={resetFilters} />
        </div>

        <section className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <p className="text-sm text-stone-500">
              {filteredListings.length} item{filteredListings.length === 1 ? "" : "s"} found
            </p>
            <button type="button" onClick={resetFilters} className="text-sm font-medium text-stone-700 underline-offset-4 hover:underline">
              Clear all
            </button>
          </div>

          {loading ? (
            <LoadingSkeleton rows={6} />
          ) : filteredListings.length ? (
            <ProductGrid listings={filteredListings} onToggleFavorite={toggleFavorite} />
          ) : (
            <EmptyState
              title="No items found. Try changing your filters."
              description="Broaden your search or clear one of the filters to see more items in the feed."
              actionLabel="Reset filters"
              onAction={resetFilters}
            />
          )}
        </section>
      </div>

      <FilterDrawer
        open={mobileFiltersOpen}
        onClose={() => setMobileFiltersOpen(false)}
        filters={filters}
        {...options}
        onChange={updateFilter}
        onReset={resetFilters}
      />
    </div>
  );
}
