"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { ArrowLeft, MailCheck, Zap } from "lucide-react";
import Link from "next/link";
import toast from "react-hot-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { ForgotPasswordFormData } from "../types";

const schema = z.object({
  email: z.string().email("Enter a valid email address"),
});

export function ForgotPasswordForm() {
  const [sent, setSent] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordFormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (_data: ForgotPasswordFormData) => {
    await new Promise((r) => setTimeout(r, 800));
    setSent(true);
    toast.success("Reset link sent!");
  };

  if (sent) {
    return (
      <div className="w-full max-w-sm mx-auto text-center space-y-4">
        <div className="flex justify-center">
          <div className="flex size-16 items-center justify-center rounded-full bg-emerald-100 dark:bg-emerald-900/30">
            <MailCheck className="size-8 text-emerald-600 dark:text-emerald-400" />
          </div>
        </div>
        <h2 className="text-xl font-bold">Check your email</h2>
        <p className="text-sm text-muted-foreground">
          We&apos;ve sent a password reset link to your inbox. It may take a few minutes.
        </p>
        <Link href="/login">
          <Button variant="outline" className="w-full mt-2">
            <ArrowLeft className="size-4 mr-2" />
            Back to sign in
          </Button>
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full max-w-sm mx-auto">
      <div className="flex flex-col items-center gap-3 mb-8">
        <div className="flex size-11 items-center justify-center rounded-2xl bg-indigo-600 shadow-lg">
          <Zap className="size-6 text-white" />
        </div>
        <div className="text-center">
          <h1 className="text-2xl font-bold">Forgot password?</h1>
          <p className="text-sm text-muted-foreground mt-1">Enter your email to receive a reset link</p>
        </div>
      </div>

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="space-y-1">
          <label className="text-sm font-medium">Email address</label>
          <Input
            {...register("email")}
            type="email"
            placeholder="emily@example.com"
            aria-invalid={!!errors.email}
            className="h-10"
          />
          {errors.email && <p className="text-xs text-destructive">{errors.email.message}</p>}
        </div>

        <Button type="submit" className="w-full h-10 bg-indigo-600 hover:bg-indigo-700 text-white" disabled={isSubmitting}>
          {isSubmitting ? "Sending…" : "Send reset link"}
        </Button>
      </form>

      <div className="mt-4 text-center">
        <Link href="/login" className="inline-flex items-center gap-1.5 text-sm text-muted-foreground hover:text-foreground transition-colors">
          <ArrowLeft className="size-3.5" />
          Back to sign in
        </Link>
      </div>
    </div>
  );
}
