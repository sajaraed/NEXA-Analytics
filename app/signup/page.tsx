"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type Language = "ar" | "en";

const translations = {
  ar: {
    brand: "NEXA",
    heading: "أنشئ حسابك",
    subtitle: "ابدأ رحلتك في إدارة وتحليل أعمالك من مكان واحد.",
    step: "ابدأ الآن",
    name: "الاسم الكامل",
    namePlaceholder: "أدخل اسمك الكامل",
    email: "البريد الإلكتروني",
    emailPlaceholder: "name@example.com",
    password: "كلمة المرور",
    passwordPlaceholder: "8 أحرف على الأقل",
    submit: "إنشاء حساب",
    loading: "جارٍ إنشاء الحساب...",
    login: "لديك حساب بالفعل؟",
    loginLink: "تسجيل الدخول",
    success:
      "تم إنشاء حسابك. يرجى مراجعة بريدك الإلكتروني وتأكيد الحساب قبل تسجيل الدخول.",
    errors: {
      offline: "لا يوجد اتصال بالإنترنت. تحققي من اتصالك وحاولي مجددًا.",
      emailExists: "هذا البريد الإلكتروني مسجل بالفعل. يمكنك تسجيل الدخول.",
      invalidEmail: "يرجى إدخال بريد إلكتروني صحيح.",
      weakPassword: "كلمة المرور ضعيفة. استخدمي كلمة مرور أقوى.",
      shortPassword: "يجب أن تتكون كلمة المرور من 8 أحرف على الأقل.",
      invalidData: "البيانات المدخلة غير صحيحة. يرجى التحقق منها.",
      rateLimit: "تم إجراء محاولات كثيرة. يرجى الانتظار قليلًا ثم المحاولة.",
      generic: "تعذر إنشاء الحساب. حدث خطأ غير متوقع، حاولي مجددًا.",
    },
    footer: "NEXA Analytics — ذكاء الأعمال أصبح أبسط.",
  },
  en: {
    brand: "NEXA",
    heading: "Create your account",
    subtitle: "Manage and analyze your business in one place.",
    step: "GET STARTED",
    name: "Full name",
    namePlaceholder: "Enter your full name",
    email: "Email address",
    emailPlaceholder: "name@example.com",
    password: "Password",
    passwordPlaceholder: "At least 8 characters",
    submit: "Create account",
    loading: "Creating account...",
    login: "Already have an account?",
    loginLink: "Sign in",
    success:
      "Your account was created. Please check your email and confirm your account before signing in.",
    errors: {
      offline: "No internet connection. Check your connection and try again.",
      emailExists: "This email may already be registered. You can try signing in.",
      invalidEmail: "Please enter a valid email address.",
      weakPassword: "Your password is too weak. Please choose a stronger password.",
      shortPassword: "Your password must contain at least 8 characters.",
      invalidData: "The information you entered is invalid. Please check it.",
      rateLimit: "Too many attempts. Please wait a moment and try again.",
      generic: "Unable to create your account. An unexpected error occurred.",
    },
    footer: "NEXA Analytics — Business intelligence made simple.",
  },
};

export default function SignupPage() {
  const router = useRouter();

  const [language, setLanguage] = useState<Language>("en");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  useEffect(() => {
    const match = document.cookie.match(/(?:^|;\s*)nexa-language=(ar|en)/);

    if (match) {
      setLanguage(match[1] as Language);
    }
  }, []);

  const t = translations[language];
  const isArabic = language === "ar";

  function getSignupError(error: { message?: string; code?: string }) {
    if (typeof navigator !== "undefined" && !navigator.onLine) {
      return t.errors.offline;
    }

    const errorMessage = (error.message || "").toLowerCase();
    const errorCode = (error.code || "").toLowerCase();

    if (
      errorCode === "user_already_exists" ||
      errorMessage.includes("user already registered") ||
      errorMessage.includes("already been registered") ||
      errorMessage.includes("already exists")
    ) {
      return t.errors.emailExists;
    }

    if (
      errorMessage.includes("password should be at least") ||
      errorMessage.includes("password is too short") ||
      errorMessage.includes("weak_password")
    ) {
      return t.errors.weakPassword;
    }

    if (
      errorMessage.includes("invalid email") ||
      errorMessage.includes("email address is invalid")
    ) {
      return t.errors.invalidEmail;
    }

    if (
      errorMessage.includes("rate limit") ||
      errorMessage.includes("too many requests")
    ) {
      return t.errors.rateLimit;
    }

    if (
      errorMessage.includes("validation") ||
      errorMessage.includes("invalid input")
    ) {
      return t.errors.invalidData;
    }

    if (
      errorMessage.includes("fetch failed") ||
      errorMessage.includes("failed to fetch") ||
      errorMessage.includes("networkerror") ||
      errorMessage.includes("network request failed") ||
      errorMessage.includes("load failed") ||
      errorMessage.includes("timeout")
    ) {
      return t.errors.offline;
    }

    return t.errors.generic;
  }

  async function handleSignup(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    setLoading(true);
    setMessage("");
    setError("");

    if (password.length < 8) {
      setError(t.errors.shortPassword);
      setLoading(false);
      return;
    }

    if (typeof navigator !== "undefined" && !navigator.onLine) {
      setError(t.errors.offline);
      setLoading(false);
      return;
    }

    try {
      const supabase = createClient();

      const { data, error: signupError } = await supabase.auth.signUp({
        email: email.trim(),
        password,
        options: {
          data: {
            full_name: name.trim(),
          },
        },
      });

      if (signupError) {
        setError(getSignupError(signupError));
        setLoading(false);
        return;
      }

      if (data.session) {
        router.replace("/onboarding");
        router.refresh();
        return;
      }

      setMessage(t.success);
      setLoading(false);
    } catch {
      setError(
        typeof navigator !== "undefined" && !navigator.onLine
          ? t.errors.offline
          : t.errors.generic
      );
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
        <div className="mb-6 flex items-center justify-between sm:mb-8">
          <Link
            href="/"
            dir="ltr"
            className="text-xl font-black tracking-[0.2em] text-nexa-white sm:text-2xl"
          >
            {t.brand}
            <span className="text-nexa-secondary">.</span>
          </Link>
        </div>

        <div className="rounded-2xl border border-nexa-border/70 bg-nexa-sidebar p-5 shadow-2xl sm:p-9">
          <p className="mb-2.5 text-xs font-semibold tracking-widest text-nexa-secondary sm:mb-3 sm:text-sm">
            {t.step}
          </p>

          <h1 className="text-2xl font-semibold tracking-tight text-nexa-white sm:text-3xl">
            {t.heading}
          </h1>

          <p className="mt-2.5 text-xs leading-6 text-nexa-muted sm:mt-3 sm:text-sm sm:leading-7">
            {t.subtitle}
          </p>

          <form onSubmit={handleSignup} className="mt-6 space-y-4 sm:mt-8 sm:space-y-5">
            <div>
              <label
                htmlFor="name"
                className="mb-1.5 block text-xs font-medium text-nexa-silver sm:mb-2 sm:text-sm"
              >
                {t.name}
              </label>

              <input
                id="name"
                type="text"
                autoComplete="name"
                required
                minLength={2}
                maxLength={100}
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder={t.namePlaceholder}
                className="w-full rounded-xl border border-nexa-border/70 bg-nexa-bg px-3.5 py-3 text-sm text-nexa-text outline-none transition placeholder:text-nexa-muted/60 focus:border-nexa-secondary sm:px-4"
              />
            </div>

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
                dir="ltr"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={t.emailPlaceholder}
                className={`w-full rounded-xl border border-nexa-border/70 bg-nexa-bg px-3.5 py-3 text-sm text-nexa-text outline-none transition placeholder:text-nexa-muted/60 focus:border-nexa-secondary sm:px-4 ${
                  isArabic ? "text-right" : "text-left"
                }`}
              />
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-1.5 block text-xs font-medium text-nexa-silver sm:mb-2 sm:text-sm"
              >
                {t.password}
              </label>

              <input
                id="password"
                type="password"
                autoComplete="new-password"
                required
                minLength={8}
                dir="ltr"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={t.passwordPlaceholder}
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
                className="rounded-xl border border-emerald-400/30 bg-emerald-400/10 p-3 text-xs leading-6 text-emerald-300 sm:text-sm"
              >
                {message}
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
            {t.login}{" "}
            <Link
              href="/login"
              className="font-semibold text-nexa-secondary transition hover:text-nexa-white"
            >
              {t.loginLink}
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
