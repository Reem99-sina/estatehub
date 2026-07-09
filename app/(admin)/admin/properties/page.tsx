"use client";
import { useApproveProperty, useGetProperties } from "@/action/admin";
import DataTable from "@/components/common/table";
import { FilterComponent } from "@/components/ui/filter";
import { useFilter } from "@/hooks/useFilter";
import { Column, Property } from "@/type/property";
import { BathIcon, BedIcon, Check, Eye, Pencil, X } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import clsx from "clsx";
import CustomModal from "@/components/common/CustomModal";
import { useState } from "react";
import Button from "@/components/ui/button";
import { EditProperty } from "@/components/properties/editProperty";

export default function AdminProperties() {
  const { filters } = useFilter();
  const { data } = useGetProperties(filters);
  const { mutateAsync } = useApproveProperty();
  const [property, setProperty] = useState<Property | null>(null);
  const [open, setOpen] = useState(false);
  const propertyColumns: Column<Property>[] = [
    {
      key: "title",
      label: "Property",
      render: (_, row) => (
        <div className="flex items-center gap-3">
          <Image
            src={
              row.images.length
                ? row.images[0]?.url
                : "/placeholder-property.jpg"
            }
            alt={row.title}
            width={50}
            height={50}
            className="rounded-lg object-cover"
          />

          <div>
            <p className="font-medium text-white">{row.title}</p>
            <p className="text-xs text-slate-400">{row.category.name}</p>
          </div>
        </div>
      ),
    },

    {
      key: "owner",
      label: "Owner",
      render: (_, row) => (
        <div className="flex items-center gap-2">
          <Image
            src={process.env.NEXT_PUBLIC_API_URL + row.owner.avatar}
            alt={row.owner.name}
            width={36}
            height={36}
            className="rounded-full"
          />

          <span>{row.owner.name}</span>
        </div>
      ),
    },

    {
      key: "price",
      label: "Price",
      render: (value) => `$${Number(value).toLocaleString()}`,
    },

    {
      key: "city",
      label: "Location",
      render: (_, row) => (
        <div>
          <p>{row.city}</p>
          <p className="text-xs text-slate-400">{row.address}</p>
        </div>
      ),
    },

    {
      key: "bedrooms",
      label: "Rooms",
      render: (_, row) => (
        <div className="flex items-center gap-1">
          <BedIcon /> {row.bedrooms} <BathIcon /> {row.bathrooms}
        </div>
      ),
    },

    {
      key: "status",
      label: "Status",
      render: (value) => (
        <span
          className={`rounded-full px-3 py-1 text-xs font-semibold ${
            value === "Available"
              ? "bg-green-500/20 text-green-400"
              : "bg-red-500/20 text-red-400"
          }`}
        >
          {String(value)}
        </span>
      ),
    },

    {
      key: "purpose",
      label: "Purpose",
    },

    {
      key: "viewsCount",
      label: "Views",
    },

    {
      key: "createdAt",
      label: "Created",
      render: (value) => new Date(String(value)).toLocaleDateString(),
    },
    {
      key: "_id",
      label: "Actions",
      render: (_, row) => (
        <div className="flex items-center gap-2">
          {/* View */}
          <Link
            href={`/admin/properties/${row._id}`}
            className="rounded-lg bg-slate-700 p-2 transition hover:bg-slate-600"
            title="View Property"
          >
            <Eye size={18} className="text-white" />
          </Link>

          {/* Edit */}
          <Button
            className="rounded-lg bg-blue-600! p-2! transition hover:bg-blue-700"
            onClick={() => {
              setProperty(row);
            }}
          >
            <Pencil size={18} className="text-white" />
          </Button>

          <button
            onClick={async () =>
              await mutateAsync({
                propertyId: row._id,
              })
            }
            className={clsx(
              !row?.isApproved
                ? "bg-red-600 hover:bg-red-700"
                : " bg-green-600  hover:bg-green-700",
              "p-2 transition rounded-lg",
            )}
            title="Approve Property"
          >
            {row?.isApproved ? (
              <Check size={18} className="text-white" />
            ) : (
              <X size={18} className="text-white" />
            )}
          </button>
        </div>
      ),
    },
  ];
  return (
    <div className="flex flex-col gap-2">
      <FilterComponent />
      <div className="flex items-center justify-end">
        <Button onClick={() => setOpen(!open)} className="w-auto">
          Add Property
        </Button>
      </div>{" "}
      {data?.data && (
        <DataTable<Property> columns={propertyColumns} data={data?.data} />
      )}
      <CustomModal
        isOpen={Boolean(property)}
        title={"Edit Property"}
        onClose={() => setProperty(null)}
      >
        <EditProperty
          property={property}
          onClose={() => setProperty(null)}
          editOrAdd="edit"
        />
      </CustomModal>
      <CustomModal
        isOpen={open}
        title={"Add Property"}
        onClose={() => setOpen(false)}
      >
        <EditProperty
          property={null}
          onClose={() => setOpen(false)}
          editOrAdd="add"
        />
      </CustomModal>
    </div>
  );
}
