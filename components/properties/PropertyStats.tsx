import {
  Heart,
  Eye,
  Calendar,
  MessageSquare,
} from "lucide-react";

interface Props {
  favorites?: number;
  reviews?: number;
  bookings?: number;
  views?: number;
}

export default function PropertyStats({
  favorites,
  reviews,
  bookings,
  views,
}: Props) {
  const stats = [
    {
      icon: <Heart />,
      label: "Favorites",
      value: favorites,
    },
    {
      icon: <MessageSquare />,
      label: "Reviews",
      value: reviews,
    },
    {
      icon: <Calendar />,
      label: "Bookings",
      value: bookings,
    },
    {
      icon: <Eye />,
      label: "Views",
      value: views,
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-5 text-white">
      {stats.map((item) => (
        <div
          key={item.label}
          className="rounded-xl  p-5 text-center"
        >
          <div className="flex justify-center mb-2">
            {item.icon}
          </div>

          <div className="text-2xl font-bold">
            {item.value}
          </div>

          <div className="text-muted-foreground">
            {item.label}
          </div>
        </div>
      ))}
    </div>
  );
}