import type { ReactNode } from "react";
import { Navbar } from "@/components/layout/navbar";
import { MobileNavbar } from "@/components/layout/mobile-navbar";
import { ToastProvider } from "@/components/ui/toast";

export function AppShell({ children }: { children: ReactNode }) {
  return (
    <ToastProvider>
      <Navbar />
      <main className="mx-auto flex w-full max-w-7xl flex-1 flex-col px-4 pb-24 pt-6 sm:px-6 lg:px-8 lg:pb-12">
        {children}
      </main>
      <MobileNavbar />
    </ToastProvider>
  );
}
