import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithAuth } from '@/app/baseApi';
import type { ApiEnvelope, Category, TransactionType } from '@/types';
import type { CategoryInput } from './categoriesTypes';

export const categoriesApi = createApi({
  reducerPath: 'categoriesApi',
  baseQuery: baseQueryWithAuth,
  tagTypes: ['Category', 'Transaction', 'Dashboard'],
  endpoints: (builder) => ({
    listCategories: builder.query<Category[], TransactionType | undefined>({
      query: (type) => ({ url: '/categories', params: type ? { type } : {} }),
      transformResponse: (response: ApiEnvelope<Category[]>) => response.data,
      providesTags: (result) =>
        result
          ? [
              ...result.map(({ id }) => ({ type: 'Category' as const, id })),
              { type: 'Category', id: 'LIST' },
            ]
          : [{ type: 'Category', id: 'LIST' }],
    }),
    createCategory: builder.mutation<Category, CategoryInput>({
      query: (body) => ({ url: '/categories', method: 'POST', body }),
      transformResponse: (response: ApiEnvelope<Category>) => response.data,
      invalidatesTags: [{ type: 'Category', id: 'LIST' }],
    }),
    updateCategory: builder.mutation<Category, { id: string; data: Partial<CategoryInput> }>({
      query: ({ id, data }) => ({ url: `/categories/${id}`, method: 'PATCH', body: data }),
      transformResponse: (response: ApiEnvelope<Category>) => response.data,
      invalidatesTags: (_result, _error, { id }) => [
        { type: 'Category', id },
        { type: 'Category', id: 'LIST' },
        'Transaction',
      ],
    }),
    deleteCategory: builder.mutation<void, string>({
      query: (id) => ({ url: `/categories/${id}`, method: 'DELETE' }),
      invalidatesTags: [{ type: 'Category', id: 'LIST' }, 'Transaction'],
    }),
  }),
});

export const {
  useListCategoriesQuery,
  useCreateCategoryMutation,
  useUpdateCategoryMutation,
  useDeleteCategoryMutation,
} = categoriesApi;
