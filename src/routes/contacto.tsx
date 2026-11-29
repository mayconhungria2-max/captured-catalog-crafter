import { createFileRoute } from "@tanstack/react-router";
import { Instagram, MessageCircle } from "lucide-react";
import { STORE, whatsappLink } from "@/lib/store-config";
import { PageHeader } from "@/components/site/PageHeader";
import { pageMeta } from "@/components/site/headMeta";

export const Route = createFileRoute("/contacto")({
  head: () => ({ meta: pageMeta("Contacto", `Contacta con Mr Guarda Chuva por WhatsApp ${STORE.whatsappDisplay}.`) }),
  component: ContactPage,
});

function ContactPage() {
  return (
    <>
      <PageHeader title="Contacto" subtitle="Resuelve tus dudas sobre modelos, tallas, pedidos y cambios." />
      <div className="mx-auto grid max-w-4xl gap-4 px-4 sm:grid-cols-2">
        <a href={whatsappLink("¡Hola! He llegado desde la web de Mr Guarda Chuva.")} target="_blank" rel="noopener noreferrer" className="rounded-2xl border border-border bg-card p-6 transition hover:border-primary">
          <MessageCircle className="h-7 w-7 text-whatsapp" />
          <p className="mt-3 font-display text-2xl font-semibold">WhatsApp</p>
          <p className="text-muted-foreground">{STORE.whatsappDisplay}</p>
        </a>
        <a href={STORE.social.instagram} target="_blank" rel="noopener noreferrer" className="rounded-2xl border border-border bg-card p-6 transition hover:border-primary">
          <Instagram className="h-7 w-7 text-primary" />
          <p className="mt-3 font-display text-2xl font-semibold">Instagram</p>
          <p className="text-muted-foreground">{STORE.instagramHandle} · {STORE.instagramFollowers} seguidores</p>
        </a>
      </div>
    </>
  );
}
