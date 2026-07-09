import { apiRequest } from "@/lib/api";
import { createReview } from "@/type/booking";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

export const useAddReview = () => {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: createReview) => {
      
      return apiRequest("/review", {
        method: "POST",
        body: data,
      });
    },
    onSuccess: (data) => {
      
      queryClient.invalidateQueries({
        queryKey: ["properties", data?.data?.property],
      });
      toast.success(data?.message);
    },
    onError: (error: any) => {
      toast.error(error?.message);
    },
  });
};
