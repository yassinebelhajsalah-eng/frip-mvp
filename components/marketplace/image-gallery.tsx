"use client";

import { useState } from "react";
import { cn } from "@/components/ui/cn";

interface ImageGalleryProps {
  images: string[];
  alt: string;
}

export function ImageGallery({ images, alt }: ImageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0);

  if (!images.length) {
    return <div className="rounded-3xl border border-dashed border-stone-300 bg-stone-50 p-10 text-center text-sm text-stone-500">No images available.</div>;
  }

  return (
    <div className="space-y-4">
      <div className="overflow-hidden rounded-[2rem] border border-stone-200 bg-stone-100 shadow-sm shadow-black/5">
        <img src={images[activeIndex]} alt={alt} className="aspect-[4/5] w-full object-cover sm:aspect-[5/4]" />
      </div>
      {images.length > 1 ? (
        <div className="grid grid-cols-4 gap-3">
          {images.map((image, index) => (
            <button
              key={`${image}-${index}`}
              type="button"
              onClick={() => setActiveIndex(index)}
              className={cn(
                "overflow-hidden rounded-2xl border transition focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2",
                activeIndex === index ? "border-stone-900" : "border-stone-200",
              )}
              aria-label={`View image ${index + 1} of ${images.length}`}
            >
              <img src={image} alt="" aria-hidden="true" className="h-24 w-full object-cover" />
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );
}
