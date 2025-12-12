"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { contactFormSchema, type ContactFormData } from "@/lib/validations/contact";
import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const budgetOptions = [
  { value: "", label: "Select a budget range" },
  { value: "5k-10k", label: "$5k - $10k" },
  { value: "10k-25k", label: "$10k - $25k" },
  { value: "25k-50k", label: "$25k - $50k" },
  { value: "50k-100k", label: "$50k - $100k" },
  { value: "100k+", label: "$100k+" },
];

type FormStatus = "idle" | "submitting" | "success" | "error";

export default function ContactSection() {
  const [formStatus, setFormStatus] = useState<FormStatus>("idle");
  const [errorMessage, setErrorMessage] = useState<string>("");

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<ContactFormData>({
    resolver: zodResolver(contactFormSchema),
    mode: "onBlur",
  });

  const onSubmit = async (data: ContactFormData) => {
    setFormStatus("submitting");
    setErrorMessage("");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Something went wrong");
      }

      setFormStatus("success");
      reset();

      setTimeout(() => {
        setFormStatus("idle");
      }, 5000);
    } catch (error) {
      setFormStatus("error");
      setErrorMessage(
        error instanceof Error ? error.message : "Failed to submit form"
      );
    }
  };

  return (
    <section className="relative w-full py-24 px-4 sm:px-6 lg:px-8 bg-black">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-center mb-12"
        >
          <h2 className="text-4xl md:text-5xl font-bold text-white mb-4">
            Let&apos;s Work Together
          </h2>
          <p className="text-lg text-zinc-400">
            Tell us about your project and we&apos;ll get back to you shortly
          </p>
        </motion.div>

        <AnimatePresence mode="wait">
          {formStatus === "success" && (
            <motion.div
              key="success"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              role="alert"
              aria-live="polite"
              className="mb-8 p-6 rounded-2xl bg-gradient-to-r from-emerald-500/20 to-teal-500/20 border border-emerald-500/30 backdrop-blur-sm"
            >
              <div className="flex items-center gap-3">
                <svg
                  className="w-6 h-6 text-emerald-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M5 13l4 4L19 7"
                  />
                </svg>
                <p className="text-emerald-400 font-medium">
                  Thank you! Your message has been sent successfully.
                </p>
              </div>
            </motion.div>
          )}

          {formStatus === "error" && (
            <motion.div
              key="error"
              initial={{ opacity: 0, y: -20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              role="alert"
              aria-live="assertive"
              className="mb-8 p-6 rounded-2xl bg-gradient-to-r from-red-500/20 to-rose-500/20 border border-red-500/30 backdrop-blur-sm"
            >
              <div className="flex items-center gap-3">
                <svg
                  className="w-6 h-6 text-red-400"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
                <p className="text-red-400 font-medium">{errorMessage}</p>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <motion.form
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          onSubmit={handleSubmit(onSubmit)}
          className="space-y-6"
          noValidate
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label
                htmlFor="name"
                className="block text-sm font-medium text-zinc-300 mb-2"
              >
                Name
              </label>
              <input
                id="name"
                type="text"
                {...register("name")}
                disabled={formStatus === "submitting"}
                aria-invalid={errors.name ? "true" : "false"}
                aria-describedby={errors.name ? "name-error" : undefined}
                className="w-full px-6 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-zinc-500 backdrop-blur-sm transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 hover:border-white/20 disabled:opacity-50 disabled:cursor-not-allowed"
                placeholder="John Doe"
              />
              <AnimatePresence mode="wait">
                {errors.name && (
                  <motion.p
                    id="name-error"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    role="alert"
                    className="mt-2 text-sm text-red-400"
                  >
                    {errors.name.message}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>

            <div>
              <label
                htmlFor="company"
                className="block text-sm font-medium text-zinc-300 mb-2"
              >
                Company
              </label>
              <input
                id="company"
                type="text"
                {...register("company")}
                disabled={formStatus === "submitting"}
                aria-invalid={errors.company ? "true" : "false"}
                aria-describedby={errors.company ? "company-error" : undefined}
                className="w-full px-6 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-zinc-500 backdrop-blur-sm transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 hover:border-white/20 disabled:opacity-50 disabled:cursor-not-allowed"
                placeholder="Acme Inc."
              />
              <AnimatePresence mode="wait">
                {errors.company && (
                  <motion.p
                    id="company-error"
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: "auto" }}
                    exit={{ opacity: 0, height: 0 }}
                    transition={{ duration: 0.2 }}
                    role="alert"
                    className="mt-2 text-sm text-red-400"
                  >
                    {errors.company.message}
                  </motion.p>
                )}
              </AnimatePresence>
            </div>
          </div>

          <div>
            <label
              htmlFor="email"
              className="block text-sm font-medium text-zinc-300 mb-2"
            >
              Email
            </label>
            <input
              id="email"
              type="email"
              {...register("email")}
              disabled={formStatus === "submitting"}
              aria-invalid={errors.email ? "true" : "false"}
              aria-describedby={errors.email ? "email-error" : undefined}
              className="w-full px-6 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-zinc-500 backdrop-blur-sm transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 hover:border-white/20 disabled:opacity-50 disabled:cursor-not-allowed"
              placeholder="john@example.com"
            />
            <AnimatePresence mode="wait">
              {errors.email && (
                <motion.p
                  id="email-error"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  role="alert"
                  className="mt-2 text-sm text-red-400"
                >
                  {errors.email.message}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          <div>
            <label
              htmlFor="projectBudget"
              className="block text-sm font-medium text-zinc-300 mb-2"
            >
              Project Budget
            </label>
            <select
              id="projectBudget"
              {...register("projectBudget")}
              disabled={formStatus === "submitting"}
              aria-invalid={errors.projectBudget ? "true" : "false"}
              aria-describedby={
                errors.projectBudget ? "projectBudget-error" : undefined
              }
              className="w-full px-6 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-zinc-500 backdrop-blur-sm transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 hover:border-white/20 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {budgetOptions.map((option) => (
                <option
                  key={option.value}
                  value={option.value}
                  className="bg-zinc-900"
                >
                  {option.label}
                </option>
              ))}
            </select>
            <AnimatePresence mode="wait">
              {errors.projectBudget && (
                <motion.p
                  id="projectBudget-error"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  role="alert"
                  className="mt-2 text-sm text-red-400"
                >
                  {errors.projectBudget.message}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          <div>
            <label
              htmlFor="message"
              className="block text-sm font-medium text-zinc-300 mb-2"
            >
              Message
            </label>
            <textarea
              id="message"
              rows={6}
              {...register("message")}
              disabled={formStatus === "submitting"}
              aria-invalid={errors.message ? "true" : "false"}
              aria-describedby={errors.message ? "message-error" : undefined}
              className="w-full px-6 py-4 rounded-xl bg-white/5 border border-white/10 text-white placeholder-zinc-500 backdrop-blur-sm transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:border-cyan-500/50 hover:border-white/20 resize-none disabled:opacity-50 disabled:cursor-not-allowed"
              placeholder="Tell us about your project..."
            />
            <AnimatePresence mode="wait">
              {errors.message && (
                <motion.p
                  id="message-error"
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  exit={{ opacity: 0, height: 0 }}
                  transition={{ duration: 0.2 }}
                  role="alert"
                  className="mt-2 text-sm text-red-400"
                >
                  {errors.message.message}
                </motion.p>
              )}
            </AnimatePresence>
          </div>

          <motion.button
            type="submit"
            disabled={formStatus === "submitting"}
            whileHover={{ scale: formStatus === "submitting" ? 1 : 1.02 }}
            whileTap={{ scale: formStatus === "submitting" ? 1 : 0.98 }}
            transition={{ duration: 0.2 }}
            className="w-full px-8 py-4 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 text-white font-semibold shadow-lg shadow-cyan-500/25 transition-all duration-300 hover:shadow-cyan-500/40 hover:from-cyan-400 hover:to-blue-400 focus:outline-none focus:ring-2 focus:ring-cyan-500/50 focus:ring-offset-2 focus:ring-offset-black disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-cyan-500/25 relative overflow-hidden"
          >
            {formStatus === "submitting" && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="absolute inset-0 flex items-center justify-center bg-gradient-to-r from-cyan-500 to-blue-500"
              >
                <svg
                  className="animate-spin h-5 w-5 text-white"
                  xmlns="http://www.w3.org/2000/svg"
                  fill="none"
                  viewBox="0 0 24 24"
                >
                  <circle
                    className="opacity-25"
                    cx="12"
                    cy="12"
                    r="10"
                    stroke="currentColor"
                    strokeWidth="4"
                  ></circle>
                  <path
                    className="opacity-75"
                    fill="currentColor"
                    d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
                  ></path>
                </svg>
              </motion.div>
            )}
            <span className={formStatus === "submitting" ? "invisible" : ""}>
              Send Message
            </span>
          </motion.button>
        </motion.form>
      </div>
    </section>
  );
}
