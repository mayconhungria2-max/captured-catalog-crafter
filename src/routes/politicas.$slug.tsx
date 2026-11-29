import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { STORE } from "@/lib/store-config";
import { formatEUR } from "@/lib/format";
import { PageHeader } from "@/components/site/PageHeader";
import { pageMeta } from "@/components/site/headMeta";

const POLICIES: Record<string, {title:string;paragraphs:string[]}> = {
 "cambios-y-devoluciones": {title:"Cambios y devoluciones",paragraphs:["Las condiciones de cambios, devoluciones y garantías para Europa están pendientes de confirmación. Las compras aún no están habilitadas.","Contacta con Mr Guarda Chuva para consultar tu pedido o solicitar información."]},
 envio: {title:"Política de envío",paragraphs:["Los países y zonas de entrega, los gastos y los plazos están pendientes de confirmación. No se aceptan pagos mientras estas condiciones no estén definidas."]},
 privacidad: {title:"Política de privacidad",paragraphs:["La información sobre el responsable del tratamiento, las bases legales, los destinatarios y los plazos de conservación para la operación europea está pendiente de confirmación.","Puedes contactar con Mr Guarda Chuva para consultas de privacidad. No se envían datos de entrega desde este formulario mientras las compras estén deshabilitadas."]},
 condiciones: {title:"Condiciones de uso",paragraphs:["Las condiciones de venta de la operación europea y los datos legales del vendedor están pendientes de confirmación.","Los productos se muestran para consulta. Las compras y los cobros permanecen deshabilitados."]}
};

export const Route = createFileRoute("/politicas/$slug")({
  loader: ({ params }) => {
    const policy = POLICIES[params.slug];
    if (!policy) throw notFound();
    return { policy };
  },
  head: ({ loaderData }) => ({
    meta: pageMeta(loaderData?.policy.title ?? "Políticas", loaderData?.policy.paragraphs[0] ?? "Políticas de la tienda Mr Guarda Chuva."),
  }),
  component: PolicyPage,
});

function PolicyPage() {
  const { policy } = Route.useLoaderData();
  return (
    <>
      <PageHeader title={policy.title} />
      <article className="mx-auto max-w-3xl space-y-4 px-4 text-muted-foreground">
        {policy.paragraphs.map((p) => <p key={p}>{p}</p>)}
        <nav className="flex flex-wrap gap-4 border-t border-border pt-6 text-sm">
          {Object.entries(POLICIES).map(([slug, p]) => (
            <Link key={slug} to="/politicas/$slug" params={{ slug }} className="text-primary hover:underline">{p.title}</Link>
          ))}
        </nav>
      </article>
    </>
  );
}
