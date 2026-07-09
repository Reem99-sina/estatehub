"use client";
import { useCategoryProperties } from "@/action/properties";
import Input from "./input";
import { SelectComponent } from "./select";
import Button from "./button";
import { useFilter } from "@/hooks/useFilter";
export function FilterComponent() {
  const { data } = useCategoryProperties();
  const { filters, setFilters } = useFilter();
  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>,
  ) => {
    setFilters({ ...filters, [e.target.name]: e.target.value });
  };

  return (
    <div className="mt-10 rounded-3xl border border-white/20 bg-white/10 dark:bg-black/30 backdrop-blur-xl shadow-2xl  p-4 lg:p-5 relative z-1- ">
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-4 items-center">
        {/* Search */}
        <div className="lg:col-span-2">
          <Input
            label="Location"
            type="text"
            placeholder="Search by city..."
            className="w-full rounded-xl border border-gray-200 px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 transition"
            name="city"
            value={filters.city}
            onChange={handleInputChange}
          />
        </div>

        {/* Purpose */}
        <div>
          <SelectComponent
            label="Purpose"
            options={[
              { label: "All", value: "" },
              { label: "Sale", value: "Sale" },
              { label: "Rent", value: "Rent" },
            ]}
            name="purpose"
            value={filters.purpose}
            onChange={handleInputChange}
          />
        </div>

        {/* Category */}
        <div>
          <SelectComponent
            label="Category"
            options={
              data?.data?.map((category) => ({
                label: category.name,
                value: category._id.toString(),
              })) || []
            }
            name="category"
            value={filters.category}
            onChange={handleInputChange}
          />
        </div>

        {/* Button */}
        <div className="flex items-end h-full">
          <Button
            onClick={() => {
              setFilters({
                city: "",
                purpose: "",
                category: "",
                sort: "newest",
              });
            }}
            className="w-full rounded-xl bg-blue-600 hover:bg-blue-700 text-white py-3 font-semibold transition"
          >
            Clear
          </Button>
        </div>
      </div>
    </div>
  );
}
