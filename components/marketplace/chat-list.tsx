import type { Conversation } from "@/types/marketplace";
import { cn } from "@/components/ui/cn";

interface ChatListProps {
  conversations: Conversation[];
  activeConversationId: string;
  onSelect: (conversationId: string) => void;
}

export function ChatList({ conversations, activeConversationId, onSelect }: ChatListProps) {
  return (
    <aside className="space-y-3 rounded-3xl border border-stone-200 bg-white p-4 shadow-sm shadow-black/5">
      <h2 className="text-lg font-semibold text-stone-950">Conversations</h2>
      <div className="space-y-2">
        {conversations.map((conversation) => (
          <button
            key={conversation.id}
            type="button"
            onClick={() => onSelect(conversation.id)}
            className={cn(
              "flex w-full items-center gap-3 rounded-2xl border p-3 text-left transition",
              activeConversationId === conversation.id ? "border-stone-900 bg-stone-50" : "border-stone-200 bg-white",
            )}
          >
            <img src={conversation.buyerAvatar} alt={conversation.buyerName} className="h-12 w-12 rounded-2xl object-cover" />
            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-semibold text-stone-950">{conversation.buyerName}</p>
                <span className="text-xs text-stone-500">{conversation.updatedAt}</span>
              </div>
              <p className="mt-1 line-clamp-1 text-sm text-stone-600">
                {conversation.messages[conversation.messages.length - 1]?.text}
              </p>
            </div>
            {conversation.unreadCount > 0 ? (
              <span className="inline-flex h-6 min-w-6 items-center justify-center rounded-full bg-stone-900 px-2 text-xs text-white">
                {conversation.unreadCount}
              </span>
            ) : null}
          </button>
        ))}
      </div>
    </aside>
  );
}
