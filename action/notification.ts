import { apiRequest } from "@/lib/api";
import { adminDashboard } from "@/type/admin";
import { Notification } from "@/type/notification";
// import { Notification } from "@/type/notification";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

export function useNotification() {
  return useQuery<adminDashboard<Notification[]>>({
    queryKey: ["notifications"],
    queryFn: () => apiRequest("/notification"),
    retry: true,
  });
}

export function useMarkNotificationAsRead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: ({ notificationId }: { notificationId: string }) =>
      apiRequest(`/notification/${notificationId}/read`, {
        method: "PATCH",
      }),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["notifications"],
      });
    },
  });
}

export function useMarkAllNotificationsAsRead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: () =>
      apiRequest("/notification/read-all", {
        method: "PATCH",
      }),

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: ["notifications"],
      });
    },
  });
}