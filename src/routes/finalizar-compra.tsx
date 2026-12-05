import { createFileRoute, Link } from "@tanstack/react-router";
import { CheckCircle2, LockKeyhole } from "lucide-react";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useState } from "react";
import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/site/PageHeader";
import { TotalsBlock } from "@/components/site/OrderSummary";
import { useShop } from "@/lib/shop-store";
import { startCheckout, verifyCheckout } from "@/lib/checkout.functions";
import { formatEUR } from "@/lib/format";
import { pageMeta } from "@/components/site/headMeta";

type CheckoutSearch = { pago?: string; session_id?: string };
type Confirmation = { reference: string; totalCents: number | null };

export const Route = createFileRoute("/finalizar-compra")({
  validateSearch: (search: Record<string, unknown>): CheckoutSearch => {
    const out: CheckoutSearch = {};
    if (typeof search["pago"] === "string") out["pago"] = search["pago"];
    if (typeof search["session_id"] === "string") out["session_id"] = search["session_id"];
    return out;
  },
  head: () => ({
    meta: pageMeta(
      "Finalizar compra",
      "Revisa tu pedido y paga de forma segura en euros con Stripe.",
      { noindex: true },
    ),
  }),
  component: CheckoutPage,
});

function CheckoutPage() {
  const { resolved, items, clear } = useShop();
  const start = useServerFn(startCheckout);
  const verify = useServerFn(verifyCheckout);
  const search = Route.useSearch();
  const [message, setMessage] = useState(
    "Serás redirigido a Stripe para introducir tus datos y pagar en euros.",
  );
  const [busy, setBusy] = useState(false);
  const [verifying, setVerifying] = useState(false);
  const [confirmation, setConfirmation] = useState<Confirmation | null>(null);
  const [verificationError, setVerificationError] = useState("");

  useEffect(() => {
    if (search.pago === "cancelada") {
      setMessage(
        "Has cancelado el pago. No se ha realizado ningún cobro; tu cesta sigue guardada.",
      );
      return;
    }
    if (search.pago !== "completado") return;
    if (!search.session_id) {
      setVerificationError(
        "Falta el identificador del pago. Consulta tu pedido antes de intentar pagar de nuevo.",
      );
      return;
    }

    let active = true;
    setVerifying(true);
    setVerificationError("");
    void verify({ data: { sessionId: search.session_id } })
      .then((result) => {
        if (!active) return;
        if (result.ok && result.paid) {
          setConfirmation({ reference: result.reference, totalCents: result.totalCents });
          clear();
        } else if (result.ok) {
          setVerificationError("Stripe todavía no confirma este pago. No se ha vaciado tu cesta.");
        } else {
          setVerificationError(result.reason);
        }
      })
      .catch(() => {
        if (active)
          setVerificationError(
            "No se ha podido comprobar el pago. Consulta tu pedido antes de intentar pagar de nuevo.",
          );
      })
      .finally(() => {
        if (active) setVerifying(false);
      });
    return () => {
      active = false;
    };
  }, [search.pago, search.session_id, verify, clear]);

  if (confirmation) {
    return (
      <>
        <PageHeader title="Pago recibido" />
        <section className="mx-auto max-w-xl rounded-2xl border border-border bg-card px-6 py-10 text-center">
          <CheckCircle2 className="mx-auto h-12 w-12 text-primary" />
          <h2 className="mt-4 text-2xl font-semibold">Gracias por tu compra</h2>
          <p className="mt-3 text-muted-foreground">
            Stripe ha confirmado tu pago
            {confirmation.totalCents === null
              ? ""
              : ` de ${formatEUR(confirmation.totalCents / 100)}`}
            .
          </p>
          <p className="mt-2 text-sm text-muted-foreground">
            Referencia del pedido: <strong>{confirmation.reference}</strong>
          </p>
          <Button asChild className="mt-6 rounded-full">
            <Link to="/seguimiento-pedido">Consultar mi pedido</Link>
          </Button>
        </section>
      </>
    );
  }

  if (verifying || verificationError) {
    return (
      <>
        <PageHeader title="Comprobar el pago" />
        <div className="mx-auto max-w-xl px-4 text-center">
          <p role="status">
            {verifying ? "Estamos comprobando el pago directamente con Stripe…" : verificationError}
          </p>
          {!verifying && (
            <Button asChild variant="outline" className="mt-6 rounded-full">
              <Link to="/seguimiento-pedido">Consultar mi pedido</Link>
            </Button>
          )}
        </div>
      </>
    );
  }

  if (!resolved.length) {
    return (
      <>
        <PageHeader title="Finalizar compra" />
        <div className="mx-auto max-w-md px-4 text-center">
          <p>Tu cesta está vacía.</p>
          <Button asChild className="mt-6 rounded-full">
            <Link to="/categorias">Elegir productos</Link>
          </Button>
        </div>
      </>
    );
  }

  async function submit(event: React.FormEvent) {
    event.preventDefault();
    setBusy(true);
    setMessage("Estamos abriendo el pago seguro con Stripe…");
    try {
      const result = await start({ data: { lines: items } });
      if (result.ok) {
        window.location.href = result.url;
      } else {
        setMessage(result.reason);
      }
    } catch {
      setMessage("No se ha podido abrir el pago con Stripe. No se ha realizado ningún cobro.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      <PageHeader title="Finalizar compra" />
      <form
        onSubmit={submit}
        className="mx-auto grid max-w-7xl gap-8 px-4 lg:grid-cols-[1fr_380px]"
      >
        <div>
          <h2 className="mb-5 text-2xl font-semibold">Tus datos y entrega</h2>
          <div className="rounded-2xl border border-border bg-card p-5">
            <p className="text-sm leading-relaxed text-muted-foreground">
              En la página segura de Stripe introducirás tu nombre, correo electrónico, teléfono y
              dirección completa de entrega. El envío es gratuito y está disponible para los países
              y regiones admitidos por Stripe.
            </p>
          </div>
          <section className="mt-8 border-t border-border pt-6">
            <h2 className="flex items-center gap-2 text-2xl font-semibold">
              <LockKeyhole className="h-5 w-5 text-primary" /> Pago seguro
            </h2>
            <p className="mt-3 text-sm text-muted-foreground" role="status">
              {message}
            </p>
            <p className="mt-2 text-xs text-muted-foreground">
              El importe se cobra en euros. Revisa los datos y el total antes de confirmar el pago
              en Stripe.
            </p>
          </section>
        </div>
        <aside className="h-fit space-y-5 rounded-lg border border-border bg-card p-5">
          <h2 className="text-2xl font-semibold">Tu pedido</h2>
          <ul className="space-y-3">
            {resolved.map((item) => (
              <li key={item.key} className="flex gap-3">
                <img
                  src={item.image}
                  alt={item.product.name}
                  className="h-16 w-14 rounded-md object-cover"
                />
                <div className="text-sm">
                  <p className="font-medium">{item.product.name}</p>
                  <p className="text-muted-foreground">
                    {item.color} · {item.size} · {item.quantity} ud.
                  </p>
                </div>
              </li>
            ))}
          </ul>
          <TotalsBlock />
          <Button type="submit" disabled={busy} className="h-12 w-full rounded-full">
            <LockKeyhole /> {busy ? "Abriendo Stripe…" : "Pagar con Stripe"}
          </Button>
          <Link to="/carrito" className="block text-center text-sm text-primary">
            Volver a la cesta
          </Link>
        </aside>
      </form>
    </>
  );
}
