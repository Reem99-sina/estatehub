"use client";
import { usePropertiesById, useReviewProperty } from "@/action/properties";
import PropertyStats from "./PropertyStats";
import PropertyAmenities from "./PropertyAmenities";
import PropertyDescription from "./PropertyDescription";
import PropertyHighlights from "./PropertyHighlights";
import PropertyHeader from "./PropertyHeader";
import PropertyOwner from "./PropertyOwner";
import PropertyGallery from "./gallery";
import PropertyBookingCard from "./PropertyBookingCard";
import CustomModal from "../common/CustomModal";
import { useModal } from "@/hooks/useModal";
import BookingForm from "../common/bookingForm";
import ReviewForm from "../common/ReviewForm";
import { useEffect } from "react";

export function PropertyDetail({ id,admin }: { id: string,admin:boolean }) {
  const { data } = usePropertiesById({ id: id });
  const { mutateAsync } = useReviewProperty();
  const property = data?.data;
  const { modalType, setModalType } = useModal();
  const reviewProperty = async () => {
    await mutateAsync({ propertyId: id });
  };
  useEffect(() => {
    reviewProperty();
  }, []);
  return (
    <>
      <div className="mt-10 rounded-3xl border border-white/20 bg-white/10 dark:bg-black/30 backdrop-blur-xl shadow-2xl  p-4 lg:p-5 relative -z-1">
        <div className="flex justify-around w-full gap-7 flex-wrap items-stretch relative">
          {property?.images && (
            <div className="  h-full relative xl:sticky  top-0  xl:top-24">
              <PropertyGallery
                images={property?.images?.map((ele) => ele?.url)}
              />
            </div>
          )}
          <div className="space-y-10 lg:space-y-4">
            <PropertyHeader
              address={property?.address}
              averageRating={property?.averageRating}
              category={property?.category?.name}
              city={property?.city}
              purpose={property?.purpose}
              title={property?.title}
            />
            <PropertyDescription description={property?.description} />

            <PropertyAmenities amenities={property?.amenities} />
            <PropertyOwner owner={property?.owner} />
            <PropertyHighlights
              bathrooms={property?.bathrooms}
              area={property?.area}
              bedrooms={property?.bedrooms}
              yearBuilt={property?.yearBuilt}
            />

            <PropertyStats
              favorites={property?.favoritesCount}
              reviews={property?.totalReviews}
              bookings={property?.bookingsCount}
              views={property?.viewsCount}
            />
            <div>
              <div className="sticky top-24">
                <PropertyBookingCard property={property} admin={admin} />
              </div>
            </div>
          </div>
        </div>
      </div>
      <CustomModal
        isOpen={modalType !== null}
        title={modalType === "booking" ? "Book Now" : "Write a Review"}
        onClose={() => setModalType(null)}
      >
        <>
          {modalType === "booking" && (
            <BookingForm id={id} onClose={() => setModalType(null)} />
          )}
          {modalType === "review" && (
            <ReviewForm id={id} onClose={() => setModalType(null)} />
          )}
        </>
      </CustomModal>
    </>
  );
}
