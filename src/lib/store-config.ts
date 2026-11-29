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
 freeShippingFrom: null as number | null,
 shippingCountries: [] as string[],
 coupons: {} as Record<string, {percent: number; label: string}>,
 instagramHandle: "@mrguarda_chuva",
 instagramFollowers: "14,5 mil",
 social: {instagram: "https://instagram.com/mrguarda_chuva",facebook: "",tiktok: ""}
};
export function whatsappLink(message?: string) {
 const base = `https://wa.me/${STORE.whatsappNumber}`;
 return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}
