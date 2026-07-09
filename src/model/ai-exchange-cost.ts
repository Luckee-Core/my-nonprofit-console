export type AiExchangeCost = {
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

export type AiExchangeCostsPayload = {
  rows: AiExchangeCost[];
  summary: {
    count: number;
    totalEstimatedCostUsd: number;
  };
};
