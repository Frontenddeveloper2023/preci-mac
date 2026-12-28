import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { withBasePath } from "@/lib/basePath";

export const homeApi = createApi({
  reducerPath: "homeApi",
  baseQuery: fetchBaseQuery({
    baseUrl: withBasePath("/api/home"),
    credentials: "include",
    prepareHeaders: (headers) => {
      if (typeof window !== "undefined") {
        try {
          const saved = sessionStorage.getItem("precimac_admin_auth");
          const parsed = saved ? JSON.parse(saved) : null;
          if (parsed?.token) {
            headers.set("Authorization", `Bearer ${parsed.token}`);
          }
        } catch {
          // Ignore malformed sessionStorage
        }
      }
      return headers;
    },
  }),
  tagTypes: ["HomeSection", "HomeContent"],
  keepUnusedDataFor: 300,
  endpoints: (builder) => ({
    getHomeContent: builder.query({
      query: () => "",
      transformResponse: (response) => response?.data ?? {},
      providesTags: ["HomeContent"],
    }),
    getHomeSection: builder.query({
      query: (section) => `/${section}`,
      transformResponse: (response) => response?.data ?? {},
      providesTags: (_result, _error, section) => [
        { type: "HomeSection", id: section },
      ],
    }),
    updateHomeSection: builder.mutation({
      query: ({ section, data }) => ({
        url: `/${section}`,
        method: "PUT",
        body: data,
      }),
      transformResponse: (response) => response?.data ?? {},
      invalidatesTags: (_result, _error, { section }) => [
        { type: "HomeSection", id: section },
        "HomeContent",
      ],
    }),
    toggleHomeSectionVisibility: builder.mutation({
      query: ({ section, isVisible }) => ({
        url: `/${section}`,
        method: "PUT",
        body: { isVisible },
      }),
      transformResponse: (response) => response?.data ?? {},
      invalidatesTags: (_result, _error, { section }) => [
        { type: "HomeSection", id: section },
        "HomeContent",
      ],
    }),
  }),
});

export const {
  useGetHomeContentQuery,
  useGetHomeSectionQuery,
  useUpdateHomeSectionMutation,
  useToggleHomeSectionVisibilityMutation,
} = homeApi;

