import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import { CONSTANTS, VARIABLES } from '../../Config';
import { API } from './api';
import { logout } from '../Slices/AuthSlice';
import { reduxStorage } from '../Storage';
import { GLOBAL } from '../../Helpers/Global';

const rawBaseQuery = fetchBaseQuery({
  baseUrl: VARIABLES.BASE_URL,
  prepareHeaders: (headers, { getState, endpoint }) => {
    const auth = getState().auth;
    const token =
      endpoint === 'login' ? auth.refreshRes?.response?.token : auth.userToken;

    if (token) {
      headers.set('Authorization', `Bearer ${token}`);
    }
    headers.set('Content-Type', 'application/json');
    headers.set('deviceToken', '123456');
    headers.set('deviceType', '1');
    headers.set('appVersion', '1.0.0');
    headers.set('osVersion', '15');
    headers.set('isTestData', '1');
    headers.set('ipAddress', VARIABLES.IP);

    return headers;
  },
});

const baseQueryWithReauth = async (args, api, extraOptions) => {
  let result = await rawBaseQuery(args, api, extraOptions);

  if (result.error?.status === 401 && api.endpoint !== 'login') {
    GLOBAL.userToken = null;
    api.dispatch(logout());
    await reduxStorage.removeItem('user-token');
  }
  return result;
};

export const api = createApi({
  reducerPath: 'api',
  baseQuery: baseQueryWithReauth,
  endpoints: () => ({}),
});

export const productApi = api.injectEndpoints({
  endpoints: builder => ({
    getProducts: builder.query({ query: () => API.GETPRODUCTS }),
  }),
});

export const cartItemsApi = api.injectEndpoints({
  endpoints: builder => ({
    getCartItems: builder.query({ query: () => API.GETCARTITEMS }),
  }),
});

export const loginUserApi = api.injectEndpoints({
  endpoints: builder => ({
    login: builder.mutation({
      query: credentials => ({
        url: API.LOGIN,
        method: CONSTANTS.METHODS.POST,
        body: credentials,
      }),
    }),
  }),
});

export const { useGetProductsQuery } = productApi;
export const { useGetCartItemsQuery } = cartItemsApi;
export const { useLoginMutation } = loginUserApi;
