"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { Lock, Mail, KeyRound } from "lucide-react";

import Button from "../ui/button";
import Input from "../ui/input";
import { useResetPassword } from "@/action/user";
import { ResetPasswordFormProps } from "@/type/user";



export function ResetPasswordForm() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ResetPasswordFormProps>();

  const { mutateAsync } = useResetPassword();

  const onSubmit = async (data: ResetPasswordFormProps) => {
    await mutateAsync({...data,confirmPassword:data?.password});
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-[calc(100vh-80px)] flex items-center justify-center px-4 py-10"
    >
      <div className="w-full max-w-md rounded-3xl border border-white/20 bg-white/10 dark:bg-black/30 backdrop-blur-xl shadow-2xl p-8">
        <div className="text-center mb-8">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-600/20">
            <Lock className="h-8 w-8 text-blue-500" />
          </div>

          <h1 className="text-3xl font-bold text-white">
            Reset Password
          </h1>

          <p className="mt-3 text-sm text-text-primary">
            Enter the verification code that was sent to your email and choose a
            new password.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <Input
            label="Email"
            placeholder="Enter your email"
            icon={<Mail size={18} />}
            {...register("email", {
              required: "Email is required",
              pattern: {
                value: /^\S+@\S+\.\S+$/,
                message: "Invalid email",
              },
            })}
            error={errors.email?.message}
          />

          <Input
            label="Verification Code"
            placeholder="Enter verification code"
            icon={<KeyRound size={18} />}
            {...register("code", {
              required: "Verification code is required",
              minLength: {
                value: 6,
                message: "Code must be 6 digits",
              },
            })}
            error={errors.code?.message}
          />

          <Input
            type="password"
            label="New Password"
            placeholder="Enter new password"
            icon={<Lock size={18} />}
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 6,
                message: "Password must be at least 6 characters",
              },
            })}
            error={errors.password?.message}
          />

          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-xl py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold"
            >
              {isSubmitting ? "Resetting..." : "Reset Password"}
            </Button>
          </motion.div>
        </form>

        <div className="mt-8 text-center text-sm text-text-primary">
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