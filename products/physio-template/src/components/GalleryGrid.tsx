"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { X } from "lucide-react";

export interface GalleryImage {
  src: string;
  alt: string;
  caption: string;
}

/** Photo grid with an accessible lightbox built on the native <dialog> (Esc, focus handling for free). */
export default function GalleryGrid({ images }: { images: GalleryImage[] }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [active, setActive] = useState<GalleryImage | null>(null);

  const openImage = (img: GalleryImage) => {
    setActive(img);
    dialog.current?.showModal();
  };

  return (
    <>
      <ul className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {images.map((img) => (
          <li key={img.src}>
            <button
              type="button"
              onClick={() => openImage(img)}
              className="group relative block aspect-[3/4] w-full overflow-hidden rounded-2xl bg-slate-100"
              aria-label={`Enlarge photo: ${img.caption}`}
            >
              <Image src={img.src} alt={img.alt} fill sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw" className="object-cover transition-transform duration-500 group-hover:scale-105" />
              <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/70 to-transparent p-3 text-left text-sm font-semibold text-white">
                {img.caption}
              </span>
            </button>
          </li>
        ))}
      </ul>

      <dialog
        ref={dialog}
        onClose={() => setActive(null)}
        onClick={(e) => e.target === dialog.current && dialog.current?.close()}
        className="m-auto max-h-[92vh] w-[min(92vw,720px)] overflow-hidden rounded-2xl bg-white p-0 backdrop:bg-black/80"
        aria-label={active?.caption ?? "Photo"}
      >
        {active && (
          <figure>
            <div className="relative h-[75vh] w-full bg-black">
              <Image src={active.src} alt={active.alt} fill sizes="720px" className="object-contain" />
            </div>
            <figcaption className="flex items-center justify-between gap-4 p-4">
              <span className="font-semibold text-brand-primary">{active.caption}</span>
              <button type="button" onClick={() => dialog.current?.close()} className="rounded-lg p-2 text-brand-primary hover:bg-slate-100" aria-label="Close photo" autoFocus>
                <X size={24} aria-hidden="true" />
              </button>
            </figcaption>
          </figure>
        )}
      </dialog>
    </>
  );
}
