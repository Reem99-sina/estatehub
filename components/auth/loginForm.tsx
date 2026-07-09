"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { LoginFormProps } from "@/type/navbar";
import Input from "../ui/input";
import Button from "../ui/button";
import { motion } from "framer-motion";
import { useLogin } from "@/action/user";

export function LoginForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<LoginFormProps>();

  const { mutateAsync } = useLogin();

  const onSubmit = async (data: LoginFormProps) => {
    try {
      await mutateAsync(data)
    } catch {}
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40, scale: 0.95 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{
        duration: 0.6,
        ease: "easeOut",
      }}
      className="min-h-[calc(100vh-80px)] flex items-center justify-center px-4 py-10 z-0"
    >
      <div className="w-full max-w-md rounded-3xl border border-white/20 bg-white/10 dark:bg-black/30 backdrop-blur-xl shadow-2xl p-8">
        {/* Heading */}
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-white">Welcome Back</h1>

          <p className="mt-2 text-sm text-gray-200">
            Login to continue exploring your dream home.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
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

          <Input
            label="Password"
            type="password"
            placeholder="Enter your password"
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 6,
                message: "Password must be at least 6 characters",
              },
            })}
            error={errors.password?.message}
          />

          <div className="flex justify-end">
            <Link
              href="/forgot-password"
              className="text-sm text-blue-400 hover:text-blue-300 transition"
            >
              Forgot Password?
            </Link>
          </div>

          <Button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-xl py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold transition-all duration-300"
          >
            {isSubmitting ? "Logging in..." : "Login"}
          </Button>
        </form>

        <div className="mt-8 text-center text-sm text-text-primary">
          Don t have an account?{" "}
          <Link
            href="/register"
            className="font-semibold text-blue-400 hover:text-blue-300 hover:underline"
          >
            Create Account
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
