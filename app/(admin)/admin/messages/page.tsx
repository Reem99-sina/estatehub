"use client";

import { useEffect, useState } from "react";
import { useConversation, useSendMessage } from "@/action/message";
import {
  ConversationAgent,
  SelectAgent,
} from "@/components/message/conversationAgent";
import { Messages } from "@/components/message/messages";
import { SendMessage } from "@/components/message/sendMessage";
import { getSocket } from "@/lib/socket";
import { Conversation } from "@/type/message";
import { useQueryClient } from "@tanstack/react-query";
import { useAuth } from "@/hooks/useAuth";
import { useRouter } from "next/navigation";

export default function MessagesPage() {
  const [selectedAgent, setSelectedAgent] = useState<Conversation | null>(null);
  const [message, setMessage] = useState("");
  const { mutateAsync } = useSendMessage();
  const [isTyping, setIsTyping] = useState(false);
  const queryClient = useQueryClient();
  const { user } = useAuth();
  const router = useRouter();
  const { data } = useConversation({
    id: selectedAgent?._id,
  });
  const messages = data?.data ?? [];
  const socket = getSocket();

  const handleMessageRead = () => {
    router?.refresh();
    queryClient.invalidateQueries({
      queryKey: ["conversation", data?.data?.conversation],
    });
  };

  useEffect(() => {
    if (!socket || !selectedAgent) return;

    const handleTyping = () => {
      setIsTyping(true);
    };

    const handleStopTyping = () => {
      setIsTyping(false);
    };
    const handleReceiveMessage = () => {
      queryClient.refetchQueries({
        queryKey: ["conversation", "user"],
      });
    };
    socket.on("typing", handleTyping);
    socket.on("receiveMessage", handleReceiveMessage);
    socket.on("messageRead", handleMessageRead);
    socket.on("stopTyping", handleStopTyping);

    return () => {
      socket.off("typing", handleTyping);
      socket.off("stopTyping", handleStopTyping);
      socket.off("receiveMessage", handleReceiveMessage);
      socket.off("messageRead", handleMessageRead);
    };
  }, [socket, selectedAgent]);

  const handleSend = async () => {
    if (!selectedAgent || !message.trim()) return;

    const receiver = selectedAgent?.participants?.find(
      (p) => p?._id !== user?._id,
    );

    if (!receiver) return;

    try {
      await mutateAsync({
        message: message,
        receiver: receiver?._id,
      })
      // socket.emit("sendMessage", {
      //   receiverId: selectedAgent?.sender,
      //   message,
      // });

      setMessage("");
    } catch (error) {
      console.log(error, "error");
     
    }finally{
       setSelectedAgent(null)
    }
  };

  return (
    <div className="mx-2 md:mx-5 flex h-[calc(100vh-80px)] md:h-[calc(100vh-100px)] flex-col md:flex-row overflow-hidden rounded-2xl md:rounded-3xl border border-white/20 bg-white/10 backdrop-blur-xl">
      {" "}
      {/* Agents */}
      <ConversationAgent
        selectedAgent={selectedAgent}
        setSelectedAgent={setSelectedAgent}
      />
      {/* Chat */}
      <section className="flex min-h-0 flex-1 flex-col">
        {/* Header */}
        <SelectAgent selectedAgent={selectedAgent} isTyping={isTyping} />

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-3 md:p-6">
          {!selectedAgent ? (
            <div className="flex h-full items-center justify-center text-gray-400">
              Choose an agent from the left panel.
            </div>
          ) : (
            <Messages
              key={messages?.length}
              dataConversaion={messages ?? []}
            />
          )}
        </div>

        {/* Input */}
        <SendMessage
          handleSend={handleSend}
          message={message}
          selectedAgent={selectedAgent}
          setMessage={setMessage}
        />
      </section>
    </div>
  );
}
