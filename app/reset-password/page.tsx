
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

type Language = "ar" | "en";

const translations = {
  en: {
    label: "NEW PASSWORD",
    title: "Reset your password",
    description: "Choose a new password for your NEXA account.",
    password: "New password",
    confirmPassword: "Confirm new password",
    passwordPlaceholder: "At least 8 characters",
    confirmPlaceholder: "Enter your password again",
    loading: "Updating...",
    submit: "Update password",
    back: "Back to sign in",
    shortPassword: "Password must be at least 8 characters.",
    mismatch: "Passwords do not match.",
    success: "Your password has been updated successfully.",
    unexpected: "Something went wrong. Please try again.",
    language: "العربية",
  },
  ar: {
    label: "كلمة المرور الجديدة",
    title: "إعادة تعيين كلمة المرور",
    description: "اختاري كلمة مرور جديدة لحسابك في NEXA.",
    password: "كلمة المرور الجديدة",
    confirmPassword: "تأكيد كلمة المرور الجديدة",
    passwordPlaceholder: "8 أحرف على الأقل",
    confirmPlaceholder: "أدخلي كلمة المرور مرة أخرى",
    loading: "جارٍ التحديث...",
    submit: "تحديث كلمة المرور",
    back: "العودة إلى تسجيل الدخول",
    shortPassword: "يجب أن تتكون كلمة المرور من 8 أحرف على الأقل.",
    mismatch: "كلمتا المرور غير متطابقتين.",
    success: "تم تحديث كلمة المرور بنجاح.",
    unexpected: "حدث خطأ غير متوقع. يرجى المحاولة مرة أخرى.",
    language: "English",
  },
};

export default function ResetPasswordPage() {
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [language, setLanguage] = useState<Language>("en");

  useEffect(() => {
    const savedLanguage = document.cookie
      .split("; ")
      .find((item) => item.startsWith("nexa-language="))
      ?.split("=")[1];

    if (savedLanguage === "ar" || savedLanguage === "en") {
      setLanguage(savedLanguage);
    }
  }, []);

  const isArabic = language === "ar";
  const t = translations[language];

  function toggleLanguage() {
    const nextLanguage = isArabic ? "en" : "ar";

    document.cookie = `nexa-language=${nextLanguage}; path=/; max-age=31536000; SameSite=Lax`;

    setLanguage(nextLanguage);
    setError("");
    setMessage("");
  }

  async function handleUpdate(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setError("");
    setMessage("");

    if (password.length < 8) {
      setError(t.shortPassword);
      return;
    }

    if (password !== confirmPassword) {
      setError(t.mismatch);
      return;
    }

    setLoading(true);

    try {
      const supabase = createClient();

      const { error } = await supabase.auth.updateUser({
        password,
      });

      if (error) {
        setError(error.message);
        return;
      }

      setMessage(t.success);
      setPassword("");
      setConfirmPassword("");
    } catch {
      setError(t.unexpected);
    } finally {
      setLoading(false);
    }
  }

  return (
    <main
      dir={isArabic ? "rtl" : "ltr"}
      lang={language}
      className={`flex min-h-screen items-center justify-center bg-[#080d18] px-5 py-12 text-white ${
        isArabic ? "font-[var(--font-cairo)]" : "font-[var(--font-inter)]"
      }`}
    >
      <div className="w-full max-w-md">
        <div className="mb-10 flex items-center justify-between">
          <Link
            href="/"
            className="text-2xl font-bold tracking-[0.2em]"
          >
            NEXA<span className="text-blue-400">.</span>
          </Link>

          <button
            type="button"
            onClick={toggleLanguage}
            className="rounded-lg border border-white/10 px-4 py-2 text-sm text-blue-300 transition hover:border-blue-400 hover:text-white"
          >
            {t.language}
          </button>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#101827] p-7 shadow-2xl sm:p-9">
          <p className="mb-3 text-sm font-medium tracking-widest text-blue-400">
            {t.label}
          </p>

          <h1 className="text-3xl font-semibold tracking-tight">
            {t.title}
          </h1>

          <p className="mt-3 text-sm leading-7 text-gray-400">
            {t.description}
          </p>

          <form onSubmit={handleUpdate} className="mt-8 space-y-5">
            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm text-gray-300"
              >
                {t.password}
              </label>

              <input
                id="password"
                type="password"
                autoComplete="new-password"
                required
                minLength={8}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={t.passwordPlaceholder}
                className="w-full rounded-lg border border-white/10 bg-[#0b1220] px-4 py-3 text-sm outline-none transition focus:border-blue-400"
              />
            </div>

            <div>
              <label
                htmlFor="confirmPassword"
                className="mb-2 block text-sm text-gray-300"
              >
                {t.confirmPassword}
              </label>

              <input
                id="confirmPassword"
                type="password"
                autoComplete="new-password"
                required
                minLength={8}
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder={t.confirmPlaceholder}
                className="w-full rounded-lg border border-white/10 bg-[#0b1220] px-4 py-3 text-sm outline-none transition focus:border-blue-400"
              />
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm leading-6 text-red-300"
              >
                {error}
              </p>
            )}

            {message && (
              <p
                role="status"
                className="rounded-lg border border-green-500/20 bg-green-500/10 p-3 text-sm leading-6 text-green-300"
              >
                {message}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? t.loading : t.submit}
            </button>
          </form>

          <p className="mt-7 text-center text-sm text-gray-400">
            <Link
              href="/login"
              className="font-medium text-blue-400 hover:text-blue-300"
            >
              {t.back}
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
