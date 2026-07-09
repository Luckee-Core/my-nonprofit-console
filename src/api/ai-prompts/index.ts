import { requestApi } from '@/api/_shared';
import type { FormationAiPrompt } from '@/model/formation-workspace';

type AiPromptApiRow = {
  id: string;
  type: string;
  name: string;
  version: number;
  is_active: boolean;
  content: { systemPrompt?: string } & Record<string, unknown>;
  created_at: string;
};

const mapAiPrompt = (row: AiPromptApiRow): FormationAiPrompt => ({
  id: row.id,
  flow: row.type,
  name: row.name,
  version: row.version,
  system_prompt:
    typeof row.content?.systemPrompt === 'string' ? row.content.systemPrompt : '',
  is_active: row.is_active,
  created_at: row.created_at,
});

/**
 * Lists tenant ai_prompts (field Generate prompts).
 */
export const listAiPrompts = async () => {
  const result = await requestApi<AiPromptApiRow[]>('/api/ai-prompts/list');
  if (!result.success || !result.data) {
    return { ...result, data: undefined };
  }
  return { ...result, data: result.data.map(mapAiPrompt) };
};

export const getAiPromptById = async (id: string) => {
  const result = await requestApi<AiPromptApiRow>(`/api/ai-prompts/${encodeURIComponent(id)}`);
  if (!result.success || !result.data) {
    return { ...result, data: undefined };
  }
  return { ...result, data: mapAiPrompt(result.data) };
};

export const createAiPromptVersion = (body: {
  type: string;
  name: string;
  systemPrompt: string;
}) =>
  requestApi<AiPromptApiRow>('/api/ai-prompts/create-version', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  }).then(async (result) => {
    if (!result.success || !result.data) {
      return { ...result, data: undefined as FormationAiPrompt | undefined };
    }
    return { ...result, data: mapAiPrompt(result.data) };
  });
