"use client";

import {
  useApprovebooking,
  useBookings,
  useDeletebooking,
} from "@/action/booking";
import CustomModal from "@/components/common/CustomModal";
import DataTable from "@/components/common/table";
import { BookingDetails } from "@/components/properties/bookingDetail";
import Button from "@/components/ui/button";
import { SelectComponent } from "@/components/ui/select";
import { Visit } from "@/type/booking";
import { Column } from "@/type/property";
import clsx from "clsx";
import { Eye, Pencil, Trash2 } from "lucide-react";
import Image from "next/image";
import { useState } from "react";

export default function BookingPage() {
  const { data } = useBookings();

  const { mutateAsync } = useApprovebooking();
  const { mutateAsync: mutateAsyncDelete } = useDeletebooking();
  const [selectedBooking, setSelectedBooking] = useState<Visit | null>(null);
  const [viewBooking, setViewBooking] = useState<Visit | null>(null);
  const [status, setStatus] = useState("");

  const bookingColumns: Column<Visit>[] = [
    {
      key: "property",
      label: "Property",
      render: (_, row) => (
        <div className="flex items-center gap-3">
          <Image
            src={
              row.property.images.length
                ? row.property.images[0].url
                : "/placeholder-property.jpg"
            }
            alt={row.property.title}
            width={50}
            height={50}
            className="rounded-lg object-cover"
          />

          <div>
            <p className="font-medium text-white">{row.property.title}</p>
            <p className="text-xs text-slate-400">{row.property.city}</p>
          </div>
        </div>
      ),
    },

    {
      key: "customer",
      label: "Customer",
      render: (_, row) => (
        <div className="flex items-center gap-2">
          {row?.customer?.avatar && (
            <Image
              src={process.env.NEXT_PUBLIC_API_URL + row?.customer?.avatar}
              alt={row.customer.name}
              width={36}
              height={36}
              className="rounded-full"
            />
          )}

          <div>
            <p>{row.customer.name}</p>
            <p className="text-xs text-slate-400">{row.customer.email}</p>
          </div>
        </div>
      ),
    },

    {
      key: "visitDate",
      label: "Visit Date",
      render: (value) => new Date(String(value)).toLocaleDateString(),
    },

    {
      key: "status",
      label: "Status",
      render: (value) => (
        <span
          className={clsx(
            "rounded-full px-3 py-1 text-xs font-semibold",
            value === "Pending" && "bg-yellow-500/20 text-yellow-400",
            value === "Approved" && "bg-blue-500/20 text-blue-400",
            value === "Completed" && "bg-green-500/20 text-green-400",
            value === "Cancelled" && "bg-red-500/20 text-red-400",
          )}
        >
          {String(value)}
        </span>
      ),
    },

    {
      key: "note",
      label: "Note",
      render: (value) => (
        <span className="line-clamp-2">{String(value || "-")}</span>
      ),
    },

    {
      key: "createdAt",
      label: "Booked At",
      render: (value) => new Date(String(value)).toLocaleDateString(),
    },

    {
      key: "_id",
      label: "Actions",
      render: (_, row) => (
        <div className="flex items-center gap-2">
          <Button
            className="rounded-lg bg-slate-700 p-2 transition hover:bg-slate-600"
            onClick={() => setViewBooking(row)}
          >
            <Eye size={18} className="text-white" />
          </Button>
          <Button
            className="rounded-lg bg-blue-600! p-2! hover:bg-blue-700"
            onClick={() => {
              setSelectedBooking(row);
              setStatus(row.status);
            }}
          >
            <Pencil size={18} className="text-white" />
          </Button>
          <Button
            className="rounded-lg bg-red-600! p-2! hover:bg-red-700"
            onClick={async () => {
              await mutateAsyncDelete({ bookingId: row._id });
            }}
          >
            <Trash2 size={18} className="text-white" />
          </Button>
        </div>
      ),
    },
  ];

  return (
    <div className="flex flex-col gap-2">
      {data?.data && (
        <DataTable<Visit> columns={bookingColumns} data={data?.data} />
      )}
      <CustomModal
        isOpen={!!selectedBooking}
        title="Update Booking Status"
        onClose={() => setSelectedBooking(null)}
      >
        <div className="space-y-4 ">
          <SelectComponent
            label="Status"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
            options={[
              { label: "Pending", value: "Pending" },
              { label: "Approved", value: "Approved" },
              { label: "Completed", value: "Completed" },
              { label: "Cancelled", value: "Cancelled" },
              { label: "Rejected", value: "Rejected" },
            ]}
          />

          <Button
            className="w-full"
            onClick={async () => {
              if (!selectedBooking) return;

              await mutateAsync({
                bookingId: selectedBooking._id,
                data: { status: status },
              });

              setSelectedBooking(null);
            }}
          >
            Save
          </Button>
        </div>
      </CustomModal>
      <CustomModal
        isOpen={!!viewBooking}
        title="Booking Details"
        onClose={() => setViewBooking(null)}
      >
        <>{viewBooking && <BookingDetails booking={viewBooking} />}</>
      </CustomModal>
    </div>
  );
}
