import { createFileRoute, Link } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useState } from "react";
import { Sparkles } from "lucide-react";
import { PageHeader } from "@/components/site/PageHeader";
import { ProductCard } from "@/components/site/ProductCard";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { getProduct } from "@/lib/catalog";
import { recommendUmbrella, type Recommendation } from "@/lib/recommend.functions";

export const Route = createFileRoute("/recomendar")({
  head: () => ({
    meta: [
      { title: "¿Cuál es el paraguas ideal para ti? — Mr Guarda Chuva" },
      { name: "description", content: "Cuéntanos para qué necesitas el paraguas y recibe una recomendación de nuestro catálogo." },
      { property: "og:title", content: "Recomendación personalizada — Mr Guarda Chuva" },
      { property: "og:description", content: "Describe cómo lo vas a usar y descubre el paraguas perfecto." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: RecommendPage,
});

const EXAMPLES = [
  "Voy en moto y necesito algo que quepa en la mochila",
  "Un regalo para mi hija de 6 años",
  "Vivo en una ciudad donde hace mucho viento",
  "Quiero protegerme del sol y de la lluvia",
];

function RecommendPage() {
  const recommend = useServerFn(recommendUmbrella);
  const [need, setNeed] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string>();
  const [items, setItems] = useState<Recommendation[]>([]);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (need.trim().length < 5) return setError("Cuéntanos un poco más sobre cómo lo vas a usar.");
    setLoading(true);
    setError(undefined);
    try {
      const r = await recommend({ data: { need } });
      setItems(r.items);
      if (r.error) setError(r.error);
      else if (!r.items.length) setError("No he encontrado un producto ideal. Prueba a describirlo de otra manera.");
    } catch {
      setError("Ahora no he podido recomendarte nada. Vuelve a intentarlo.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <PageHeader title="¿Cuál es el paraguas ideal para ti?" crumb="Recomendación" />
      <div className="mx-auto max-w-3xl px-4 pb-16">
        <form onSubmit={submit} className="space-y-3 rounded-2xl border border-border bg-card p-5">
          <label htmlFor="need" className="text-sm font-medium">¿Para qué necesitas el paraguas?</label>
          <Textarea id="need" value={need} maxLength={600} rows={4} onChange={(e) => setNeed(e.target.value)}
            placeholder="Ej.: lo usaré a diario para ir al trabajo en autobús y quiero algo ligero" />
          <div className="flex flex-wrap gap-2">
            {EXAMPLES.map((ex) => (
              <Button variant="unstyled" type="button" key={ex} onClick={() => setNeed(ex)}
                className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground hover:bg-muted">{ex}</Button>
            ))}
          </div>
          <Button type="submit" disabled={loading} className="w-full sm:w-auto">
            <Sparkles className="h-4 w-4" /> {loading ? "Pensando…" : "Recomendar"}
          </Button>
          {error ? <p className="text-sm text-destructive">{error}</p> : null}
        </form>
        {items.length ? (
          <section className="mt-8 space-y-6" aria-live="polite">
            <h2 className="text-lg font-semibold">Nuestras sugerencias para ti</h2>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((it) => {
                const p = getProduct(it.slug);
                return p ? (
                  <div key={it.slug} className="space-y-2">
                    <ProductCard product={p} />
                    <p className="text-sm text-muted-foreground">{it.reason}</p>
                  </div>
                ) : null;
              })}
            </div>
            <Link to="/buscar" search={{}} className="text-sm text-primary underline">Ver todo el catálogo</Link>
          </section>
        ) : null}
      </div>
    </>
  );
}
