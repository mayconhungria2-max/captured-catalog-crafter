import { STORE } from "./store-config";
import { getProduct, sizePrice } from "./catalog";
export type PurchaseLine = { slug: string; color: string; size: string; quantity: number };
export function validatePurchase(lines: PurchaseLine[]) {
  if (!lines.length) return { ok: false as const, reason: "La cesta está vacía." };
  for (const line of lines) {
    const product = getProduct(line.slug);
    const color = product?.colors.find((c) => c.name === line.color);
    const size = product?.sizes.find((s) => s.label === line.size);
    if (
      !product ||
      !color ||
      !size ||
      !Number.isSafeInteger(line.quantity) ||
      line.quantity < 1 ||
      line.quantity > Math.min(color.stock, size.stock ?? color.stock)
    )
      return {
        ok: false as const,
        reason: "Comprueba los productos, las variantes y las cantidades.",
      };
    if (sizePrice(product, size) === null)
      return {
        ok: false as const,
        reason: "Los precios en euros están pendientes de confirmación.",
      };
  }
  if (
    !STORE.salesEnabled ||
    !STORE.paymentProvider ||
    (!STORE.shippingWorldwide && !STORE.shippingCountries.length)
  )
    return {
      ok: false as const,
      reason:
        "Las compras aún no están disponibles. Estamos confirmando el pago y la entrega en Europa.",
    };
  return { ok: true as const, currency: "EUR" as const };
}
