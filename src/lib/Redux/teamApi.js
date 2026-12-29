import { createApi, fetchBaseQuery } from "@reduxjs/toolkit/query/react";
import { withBasePath } from "@/lib/basePath";

export const teamApi = createApi({
  reducerPath: "teamApi",
  keepUnusedDataFor: 300,
  baseQuery: fetchBaseQuery({
    baseUrl: withBasePath("/api/team"),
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
  tagTypes: ["TeamMembers", "TeamIntro"],
  endpoints: (builder) => ({
    getTeamMembers: builder.query({
      query: () => "",
      transformResponse: (response) => response?.data || [],
      providesTags: ["TeamMembers"],
    }),

    createTeamMember: builder.mutation({
      query: (data) => ({
        url: "",
        method: "POST",
        body: data,
      }),
      transformResponse: (response) => response?.data || {},
      invalidatesTags: ["TeamMembers"],
    }),

    updateTeamMember: builder.mutation({
      query: ({ id, data }) => ({
        url: `/${id}`,
        method: "PUT",
        body: data,
      }),
      transformResponse: (response) => response?.data || {},
      invalidatesTags: ["TeamMembers"],
    }),

    deleteTeamMember: builder.mutation({
      query: (id) => ({
        url: `/${id}`,
        method: "DELETE",
      }),
      invalidatesTags: ["TeamMembers"],
    }),

    reorderTeamMembers: builder.mutation({
      query: (orderedIds) => ({
        url: "/reorder",
        method: "PUT",
        body: { orderedIds },
      }),
      async onQueryStarted(orderedIds, { dispatch, queryFulfilled }) {
        const patch = dispatch(
          teamApi.util.updateQueryData("getTeamMembers", undefined, (draft) => {
            const byId = new Map(draft.map((item) => [String(item._id), item]));
            const reordered = orderedIds
              .map((id, idx) => {
                const found = byId.get(String(id));
                return found ? { ...found, sortOrder: idx } : null;
              })
              .filter(Boolean);
            draft.splice(0, draft.length, ...reordered);
          })
        );
        try {
          await queryFulfilled;
        } catch {
          patch.undo();
        }
      },
    }),

    getTeamIntro: builder.query({
      query: () => "/intro",
      transformResponse: (response) => response?.data || {},
      providesTags: ["TeamIntro"],
    }),

    updateTeamIntro: builder.mutation({
      query: (data) => ({
        url: "/intro",
        method: "PUT",
        body: data,
      }),
      transformResponse: (response) => response?.data || {},
      invalidatesTags: ["TeamIntro"],
    }),
  }),
});

export const {
  useGetTeamMembersQuery,
  useCreateTeamMemberMutation,
  useUpdateTeamMemberMutation,
  useDeleteTeamMemberMutation,
  useReorderTeamMembersMutation,
  useGetTeamIntroQuery,
  useUpdateTeamIntroMutation,
} = teamApi;

