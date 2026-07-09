# Architecture Documentation

Architecture Decision Records (ADRs) for **nextjs-template** and Next.js apps created from it.

## Why ADRs?

ADRs keep implementation consistent by documenting:

- **What** standard we follow
- **Why** we chose it
- **How** to apply it in everyday development

## ADR index (on-disk)

### Shared conventions (001–008, 010)

1. [001 – Redux patterns](./001-redux-patterns.md) — Flat layers, manual thunks, **zero selector functions**.
2. [002 – Component composition](./002-component-composition.md) — Thin app routes, `src/packages/`.
3. [003 – Styling rules](./003-styling-rules.md) — Styles object + template literals.
4. [004 – API integration](./004-api-integration.md) — `src/api/` clients, thunks only.
5. [005 – File organization](./005-file-organization.md) — kebab-case, static detail routes.
6. [006 – Constants and utilities](./006-constants-utilities.md) — Generic formatters only (not table-specific).
7. [007 – Starter template layout](./007-starter-template-layout.md) — Minimal shipped store and folder growth path.
8. [008 – Detail page routing](./008-detail-page-routing.md) — `{entity}-detail-page`, no `[id]` routes.
9. [009 – Formation wizard UI](./009-formation-wizard-ui.md) — Dashboard, checklist, board, documents, filings.
10. [010 – Tenant Supabase via Express](./010-tenant-supabase-via-express.md) — User-provided Supabase, setup status.
11. [011 – Getting started wizard](./011-getting-started-wizard.md) — Onboarding, setup gate, plain-language UX.
12. [012 – Actionable checklist](./012-actionable-checklist.md) — Expandable step panels, in-app forms.
12. [012 – Package layout (My Nonprofit)](./012-package-layout.md) — `src/packages/` screen map and tab conventions.
13. [013 – Formation workspace sidebar](./013-formation-workspace-sidebar.md) — Left sidebar, all steps, workspace panes.
14. [014 – Formation context facts](./014-formation-context-facts.md) — Per-case facts feeding AI studios.
15. [015 – Formation AI studios](./015-formation-ai-studios.md) — Three-table pattern, six text domains.
16. [016 – AI prompts admin](./016-ai-prompts-admin.md) — Prompt versioning UI.
17. [017 – App layout shell](./017-app-layout-shell.md) — Persistent left `AppLayout`, nested formation rail, retire `AppShell`.
18. [018 – Formation case field AI + costs](./018-formation-case-field-ai.md) — Per-field Generate, `ai_prompts`, three-table ledgers, AI Costs.

**Note:** [010 – Public blog express fetch](./010-public-blog-express-fetch.md) is template carryover — N/A for this product. See [010 – Tenant Supabase via Express](./010-tenant-supabase-via-express.md).

## How to use

1. Open the ADR most relevant to your feature.
2. Follow the approved patterns in implementation.
3. Add new ADRs here whenever architectural decisions change—and **update this index** when you do.
