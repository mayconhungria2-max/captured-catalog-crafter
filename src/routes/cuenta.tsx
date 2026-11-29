import { createFileRoute, Link } from "@tanstack/react-router";
import { Heart, Package, ShoppingBag } from "lucide-react";
import { whatsappLink } from "@/lib/store-config";
import { PageHeader } from "@/components/site/PageHeader";
import { pageMeta } from "@/components/site/headMeta";

export const Route = createFileRoute("/cuenta")({
  head: () => ({ meta: pageMeta("Mi cuenta", "Consulta tus pedidos, favoritos y cesta.", { noindex: true }) }),
  component: AccountPage,
});

function AccountPage() {
  const cards = [
    { to: "/seguimiento-pedido" as const, icon: Package, title: "Mis pedidos", text: "Sigue la entrega de tu pedido." },
    { to: "/favoritos" as const, icon: Heart, title: "Favoritos", text: "Los modelos que has guardado." },
    { to: "/carrito" as const, icon: ShoppingBag, title: "Cesta", text: "Artículos listos para comprar." },
  ];
  return (
    <>
      <PageHeader title="Mi cuenta" subtitle="Próximamente podrás crear una cuenta e iniciar sesión. Mientras tanto, tus favoritos y tu cesta se guardan en este dispositivo." />
      <div className="mx-auto grid max-w-4xl gap-4 px-4 sm:grid-cols-3">
        {cards.map((c) => (
          <Link key={c.to} to={c.to} className="rounded-2xl border border-border bg-card p-5 transition hover:border-primary">
            <c.icon className="h-6 w-6 text-primary" />
            <p className="mt-3 font-display text-xl font-semibold">{c.title}</p>
            <p className="text-sm text-muted-foreground">{c.text}</p>
          </Link>
        ))}
      </div>
      <p className="mx-auto mt-8 max-w-4xl px-4 text-sm text-muted-foreground">¿Necesitas modificar un pedido? <a href={whatsappLink("¡Hola! Necesito ayuda con mi pedido.")} target="_blank" rel="noopener noreferrer" className="font-medium text-primary hover:underline">Habla con nosotros por WhatsApp</a>.
      </p>
    </>
  );
}
