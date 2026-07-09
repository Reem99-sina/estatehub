"use client";

import { useSidebar } from "@/hooks/useSidebar";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { DarkLight } from "./darkOrLight";
type SidebarProps = {
  links: { name: string; path: string }[];
};
export default function Sidebar({ links }: SidebarProps) {
  const { open, closeSidebar } = useSidebar();
  const pathname = usePathname();

  return (
    <>
      {/* Overlay */}
      {open && (
        <div
          onClick={closeSidebar}
          className="fixed inset-0 bg-black/60 backdrop-blur-sm z-40 md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
         fixed top-0 left-0 h-full w-64 z-50
          text-white p-5
          transform transition-transform duration-300
          ${open ? "translate-x-0" : "-translate-x-full"}
          md:translate-x-0
          min-h-screen
          bg-linear-to-b from-slate-950 via-slate-900 to-slate-950
          border-r border-white/10
          shadow-2xl
        `}
      >
        {/* Logo Section */}
        <div className="mb-6 pb-4 border-b border-white/10">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold tracking-wide">🏢 EstateHub</h2>

            <DarkLight />
          </div>

          <p className="text-xs text-slate-400 mt-1">Admin Dashboard</p>
        </div>

        {/* Navigation */}
        <nav className="space-y-2">
          {links.map((link) => {
            const active = pathname === link.path;

            return (
              <Link
                key={link.path}
                href={link.path}
                onClick={closeSidebar}
                className={`
                  relative block px-4 py-2 rounded-lg text-sm font-medium
                  transition-all duration-200

                  ${
                    active
                      ? "bg-blue-600 text-white shadow-md shadow-blue-500/30"
                      : "text-slate-300 hover:bg-white/5 hover:text-white"
                  }
                `}
              >
                {/* Active indicator bar */}
                {active && (
                  <span className="absolute left-0 top-0 h-full w-1 bg-blue-400 rounded-r" />
                )}

                {link.name}
              </Link>
            );
          })}
        </nav>

        {/* Footer section */}
        <div className="absolute bottom-5 left-5 right-5">
          <div className="p-3 rounded-lg bg-white/5 border border-white/10">
            <p className="text-[10px] text-slate-500">
              © {new Date().getFullYear()} Real Estate Admin
            </p>
          </div>
        </div>
      </aside>
    </>
  );
}
