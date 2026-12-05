// Browser-safe payment quoting. Prices are taken from the catalog on the
// server; the browser never decides what a line costs.
import { getProduct, sizePrice } from "./catalog";
import { STORE } from "./store-config";
import { stripePriceFor } from "./stripe-prices";

export type QuoteLine = { slug: string; color: string; size: string; quantity: number };
export type QuoteItem = {
  slug: string;
  name: string;
  variant: string;
  unitCents: number;
  quantity: number;
  priceId?: string;
  image?: string;
};
export type Quote = {
  ok: true;
  currency: "EUR";
  totalCents: number;
  items: QuoteItem[];
  reference: string;
};
export type QuoteRejection = { ok: false; reason: string };
export type PaymentMode = "test" | "live" | "none";

export function centsOf(value: number) {
  return Math.round(value * 100);
}

// The credential kind is decided from its prefix instead of trusting a
// client-side flag. Test keys are used before approval; live keys require the
// owner's explicit sales activation.
export function paymentModeFor(key: string): PaymentMode {
  if (key.startsWith("sk_test_") || key.startsWith("rk_test_")) return "test";
  if (key.startsWith("sk_live_") || key.startsWith("rk_live_")) return "live";
  return "none";
}

export function mayOpenCheckout(mode: PaymentMode, salesEnabled = false) {
  return salesEnabled ? mode === "live" : mode === "test";
}

const REFERENCE_ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789";

export function newOrderReference(): string {
  let suffix = "";
  for (let i = 0; i < 4; i++) {
    suffix += REFERENCE_ALPHABET.charAt(Math.floor(Math.random() * REFERENCE_ALPHABET.length));
  }
  return `MGC-${Date.now().toString(36).toUpperCase()}-${suffix}`;
}

export function quoteCheckout(lines: QuoteLine[]): Quote | QuoteRejection {
  if (!lines.length) return { ok: false, reason: "La cesta está vacía." };
  if (lines.length > 100) return { ok: false, reason: "La cesta supera el máximo de 100 líneas." };
  if (!STORE.shippingWorldwide || STORE.shippingFee !== 0) {
    return { ok: false, reason: "Las condiciones de envío no están confirmadas." };
  }

  const items: QuoteItem[] = [];
  let totalCents = 0;

  for (const line of lines) {
    if (!Number.isSafeInteger(line.quantity) || line.quantity < 1 || line.quantity > 99) {
      return { ok: false, reason: "Comprueba las cantidades: entre 1 y 99 unidades por línea." };
    }
    const product = getProduct(line.slug);
    const color = product?.colors.find((c) => c.name === line.color);
    const size = product?.sizes.find((s) => s.label === line.size);
    if (!product || !color || !size) {
      return { ok: false, reason: "Comprueba los productos y las variantes." };
    }
    const unit = sizePrice(product, size);
    if (unit === null)
      return { ok: false, reason: "Los precios en euros están pendientes de confirmación." };
    const stock = Math.min(color.stock, size.stock ?? color.stock);
    if (line.quantity > stock) {
      return { ok: false, reason: `Solo hay ${stock} unidades de ${product.name}.` };
    }
    const unitCents = centsOf(unit);
    const stripePrice = stripePriceFor(product.slug, line.color, line.size);
    if (STORE.salesEnabled && stripePrice?.unitCents !== unitCents) {
      return { ok: false, reason: "El precio de esta variante no está disponible para el pago." };
    }
    totalCents += unitCents * line.quantity;
    items.push({
      slug: product.slug,
      name: product.name,
      variant: `${line.color} · ${line.size}`,
      unitCents,
      quantity: line.quantity,
      ...(stripePrice ? { priceId: stripePrice.priceId } : {}),
      ...(color.image ? { image: color.image } : {}),
    });
  }

  return { ok: true, currency: "EUR", totalCents, items, reference: newOrderReference() };
}
