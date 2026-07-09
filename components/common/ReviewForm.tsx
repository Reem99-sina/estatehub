"use client";

import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import Button from "../ui/button";
import { useAddReview } from "@/action/review";
import { createReview } from "@/type/booking";
import { SelectComponent } from "../ui/select";
const options = [
  {
    label: "⭐⭐⭐⭐⭐ Excellent",
    value: "5",
  },
  {
    label: "⭐⭐⭐⭐ Very Good",
    value: "4",
  },
  {
    label: "⭐⭐⭐ Good",
    value: "3",
  },
  {
    label: "⭐⭐ Fair",
    value: "2",
  },
  {
    label: "⭐ Poor",
    value: "1",
  },
];
export default function ReviewForm({
  id,
  onClose,
}: {
  id: string;
  onClose: () => void;
}) {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<createReview>();

  const { mutateAsync } = useAddReview();

  const onSubmit = async (data: createReview) => {
    
    try {
      await mutateAsync({...data,rating:Number(data?.rating),property:id});
    } catch (error) {
      console.log(error);
    }finally{
        onClose()
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.98 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.4,
        ease: "easeOut",
      }}
    >
      <div className="rounded-3xl border border-white/20 bg-white/10 dark:bg-black/30 backdrop-blur-xl shadow-xl p-6">
        <div className="mb-6 text-center">
          <h2 className="text-2xl font-bold text-white">Leave a Review</h2>

          <p className="mt-2 text-sm text-text-primary">
            Share your experience to help others.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <SelectComponent
              label="Rating"
              {...register("rating", {
                required: "Please select a rating",
              })}
              className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white backdrop-blur-md outline-none focus:border-blue-500"
              options={options}
              
            />
        

            {errors.rating && (
              <p className="mt-1 text-sm text-red-400">
                {errors.rating.message}
              </p>
            )}
          </div>

          <div>
            <label className="mb-2 block text-sm font-medium text-white">
              Review
            </label>

            <textarea
              rows={5}
              placeholder="Write your review..."
              {...register("comment", {
                required: "Review is required",
                minLength: {
                  value: 5,
                  message: "Review must be at least 5 characters",
                },
              })}
              className="w-full rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-white placeholder:text-gray-400 backdrop-blur-md outline-none focus:border-blue-500"
            />

            {errors.comment && (
              <p className="mt-1 text-sm text-red-400">
                {errors.comment.message}
              </p>
            )}
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-xl py-3 bg-green-600 hover:bg-green-700 text-white font-semibold transition-all duration-300"
          >
            {isSubmitting ? "Submitting..." : "Submit Review"}
          </Button>
        </form>
      </div>
    </motion.div>
  );
}
