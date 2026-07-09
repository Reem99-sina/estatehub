import { apiRequest } from "@/lib/api";
import {
  adminDashboard,
  DashboardAnalytics,
  DashboardData,
} from "@/type/admin";
import {
  PropertiesParams,
  PropertiesResponse,
  Property,
} from "@/type/property";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import axios from "axios";
import toast from "react-hot-toast";

export function useGetDataAdmin() {
  return useQuery<adminDashboard<DashboardData>>({
    queryKey: ["admin"],
    queryFn: () => apiRequest("/user/dashboard"),
    retry: true,
  });
}

export function useGetChartAdmin() {
  return useQuery<adminDashboard<DashboardAnalytics>>({
    queryKey: ["chart"],
    queryFn: () => apiRequest("/user/analytics/admin"),
    retry: true,
  });
}

export function useGetProperties(params?: PropertiesParams) {
  return useQuery<PropertiesResponse<Property>>({
    queryKey: ["properties", params],
    queryFn: () => apiRequest("/property/admin"),
    retry: true,
  });
}

export function useApproveProperty() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: { propertyId: string }) => {
      return apiRequest(`/property/${data?.propertyId}/approval`, {
        method: "PATCH",
      });
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["properties"] });
      toast.success(data?.message);
    },
    onError: (error: any) => {
      toast.error(error?.message);
    },
  });
}

type EditPropertyPayload = {
  propertyId?: string;
  data: FormData;
};
export function useEditProperty() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ propertyId, data }: EditPropertyPayload) => {
      return apiRequest(`/property/${propertyId}`, {
        method: "PATCH",
        body: data,
      });
    },

    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ["properties"] });
      toast.success(res.message);
    },

    onError: (error: any) => {
      toast.error(error.message);
    },
  });
}

export function useAddProperty() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ data }: { data: FormData }) => {
      return apiRequest(`/property`, {
        method: "POST",
        body: data,
      });
    },

    onSuccess: (res) => {
      queryClient.invalidateQueries({ queryKey: ["properties"] });
      toast.success(res.message);
    },

    onError: (error: any) => {
      toast.error(error.message);
    },
  });
}
// const query = encodeURIComponent(`${address}, ${city}, Egypt`);
export function useGetLatAndLng({ query }: { query: string }) {
  return useQuery({
    queryKey: ["location",query],
    queryFn: () =>
      axios.get(
        `https://nominatim.openstreetmap.org/search?format=json&q=${query}`,
      ),
    retry: true,
  });
}
