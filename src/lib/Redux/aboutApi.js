import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { withBasePath } from "@/lib/basePath";

export const aboutApi = createApi({
  reducerPath: "aboutApi",
  keepUnusedDataFor: 300,
  baseQuery: fetchBaseQuery({
    baseUrl: withBasePath("/api/about"),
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
  tagTypes: ["AboutContent"],
  endpoints: (builder) => ({
    getAboutContent: builder.query({
      query: () => "",
      transformResponse: (response) => response?.data || {},
      providesTags: ["AboutContent"],
    }),

    getAboutSection: builder.query({
      query: (section) => `/${section}`,
      transformResponse: (response) => response?.data || {},
      providesTags: (_result, _error, section) => [
        { type: "AboutContent", id: section },
        "AboutContent",
      ],
    }),

    updateAboutSection: builder.mutation({
      query: ({ section, data }) => ({
        url: `/${section}`,
        method: "PUT",
        body: data,
      }),
      transformResponse: (response) => response?.data || {},
      async onQueryStarted({ section, data }, { dispatch, queryFulfilled }) {
        try {
          const { data: saved } = await queryFulfilled;
          dispatch(
            aboutApi.util.updateQueryData("getAboutContent", undefined, (draft) => {
              draft[section] = saved && typeof saved === "object" ? saved : { ...draft[section], ...data };
            })
          );
          dispatch(
            aboutApi.util.updateQueryData("getAboutSection", section, () =>
              saved && typeof saved === "object" ? saved : data
            )
          );
        } catch {
          // Leave cached state unchanged on failure
        }
      },
    }),

    toggleAboutSectionVisibility: builder.mutation({
      query: ({ section, isVisible }) => ({
        url: `/${section}`,
        method: "PUT",
        body: { isVisible },
      }),
      async onQueryStarted({ section, isVisible }, { dispatch, queryFulfilled }) {
        const patchResult = dispatch(
          aboutApi.util.updateQueryData("getAboutContent", undefined, (draft) => {
            if (!draft[section]) draft[section] = {};
            draft[section].isVisible = isVisible;
          })
        );
        try {
          await queryFulfilled;
        } catch {
          patchResult.undo();
        }
      },
    }),
  }),
});

export const {
  useGetAboutContentQuery,
  useGetAboutSectionQuery,
  useUpdateAboutSectionMutation,
  useToggleAboutSectionVisibilityMutation,
} = aboutApi;

