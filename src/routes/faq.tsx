import { createFileRoute } from "@tanstack/react-router";
import { SHIPPING_SUMMARY, SHIPPING_TERMS, TAX_SUMMARY } from "@/lib/store-config";
import { PageHeader } from "@/components/site/PageHeader";
import { pageMeta } from "@/components/site/headMeta";

const QUESTIONS = [
  [
    "¿Cómo funciona el paraguas con cortina?",
    "Tiene una cubierta de paraguas con una cortina transparente sujeta al borde que llega casi hasta los pies. Entras por la cremallera frontal y quedas protegido de la lluvia y el viento por todos los lados.",
  ],
  [
    "¿Se ve el camino desde dentro de la cortina?",
    "Sí. La cortina es transparente para que puedas ver el camino con seguridad.",
  ],
  [
    "¿Cómo elijo la talla?",
    "En la página de cada producto encontrarás la pestaña Medidas y la Guía de tallas. Cuando el proveedor aún no ha confirmado alguna medida, mostramos «Medidas en actualización». En ese caso, escríbenos por WhatsApp.",
  ],
  [
    "¿Qué métodos de pago aceptáis?",
    "Puedes pagar en euros mediante Stripe. Los métodos disponibles se muestran antes de confirmar el pago.",
  ],
  ["¿Hay envío gratuito?", SHIPPING_TERMS],
  ["¿Dónde entregáis y cuánto tarda?", SHIPPING_SUMMARY],
  ["¿Se cobran impuestos adicionales?", TAX_SUMMARY],
  [
    "¿Puedo cambiar o devolver un producto?",
    "Los plazos y las condiciones de cambios y devoluciones están pendientes de confirmación para Europa.",
  ],
  [
    "¿Cómo puedo seguir mi pedido?",
    "Usa la página de seguimiento de pedidos o escríbenos por WhatsApp con el número de pedido.",
  ],
] as const;

export const Route = createFileRoute("/faq")({
  head: () => ({
    meta: pageMeta(
      "Preguntas frecuentes",
      "Resuelve tus dudas sobre paraguas con cortina, tallas, pagos, envíos y cambios.",
    ),
    scripts: [
      {
        type: "application/ld+json",
        children: JSON.stringify({
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: QUESTIONS.map(([q, a]) => ({
            "@type": "Question",
            name: q,
            acceptedAnswer: { "@type": "Answer", text: a },
          })),
        }),
      },
    ],
  }),
  component: FaqPage,
});

function FaqPage() {
  return (
    <>
      <PageHeader title="Preguntas frecuentes" crumb="Preguntas frecuentes" />
      <div className="mx-auto max-w-3xl space-y-3 px-4">
        {QUESTIONS.map(([q, a]) => (
          <details
            key={q}
            className="group rounded-2xl border border-border bg-card p-5 open:border-primary"
          >
            <summary className="cursor-pointer list-none font-semibold marker:hidden">
              <span className="flex items-center justify-between gap-4">
                {q}
                <span className="text-primary transition group-open:rotate-45">+</span>
              </span>
            </summary>
            <p className="mt-3 text-sm text-muted-foreground">{a}</p>
          </details>
        ))}
      </div>
    </>
  );
}
