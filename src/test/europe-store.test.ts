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
 it("keeps unapproved catalog prices null rather than relabeling BRL",()=>{expect(PRODUCTS.every(p=>p.price===null)).toBe(true);const p=PRODUCTS[0];expect(p).toBeDefined();if(p)expect(sizePrice(p,p.sizes[0])).toBeNull();});
 it("calculates approved euro amounts in integer cents without rounding divergence",()=>{expect(subtotalOf([{unitPrice:119.9,quantity:3},{unitPrice:319.9,quantity:2}])).toBe(999.5);expect(subtotalOf([{unitPrice:0.1,quantity:3}])).toBe(0.3);});
 it("does not treat an unknown price as zero",()=>{expect(subtotalOf([{unitPrice:119.9,quantity:1},{unitPrice:null,quantity:1}])).toBeNull();});
 it("blocks unapproved purchases and every original Wiven redirect",()=>{const p=PRODUCTS[0],c=p?.colors[0],s=p?.sizes[0];expect(p&&c&&s).toBeTruthy();if(!p||!c||!s)return;expect(validatePurchase([{slug:p.slug,color:c.name,size:s.label,quantity:1}]).ok).toBe(false);expect(STORE.salesEnabled).toBe(false);expect(PRODUCTS.some(p=>p.checkoutUrl)).toBe(false);});
 it("never applies Brazilian coupons or free shipping to the European operation",()=>{expect(couponDiscount(319.9,'PRIMEIRACOMPRA')).toBe(0);expect(hasFreeShipping(319.9)).toBe(false);expect(STORE.shippingCountries).toEqual([]);});
 it("preserves Spanish URL aliases without changing product identity",()=>{expect(getProduct('paraguas-cortina-princesa-rosa')?.slug).toBe('guarda-chuva-cortina-princesa-rosa');});
 it("searches translated product attributes",()=>{expect(filterProducts(PRODUCTS,{q:'madera'}).map(p=>p.slug)).toContain('guarda-chuva-classico-cabo-madeira');});
 it("rejects sold-out variants and caps quantities to existing stock",()=>{const p=getProduct('guarda-chuva-compacto-automatico');expect(p).toBeDefined();if(!p)return;expect(normalizeCart([{slug:p.slug,color:'Gris',size:'Única',quantity:1}])).toEqual([]);const c=p.colors[0],s=p.sizes[0];if(!c||!s)throw new Error('Missing original variants');expect(normalizeCart([{slug:p.slug,color:c.name,size:s.label,quantity:100}])[0]?.quantity).toBe(c.stock);});
});
