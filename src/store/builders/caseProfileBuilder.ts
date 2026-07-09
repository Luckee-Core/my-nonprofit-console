import { createSlice, type PayloadAction } from '@reduxjs/toolkit';

type CaseProfileBuilderState = {
  generatingFieldKey: string | null;
  generateError: string | null;
};

const initialState: CaseProfileBuilderState = {
  generatingFieldKey: null,
  generateError: null,
};

const caseProfileBuilderSlice = createSlice({
  name: 'caseProfileBuilder',
  initialState,
  reducers: {
    setGeneratingFieldKey: (state, action: PayloadAction<string | null>) => {
      state.generatingFieldKey = action.payload;
    },
    setGenerateError: (state, action: PayloadAction<string | null>) => {
      state.generateError = action.payload;
    },
    reset: () => initialState,
  },
});

export const CaseProfileBuilderActions = caseProfileBuilderSlice.actions;
export default caseProfileBuilderSlice.reducer;
