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
  which are enabled; `get_connector_setup_url` only returns the dashboard link. When a
  connector is enabled, calls go through the connector gateway and need
  `LOVABLE_API_KEY`. When Lovable does not provide one, users can bring their
  own key and store it in Secrets.
- **Secrets.** Lovable manages them. Do not put secret values in the repo.
<!-- LOVABLE:END -->

## Site architecture
- Keep the six specialty cards, philosophy, family journey, unified report section and contact section on the home page. Use section anchors for navigation.
- Point report navigation and the legacy /report-sample redirect to #report; the unified report has no sample disclosure.
- Keep /partners as the sole secondary page. Clinics and schools use the email configured in src/lib/site-config.ts.
- Consultation calls to action use plain anchors to whatsappUrl() without a prefilled message or intermediary form; keep contact methods in a single column.
- Keep the family contact email separate from the partner email in site-config so test contact changes do not alter organization inquiries.
- Keep the floating WhatsApp link on the physical right of the home page, independent of language. Use normal document scrolling.
- The brand name is always ثلاثية النمو in both languages. Maintain the bilingual content dictionary and shared page metadata.
- Keep the owner-approved business verification badge in the shared footer; use the original third-party logo asset without replacing the site's favicon or inventing a verification URL.

## Source preservation
- Preserve imported source, tests and original media without redesign or code improvements; platform-managed files remain managed by Lovable.
