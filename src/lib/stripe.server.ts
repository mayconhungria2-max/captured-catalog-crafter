// Server-only Stripe wiring. Secrets are read inside handlers and the key
// mode must match the owner's sales approval: test while disabled, live when enabled.
import Stripe from "stripe";
import { getRequestUrl } from "@tanstack/react-start/server";
import { mayOpenCheckout, paymentModeFor, type Quote } from "./payment-quote";
import { STORE } from "./store-config";

export function stripeSecretKey(): string {
  return process.env["STRIPE_SECRET_KEY"] ?? "";
}

export function paymentMode() {
  return paymentModeFor(stripeSecretKey());
}

const MODE_REASON = STORE.salesEnabled
  ? "El pago requiere la clave real de Stripe autorizada para esta tienda. No se ha realizado ningún cobro."
  : "El pago de prueba requiere una clave de test de Stripe. No se ha realizado ningún cobro.";
const SESSION_FAILED_REASON =
  "No se ha podido abrir el pago con Stripe. No se ha realizado ningún cobro.";
const VERIFICATION_FAILED_REASON = "No se ha podido comprobar el pago con Stripe.";

// Every country/region code accepted by this Stripe SDK version. Stripe
// collects the complete delivery address; the browser never sends it to an
// unverified endpoint or stores it in the anonymous basket.
const WORLDWIDE_COUNTRIES: Stripe.Checkout.SessionCreateParams.ShippingAddressCollection.AllowedCountry[] =
  [
    "AC",
    "AD",
    "AE",
    "AF",
    "AG",
    "AI",
    "AL",
    "AM",
    "AO",
    "AQ",
    "AR",
    "AT",
    "AU",
    "AW",
    "AX",
    "AZ",
    "BA",
    "BB",
    "BD",
    "BE",
    "BF",
    "BG",
    "BH",
    "BI",
    "BJ",
    "BL",
    "BM",
    "BN",
    "BO",
    "BQ",
    "BR",
    "BS",
    "BT",
    "BV",
    "BW",
    "BY",
    "BZ",
    "CA",
    "CD",
    "CF",
    "CG",
    "CH",
    "CI",
    "CK",
    "CL",
    "CM",
    "CN",
    "CO",
    "CR",
    "CV",
    "CW",
    "CY",
    "CZ",
    "DE",
    "DJ",
    "DK",
    "DM",
    "DO",
    "DZ",
    "EC",
    "EE",
    "EG",
    "EH",
    "ER",
    "ES",
    "ET",
    "FI",
    "FJ",
    "FK",
    "FO",
    "FR",
    "GA",
    "GB",
    "GD",
    "GE",
    "GF",
    "GG",
    "GH",
    "GI",
    "GL",
    "GM",
    "GN",
    "GP",
    "GQ",
    "GR",
    "GS",
    "GT",
    "GU",
    "GW",
    "GY",
    "HK",
    "HN",
    "HR",
    "HT",
    "HU",
    "ID",
    "IE",
    "IL",
    "IM",
    "IN",
    "IO",
    "IQ",
    "IS",
    "IT",
    "JE",
    "JM",
    "JO",
    "JP",
    "KE",
    "KG",
    "KH",
    "KI",
    "KM",
    "KN",
    "KR",
    "KW",
    "KY",
    "KZ",
    "LA",
    "LB",
    "LC",
    "LI",
    "LK",
    "LR",
    "LS",
    "LT",
    "LU",
    "LV",
    "LY",
    "MA",
    "MC",
    "MD",
    "ME",
    "MF",
    "MG",
    "MK",
    "ML",
    "MM",
    "MN",
    "MO",
    "MQ",
    "MR",
    "MS",
    "MT",
    "MU",
    "MV",
    "MW",
    "MX",
    "MY",
    "MZ",
    "NA",
    "NC",
    "NE",
    "NG",
    "NI",
    "NL",
    "NO",
    "NP",
    "NR",
    "NU",
    "NZ",
    "OM",
    "PA",
    "PE",
    "PF",
    "PG",
    "PH",
    "PK",
    "PL",
    "PM",
    "PN",
    "PR",
    "PS",
    "PT",
    "PY",
    "QA",
    "RE",
    "RO",
    "RS",
    "RU",
    "RW",
    "SA",
    "SB",
    "SC",
    "SD",
    "SE",
    "SG",
    "SH",
    "SI",
    "SJ",
    "SK",
    "SL",
    "SM",
    "SN",
    "SO",
    "SR",
    "SS",
    "ST",
    "SV",
    "SX",
    "SZ",
    "TA",
    "TC",
    "TD",
    "TF",
    "TG",
    "TH",
    "TJ",
    "TK",
    "TL",
    "TM",
    "TN",
    "TO",
    "TR",
    "TT",
    "TV",
    "TW",
    "TZ",
    "UA",
    "UG",
    "US",
    "UY",
    "UZ",
    "VA",
    "VC",
    "VE",
    "VG",
    "VN",
    "VU",
    "WF",
    "WS",
    "XK",
    "YE",
    "YT",
    "ZA",
    "ZM",
    "ZW",
    "ZZ",
  ];

export type CheckoutSession = { ok: true; url: string; reference: string };
export type CheckoutRefusal = { ok: false; reason: string };
export type CheckoutVerification = {
  ok: true;
  paid: boolean;
  reference: string;
  totalCents: number | null;
  currency: "EUR";
};

export async function createCheckoutSession(
  quote: Quote,
): Promise<CheckoutSession | CheckoutRefusal> {
  const key = stripeSecretKey();
  const mode = paymentModeFor(key);
  if (!mayOpenCheckout(mode, STORE.salesEnabled)) return { ok: false, reason: MODE_REASON };

  const origin = getRequestUrl().origin;
  const stripe = new Stripe(key);
  const checkoutMode = STORE.salesEnabled ? "live" : "test";

  try {
    const session = await stripe.checkout.sessions.create({
      mode: "payment",
      currency: "eur",
      locale: "es",
      client_reference_id: quote.reference,
      billing_address_collection: "required",
      shipping_address_collection: { allowed_countries: WORLDWIDE_COUNTRIES },
      phone_number_collection: { enabled: true },
      metadata: { store: "mr-guarda-chuva-europa", mode: checkoutMode, reference: quote.reference },
      success_url: `${origin}/finalizar-compra?pago=completado&session_id={CHECKOUT_SESSION_ID}`,
      cancel_url: `${origin}/finalizar-compra?pago=cancelada`,
      line_items: quote.items.map((item) => {
        if (STORE.salesEnabled) {
          if (!item.priceId) throw new Error("Missing approved Stripe Price ID");
          return { price: item.priceId, quantity: item.quantity };
        }
        return {
          quantity: item.quantity,
          price_data: {
            currency: "eur" as const,
            unit_amount: item.unitCents,
            product_data: {
              name: `${item.name} · ${item.variant}`,
              metadata: { slug: item.slug, variant: item.variant },
              ...(item.image ? { images: [new URL(item.image, origin).toString()] } : {}),
            },
          },
        };
      }),
    });

    const url = session.url;
    if (!url) return { ok: false, reason: SESSION_FAILED_REASON };
    return { ok: true, url, reference: quote.reference };
  } catch {
    return { ok: false, reason: SESSION_FAILED_REASON };
  }
}

export async function verifyCheckoutSession(
  sessionId: string,
): Promise<CheckoutVerification | CheckoutRefusal> {
  const key = stripeSecretKey();
  if (!mayOpenCheckout(paymentModeFor(key), STORE.salesEnabled)) {
    return { ok: false, reason: VERIFICATION_FAILED_REASON };
  }

  try {
    const stripe = new Stripe(key);
    const session = await stripe.checkout.sessions.retrieve(sessionId);
    const reference = session.client_reference_id;
    if (
      session.livemode !== STORE.salesEnabled ||
      session.metadata?.["store"] !== "mr-guarda-chuva-europa" ||
      session.currency !== "eur" ||
      !reference
    ) {
      return { ok: false, reason: VERIFICATION_FAILED_REASON };
    }
    return {
      ok: true,
      paid: session.status === "complete" && session.payment_status === "paid",
      reference,
      totalCents: session.amount_total,
      currency: "EUR",
    };
  } catch {
    return { ok: false, reason: VERIFICATION_FAILED_REASON };
  }
}

export function verifyStripeEvent(rawBody: string, signature: string, webhookSecret: string) {
  return Stripe.webhooks.constructEvent(rawBody, signature, webhookSecret);
}
