
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

type Language = "ar" | "en";

const translations = {
  en: {
    label: "ACCOUNT RECOVERY",
    title: "Forgot password?",
    description:
      "Enter your email address and we'll send you a link to reset your password.",
    email: "Email address",
    placeholder: "name@example.com",
    sending: "Sending...",
    submit: "Send reset link",
    remember: "Remember your password?",
    signIn: "Sign in",
    success:
      "If an account exists for this email, you will receive a password reset link.",
    invalidEmail: "Please enter a valid email address.",
    unexpected: "Something went wrong. Please try again.",
    language: "العربية",
  },
  ar: {
    label: "استعادة الحساب",
    title: "نسيت كلمة المرور؟",
    description:
      "أدخلي بريدك الإلكتروني وسنرسل إليك رابطًا لإعادة تعيين كلمة المرور.",
    email: "البريد الإلكتروني",
    placeholder: "name@example.com",
    sending: "جارٍ الإرسال...",
    submit: "إرسال رابط الاستعادة",
    remember: "تذكرت كلمة المرور؟",
    signIn: "تسجيل الدخول",
    success:
      "إذا كان هناك حساب مرتبط بهذا البريد الإلكتروني، فستصلك رسالة تحتوي على رابط إعادة تعيين كلمة المرور.",
    invalidEmail: "يرجى إدخال بريد إلكتروني صحيح.",
    unexpected: "حدث خطأ غير متوقع. يرجى المحاولة مرة أخرى.",
    language: "English",
  },
};

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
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

  async function handleReset(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setMessage("");
    setError("");

    try {
      const supabase = createClient();

      const { error } = await supabase.auth.resetPasswordForEmail(email, {
        redirectTo: `${window.location.origin}/reset-password`,
      });

      if (error) {
        setError(error.message);
        return;
      }

      setMessage(t.success);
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

          <form onSubmit={handleReset} className="mt-8 space-y-5">
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm text-gray-300"
              >
                {t.email}
              </label>

              <input
                id="email"
                type="email"
                autoComplete="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.placeholder}
                dir="ltr"
                className="w-full rounded-lg border border-white/10 bg-[#0b1220] px-4 py-3 text-left text-sm outline-none transition focus:border-blue-400"
              />
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm text-red-300"
              >
                {error}
              </p>
            )}

            {message && (
              <p
                role="status"
                className="rounded-lg border border-green-500/20 bg-green-500/10 p-3 text-sm leading-7 text-green-300"
              >
                {message}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold transition hover:bg-blue-500 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? t.sending : t.submit}
            </button>
          </form>

          <p className="mt-7 text-center text-sm text-gray-400">
            {t.remember}{" "}
            <Link
              href="/login"
              className="font-medium text-blue-400 hover:text-blue-300"
            >
              {t.signIn}
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
