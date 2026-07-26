"use client";

import React, { useState } from "react";
import { Play } from "lucide-react";
import PlaneImage from "../PlaneImage";

type Props = {
  images: { src: string; alt: string }[];
  hasVideo?: boolean;
};

export default function ProductGallery({ images, hasVideo }: Props) {
  const [active, setActive] = useState(0);

  return (
    <div className="flex flex-col-reverse gap-3 sm:flex-row">
      <div className="flex gap-3 sm:flex-col">
        {images.map((img, i) => (
          <button
            key={i}
            onClick={() => setActive(i)}
            aria-label={`Toon afbeelding ${i + 1}`}
            aria-current={active === i}
            className={`w-16 overflow-hidden rounded-lg border ${active === i ? "border-navy-700" : "border-line"}`}
          >
            <PlaneImage variant={img.src} />
          </button>
        ))}
        {hasVideo && (
          <a href="#video" aria-label="Bekijk video" className="grid w-16 place-items-center rounded-lg border border-line bg-navy-900 text-white" style={{ aspectRatio: "4/3" }}>
            <Play className="h-5 w-5" />
          </a>
        )}
      </div>
      <div className="flex-1 overflow-hidden rounded-card border border-line">
        <PlaneImage variant={images[active].src} />
      </div>
    </div>
  );
}
