import { requestApi } from '@/api/_shared';
import type { AiExchangeCost, AiExchangeCostsPayload } from '@/model/ai-exchange-cost';

type ApiRow = {
  exchangeId: string;
  logicalKey: string;
  flowLabel: string;
  status: string;
  modelUsed: string | null;
  inputTokens: number | null;
  outputTokens: number | null;
  estimatedCostUsd: number;
  occurredAt: string;
  contextLabel: string;
  formationCaseId: string | null;
};

type ApiPayload = {
  rows: ApiRow[];
  summary: {
    count: number;
    totalEstimatedCostUsd: number;
  };
};

/**
 * Map Express exchange-registry list payload to frontend model.
 */
export const mapExchangeRegistryPayload = (payload: ApiPayload): AiExchangeCostsPayload => ({
  rows: payload.rows.map(
    (row): AiExchangeCost => ({
      exchangeId: row.exchangeId,
      logicalKey: row.logicalKey,
      flowLabel: row.flowLabel,
      status: row.status,
      modelUsed: row.modelUsed,
      inputTokens: row.inputTokens,
      outputTokens: row.outputTokens,
      estimatedCostUsd: row.estimatedCostUsd,
      occurredAt: row.occurredAt,
      contextLabel: row.contextLabel,
      formationCaseId: row.formationCaseId,
    }),
  ),
  summary: payload.summary,
});

/**
 * GET /api/data/exchange-registry/list
 */
export const listExchangeRegistry = async (input?: {
  limit?: number;
  formationCaseId?: string;
}) => {
  const params = new URLSearchParams();
  if (input?.limit) params.set('limit', String(input.limit));
  if (input?.formationCaseId) params.set('formationCaseId', input.formationCaseId);
  const qs = params.toString();
  const result = await requestApi<ApiPayload>(
    qs ? `/api/data/exchange-registry/list?${qs}` : '/api/data/exchange-registry/list',
  );
  if (!result.success || !result.data) {
    return { ...result, data: undefined };
  }
  return { ...result, data: mapExchangeRegistryPayload(result.data) };
};
