"use client";
import { useMe } from "@/action/user";
import { getSocket } from "@/lib/socket";
import { formatMessageTime } from "@/lib/timeOfDate";
import { Message } from "@/type/message";
import { Check } from "lucide-react";
import { useEffect, useRef } from "react";

type dataConversationProps = {
  dataConversaion?: Message[];
};

export function Messages({ dataConversaion }: dataConversationProps) {
  const { data: me } = useMe();
  const socket = getSocket();
  const readMessages = useRef(new Set<string>());
  useEffect(() => {
    if (!socket || !dataConversaion || !me?.data) return;

    dataConversaion.forEach((msg) => {
      const shouldRead =
        msg.receiver?._id === me.data._id &&
        !msg.isRead &&
        !readMessages.current.has(msg._id);

      if (shouldRead) {
        socket.emit("messageRead", {
          messageId: msg._id,
          senderId: msg.sender._id,
        });

        readMessages.current.add(msg._id);
      }
    });
  }, [dataConversaion, socket, me]);

  return (
    <div className="space-y-4">
      {dataConversaion?.map((msg: Message) => {
        const isMine = msg?.sender?._id == me?.data?._id;

        return (
          <div
            key={msg._id}
            className={`flex ${isMine ? "justify-end" : "justify-start"}`}
          >
            <div
              className={`max-w-[85%] sm:max-w-sm lg:max-w-lg rounded-2xl px-4 py-3 ${
                isMine ? "bg-blue-600 text-white" : "bg-white/10 text-white"
              }`}
            >
              <p>{msg.message}</p>

              <div className="mt-2 flex items-center justify-end gap-1 text-xs opacity-80">
                <span>{formatMessageTime(msg.createdAt)}</span>

                {isMine && (
                  <div className="flex -space-x-1">
                    <Check
                      size={14}
                      className={msg.isRead ? "text-sky-500" : "text-white/70"}
                      strokeWidth={3}
                    />
                    <Check
                      size={14}
                      className={msg.isRead ? "text-sky-500" : "text-white/70"}
                      strokeWidth={3}
                    />
                  </div>
                )}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
