# `src/packages` — Feature modules

**Domain-owned UI** for My Nonprofit Console: one folder per screen. Route files under `src/app` import the package barrel only.

## Screen map

| Route | Package |
|-------|---------|
| `/` | `landing/` (marketing chrome — no AppLayout) |
| `/getting-started` | `getting-started/` |
| `/setup` | `setup/` |
| `/dashboard` | `dashboard/` |
| `/formation-workspace-page`, `/formation-facts-page` | `formation-workspace/` (nested step rail + panes) |
| `/formation-board-member-detail-page` | `formation-board-member-detail-page/` |
| `/ai-prompts`, `/ai-prompt-detail-page` | `ai-prompts/`, `ai-prompt-detail-page/` |
| `/docs/api` | `api-docs/` |

App routes live under `src/app/(app)/` and share `AppLayout` (left sidebar + breadcrumbs). See [017 – App layout shell](../../.cursor/architecture/017-app-layout-shell.md).

## Layout (typical)

```text
src/packages/<feature>/
  index.tsx           # Main component — export const FeaturePage = …
  index.ts            # Barrel re-exports public API (ADR 005)
  <sub-component>/    # One component per folder when split
    index.tsx
    index.ts
```

Formation workspace panes may reuse helpers from `formation-detail-page/` — not `src/utils/formation/`.

## Redux and API

| Concern | Location |
|---------|----------|
| Slices, builders, dumps | `src/store/` |
| Thunks | `src/store/thunks/` |
| HTTP clients | `src/api/{domain}/` |
| Domain types | `src/model/` |

Packages dispatch thunks via `useAppDispatch` / `useAppSelector` from `@/store`. **Do not** add `store/` or `api/` inside packages.

`useAppSelector` must read whole slices only (`(s) => s.formationCases`); derive with `useMemo` in the component (ADR 001 §5).

## Related

- [017 – App layout shell](../../.cursor/architecture/017-app-layout-shell.md)
- [012 – Package layout (My Nonprofit)](../../.cursor/architecture/012-package-layout.md)
- [009 – Formation wizard UI](../../.cursor/architecture/009-formation-wizard-ui.md)
- [011 – Getting started wizard](../../.cursor/architecture/011-getting-started-wizard.md)
- [001 – Redux patterns](../../.cursor/architecture/001-redux-patterns.md)
- [005 – File organization](../../.cursor/architecture/005-file-organization.md)
