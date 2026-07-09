import { useAuth } from "@/hooks/useAuth";
import { formatMessageTime } from "@/lib/timeOfDate";
import { Conversation } from "@/type/message";
import { User } from "@/type/user";
import Image from "next/image";

type ConversationButton = {
  item: Conversation | User;
  sendSocketSeeMessage: (item: Conversation | User) => void;
  selectedAgent: Conversation | null;
};

const isConversation = (item: Conversation | User): item is Conversation => {
  return "participants" in item;
};
export function ConversationButton({
  item,
  selectedAgent,
  sendSocketSeeMessage,
}: ConversationButton) {
  const { user:currentUser } = useAuth();

  const user = isConversation(item)
    ? item?.participants?.find((p) => p?._id !== currentUser?.data?._id)
    : item;
  const isSelected = selectedAgent?._id==item?._id;

  return (
    <button
      key={user?._id}
      onClick={() => sendSocketSeeMessage(item)}
      className={`flex w-full items-center gap-3 rounded-2xl p-3 transition ${
        isSelected ? "bg-blue-600/20" : "hover:bg-white/10"
      }`}
    >
      {user?.avatar && (
        <Image
          src={process.env.NEXT_PUBLIC_API_URL + user?.avatar}
          alt={user?.name}
          width={48}
          height={48}
          className="rounded-full object-cover"
        />
      )}

      <div className="min-w-0 flex-1">
        <div className="flex items-center justify-between">
          <h3 className="truncate font-semibold text-white">{user?.name}</h3>
          {isConversation(item) && item.lastMessage && (
            <>
              <span className="text-xs text-text-primary">
                {formatMessageTime(item.lastMessage.createdAt)}
              </span>

           
            </>
          )}
        </div>

        {(item as Conversation)?.lastMessage?.message && (
          <p className="text-left text-sm text-text-primary">
            {(item as Conversation)?.lastMessage?.message}
          </p>
        )}
      </div>
    </button>
  );
}
