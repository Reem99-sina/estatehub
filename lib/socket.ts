import { io, Socket } from "socket.io-client";

let socket: Socket;

export const connectSocket = (userId: string) => {
  socket = io(process.env.NEXT_PUBLIC_API_URL!, {
    query: {
      userId,
    },
    withCredentials: true,
  });

  return socket;
};

export const getSocket = () => socket;