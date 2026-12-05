import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { SHIPPING_SUMMARY, SHIPPING_TERMS, TAX_SUMMARY } from "@/lib/store-config";
import { PageHeader } from "@/components/site/PageHeader";
import { pageMeta } from "@/components/site/headMeta";

const POLICIES: Record<string, { title: string; paragraphs: string[] }> = {
  "cambios-y-devoluciones": {
    title: "Cambios y devoluciones",
    paragraphs: [
      "Las condiciones de cambios, devoluciones y garantías para Europa están pendientes de confirmación.",
      "Contacta con Mr Guarda Chuva para consultar tu pedido o solicitar información.",
    ],
  },
  envio: {
    title: "Política de envío",
    paragraphs: [SHIPPING_SUMMARY, SHIPPING_TERMS, TAX_SUMMARY],
  },
  privacidad: {
    title: "Política de privacidad",
    paragraphs: [
      "Stripe recoge los datos de contacto, pago y entrega necesarios para tramitar el pedido mediante su página segura.",
      "La información sobre el responsable del tratamiento, las bases legales, los destinatarios y los plazos de conservación para la operación europea está pendiente de confirmación.",
      "Puedes contactar con Mr Guarda Chuva para consultas de privacidad.",
    ],
  },
  condiciones: {
    title: "Condiciones de uso",
    paragraphs: [
      "Las compras y los cobros se tramitan en euros mediante Stripe. El envío es gratuito y el plazo estimado es de 7 a 15 días.",
      "Las condiciones de venta de la operación europea y los datos legales del vendedor están pendientes de confirmación.",
    ],
  },
};

export const Route = createFileRoute("/politicas/$slug")({
  loader: ({ params }) => {
    const policy = POLICIES[params.slug];
    if (!policy) throw notFound();
    return { policy };
  },
  head: ({ loaderData }) => ({
    meta: pageMeta(
      loaderData?.policy.title ?? "Políticas",
      loaderData?.policy.paragraphs[0] ?? "Políticas de la tienda Mr Guarda Chuva.",
    ),
  }),
  component: PolicyPage,
});

function PolicyPage() {
  const { policy } = Route.useLoaderData();
  return (
    <>
      <PageHeader title={policy.title} />
      <article className="mx-auto max-w-3xl space-y-4 px-4 text-muted-foreground">
        {policy.paragraphs.map((paragraph) => (
          <p key={paragraph}>{paragraph}</p>
        ))}
        <nav className="flex flex-wrap gap-4 border-t border-border pt-6 text-sm">
          {Object.entries(POLICIES).map(([slug, item]) => (
            <Link
              key={slug}
              to="/politicas/$slug"
              params={{ slug }}
              className="text-primary hover:underline"
            >
              {item.title}
            </Link>
          ))}
        </nav>
      </article>
    </>
  );
}
