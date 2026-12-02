// European commerce settings require explicit owner approval.
export const STORE = {
 name: "Mr Guarda Chuva",
 locale: "es-ES",
 currency: "EUR",
 salesEnabled: false,
 paymentProvider: null as "stripe" | null,
 whatsappNumber: "5511957339174",
 whatsappDisplay: "+55 11 95733-9174",
 installmentsMax: 1,
 pixDiscountPercent: 0,
 freeShippingFrom: 199 as number | null,
 shippingWorldwide: true,
 shippingFee: null as number | null,
 deliveryDays: {min: 7, max: 15},
 customerTaxSurcharge: 0,
 taxesPaidBySeller: true,
 shippingCountries: [] as string[],
 coupons: {} as Record<string, {percent: number; label: string}>,
 instagramHandle: "@mrguarda_chuva",
 instagramFollowers: "14,5 mil",
 social: {instagram: "https://instagram.com/mrguarda_chuva",facebook: "",tiktok: ""}
};
export const SHIPPING_SUMMARY = `Envíos a todos los países. Entrega estimada: ${STORE.deliveryDays.min}–${STORE.deliveryDays.max} días.`;
export const SHIPPING_TERMS = `Envío gratis en pedidos superiores a ${STORE.freeShippingFrom} €. Los gastos de envío para pedidos de hasta ${STORE.freeShippingFrom} € están pendientes de confirmar.`;
export const TAX_SUMMARY = "Sin impuestos adicionales para el cliente; los asume el vendedor.";
export function whatsappLink(message?: string) {
 const base = `https://wa.me/${STORE.whatsappNumber}`;
 return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
