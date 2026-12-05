// European commerce settings require explicit owner approval.
export const STORE = {
  name: "Mr Guarda Chuva",
  locale: "es-ES",
  currency: "EUR",
  salesEnabled: true,
  paymentProvider: "stripe" as "stripe" | null,
  whatsappNumber: "5511957339174",
  whatsappDisplay: "+55 11 95733-9174",
  installmentsMax: 1,
  pixDiscountPercent: 0,
  freeShippingFrom: 0 as number | null,
  shippingWorldwide: true,
  shippingFee: 0 as number | null,
  deliveryDays: { min: 7, max: 15 },
  customerTaxSurcharge: 0,
  taxesPaidBySeller: true,
  shippingCountries: [] as string[],
  coupons: {} as Record<string, { percent: number; label: string }>,
  instagramHandle: "@mrguarda_chuva",
  instagramFollowers: "14,5 mil",
  social: { instagram: "https://instagram.com/mrguarda_chuva", facebook: "", tiktok: "" },
};
export const SHIPPING_SUMMARY = `Envíos a todos los países. Entrega estimada: ${STORE.deliveryDays.min}–${STORE.deliveryDays.max} días.`;
export const SHIPPING_TERMS = "Envío gratis en todos los pedidos, sin importe mínimo.";
export const TAX_SUMMARY = "Sin impuestos adicionales para el cliente; los asume el vendedor.";
export function whatsappLink(message?: string) {
  const base = `https://wa.me/${STORE.whatsappNumber}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
