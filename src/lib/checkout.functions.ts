import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { validatePurchase } from "./purchase-rules";
const Input=z.object({lines:z.array(z.object({slug:z.string().max(150),color:z.string().max(100),size:z.string().max(50),quantity:z.number().int().positive()})).max(100)});
export const checkPurchase = createServerFn({method:"POST"}).inputValidator((input:unknown)=>Input.parse(input)).handler(async ({data})=>validatePurchase(data.lines));
