"use client";

import { notFound, useParams } from "next/navigation";
import { useMemo, useState } from "react";
import { MessageSquare, ShoppingBag } from "lucide-react";
import { useMarketplace } from "@/components/marketplace/marketplace-provider";
import { ImageGallery } from "@/components/marketplace/image-gallery";
import { SellerCard } from "@/components/marketplace/seller-card";
import { ProductGrid } from "@/components/marketplace/product-grid";
import { FavoriteButton } from "@/components/marketplace/favorite-button";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/marketplace/empty-state";
import { Modal } from "@/components/ui/modal";
import { formatTnd } from "@/lib/filters";
import { useToast } from "@/components/ui/toast";
import { useRouter } from "next/navigation";

export default function ListingDetailPage() {
  const { id } = useParams<{ id: string }>();
  const router = useRouter();
  const { listings, toggleFavorite } = useMarketplace();
  const { pushToast } = useToast();
  const [messageOpen, setMessageOpen] = useState(false);
  const listing = useMemo(() => listings.find((item) => item.id === id), [id, listings]);

  if (!listing) {
    return notFound();
  }

  const similarItems = listings.filter(
    (item) => item.id !== listing.id && (item.category === listing.category || item.brand === listing.brand),
  ).slice(0, 4);

  return (
    <div className="space-y-8">
      <section className="grid gap-8 xl:grid-cols-[1.05fr_0.95fr]">
        <ImageGallery images={listing.imageUrls} alt={listing.title} />
        <div className="space-y-6">
          <div className="space-y-3 rounded-[2rem] border border-stone-200 bg-white p-6 shadow-sm shadow-black/5">
            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <Badge tone={listing.featured ? "warning" : "neutral"}>{listing.featured ? "Featured" : "Listing"}</Badge>
                <h1 className="mt-3 text-3xl font-semibold text-stone-950">{listing.title}</h1>
                <p className="mt-2 text-sm text-stone-500">
                  {listing.brand} · {listing.size} · {listing.condition} · {listing.location}
                </p>
              </div>
              <p className="text-3xl font-semibold text-stone-950">{formatTnd(listing.price)}</p>
            </div>
            <div className="flex flex-wrap gap-2">
              {listing.tags.map((tag) => (
                <Badge key={tag}>{tag}</Badge>
              ))}
            </div>
            <p className="text-sm leading-7 text-stone-600">{listing.description}</p>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button onClick={() => setMessageOpen(true)}>
                <MessageSquare className="h-4 w-4" /> Message seller
              </Button>
              <Button variant="outline" onClick={() => pushToast({ title: "Buy now is a placeholder", description: "Payments are intentionally not implemented in this MVP.", tone: "info" })}>
                <ShoppingBag className="h-4 w-4" /> Buy now
              </Button>
              <FavoriteButton active={listing.favorite} onToggle={() => toggleFavorite(listing.id)} />
            </div>
          </div>

          <SellerCard seller={listing.seller} />
        </div>
      </section>

      <section className="space-y-4">
        <div>
          <p className="text-sm uppercase tracking-[0.2em] text-stone-500">Similar items</p>
          <h2 className="mt-2 text-2xl font-semibold text-stone-950">More pieces you might like</h2>
        </div>
        {similarItems.length ? (
          <ProductGrid listings={similarItems} onToggleFavorite={toggleFavorite} />
        ) : (
          <EmptyState
            title="No similar items yet"
            description="Try browsing the rest of the feed to discover more items from the same style lane."
            actionLabel="Browse all"
            onAction={() => router.push("/browse")}
          />
        )}
      </section>

      <Modal open={messageOpen} title="Message seller" onClose={() => setMessageOpen(false)}>
        <p className="text-sm leading-7 text-stone-600">
          Messaging is mocked locally for the MVP. Open the messages page to continue the conversation flow.
        </p>
        <div className="mt-6 flex justify-end gap-3">
          <Button variant="outline" onClick={() => setMessageOpen(false)}>
            Close
          </Button>
          <Button asChild>
            <a href="/messages">Go to messages</a>
          </Button>
        </div>
      </Modal>
    </div>
  );
}
