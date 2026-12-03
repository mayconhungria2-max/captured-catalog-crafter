import { describe, expect, it } from "vitest";
import { STORE } from "@/lib/store-config";
import { validatePurchase } from "@/lib/purchase-rules";
import {
  centsOf,
  mayOpenCheckout,
  paymentModeFor,
  quoteCheckout,
  newOrderReference,
} from "@/lib/payment-quote";

describe("Stripe payment test-mode guard", () => {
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
  it("opens a payment page only in test mode", () => {
    expect(mayOpenCheckout("test")).toBe(true);
    expect(mayOpenCheckout("live")).toBe(false);
    expect(mayOpenCheckout("none")).toBe(false);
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
    expect(quoteCheckout([{ slug: "no-existe", color: "Rosa", size: "Única", quantity: 1 }])).toEqual({
      ok: false,
      reason: "Comprueba los productos y las variantes.",
    });
    expect(quoteCheckout([curtain.slug ? { ...curtain, color: "Verde neón" } : curtain])).toEqual({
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

describe("Sales stay blocked while only a test payment is wired", () => {
  it("still refuses a real purchase for every product", () => {
    const lines = [
      { slug: "guarda-chuva-cortina-princesa-rosa", color: "Rosa", size: "Única", quantity: 1 },
    ];
    expect(validatePurchase(lines)).toEqual({
      ok: false,
      reason: "Las compras aún no están disponibles. Estamos confirmando el pago y la entrega en Europa.",
    });
    expect(STORE.salesEnabled).toBe(false);
    expect(STORE.paymentProvider).toBeNull();
  });
});
