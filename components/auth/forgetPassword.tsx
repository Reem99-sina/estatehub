"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { Mail } from "lucide-react";

import Button from "../ui/button";
import Input from "../ui/input";
import { useForgetPassword } from "@/action/user";

interface ForgotPasswordFormProps {
  email: string;
}

export function ForgotPasswordForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordFormProps>();
  const {mutateAsync} = useForgetPassword();
  const onSubmit = async (data: ForgotPasswordFormProps) => {
    // TODO:
    await mutateAsync(data)
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-[calc(100vh-80px)] flex items-center justify-center px-4 py-10 "
    >
      <div className="w-full max-w-md rounded-3xl border border-white/20 bg-white/10 dark:bg-black/30 backdrop-blur-xl shadow-2xl p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-600/20">
            <Mail className="h-8 w-8 text-blue-500" />
          </div>

          <h1 className="text-3xl font-bold text-white">Forgot Password?</h1>

          <p className="mt-3 text-sm text-text-primary">
            Enter your email address and we will send you a password reset link.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <Input
            label="Email Address"
            placeholder="Enter your email"
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^\S+@\S+\.\S+$/,
                message: "Please enter a valid email",
              },
            })}
            error={errors.email?.message}
          />

          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-xl py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold"
            >
              {isSubmitting ? "Sending..." : "Send Reset Link"}
            </Button>
          </motion.div>
        </form>

        {/* Footer */}
        <div className="mt-8 text-center text-sm text-text-primary">
          Remember your password?{" "}
          <Link
            href="/login"
            className="font-semibold text-blue-400 hover:text-blue-300 hover:underline"
          >
            Back to Login
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
