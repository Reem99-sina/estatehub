import { ReactNode } from "react";

export type Column<T> = {
  key: keyof T;
  label: string;
  render?: (value: T[keyof T], row: T) => ReactNode;
};

export interface PropertiesResponse<T> {
  success: boolean;
  data: T[];
  page: number;
  pages: number;
  total: number;
}

export interface MainResponse<T> {
  success: boolean;
  data: T;

}

export interface Property {
  _id: string;
  title: string;
  description: string;
  purpose: "Sale" | "Rent";
  status: string;
  price: number;
  area: number;
  bedrooms: number;
  bathrooms: number;
  yearBuilt: number;
  address: string;
  city: string;
  amenities: string[];
  category: Category;
  owner: Owner;
  location: Location;
  images: PropertyImage[];
  priceHistory: PriceHistory[];
  averageRating: number;
  totalReviews: number;
  favoritesCount: number;
  bookingsCount: number;
  viewsCount: number;
  featured: boolean;
  isApproved: boolean;
  embedding: unknown[];
  createdAt: string;
  updatedAt: string;
  __v: number;
}

export interface Category {
  _id: string;
  name: string;
    createdAt?: string;
  updatedAt?: string;
  __v?: number;
}

export interface Owner {
  _id: string;
  name: string;
  avatar: string;
}

export interface Location {
  type: "Point";
  coordinates: [number, number];
}

export interface PropertyImage {
  _id?: string;
  url: string;
  public_id?: string;
}

export interface PriceHistory {
  _id?: string;
  price: number;
  date: string;
}

export interface PropertiesParams {
  city?: string;
  purpose?: string;
  category?: string;
  status?: string;
  owner?: string;
  featured?: boolean;
  bedrooms?: number;
  bathrooms?: number;
  minPrice?: number;
  maxPrice?: number;
  minArea?: number;
  maxArea?: number;
  minRating?: number;
  amenities?: string[];
  page?: number;
  limit?: number;
  sort?:
    | "newest"
    | "oldest"
    | "price_asc"
    | "price_desc"
    | "most_viewed"
    | "highest_rated";
}