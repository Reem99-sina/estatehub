"use client";

import { useEffect } from "react";
import { connectSocket } from "@/lib/socket";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";

export default function SocketProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user: me } = useAuth();
  const router = useRouter();

  useEffect(() => {
    if (!me?._id) return;

    const socket = connectSocket(me._id);

    socket.on("connection", () => {
      router?.refresh();
    });

    return () => {
      socket.disconnect();
    };
  }, [me]);

  return children;
}
