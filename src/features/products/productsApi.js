import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';

export const productsApi = createApi({
  reducerPath: 'productsApi',
  baseQuery: fetchBaseQuery({ baseUrl: 'https://dummyjson.com' }),
  tagTypes: ['Products'],
  endpoints: (builder) => ({
    getProducts: builder.query({
      query: () => '/products?limit=8',
      providesTags: ['Products'],
      transformResponse: (response) => response.products,
    }),
    searchProducts: builder.query({
      query: (term) => `/products/search?q=${encodeURIComponent(term)}`,
      transformResponse: (response) => response.products,
    }),
  }),
});

export const { useGetProductsQuery, useSearchProductsQuery } = productsApi;
