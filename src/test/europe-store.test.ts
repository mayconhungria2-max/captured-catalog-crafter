import { describe, expect, it } from "vitest";
import { PRODUCTS, CATEGORIES, filterProducts, getProduct, sizePrice } from "@/lib/catalog";
import { couponDiscount, hasFreeShipping, subtotalOf } from "@/lib/cart-math";
import { validatePurchase } from "@/lib/purchase-rules";
import { STORE } from "@/lib/store-config";
import { normalizeCart } from "@/lib/cart-validation";

describe("European commerce constraints",()=>{
 it("retains all 20 original product IDs and 13 categories without duplicates",()=>{
 expect(PRODUCTS).toHaveLength(20);expect(CATEGORIES).toHaveLength(13);expect(new Set(PRODUCTS.map(p=>p.slug)).size).toBe(20);
 expect(PRODUCTS.map(p=>p.slug)).toEqual(['guarda-chuva-cortina-princesa-rosa','guarda-chuva-cortina-lotus-verde','guarda-chuva-cortina-coroa-azul','guarda-chuva-cortina-floral-amarelo','guarda-chuva-cortina-urbano-preto','guarda-chuva-cortina-frozen','capa-guarda-chuva-infantil-aranha','capa-guarda-chuva-infantil-laco-rosa','guarda-chuva-classico-cabo-madeira','guarda-chuva-compacto-automatico','guarda-chuva-bubble-transparente','guarda-chuva-infantil-nuvens','guarda-chuva-invertido-grafite','guarda-chuva-compacto-floral-rosa','guarda-chuva-premium-vinho','guarda-chuva-uv-lilas','guarda-chuva-automatico-cabo-anel','guarda-chuva-automatico-grande-fibra','guarda-chuva-mini-automatico-capsula','guarda-chuva-automatico-classico-madeira']);
 });
 it("sets actual store currency EUR and Spain locale, without exchange rates",()=>{expect(STORE.currency).toBe('EUR');expect(STORE.locale).toBe('es-ES');});
 it("applies approved 53.10 EUR to all six adult curtain products and their sizes",()=>{
 const ids=['guarda-chuva-cortina-princesa-rosa','guarda-chuva-cortina-lotus-verde','guarda-chuva-cortina-coroa-azul','guarda-chuva-cortina-floral-amarelo','guarda-chuva-cortina-urbano-preto','guarda-chuva-cortina-frozen'];
 for(const id of ids){const p=getProduct(id);expect(p?.price).toBe(53.10);if(!p)throw new Error(id);for(const size of p.sizes)expect(sizePrice(p,size)).toBe(53.10);}
 });
 it("applies approved 41.48 EUR to both child curtain products and their sizes",()=>{
 for(const id of ['capa-guarda-chuva-infantil-aranha','capa-guarda-chuva-infantil-laco-rosa']){const p=getProduct(id);expect(p?.price).toBe(41.48);if(!p)throw new Error(id);for(const size of p.sizes)expect(sizePrice(p,size)).toBe(41.48);}
 });
 it("applies approved 19.90 EUR to the eleven remaining adult products and their sizes",()=>{
 const ids=['guarda-chuva-classico-cabo-madeira','guarda-chuva-compacto-automatico','guarda-chuva-bubble-transparente','guarda-chuva-invertido-grafite','guarda-chuva-compacto-floral-rosa','guarda-chuva-premium-vinho','guarda-chuva-uv-lilas','guarda-chuva-automatico-cabo-anel','guarda-chuva-automatico-grande-fibra','guarda-chuva-mini-automatico-capsula','guarda-chuva-automatico-classico-madeira'];
 for(const id of ids){const p=getProduct(id);expect(p?.price).toBe(19.90);if(!p)throw new Error(id);for(const size of p.sizes)expect(sizePrice(p,size)).toBe(19.90);}
 });
 it("applies approved 14.92 EUR to child Clouds and Stars and its sizes",()=>{const p=getProduct('guarda-chuva-infantil-nuvens');expect(p?.price).toBe(14.92);if(!p)throw new Error('Missing product');for(const size of p.sizes)expect(sizePrice(p,size)).toBe(14.92);});
 it("keeps future unapproved prices null rather than treating them as free",()=>{const p=PRODUCTS[0];if(!p)throw new Error('Missing product');expect(sizePrice({...p,price:null},p.sizes[0])).toBeNull();});
 it("calculates approved euro amounts in integer cents without rounding divergence",()=>{expect(subtotalOf([{unitPrice:119.9,quantity:3},{unitPrice:319.9,quantity:2}])).toBe(999.5);expect(subtotalOf([{unitPrice:0.1,quantity:3}])).toBe(0.3);});
 it("does not treat an unknown price as zero",()=>{expect(subtotalOf([{unitPrice:119.9,quantity:1},{unitPrice:null,quantity:1}])).toBeNull();});
 it("keeps purchases blocked after price approval and removes every original Wiven redirect",()=>{const p=PRODUCTS[0],c=p?.colors[0],s=p?.sizes[0];if(!p||!c||!s)throw new Error('Missing variant');expect(validatePurchase([{slug:p.slug,color:c.name,size:s.label,quantity:1}])).toEqual({ok:false,reason:'Las compras aún no están disponibles. Estamos confirmando el pago y la entrega en Europa.'});expect(STORE.salesEnabled).toBe(false);expect(PRODUCTS.some(p=>p.checkoutUrl)).toBe(false);});
 it("never applies Brazilian coupons to the European operation",()=>{expect(couponDiscount(319.9,'PRIMEIRACOMPRA')).toBe(0);});
 it("grants free shipping strictly above 199 EUR, not at or below the threshold",()=>{expect(STORE.freeShippingFrom).toBe(199);expect(hasFreeShipping(199.01)).toBe(true);expect(hasFreeShipping(199)).toBe(false);expect(hasFreeShipping(198.99)).toBe(false);expect(hasFreeShipping(null)).toBe(false);});
 it("keeps unspecified paid shipping unknown rather than free",()=>{expect(STORE.shippingFee).toBeNull();});
 it("configures delivery to all countries",()=>{expect(STORE.shippingWorldwide).toBe(true);});
 it("uses the owner-approved 7 to 15 day delivery estimate",()=>{expect(STORE.deliveryDays).toEqual({min:7,max:15});});
 it("charges no additional customer tax because the seller bears it",()=>{expect(STORE.customerTaxSurcharge).toBe(0);expect(STORE.taxesPaidBySeller).toBe(true);});
 it("preserves Spanish URL aliases without changing product identity",()=>{expect(getProduct('paraguas-cortina-princesa-rosa')?.slug).toBe('guarda-chuva-cortina-princesa-rosa');});
 it("searches translated product attributes",()=>{expect(filterProducts(PRODUCTS,{q:'madera'}).map(p=>p.slug)).toContain('guarda-chuva-classico-cabo-madeira');});
 it("rejects sold-out variants and caps quantities to existing stock",()=>{const p=getProduct('guarda-chuva-compacto-automatico');expect(p).toBeDefined();if(!p)return;expect(normalizeCart([{slug:p.slug,color:'Gris',size:'Única',quantity:1}])).toEqual([]);const c=p.colors[0],s=p.sizes[0];if(!c||!s)throw new Error('Missing original variants');expect(normalizeCart([{slug:p.slug,color:c.name,size:s.label,quantity:100}])[0]?.quantity).toBe(c.stock);});
});
