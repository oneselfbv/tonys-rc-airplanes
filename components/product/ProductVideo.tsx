"use client";

import React, { useState } from "react";
import { Play } from "lucide-react";
import PlaneImage from "../PlaneImage";
import { track } from "@/lib/analytics";

export default function ProductVideo({ url, poster, title }: { url: string; poster: string; title: string }) {
  const [playing, setPlaying] = useState(false);
  return (
    <div id="video">
      <h2 className="mb-3 font-head text-lg font-bold text-ink">Bekijk de {title} in actie</h2>
      <div className="relative overflow-hidden rounded-card border border-line bg-black" style={{ aspectRatio: "16 / 9" }}>
        {playing ? (
          <iframe
            className="absolute inset-0 h-full w-full"
            src={`${url}?autoplay=1`}
            title={`Video: ${title}`}
            allow="accelerated-encoder; autoplay; encrypted-media; picture-in-picture"
            allowFullScreen
          />
        ) : (
          <button
            onClick={() => { setPlaying(true); track("play_product_video", { title }); }}
            className="group absolute inset-0 h-full w-full"
            aria-label={`Speel video van ${title} af`}
          >
            <PlaneImage variant={poster} />
            <span className="absolute inset-0 grid place-items-center bg-black/20">
              <span className="grid h-16 w-16 place-items-center rounded-full bg-white/90 text-navy-900 shadow-lg transition-transform group-hover:scale-105">
                <Play className="h-7 w-7" />
              </span>
            </span>
          </button>
        )}
      </div>
      <p className="mt-2 text-xs text-ink-soft">Demo: voorbeeldvideo — vervang door je eigen testvideo.</p>
    </div>
  );
}
