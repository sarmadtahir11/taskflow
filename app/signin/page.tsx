
"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";

import type { SignInFormData } from "@/types";
import { UI_STYLES } from "@/constants";
import Button from "@/components/Button";
import { useUserStore } from "@/store/userStore";

export default function SignIn() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const router = useRouter();
  const setUser = useUserStore((state) => state.setUser);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignInFormData>();

  async function onSubmit(formData: SignInFormData) {
    setMessage("");
    setLoading(true);

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.error || "Login failed");
        return;
      }

      setUser(data.user);

      setMessage("Login successful!");
      window.location.href = "/dashboard";
    } catch (error) {
      console.error("Login Error:", error);
      setMessage("Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className={UI_STYLES.signInPage}>
      <div className={UI_STYLES.authCard}>
        <h1 className={UI_STYLES.authLogo}>TaskFlow</h1>

        <h2 className={UI_STYLES.authTitle}>Welcome Back</h2>

        <p className={UI_STYLES.authSubtitle}>
          Sign in to continue to your dashboard
        </p>

        <form
          onSubmit={handleSubmit(onSubmit)}
          className={UI_STYLES.authForm}
        >
          <div>
            <label className={UI_STYLES.fieldLabel}>
              Email Address
            </label>

            <input
              type="email"
              placeholder="Enter your email"
              {...register("email", {
                required: "Email is required",
                pattern: {
                  value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                  message: "Enter a valid email",
                },
              })}
              className={UI_STYLES.input}
            />

            {errors.email && (
              <p className={UI_STYLES.validationError}>
                {errors.email.message}
              </p>
            )}
          </div>

          <div>
            <label className={UI_STYLES.fieldLabel}>
              Password
            </label>

            <input
              type="password"
              placeholder="Enter your password"
              {...register("password", {
                required: "Password is required",
              })}
              className={UI_STYLES.input}
            />

            {errors.password && (
              <p className={UI_STYLES.validationError}>
                {errors.password.message}
              </p>
            )}
          </div>

          <Button
            text={loading ? "Signing In..." : "Sign In"}
            type="submit"
            variant="auth"
            disabled={loading}
          />

          {message && (
            <p className={UI_STYLES.authMessage}>
              {message}
            </p>
          )}
        </form>

        <Link href="/" className={UI_STYLES.backLink}>
          Back to Home
        </Link>
      </div>
    </main>
  );
}
