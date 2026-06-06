"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Eye, EyeOff, Zap } from "lucide-react";
import Link from "next/link";
import toast from "react-hot-toast";
import { useAuthStore } from "@/store/auth.store";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import type { LoginFormData } from "../types";

const schema = z.object({
  username: z.string().min(1, "Username is required"),
  password: z.string().min(4, "Password must be at least 4 characters"),
});

export function LoginForm() {
  const [showPassword, setShowPassword] = useState(false);
  const router = useRouter();
  const { login, isLoading, error, clearError } = useAuthStore();

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginFormData>({ resolver: zodResolver(schema) });

  const onSubmit = async (data: LoginFormData) => {
    clearError();
    await login(data.username, data.password);
    const { isAuthenticated } = useAuthStore.getState();
    if (isAuthenticated) {
      toast.success("Welcome back!");
      router.push("/");
    }
  };

  return (
    <div className="w-full max-w-sm mx-auto">
      <div className="flex flex-col items-center gap-3 mb-8">
        <div className="flex size-11 items-center justify-center rounded-2xl bg-indigo-600 shadow-lg">
          <Zap className="size-6 text-white" />
        </div>
        <div className="text-center">
          <h1 className="text-2xl font-bold">Welcome back</h1>
          <p className="text-sm text-muted-foreground mt-1">Sign in to your TaskGrid account</p>
        </div>
      </div>

      {error && (
        <div className="mb-4 rounded-lg bg-destructive/10 border border-destructive/20 px-4 py-3 text-sm text-destructive">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
        <div className="space-y-1">
          <label className="text-sm font-medium">Username</label>
          <Input
            {...register("username")}
            placeholder="emilys"
            aria-invalid={!!errors.username}
            className="h-10"
          />
          {errors.username && (
            <p className="text-xs text-destructive">{errors.username.message}</p>
          )}
        </div>

        <div className="space-y-1">
          <label className="text-sm font-medium">Password</label>
          <div className="relative">
            <Input
              {...register("password")}
              type={showPassword ? "text" : "password"}
              placeholder="••••••••"
              aria-invalid={!!errors.password}
              className="h-10 pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPassword((p) => !p)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground"
            >
              {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
            </button>
          </div>
          {errors.password && (
            <p className="text-xs text-destructive">{errors.password.message}</p>
          )}
        </div>

        <div className="flex justify-end">
          <Link href="/forgot-password" className="text-xs text-indigo-600 hover:underline dark:text-indigo-400">
            Forgot password?
          </Link>
        </div>

        <Button type="submit" className="w-full h-10 bg-indigo-600 hover:bg-indigo-700 text-white" disabled={isLoading}>
          {isLoading ? "Signing in…" : "Sign in"}
        </Button>
      </form>

      <div className="mt-4 text-center text-sm text-muted-foreground">
        Don&apos;t have an account?{" "}
        <Link href="/register" className="text-indigo-600 hover:underline dark:text-indigo-400 font-medium">
          Create one
        </Link>
      </div>

      <div className="mt-6 rounded-lg bg-muted/50 border border-border px-4 py-3 text-xs text-muted-foreground">
        <p className="font-medium mb-1">Demo credentials</p>
        <p>Username: <span className="font-mono text-foreground">emilys</span></p>
        <p>Password: <span className="font-mono text-foreground">emilyspass</span></p>
      </div>
    </div>
  );
}
