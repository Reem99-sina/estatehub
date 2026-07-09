import { Property } from "@/type/property";
import Button from "../ui/button";
import { SelectComponent } from "../ui/select";
import Input from "../ui/input";
import { useEffect, useMemo, useState } from "react";
import { SubmitHandler, useForm } from "react-hook-form";
import { PropertyFormValues, propertySchema } from "@/validation/propertyEdit";
import { zodResolver } from "@hookform/resolvers/zod";
import { Textarea } from "../ui/textarea";
import {
  useAddProperty,
  useEditProperty,
  useGetLatAndLng,
} from "@/action/admin";
import { useCategoryProperties } from "@/action/properties";
import dynamic from "next/dynamic";

const LocationPicker = dynamic(() => import("@/components/ui/LocationPicker"), {
  ssr: false,
});

export function EditProperty({
  property,
  onClose,
  editOrAdd,
}: {
  property: Property | null;
  onClose: () => void;
  editOrAdd: "edit" | "add";
}) {
  const {
    register,
    handleSubmit,
    setValue,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<PropertyFormValues>({
    resolver: zodResolver(propertySchema),
    defaultValues:
      editOrAdd === "edit" && property
        ? {
            ...property,
            location: {
              lat: property.location?.coordinates[1],
              lng: property?.location?.coordinates[0],
            },
            category: property.category._id,
          }
        : {
            location: {
              lat: 31.0124,
              lng: 31.0124,
            },
          },
  });

  const location = watch("location");
  const city = watch("city");
  const address = watch("address");

  const { data } = useCategoryProperties();
  const { mutateAsync } = useEditProperty();

  const query = useMemo(
    () => encodeURIComponent(`${address}, ${city}`),
    [address, city],
  );

  const { data: dataLat } = useGetLatAndLng({ query: query });

  const { mutateAsync: mutateAsyncAdd } = useAddProperty();

  const [images, setImages] = useState<File[]>([]);

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;

    setImages(Array.from(e.target.files));
  };

  const onSubmit: SubmitHandler<PropertyFormValues> = async (
    values: PropertyFormValues,
  ) => {
    const formData = new FormData();

    Object.entries(values).forEach(([key, value]) => {
      if (typeof value === "object" && value !== null) {
        formData.append(key, JSON.stringify(value));
      } else {
        formData.append(key, String(value));
      }
    });

    images.forEach((image) => {
      formData.append("images", image);
    });

    if (editOrAdd == "edit") {
      await mutateAsync({ propertyId: property?._id, data: formData });
    } else {
      await mutateAsyncAdd({ data: formData });
    }
    onClose();
  };
  useEffect(() => {
    if (!dataLat?.data?.length) return;

    setValue(
      "location",
      {
        lat: Number(dataLat?.data[0]?.lat),
        lng: Number(dataLat?.data[0]?.lon),
      },
      {
        shouldDirty: true,
        shouldValidate: true,
      },
    );
  }, [dataLat, setValue]);

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      className="space-y-4  rounded-2xl bg-white/10 dark:bg-black/30 backdrop-blur-xl shadow-2xl  p-8 max-h-[80vh] overflow-y-auto "
    >
      <section className="space-y-2">
        <h2 className="text-xl font-semibold text-white">Basic Information</h2>
        <Input
          {...register("title")}
          placeholder="Property title"
          error={errors?.title?.message}
        />

        <Textarea
          {...register("description")}
          placeholder="Property description"
          error={errors?.description?.message}
        />
      </section>

      {/* Price */}
      <section className="grid gap-4 md:grid-cols-2">
        <Input
          type="number"
          {...register("price")}
          error={errors?.price?.message}
          label="price"
        />
        <Input
          type="number"
          {...register("area")}
          error={errors?.area?.message}
          placeholder="Area (m²)"
          label="Area (m²)"
        />
      </section>

      <section className="grid gap-4 md:grid-cols-2">
        <Input
          label="City"
          {...register("city")}
          error={errors.city?.message}
        />

        <Input
          label="Address"
          {...register("address")}
          error={errors.address?.message}
        />
      </section>

      <section className="grid gap-4 md:grid-cols-4">
        <Input
          type="number"
          label="Bedrooms"
          {...register("bedrooms")}
          error={errors.bedrooms?.message}
        />

        <Input
          type="number"
          label="Bathrooms"
          {...register("bathrooms")}
          error={errors.bathrooms?.message}
        />

        <Input
          type="number"
          label="Year Built"
          {...register("yearBuilt")}
          error={errors.yearBuilt?.message}
        />
      </section>
      {location && (
        <section>
          <LocationPicker
            value={{
              lat: location.lat as number,
              lng: location.lng as number,
            }}
            onChange={(latlng) =>
              setValue(
                "location",
                {
                  lat: latlng.lat,
                  lng: latlng.lng,
                },
                {
                  shouldValidate: true,
                  shouldDirty: true,
                },
              )
            }
          />
          {errors.location && (
            <p className="text-sm text-red-500">{errors.location.message}</p>
          )}
        </section>
      )}
      <section className="grid gap-4 md:grid-cols-3">
        <SelectComponent
          label="Purpose"
          {...register("purpose")}
          options={[
            { label: "Sale", value: "Sale" },
            { label: "Rent", value: "Rent" },
          ]}
        />

        <SelectComponent
          label="Status"
          {...register("status")}
          options={[
            { label: "Available", value: "Available" },
            { label: "Sold", value: "Sold" },
            { label: "Rented", value: "Rented" },
          ]}
        />
        <SelectComponent
          label="Category"
          {...register("category")}
          options={
            data?.data?.map((category) => ({
              label: category.name,
              value: category._id.toString(),
            })) || []
          }
          name="category"
        />
      </section>

      <section>
        <input
          multiple
          type="file"
          accept="image/*"
          onChange={handleImageChange}
        />
      </section>

      <Button type="submit" disabled={isSubmitting} className="w-full">
        Save Changes
      </Button>
    </form>
  );
}
