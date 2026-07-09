"use client";
import { useConversationById } from "@/action/message";
import { useAgents } from "@/action/user";
import { getSocket } from "@/lib/socket";
import { Conversation } from "@/type/message";
import { User } from "@/type/user";
import Image from "next/image";
import { Dispatch, SetStateAction } from "react";
import { ConversationButton } from "./conversationButton";
import { useAuth } from "@/hooks/useAuth";

export type ConversationItem = Conversation | User;

type ConversationAgentProps = {
  selectedAgent: Conversation | null;
  setSelectedAgent: Dispatch<SetStateAction<Conversation | null>>;
};

export const isConversation = (
  item: ConversationItem,
): item is Conversation => {
  return "participants" in item;
};

export function ConversationAgent({
  selectedAgent,
  setSelectedAgent,
}: ConversationAgentProps) {
  const { data } = useAgents();
  const { data: dataConversation } = useConversationById();
  const socket = getSocket();
  const hasConversations = (dataConversation?.conversations?.length ?? 0) > 0;
  const whichConversation = hasConversations
    ? dataConversation?.conversations
    : data?.data;

  const { user } = useAuth();
  const sendSocketSeeMessage = (item: ConversationItem) => {
    if (!isConversation(item)) {
      const tempConversation: Conversation = {
        participants: [user!, item],
        messages: [],
        lastMessage: null,
        lastMessageText: "",
        lastMessageAt: null,
      };

      setSelectedAgent(tempConversation);
      return;
    }

    setSelectedAgent(item);

    const lastMessage = item.lastMessage;

    if (
      lastMessage &&
      user?._id &&
      lastMessage.sender._id !== user._id &&
      !lastMessage.isRead
    ) {
      socket?.emit("messageRead", {
        messageId: lastMessage._id,
        senderId: lastMessage.sender._id,
      });
    }
  };
  return (
    <aside className=" w-full md:w-80 border-b md:border-b-0 md:border-r border-white/10 overflow-y-auto">
      <div className="border-b border-white/10 p-3 md:p-5">
        <h2 className="text-xl font-bold text-white">Contact Agents</h2>
      </div>

      <div className="space-y-2 p-3">
        {whichConversation?.map((item: ConversationItem, index: number) => (
          <ConversationButton
            item={item}
            key={index}
            selectedAgent={selectedAgent}
            sendSocketSeeMessage={sendSocketSeeMessage}
          />
        ))}
      </div>
    </aside>
  );
}

export function SelectAgent({
  selectedAgent,
  isTyping,
}: {
  selectedAgent: Conversation | null;
  isTyping: boolean;
}) {
  const { user: currentUser } = useAuth();

  const user =
    selectedAgent?.participants?.find((p) => p?._id !== currentUser?._id) ??
    selectedAgent?.participants?.[0];

  return (
    <div className="border-b border-white/10 p-3 md:p-5">
      {selectedAgent ? (
        <div className="flex items-center gap-3">
          {user?.avatar && (
            <Image
              src={process.env.NEXT_PUBLIC_API_URL + user?.avatar}
              alt={user?.name}
              width={48}
              height={48}
              className="rounded-full object-cover"
            />
          )}

          <div>
            <h2 className="font-semibold text-white">{user?.name}</h2>

            {isTyping ? (
              <p className="text-sm text-blue-400 animate-pulse">Typing...</p>
            ) : (
              <p className={user?.isOnline ? "text-green-600" : "text-red-500"}>
                {user?.isOnline ? "Online" : "Offline"}
              </p>
            )}
          </div>
        </div>
      ) : (
        <h2 className="text-lg text-text-primary">
          Select an agent to start chatting
        </h2>
      )}
    </div>
  );
}
