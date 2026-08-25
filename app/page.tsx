import Link from "next/link";
import { ArrowRight, Clock3, MessageSquare, ShieldCheck, Sparkles, Truck, type LucideIcon } from "lucide-react";
import { categories, listings } from "@/lib/mock-data";
import { CategoryCard } from "@/components/marketplace/category-card";
import { ProductGrid } from "@/components/marketplace/product-grid";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const featuredListings = listings.filter((listing) => listing.featured).slice(0, 6);
const recentListings = [...listings]
  .sort((left, right) => new Date(right.listedAt).getTime() - new Date(left.listedAt).getTime())
  .slice(0, 6);

const howItWorks: Array<{ icon: LucideIcon; title: string; description: string }> = [
  {
    icon: Sparkles,
    title: "List",
    description: "Add photos, fill the form, and publish in minutes.",
  },
  {
    icon: MessageSquare,
    title: "Message",
    description: "Chat directly with buyers before you decide.",
  },
  {
    icon: ShieldCheck,
    title: "Trust",
    description: "Ratings, locations, and clear item details build confidence.",
  },
];

const trustSignals: Array<{ icon: LucideIcon; label: string }> = [
  { icon: Clock3, label: "Fast listing flow" },
  { icon: ShieldCheck, label: "Trust signals" },
  { icon: Truck, label: "Tunisia-wide reach" },
];

export default function HomePage() {
  return (
    <div className="space-y-16 pb-8">
      <section className="relative overflow-hidden rounded-[2rem] border border-stone-200 bg-[linear-gradient(135deg,#f6efe6_0%,#fffdf8_45%,#f3ece2_100%)] px-6 py-10 sm:px-10 sm:py-14">
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-stone-900/5 blur-3xl animate-float-slow" />
        <div className="absolute bottom-0 left-1/3 h-32 w-32 rounded-full bg-amber-700/10 blur-3xl" />
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div className="space-y-6">
            <Badge tone="info">Tunisia-first resale marketplace</Badge>
            <div className="space-y-4">
              <h1 className="max-w-3xl text-4xl font-semibold tracking-tight text-stone-950 sm:text-5xl lg:text-6xl">
                Give good clothes a second life.
              </h1>
              <p className="max-w-2xl text-base leading-8 text-stone-600 sm:text-lg">
                Buy and sell second-hand fashion with a premium, minimal experience built for Tunisia.
                Discover curated pieces, save favorites, and message sellers instantly.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <Button asChild className="px-6 py-3 text-base">
                <Link href="/browse">
                  Browse listings <ArrowRight className="h-4 w-4" />
                </Link>
              </Button>
              <Button asChild variant="outline" className="px-6 py-3 text-base">
                <Link href="/sell">Start selling</Link>
              </Button>
            </div>
            <div className="grid gap-3 pt-4 sm:grid-cols-3">
              {[
                ["30+", "curated mock listings"],
                ["TND", "local currency-first"],
                ["Fast", "message-led discovery"],
              ].map(([value, label]) => (
                <div key={label} className="rounded-3xl border border-white/70 bg-white/70 p-4 backdrop-blur">
                  <p className="text-2xl font-semibold text-stone-950">{value}</p>
                  <p className="mt-1 text-sm text-stone-600">{label}</p>
                </div>
              ))}
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {featuredListings.slice(0, 4).map((listing, index) => (
              <article
                key={listing.id}
                className={`overflow-hidden rounded-[2rem] border border-stone-200 bg-white shadow-lg shadow-black/5 ${index === 0 ? "sm:col-span-2" : ""}`}
              >
                <div className={`${index === 0 ? "aspect-[16/10]" : "aspect-[4/5]"} overflow-hidden bg-stone-100`}>
                  <img src={listing.imageUrls[0]} alt={listing.title} className="h-full w-full object-cover" />
                </div>
                <div className="p-4">
                  <p className="text-sm text-stone-500">{listing.brand}</p>
                  <h2 className="mt-1 font-semibold text-stone-900">{listing.title}</h2>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="space-y-6">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium uppercase tracking-[0.2em] text-stone-500">Categories</p>
            <h2 className="mt-2 text-2xl font-semibold text-stone-950">Shop by mood and wardrobe gap</h2>
          </div>
          <Link
            href="/browse"
            className="hidden text-sm font-medium text-stone-700 underline-offset-4 hover:underline sm:inline-flex"
          >
            Explore all
          </Link>
        </div>
        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {categories.map((category) => (
            <CategoryCard key={category.name} category={category} />
          ))}
        </div>
      </section>

      <section className="space-y-6">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-stone-500">Featured listings</p>
          <h2 className="mt-2 text-2xl font-semibold text-stone-950">Editor’s picks from the feed</h2>
        </div>
        <ProductGrid listings={featuredListings} />
      </section>

      <section className="space-y-6">
        <div>
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-stone-500">Recently listed</p>
          <h2 className="mt-2 text-2xl font-semibold text-stone-950">Fresh arrivals from across Tunisia</h2>
        </div>
        <ProductGrid listings={recentListings} />
      </section>

      <section className="grid gap-4 rounded-[2rem] border border-stone-200 bg-white p-6 lg:grid-cols-[0.9fr_1.1fr] lg:p-8">
        <div className="space-y-4">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-stone-500">How it works</p>
          <h2 className="text-2xl font-semibold text-stone-950">A clean flow from closet to checkout</h2>
          <p className="text-sm leading-7 text-stone-600">
            Simple listing creation, transparent conversations, and no unnecessary noise. The MVP stays lightweight while the mock data layer is ready for a real API later.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {howItWorks.map(({ icon: Icon, title, description }) => (
            <div key={title} className="rounded-3xl border border-stone-200 bg-stone-50 p-4">
              <Icon className="h-5 w-5 text-stone-900" />
              <h3 className="mt-3 text-base font-semibold text-stone-950">{title}</h3>
              <p className="mt-2 text-sm leading-6 text-stone-600">{description}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="grid gap-4 rounded-[2rem] border border-stone-200 bg-[linear-gradient(135deg,#1f1814_0%,#2a211c_100%)] p-6 text-stone-50 lg:grid-cols-[0.9fr_1.1fr] lg:p-8">
        <div className="space-y-4">
          <p className="text-sm font-medium uppercase tracking-[0.2em] text-stone-300">Trust section</p>
          <h2 className="text-2xl font-semibold">Made to feel premium, even before the backend exists</h2>
          <p className="text-sm leading-7 text-stone-300">
            Every interaction uses accessible controls, realistic content, and mobile-first layouts so the marketplace feels complete from day one.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          {trustSignals.map(({ icon: Icon, label }) => (
            <div key={label} className="rounded-3xl border border-white/10 bg-white/5 p-4">
              <Icon className="h-5 w-5 text-amber-100" />
              <p className="mt-3 text-sm font-medium text-white">{label}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
