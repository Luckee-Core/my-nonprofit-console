import { listExchangeRegistry } from '@/api/exchange-registry';
import { AiExchangeCostsBuilderActions } from '@/store/builders/aiExchangeCostsBuilder';
import { AiExchangeCostsActions } from '@/store/dumps/aiExchangeCosts';
import type { AppThunk } from '@/store';

/**
 * Load AI exchange costs from exchange_table_registry aggregation.
 */
export const loadAiExchangeCostsThunk =
  (input?: { limit?: number; formationCaseId?: string }): AppThunk<Promise<200 | 400 | 500>> =>
  async (dispatch) => {
    dispatch(AiExchangeCostsBuilderActions.setLoading(true));
    const result = await listExchangeRegistry(input);
    dispatch(AiExchangeCostsBuilderActions.setLoading(false));

    if (!result.success || !result.data) {
      dispatch(
        AiExchangeCostsBuilderActions.setError(result.error ?? 'Failed to load AI costs'),
      );
      return result.httpStatus === 400 ? 400 : 500;
    }

    dispatch(AiExchangeCostsActions.setAiExchangeCosts(result.data.rows));
    dispatch(AiExchangeCostsBuilderActions.setSummaryTotal(result.data.summary.totalEstimatedCostUsd));
    dispatch(AiExchangeCostsBuilderActions.setError(null));
    return 200;
  };
