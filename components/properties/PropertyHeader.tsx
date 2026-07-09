import { MapPin, Star } from "lucide-react";

interface Props {
  title?: string;
  address?: string;
  city?: string;
  category?: string;
  purpose?: string;
  averageRating?: number;
}

export default function PropertyHeader({
  title,
  address,
  city,
  category,
  purpose,
  averageRating,
}: Props) {
  return (
    <div className="space-y-3 text-white">
      <h1 className="text-4xl font-bold">{title}</h1>

      <div className="flex flex-wrap items-center gap-4 ">
        <span className="flex items-center gap-1">
          <MapPin size={18} />
          {address}, {city}
        </span>

        <span>{category}</span>

        <span>{purpose}</span>

        <span className="flex items-center gap-1">
          <Star className="fill-yellow-400 text-yellow-400" size={18} />
          {averageRating}
        </span>
      </div>
    </div>
  );
}
