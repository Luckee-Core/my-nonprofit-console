# 017 – App layout shell

## Status

Accepted

## Context

Peer Next.js apps (city-nonprofits-backend, luckee-web) use a persistent left `AppLayout` + breadcrumb header. My Nonprofit Console used a top horizontal `AppShell` and only showed a left sidebar inside the formation workspace, which made the product feel unlike the rest of the dashboard family.

## Decision

### Chrome zones

| Zone | Routes | Chrome |
|------|--------|--------|
| Marketing | `/` | Landing nav/footer — no `AppLayout` |
| App | `/dashboard`, `/setup`, `/getting-started`, `/formation-*`, `/ai-prompts*`, `/ai-costs`, `/docs/api` | `AppLayout` (left sidebar + breadcrumb header) |

### Global sidebar links

- Your Nonprofits, AI Prompts, AI Costs, API Docs
- **Not** in sidebar: Setup, Get started (reachable via landing, empty-dashboard redirect, dashboard header CTA)
| Formation workspace | `/formation-workspace-page`, `/formation-facts-page` | `AppLayout` **plus** nested `FormationSidebar` rail (`fullWidth`) |
| Board member detail | `/formation-board-member-detail-page` | `AppLayout` only (no formation rail) |

### Shell ownership

- Route group `src/app/(app)/layout.tsx` wraps children in `AppLayout`.
- Global nav lives in `src/components/navigation/get-navigation-links.ts`.
- Sidebar component is `AppSidebar` (not “Admin”).
- Legal disclaimer lives in the **sidebar footer** (compact), not a full-width page footer.
- Retire `AppShell` for app routes.

### Formation rail (nested, not merged)

- Keep ADR 013’s step registry and `FormationSidebar` as a **contextual secondary rail** inside `AppLayout` content.
- Do **not** list all checklist steps in the global sidebar.
- Remove duplicate AI Prompts link from the formation rail footer (global nav owns it).

### Breadcrumbs

- `breadcrumbBuilder` holds trailing items (case name, step title, prompt name).
- Static detail trails via `resolveDetailRouteBreadcrumbTrail`.
- Header toggle show/hides the global sidebar (city-nonprofits pattern).

### Visual reference

- Primary: city-nonprofits-backend light sidebar (`w-[229px]`), accordion-ready nav, gray/blue active states.
- Borrow `activePathPrefix` from luckee-web for static detail routes.

## Consequences

- Packages no longer wrap themselves in `AppShell`.
- Formation workspace height fills the AppLayout main column (`h-full`), not `calc(100vh - header)`.
- ADR 013 remains the source of truth for step nav; this ADR owns app chrome.

## References

- [013 – Formation workspace sidebar](./013-formation-workspace-sidebar.md)
- city-nonprofits-backend `AppLayout` / `AdminSidebar` / `AppLayoutHeader`
