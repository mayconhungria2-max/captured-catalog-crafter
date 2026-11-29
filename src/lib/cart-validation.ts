import { getProduct } from "./catalog";
export type CartItem = {slug:string;color:string;size:string;quantity:number};
export function validCartItem(value: unknown): CartItem | null {
 if (!value || typeof value!=="object" || !("slug" in value) || typeof value.slug!=="string" || !("color" in value) || typeof value.color!=="string" || !("size" in value) || typeof value.size!=="string" || !("quantity" in value) || typeof value.quantity!=="number" || !Number.isSafeInteger(value.quantity) || value.quantity<=0) return null;
 const product=getProduct(value.slug);const color=product?.colors.find(c=>c.name===value.color);const size=product?.sizes.find(s=>s.label===value.size);
 if(!product || !color || !size)return null;
 const stock=Math.min(color.stock,size.stock??color.stock);if(stock<=0)return null;
 return {slug:product.slug,color:color.name,size:size.label,quantity:Math.min(stock,value.quantity)};
}
export function normalizeCart(values:unknown[]):CartItem[]{
 const items:CartItem[]=[];
 for(const value of values){const next=validCartItem(value);if(!next)continue;const found=items.find(i=>i.slug===next.slug&&i.color===next.color&&i.size===next.size);if(found){const merged=validCartItem({...found,quantity:found.quantity+next.quantity});if(merged)found.quantity=merged.quantity;}else items.push(next);}
 return items;
}
