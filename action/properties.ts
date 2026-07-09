import { apiRequest } from "@/lib/api";
import {
  Category,
  MainResponse,
  PropertiesParams,
  PropertiesResponse,
  Property,
} from "@/type/property";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import toast from "react-hot-toast";

export function useProperties(params?: PropertiesParams) {
  return useQuery<PropertiesResponse<Property>>({
    queryKey: ["properties", params],
    queryFn: async () => {
      const searchParams = new URLSearchParams();

      Object.entries(params ?? {}).forEach(([key, value]) => {
        if (value === undefined || value === null) return;

        if (Array.isArray(value)) {
          searchParams.append(key, value.join(","));
        } else {
          searchParams.append(key, String(value));
        }
      });

      return apiRequest(`/property?${searchParams.toString()}`);
    },
    retry: true,
  });
}

export function useFeaturedProperties() {
  return useQuery<PropertiesResponse<Property>>({
    queryKey: ["featured-properties"],
    queryFn: () => apiRequest("/property/featured"),
    retry: true,
  });
}

export function useCategoryProperties() {
  return useQuery<PropertiesResponse<Category>>({
    queryKey: ["category-properties"],
    queryFn: () => apiRequest("/category"),
    retry: true,
  });
}

export function usePropertiesById({id}:{id:string}) {
  return useQuery<MainResponse<Property>>({
    queryKey: ["properties",id],
    queryFn: () => apiRequest("/property/"+id),
    retry: true,
  });
}

// router.post(
//   "/recently-viewed/:propertyId",
//   auth(Object.values(UserRole)),
//   validate(propertyIdSchema, "params"),
//   addRecentlyViewed,
// );

export function useReviewProperty() {
  const queryClient = useQueryClient();
  
  return useMutation({
    mutationFn: async (data:{propertyId:string}) => {
      return apiRequest("/user/recently-viewed/"+data?.propertyId, {
        method: "POST",
      });
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({queryKey:["properties",data?.data]})
      toast.success(data?.message);
    },
    onError: (error: any) => {
      toast.error(error?.message);
    },
  });
}