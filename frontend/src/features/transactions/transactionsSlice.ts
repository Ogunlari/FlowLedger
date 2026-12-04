import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { PAGE_SIZE } from '@/lib/constants';
import type { TransactionType } from '@/types';

export interface TransactionFilterState {
  search: string;
  type: TransactionType | '';
  categoryId: string;
  startDate: string;
  endDate: string;
  page: number;
  limit: number;
}

export interface TransactionsState {
  filters: TransactionFilterState;
}

const initialFilters: TransactionFilterState = {
  search: '',
  type: '',
  categoryId: '',
  startDate: '',
  endDate: '',
  page: 1,
  limit: PAGE_SIZE,
};

const initialState: TransactionsState = { filters: initialFilters };

const transactionsSlice = createSlice({
  name: 'transactions',
  initialState,
  reducers: {
    setFilters(state, action: PayloadAction<Partial<TransactionFilterState>>) {
      state.filters = {
        ...state.filters,
        ...action.payload,
        page: action.payload.page ?? 1,
      };
    },
    setPage(state, action: PayloadAction<number>) {
      state.filters.page = action.payload;
    },
    resetFilters(state) {
      state.filters = initialFilters;
    },
  },
});

export const { setFilters, setPage, resetFilters } = transactionsSlice.actions;
export default transactionsSlice.reducer;
