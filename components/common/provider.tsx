"use client";

import { ThemeProvider } from "next-themes";

import { Toaster } from "react-hot-toast";
import { AuthProvider } from "@/hooks/useAuth";
import { FilterProvider } from "@/hooks/useFilter";
import { ModalProvider } from "@/hooks/useModal";
import SocketProvider from "./SocketProvider";
import { SidebarProvider } from "@/hooks/useSidebar";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";

const client = new QueryClient();
export default function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
      <QueryClientProvider client={client}>
        <AuthProvider>
          <FilterProvider>
            <ModalProvider>
              <SocketProvider>
                <SidebarProvider>{children}</SidebarProvider>
              </SocketProvider>
            </ModalProvider>
          </FilterProvider>
        </AuthProvider>

        <Toaster position="top-right" />
      </QueryClientProvider>
    </ThemeProvider>
  );
}
