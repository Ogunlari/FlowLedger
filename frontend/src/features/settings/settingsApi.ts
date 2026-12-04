import { createApi } from '@reduxjs/toolkit/query/react';
import { baseQueryWithAuth } from '@/app/baseApi';
import type { ApiEnvelope } from '@/types';
import type {
  BusinessInput,
  ChangePasswordInput,
  PreferencesInput,
  ProfileInput,
  SettingsData,
} from './settingsTypes';

export const settingsApi = createApi({
  reducerPath: 'settingsApi',
  baseQuery: baseQueryWithAuth,
  tagTypes: ['Settings', 'Auth'],
  endpoints: (builder) => ({
    getSettings: builder.query<SettingsData, void>({
      query: () => '/settings',
      transformResponse: (response: ApiEnvelope<SettingsData>) => response.data,
      providesTags: ['Settings'],
    }),
    updateProfile: builder.mutation<SettingsData['profile'], ProfileInput>({
      query: (body) => ({ url: '/settings/profile', method: 'PATCH', body }),
      transformResponse: (response: ApiEnvelope<SettingsData['profile']>) => response.data,
      invalidatesTags: ['Settings', 'Auth'],
    }),
    updateBusiness: builder.mutation<SettingsData['business'], BusinessInput>({
      query: (body) => ({ url: '/settings/business', method: 'PATCH', body }),
      transformResponse: (response: ApiEnvelope<SettingsData['business']>) => response.data,
      invalidatesTags: ['Settings'],
    }),
    updatePreferences: builder.mutation<SettingsData['preferences'], PreferencesInput>({
      query: (body) => ({ url: '/settings/preferences', method: 'PATCH', body }),
      transformResponse: (response: ApiEnvelope<SettingsData['preferences']>) => response.data,
      invalidatesTags: ['Settings'],
    }),
    changePassword: builder.mutation<null, ChangePasswordInput>({
      query: (body) => ({ url: '/settings/password', method: 'PATCH', body }),
      transformResponse: (response: ApiEnvelope<null>) => response.data,
    }),
  }),
});

export const {
  useGetSettingsQuery,
  useUpdateProfileMutation,
  useUpdateBusinessMutation,
  useUpdatePreferencesMutation,
  useChangePasswordMutation,
} = settingsApi;
