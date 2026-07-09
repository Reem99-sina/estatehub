import { apiRequest } from "@/lib/api";
import { adminDashboard } from "@/type/admin";
import { createBooking, Visit } from "@/type/booking";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

export function useBooking() {
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (data: createBooking) => {
      return apiRequest("/booking/", {
        method: "POST",
        body: data,
      });
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({
        queryKey: ["properties", data?.data?.property],
      });
      queryClient.invalidateQueries({
        queryKey: ["notifications"],
      });
      toast.success(data?.message);
    },
    onError: (error: any) => {
      toast.error(error?.message);
    },
  });
}

export function useBookings() {
  return useQuery<adminDashboard<Visit[]>>({
    queryKey: ["bookings"],
    queryFn: () => apiRequest("/booking/agent/calendar"),
    retry: true,
  });
}

export function useApprovebooking() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      bookingId,
      data,
    }: {
      bookingId: string;
      data: { status: string };
    }) => {
      return apiRequest(`/booking/${bookingId}/status`, {
        method: "PATCH",
        body: data,
      });
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["bookings"] });
      toast.success(data?.message);
    },
    onError: (error: any) => {
      toast.error(error?.message);
    },
  });
}

export function useDeletebooking() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ bookingId }: { bookingId: string }) => {
      return apiRequest(`/booking/${bookingId}`, {
        method: "DELETE",
      });
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["bookings"] });
      toast.success(data?.message);
    },
    onError: (error: any) => {
      toast.error(error?.message);
    },
  });
}
