import { baseApi } from "@/redux/base.api";

export const adminApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getAllUser: builder.query({
      query: (data) => ({
        url: "/admin/users",
        method: "GET",
        data,
      }),
      providesTags: ["Users"],
    }),
    updateUser: builder.mutation({
      query: ({ userId, data }) => ({
        url: `/admin/users/${userId}`,
        method: "PATCH",
        data,
      }),
      invalidatesTags: ["User"],
    }),

    deleteUser: builder.mutation({
      query: (userId) => ({
        url: `/admin/users/${userId}`,
        method: "DELETE",
      }),
      invalidatesTags: ["Users"],
    }),

    getAdminStats: builder.query({
      query: (data) => ({
        url: "/admin/dashboard",
        method: "GET",
        data,
      }),
    }),
    getAllUserStats: builder.query({
      query: (data) => ({
        url: "/admin/users-stats",
        method: "GET",
        data,
      }),
      providesTags: ["User"],
    }),
  }),
});

export const {
  useGetAllUserQuery,
  useGetAdminStatsQuery,
  useGetAllUserStatsQuery,
  useUpdateUserMutation,
  useDeleteUserMutation,
} = adminApi;
