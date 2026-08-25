import { Badge } from "@/components/ui/badge";
import type { SellerSummary } from "@/types/marketplace";

interface SellerCardProps {
  seller: SellerSummary;
}

export function SellerCard({ seller }: SellerCardProps) {
  return (
    <aside className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm shadow-black/5">
      <div className="flex items-center gap-4">
        <img src={seller.avatarUrl} alt={seller.displayName} className="h-16 w-16 rounded-2xl object-cover" />
        <div>
          <h2 className="text-lg font-semibold text-stone-950">{seller.displayName}</h2>
          <p className="text-sm text-stone-500">@{seller.username}</p>
        </div>
      </div>
      <div className="mt-4 flex flex-wrap gap-2">
        <Badge tone="success">{seller.rating.toFixed(1)} rating</Badge>
        <Badge>{seller.listingCount} listings</Badge>
      </div>
      <dl className="mt-4 space-y-3 text-sm">
        <div className="flex items-center justify-between gap-4 border-t border-stone-100 pt-3">
          <dt className="text-stone-500">Location</dt>
          <dd className="font-medium text-stone-900">{seller.location}</dd>
        </div>
        <div className="flex items-center justify-between gap-4 border-t border-stone-100 pt-3">
          <dt className="text-stone-500">Response time</dt>
          <dd className="font-medium text-stone-900">{seller.responseTime}</dd>
        </div>
      </dl>
    </aside>
  );
}
