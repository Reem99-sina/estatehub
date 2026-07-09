"use client";

import { useSidebar } from "@/hooks/useSidebar";

import { NotificationComponent } from "../common/notification";
import Button from "../ui/button";
import { LogOut } from "lucide-react";
import { useAuth } from "@/hooks/useAuth";

export default function Navbar() {
  const { toggleSidebar } = useSidebar();
  const { logout } = useAuth();

  return (
    <div className="flex items-center justify-between p-3 shadow bg-linear-to-b from-slate-950 via-slate-900 to-slate-950">
      <NotificationComponent />
      <Button
        onClick={logout}
        className="px-4 py-2 rounded-lg border hover:bg-red-500"
      >
        <LogOut />
      </Button>
      {/* Mobile menu button */}
      <button onClick={toggleSidebar} className="text-2xl md:hidden">
        ☰
      </button>
    </div>
  );
}
