import { requestApi } from '@/api/_shared';

export type GenerateFormationCaseFieldResult = {
  text: string;
  section_keys_used: string[];
  prompt_id: string;
  exchange_id: string;
};

/**
 * POST /api/formation-case-fields/generate
 */
export const generateFormationCaseField = (body: {
  formationCaseId: string;
  fieldKey: string;
}) =>
  requestApi<GenerateFormationCaseFieldResult>('/api/formation-case-fields/generate', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
