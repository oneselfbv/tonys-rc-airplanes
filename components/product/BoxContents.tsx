import React from "react";
import { Box } from "lucide-react";

export default function BoxContents({ items }: { items: { name: string }[] }) {
  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-5">
      {items.map((it, i) => (
        <div key={i} className="flex flex-col items-center gap-2 rounded-card border border-line bg-surface p-3 text-center">
          <span className="grid h-10 w-10 place-items-center rounded-full bg-blue-100 text-navy-800">
            <Box className="h-5 w-5" aria-hidden />
          </span>
          <span className="text-xs text-ink">{it.name}</span>
        </div>
      ))}
    </div>
  );
}
