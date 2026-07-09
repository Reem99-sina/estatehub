"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useAuth } from "@/hooks/useAuth";

export default function CustomerLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, isLoading } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (isLoading) return;

    if (!user) {
      router.replace("/login");
      return;
    }

    if (user.role !== "customer") {
      toast.error("You are not authorized to access this page.");
      router.replace("/admin");
    }
  }, [user, isLoading, router]);

  if (isLoading) {
    return null; // أو Spinner
  }

  if (!user || user.role !== "customer") {
    return null;
  }

  return <>{children}</>;
}