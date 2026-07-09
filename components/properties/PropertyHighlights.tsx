import {
  BedDouble,
  Bath,
  Ruler,
  CalendarDays,
} from "lucide-react";

interface Props {
  bedrooms?: number;
  bathrooms?: number;
  area?: number;
  yearBuilt?: number;
}

export default function PropertyHighlights({
  bedrooms,
  bathrooms,
  area,
  yearBuilt,
}: Props) {
  const items = [
    {
      icon: <BedDouble size={26} />,
      label: "Bedrooms",
      value: bedrooms,
    },
    {
      icon: <Bath size={26} />,
      label: "Bathrooms",
      value: bathrooms,
    },
    {
      icon: <Ruler size={26} />,
      label: "Area",
      value: `${area} m²`,
    },
    {
      icon: <CalendarDays size={26} />,
      label: "Built",
      value: yearBuilt,
    },
  ];

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-5">
      {items.map((item) => (
        <div
          key={item.label}
          className="rounded-xl  border-white text-white bg-card  flex flex-col items-center"
        >
          {item.icon}

          <span className="mt-2 text-lg font-semibold">
            {item.value}
          </span>

          <span className="text-white text-sm">
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
}