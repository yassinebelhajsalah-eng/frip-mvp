"use client";

import type { MarketplaceFilters } from "@/types/marketplace";
import { Button } from "@/components/ui/button";

interface FilterFieldsProps {
  filters: MarketplaceFilters;
  categories: string[];
  sizes: string[];
  brands: string[];
  conditions: string[];
  locations: string[];
  onChange: <Key extends keyof MarketplaceFilters>(field: Key, value: MarketplaceFilters[Key]) => void;
  onReset: () => void;
}

function SelectField({
  label,
  value,
  options,
  onChange,
}: {
  label: string;
  value: string;
  options: string[];
  onChange: (value: string) => void;
}) {
  return (
    <label className="space-y-2 text-sm">
      <span className="font-medium text-stone-700">{label}</span>
      <select
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="w-full rounded-2xl border border-stone-200 bg-white px-3 py-2 text-sm text-stone-900 outline-none transition focus:border-stone-400"
      >
        <option value="All">All</option>
        {options.map((option) => (
          <option key={option} value={option}>
            {option}
          </option>
        ))}
      </select>
    </label>
  );
}

export function FilterFields({
  filters,
  categories,
  sizes,
  brands,
  conditions,
  locations,
  onChange,
  onReset,
}: FilterFieldsProps) {
  return (
    <div className="space-y-4">
      <label className="space-y-2 text-sm">
        <span className="font-medium text-stone-700">Search</span>
        <input
          value={filters.query}
          onChange={(event) => onChange("query", event.target.value)}
          placeholder="Search by brand, item, or city"
          className="w-full rounded-2xl border border-stone-200 bg-white px-3 py-2 text-sm text-stone-900 outline-none transition focus:border-stone-400"
        />
      </label>
      <SelectField label="Category" value={filters.category} options={categories} onChange={(value) => onChange("category", value)} />
      <SelectField label="Size" value={filters.size} options={sizes} onChange={(value) => onChange("size", value)} />
      <SelectField label="Brand" value={filters.brand} options={brands} onChange={(value) => onChange("brand", value)} />
      <SelectField label="Condition" value={filters.condition} options={conditions} onChange={(value) => onChange("condition", value)} />
      <SelectField label="Location" value={filters.location} options={locations} onChange={(value) => onChange("location", value)} />
      <label className="space-y-2 text-sm">
        <span className="font-medium text-stone-700">Max price (TND)</span>
        <input
          type="number"
          min="0"
          value={filters.priceMax}
          onChange={(event) => onChange("priceMax", event.target.value)}
          placeholder="Any"
          className="w-full rounded-2xl border border-stone-200 bg-white px-3 py-2 text-sm text-stone-900 outline-none transition focus:border-stone-400"
        />
      </label>
      <div className="flex gap-2">
        <Button variant="outline" className="flex-1" onClick={onReset}>
          Reset filters
        </Button>
      </div>
    </div>
  );
}
