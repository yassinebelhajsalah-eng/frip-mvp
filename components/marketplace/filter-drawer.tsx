"use client";

import type { MarketplaceFilters } from "@/types/marketplace";
import { Modal } from "@/components/ui/modal";
import { FilterFields } from "@/components/marketplace/filter-fields";

interface FilterDrawerProps {
  open: boolean;
  onClose: () => void;
  filters: MarketplaceFilters;
  categories: string[];
  sizes: string[];
  brands: string[];
  conditions: string[];
  locations: string[];
  onChange: <Key extends keyof MarketplaceFilters>(field: Key, value: MarketplaceFilters[Key]) => void;
  onReset: () => void;
}

export function FilterDrawer({ open, onClose, ...props }: FilterDrawerProps) {
  return (
    <Modal open={open} title="Filters" onClose={onClose} className="max-w-xl">
      <FilterFields {...props} />
    </Modal>
  );
}
