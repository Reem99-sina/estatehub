import { Send } from "lucide-react";
import Button from "../ui/button";
import Input from "../ui/input";
import { Dispatch, SetStateAction, useRef } from "react";
import { getSocket } from "@/lib/socket";
import { Conversation } from "@/type/message";

type SendMessageProps = {
  message: string;
  setMessage: Dispatch<SetStateAction<string>>;
  selectedAgent: Conversation | null;
  handleSend: () => void;
};

export function SendMessage({
  message,
  setMessage,
  selectedAgent,
  handleSend,
}: SendMessageProps) {
  const socket = getSocket();
 
  const typingTimeout = useRef<NodeJS.Timeout | null>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setMessage(e.target.value);
    socket?.emit("typing", {
      receiverId: selectedAgent?.lastMessage?.receiver?._id,
    });

    if (typingTimeout.current) {
      clearTimeout(typingTimeout.current);
    }

    typingTimeout.current = setTimeout(() => {
      socket.emit("stopTyping", {
        receiverId:selectedAgent?.lastMessage?.receiver?._id,
      });
    }, 1000);
  };

  return (
    <div className="border-t border-white/10 p-4">
      <div className="flex gap-3">
        <Input
          value={message}
          onChange={handleChange}
          disabled={!selectedAgent}
          type="text"
          placeholder={
            selectedAgent ? "Type your message..." : "Select an agent first"
          }
          className="flex-1"
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              handleSend();
            }
          }}
        />

        <Button
          onClick={handleSend}
          disabled={!selectedAgent}
          className="rounded-xl px-5"
        >
          <Send size={18} />
        </Button>
      </div>
    </div>
  );
}
