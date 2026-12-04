<!-- LOVABLE:BEGIN -->
> [!IMPORTANT]
> This project is connected to [Lovable](https://lovable.dev). Avoid rewriting
> published git history — force pushing, or rebasing/amending/squashing commits
> that are already pushed — as it rewrites history on Lovable's side and the
> user will likely lose their project history.
>
> Commits you push to the connected branch sync back to Lovable and show up in
> the editor, so keep the branch in a working state.

## What Lovable manages

Rules outside this block are the project's own. Change the pieces below in
Lovable, not by hand. With the [Lovable MCP](https://mcp.lovable.dev)
connected, `send_message` asks Lovable to do it; otherwise ask the user to
use the editor.

- **Database.** Do not add or edit `supabase/migrations/` or `drizzle/`.
  Ask Lovable to change the schema.
- **Generated files.** Do not edit a file whose header says it is automatically
  generated.
- **AI gateway.** Keep model calls on Lovable's gateway, and keep
  `LOVABLE_API_KEY` out of browser code.
- **Connectors.** Lovable provides native connectors. `list_connectors` shows
  which are enabled; `add_connector` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Store migration architecture
- Use Nitro 3's single cloudflare-module adapter through the existing Vite wrapper and root Wrangler settings; duplicate Cloudflare/Vite adapters would break the Lovable development environment.
- Serve store media from repository-local public/images with an integrity inventory; self-hosted Workers must not rely on Lovable's asset proxy.
- Keep the target TanStack runtime and pinned packages; migrate source content into file routes rather than copying deployment configuration.
- Treat unapproved catalog prices as null and fail closed in every purchase path; this prevents accidental BRL-to-EUR relabeling.
- Keep original product/category identifiers and use explicit Spanish URL mappings; this preserves catalog identity while localizing navigation.
- Translate source text before rendering rather than mutating DOM nodes; this keeps SSR, accessibility and metadata consistent.
- Track every source capability and external blocker in the migration ledger; incomplete provider verification must remain explicit.
- Use original anonymous cart/favorite browser persistence with an independent store namespace; never store orders or personal checkout data there.
- Keep source-controlled catalog data static until a management requirement exists; no source database or auth system was detected.
- Validate variants, integer quantities and stock at cart updates and again server-side before purchase eligibility checks.
- Keep draft indexing blocked until commercial and legal configuration is approved; regenerate sitemap from localized catalog URLs.
- Open Stripe Checkout only when the credential mode matches `STORE.salesEnabled` (test while disabled, live after explicit owner approval), with prices quoted server-side from the catalog; this prevents accidental live charges before approval and test payments after launch.
