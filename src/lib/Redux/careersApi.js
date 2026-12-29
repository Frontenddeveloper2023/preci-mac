import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { withBasePath } from "@/lib/basePath";

export const careersApi = createApi({
  reducerPath: "careersApi",
  keepUnusedDataFor: 300,
  baseQuery: fetchBaseQuery({
    baseUrl: withBasePath("/api/careers"),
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
  tagTypes: ["Careers", "CareerIntro"],
  endpoints: (builder) => ({
    getCareers: builder.query({
      query: () => "",
      transformResponse: (response) => response?.data || [],
      providesTags: ["Careers"],
    }),

    createCareer: builder.mutation({
      query: (data) => ({
        url: "",
        method: "POST",
        body: data,
      }),
      transformResponse: (response) => response?.data || {},
      invalidatesTags: ["Careers"],
    }),

    updateCareer: builder.mutation({
      query: ({ id, data }) => ({
        url: `/${id}`,
        method: "PUT",
        body: data,
      }),
      transformResponse: (response) => response?.data || {},
      invalidatesTags: ["Careers"],
    }),

    deleteCareer: builder.mutation({
      query: (id) => ({
        url: `/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Careers"],
    }),

    getCareerIntro: builder.query({
      query: () => "/intro",
      transformResponse: (response) => response?.data || {},
      providesTags: ["CareerIntro"],
    }),

    updateCareerIntro: builder.mutation({
      query: (data) => ({
        url: "/intro",
        method: "PUT",
        body: data,
      }),
      transformResponse: (response) => response?.data || {},
      invalidatesTags: ["CareerIntro"],
    }),
  }),
});

export const {
  useGetCareersQuery,
  useCreateCareerMutation,
  useUpdateCareerMutation,
  useDeleteCareerMutation,
  useGetCareerIntroQuery,
  useUpdateCareerIntroMutation,
} = careersApi;

