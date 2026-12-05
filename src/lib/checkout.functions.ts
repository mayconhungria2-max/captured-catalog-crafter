import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";
import { validatePurchase } from "./purchase-rules";
import { quoteCheckout } from "./payment-quote";
import { createCheckoutSession, verifyCheckoutSession } from "./stripe.server";

const Input = z.object({
  lines: z
    .array(
      z.object({
        slug: z.string().max(150),
        color: z.string().max(100),
        size: z.string().max(50),
        quantity: z.number().int().positive(),
      }),
    )
    .max(100),
});

export const checkPurchase = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => Input.parse(input))
  .handler(async ({ data }) => validatePurchase(data.lines));

// Prices and variants are quoted again on the server. The Stripe key mode
// must match the owner's live-sales approval before a payment page can open.
export const startCheckout = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) => Input.parse(input))
  .handler(async ({ data }) => {
    const quote = quoteCheckout(data.lines);
    if (!quote.ok) return quote;
    return createCheckoutSession(quote);
  });

export const verifyCheckout = createServerFn({ method: "POST" })
  .inputValidator((input: unknown) =>
    z
      .object({
        sessionId: z
          .string()
          .max(200)
          .regex(/^cs_(test|live)_[A-Za-z0-9_]+$/),
      })
      .parse(input),
  )
  .handler(async ({ data }) => verifyCheckoutSession(data.sessionId));
