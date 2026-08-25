"use client";

import { useState } from "react";
import type { Conversation, Listing } from "@/types/marketplace";
import { Button } from "@/components/ui/button";
import { formatTnd } from "@/lib/filters";

interface ChatWindowProps {
  conversation: Conversation;
  listing: Listing;
  onSend: (conversationId: string, text: string) => void;
}

export function ChatWindow({ conversation, listing, onSend }: ChatWindowProps) {
  const [message, setMessage] = useState("");

  const handleSend = () => {
    const trimmed = message.trim();
    if (!trimmed) return;
    onSend(conversation.id, trimmed);
    setMessage("");
  };

  return (
    <section className="flex min-h-[34rem] flex-col rounded-3xl border border-stone-200 bg-white shadow-sm shadow-black/5">
      <header className="flex items-center justify-between gap-4 border-b border-stone-100 p-5">
        <div>
          <p className="text-sm text-stone-500">Conversation about</p>
          <h2 className="text-lg font-semibold text-stone-950">{listing.title}</h2>
        </div>
        <p className="text-sm font-medium text-stone-900">{formatTnd(listing.price)}</p>
      </header>
      <div className="flex-1 space-y-4 overflow-auto p-5">
        {conversation.messages.map((item) => (
          <div
            key={item.id}
            className={`flex ${item.sender === "seller" ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[80%] rounded-3xl px-4 py-3 text-sm leading-6 ${
                item.sender === "seller"
                  ? "bg-stone-900 text-white"
                  : "bg-stone-100 text-stone-800"
              }`}
            >
              <p>{item.text}</p>
              <p className={`mt-2 text-xs ${item.sender === "seller" ? "text-stone-300" : "text-stone-500"}`}>
                {item.time}
              </p>
            </div>
          </div>
        ))}
      </div>
      <footer className="border-t border-stone-100 p-4">
        <label className="block space-y-2 text-sm">
          <span className="font-medium text-stone-700">Reply</span>
          <textarea
            value={message}
            onChange={(event) => setMessage(event.target.value)}
            rows={3}
            placeholder="Type a helpful reply..."
            className="w-full rounded-2xl border border-stone-200 bg-white px-3 py-2 text-sm text-stone-900 outline-none transition focus:border-stone-400"
          />
        </label>
        <div className="mt-3 flex justify-end">
          <Button onClick={handleSend}>Send message</Button>
        </div>
      </footer>
    </section>
  );
}
