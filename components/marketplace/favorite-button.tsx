"use client";

import { Heart } from "lucide-react";
import { cn } from "@/components/ui/cn";
import { useToast } from "@/components/ui/toast";

interface FavoriteButtonProps {
  active: boolean;
  onToggle: () => void;
  className?: string;
  label?: string;
}

export function FavoriteButton({ active, onToggle, className, label = "Save listing" }: FavoriteButtonProps) {
  const { pushToast } = useToast();

  const handleClick = () => {
    onToggle();
    pushToast({
      title: active ? "Removed from favorites" : "Saved to favorites",
      description: active ? "This listing was removed from your saved items." : "You can revisit it anytime.",
      tone: "success",
    });
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={cn(
        "inline-flex items-center justify-center rounded-full border px-3 py-2 text-sm font-medium transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
        active
          ? "border-rose-200 bg-rose-50 text-rose-700 hover:bg-rose-100"
          : "border-stone-200 bg-white text-stone-700 hover:bg-stone-50",
        className,
      )}
      aria-pressed={active}
      aria-label={label}
    >
      <Heart className={cn("mr-2 h-4 w-4", active && "fill-current")} />
      {active ? "Saved" : "Save"}
    </button>
  );
}
