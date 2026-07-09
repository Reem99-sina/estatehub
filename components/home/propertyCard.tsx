"use client";
import { Property } from "@/type/property";
import { Bath, BedDouble, Heart, MapPin, Star } from "lucide-react";
import Image from "next/image";
import Button from "../ui/button";
import { useDeleteFavoriteProperty, useFavoriteProperty } from "@/action/user";
import { useAuth } from "@/hooks/useAuth";
import { useMemo } from "react";
import Link from "next/link";

export function PropertyCard({ property }: { property: Property }) {
  const { mutateAsync } = useFavoriteProperty();
  const { mutateAsync: mutateAsyncDelete } = useDeleteFavoriteProperty();

  const { user } = useAuth();
  const isFavorite = useMemo(() => {
    return user?.favorites
      ?.map((ele: Property) => ele?._id)
      ?.includes(property._id);
  }, [user?.favorites, property._id]);
  const handleFavoriteClick = async () => {
    try {
      if (isFavorite) {
        await mutateAsyncDelete({ propertyId: property._id });
      } else {
        await mutateAsync({ propertyId: property._id });
      }
    } catch (error) {
      console.log("Error favoriting property:", error);
    }
  };

  return (
    <div className="group overflow-hidden rounded-3xl bg-white/10 backdrop-blur-xl border border-white/10">
      <div className="relative overflow-hidden">
        <Image
          src={"/apartmet.png"}
          alt={property.title}
          width={600}
          height={400}
          className="h-72 w-full object-cover transition duration-500 group-hover:scale-110"
        />

        <Button
          onClick={handleFavoriteClick}
          className="absolute right-4 top-4 flex h-11 w-11 p-0! items-center justify-center rounded-full backdrop-blur transition-all hover:scale-110 hover:bg-blue-500 hover:text-white"
        >
          {isFavorite ? (
            <Heart size={20} fill="currentColor" />
          ) : (
            <Heart size={20} />
          )}
        </Button>
      </div>

      <div className="p-6">
        <div className="flex items-center justify-between">
          <span className="rounded-full bg-blue-600 px-3 py-1 text-xs font-semibold text-white">
            {property.purpose}
          </span>

          {property.featured && (
            <span className="rounded-full bg-amber-500 px-3 py-1 text-xs font-semibold text-white">
              Featured
            </span>
          )}
        </div>

        <h3 className="mt-4 text-2xl font-bold text-white">
          {" "}
          <Link
            href={`/properties/${property._id}`}
            className="hover:text-blue-500 transition"
          >
            {property.title}
          </Link>
        </h3>

        <div className="mt-2 flex items-center gap-2 text-gray-400">
          <MapPin size={18} />
          {property.address}, {property.city}
        </div>

        <h2 className="mt-5 text-3xl font-bold text-blue-500">
          ${property.price.toLocaleString()}
        </h2>

        <div className="mt-6 grid grid-cols-3 gap-4 text-text-primary">
          <div className="flex items-center gap-2">
            <BedDouble size={18} />
            {property.bedrooms} Beds
          </div>

          <div className="flex items-center gap-2">
            <Bath size={18} />
            {property.bathrooms} Baths
          </div>

          <div>{property.area} m²</div>
        </div>

        <div className="mt-5 flex items-center justify-between">
          <span className="rounded-full bg-white/10 px-3 py-1 text-sm text-white">
            {property.category.name}
          </span>
          <div className="flex flex-wrap gap-2 items-center">
            {property.amenities.slice(0, 3).map((item) => (
              <span
                key={item}
                className="rounded-full bg-white/5 border border-white/10 px-3 py-1 text-xs text-text-primary"
              >
                {item}
              </span>
            ))}
          </div>
          <div className="text-yellow-400 flex items-center gap-3">
            <Star />
            <p>{property.averageRating}</p>{" "}
          </div>
        </div>
      </div>
    </div>
  );
}
