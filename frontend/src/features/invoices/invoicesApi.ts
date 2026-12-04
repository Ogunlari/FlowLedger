import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithAuth } from '@/app/baseApi';
import type { ApiEnvelope, Invoice, PaginationMeta } from '@/types';
import type { InvoiceFilters, InvoiceInput, InvoiceListResponse } from './invoicesTypes';

const cleanParams = (filters: InvoiceFilters): Record<string, string | number> => {
  const params: Record<string, string | number> = {};
  (Object.keys(filters) as (keyof InvoiceFilters)[]).forEach((key) => {
    const value = filters[key];
    if (value !== undefined && value !== null && value !== '') {
      params[key] = value as string | number;
    }
  });
  return params;
};

export const invoicesApi = createApi({
  reducerPath: 'invoicesApi',
  baseQuery: baseQueryWithAuth,
  tagTypes: ['Invoice', 'Dashboard'],
  endpoints: (builder) => ({
    listInvoices: builder.query<InvoiceListResponse, InvoiceFilters>({
      query: (filters) => ({ url: '/invoices', params: cleanParams(filters) }),
      transformResponse: (response: ApiEnvelope<Invoice[]>) => ({
        items: response.data,
        meta: response.meta as PaginationMeta,
      }),
      providesTags: (result) =>
        result
          ? [
              ...result.items.map(({ id }) => ({ type: 'Invoice' as const, id })),
              { type: 'Invoice', id: 'LIST' },
            ]
          : [{ type: 'Invoice', id: 'LIST' }],
    }),
    getInvoice: builder.query<Invoice, string>({
      query: (id) => `/invoices/${id}`,
      transformResponse: (response: ApiEnvelope<Invoice>) => response.data,
      providesTags: (_result, _error, id) => [{ type: 'Invoice', id }],
    }),
    createInvoice: builder.mutation<Invoice, InvoiceInput>({
      query: (body) => ({ url: '/invoices', method: 'POST', body }),
      transformResponse: (response: ApiEnvelope<Invoice>) => response.data,
      invalidatesTags: [{ type: 'Invoice', id: 'LIST' }, 'Dashboard'],
    }),
    updateInvoice: builder.mutation<
      Invoice,
      { id: string; data: Partial<InvoiceInput> }
    >({
      query: ({ id, data }) => ({ url: `/invoices/${id}`, method: 'PATCH', body: data }),
      transformResponse: (response: ApiEnvelope<Invoice>) => response.data,
      invalidatesTags: (_result, _error, { id }) => [
        { type: 'Invoice', id },
        { type: 'Invoice', id: 'LIST' },
        'Dashboard',
      ],
    }),
    deleteInvoice: builder.mutation<void, string>({
      query: (id) => ({ url: `/invoices/${id}`, method: 'DELETE' }),
      invalidatesTags: [{ type: 'Invoice', id: 'LIST' }, 'Dashboard'],
    }),
  }),
});

export const {
  useListInvoicesQuery,
  useGetInvoiceQuery,
  useCreateInvoiceMutation,
  useUpdateInvoiceMutation,
  useDeleteInvoiceMutation,
} = invoicesApi;
