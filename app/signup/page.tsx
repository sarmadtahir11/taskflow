"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";

import type { SignUpFormData } from "@/types";
import { UI_STYLES } from "@/constants";
import Button from "@/components/Button";

export default function SignupPage() {
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<SignUpFormData>();

  async function onSubmit(formData: SignUpFormData) {
    setLoading(true);
    setMessage("");

    try {
      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(formData),
      });

      const data = await response.json();

      if (!response.ok) {
        setMessage(data.error || "Registration failed");
        return;
      }

      setMessage("Registration successful!");
      reset();
    } catch (error) {
      console.error("Signup Error:", error);
      setMessage("Something went wrong");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className={UI_STYLES.signUpPage}>
      <form
        onSubmit={handleSubmit(onSubmit)}
        className={`${UI_STYLES.authCard} space-y-5`}
      >
        <h1 className={UI_STYLES.signUpTitle}>
          Create Account
        </h1>

        <div>
          <input
            type="text"
            placeholder="Full Name"
            {...register("name", {
              required: "Name is required",
            })}
            className={UI_STYLES.input}
          />

          {errors.name && (
            <p className={UI_STYLES.validationError}>
              {errors.name.message}
            </p>
          )}
        </div>

        <div>
          <input
            type="email"
            placeholder="Email"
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
          <input
            type="password"
            placeholder="Password"
            {...register("password", {
              required: "Password is required",
              minLength: {
                value: 8,
                message: "Password must be at least 8 characters",
              },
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
          text={loading ? "Creating Account..." : "Sign Up"}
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
    </main>
  );
}