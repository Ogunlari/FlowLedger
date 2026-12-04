import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithAuth } from '@/app/baseApi';
import type { ApiEnvelope } from '@/types';
import type { ReportData, ReportRange } from './reportsTypes';

export const reportsApi = createApi({
  reducerPath: 'reportsApi',
  baseQuery: baseQueryWithAuth,
  tagTypes: ['Report'],
  endpoints: (builder) => ({
    getReport: builder.query<ReportData, ReportRange>({
      query: (range) => ({ url: '/reports', params: range }),
      transformResponse: (response: ApiEnvelope<ReportData>) => response.data,
      providesTags: ['Report'],
    }),
  }),
});

export const { useGetReportQuery } = reportsApi;
