import { describe, expect, it } from "vitest";
import { PRODUCTS } from "@/lib/catalog";
import { STORE } from "@/lib/store-config";
import { validatePurchase } from "@/lib/purchase-rules";
import { STRIPE_PRICES, stripePriceFor } from "@/lib/stripe-prices";
import {
  centsOf,
  mayOpenCheckout,
  paymentModeFor,
  quoteCheckout,
  newOrderReference,
} from "@/lib/payment-quote";

describe("Stripe payment mode guard", () => {
  it("classifies only test keys as test mode", () => {
    expect(paymentModeFor("sk_test_example")).toBe("test");
    expect(paymentModeFor("rk_test_example")).toBe("test");
  });
  it("classifies live keys as live and never as test", () => {
    expect(paymentModeFor("sk_live_example")).toBe("live");
    expect(paymentModeFor("rk_live_example")).toBe("live");
  });
  it("classifies a missing or unknown key as none", () => {
    expect(paymentModeFor("")).toBe("none");
    expect(paymentModeFor("garbage")).toBe("none");
  });
  it("allows only test payments before sales approval", () => {
    expect(mayOpenCheckout("test", false)).toBe(true);
    expect(mayOpenCheckout("live", false)).toBe(false);
    expect(mayOpenCheckout("none", false)).toBe(false);
  });
  it("allows only live payments after the owner's sales approval", () => {
    expect(mayOpenCheckout("live", true)).toBe(true);
    expect(mayOpenCheckout("test", true)).toBe(false);
    expect(mayOpenCheckout("none", true)).toBe(false);
  });
});

describe("Checkout quoting from approved catalog prices", () => {
  const curtain = {
    slug: "guarda-chuva-cortina-princesa-rosa",
    color: "Rosa",
    size: "Única",
    quantity: 2,
  };

  it("prices two curtain units in integer cents from the catalog", () => {
    const quote = quoteCheckout([curtain]);
    if (!quote.ok) throw new Error(quote.reason);
    expect(quote.currency).toBe("EUR");
    expect(quote.totalCents).toBe(10620);
    expect(quote.items[0]?.unitCents).toBe(5310);
    expect(quote.items[0]?.quantity).toBe(2);
  });
  it("keeps the approved cheapest product at 1492 cents", () => {
    const quote = quoteCheckout([
      { slug: "guarda-chuva-infantil-nuvens", color: "Azul", size: "Infantil", quantity: 1 },
    ]);
    if (!quote.ok) throw new Error(quote.reason);
    expect(quote.totalCents).toBe(1492);
  });
  it("rejects an unknown product or variant instead of charging a guess", () => {
    expect(
      quoteCheckout([{ slug: "no-existe", color: "Rosa", size: "Única", quantity: 1 }]),
    ).toEqual({
      ok: false,
      reason: "Comprueba los productos y las variantes.",
    });
    expect(quoteCheckout([{ ...curtain, color: "Verde neón" }])).toEqual({
      ok: false,
      reason: "Comprueba los productos y las variantes.",
    });
  });
  it("rejects quantities outside 1 to 99 and above stock", () => {
    expect(quoteCheckout([{ ...curtain, quantity: 0 }]).ok).toBe(false);
    expect(quoteCheckout([{ ...curtain, quantity: 100 }])).toEqual({
      ok: false,
      reason: "Comprueba las cantidades: entre 1 y 99 unidades por línea.",
    });
    expect(quoteCheckout([{ ...curtain, quantity: 13 }]).ok).toBe(false);
  });
  it("refuses to quote an empty basket", () => {
    expect(quoteCheckout([])).toEqual({ ok: false, reason: "La cesta está vacía." });
  });
  it("gives every quote a reference the order can be tracked by", () => {
    const quote = quoteCheckout([curtain]);
    if (!quote.ok) throw new Error(quote.reason);
    expect(quote.reference).toMatch(/^MGC-[0-9A-Z]+-[0-9A-Z]{4}$/);
    expect(newOrderReference()).not.toBe(quote.reference);
  });
  it("rounds euros to cents without drift", () => {
    expect(centsOf(53.1)).toBe(5310);
    expect(centsOf(41.48)).toBe(4148);
    expect(centsOf(14.92)).toBe(1492);
    expect(centsOf(19.9)).toBe(1990);
  });
});

describe("Live Stripe catalog mapping", () => {
  it("contains exactly the 32 approved product/variant prices", () => {
    expect(Object.keys(STRIPE_PRICES)).toHaveLength(32);
  });
  it("maps every catalog variant to its live Price ID and approved amount", () => {
    for (const product of PRODUCTS) {
      for (const color of product.colors) {
        for (const size of product.sizes) {
          const price = stripePriceFor(product.slug, color.name, size.label);
          expect(price, `${product.slug} · ${color.name} · ${size.label}`).toBeDefined();
          expect(price?.priceId).toMatch(/^price_[A-Za-z0-9]+$/);
          expect(price?.unitCents).toBe(
            centsOf(product.price === null ? Number.NaN : product.price + (size.priceDelta ?? 0)),
          );
        }
      }
    }
  });
  it("uses the live Price ID for the curtain variant", () => {
    const quote = quoteCheckout([
      { slug: "guarda-chuva-cortina-princesa-rosa", color: "Rosa", size: "Única", quantity: 1 },
    ]);
    if (!quote.ok) throw new Error(quote.reason);
    expect(quote.items[0]?.priceId).toBe("price_1UinQGCsnG6dr5yOvhvYpXgY");
  });
});

describe("Owner-approved live sales", () => {
  it("accepts a valid EUR purchase with worldwide free delivery configured", () => {
    const lines = [
      { slug: "guarda-chuva-cortina-princesa-rosa", color: "Rosa", size: "Única", quantity: 1 },
    ];
    expect(validatePurchase(lines)).toEqual({ ok: true, currency: "EUR" });
    expect(STORE.salesEnabled).toBe(true);
    expect(STORE.paymentProvider).toBe("stripe");
    expect(STORE.shippingWorldwide).toBe(true);
    expect(STORE.shippingFee).toBe(0);
  });
});
