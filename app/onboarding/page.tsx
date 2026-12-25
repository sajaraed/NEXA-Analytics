"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";

type Language = "ar" | "en";

const translations = {
  ar: {
    brand: "NEXA",
    subtitle: "ANALYTICS",
    step: "الخطوة 1 من 1",
    title: "لنبدأ بإعداد مساحة عملك",
    description:
      "أدخل بعض المعلومات الأساسية لنجهّز لك مساحة عمل مناسبة لنشاطك.",
    workspaceName: "اسم النشاط أو الشركة",
    workspacePlaceholder: "مثال: شركتي أو متجري",
    businessType: "نوع النشاط",
    businessTypes: {
      general: "نشاط تجاري عام",
      retail: "متجر / بيع بالتجزئة",
      services: "شركة خدمات",
      ecommerce: "تجارة إلكترونية",
      other: "نشاط آخر",
    },
    currency: "العملة الأساسية",
    currencies: {
      USD: "الدولار الأمريكي (USD)",
      ILS: "الشيكل الإسرائيلي (ILS)",
      EUR: "اليورو (EUR)",
      JOD: "الدينار الأردني (JOD)",
      SAR: "الريال السعودي (SAR)",
      AED: "الدرهم الإماراتي (AED)",
    },
    submit: "إنشاء مساحة العمل",
    loading: "جارٍ إنشاء مساحة العمل...",
    required: "يرجى إدخال اسم النشاط.",
    error: "حدث خطأ أثناء إنشاء مساحة العمل. حاول مرة أخرى.",
    loginError: "يرجى تسجيل الدخول أولاً.",
    footer: "مساحة واحدة لإدارة أعمالك وتحليل أدائها.",
  },
  en: {
    brand: "NEXA",
    subtitle: "ANALYTICS",
    step: "Step 1 of 1",
    title: "Let's set up your workspace",
    description:
      "Enter a few basic details so we can prepare a workspace for your business.",
    workspaceName: "Business or company name",
    workspacePlaceholder: "e.g. My Company",
    businessType: "Business type",
    businessTypes: {
      general: "General business",
      retail: "Retail store",
      services: "Service company",
      ecommerce: "E-commerce",
      other: "Other",
    },
    currency: "Primary currency",
    currencies: {
      USD: "US Dollar (USD)",
      ILS: "Israeli Shekel (ILS)",
      EUR: "Euro (EUR)",
      JOD: "Jordanian Dinar (JOD)",
      SAR: "Saudi Riyal (SAR)",
      AED: "UAE Dirham (AED)",
    },
    submit: "Create workspace",
    loading: "Creating workspace...",
    required: "Please enter your business name.",
    error: "Something went wrong. Please try again.",
    loginError: "Please sign in first.",
    footer: "One workspace to manage and analyze your business.",
  },
};

export default function OnboardingPage() {
  const router = useRouter();

  const [language, setLanguage] = useState<Language>("en");
  const [name, setName] = useState("");
  const [businessType, setBusinessType] = useState("general");
  const [currencyCode, setCurrencyCode] = useState("USD");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    const match = document.cookie.match(/(?:^|;\s*)nexa-language=(ar|en)/);
    if (match) {
      setLanguage(match[1] as Language);
    }
  }, []);

  const t = translations[language];
  const isArabic = language === "ar";

  function handleLanguageSwitch(nextLang: Language) {
    setLanguage(nextLang);
    document.cookie = `nexa-language=${nextLang}; path=/; max-age=31536000; SameSite=Lax`;
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!name.trim()) {
      setError(t.required);
      return;
    }

    setLoading(true);
    setError("");

    const supabase = createClient();

    const {
      data: { user },
      error: userError,
    } = await supabase.auth.getUser();

    if (userError || !user) {
      setError(t.loginError);
      setLoading(false);
      router.replace("/login");
      return;
    }

    const { error: insertError } = await supabase.from("workspaces").insert({
      name: name.trim(),
      business_type: businessType,
      currency_code: currencyCode,
      created_by: user.id,
    });

    if (insertError) {
      console.error("Workspace creation error:", insertError);
      setError(t.error);
      setLoading(false);
      return;
    }

    router.replace("/dashboard");
    router.refresh();
  }

  const inputClass =
    "w-full rounded-lg border border-nexa-border/70 bg-nexa-bg px-3.5 py-2.5 text-sm text-nexa-text outline-none transition placeholder:text-nexa-muted/70 focus:border-nexa-secondary";

  const selectClass = `${inputClass} [&>option]:bg-nexa-sidebar [&>option]:text-nexa-text`;

  return (
    <main
      dir={isArabic ? "rtl" : "ltr"}
      lang={language}
      className={`flex min-h-screen flex-col items-center justify-center overflow-x-clip bg-nexa-bg px-4 py-6 text-nexa-text sm:py-12 ${
        isArabic ? "font-[var(--font-cairo)]" : "font-[var(--font-inter)]"
      }`}
    >
      <div className="w-full max-w-lg">
        {/* Top Controls + Brand Header */}
        <div className="mb-6 flex flex-col items-center sm:mb-8">
          <div className="mb-4 flex w-full justify-end">
            <div className="inline-flex rounded-lg border border-nexa-border/70 bg-nexa-card/70 p-0.5 text-xs">
              <button
                type="button"
                onClick={() => handleLanguageSwitch("ar")}
                className={`rounded-md px-2.5 py-1 font-medium transition ${
                  isArabic
                    ? "bg-nexa-primary text-white"
                    : "text-nexa-muted hover:text-nexa-text"
                }`}
              >
                العربية
              </button>
              <button
                type="button"
                onClick={() => handleLanguageSwitch("en")}
                className={`rounded-md px-2.5 py-1 font-medium transition ${
                  !isArabic
                    ? "bg-nexa-primary text-white"
                    : "text-nexa-muted hover:text-nexa-text"
                }`}
              >
                EN
              </button>
            </div>
          </div>

          <div
            dir="ltr"
            className="text-3xl font-black tracking-widest text-nexa-white"
          >
            {t.brand}
            <span className="text-nexa-secondary">.</span>
          </div>
          <div className="mt-1 text-[10px] font-semibold tracking-[0.35em] text-nexa-muted">
            {t.subtitle}
          </div>
        </div>

        {/* Main Card */}
        <section className="rounded-2xl border border-nexa-border/70 bg-nexa-card/70 p-5 backdrop-blur sm:p-8">
          <div className="mb-5 border-b border-nexa-border/70 pb-4 sm:mb-6 sm:pb-5">
            <span className="inline-flex items-center rounded-md border border-nexa-secondary/25 bg-nexa-secondary/10 px-2.5 py-1 text-[11px] font-semibold text-nexa-secondary">
              {t.step}
            </span>

            <h1 className="mt-3 text-lg font-bold text-nexa-white sm:text-2xl">
              {t.title}
            </h1>
            <p className="mt-1.5 text-xs leading-6 text-nexa-muted sm:text-sm">
              {t.description}
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="workspace-name"
                className="mb-1.5 block text-xs font-medium text-nexa-silver"
              >
                {t.workspaceName} *
              </label>

              <input
                id="workspace-name"
                type="text"
                value={name}
                onChange={(event) => setName(event.target.value)}
                placeholder={t.workspacePlaceholder}
                required
                maxLength={100}
                className={inputClass}
              />
            </div>

            <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 sm:gap-4">
              <div>
                <label
                  htmlFor="business-type"
                  className="mb-1.5 block text-xs font-medium text-nexa-silver"
                >
                  {t.businessType}
                </label>

                <select
                  id="business-type"
                  value={businessType}
                  onChange={(event) => setBusinessType(event.target.value)}
                  className={selectClass}
                >
                  {Object.entries(t.businessTypes).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="currency"
                  className="mb-1.5 block text-xs font-medium text-nexa-silver"
                >
                  {t.currency}
                </label>

                <select
                  id="currency"
                  value={currencyCode}
                  onChange={(event) => setCurrencyCode(event.target.value)}
                  className={selectClass}
                >
                  {Object.entries(t.currencies).map(([value, label]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {error && (
              <p
                role="alert"
                className="rounded-lg border border-rose-400/30 bg-rose-400/10 px-4 py-2.5 text-xs font-medium text-rose-300"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="mt-2 min-h-[46px] w-full rounded-lg bg-nexa-secondary px-5 py-3 text-sm font-semibold text-nexa-bg transition hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {loading ? t.loading : t.submit}
            </button>
          </form>
        </section>

        <p className="mt-5 text-center text-xs text-nexa-muted sm:mt-6">
          {t.footer}
        </p>
      </div>
    </main>
  );
}
