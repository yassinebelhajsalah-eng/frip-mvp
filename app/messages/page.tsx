"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { MessageSquare } from "lucide-react";
import { useMarketplace } from "@/components/marketplace/marketplace-provider";
import { ChatList } from "@/components/marketplace/chat-list";
import { ChatWindow } from "@/components/marketplace/chat-window";
import { EmptyState } from "@/components/marketplace/empty-state";
import { listings } from "@/lib/mock-data";

export default function MessagesPage() {
  const router = useRouter();
  const { conversations, sendMessage } = useMarketplace();
  const [activeConversationId, setActiveConversationId] = useState(conversations[0]?.id ?? "");

  const activeConversation = useMemo(
    () => conversations.find((conversation) => conversation.id === activeConversationId) ?? conversations[0],
    [activeConversationId, conversations],
  );

  const activeListing = useMemo(
    () => listings.find((listing) => listing.id === activeConversation?.listingId),
    [activeConversation],
  );

  return (
    <div className="space-y-6">
      <section className="rounded-[2rem] border border-stone-200 bg-white p-6 shadow-sm shadow-black/5">
        <div className="flex items-center gap-3">
          <div className="rounded-2xl bg-stone-900 p-3 text-white">
            <MessageSquare className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-3xl font-semibold text-stone-950">Messages</h1>
            <p className="mt-2 text-sm text-stone-600">Mock conversations update instantly and stay local to the browser session.</p>
          </div>
        </div>
      </section>

      {conversations.length > 0 && activeConversation && activeListing ? (
        <div className="grid gap-6 xl:grid-cols-[360px_minmax(0,1fr)]">
          <ChatList conversations={conversations} activeConversationId={activeConversation.id} onSelect={setActiveConversationId} />
          <ChatWindow conversation={activeConversation} listing={activeListing} onSend={sendMessage} />
        </div>
      ) : (
        <EmptyState
          title="No conversations yet"
          description="Start from a listing page to open a mock conversation thread."
          actionLabel="Browse listings"
          onAction={() => router.push("/browse")}
        />
      )}
    </div>
  );
}
