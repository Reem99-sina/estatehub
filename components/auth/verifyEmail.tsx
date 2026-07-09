"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { motion } from "framer-motion";
import { MailCheck } from "lucide-react";

import Button from "../ui/button";
import { useResendCodeEmail, useVerifyEmail } from "@/action/user";
import Input from "../ui/input";

interface VerifyEmailFormProps {
  code: string;
}

export function VerifyEmailForm({ email }: { email: string }) {
  const {
    register,
    handleSubmit,
    formState: { isSubmitting, errors },
  } = useForm<VerifyEmailFormProps>();
  const { mutateAsync } = useVerifyEmail();
  const { mutateAsync: resendCodeMutateAsync } = useResendCodeEmail();
  const onSubmit = async (data: VerifyEmailFormProps) => {
    try {
      await mutateAsync({ code: Number(data?.code), email })
    } catch {}
  };
  const onResendCode = async () => {
    try {
      await resendCodeMutateAsync({ email });
    } catch {}
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="min-h-[calc(100vh-80px)] flex items-center justify-center px-4 py-10 z-0"
    >
      <div className="w-full max-w-md rounded-3xl border border-white/20 bg-white/10 dark:bg-black/30 backdrop-blur-xl shadow-2xl p-8">
        {/* Header */}
        <div className="text-center mb-8">
          <div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-blue-600/20">
            <MailCheck className="h-8 w-8 text-blue-500" />
          </div>

          <h1 className="text-3xl font-bold text-white">Verify Email</h1>

          <p className="mt-3 text-sm text-text-primary">
            Enter the 6-digit verification code sent to your email.
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
          <Input
            type="text"
            maxLength={6}
            placeholder="123456"
            {...register("code", {
              required: { value: true, message: "Code is required" },
              minLength: {
                value: 6,
                message: "Code must be 6 characters long",
              },
              maxLength: {
                value: 6,
                message: "Code must be 6 characters long",
              },
            })}
            className="w-full rounded-xl border border-gray-600 bg-transparent py-4 text-center text-3xl tracking-[1rem] text-white outline-none focus:border-blue-500"
            error={errors.code?.message}
            onInput={(e) => {
              e.currentTarget.value = e.currentTarget.value.replace(/\D/g, "");
            }}
          />

          <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
            <Button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-xl py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold"
            >
              {isSubmitting ? "Verifying..." : "Verify Code"}
            </Button>
          </motion.div>
        </form>

        <div className="mt-8 text-center">
          <Button
            className="text-sm font-medium text-blue-400! hover:text-blue-300 border-0"
            onClick={onResendCode}
          >
            Resend Code
          </Button>
        </div>

        <div className="mt-4 text-center text-sm text-text-primary">
          Wrong email?{" "}
          <Link
            href="/login"
            className="font-semibold text-blue-400 hover:underline"
          >
            Back to Login
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
