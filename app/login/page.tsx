
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { createClient } from "@/lib/supabase/client";

type Language = "ar" | "en";

const translations = {
  en: {
    label: "WELCOME BACK",
    title: "Sign in to NEXA",
    description:
      "Access your workspace and manage your business performance.",
    email: "Email address",
    password: "Password",
    emailPlaceholder: "name@example.com",
    passwordPlaceholder: "Enter your password",
    forgot: "Forgot password?",
    loading: "Signing in...",
    submit: "Sign in",
    noAccount: "Don't have an account?",
    create: "Create account",
    footer: "NEXA Analytics — Business intelligence made simple.",
    errors: {
      offline: "No internet connection. Please check your connection and try again.",
      invalid: "Invalid email or password. Please check your details and try again.",
      rateLimit: "Too many attempts. Please wait a moment before trying again.",
      generic: "Unable to sign in. Something went wrong. Please try again.",
    },
    language: "العربية",
  },
  ar: {
    label: "أهلًا بعودتك",
    title: "تسجيل الدخول إلى NEXA",
    description: "ادخل إلى مساحة عملك وأدر أداء أعمالك بسهولة.",
    email: "البريد الإلكتروني",
    password: "كلمة المرور",
    emailPlaceholder: "name@example.com",
    passwordPlaceholder: "أدخل كلمة المرور",
    forgot: "نسيت كلمة المرور؟",
    loading: "جارٍ تسجيل الدخول...",
    submit: "تسجيل الدخول",
    noAccount: "ليس لديك حساب؟",
    create: "إنشاء حساب",
    footer: "NEXA Analytics — ذكاء الأعمال أصبح أبسط.",
    errors: {
      offline: "لا يوجد اتصال بالإنترنت. تحققي من اتصالك وحاولي مجددًا.",
      invalid: "البريد الإلكتروني أو كلمة المرور غير صحيحة. تحققي من البيانات وحاولي مجددًا.",
      rateLimit: "تم إجراء محاولات كثيرة. يرجى الانتظار قليلًا ثم المحاولة.",
      generic: "تعذر تسجيل الدخول بسبب خطأ غير متوقع. حاولي مرة أخرى.",
    },
    language: "English",
  },
};

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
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
  }

  function getLoginError(error: {
    message?: string;
    code?: string;
  }) {
    if (typeof navigator !== "undefined" && !navigator.onLine) {
      return t.errors.offline;
    }

    const errorMessage = (error.message || "").toLowerCase();
    const errorCode = (error.code || "").toLowerCase();

    if (
      errorCode === "invalid_credentials" ||
      errorMessage.includes("invalid login credentials") ||
      errorMessage.includes("invalid credentials")
    ) {
      return t.errors.invalid;
    }

    if (
      errorMessage.includes("rate limit") ||
      errorMessage.includes("too many requests")
    ) {
      return t.errors.rateLimit;
    }

    if (
      errorMessage.includes("failed to fetch") ||
      errorMessage.includes("fetch failed") ||
      errorMessage.includes("networkerror") ||
      errorMessage.includes("network request failed") ||
      errorMessage.includes("load failed") ||
      errorMessage.includes("timeout")
    ) {
      return t.errors.offline;
    }

    return t.errors.generic;
  }

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setError("");

    if (typeof navigator !== "undefined" && !navigator.onLine) {
      setError(t.errors.offline);
      setLoading(false);
      return;
    }

    try {
      const supabase = createClient();

      const { error: loginError } =
        await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

      if (loginError) {
        setError(getLoginError(loginError));
        return;
      }

      window.location.href = "/dashboard";
    } catch {
      setError(
        typeof navigator !== "undefined" && !navigator.onLine
          ? t.errors.offline
          : t.errors.generic
      );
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

          <form onSubmit={handleLogin} className="mt-8 space-y-5">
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
                placeholder={t.emailPlaceholder}
                dir="ltr"
                className="w-full rounded-lg border border-white/10 bg-[#0b1220] px-4 py-3 text-left text-sm outline-none transition focus:border-blue-400"
              />
            </div>

            <div>
              <div className="mb-2 flex items-center justify-between gap-3">
                <label
                  htmlFor="password"
                  className="text-sm text-gray-300"
                >
                  {t.password}
                </label>

                <Link
                  href="/forgot-password"
                  className="text-xs text-blue-400 hover:text-blue-300"
                >
                  {t.forgot}
                </Link>
              </div>

              <input
                id="password"
                type="password"
                autoComplete="current-password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={t.passwordPlaceholder}
                className="w-full rounded-lg border border-white/10 bg-[#0b1220] px-4 py-3 text-sm outline-none transition focus:border-blue-400"
              />
            </div>

            {error && (
              <p
                role="alert"
                aria-live="polite"
                className="rounded-lg border border-red-500/20 bg-red-500/10 p-3 text-sm leading-6 text-red-300"
              >
                {error}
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
            {t.noAccount}{" "}
            <Link
              href="/signup"
              className="font-medium text-blue-400 hover:text-blue-300"
            >
              {t.create}
            </Link>
          </p>
        </div>

        <p className="mt-6 text-center text-xs text-gray-500">
          {t.footer}
        </p>
      </div>
    </main>
  );
}
