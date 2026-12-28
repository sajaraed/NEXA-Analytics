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
      className={`flex min-h-screen items-center justify-center overflow-x-clip bg-nexa-bg px-4 py-8 text-nexa-text sm:px-5 sm:py-12 ${
        isArabic ? "font-[var(--font-cairo)]" : "font-[var(--font-inter)]"
      }`}
    >
      <div className="w-full max-w-md">
        <div className="mb-6 flex items-center justify-between gap-3 sm:mb-8">
          <Link
            href="/"
            dir="ltr"
            className="text-xl font-black tracking-[0.2em] text-nexa-white sm:text-2xl"
          >
            NEXA<span className="text-nexa-secondary">.</span>
          </Link>

          <button
            type="button"
            onClick={toggleLanguage}
            className="rounded-xl border border-nexa-border/70 bg-nexa-sidebar px-3.5 py-2 text-xs font-medium text-nexa-secondary transition hover:border-nexa-secondary hover:text-nexa-white sm:px-4 sm:text-sm"
          >
            {t.language}
          </button>
        </div>

        <div className="rounded-2xl border border-nexa-border/70 bg-nexa-sidebar p-5 shadow-2xl sm:p-9">
          <p className="mb-2.5 text-xs font-semibold tracking-widest text-nexa-secondary sm:mb-3 sm:text-sm">
            {t.label}
          </p>

          <h1 className="text-2xl font-semibold tracking-tight text-nexa-white sm:text-3xl">
            {t.title}
          </h1>

          <p className="mt-2.5 text-xs leading-6 text-nexa-muted sm:mt-3 sm:text-sm sm:leading-7">
            {t.description}
          </p>

          <form
            onSubmit={handleReset}
            className="mt-6 space-y-4 sm:mt-8 sm:space-y-5"
          >
            <div>
              <label
                htmlFor="email"
                className="mb-1.5 block text-xs font-medium text-nexa-silver sm:mb-2 sm:text-sm"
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
                className={`w-full rounded-xl border border-nexa-border/70 bg-nexa-bg px-3.5 py-3 text-sm text-nexa-text outline-none transition placeholder:text-nexa-muted/60 focus:border-nexa-secondary sm:px-4 ${
                  isArabic ? "text-right" : "text-left"
                }`}
              />
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-xl border border-rose-400/30 bg-rose-400/10 p-3 text-xs leading-6 text-rose-300 sm:text-sm"
              >
                {error}
              </p>
            )}

            {message && (
              <p
                role="status"
                className="rounded-xl border border-emerald-400/30 bg-emerald-400/10 p-3 text-xs leading-6 text-emerald-300 sm:text-sm sm:leading-7"
              >
                {message}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="min-h-[46px] w-full rounded-xl border border-nexa-primary bg-nexa-primary px-4 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? t.sending : t.submit}
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-nexa-muted sm:mt-7 sm:text-sm">
            {t.remember}{" "}
            <Link
              href="/login"
              className="font-semibold text-nexa-secondary transition hover:text-nexa-white"
            >
              {t.signIn}
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
