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

## Project rules

- PetCare is a front-end-only prototype: all data (users, providers, services, requests, usability notes) lives in `src/lib/petcare/store.ts` (useSyncExternalStore + localStorage, seeded from `seed.ts`). Why: the brief asks for a navigable prototype with locally simulated states; swap the store actions for a backend later without touching screens.
- Request status transitions are enforced only in `canTransition` (pendiente → aceptada|rechazada, aceptada → finalizada). Why: single source for the core owner ↔ provider rule; covered by `src/test/petcare-rules.test.ts`.
- Reviews are allowed only through `canReview` (owner of the request, status `finalizada`, one per request); `addReview` enforces it. Why: ratings must come from people who actually received the service; covered by `src/test/petcare-reviews.test.ts`.
- Changing the shape of `PetCareState` means bumping `SEED_VERSION` and adding a step to `migrateState` in `store.ts`. Why: otherwise every returning user silently loses their saved data.
- Role-gated areas (`/propietario/*`, `/proveedor/*`, `/solicitar/*`) render through `RequireRole` / the provider layout after hydration. Why: session is client-only, so SSR must not guess the user.
- Status is always shown via `StatusBadge` (color + icon + text). Why: accessibility rule from the brief, never color alone.
- Colors come only from the semantic tokens in `src/styles.css` (`bg-card`, `text-muted-foreground`, `bg-success-soft`…), never `bg-white` or hex values in components. Why: dark mode only redefines the tokens under `.dark`; hard-coded colors break it. See `docs/TEMAS.md`.
- Update the matching Mermaid diagram in `docs/` when you change routes, the data model or the workflows. Why: the diagrams are the team's shared map of the app.
