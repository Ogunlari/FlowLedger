import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithAuth } from '@/app/baseApi';
import type { ApiEnvelope, PaginationMeta, Transaction } from '@/types';
import type {
  TransactionFilters,
  TransactionInput,
  TransactionListResponse,
} from './transactionsTypes';

const cleanParams = (filters: TransactionFilters): Record<string, string | number> => {
  const params: Record<string, string | number> = {};

  (Object.keys(filters) as (keyof TransactionFilters)[]).forEach((key) => {
    const value = filters[key];
    if (value !== undefined && value !== null && value !== '') {
      params[key] = value as string | number;
    }
  });

  return params;
};

export const transactionsApi = createApi({
  reducerPath: 'transactionsApi',
  baseQuery: baseQueryWithAuth,
  tagTypes: ['Transaction', 'Dashboard', 'Report'],
  endpoints: (builder) => ({
    listTransactions: builder.query<TransactionListResponse, TransactionFilters>({
      query: (filters) => ({ url: '/transactions', params: cleanParams(filters) }),
      transformResponse: (response: ApiEnvelope<Transaction[]>) => ({
        items: response.data,
        meta: response.meta as PaginationMeta,
      }),
      providesTags: (result) =>
        result
          ? [
              ...result.items.map(({ id }) => ({ type: 'Transaction' as const, id })),
              { type: 'Transaction', id: 'LIST' },
            ]
          : [{ type: 'Transaction', id: 'LIST' }],
    }),
    getTransaction: builder.query<Transaction, string>({
      query: (id) => `/transactions/${id}`,
      transformResponse: (response: ApiEnvelope<Transaction>) => response.data,
      providesTags: (_result, _error, id) => [{ type: 'Transaction', id }],
    }),
    createTransaction: builder.mutation<Transaction, TransactionInput>({
      query: (body) => ({ url: '/transactions', method: 'POST', body }),
      transformResponse: (response: ApiEnvelope<Transaction>) => response.data,
      invalidatesTags: [
        { type: 'Transaction', id: 'LIST' },
        'Dashboard',
        'Report',
      ],
    }),
    updateTransaction: builder.mutation<
      Transaction,
      { id: string; data: Partial<TransactionInput> }
    >({
      query: ({ id, data }) => ({ url: `/transactions/${id}`, method: 'PATCH', body: data }),
      transformResponse: (response: ApiEnvelope<Transaction>) => response.data,
      invalidatesTags: (_result, _error, { id }) => [
        { type: 'Transaction', id },
        { type: 'Transaction', id: 'LIST' },
        'Dashboard',
        'Report',
      ],
    }),
    deleteTransaction: builder.mutation<void, string>({
      query: (id) => ({ url: `/transactions/${id}`, method: 'DELETE' }),
      invalidatesTags: [
        { type: 'Transaction', id: 'LIST' },
        'Dashboard',
        'Report',
      ],
    }),
  }),
});

export const {
  useListTransactionsQuery,
  useGetTransactionQuery,
  useCreateTransactionMutation,
  useUpdateTransactionMutation,
  useDeleteTransactionMutation,
} = transactionsApi;
