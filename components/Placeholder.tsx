import React from "react";
import { Wrench } from "lucide-react";
import { Button } from "./ui";

export default function Placeholder({ title, intro }: { title: string; intro: string }) {
  return (
    <div className="container py-14">
      <div className="mx-auto max-w-2xl text-center">
        <span className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-blue-100 text-navy-800">
          <Wrench className="h-6 w-6" aria-hidden />
        </span>
        <h1 className="mt-4 font-head text-3xl font-bold text-ink">{title}</h1>
        <p className="mt-2 text-ink-soft">{intro}</p>
        <p className="mt-1 text-sm text-ink-soft">Deze categorie wordt in een volgende fase gevuld. Het assortiment is opgezet om eenvoudig uit te breiden met onderdelen, zenders, accu&rsquo;s, laders en accessoires.</p>
        <div className="mt-6 flex justify-center gap-3">
          <Button href="/vliegtuigen">Bekijk de vliegtuigen</Button>
          <Button href="/keuzehulp" variant="secondary">Start de kieshulp</Button>
        </div>
      </div>
    </div>
  );
}
