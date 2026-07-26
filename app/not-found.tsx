import React from "react";
import { Button } from "@/components/ui";

export default function NotFound() {
  return (
    <div className="container py-20 text-center">
      <p className="font-head text-6xl font-bold text-navy-700">404</p>
      <h1 className="mt-2 font-head text-2xl font-bold text-ink">Deze pagina is de lucht in gevlogen</h1>
      <p className="mt-2 text-ink-soft">De pagina die je zoekt bestaat niet (meer). Kies hieronder je koers.</p>
      <div className="mt-6 flex justify-center gap-3">
        <Button href="/">Naar de home</Button>
        <Button href="/vliegtuigen" variant="secondary">Bekijk de vliegtuigen</Button>
      </div>
    </div>
  );
}
