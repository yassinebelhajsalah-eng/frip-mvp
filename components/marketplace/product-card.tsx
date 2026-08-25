import Link from "next/link";
import type { Listing } from "@/types/marketplace";
import { Badge } from "@/components/ui/badge";
import { FavoriteButton } from "@/components/marketplace/favorite-button";
import { formatTnd } from "@/lib/filters";

interface ProductCardProps {
  listing: Listing;
  onToggleFavorite?: () => void;
}

export function ProductCard({ listing, onToggleFavorite }: ProductCardProps) {
  return (
    <article className="group overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-sm shadow-black/5 transition hover:-translate-y-0.5 hover:shadow-lg hover:shadow-black/5">
      <Link href={`/listing/${listing.id}`} className="block">
        <div className="relative aspect-[4/5] overflow-hidden bg-stone-100">
          <img
            src={listing.imageUrls[0]}
            alt={listing.title}
            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-black/0 to-black/0" />
          <div className="absolute left-4 top-4 flex gap-2">
            {listing.featured ? <Badge tone="warning">Featured</Badge> : null}
            <Badge tone={listing.available ? "success" : "neutral"}>
              {listing.available ? "Available" : "Sold"}
            </Badge>
          </div>
        </div>
      </Link>
      <div className="space-y-3 p-4">
        <div className="flex items-start justify-between gap-3">
          <div>
            <Link
              href={`/listing/${listing.id}`}
              className="text-base font-semibold text-stone-900 transition hover:text-stone-700"
            >
              {listing.title}
            </Link>
            <p className="text-sm text-stone-500">
              {listing.brand} · {listing.size} · {listing.condition}
            </p>
          </div>
          <p className="text-sm font-semibold text-stone-900">{formatTnd(listing.price)}</p>
        </div>
        <p className="line-clamp-2 text-sm text-stone-600">{listing.description}</p>
        <div className="flex items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            {listing.tags.slice(0, 2).map((tag) => (
              <Badge key={tag}>{tag}</Badge>
            ))}
          </div>
          {onToggleFavorite ? (
            <FavoriteButton active={listing.favorite} onToggle={onToggleFavorite} className="shrink-0" />
          ) : null}
        </div>
      </div>
    </article>
  );
}
