import { STORE } from "./store-config";
export type CartLine = {unitPrice: number | null; quantity: number};
export function subtotalOf(lines: CartLine[]): number | null {
 if (lines.some(l => l.unitPrice === null)) return null;
 return lines.reduce((sum,l) => sum + Math.round((l.unitPrice ?? 0)*100)*l.quantity,0)/100;
}
export function findCoupon(code: string) {
 const key = code.trim().toUpperCase(); const coupon=STORE.coupons[key];
 return coupon ? {code:key,...coupon} : null;
}
export function couponDiscount(subtotal: number | null, code: string | null) {
 if (subtotal === null || !code) return 0;
 const c=findCoupon(code); return c ? Math.round(subtotal*c.percent)/100 : 0;
}
export function pixDiscount(_amount: number | null) { return 0; }
export function hasFreeShipping(amount: number | null) {
 return amount !== null && STORE.freeShippingFrom !== null && Math.round(amount * 100) >= Math.round(STORE.freeShippingFrom * 100);
}
