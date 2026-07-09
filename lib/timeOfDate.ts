export const formatMessageTime = (date: string) => {
  const messageDate = new Date(date);
  const now = new Date();

  const isToday = messageDate.toDateString() === now.toDateString();

  const yesterday = new Date(now);
  yesterday.setDate(now.getDate() - 1);

  const isYesterday =
    messageDate.toDateString() === yesterday.toDateString();

  const time = messageDate.toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

  if (isToday) {
    return time;
  }

  if (isYesterday) {
    return `Yesterday ${time}`;
  }

  return `${messageDate.toLocaleDateString([], {
    month: "short",
    day: "numeric",
  })} ${time}`;
};