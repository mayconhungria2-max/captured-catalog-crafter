import { createFileRoute } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/PageHeader";
import { ProductListing, parseListingSearch } from "@/components/site/ProductListing";

export const Route = createFileRoute("/buscar")({
  validateSearch: parseListingSearch,
  head: () => ({
    meta: [
      { title: "Buscar paraguas — Mr Guarda Chuva" },
      { name: "description", content: "Busca paraguas por nombre, color, talla, tipo y destinatario." },
      { property: "og:title", content: "Buscar — Mr Guarda Chuva" },
      { property: "og:description", content: "Encuentra el paraguas ideal." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: SearchPage,
});

function SearchPage() {
  const search = Route.useSearch();
  return (
    <>
      <PageHeader title={search.q ? `Resultados para «${search.q}»` : "Todos los productos"} crumb="Búsqueda" />
      <div className="mx-auto max-w-7xl px-4">
        <ProductListing filters={search} />
      </div>
    </>
  );
}
