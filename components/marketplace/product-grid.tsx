import type { Listing } from "@/types/marketplace";
import { ProductCard } from "@/components/marketplace/product-card";

interface ProductGridProps {
  listings: Listing[];
  onToggleFavorite?: (id: string) => void;
}

export function ProductGrid({ listings, onToggleFavorite }: ProductGridProps) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {listings.map((listing) => (
        <ProductCard
          key={listing.id}
          listing={listing}
          onToggleFavorite={onToggleFavorite ? () => onToggleFavorite(listing.id) : undefined}
        />
      ))}
    </div>
  );
}
