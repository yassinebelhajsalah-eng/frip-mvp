"use client";

import type { ReactNode } from "react";
import { ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";

interface DropdownProps {
  label: string;
  children: ReactNode;
}

export function Dropdown({ label, children }: DropdownProps) {
  return (
    <details className="group relative">
      <summary className="list-none">
        <Button variant="outline" className="w-full justify-between rounded-2xl px-3 py-2 text-left">
          <span>{label}</span>
          <ChevronDown className="h-4 w-4 transition group-open:rotate-180" />
        </Button>
      </summary>
      <div className="absolute right-0 top-full z-20 mt-2 min-w-48 rounded-2xl border border-stone-200 bg-white p-2 shadow-lg shadow-black/10">
        {children}
      </div>
    </details>
  );
}
