export type ListingCondition = "New with tags" | "Like new" | "Very good" | "Good";

export type ListingCategory =
  | "Dresses"
  | "Tops"
  | "Jeans"
  | "Outerwear"
  | "Shoes"
  | "Accessories";

export type ListingSize =
  | "XS"
  | "S"
  | "M"
  | "L"
  | "XL"
  | "One size"
  | "36"
  | "37"
  | "38"
  | "39"
  | "40"
  | "41"
  | "42";

export type ListingSort =
  | "recommended"
  | "newest"
  | "priceAsc"
  | "priceDesc";

export interface SellerSummary {
  username: string;
  displayName: string;
  avatarUrl: string;
  rating: number;
  listingCount: number;
  location: string;
  responseTime: string;
}

export interface Listing {
  id: string;
  title: string;
  description: string;
  brand: string;
  category: ListingCategory;
  size: ListingSize;
  condition: ListingCondition;
  location: string;
  city: string;
  price: number;
  currency: "TND";
  imageUrls: string[];
  seller: SellerSummary;
  featured: boolean;
  listedAt: string;
  favorite: boolean;
  tags: string[];
  available: boolean;
  views: number;
}

export interface MarketplaceFilters {
  query: string;
  category: string;
  size: string;
  brand: string;
  condition: string;
  location: string;
  priceMax: string;
  sort: ListingSort;
}

export interface CategoryOption {
  name: string;
  description: string;
  icon: string;
}

export interface ChatMessage {
  id: string;
  sender: "buyer" | "seller";
  text: string;
  time: string;
}

export interface Conversation {
  id: string;
  listingId: string;
  buyerName: string;
  buyerAvatar: string;
  unreadCount: number;
  updatedAt: string;
  messages: ChatMessage[];
}

export interface NotificationItem {
  id: string;
  title: string;
  message: string;
  type: "message" | "favorite" | "system";
  read: boolean;
  time: string;
}

export interface ListingDraft {
  title: string;
  brand: string;
  category: ListingCategory;
  size: ListingSize;
  condition: ListingCondition;
  description: string;
  location: string;
  price: number;
  imageUrls: string[];
}
