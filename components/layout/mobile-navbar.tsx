"use client";

import Link from "next/link";
import { Heart, Home, MessageSquare, PlusCircle, Search } from "lucide-react";

const items = [
  { href: "/", label: "Home", icon: Home },
  { href: "/browse", label: "Browse", icon: Search },
  { href: "/sell", label: "Sell", icon: PlusCircle },
  { href: "/favorites", label: "Saved", icon: Heart },
  { href: "/messages", label: "Chat", icon: MessageSquare },
];

export function MobileNavbar() {
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-stone-200 bg-white/95 px-3 py-2 backdrop-blur-xl lg:hidden">
      <div className="grid grid-cols-5 gap-1">
        {items.map(({ href, label, icon: Icon }) => (
          <Link
            key={href}
            href={href}
            className="flex flex-col items-center justify-center gap-1 rounded-2xl px-2 py-2 text-xs text-stone-600 transition hover:bg-stone-100"
          >
            <Icon className="h-4 w-4" />
            <span>{label}</span>
          </Link>
        ))}
      </div>
    </nav>
  );
}
