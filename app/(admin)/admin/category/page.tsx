"use client";

import {
  useCategory,
  useCreateCategory,
  useDeleteCategory,
  useUpdateCategory,
} from "@/action/category";
import CustomModal from "@/components/common/CustomModal";
import DataTable from "@/components/common/table";
import Button from "@/components/ui/button";
import Input from "@/components/ui/input";
import { Category, Column } from "@/type/property";
import { Pencil, Trash2 } from "lucide-react";
import { useState } from "react";

export default function MessagePage() {
  const { data } = useCategory();

  const { mutateAsync: createCategory } = useCreateCategory();
  const { mutateAsync: updateCategory } = useUpdateCategory();
  const { mutateAsync: deleteCategory } = useDeleteCategory();
  const [categoryEdit, setCategoryEdit] = useState<Category | null>(null);
  const [categoryNameAdd, setCategoryNameAdd] = useState("");

  const Columns: Column<Category>[] = [
    {
      key: "name",
      label: "Property Type",
      render: (value) => (
        <span className="font-medium text-white">{String(value)}</span>
      ),
    },

    {
      key: "createdAt",
      label: "Created At",
      render: (value) => new Date(String(value)).toLocaleDateString(),
    },

    {
      key: "updatedAt",
      label: "Updated At",
      render: (value) => new Date(String(value)).toLocaleDateString(),
    },

    {
      key: "_id",
      label: "Actions",
      render: (_, row) => (
        <div className="flex items-center gap-2">
          <Button
            className="rounded-lg bg-blue-600! p-2! hover:bg-blue-700"
            onClick={() => {
              setCategoryEdit(row);
            }}
          >
            <Pencil size={18} className="text-white" />
          </Button>

          <Button
            className="rounded-lg bg-red-600! p-2! hover:bg-red-700"
            onClick={async () => {
              await deleteCategory({
                categoryId: row?._id,
              });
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
      <div className="flex items-center justify-between mb-6">
        <h1 className="text-2xl font-semibold text-white">Categories</h1>

        <Button
          className="bg-green-600 hover:bg-green-700"
          onClick={() => {
            // Open Create Modal
            setCategoryNameAdd("new");
          }}
        >
          Add Category
        </Button>
      </div>
      {data?.data && (
        <DataTable<Category> columns={Columns} data={data?.data} />
      )}
      <CustomModal
        isOpen={!!categoryEdit}
        title="Update category "
        onClose={() => setCategoryEdit(null)}
      >
        <div className="space-y-4 ">
          <Input
            label="Name"
            value={categoryEdit?.name}
            onChange={(e) => {
              const value = e.target.value;
              setCategoryEdit((prev) => {
                if (!prev) return null;

                return {
                  ...prev,
                  name: value,
                };
              });
            }}
          />

          <Button
            className="w-full"
            onClick={async () => {
              if (!categoryEdit) return;

              await updateCategory({
                categoryId: categoryEdit?._id,
                data: { name: categoryEdit?.name },
              });

              setCategoryEdit(null);
            }}
          >
            Save
          </Button>
        </div>
      </CustomModal>
      <CustomModal
        isOpen={!!categoryNameAdd}
        title="Add category "
        onClose={() => setCategoryNameAdd("")}
      >
        <div className="space-y-4 ">
          <Input
            label="Name"
            value={categoryEdit?.name}
            onChange={(e) => {
              const value = e.target.value;
              setCategoryNameAdd(value);
            }}
          />

          <Button
            className="w-full"
            onClick={async () => {
              if (!categoryNameAdd) return;

              await createCategory({
                name: categoryNameAdd,
              });

              setCategoryNameAdd("");
            }}
          >
            Save
          </Button>
        </div>
      </CustomModal>
    </div>
  );
}
