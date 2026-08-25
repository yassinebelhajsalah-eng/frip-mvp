"use client";

import { createContext, useContext, useMemo, useState } from "react";
import {
  conversations as initialConversations,
  listings as initialListings,
  notifications as initialNotifications,
} from "@/lib/mock-data";
import type { Conversation, Listing, NotificationItem } from "@/types/marketplace";

interface MarketplaceContextValue {
  listings: Listing[];
  favorites: Listing[];
  conversations: Conversation[];
  notifications: NotificationItem[];
  toggleFavorite: (listingId: string) => void;
  markNotificationRead: (notificationId: string) => void;
  markAllNotificationsRead: () => void;
  sendMessage: (conversationId: string, text: string) => void;
  publishListing: (listing: Listing) => void;
}

const MarketplaceContext = createContext<MarketplaceContextValue | null>(null);

export function MarketplaceProvider({ children }: { children: React.ReactNode }) {
  const [listings, setListings] = useState(initialListings);
  const [conversations, setConversations] = useState(initialConversations);
  const [notifications, setNotifications] = useState(initialNotifications);

  const toggleFavorite = (listingId: string) => {
    setListings((current) =>
      current.map((listing) =>
        listing.id === listingId ? { ...listing, favorite: !listing.favorite } : listing,
      ),
    );
  };

  const markNotificationRead = (notificationId: string) => {
    setNotifications((current) =>
      current.map((notification) =>
        notification.id === notificationId ? { ...notification, read: true } : notification,
      ),
    );
  };

  const markAllNotificationsRead = () => {
    setNotifications((current) => current.map((notification) => ({ ...notification, read: true })));
  };

  const sendMessage = (conversationId: string, text: string) => {
    const message = { id: crypto.randomUUID(), sender: "seller" as const, text, time: "Now" };
    setConversations((current) =>
      current.map((conversation) =>
        conversation.id === conversationId
          ? { ...conversation, unreadCount: 0, messages: [...conversation.messages, message], updatedAt: "Now" }
          : conversation,
      ),
    );
    setNotifications((current) => [
      {
        id: crypto.randomUUID(),
        title: "Message sent",
        message: "Your reply was delivered to the buyer.",
        type: "message",
        read: false,
        time: "Now",
      },
      ...current,
    ]);
  };

  const publishListing = (listing: Listing) => {
    setListings((current) => [listing, ...current]);
  };

  const value = useMemo(
    () => ({
      listings,
      favorites: listings.filter((listing) => listing.favorite),
      conversations,
      notifications,
      toggleFavorite,
      markNotificationRead,
      markAllNotificationsRead,
      sendMessage,
      publishListing,
    }),
    [conversations, listings, notifications],
  );

  return <MarketplaceContext.Provider value={value}>{children}</MarketplaceContext.Provider>;
}

export function useMarketplace() {
  const context = useContext(MarketplaceContext);
  if (!context) {
    throw new Error("useMarketplace must be used within MarketplaceProvider");
  }
  return context;
}
