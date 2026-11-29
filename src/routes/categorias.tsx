import { createFileRoute, Link } from "@tanstack/react-router";
import { Umbrella } from "lucide-react";
import { CATEGORIES, PRODUCTS } from "@/lib/catalog";
import { PageHeader } from "@/components/site/PageHeader";

export const Route = createFileRoute("/categorias")({
  head: () => ({
    meta: [
      { title: "Categorías de paraguas — Mr Guarda Chuva" },
      { name: "description", content: "Con cortina, tradicionales, transparentes, infantiles, de mujer, de hombre, automáticos, compactos, invertidos, resistentes al viento, con protección UV y premium." },
      { property: "og:title", content: "Categorías — Mr Guarda Chuva" },
      { property: "og:description", content: "Encuentra el paraguas ideal por categoría." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: CategoriesPage,
});

function CategoriesPage() {
  return (
    <>
      <PageHeader title="Categorías" subtitle="Elige por estilo, destinatario o función." />
      <ul className="mx-auto grid max-w-7xl grid-cols-2 gap-4 px-4 md:grid-cols-3 lg:grid-cols-4">
        {CATEGORIES.map((c) => {
          const n = PRODUCTS.filter((p) => p.categories.includes(c.slug)).length;
          return (
            <li key={c.slug}>
              <Link to="/categoria/$slug" params={{ slug: c.urlSlug }} className="group block overflow-hidden rounded-2xl border border-border bg-card">
                {c.image ? (
                  <img src={c.image} alt="" loading="lazy" className="aspect-[4/3] w-full object-cover transition duration-500 group-hover:scale-105" />
                ) : (
                  <span className="flex aspect-[4/3] w-full items-center justify-center bg-secondary"><Umbrella className="h-10 w-10 text-primary" /></span>
                )}
                <span className="block p-3">
                  <span className="block font-display text-lg font-semibold leading-tight">{c.name}</span>
                  <span className="text-xs text-muted-foreground">{n ? `${n} ${n === 1 ? "producto" : "productos"}` : "Próximamente"}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ul>
    </>
  );
}
