"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import Button from "../ui/button";
import Input from "../ui/input";
import { RegisterFormProps } from "@/type/navbar";
import Image from "next/image";
import { useRegister } from "@/action/user";

export function RegisterForm() {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<RegisterFormProps>();
  const { mutateAsync } = useRegister();
  const avatar = watch("avatar");

  const onSubmit = async (data: RegisterFormProps) => {
     try {
      await mutateAsync(data)
    } catch (error) {
      console.log("Error occurred while registering user:", error);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6 }}
      className="min-h-[calc(100vh-80px)] flex items-center justify-center px-4 py-10 z-0"
    >
      <div className="w-full max-w-lg rounded-3xl border border-white/20 bg-white/10 dark:bg-black/30 backdrop-blur-xl shadow-2xl p-8">
        {/* Heading */}

        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl font-bold text-white">Create Account</h1>

          <p className="mt-2 text-sm text-gray-200">
            Join EstateHub and start finding your dream home.
          </p>
        </motion.div>

        <motion.form
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-5"
          initial="hidden"
          animate="show"
          variants={{
            hidden: {},
            show: {
              transition: {
                staggerChildren: 0.1,
              },
            },
          }}
        >
          <motion.div
            variants={{
              hidden: { opacity: 0, x: -20 },
              show: { opacity: 1, x: 0 },
            }}
          >
            <label className="block font-bold text-text-custom mb-2">
              Profile Picture
            </label>

            <div className="flex items-center gap-4">
              <div className="h-20 w-40 rounded-full border-2 border-dashed border-gray-400 flex items-center justify-center overflow-hidden bg-white/10">
                {avatar?.length > 0 ? (
                  <Image
                    src={URL.createObjectURL(avatar[0])}
                    alt="Preview"
                    className="h-full w-full object-cover"
                    width={80}
                    height={80}
                  />
                ) : (
                  <span className="text-xs text-text-primary text-center">
                    No Image
                  </span>
                )}
              </div>

              <input
                type="file"
                accept="image/*"
                {...register("avatar", {
                  required: "Profile picture is required",
                })}
                className="block w-full text-sm text-text-primary
        file:mr-4
        file:rounded-lg
        file:border-0
        file:bg-blue-600
        file:px-4
        file:py-2
        file:text-white
        file:cursor-pointer
        hover:file:bg-blue-700"
              />
            </div>

            {errors.avatar && (
              <p className="mt-2 text-sm text-red-500">
                {errors.avatar.message}
              </p>
            )}
          </motion.div>
          <motion.div
            variants={{
              hidden: { opacity: 0, x: -20 },
              show: { opacity: 1, x: 0 },
            }}
          >
            <Input
              label="Full Name"
              placeholder="John Doe"
              {...register("name", {
                required: "Name is required",
              })}
              error={errors.name?.message}
            />
          </motion.div>

          <motion.div
            variants={{
              hidden: { opacity: 0, x: -20 },
              show: { opacity: 1, x: 0 },
            }}
          >
            <Input
              label="Email"
              placeholder="Enter your email"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^\S+@\S+$/i,
                  message: "Invalid email address",
                },
              })}
              error={errors.email?.message}
            />
          </motion.div>

          <motion.div
            variants={{
              hidden: { opacity: 0, x: -20 },
              show: { opacity: 1, x: 0 },
            }}
          >
            <Input
              label="Password"
              type="password"
              placeholder="Create a password"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Minimum 6 characters",
                },
              })}
              error={errors.password?.message}
            />
          </motion.div>

          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-xl py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold"
            >
              {isSubmitting ? "Creating Account..." : "Create Account"}
            </Button>
          </motion.div>
        </motion.form>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-8 text-center text-sm text-text-primary"
        >
          Already have an account?{" "}
          <Link
            href="/login"
            className="font-semibold text-blue-400 hover:text-blue-300 hover:underline"
          >
            Login
          </Link>
        </motion.div>
      </div>
    </motion.div>
  );
}
