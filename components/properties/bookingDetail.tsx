import Image from "next/image";
import { Visit } from "@/type/booking";

export function BookingDetails({ booking }: { booking: Visit }) {
  return (
    <div className="space-y-6 text-white">
      {/* Property */}
      <div className="flex gap-4">
        <Image
          src={
            booking.property.images.length
              ? booking.property.images[0].url
              : "/placeholder-property.jpg"
          }
          alt={booking.property.title}
          width={120}
          height={120}
          className="rounded-xl object-cover"
        />

        <div>
          <h2 className="text-xl font-semibold">{booking.property.title}</h2>

          <p className="text-slate-400">
            {booking.property.city}, {booking.property.address}
          </p>

          <p className="mt-2 font-medium text-green-400">
            ${booking.property.price.toLocaleString()}
          </p>
        </div>
      </div>

      {/* Customer */}
      <div className="rounded-lg border border-slate-700 p-4">
        <h3 className="mb-3 text-lg font-semibold">Customer Information</h3>

        <div className="flex items-center gap-3">
          {booking.customer.avatar && (
            <Image
              src={process.env.NEXT_PUBLIC_API_URL + booking.customer.avatar}
              alt={booking.customer.name}
              width={50}
              height={50}
              className="rounded-full"
            />
          )}
          <div>
            <p>{booking.customer.name}</p>
            <p className="text-sm text-slate-400">{booking.customer.email}</p>
          </div>
        </div>
      </div>

      {/* Booking Details */}
      <div className="grid grid-cols-2 gap-4 rounded-lg border border-slate-700 p-4">
        <div>
          <p className="text-sm text-slate-400">Visit Date</p>
          <p>{new Date(booking.visitDate).toLocaleDateString()}</p>
        </div>

        <div>
          <p className="text-sm text-slate-400">Status</p>
          <p>{booking.status}</p>
        </div>

        <div>
          <p className="text-sm text-slate-400">Booked At</p>
          <p>{new Date(booking.createdAt).toLocaleString()}</p>
        </div>

        <div>
          <p className="text-sm text-slate-400">Agent</p>
          <p>{booking.agent}</p>
        </div>
      </div>

      {/* Note */}
      <div className="rounded-lg border border-slate-700 p-4">
        <h3 className="mb-2 text-lg font-semibold">Note</h3>

        <p className="text-slate-300">{booking.note || "No notes provided."}</p>
      </div>
    </div>
  );
}
