import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { saveToken } from "../lib/storage";
import type {
  ResetPasswordFormProps,
  userSigninData,
  verifyEmailData,
} from "../type/user";
import { apiRequest } from "@/lib/api";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import { RegisterFormProps } from "@/type/navbar";

export function useMe() {
  return useQuery({
    queryKey: ["me"],
    queryFn: () => apiRequest("/user/me"),
    retry: true,
  });
}

export function useLogin() {
  const queryClient = useQueryClient();
  const router = useRouter();

  return useMutation({
    mutationFn: async ({ email, password }: userSigninData) => {
      return apiRequest("/user/signin", {
        method: "POST",
        body: { email, password },
      });
    },

    onSuccess: async (data) => {
      const user = data?.user;
      // if (data.user.role === "admin" || data.user.role == "agent") {
      //   toast.error("Admins or Agents cannot login here.");
      //   return;
      // }
      if (user.role === "admin") {
        router.push("/admin");
      }

      if (user.role === "agent") {
        router.push("/admin");
      }

      if (user.role === "customer") {
        router.push("/");
      }
      saveToken(data.token);
      queryClient.invalidateQueries({ queryKey: ["me"] });
      toast.success(data?.message || "login successfully");
      // router.push("/");
      router.refresh();
    },
    onError: (error) => {
      toast.error(error?.message);
    },
  });
}

export function useRegister() {
  const router = useRouter();

  return useMutation({
    mutationFn: async ({
      email,
      password,
      name,
      avatar,
    }: RegisterFormProps) => {
      const formData = new FormData();
      formData.append("email", email);
      formData.append("password", password);
      formData.append("name", name);
      if (avatar && avatar.length > 0) {
        formData.append("avatar", avatar[0]);
      }
      return apiRequest("/user/signup", {
        method: "POST",
        body: formData,
      });
    },
    onSuccess: async (data) => {
      toast.success(data?.message);

      router.push("/verify-email" + `/${encodeURIComponent(data?.email)}`);
    },
    onError: (error) => {
      toast.error(error?.message);
    },
  });
}

export function useVerifyEmail() {
  const router = useRouter();
  return useMutation({
    mutationFn: async ({ email, code }: verifyEmailData) => {
      return apiRequest("/user/verify-email", {
        method: "POST",
        body: { email, code },
      });
    },

    onSuccess: (data) => {
      toast.success(data?.message);
      router.push("/login");
    },

    onError: (error: any) => {
      toast.error(error?.message);
    },
  });
}

export function useResendCodeEmail() {

  return useMutation({
    mutationFn: async ({ email }: { email: string }) => {
      return apiRequest("/user/resend-verification", {
        method: "POST",
        body: { email },
      });
    },

    onSuccess: (data) => {
      toast.success(data?.message);
    },

    onError: (error: any) => {
      toast.error(error?.message);
    },
  });
}

export function useForgetPassword() {
  const router = useRouter();
  return useMutation({
    mutationFn: async ({ email }: { email: string }) => {
      return apiRequest("/user/forgot-password", {
        method: "POST",
        body: { email },
      });
    },
    onSuccess: (data) => {
      router.push("/reset-password/");
      toast.success(data?.message);
    },
    onError: (error: any) => {
      toast.error(error?.message);
    },
  });
}

export function useFavoriteProperty() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ propertyId }: { propertyId: string }) => {
      return apiRequest("/user/favorites/" + propertyId, {
        method: "POST",
        body: { propertyId },
      });
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["me"] });
      toast.success(data?.message);
    },
    onError: (error: any) => {
      toast.error(error?.message);
    },
  });
}

export function useDeleteFavoriteProperty() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ propertyId }: { propertyId: string }) => {
      return apiRequest("/user/favorites/" + propertyId, {
        method: "DELETE",
        body: { propertyId },
      });
    },
    onSuccess: (data) => {
      queryClient.invalidateQueries({ queryKey: ["me"] });
      toast.success(data?.message);
    },
    onError: (error: any) => {
      toast.error(error?.message);
    },
  });
}

export function useResetPassword() {

  const router = useRouter();
  return useMutation({
    mutationFn: async (data: ResetPasswordFormProps) => {
      return apiRequest("/user/reset-password", {
        method: "POST",
        body: data,
      });
    },
    onSuccess: (data) => {
      router.push("/login");
      toast.success(data?.message);
    },
    onError: (error: any) => {
      toast.error(error?.message);
    },
  });
}

export function useAgents() {
  return useQuery({
    queryKey: ["agent"],
    queryFn: () => apiRequest("/user/agents"),
    retry: true,
  });
}
