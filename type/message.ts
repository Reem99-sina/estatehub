import { User } from "./user";

export interface IMessage {
  _id: string;
  message: string;
  isRead: boolean;
  createdAt: string;
  updatedAt: string;
  __v: number;
  property: any | null; // Replace `any` with an interface if you know the property structure
  sender: User;
  receiver: User;
}


export interface sendMessageRequest{
    receiver:string, property?:string, message:string
}

export interface ConversationResponse {
  success: boolean;
  conversations: Conversation[];
}

export interface Conversation {
  _id?:string
  lastMessage: Message|null;
  messages: Message[];
  sender?: User;
  receiver?: User;
  participants?:User[];
  lastMessageText?:string;
  lastMessageAt?:Date|null
}

export interface Message {
  _id: string;
  sender: User;
  receiver: User;
  property?: string;
  message: string;
  isRead: boolean;
  createdAt: string;
  updatedAt: string;
  conversationKey: string;
  __v: number;
}

export interface ChatListItem {
  id: string;
  user: User;
  lastMessage?: string;
  lastMessageTime?: string;
  conversation?: Conversation;
}