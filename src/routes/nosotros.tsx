import { createFileRoute, Link } from "@tanstack/react-router";
import { IMAGES } from "@/lib/catalog";
import { PageHeader } from "@/components/site/PageHeader";
import { pageMeta } from "@/components/site/headMeta";

export const Route = createFileRoute("/nosotros")({
  head: () => ({ meta: [
    ...pageMeta("Sobre nosotros", "Conoce Mr Guarda Chuva: paraguas con cortina, clásicos, compactos e infantiles para todos los estilos."),
    ...(IMAGES.heroAlt.startsWith("https://") ? [
      { property: "og:image", content: IMAGES.heroAlt },
      { name: "twitter:image", content: IMAGES.heroAlt },
    ] : []),
  ] }),
  component: AboutPage,
});

function AboutPage() {
  return (
    <>
      <PageHeader title="Sobre Mr Guarda Chuva" crumb="Sobre nosotros" />
      <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 md:grid-cols-2">
        <div className="space-y-4 text-muted-foreground">
          <p className="font-display text-2xl text-wine">La lluvia no tiene por qué estropearte el día.</p>
          <p>Mr Guarda Chuva nació para reunir, en un solo lugar, paraguas para todos los estilos y necesidades: desde los modelos con cortina transparente que protegen todo el cuerpo hasta los compactos que caben en el bolso, pasando por los clásicos, infantiles, resistentes al viento y con protección UV.</p>
          <p>Elegimos cada modelo pensando en la protección, el diseño y la comodidad, y siempre estamos disponibles por WhatsApp para ayudarte a elegir.</p>
          <Link to="/categorias" className="inline-flex h-11 items-center rounded-full bg-primary px-6 font-semibold text-primary-foreground">Descubrir la colección</Link>
        </div>
        <img src={IMAGES.heroAlt} alt="Cliente protegido por un paraguas con cortina en una calle lluviosa" className="w-full rounded-[2rem] object-cover" />
      </div>
    </>
  );
}
