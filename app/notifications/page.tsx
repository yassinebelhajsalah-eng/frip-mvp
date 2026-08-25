"use client";

import { useRouter } from "next/navigation";
import { Bell } from "lucide-react";
import { useMarketplace } from "@/components/marketplace/marketplace-provider";
import { NotificationItem } from "@/components/marketplace/notification-item";
import { EmptyState } from "@/components/marketplace/empty-state";
import { Button } from "@/components/ui/button";

export default function NotificationsPage() {
  const router = useRouter();
  const { notifications, markNotificationRead, markAllNotificationsRead } = useMarketplace();

  return (
    <div className="space-y-6">
      <section className="rounded-[2rem] border border-stone-200 bg-white p-6 shadow-sm shadow-black/5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-3">
            <div className="rounded-2xl bg-stone-900 p-3 text-white">
              <Bell className="h-5 w-5" />
            </div>
            <div>
              <h1 className="text-3xl font-semibold text-stone-950">Notifications</h1>
              <p className="mt-2 text-sm text-stone-600">Unread and read states update locally so you can test the flow end to end.</p>
            </div>
          </div>
          <Button variant="outline" onClick={markAllNotificationsRead}>
            Mark all read
          </Button>
        </div>
      </section>

      {notifications.length ? (
        <div className="space-y-3">
          {notifications.map((notification) => (
            <NotificationItem key={notification.id} notification={notification} onRead={markNotificationRead} />
          ))}
        </div>
      ) : (
        <EmptyState
          title="All caught up"
          description="New buyer and system updates will appear here when mock activity happens."
          actionLabel="Open messages"
          onAction={() => router.push("/messages")}
        />
      )}
    </div>
  );
}
