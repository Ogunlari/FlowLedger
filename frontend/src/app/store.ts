import { configureStore } from '@reduxjs/toolkit';
import { authApi } from '@/features/auth/authApi';
import authReducer from '@/features/auth/authSlice';
import { categoriesApi } from '@/features/categories/categoriesApi';
import { dashboardApi } from '@/features/dashboard/dashboardApi';
import { invoicesApi } from '@/features/invoices/invoicesApi';
import { reportsApi } from '@/features/reports/reportsApi';
import { settingsApi } from '@/features/settings/settingsApi';
import { transactionsApi } from '@/features/transactions/transactionsApi';
import transactionsReducer from '@/features/transactions/transactionsSlice';

export const store = configureStore({
  reducer: {
    auth: authReducer,
    transactions: transactionsReducer,
    [authApi.reducerPath]: authApi.reducer,
    [dashboardApi.reducerPath]: dashboardApi.reducer,
    [transactionsApi.reducerPath]: transactionsApi.reducer,
    [invoicesApi.reducerPath]: invoicesApi.reducer,
    [categoriesApi.reducerPath]: categoriesApi.reducer,
    [reportsApi.reducerPath]: reportsApi.reducer,
    [settingsApi.reducerPath]: settingsApi.reducer,
  },
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware().concat(
      authApi.middleware,
      dashboardApi.middleware,
      transactionsApi.middleware,
      invoicesApi.middleware,
      categoriesApi.middleware,
      reportsApi.middleware,
      settingsApi.middleware,
    ),
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
