
import Link from "next/link";
import { cookies } from "next/headers";

export default async function HomePage() {
  const cookieStore = await cookies();
  const isArabic = cookieStore.get("nexa-language")?.value === "ar";

  const t = {
    signIn: isArabic ? "تسجيل الدخول" : "Sign in",
    getStarted: isArabic ? "ابدأ الآن" : "Get started",
    platform: isArabic
      ? "منصة ذكاء الأعمال وتحليل البيانات"
      : "BUSINESS INTELLIGENCE PLATFORM",
    title: isArabic
      ? "حوّل بياناتك إلى"
      : "Turn your data into",
    highlight: isArabic
      ? "قرارات أكثر ذكاءً."
      : "smarter decisions.",
    description: isArabic
      ? "افهم أداء أعمالك، وتابع إيراداتك، واتخذ قرارات واثقة اعتمادًا على بياناتك، كل ذلك من خلال مساحة عمل واحدة متكاملة."
      : "Understand your business performance, monitor your revenue, and make confident decisions with your data — all in one powerful workspace.",
    createAccount: isArabic
      ? "أنشئ حسابك"
      : "Create your account",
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
    rights: isArabic
      ? "جميع الحقوق محفوظة."
      : "All rights reserved.",
  };

  return (
    <main
      dir={isArabic ? "rtl" : "ltr"}
      lang={isArabic ? "ar" : "en"}
      className={`min-h-screen overflow-hidden bg-[#080d18] text-white ${
        isArabic
          ? "font-[var(--font-cairo)]"
          : "font-[var(--font-inter)]"
      }`}
    >
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-7">
        <Link
          href="/"
          dir="ltr"
          className="text-2xl font-bold tracking-[0.2em]"
        >
          NEXA<span className="text-blue-400">.</span>
        </Link>

        <div className="flex items-center gap-5">
          <Link
            href="/login"
            className="text-sm text-gray-300 transition hover:text-white"
          >
            {t.signIn}
          </Link>

          <Link
            href="/signup"
            className="rounded-lg bg-blue-600 px-5 py-3 text-sm font-semibold transition hover:bg-blue-500"
          >
            {t.getStarted}
          </Link>
        </div>
      </nav>

      <section className="relative mx-auto flex min-h-[80vh] max-w-7xl flex-col items-center justify-center px-6 py-24 text-center">
        <div className="absolute left-1/2 top-1/2 -z-0 h-[420px] w-[420px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-blue-600/10 blur-[120px]" />

        <div className="relative z-10 max-w-4xl">
          <p className="mb-7 text-xs font-semibold tracking-[0.35em] text-blue-400 sm:text-sm">
            {t.platform}
          </p>

          <h1 className="text-5xl font-semibold leading-tight tracking-tight sm:text-7xl">
            {t.title}
            <span className="block text-blue-400">
              {t.highlight}
            </span>
          </h1>

          <p className="mx-auto mt-8 max-w-2xl text-base leading-8 text-gray-400 sm:text-lg">
            {t.description}
          </p>

          <div className="mt-10 flex flex-col justify-center gap-4 sm:flex-row">
            <Link
              href="/signup"
              className="rounded-lg bg-blue-600 px-8 py-4 text-sm font-semibold transition hover:bg-blue-500"
            >
              {t.createAccount}
            </Link>

            <Link
              href="/login"
              className="rounded-lg border border-white/15 px-8 py-4 text-sm font-semibold text-gray-200 transition hover:border-blue-400 hover:text-white"
            >
              {t.workspaceLogin}
            </Link>
          </div>

          <p className="mt-8 text-xs tracking-wide text-gray-500">
            {t.slogan}
          </p>
        </div>
      </section>

      <section className="border-t border-white/10 bg-[#0b1220]">
        <div className="mx-auto grid max-w-7xl gap-10 px-6 py-16 sm:grid-cols-3">
          <div>
            <h2 className="text-lg font-semibold">
              {t.revenueTitle}
            </h2>
            <p className="mt-3 text-sm leading-7 text-gray-400">
              {t.revenueDescription}
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold">
              {t.salesTitle}
            </h2>
            <p className="mt-3 text-sm leading-7 text-gray-400">
              {t.salesDescription}
            </p>
          </div>

          <div>
            <h2 className="text-lg font-semibold">
              {t.customersTitle}
            </h2>
            <p className="mt-3 text-sm leading-7 text-gray-400">
              {t.customersDescription}
            </p>
          </div>
        </div>
      </section>

      <footer className="border-t border-white/10 px-6 py-7 text-center">
        <p className="text-xs text-gray-500">
          © {new Date().getFullYear()} NEXA Analytics.{" "}
          {t.rights}
        </p>
      </footer>
    </main>
  );
}
