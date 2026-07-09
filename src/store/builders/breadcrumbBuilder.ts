import { createSlice, type PayloadAction } from '@reduxjs/toolkit';
import type { AppLayoutBreadcrumb } from '@/components/app-layout-header/app-layout-breadcrumb';

type State = {
  trailingItems: AppLayoutBreadcrumb[];
};

const initialState: State = {
  trailingItems: [],
};

export const breadcrumbBuilderSlice = createSlice({
  name: 'breadcrumbBuilder',
  initialState,
  reducers: {
    setTrailingItems: (state, action: PayloadAction<AppLayoutBreadcrumb[]>) => {
      state.trailingItems = action.payload;
    },
    reset: () => initialState,
  },
});

export const BreadcrumbBuilderActions = breadcrumbBuilderSlice.actions;
export default breadcrumbBuilderSlice.reducer;
