"use client";

import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { useToast } from "@/components/ui/toast";

const settingsSchema = z.object({
  language: z.enum(["English", "French", "Arabic"]),
  city: z.string().min(2, "Add a city."),
  emailUpdates: z.boolean(),
});

type SettingsValues = z.infer<typeof settingsSchema>;

export default function SettingsPage() {
  const { pushToast } = useToast();
  const form = useForm<SettingsValues>({
    resolver: zodResolver(settingsSchema),
    defaultValues: {
      language: "English",
      city: "Tunis",
      emailUpdates: true,
    },
  });

  const onSubmit = form.handleSubmit(() => {
    pushToast({ title: "Settings saved", description: "Your preferences were updated locally.", tone: "success" });
  });

  return (
    <div className="space-y-6">
      <section className="rounded-[2rem] border border-stone-200 bg-white p-6 shadow-sm shadow-black/5">
        <Badge tone="info">Settings</Badge>
        <h1 className="mt-3 text-3xl font-semibold text-stone-950">Preferences</h1>
        <p className="mt-2 max-w-2xl text-sm leading-7 text-stone-600">
          Local-only settings help shape the UX without adding auth or persistent storage.
        </p>
      </section>

      <form onSubmit={onSubmit} className="space-y-4 rounded-[2rem] border border-stone-200 bg-white p-6 shadow-sm shadow-black/5">
        <label className="block space-y-2 text-sm">
          <span className="font-medium text-stone-700">Language</span>
          <select {...form.register("language")} className="w-full rounded-2xl border border-stone-200 px-3 py-2 outline-none focus:border-stone-400">
            <option>English</option>
            <option>French</option>
            <option>Arabic</option>
          </select>
        </label>
        <label className="block space-y-2 text-sm">
          <span className="font-medium text-stone-700">Preferred city</span>
          <input {...form.register("city")} className="w-full rounded-2xl border border-stone-200 px-3 py-2 outline-none focus:border-stone-400" />
          {form.formState.errors.city ? <p className="text-xs text-rose-600">{form.formState.errors.city.message}</p> : null}
        </label>
        <label className="flex items-center justify-between gap-3 rounded-3xl border border-stone-200 bg-stone-50 p-4 text-sm">
          <span>
            <span className="block font-medium text-stone-700">Email updates</span>
            <span className="block text-stone-500">Receive product and safety updates.</span>
          </span>
          <input type="checkbox" {...form.register("emailUpdates")} className="h-5 w-5 rounded border-stone-300" />
        </label>
        <div className="flex gap-3">
          <Button type="submit">Save settings</Button>
          <Button type="button" variant="outline" onClick={() => form.reset()}>
            Reset
          </Button>
        </div>
      </form>
    </div>
  );
}
