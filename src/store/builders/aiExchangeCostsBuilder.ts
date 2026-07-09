import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

type AiExchangeCostsBuilderState = {
  isLoading: boolean;
  lastError: string | null;
  totalEstimatedCostUsd: number;
};

const initialState: AiExchangeCostsBuilderState = {
  isLoading: false,
  lastError: null,
  totalEstimatedCostUsd: 0,
};

const aiExchangeCostsBuilderSlice = createSlice({
  name: 'aiExchangeCostsBuilder',
  initialState,
  reducers: {
    setLoading: (state, action: PayloadAction<boolean>) => {
      state.isLoading = action.payload;
    },
    setError: (state, action: PayloadAction<string | null>) => {
      state.lastError = action.payload;
    },
    setSummaryTotal: (state, action: PayloadAction<number>) => {
      state.totalEstimatedCostUsd = action.payload;
    },
    reset: () => initialState,
  },
});

export const AiExchangeCostsBuilderActions = aiExchangeCostsBuilderSlice.actions;
export default aiExchangeCostsBuilderSlice.reducer;
