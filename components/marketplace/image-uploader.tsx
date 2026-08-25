"use client";

import { Plus, ArrowLeft, ArrowRight, Trash2 } from "lucide-react";
import { Button } from "@/components/ui/button";

interface ImageUploaderProps {
  images: string[];
  onAddFiles: (files: FileList | null) => void;
  onRemove: (index: number) => void;
  onMove: (index: number, direction: -1 | 1) => void;
}

export function ImageUploader({ images, onAddFiles, onRemove, onMove }: ImageUploaderProps) {
  return (
    <div className="space-y-4 rounded-3xl border border-stone-200 bg-white p-5 shadow-sm shadow-black/5">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h3 className="text-base font-semibold text-stone-950">Photos</h3>
          <p className="text-sm text-stone-500">Add up to 8 images. Drag-and-drop is optional in this MVP.</p>
        </div>
        <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-stone-200 px-4 py-2 text-sm font-medium text-stone-700 transition hover:bg-stone-50">
          <Plus className="h-4 w-4" />
          Add images
          <input type="file" accept="image/*" multiple className="hidden" onChange={(event) => onAddFiles(event.target.files)} />
        </label>
      </div>
      {images.length ? (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {images.map((image, index) => (
            <figure key={`${image}-${index}`} className="overflow-hidden rounded-3xl border border-stone-200">
              <img src={image} alt={`Upload preview ${index + 1}`} className="h-56 w-full object-cover" />
              <figcaption className="flex items-center justify-between gap-2 bg-white p-3 text-sm">
                <span className="font-medium text-stone-700">Image {index + 1}</span>
                <div className="flex gap-1">
                  <Button variant="outline" className="px-2 py-1" onClick={() => onMove(index, -1)} disabled={index === 0} aria-label="Move image left">
                    <ArrowLeft className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" className="px-2 py-1" onClick={() => onMove(index, 1)} disabled={index === images.length - 1} aria-label="Move image right">
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                  <Button variant="destructive" className="px-2 py-1" onClick={() => onRemove(index)} aria-label="Remove image">
                    <Trash2 className="h-4 w-4" />
                  </Button>
                </div>
              </figcaption>
            </figure>
          ))}
        </div>
      ) : (
        <div className="rounded-3xl border border-dashed border-stone-300 bg-stone-50 p-8 text-center text-sm text-stone-500">
          Your listing needs at least one image to publish.
        </div>
      )}
    </div>
  );
}
