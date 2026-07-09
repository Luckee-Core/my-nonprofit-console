import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { AiExchangeCost } from '@/model/ai-exchange-cost';

type AiExchangeCostsState = Record<string, AiExchangeCost>;

const initialState: AiExchangeCostsState = {};

const aiExchangeCostsSlice = createSlice({
  name: 'aiExchangeCosts',
  initialState,
  reducers: {
    setAiExchangeCosts: (_state, action: PayloadAction<AiExchangeCost[]>) => {
      const next: AiExchangeCostsState = {};
      for (const row of action.payload) {
        next[row.exchangeId] = row;
      }
      return next;
    },
    clearAiExchangeCosts: () => initialState,
  },
});

export const AiExchangeCostsActions = aiExchangeCostsSlice.actions;
export default aiExchangeCostsSlice.reducer;
