import Link from "next/link";
import { cookies } from "next/headers";
import LanguageSwitcher from "@/app/components/language-switcher";

export default async function HomePage() {
  const cookieStore = await cookies();
  const isArabic = cookieStore.get("nexa-language")?.value === "ar";
  const language = isArabic ? "ar" : "en";

  const t = {
    signIn: isArabic ? "تسجيل الدخول" : "Sign in",
    getStarted: isArabic ? "ابدأ الآن" : "Get started",
    platform: isArabic
      ? "منصة ذكاء الأعمال وتحليل البيانات"
      : "BUSINESS INTELLIGENCE PLATFORM",
    title: isArabic ? "حوّل بياناتك إلى" : "Turn your data into",
    highlight: isArabic ? "قرارات أكثر ذكاءً." : "smarter decisions.",
    description: isArabic
      ? "افهم أداء أعمالك، وتابع إيراداتك، واتخذ قرارات واثقة اعتمادًا على بياناتك، كل ذلك من خلال مساحة عمل واحدة متكاملة."
      : "Understand your business performance, monitor your revenue, and make confident decisions with your data — all in one powerful workspace.",
    createAccount: isArabic ? "أنشئ حسابك" : "Create your account",
    workspaceLogin: isArabic
      ? "سجّل الدخول إلى مساحة عملك"
      : "Sign in to your workspace",
    slogan: isArabic
      ? "مساحة عمل واحدة. رؤى واضحة. قرارات أفضل."
      : "One workspace. Clear insights. Better decisions.",
    revenueTitle: isArabic ? "متابعة الإيرادات" : "Revenue tracking",
    revenueDescription: isArabic
      ? "تابع دخل أعمالك وافهم كيف تتغير إيراداتك بمرور الوقت."
      : "Monitor business income and understand how your revenue changes over time.",
    salesTitle: isArabic ? "أداء المبيعات" : "Sales performance",
    salesDescription: isArabic
      ? "نظّم عمليات البيع واكتشف الأنماط المهمة في مبيعاتك."
      : "Organize your orders and discover meaningful patterns in your sales.",
    customersTitle: isArabic ? "رؤى العملاء" : "Customer insights",
    customersDescription: isArabic
      ? "احتفظ ببيانات عملائك منظمة وافهم جمهور أعمالك بشكل أفضل."
      : "Keep customer information organized and understand your business audience.",
    rights: isArabic ? "جميع الحقوق محفوظة." : "All rights reserved.",
  };

  return (
    <main
      dir={isArabic ? "rtl" : "ltr"}
      lang={language}
      className={`min-h-screen overflow-x-clip bg-nexa-bg text-nexa-text ${
        isArabic ? "font-[var(--font-cairo)]" : "font-[var(--font-inter)]"
      }`}
    >
      {/* Top Navbar */}
      <nav className="sticky top-0 z-30 border-b border-nexa-border/50 bg-nexa-bg/85 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-4 sm:px-6 sm:py-5">
          <Link
            href="/"
            dir="ltr"
            className="shrink-0 text-xl font-black tracking-[0.2em] text-nexa-white sm:text-2xl"
          >
            NEXA<span className="text-nexa-secondary">.</span>
          </Link>

          <div className="flex shrink-0 items-center gap-2 sm:gap-4">
            <LanguageSwitcher language={language} />

            <Link
              href="/login"
              className="hidden text-sm font-medium text-nexa-silver transition hover:text-nexa-white sm:inline-block"
            >
              {t.signIn}
            </Link>

            <Link
              href="/signup"
              className="rounded-xl bg-nexa-primary px-3.5 py-2.5 text-xs font-semibold text-white transition hover:opacity-90 sm:px-5 sm:py-2.5 sm:text-sm"
            >
              {t.getStarted}
            </Link>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative mx-auto flex min-h-[72vh] max-w-7xl flex-col items-center justify-center px-4 py-14 text-center sm:min-h-[80vh] sm:px-6 sm:py-24">
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[280px] w-[280px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-nexa-primary/15 blur-[100px] sm:h-[420px] sm:w-[420px] sm:blur-[120px]" />

        <div className="relative z-10 max-w-4xl">
          <p className="mb-5 text-[11px] font-semibold uppercase tracking-[0.25em] text-nexa-secondary sm:mb-7 sm:text-sm sm:tracking-[0.35em]">
            {t.platform}
          </p>

          <h1 className="text-3xl font-bold leading-tight tracking-tight text-nexa-white sm:text-5xl lg:text-7xl">
            {t.title}
            <span className="mt-1 block text-nexa-secondary">
              {t.highlight}
            </span>
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-nexa-muted sm:mt-8 sm:text-lg sm:leading-8">
            {t.description}
          </p>

          <div className="mt-8 flex flex-col justify-center gap-3 sm:mt-10 sm:flex-row sm:gap-4">
            <Link
              href="/signup"
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl bg-nexa-primary px-8 py-3.5 text-sm font-semibold text-white transition hover:opacity-90"
            >
              {t.createAccount}
            </Link>

            <Link
              href="/login"
              className="inline-flex min-h-[48px] items-center justify-center rounded-xl border border-nexa-border/80 bg-nexa-card/50 px-8 py-3.5 text-sm font-semibold text-nexa-silver transition hover:border-nexa-secondary hover:text-nexa-white"
            >
              {t.workspaceLogin}
            </Link>
          </div>

          <p className="mt-6 text-xs tracking-wide text-nexa-muted/80 sm:mt-8">
            {t.slogan}
          </p>
        </div>
      </section>

      {/* Features Section */}
      <section className="border-t border-nexa-border/70 bg-nexa-sidebar/60">
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-4 py-12 sm:grid-cols-3 sm:gap-6 sm:px-6 sm:py-16">
          <div className="rounded-2xl border border-nexa-border/70 bg-nexa-card/60 p-5 transition hover:border-nexa-secondary/40 sm:p-6">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-nexa-primary/15 text-nexa-secondary">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <path d="M3 3v18h18" />
                <path d="m7 14 4-4 4 4 5-6" />
              </svg>
            </div>
            <h2 className="text-base font-semibold text-nexa-white sm:text-lg">
              {t.revenueTitle}
            </h2>
            <p className="mt-2 text-xs leading-6 text-nexa-muted sm:mt-3 sm:text-sm sm:leading-7">
              {t.revenueDescription}
            </p>
          </div>

          <div className="rounded-2xl border border-nexa-border/70 bg-nexa-card/60 p-5 transition hover:border-nexa-secondary/40 sm:p-6">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-nexa-primary/15 text-nexa-secondary">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <path d="M4 2h16v20l-4-2-4 2-4-2-4 2z" />
                <path d="M8 8h8M8 12h8M8 16h4" />
              </svg>
            </div>
            <h2 className="text-base font-semibold text-nexa-white sm:text-lg">
              {t.salesTitle}
            </h2>
            <p className="mt-2 text-xs leading-6 text-nexa-muted sm:mt-3 sm:text-sm sm:leading-7">
              {t.salesDescription}
            </p>
          </div>

          <div className="rounded-2xl border border-nexa-border/70 bg-nexa-card/60 p-5 transition hover:border-nexa-secondary/40 sm:p-6">
            <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-xl bg-nexa-primary/15 text-nexa-secondary">
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.7"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                <circle cx="10" cy="7" r="4" />
                <path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
              </svg>
            </div>
            <h2 className="text-base font-semibold text-nexa-white sm:text-lg">
              {t.customersTitle}
            </h2>
            <p className="mt-2 text-xs leading-6 text-nexa-muted sm:mt-3 sm:text-sm sm:leading-7">
              {t.customersDescription}
            </p>
          </div>
        </div>
      </section>

      <footer className="border-t border-nexa-border/70 px-4 py-6 text-center sm:px-6 sm:py-7">
        <p className="text-xs text-nexa-muted">
          © {new Date().getFullYear()} NEXA Analytics. {t.rights}
        </p>
      </footer>
    </main>
  );
}
