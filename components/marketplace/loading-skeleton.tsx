export function LoadingSkeleton({ rows = 6 }: { rows?: number }) {
  return (
    <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
      {Array.from({ length: rows }).map((_, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-3xl border border-stone-200 bg-white p-4 shadow-sm shadow-black/5"
        >
          <div className="aspect-[4/5] animate-pulse rounded-2xl bg-stone-100" />
          <div className="mt-4 space-y-3">
            <div className="h-4 w-2/3 animate-pulse rounded-full bg-stone-100" />
            <div className="h-4 w-1/2 animate-pulse rounded-full bg-stone-100" />
            <div className="h-3 w-full animate-pulse rounded-full bg-stone-100" />
          </div>
        </div>
      ))}
    </div>
  );
}
