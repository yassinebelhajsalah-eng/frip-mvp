"use client";

import Link from "next/link";
import { Bell, Heart, Menu, MessageSquare, Search } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { SearchBar } from "@/components/marketplace/search-bar";

const navItems = [
  ["Browse", "/browse"],
  ["Sell", "/sell"],
  ["Favorites", "/favorites"],
  ["Messages", "/messages"],
  ["Notifications", "/notifications"],
];

export function Navbar() {
  const [openSearch, setOpenSearch] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-stone-200/80 bg-[rgba(255,252,247,0.92)] backdrop-blur-xl">
      <div className="mx-auto flex w-full max-w-7xl items-center justify-between gap-4 px-4 py-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <Link href="/" className="text-lg font-semibold uppercase tracking-[0.18em] text-stone-900">
            frip
          </Link>
          <span className="hidden rounded-full border border-stone-200 bg-white px-3 py-1 text-xs text-stone-500 md:inline-flex">
            Tunisia-first marketplace
          </span>
        </div>
        <div className="hidden flex-1 items-center justify-center px-6 lg:flex">
          <div className="w-full max-w-xl">
            <SearchBar compact placeholder="Search dresses, brands, cities..." />
          </div>
        </div>
        <nav className="hidden items-center gap-2 lg:flex">
          {navItems.map(([label, href]) => (
            <Link
              key={href}
              href={href}
              className="rounded-full px-3 py-2 text-sm text-stone-700 transition hover:bg-stone-100"
            >
              {label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Button
            variant="ghost"
            className="lg:hidden"
            onClick={() => setOpenSearch((value) => !value)}
            aria-label="Toggle search"
          >
            <Search className="h-4 w-4" />
          </Button>
          <Link href="/favorites" className="hidden rounded-full p-2 text-stone-600 transition hover:bg-stone-100 md:inline-flex">
            <Heart className="h-4 w-4" />
          </Link>
          <Link href="/messages" className="hidden rounded-full p-2 text-stone-600 transition hover:bg-stone-100 md:inline-flex">
            <MessageSquare className="h-4 w-4" />
          </Link>
          <Link href="/notifications" className="hidden rounded-full p-2 text-stone-600 transition hover:bg-stone-100 md:inline-flex">
            <Bell className="h-4 w-4" />
          </Link>
          <Button variant="outline" className="rounded-full px-4">
            <Menu className="h-4 w-4 md:hidden" />
            <span className="hidden md:inline">Menu</span>
          </Button>
        </div>
      </div>
      {openSearch ? (
        <div className="border-t border-stone-200 px-4 pb-4 pt-3 lg:hidden">
          <SearchBar compact placeholder="Search dresses, brands, cities..." />
        </div>
      ) : null}
    </header>
  );
}
