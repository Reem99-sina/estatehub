"use client";

import { motion } from "framer-motion";
import { useForm } from "react-hook-form";
import Input from "../ui/input";
import Button from "../ui/button";
import { useBooking } from "@/action/booking";
import { createBooking } from "@/type/booking";

export default function BookingForm({
  id,
  onClose,
}: {
  id: string;
  onClose: () => void;
}) {
  const { mutateAsync } = useBooking();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<createBooking>();

  const onSubmit = async (data: createBooking) => {
    try {
      

      await mutateAsync({ ...data, propertyId: id });
    } catch (error) {
      console.log(error);
    } finally {
      onClose();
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
          <h2 className="text-2xl font-bold text-white">
            Book a Property Visit
          </h2>

          <p className="mt-2 text-sm text-text-primary">
            Select your preferred date and time.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <Input
            label="Date"
            type="date"
            {...register("visitDate", {
              required: "Booking date is required",
            })}
            error={errors.visitDate?.message}
          />

          <Input
            label="Note (Optional)"
            placeholder="Any special request..."
            {...register("note")}
          />

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-xl py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold transition-all duration-300"
          >
            {isSubmitting ? "Booking..." : "Confirm Booking"}
          </Button>
        </form>
      </div>
    </motion.div>
  );
}
