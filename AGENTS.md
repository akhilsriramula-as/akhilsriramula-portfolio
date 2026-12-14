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

## Project rules

- All portfolio copy, links and asset URLs live in `src/lib/site-data.ts`; components only lay it out. Why: content changes often and must stay in one place.
- A missing asset or link is `null` (an empty list for `screenshots`) in `site-data.ts` and the UI renders a "coming soon" state for it. Why: the owner forbids invented content.
- The contact form saves through `submitContact` (`src/lib/contact.functions.ts`) into `contact_submissions` with the admin client, then calls `notifyOwner`; the table has no visitor policies. Why: visitors must never read submissions.
- The site is one dark theme defined on `:root` in `src/styles.css`; there is no light mode. Why: the design brief is dark-only.
- Looping animations use the `anim-*` classes in `src/styles.css`, which switch off under `prefers-reduced-motion`. Why: accessibility.
