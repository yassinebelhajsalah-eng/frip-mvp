"use client";

import { ShieldCheck, Star, Users } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const metrics = [
  { icon: Users, label: "Listings created", value: "12" },
  { icon: Star, label: "Average rating", value: "4.9" },
  { icon: ShieldCheck, label: "Trust level", value: "High" },
];

export default function AccountPage() {
  return (
    <div className="space-y-6">
      <section className="rounded-[2rem] border border-stone-200 bg-white p-6 shadow-sm shadow-black/5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <Badge tone="info">Account</Badge>
            <h1 className="mt-3 text-3xl font-semibold text-stone-950">Your marketplace profile</h1>
            <p className="mt-2 max-w-2xl text-sm leading-7 text-stone-600">
              This page stays frontend-only but behaves like an account dashboard with summary cards and quick actions.
            </p>
          </div>
          <Button variant="outline">Edit profile</Button>
        </div>
      </section>

      <div className="grid gap-4 md:grid-cols-3">
        {metrics.map(({ icon: Icon, label, value }) => (
          <article key={label} className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm shadow-black/5">
            <Icon className="h-5 w-5 text-stone-900" />
            <p className="mt-3 text-sm text-stone-500">{label}</p>
            <p className="mt-1 text-2xl font-semibold text-stone-950">{value}</p>
          </article>
        ))}
      </div>

      <section className="grid gap-4 lg:grid-cols-2">
        <article className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm shadow-black/5">
          <h2 className="text-lg font-semibold text-stone-950">Profile completeness</h2>
          <p className="mt-2 text-sm leading-7 text-stone-600">Complete your details to strengthen trust on listings and conversations.</p>
          <div className="mt-4 h-3 rounded-full bg-stone-100">
            <div className="h-3 w-[78%] rounded-full bg-stone-900" />
          </div>
          <p className="mt-2 text-sm text-stone-500">78% complete</p>
        </article>
        <article className="rounded-3xl border border-stone-200 bg-white p-5 shadow-sm shadow-black/5">
          <h2 className="text-lg font-semibold text-stone-950">Quick actions</h2>
          <div className="mt-4 flex flex-wrap gap-3">
            <Button variant="outline" asChild>
              <a href="/sell">Create listing</a>
            </Button>
            <Button variant="outline" asChild>
              <a href="/favorites">Open favorites</a>
            </Button>
            <Button variant="outline" asChild>
              <a href="/settings">Settings</a>
            </Button>
          </div>
        </article>
      </section>
    </div>
  );
}
