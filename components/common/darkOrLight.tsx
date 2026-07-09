"use client";
import { useTheme } from "next-themes";
import { Moon, Sun } from "lucide-react";
import Button from "../ui/button";
import { useEffect, useState } from "react";

export function DarkLight() {
  const { resolvedTheme, setTheme } = useTheme();
  const [mounted, setMounted] = useState<boolean>(false);
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setMounted(true), []);

  if (!mounted) return null;

  return (
    <Button
      onClick={() => setTheme(resolvedTheme === "dark" ? "light" : "dark")}
    >
      {resolvedTheme === "dark" ? (
        <>
          <Sun />
        </>
      ) : (
        <>
          <Moon />
        </>
      )}
    </Button>
  );
}
