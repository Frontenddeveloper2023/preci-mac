import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { withBasePath } from "@/lib/basePath";

export const activitiesApi = createApi({
  reducerPath: "activitiesApi",
  keepUnusedDataFor: 300,
  baseQuery: fetchBaseQuery({
    baseUrl: withBasePath("/api/activities"),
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
  tagTypes: ["Activities", "ActivityIntro"],
  endpoints: (builder) => ({
    getActivities: builder.query({
      query: () => "",
      transformResponse: (response) => response?.data || [],
      providesTags: ["Activities"],
    }),

    createActivity: builder.mutation({
      query: (data) => ({
        url: "",
        method: "POST",
        body: data,
      }),
      transformResponse: (response) => response?.data || {},
      invalidatesTags: ["Activities"],
    }),

    updateActivity: builder.mutation({
      query: ({ id, data }) => ({
        url: `/${id}`,
        method: "PUT",
        body: data,
      }),
      transformResponse: (response) => response?.data || {},
      invalidatesTags: ["Activities"],
    }),

    deleteActivity: builder.mutation({
      query: (id) => ({
        url: `/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Activities"],
    }),

    getActivityIntro: builder.query({
      query: () => "/intro",
      transformResponse: (response) => response?.data || {},
      providesTags: ["ActivityIntro"],
    }),

    updateActivityIntro: builder.mutation({
      query: (data) => ({
        url: "/intro",
        method: "PUT",
        body: data,
      }),
      transformResponse: (response) => response?.data || {},
      invalidatesTags: ["ActivityIntro"],
    }),
  }),
});

export const {
  useGetActivitiesQuery,
  useCreateActivityMutation,
  useUpdateActivityMutation,
  useDeleteActivityMutation,
  useGetActivityIntroQuery,
  useUpdateActivityIntroMutation,
} = activitiesApi;

