import {
  CheckCircle2,
} from "lucide-react";

interface Props {
  amenities?: string[];
}

export default function PropertyAmenities({
  amenities,
}: Props) {
  return (
    <section className="space-y-5 text-white">
      <h2 className="text-2xl font-semibold">
        Amenities
      </h2>

      <div className="flex flex-wrap gap-3">
        {amenities?.map((item) => (
          <div
            key={item}
            className="flex items-center gap-2 rounded-full border px-4 py-2"
          >
            <CheckCircle2
              size={18}
              className="text-green-500"
            />
            {item}
          </div>
        ))}
      </div>
    </section>
  );
}