import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { validatePurchase } from "./purchase-rules";
import { quoteCheckout } from "./payment-quote";
import { createTestCheckoutSession } from "./stripe.server";
const Input=z.object({lines:z.array(z.object({slug:z.string().max(150),color:z.string().max(100),size:z.string().max(50),quantity:z.number().int().positive()})).max(100)});
export const checkPurchase = createServerFn({method:"POST"}).inputValidator((input:unknown)=>Input.parse(input)).handler(async ({data})=>validatePurchase(data.lines));

// Opens a Stripe test-mode payment page. Prices come from the catalog on the
// server, and a live key can never reach this path.
export const startCheckout = createServerFn({method:"POST"})
 .inputValidator((input:unknown)=>Input.parse(input))
 .handler(async ({data})=>{
  const quote=quoteCheckout(data.lines);
  if(!quote.ok) return quote;
  return createTestCheckoutSession(quote);
 });
