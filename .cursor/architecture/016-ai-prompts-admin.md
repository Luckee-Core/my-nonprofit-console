# 016 – AI prompts admin

## Status

Accepted

## Decision

- Admin UI at `/ai-prompts` and `/ai-prompt-detail-page` (static detail, Redux `currentAiPrompt`).
- Primary store for field Generate: Express `/api/ai-prompts/*` on **`ai_prompts`** (`type` + `content.systemPrompt`).
- Save creates a **new version** and deactivates prior rows for the same `type`.
- Studio coach prompts remain on `formation_ai_flow_prompt` / `/api/formation-ai-prompts` until migrated (see ADR 018).
