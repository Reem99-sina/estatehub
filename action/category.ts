import { apiRequest } from "@/lib/api";
import { adminDashboard } from "@/type/admin";
import { Category } from "@/type/property";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

export function useCategory() {
  return useQuery<adminDashboard<Category[]>>({
    queryKey: ["categories"],
    queryFn: () => apiRequest("/category"),
    retry: true,
  });
}

export function useCreateCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (data: { name: string }) =>
      apiRequest("/category", {
        method: "POST",
        body: JSON.stringify(data),
      }),

    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: ["categories"],
      });
      toast.success(data?.message);
    },
    onError: (error: any) => {
      toast.error(error.message);
    },
  });
}

export function useUpdateCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({
      categoryId,
      data,
    }: {
      categoryId: string;
      data: {
        name: string;
      };
    }) =>
      apiRequest(`/category/${categoryId}`, {
        method: "PATCH",
        body: JSON.stringify(data),
      }),

    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: ["categories"],
      });
      toast.success(data?.message);
    },
    onError: (error: any) => {
      toast.error(error.message);
    },
  });
}

export function useDeleteCategory() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ categoryId }: { categoryId: string }) =>
      apiRequest(`/category/${categoryId}`, {
        method: "DELETE",
      }),

    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: ["categories"],
      });
      toast.success(data?.message);
    },
    onError: (error: any) => {
        console.log(error,'err')
      toast.error(error);
    },
  });
}
