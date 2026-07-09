"use client";

import { useState } from "react";
import Link from "next/link";
import { LogOut, Menu, X } from "lucide-react";
import { DarkLight } from "./darkOrLight";
import { navbar } from "@/type/navbar";
import { useAuth } from "@/hooks/useAuth";
import Button from "../ui/button";
import { NotificationComponent } from "./notification";

export function NavBar() {
  const [open, setOpen] = useState(false);
  const { user, logout } = useAuth();

  return (
    <nav className="w-full shadow-md  backdrop-blur-md  relative z-50">
      <div className="text-white max-w-7xl mx-auto h-16 px-4 sm:px-6 lg:px-8 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="text-2xl font-bold">
          EstateHub
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {navbar?.public?.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="font-medium text-gray-700 dark:text-gray-200 hover:text-blue-600 dark:hover:text-blue-400 transition-colors"
            >
              {item.label}
            </Link>
          ))}

          <DarkLight />
          {user ? (
            <Button
              onClick={logout}
              className="px-4 py-2 rounded-lg border hover:bg-red-500"
            >
              <LogOut />
            </Button>
          ) : (
            <>
              <Link
                href="/login"
                className="px-4 py-2 rounded-lg border hover:text-white transition"
              >
                Login
              </Link>

              <Link
                href="/register"
                className="px-4 py-2 rounded-lg text-white transition"
              >
                Register
              </Link>
            </>
          )}
          <NotificationComponent/>
        </div>

        {/* Mobile Right Side */}
        <div className="flex items-center gap-3 md:hidden">
          <DarkLight />

          <button
            onClick={() => setOpen(!open)}
            className="p-2 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-800"
          >
            {open ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden border-t border-gray-200 dark:border-gray-800 bg-white dark:bg-black absolute right-0 left-0 z-50">
          <div className="flex flex-col py-2">
            {navbar?.public?.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="px-4 py-3 text-gray-700 dark:text-gray-200 hover:bg-gray-100 dark:hover:bg-gray-900"
              >
                {item.label}
              </Link>
            ))}
            {user ? (
              <Button
                onClick={logout}
                className="px-4 py-2 rounded-lg border hover:bg-red-500"
              >
                <LogOut />
              </Button>
            ) : (
              <>
                <Link
                  href="/login"
                  className="px-4 py-2 rounded-lg text-white transition"
                >
                  Login
                </Link>

                <Link
                  href="/register"
                  className="px-4 py-2 rounded-lg text-white transition"
                >
                  Register
                </Link>
              </>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
