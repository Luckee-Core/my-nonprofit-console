# 018 – Formation case field AI + costs

## Status

Accepted

## Context

Operators need per-field Generate on nonprofit profile inputs (ASM listing pattern), backed by Facts context and versioned prompts. Every model call must be cost-traceable via the three-table pattern and `exchange_table_registry`.

## Decision

### Prompts

- Table: **`ai_prompts`** (`type`, `name`, `version`, `is_active`, `content.systemPrompt`)
- One active row per profile field type (11 types)
- Admin UI `/ai-prompts` reads `/api/ai-prompts/*`
- Do **not** store field prompts in `formation_ai_flow_prompt` (studios remain there for now)

### Context

- Formation Facts (`formation_context_*`) including `goals` and `future`
- Curated `sectionKeys` per field via Express `FORMATION_CASE_FIELD_CONFIGS`

### Generate (ASM pattern — primary UX for profile fields)

- `POST /api/formation-case-fields/generate` `{ formationCaseId, fieldKey }`
- Each field has its **own** request/response/exchange triplet (no shared ledger)
- Console: **Generate** button in the label row above each profile input; fills the field and persists via case PATCH
- Workspace: `define_mission` and `define_charitable_purpose` use `workspaceType: 'profile'` + `CaseProfileFields` (not studio chat)
- Workspace: `draft_articles` uses `workspaceType: 'documents'` + `InlineDocumentPanel` Generate (not studio chat), with legal name/address profile fields
- Workspace: `adopt_bylaws` uses `workspaceType: 'documents'` for bylaws + conflict of interest (not studio chat)
- Studios (`ai_studio` / hybrid) remain for board consent until that step is converted the same way

### Costs

- `exchange_table_registry` indexes every exchange table (11 field + 6 studios)
- `GET /api/data/exchange-registry/list`
- Console `/ai-costs` with city-nonprofits payload mapper shape

### Nav

- Sidebar: Your Nonprofits, AI Prompts, AI Costs, API Docs
- Setup / Get started not in sidebar

### Proxies

- Next rewrites must include `/api/formation-case-fields/*`, `/api/ai-prompts/*`, `/api/data/exchange-registry/*`

## References

- mentorai three-table pattern
- city-nonprofits ADR 013 exchange registry
- ASM listing field Generate UX
