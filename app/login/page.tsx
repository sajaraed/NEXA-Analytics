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
      offline:
        "No internet connection. Please check your connection and try again.",
      invalid:
        "Invalid email or password. Please check your details and try again.",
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
      invalid:
        "البريد الإلكتروني أو كلمة المرور غير صحيحة. تحققي من البيانات وحاولي مجددًا.",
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

  function getLoginError(error: { message?: string; code?: string }) {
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

      const { error: loginError } = await supabase.auth.signInWithPassword({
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
            onSubmit={handleLogin}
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
                placeholder={t.emailPlaceholder}
                dir="ltr"
                className={`w-full rounded-xl border border-nexa-border/70 bg-nexa-bg px-3.5 py-3 text-sm text-nexa-text outline-none transition placeholder:text-nexa-muted/60 focus:border-nexa-secondary sm:px-4 ${
                  isArabic ? "text-right" : "text-left"
                }`}
              />
            </div>

            <div>
              <div className="mb-1.5 flex items-center justify-between gap-3 sm:mb-2">
                <label
                  htmlFor="password"
                  className="text-xs font-medium text-nexa-silver sm:text-sm"
                >
                  {t.password}
                </label>

                <Link
                  href="/forgot-password"
                  className="text-xs font-medium text-nexa-secondary transition hover:text-nexa-white"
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
                dir="ltr"
                className={`w-full rounded-xl border border-nexa-border/70 bg-nexa-bg px-3.5 py-3 text-sm text-nexa-text outline-none transition placeholder:text-nexa-muted/60 focus:border-nexa-secondary sm:px-4 ${
                  isArabic ? "text-right" : "text-left"
                }`}
              />
            </div>

            {error && (
              <p
                role="alert"
                aria-live="polite"
                className="rounded-xl border border-rose-400/30 bg-rose-400/10 p-3 text-xs leading-6 text-rose-300 sm:text-sm"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="min-h-[46px] w-full rounded-xl border border-nexa-primary bg-nexa-primary px-4 py-3 text-sm font-semibold text-white transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? t.loading : t.submit}
            </button>
          </form>

          <p className="mt-6 text-center text-xs text-nexa-muted sm:mt-7 sm:text-sm">
            {t.noAccount}{" "}
            <Link
              href="/signup"
              className="font-semibold text-nexa-secondary transition hover:text-nexa-white"
            >
              {t.create}
            </Link>
          </p>
        </div>

        <p className="mt-5 text-center text-xs text-nexa-muted sm:mt-6">
          {t.footer}
        </p>
      </div>
    </main>
  );
}
