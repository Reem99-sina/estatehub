import { User } from "./user";

export enum NotificationType {
  MESSAGE = "MESSAGE",
  BOOKING = "BOOKING",
  PROPERTY = "PROPERTY",
  SYSTEM = "SYSTEM",
}

export interface NotificationUser {
  _id: string;
  name: string;
  email: string;
  avatar?: string;
}


export interface Notification {
  _id: string;
  user: User;
  title: string;
  body: string;
  type: NotificationType;
  isRead: boolean;
  createdAt: string;
  updatedAt: string;
}