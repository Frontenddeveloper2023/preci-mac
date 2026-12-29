import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { withBasePath } from "@/lib/basePath";

export const contactApi = createApi({
  reducerPath: "contactApi",
  keepUnusedDataFor: 300,
  baseQuery: fetchBaseQuery({
    baseUrl: withBasePath("/api/contact"),
    credentials: "include",
    prepareHeaders: (headers) => {
      if (typeof window !== "undefined") {
        const token = sessionStorage.getItem("precimac_admin_token");
        if (token) {
          headers.set("Authorization", `Bearer ${token}`);
        }
      }
      return headers;
    },
  }),
  tagTypes: ["ContactDetails"],
  endpoints: (builder) => ({
    getContactDetails: builder.query({
      query: () => "/details",
      transformResponse: (response) => response?.data || {},
      providesTags: ["ContactDetails"],
    }),

    updateContactDetails: builder.mutation({
      query: (data) => ({
        url: "/details",
        method: "PUT",
        body: data,
      }),
      transformResponse: (response) => response?.data || {},
      invalidatesTags: ["ContactDetails"],
    }),
  }),
});

export const {
  useGetContactDetailsQuery,
  useUpdateContactDetailsMutation,
} = contactApi;

