"use client";

import { Search } from "lucide-react";
import type { InputHTMLAttributes } from "react";
import { cn } from "@/components/ui/cn";

interface SearchBarProps extends InputHTMLAttributes<HTMLInputElement> {
  compact?: boolean;
}

export function SearchBar({ compact = false, className, ...props }: SearchBarProps) {
  return (
    <label
      className={cn(
        "flex items-center gap-3 rounded-full border border-stone-200 bg-white px-4 shadow-sm shadow-black/5 focus-within:border-stone-400",
        compact ? "py-2" : "py-3",
        className,
      )}
    >
      <Search className="h-4 w-4 text-stone-400" />
      <input
        {...props}
        className="w-full bg-transparent text-sm text-stone-900 outline-none placeholder:text-stone-400"
      />
    </label>
  );
}
