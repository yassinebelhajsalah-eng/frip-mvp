"use client";

import { useRouter } from "next/navigation";
import { Heart } from "lucide-react";
import { useMarketplace } from "@/components/marketplace/marketplace-provider";
import { ProductGrid } from "@/components/marketplace/product-grid";
import { EmptyState } from "@/components/marketplace/empty-state";

export default function FavoritesPage() {
  const router = useRouter();
  const { favorites, toggleFavorite } = useMarketplace();

  return (
    <div className="space-y-6">
      <section className="rounded-[2rem] border border-stone-200 bg-white p-6 shadow-sm shadow-black/5">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-stone-900 p-3 text-white">
            <Heart className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-3xl font-semibold text-stone-950">Favorites</h1>
            <p className="mt-2 text-sm text-stone-600">Keep an eye on the pieces you want to revisit.</p>
          </div>
        </div>
      </section>
      {favorites.length ? (
        <ProductGrid listings={favorites} onToggleFavorite={toggleFavorite} />
      ) : (
        <EmptyState
          title="No favorites yet"
          description="Save listings from browse or detail pages and they will appear here."
          actionLabel="Start browsing"
          onAction={() => router.push("/browse")}
        />
      )}
    </div>
  );
}
