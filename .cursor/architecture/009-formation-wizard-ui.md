# 009 – Formation wizard UI

## Status

Accepted

## Decision

- Dashboard lists `formation_cases` as **Your nonprofits**; first-time users go through [011 – Getting started wizard](./011-getting-started-wizard.md).
- Primary formation UI is the workspace sidebar + panes ([013](./013-formation-workspace-sidebar.md)), not horizontal tabs.
- App chrome is `AppLayout` ([017](./017-app-layout-shell.md)); legal disclaimer lives in the sidebar footer.
- AI generation / studio state in builders; orchestration via thunks only.

## References

- ADR 008 detail routing
- ADR 013 formation workspace sidebar
- ADR 017 app layout shell
- Express ADR 009 AI document generation
