import type { Listing, ListingSort, MarketplaceFilters } from "@/types/marketplace";

export const defaultFilters: MarketplaceFilters = {
  query: "",
  category: "All",
  size: "All",
  brand: "All",
  condition: "All",
  location: "All",
  priceMax: "",
  sort: "recommended",
};

export function formatTnd(price: number) {
  return new Intl.NumberFormat("fr-TN", {
    style: "currency",
    currency: "TND",
    maximumFractionDigits: 0,
  }).format(price);
}

export function sortListings(listings: Listing[], sort: ListingSort) {
  const sorted = [...listings];

  switch (sort) {
    case "newest":
      return sorted.sort(
        (left, right) => new Date(right.listedAt).getTime() - new Date(left.listedAt).getTime(),
      );
    case "priceAsc":
      return sorted.sort((left, right) => left.price - right.price);
    case "priceDesc":
      return sorted.sort((left, right) => right.price - left.price);
    case "recommended":
    default:
      return sorted.sort((left, right) => {
        if (left.featured && !right.featured) return -1;
        if (!left.featured && right.featured) return 1;
        return new Date(right.listedAt).getTime() - new Date(left.listedAt).getTime();
      });
  }
}

export function applyFilters(listings: Listing[], filters: MarketplaceFilters) {
  const query = filters.query.trim().toLowerCase();
  const maxPrice = filters.priceMax ? Number(filters.priceMax) : Number.POSITIVE_INFINITY;

  const filtered = listings.filter((listing) => {
    const matchesQuery =
      !query ||
      [listing.title, listing.brand, listing.description, listing.location, listing.city, listing.tags.join(" ")]
        .join(" ")
        .toLowerCase()
        .includes(query);

    const matchesCategory = filters.category === "All" || listing.category === filters.category;
    const matchesSize = filters.size === "All" || listing.size === filters.size;
    const matchesBrand = filters.brand === "All" || listing.brand === filters.brand;
    const matchesCondition = filters.condition === "All" || listing.condition === filters.condition;
    const matchesLocation =
      filters.location === "All" || listing.location === filters.location || listing.city === filters.location;
    const matchesPrice = listing.price <= maxPrice;

    return (
      matchesQuery &&
      matchesCategory &&
      matchesSize &&
      matchesBrand &&
      matchesCondition &&
      matchesLocation &&
      matchesPrice
    );
  });

  return sortListings(filtered, filters.sort);
}

export function uniqueValues<T extends keyof Listing>(listings: Listing[], key: T) {
  return Array.from(new Set(listings.map((listing) => listing[key]))).sort();
}
