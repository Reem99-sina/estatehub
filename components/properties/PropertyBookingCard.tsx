"use client";

import { CalendarDays, Heart, MessageCircle, Star } from "lucide-react";

import Button from "../ui/button";
import { useModal } from "@/hooks/useModal";

interface PropertyBookingCardProps {
  property?: {
    price: number;
    purpose: string;
    status: string;
    averageRating: number;
    totalReviews: number;
    favoritesCount: number;
  };
  admin: boolean;
}

export default function PropertyBookingCard({
  property,
  admin,
}: PropertyBookingCardProps) {
  const { setModalType } = useModal();
  return (
    <>
      <div className="rounded-3xl border border-border bg-card p-6 shadow-xl text-white">
        {/* Price */}
        <div className="flex items-end justify-between">
          <div>
            <h2 className="text-3xl font-bold text-primary">
              EGP {property?.price.toLocaleString()}
            </h2>

            <p className="text-sm text-muted-foreground">
              {property?.purpose === "Rent" ? "/ month" : "For Sale"}
            </p>
          </div>

          <span
            className={`rounded-full px-3 py-1 text-sm font-medium ${
              property?.status === "Available"
                ? "bg-green-100 text-green-700"
                : "bg-red-100 text-red-700"
            }`}
          >
            {property?.status}
          </span>
        </div>

        {/* Rating */}
        <div className="mt-6 flex items-center justify-between border-y py-4">
          <div className="flex items-center gap-2">
            <Star className="fill-yellow-400 text-yellow-400" size={18} />
            <span className="font-semibold">
              {property?.averageRating || 0}
            </span>

            <span className="text-sm text-muted-foreground">
              ({property?.totalReviews} Reviews)
            </span>
          </div>

          <div className="flex items-center gap-2">
            <Heart className="text-red-500" size={18} />

            <span>{property?.favoritesCount}</span>
          </div>
        </div>

        {/* Features */}
        <div className="mt-6 space-y-3">
          <div className="flex items-center justify-between text-sm">
            <span>Availability</span>
            <span className="font-medium">{property?.status}</span>
          </div>

          <div className="flex items-center justify-between text-sm">
            <span>Purpose</span>
            <span className="font-medium">{property?.purpose}</span>
          </div>
        </div>

        {/* Buttons */}
        {!admin && (
          <div className="mt-8 space-y-3 text-white">
            <Button
              onClick={() => setModalType("booking")}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-primary py-3 font-semibold text-primary-foreground transition hover:opacity-90"
            >
              <CalendarDays size={18} />
              {property?.purpose === "Rent" ? "Book Now" : "Request Viewing"}
            </Button>

            <Button
              onClick={() => setModalType("review")}
              className="flex w-full items-center justify-center gap-2 rounded-xl border py-3 font-semibold transition hover:bg-muted"
            >
              <MessageCircle size={18} />
              Contact Agent
            </Button>
          </div>
        )}

        {/* Footer */}
        <div className="mt-6 rounded-xl bg-muted p-4 text-center text-sm text-white">
          No payment required now.
          <br />
          Contact the agent to continue.
        </div>
      </div>
    </>
  );
}
