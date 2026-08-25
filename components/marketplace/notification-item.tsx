import { Bell, Heart, MessageSquare } from "lucide-react";
import type { NotificationItem as NotificationItemType } from "@/types/marketplace";
import { cn } from "@/components/ui/cn";
import { Button } from "@/components/ui/button";

interface NotificationItemProps {
  notification: NotificationItemType;
  onRead?: (id: string) => void;
}

const iconByType = {
  message: MessageSquare,
  favorite: Heart,
  system: Bell,
};

export function NotificationItem({ notification, onRead }: NotificationItemProps) {
  const Icon = iconByType[notification.type];

  return (
    <article
      className={cn(
        "flex items-start gap-4 rounded-3xl border p-4 transition",
        notification.read ? "border-stone-200 bg-white" : "border-stone-300 bg-stone-50",
      )}
    >
      <div className="rounded-2xl bg-stone-900/5 p-3">
        <Icon className="h-5 w-5 text-stone-700" />
      </div>
      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-sm font-semibold text-stone-950">{notification.title}</h3>
          <span className="text-xs text-stone-500">{notification.time}</span>
        </div>
        <p className="mt-1 text-sm text-stone-600">{notification.message}</p>
      </div>
      {!notification.read && onRead ? (
        <Button variant="outline" className="shrink-0" onClick={() => onRead(notification.id)}>
          Mark read
        </Button>
      ) : null}
    </article>
  );
}
