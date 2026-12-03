import { createFileRoute } from "@tanstack/react-router";

// Stripe calls this endpoint. The signature over the raw body is verified
// before the event is acknowledged, and nothing personal is returned.
export const Route = createFileRoute("/api/public/stripe-webhook")({
  server: {
    handlers: {
      POST: async ({ request }) => {
        const webhookSecret = process.env["STRIPE_WEBHOOK_SECRET"] ?? "";
        if (!webhookSecret) {
          return Response.json({ error: "webhook_secret_not_configured" }, { status: 503 });
        }

        const rawBody = await request.text();
        const signature = request.headers.get("stripe-signature");
        if (!signature) {
          return Response.json({ error: "missing_signature" }, { status: 400 });
        }

        const { verifyStripeEvent } = await import("@/lib/stripe.server");
        try {
          const event = verifyStripeEvent(rawBody, signature, webhookSecret);
          return Response.json({ received: true, type: event.type });
        } catch {
          return Response.json({ error: "invalid_signature" }, { status: 400 });
        }
      },
    },
  },
});
