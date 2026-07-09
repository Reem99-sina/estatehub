import { Property } from "./property";
import { User } from "./user";

export type createBooking={
    propertyId: string;
    visitDate: Date;
    note: string;
}

export type createReview={
    property:string, rating:number, comment:string
}

export interface Visit {
  _id: string;
  customer: User;
  property: Property;
  agent: string;
  visitDate: string;
  status: "Pending" | "Approved" | "Completed" | "Cancelled"|"Rejected";
  note: string;
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface Customer {
  _id: string;
  name: string;
  email: string;
  avatar: string;
}