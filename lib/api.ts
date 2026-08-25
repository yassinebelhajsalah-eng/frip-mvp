import { conversations, listings, notifications } from "@/lib/mock-data";
import type { Listing, ListingDraft, MarketplaceFilters } from "@/types/marketplace";
import { applyFilters } from "@/lib/filters";

const networkDelay = 180;

function delay<T>(payload: T, ms = networkDelay) {
  return new Promise<T>((resolve) => {
    setTimeout(() => resolve(payload), ms);
  });
}

export const marketplaceApi = {
  async getListings(filters?: MarketplaceFilters) {
    const data = filters ? applyFilters(listings, filters) : listings;
    return delay(data);
  },
  async getListing(id: string) {
    return delay(listings.find((listing) => listing.id === id) ?? null);
  },
  async getFavorites() {
    return delay(listings.filter((listing) => listing.favorite));
  },
  async getConversations() {
    return delay(conversations);
  },
  async getNotifications() {
    return delay(notifications);
  },
  async getSellerProfile(username: string) {
    return delay(
      listings.filter((listing) => listing.seller.username === username).slice(0, 12),
    );
  },
  async publishListing(draft: ListingDraft) {
    const createdListing: Listing = {
      id: `l-${Math.floor(1000 + Math.random() * 9000)}`,
      title: draft.title,
      description: draft.description,
      brand: draft.brand,
      category: draft.category,
      size: draft.size,
      condition: draft.condition,
      location: draft.location,
      city: draft.location,
      price: draft.price,
      currency: "TND",
      imageUrls: draft.imageUrls,
      seller: listings[0].seller,
      featured: false,
      listedAt: new Date().toISOString(),
      favorite: false,
      tags: [draft.brand, draft.category, draft.condition].filter(Boolean),
      available: true,
      views: 0,
    };

    return delay(createdListing);
  },
};
