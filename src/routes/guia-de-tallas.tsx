import { createFileRoute, Link } from "@tanstack/react-router";
import { PRODUCTS } from "@/lib/catalog";
import { PageHeader } from "@/components/site/PageHeader";
import { MeasurementsTable } from "@/components/site/SizeGuide";
import { pageMeta } from "@/components/site/headMeta";

export const Route = createFileRoute("/guia-de-tallas")({
  head: () => ({ meta: pageMeta("Guía de tallas", "Medidas de cada paraguas y cómo elegir la talla adecuada antes de comprar.") }),
  component: SizeGuidePage,
});

const SIZES = [
  ["Infantil", "Para niños"],
  ["P", "Pequeño"],
  ["M", "Mediano"],
  ["G", "Grande"],
  ["GG", "Extragrande"],
  ["XL", "Talla especial"],
] as const;

function SizeGuidePage() {
  return (
    <>
      <PageHeader title="Guía de tallas" subtitle="Cada modelo tiene sus propias medidas. Consúltalas antes de elegir." />
      <div className="mx-auto max-w-5xl space-y-10 px-4">
        <section className="rounded-2xl bg-secondary/60 p-6">
          <h2 className="text-2xl font-semibold text-wine">Cómo medir</h2>
          <ul className="mt-3 grid gap-2 text-sm text-muted-foreground sm:grid-cols-2">
            <li><strong className="text-foreground">Diámetro:</strong>distancia de un extremo al otro con el paraguas abierto.</li>
            <li><strong className="text-foreground">Altura de la cortina:</strong>desde el borde de la cubierta hasta el bajo de la cortina.</li>
            <li><strong className="text-foreground">Altura total:</strong>desde la parte superior de la cubierta hasta el bajo, con el modelo abierto.</li>
            <li><strong className="text-foreground">Altura del usuario:</strong>compara con la altura total para que la cortina no arrastre por el suelo.</li>
          </ul>
          <div className="mt-5 flex flex-wrap gap-2">
            {SIZES.map(([s, d]) => (
              <span key={s} className="rounded-full border border-border bg-card px-3 py-1 text-xs"><strong>{s}</strong> · {d}</span>
            ))}
          </div>
        </section>
        <section className="grid gap-6 md:grid-cols-2">
          {PRODUCTS.map((p) => (
            <div key={p.slug} className="flex gap-4">
              <img src={p.images[0]} alt="" loading="lazy" className="h-28 w-22 shrink-0 rounded-xl object-cover" />
              <div className="flex-1">
                <Link to="/producto/$slug" params={{ slug: p.urlSlug }} className="font-display text-lg font-semibold hover:text-primary">{p.name}</Link>
                <div className="mt-2 [&_a]:hidden">
                  <MeasurementsTable product={p} />
                </div>
              </div>
            </div>
          ))}
        </section>
      </div>
    </>
  );
}
