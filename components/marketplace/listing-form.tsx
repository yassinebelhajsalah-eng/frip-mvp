"use client";

import { useMemo, useState } from "react";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useRouter } from "next/navigation";
import { ArrowLeft, ArrowRight, CheckCircle2, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { EmptyState } from "@/components/marketplace/empty-state";
import { ImageUploader } from "@/components/marketplace/image-uploader";
import { formatTnd } from "@/lib/filters";
import type { Listing, ListingCategory, ListingCondition, ListingSize } from "@/types/marketplace";
import { categories as marketplaceCategories } from "@/lib/mock-data";
import { useMarketplace } from "@/components/marketplace/marketplace-provider";
import { useToast } from "@/components/ui/toast";

const listingSchema = z.object({
  title: z.string().min(8, "Add a more descriptive title."),
  brand: z.string().min(2, "Add a brand."),
  category: z.enum(["Dresses", "Tops", "Jeans", "Outerwear", "Shoes", "Accessories"]),
  size: z.string().min(1, "Choose a size."),
  condition: z.enum(["New with tags", "Like new", "Very good", "Good"]),
  description: z.string().min(30, "Describe the item in at least 30 characters."),
  location: z.string().min(2, "Add a location."),
  price: z.coerce.number().positive("Price must be greater than zero.").max(5000, "Price looks too high."),
});

type ListingFormValues = z.infer<typeof listingSchema>;

const steps = ["Photos", "Info", "Pricing", "Location", "Preview"] as const;

const defaultValues: ListingFormValues = {
  title: "",
  brand: "",
  category: "Dresses",
  size: "M",
  condition: "Like new",
  description: "",
  location: "",
  price: 0,
};

export function ListingForm() {
  const router = useRouter();
  const { publishListing } = useMarketplace();
  const { pushToast } = useToast();
  const [step, setStep] = useState(0);
  const [images, setImages] = useState<string[]>([]);
  const [publishedListing, setPublishedListing] = useState<Listing | null>(null);

  const form = useForm<ListingFormValues>({
    resolver: zodResolver(listingSchema),
    defaultValues,
    mode: "onTouched",
  });

  const formValues = form.watch();

  const previewListing = useMemo(
    () => ({
      title: formValues.title || "Preview title",
      brand: formValues.brand || "Brand",
      category: formValues.category,
      size: formValues.size,
      condition: formValues.condition,
      description: formValues.description || "Your description will appear here.",
      location: formValues.location || "Location",
      price: formValues.price || 0,
      imageUrls: images.length ? images : ["https://images.unsplash.com/photo-1496747611176-843222e1e57c?auto=format&fit=crop&w=1200&q=80"],
    }),
    [formValues.brand, formValues.category, formValues.condition, formValues.description, formValues.location, formValues.price, formValues.size, formValues.title, images],
  );

  const addFiles = (files: FileList | null) => {
    if (!files?.length) return;
    const nextImages = Array.from(files)
      .slice(0, 8 - images.length)
      .map((file) => URL.createObjectURL(file));
    setImages((current) => [...current, ...nextImages]);
  };

  const removeImage = (index: number) => {
    setImages((current) => current.filter((_, currentIndex) => currentIndex !== index));
  };

  const moveImage = (index: number, direction: -1 | 1) => {
    setImages((current) => {
      const nextIndex = index + direction;
      if (nextIndex < 0 || nextIndex >= current.length) return current;
      const next = [...current];
      [next[index], next[nextIndex]] = [next[nextIndex], next[index]];
      return next;
    });
  };

  const handleNext = async () => {
    if (step === 0 && images.length === 0) {
      pushToast({ title: "Add at least one image", description: "Photos are required before you can continue.", tone: "error" });
      return;
    }

    if (step === 4) {
      const valid = await form.trigger();
      if (!valid || images.length === 0) {
        pushToast({ title: "Check your listing", description: "Please fix the highlighted fields and add at least one image.", tone: "error" });
        return;
      }

      const values = form.getValues();
      const createdListing: Listing = {
        id: `l-${crypto.randomUUID().slice(0, 8)}`,
        title: values.title,
        description: values.description,
        brand: values.brand,
        category: values.category as ListingCategory,
        size: values.size as ListingSize,
        condition: values.condition as ListingCondition,
        location: values.location,
        city: values.location,
        price: values.price,
        currency: "TND",
        imageUrls: images,
        seller: {
          username: "you",
          displayName: "You",
          avatarUrl: images[0],
          rating: 5,
          listingCount: 1,
          location: values.location,
          responseTime: "Usually replies within 1 hour",
        },
        featured: false,
        listedAt: new Date().toISOString(),
        favorite: false,
        tags: [values.brand, values.category, values.condition],
        available: true,
        views: 0,
      };

      publishListing(createdListing);
      setPublishedListing(createdListing);
      pushToast({ title: "Your listing is live.", description: "It is now visible in the marketplace.", tone: "success" });
      return;
    }

    setStep((current) => Math.min(current + 1, steps.length - 1));
  };

  const handlePublishDraft = () => {
    pushToast({ title: "Draft saved", description: "You can resume editing later.", tone: "info" });
  };

  const currentErrors = form.formState.errors;

  if (publishedListing) {
    return (
      <section className="mx-auto max-w-3xl rounded-[2rem] border border-stone-200 bg-white p-8 text-center shadow-sm shadow-black/5">
        <CheckCircle2 className="mx-auto h-12 w-12 text-emerald-600" />
        <h1 className="mt-5 text-3xl font-semibold text-stone-950">Your listing is live.</h1>
        <p className="mt-3 text-sm leading-7 text-stone-600">
          Buyers can now discover your item, save it, and start a conversation.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Button asChild>
            <a href={`/listing/${publishedListing.id}`}>View listing</a>
          </Button>
          <Button variant="outline" onClick={() => router.push("/browse")}>Continue browsing</Button>
        </div>
      </section>
    );
  }

  return (
    <div className="grid gap-6 xl:grid-cols-[1.05fr_0.95fr]">
      <section className="space-y-6">
        <div className="rounded-[2rem] border border-stone-200 bg-white p-6 shadow-sm shadow-black/5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm uppercase tracking-[0.2em] text-stone-500">Sell flow</p>
              <h1 className="mt-2 text-3xl font-semibold text-stone-950">List your item in five steps</h1>
            </div>
            <Badge tone="info">Step {step + 1} of {steps.length}</Badge>
          </div>
          <div className="mt-6 grid gap-3 sm:grid-cols-5">
            {steps.map((label, index) => (
              <button
                key={label}
                type="button"
                onClick={() => setStep(index)}
                className={`rounded-2xl border px-3 py-2 text-left text-sm transition ${
                  step === index ? "border-stone-900 bg-stone-900 text-white" : "border-stone-200 bg-stone-50 text-stone-600"
                }`}
              >
                <p className="font-medium">{label}</p>
                <p className="mt-1 text-xs opacity-80">{index + 1}</p>
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-6">
          {step === 0 ? (
            <ImageUploader images={images} onAddFiles={addFiles} onRemove={removeImage} onMove={moveImage} />
          ) : null}

          {step === 1 ? (
            <div className="space-y-4 rounded-3xl border border-stone-200 bg-white p-5 shadow-sm shadow-black/5">
              <h2 className="text-lg font-semibold text-stone-950">Item information</h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <label className="space-y-2 text-sm">
                  <span className="font-medium text-stone-700">Title</span>
                  <input {...form.register("title")} className="w-full rounded-2xl border border-stone-200 px-3 py-2 outline-none focus:border-stone-400" placeholder="Vintage wool blazer" />
                  {currentErrors.title ? <p className="text-xs text-rose-600">{currentErrors.title.message}</p> : null}
                </label>
                <label className="space-y-2 text-sm">
                  <span className="font-medium text-stone-700">Brand</span>
                  <input {...form.register("brand")} className="w-full rounded-2xl border border-stone-200 px-3 py-2 outline-none focus:border-stone-400" placeholder="Mango" />
                  {currentErrors.brand ? <p className="text-xs text-rose-600">{currentErrors.brand.message}</p> : null}
                </label>
                <label className="space-y-2 text-sm">
                  <span className="font-medium text-stone-700">Category</span>
                  <select {...form.register("category")} className="w-full rounded-2xl border border-stone-200 px-3 py-2 outline-none focus:border-stone-400">
                    {marketplaceCategories.map((category) => (
                      <option key={category.name} value={category.name}>
                        {category.name}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="space-y-2 text-sm">
                  <span className="font-medium text-stone-700">Size</span>
                  <input {...form.register("size")} className="w-full rounded-2xl border border-stone-200 px-3 py-2 outline-none focus:border-stone-400" placeholder="M or 40" />
                  {currentErrors.size ? <p className="text-xs text-rose-600">{currentErrors.size.message}</p> : null}
                </label>
              </div>
              <label className="block space-y-2 text-sm">
                <span className="font-medium text-stone-700">Condition</span>
                <select {...form.register("condition")} className="w-full rounded-2xl border border-stone-200 px-3 py-2 outline-none focus:border-stone-400">
                  <option>New with tags</option>
                  <option>Like new</option>
                  <option>Very good</option>
                  <option>Good</option>
                </select>
              </label>
              <label className="block space-y-2 text-sm">
                <span className="font-medium text-stone-700">Description</span>
                <textarea {...form.register("description")} rows={5} className="w-full rounded-2xl border border-stone-200 px-3 py-2 outline-none focus:border-stone-400" placeholder="Include fit, material, flaws, and styling tips." />
                {currentErrors.description ? <p className="text-xs text-rose-600">{currentErrors.description.message}</p> : null}
              </label>
            </div>
          ) : null}

          {step === 2 ? (
            <div className="space-y-4 rounded-3xl border border-stone-200 bg-white p-5 shadow-sm shadow-black/5">
              <h2 className="text-lg font-semibold text-stone-950">Pricing</h2>
              <label className="block space-y-2 text-sm">
                <span className="font-medium text-stone-700">Price in TND</span>
                <input {...form.register("price")} type="number" min="0" className="w-full rounded-2xl border border-stone-200 px-3 py-2 outline-none focus:border-stone-400" placeholder="120" />
                {currentErrors.price ? <p className="text-xs text-rose-600">{currentErrors.price.message}</p> : null}
              </label>
              <div className="rounded-3xl bg-stone-50 p-4 text-sm text-stone-600">
                Suggested copy: keep the price transparent and avoid hidden fees. The app is TND-first and localization-ready.
              </div>
            </div>
          ) : null}

          {step === 3 ? (
            <div className="space-y-4 rounded-3xl border border-stone-200 bg-white p-5 shadow-sm shadow-black/5">
              <h2 className="text-lg font-semibold text-stone-950">Location</h2>
              <label className="block space-y-2 text-sm">
                <span className="font-medium text-stone-700">City or neighborhood</span>
                <input {...form.register("location")} className="w-full rounded-2xl border border-stone-200 px-3 py-2 outline-none focus:border-stone-400" placeholder="La Marsa, Tunis" />
                {currentErrors.location ? <p className="text-xs text-rose-600">{currentErrors.location.message}</p> : null}
              </label>
              <div className="rounded-3xl border border-stone-200 bg-stone-50 p-4 text-sm text-stone-600">
                Location helps buyers compare pickup options and keeps the feed Tunisia-specific.
              </div>
            </div>
          ) : null}

          {step === 4 ? (
            <div className="space-y-4 rounded-3xl border border-stone-200 bg-white p-5 shadow-sm shadow-black/5">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <h2 className="text-lg font-semibold text-stone-950">Preview</h2>
                  <p className="text-sm text-stone-500">Check the final card before publishing.</p>
                </div>
                <Badge tone="success">Ready to publish</Badge>
              </div>
              <article className="overflow-hidden rounded-[1.75rem] border border-stone-200 bg-white shadow-sm shadow-black/5">
                <img src={previewListing.imageUrls[0]} alt={previewListing.title} className="h-72 w-full object-cover" />
                <div className="space-y-3 p-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-xl font-semibold text-stone-950">{previewListing.title}</h3>
                      <p className="text-sm text-stone-500">{previewListing.brand} · {previewListing.size} · {previewListing.condition}</p>
                    </div>
                    <p className="text-lg font-semibold text-stone-950">{formatTnd(previewListing.price)}</p>
                  </div>
                  <p className="text-sm leading-7 text-stone-600">{previewListing.description}</p>
                  <div className="flex flex-wrap gap-2">
                    <Badge>{previewListing.category}</Badge>
                    <Badge>{previewListing.location}</Badge>
                  </div>
                </div>
              </article>
            </div>
          ) : null}
        </div>

        <div className="flex flex-col gap-3 sm:flex-row">
          <Button variant="outline" onClick={() => setStep((current) => Math.max(current - 1, 0))} disabled={step === 0}>
            <ArrowLeft className="h-4 w-4" /> Back
          </Button>
          <Button variant="secondary" onClick={handlePublishDraft}>
            Save draft
          </Button>
          <Button onClick={handleNext} className="sm:ml-auto">
            {step === 4 ? "Publish listing" : "Continue"}
            {step === 4 ? <Sparkles className="h-4 w-4" /> : <ArrowRight className="h-4 w-4" />}
          </Button>
        </div>
      </section>

      <aside className="space-y-4">
        <div className="rounded-[2rem] border border-stone-200 bg-white p-5 shadow-sm shadow-black/5">
          <h2 className="text-lg font-semibold text-stone-950">Checklist</h2>
          <ul className="mt-4 space-y-3 text-sm text-stone-600">
            <li>• Maximum 8 photos.</li>
            <li>• Keep condition and sizing honest.</li>
            <li>• Mention any visible wear.</li>
            <li>• Review the preview before publishing.</li>
          </ul>
        </div>
        <EmptyState
          title="Need inspiration?"
          description="Try listing a blazer, a dress, or a clean pair of sneakers with natural light photos."
          actionLabel="Browse examples"
          onAction={() => router.push("/browse")}
        />
      </aside>
    </div>
  );
}
