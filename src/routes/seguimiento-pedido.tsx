import { Button } from "@/components/ui/button";
import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { whatsappLink } from "@/lib/store-config";
import { PageHeader } from "@/components/site/PageHeader";
import { pageMeta } from "@/components/site/headMeta";

export const Route = createFileRoute("/seguimiento-pedido")({
  head: () => ({ meta: pageMeta("Seguir mi pedido", "Consulta el estado de entrega de tu pedido de Mr Guarda Chuva.") }),
  component: TrackPage,
});

function TrackPage() {
  const [code, setCode] = useState("");
  return (
    <>
      <PageHeader title="Seguir mi pedido" subtitle="Introduce el número de pedido o el código de seguimiento que te hemos enviado." />
      <form
        className="mx-auto flex max-w-xl flex-col gap-3 px-4 sm:flex-row"
        onSubmit={(e) => {
          e.preventDefault();
          window.open(whatsappLink(`¡Hola! Quiero consultar el estado de mi pedido: ${code.trim()}`), "_blank", "noopener,noreferrer");
        }}
      >
        <label htmlFor="track" className="sr-only">Número de pedido</label>
        <input id="track" required value={code} onChange={(e) => setCode(e.target.value)} placeholder="Número de pedido o código de seguimiento" className="h-12 flex-1 rounded-full border border-input bg-card px-5 outline-none focus:border-primary" />
        <Button variant="unstyled" type="submit" className="h-12 rounded-full bg-primary px-6 font-semibold text-primary-foreground">Consultar</Button>
      </form>
      <p className="mx-auto mt-4 max-w-xl px-4 text-sm text-muted-foreground">Por el momento, nuestro equipo atiende las consultas por WhatsApp y responde en horario comercial.</p>
    </>
  );
}
