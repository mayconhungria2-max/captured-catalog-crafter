# European store migration
- [x] Analyze Workers compatibility and inventory original media before correcting deployment.
- [x] Prepare one Cloudflare Workers adapter, Wrangler and GitHub deployment instructions.
- [x] Verify all media locally, production output, routes and cart without changing the store.
- [x] Deliver deployment report with external configuration requirements and test results.
- [x] Inspect original repository, routes, catalog, integrations and production capability gaps.
- [x] Preserve original pages, assets, navigation, filters, variants, favorites and cart.
- [x] Translate source content and metadata to Spanish Spain; create Spanish URLs.
- [x] Remove BRL checkout paths and estimated conversions; fail closed on unapproved prices.
- [x] Verify desktop/mobile navigation, product galleries, cart and images; retain concrete tests.
- [x] Apply worldwide delivery, free shipping strictly above EUR 199, 7–15 day estimate and seller-paid taxes; retain tests.
- [ ] Owner input required: shipping charge at or below EUR 199; owner will enter legal company details manually.
- [ ] Live checkout, confirmed orders and payment webhooks: blocked by missing paid shipping rate and mandatory legal disclosures; no live charges authorized yet.
- [x] Verify AI recommendations against retained provider.
- [x] Evaluate Stripe EUR support without activating sales (owner selected Stripe evaluation).

- [x] Clarify owner pricing intent: convert original BRL amounts rather than relabel nominal values.
- [x] Approve and apply converted fixed EUR prices: ECB reference 2026-11-27, 1 EUR = 6.0246 BRL; 319.90 → 53.10, 249.90 → 41.48, 119.90 → 19.90, 89.90 → 14.92 (nearest cent, no exchange fees). Owner approved all four amounts; applied to all 20 products and existing variants.
- [x] Stripe connected with the owner's own account (key stored as a secret, test mode first).
- [ ] Stripe checkout and webhook: connected account retained; implementation/testing waits on paid shipping rate and manually supplied legal details before sales are enabled.
