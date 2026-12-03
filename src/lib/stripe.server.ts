// Server-only Stripe wiring. This file is never reachable from the client
// bundle: secrets are read inside handlers and only test-mode keys may open a
// payment page.
import Stripe from "stripe";
import { getRequestUrl } from "@tanstack/react-start/server";
import { mayOpenCheckout, paymentModeFor, type Quote } from "./payment-quote";

export function stripeSecretKey(): string {
  return process.env["STRIPE_SECRET_KEY"] ?? "";
}

export function paymentMode() {
  return paymentModeFor(stripeSecretKey());
}

const TEST_ONLY_REASON =
  "El pago de prueba requiere una clave de test de Stripe. La clave conectada no es de test, así que no se ha abierto ninguna página de cobro.";
const MISSING_KEY_REASON =
  "Aún no hay ninguna clave de Stripe configurada para el pago de prueba.";
const SESSION_FAILED_REASON =
  "No se ha podido abrir el pago de prueba. No se ha realizado ningún cobro.";

export type CheckoutSession = { ok: true; url: string; reference: string };
export type CheckoutRefusal = { ok: false; reason: string };

export async function createTestCheckoutSession(quote: Quote): Promise<CheckoutSession | CheckoutRefusal> {
  const key = stripeSecretKey();
  const mode = paymentModeFor(key);
  if (!mayOpenCheckout(mode)) {
    return { ok: false, reason: mode === "live" ? TEST_ONLY_REASON : MISSING_KEY_REASON };
  }

  const origin = getRequestUrl().origin;
  const stripe = new Stripe(key);

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      currency: "eur",
      locale: "es",
      client_reference_id: quote.reference,
      billing_address_collection: "required",
      phone_number_collection: { enabled: true },
      metadata: { store: "mr-guarda-chuva-europa", mode: "test", reference: quote.reference },
      success_url: `${origin}/finalizar-compra?pago=prueba-exitosa&ref=${quote.reference}`,
      cancel_url: `${origin}/finalizar-compra?pago=prueba-cancelada`,
      line_items: quote.items.map((item) => ({
        quantity: item.quantity,
        price_data: {
          currency: "eur",
          unit_amount: item.unitCents,
          product_data: {
            name: `${item.name} · ${item.variant}`,
            ...(item.image ? { images: [new URL(item.image, origin).toString()] } : {}),
          },
        },
      })),
    });

    const url = session.url;
    if (!url) return { ok: false, reason: SESSION_FAILED_REASON };
    return { ok: true, url, reference: quote.reference };
  } catch {
    // Provider details stay server-side; the customer only learns nothing was charged.
    return { ok: false, reason: SESSION_FAILED_REASON };
  }
}

export function verifyStripeEvent(rawBody: string, signature: string, webhookSecret: string) {
  return Stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);
}
