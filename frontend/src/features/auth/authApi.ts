import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithAuth } from '@/app/baseApi';
import type { ApiEnvelope, User } from '@/types';
import type { AuthResponse, LoginPayload, RegisterPayload } from './authTypes';

export const authApi = createApi({
  reducerPath: 'authApi',
  baseQuery: baseQueryWithAuth,
  tagTypes: ['Auth'],
  endpoints: (builder) => ({
    login: builder.mutation<AuthResponse, LoginPayload>({
      query: (body) => ({ url: '/auth/login', method: 'POST', body }),
      transformResponse: (response: ApiEnvelope<AuthResponse>) => response.data,
    }),
    register: builder.mutation<AuthResponse, RegisterPayload>({
      query: (body) => ({ url: '/auth/register', method: 'POST', body }),
      transformResponse: (response: ApiEnvelope<AuthResponse>) => response.data,
    }),
    getMe: builder.query<User, void>({
      query: () => '/auth/me',
      transformResponse: (response: ApiEnvelope<User>) => response.data,
      providesTags: ['Auth'],
    }),
  }),
});

export const { useLoginMutation, useRegisterMutation, useGetMeQuery } = authApi;
