"use client";

import { useMemo } from "react";
import { useParams } from "next/navigation";
import { useRouter } from "next/navigation";
import { User } from "lucide-react";
import { useMarketplace } from "@/components/marketplace/marketplace-provider";
import { ProductGrid } from "@/components/marketplace/product-grid";
import { SellerCard } from "@/components/marketplace/seller-card";
import { EmptyState } from "@/components/marketplace/empty-state";
import { Badge } from "@/components/ui/badge";

export default function ProfilePage() {
  const { username } = useParams<{ username: string }>();
  const router = useRouter();
  const { listings, toggleFavorite } = useMarketplace();

  const sellerListings = useMemo(
    () => listings.filter((listing) => listing.seller.username === username),
    [listings, username],
  );

  const seller = sellerListings[0]?.seller;

  if (!seller) {
    return (
      <EmptyState
        title="Seller not found"
        description="This profile does not exist in the current mock data set."
        actionLabel="Browse listings"
          onAction={() => router.push("/browse")}
      />
    );
  }

  return (
    <div className="space-y-6">
      <section className="rounded-[2rem] border border-stone-200 bg-white p-6 shadow-sm shadow-black/5">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-stone-900 p-3 text-white">
            <User className="h-5 w-5" />
          </div>
          <div>
            <Badge tone="info">Seller profile</Badge>
            <h1 className="mt-3 text-3xl font-semibold text-stone-950">@{username}</h1>
            <p className="mt-2 text-sm text-stone-600">A compact seller page with listing history and trust signals.</p>
          </div>
        </div>
      </section>

      <div className="grid gap-6 xl:grid-cols-[360px_minmax(0,1fr)]">
        <SellerCard seller={seller} />
        <section className="space-y-4">
          <div>
            <p className="text-sm uppercase tracking-[0.2em] text-stone-500">Listings</p>
            <h2 className="mt-2 text-2xl font-semibold text-stone-950">Items from this seller</h2>
          </div>
          <ProductGrid listings={sellerListings} onToggleFavorite={toggleFavorite} />
        </section>
      </div>
    </div>
  );
}
