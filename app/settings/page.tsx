import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { cookies } from "next/headers";
import { revalidatePath } from "next/cache";
import Link from "next/link";
import LanguageSwitcher from "@/app/components/language-switcher";

type Language = "ar" | "en";

type SettingsPageProps = {
  searchParams: Promise<{
    success?: string;
    error?: string;
  }>;
};

const navigation = [
  { key: "dashboard", href: "/dashboard", icon: "grid" },
  { key: "customers", href: "/customers", icon: "users" },
  { key: "sales", href: "/sales", icon: "receipt" },
  { key: "expenses", href: "/expenses", icon: "wallet" },
  { key: "products", href: "/products", icon: "box" },
] as const;

function NavIcon({ name }: { name: string }) {
  const paths: Record<string, React.ReactNode> = {
    grid: (
      <>
        <rect x="3" y="3" width="7" height="7" rx="1" />
        <rect x="14" y="3" width="7" height="7" rx="1" />
        <rect x="3" y="14" width="7" height="7" rx="1" />
        <rect x="14" y="14" width="7" height="7" rx="1" />
      </>
    ),
    users: (
      <>
        <path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
        <circle cx="10" cy="7" r="4" />
        <path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
    receipt: (
      <>
        <path d="M4 2h16v20l-4-2-4 2-4-2-4 2z" />
        <path d="M8 8h8M8 12h8M8 16h4" />
      </>
    ),
    box: (
      <>
        <path d="m12 3 9 5-9 5-9-5 9-5Z" />
        <path d="m3 8 9 5 9-5M3 8v9l9 5 9-5V8M12 13v9" />
      </>
    ),
    wallet: (
      <>
        <rect x="3" y="5" width="18" height="15" rx="2" />
        <path d="M3 9h18M16 14h2" />
        <path d="M6 5V3h12v2" />
      </>
    ),
  };

  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="h-5 w-5"
      aria-hidden="true"
    >
      {paths[name] ?? paths.grid}
    </svg>
  );
}

const translations = {
  ar: {
    title: "الإعدادات",
    subtitle: "إدارة إعدادات مساحة العمل وتفضيلاتها.",
    back: "العودة إلى لوحة التحكم",
    workspace: "إعدادات مساحة العمل",
    workspaceDesc: "تعديل المعلومات الأساسية لنشاطك التجاري.",
    workspaceName: "اسم مساحة العمل",
    businessType: "نوع النشاط التجاري",
    currency: "العملة",
    general: "عام",
    retail: "تجارة التجزئة",
    services: "خدمات",
    ecommerce: "تجارة إلكترونية",
    other: "أخرى",
    save: "حفظ التغييرات",
    saving: "حفظ...",
    account: "معلومات الحساب",
    accountDesc: "معلومات حسابك الشخصي.",
    email: "البريد الإلكتروني",
    name: "الاسم",
    accountNote: "يمكنك إدارة بيانات حسابك من إعدادات الحساب.",
    security: "الأمان",
    securityDesc: "حافظي على أمان حسابك.",
    password: "كلمة المرور",
    changePassword: "تغيير كلمة المرور",
    success: "تم حفظ إعدادات مساحة العمل بنجاح.",
    error: "حدث خطأ أثناء حفظ الإعدادات. حاولي مرة أخرى.",
    required: "يرجى إدخال اسم مساحة العمل.",
    notProvided: "غير متوفر",
    signedIn: "مسجل الدخول بواسطة",
    dashboard: "الرئيسية",
    customers: "العملاء",
    sales: "المبيعات",
    expenses: "المصروفات",
    products: "المنتجات",
    currencies: {
      ILS: "شيكل إسرائيلي (ILS)",
      USD: "دولار أمريكي (USD)",
      EUR: "يورو (EUR)",
      JOD: "دينار أردني (JOD)",
    },
  },
  en: {
    title: "Settings",
    subtitle: "Manage your workspace settings and preferences.",
    back: "Back to Dashboard",
    workspace: "Workspace Settings",
    workspaceDesc: "Update your business workspace information.",
    workspaceName: "Workspace Name",
    businessType: "Business Type",
    currency: "Currency",
    general: "General",
    retail: "Retail",
    services: "Services",
    ecommerce: "E-commerce",
    other: "Other",
    save: "Save Changes",
    saving: "Saving...",
    account: "Account Information",
    accountDesc: "Your personal account information.",
    email: "Email Address",
    name: "Full Name",
    accountNote: "You can manage your account details from account settings.",
    security: "Security",
    securityDesc: "Keep your account secure.",
    password: "Password",
    changePassword: "Change Password",
    success: "Workspace settings saved successfully.",
    error: "Something went wrong while saving settings. Please try again.",
    required: "Please enter a workspace name.",
    notProvided: "Not provided",
    signedIn: "SIGNED IN AS",
    dashboard: "Home",
    customers: "Customers",
    sales: "Sales",
    expenses: "Expenses",
    products: "Products",
    currencies: {
      ILS: "Israeli Shekel (ILS)",
      USD: "US Dollar (USD)",
      EUR: "Euro (EUR)",
      JOD: "Jordanian Dinar (JOD)",
    },
  },
};

const inputClass =
  "w-full rounded-xl border border-nexa-border/70 bg-nexa-bg px-3.5 py-3 text-sm text-nexa-text outline-none transition placeholder:text-nexa-muted/70 focus:border-nexa-secondary sm:px-4";

const labelClass = "mb-2 block text-xs font-medium text-nexa-silver sm:text-sm";

async function updateWorkspace(formData: FormData) {
  "use server";

  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const workspaceId = String(formData.get("workspaceId") ?? "");
  const name = String(formData.get("name") ?? "").trim();
  const businessType = String(formData.get("businessType") ?? "");
  const currency = String(formData.get("currency") ?? "");

  if (!workspaceId || !name) {
    redirect("/settings?error=required");
  }

  const allowedBusinessTypes = [
    "general",
    "retail",
    "services",
    "ecommerce",
    "other",
  ];

  const allowedCurrencies = ["ILS", "USD", "EUR", "JOD"];

  if (
    !allowedBusinessTypes.includes(businessType) ||
    !allowedCurrencies.includes(currency)
  ) {
    redirect("/settings?error=invalid");
  }
const { data: membership, error: membershipError } =
  await supabase
    .from("workspace_members")
    .select("workspace_id, role")
    .eq("workspace_id", workspaceId)
    .eq("user_id", user.id)
    .maybeSingle();

if (
  membershipError ||
  !membership ||
  !["owner", "admin"].includes(membership.role)
) {
  redirect("/settings?error=save");
}

  const { error } = await supabase
    .from("workspaces")
    .update({
      name,
      business_type: businessType,
      currency_code: currency,
    })
    .eq("id", workspaceId);

  if (error) {
    redirect("/settings?error=save");
  }

  revalidatePath("/settings");
  revalidatePath("/dashboard");
  revalidatePath("/customers");
  revalidatePath("/products");
  revalidatePath("/sales");
  revalidatePath("/expenses");
  revalidatePath("/reports");

  redirect("/settings?success=updated");
}

export default async function SettingsPage({
  searchParams,
}: SettingsPageProps) {
  await connection();

  const params = await searchParams;
  const cookieStore = await cookies();

  const language: Language =
    cookieStore.get("nexa-language")?.value === "ar" ? "ar" : "en";

  const isArabic = language === "ar";
  const t = translations[language];

  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: memberships } = await supabase
    .from("workspace_members")
    .select("workspace_id")
    .eq("user_id", user.id);

  const workspaceIds = memberships?.map((item) => item.workspace_id) ?? [];

  if (workspaceIds.length === 0) {
    redirect("/onboarding");
  }

  const { data: workspaces } = await supabase
    .from("workspaces")
    .select("id, name, business_type, currency_code")
    .in("id", workspaceIds)
    .order("created_at", { ascending: true });

  const workspace = workspaces?.[0];

  if (!workspace) {
    redirect("/onboarding");
  }

  const businessTypes = [
    { value: "general", label: t.general },
    { value: "retail", label: t.retail },
    { value: "services", label: t.services },
    { value: "ecommerce", label: t.ecommerce },
    { value: "other", label: t.other },
  ];

  const currencies = [
    { value: "ILS", label: t.currencies.ILS },
    { value: "USD", label: t.currencies.USD },
    { value: "EUR", label: t.currencies.EUR },
    { value: "JOD", label: t.currencies.JOD },
  ];

  const success = params.success === "updated";
  const error = Boolean(params.error);

  const displayName =
    user.user_metadata?.full_name ||
    user.email?.split("@")[0] ||
    t.notProvided;

  return (
    <main
      dir={isArabic ? "rtl" : "ltr"}
      lang={language}
      className={`min-h-screen overflow-x-clip bg-nexa-bg pb-24 text-nexa-text lg:pb-10 ${
        isArabic ? "font-[var(--font-cairo)]" : "font-[var(--font-inter)]"
      }`}
    >
      <header className="sticky top-0 z-30 border-b border-nexa-border/70 bg-nexa-sidebar/95 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1500px] items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-3">
            <Link
              href="/dashboard"
              className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-nexa-border/70 bg-nexa-card/70 text-lg font-black text-nexa-secondary"
            >
              N
            </Link>

            <div className="min-w-0">
              <p dir="ltr" className="text-start font-bold tracking-wide text-nexa-white">
                NEXA<span className="text-nexa-secondary">.</span>
              </p>
              <p className="max-w-[150px] truncate text-xs text-nexa-muted sm:max-w-[260px]">
                {workspace.name}
              </p>
            </div>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <LanguageSwitcher language={language} />
            <Link
              href="/dashboard"
              className="rounded-xl border border-nexa-border/70 bg-nexa-card/70 px-3 py-2 text-xs font-medium text-nexa-silver transition hover:border-nexa-secondary hover:text-nexa-white sm:px-4 sm:text-sm"
            >
              <span className="hidden sm:inline">{t.back}</span>
              <span className="sm:hidden">{t.dashboard}</span>
            </Link>
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-[1100px] px-4 py-6 sm:px-6 sm:py-10 lg:px-8">
        <div className="mb-6 sm:mb-8">
          <div className="mb-2.5 flex items-center gap-2 text-xs text-nexa-muted sm:text-sm">
            <Link href="/dashboard" className="transition hover:text-nexa-secondary">
              NEXA
            </Link>
            <span>/</span>
            <span className="text-nexa-text">{t.title}</span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-nexa-white sm:text-3xl">
            {t.title}
          </h1>
          <p className="mt-1.5 text-xs text-nexa-muted sm:text-base">
            {t.subtitle}
          </p>
        </div>

        {success && (
          <div
            role="status"
            className="mb-5 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-xs text-emerald-300 sm:mb-6 sm:text-sm"
          >
            {t.success}
          </div>
        )}

        {error && (
          <div
            role="alert"
            className="mb-5 rounded-xl border border-rose-500/30 bg-rose-500/10 px-4 py-3 text-xs text-rose-300 sm:mb-6 sm:text-sm"
          >
            {params.error === "required" ? t.required : t.error}
          </div>
        )}

        <div className="space-y-5 sm:space-y-6">
          {/* Workspace Settings */}
          <section className="overflow-hidden rounded-2xl border border-nexa-border/70 bg-nexa-card/70">
            <div className="border-b border-nexa-border/70 px-4 py-4 sm:px-7 sm:py-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-nexa-primary/15 text-nexa-secondary sm:h-11 sm:w-11">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    className="h-5 w-5"
                    aria-hidden="true"
                  >
                    <path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4" />
                    <path d="M9 9v.01M9 12v.01M9 15v.01M9 18v.01M15 12v.01M15 15v.01M15 18v.01" />
                  </svg>
                </div>

                <div className="min-w-0">
                  <h2 className="text-sm font-semibold text-nexa-white sm:text-base">
                    {t.workspace}
                  </h2>
                  <p className="mt-0.5 text-xs text-nexa-muted sm:text-sm">
                    {t.workspaceDesc}
                  </p>
                </div>
              </div>
            </div>

            <form action={updateWorkspace} className="space-y-5 p-4 sm:space-y-6 sm:p-7">
              <input type="hidden" name="workspaceId" value={workspace.id} />

              <div>
                <label htmlFor="workspace-name" className={labelClass}>
                  {t.workspaceName}
                </label>
                <input
                  id="workspace-name"
                  name="name"
                  type="text"
                  required
                  maxLength={100}
                  defaultValue={workspace.name}
                  className={inputClass}
                  placeholder={t.workspaceName}
                />
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5">
                <div>
                  <label htmlFor="business-type" className={labelClass}>
                    {t.businessType}
                  </label>

                  <select
                    id="business-type"
                    name="businessType"
                    defaultValue={workspace.business_type || "general"}
                    className={`${inputClass} [&>option]:bg-nexa-sidebar [&>option]:text-nexa-text`}
                  >
                    {businessTypes.map((type) => (
                      <option key={type.value} value={type.value}>
                        {type.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label htmlFor="currency" className={labelClass}>
                    {t.currency}
                  </label>

                  <select
                    id="currency"
                    name="currency"
                    defaultValue={workspace.currency_code || "ILS"}
                    className={`${inputClass} [&>option]:bg-nexa-sidebar [&>option]:text-nexa-text`}
                  >
                    {currencies.map((currency) => (
                      <option key={currency.value} value={currency.value}>
                        {currency.label}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="flex justify-end border-t border-nexa-border/70 pt-4 sm:pt-5">
                <button
                  type="submit"
                  className="min-h-[46px] w-full rounded-xl bg-nexa-primary px-6 py-3 text-sm font-semibold text-white transition hover:opacity-95 sm:w-auto"
                >
                  {t.save}
                </button>
              </div>
            </form>
          </section>

          {/* Account Information */}
          <section className="overflow-hidden rounded-2xl border border-nexa-border/70 bg-nexa-card/70">
            <div className="border-b border-nexa-border/70 px-4 py-4 sm:px-7 sm:py-5">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-sky-500/10 text-nexa-secondary sm:h-11 sm:w-11">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    className="h-5 w-5"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="8" r="4" />
                    <path d="M4 21v-2a8 8 0 0 1 16 0v2" />
                  </svg>
                </div>

                <div className="min-w-0">
                  <h2 className="text-sm font-semibold text-nexa-white sm:text-base">
                    {t.account}
                  </h2>
                  <p className="mt-0.5 text-xs text-nexa-muted sm:text-sm">
                    {t.accountDesc}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 p-4 sm:grid-cols-2 sm:gap-5 sm:p-7">
              <div className="min-w-0">
                <p className={labelClass}>{t.name}</p>
                <div className="truncate rounded-xl border border-nexa-border/70 bg-nexa-bg px-4 py-3 text-sm text-nexa-silver">
                  {displayName}
                </div>
              </div>

              <div className="min-w-0">
                <p className={labelClass}>{t.email}</p>
                <div
                  dir="ltr"
                  className="break-all rounded-xl border border-nexa-border/70 bg-nexa-bg px-4 py-3 text-left text-sm text-nexa-silver"
                >
                  {user.email || t.notProvided}
                </div>
              </div>
            </div>
          </section>

          {/* Security */}
          <section className="overflow-hidden rounded-2xl border border-nexa-border/70 bg-nexa-card/70">
            <div className="flex flex-col gap-4 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-7">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-500/10 text-emerald-400 sm:h-11 sm:w-11">
                  <svg
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    className="h-5 w-5"
                    aria-hidden="true"
                  >
                    <rect x="4" y="10" width="16" height="11" rx="2" />
                    <path d="M8 10V7a4 4 0 1 1 8 0v3" />
                    <path d="M12 14v3" />
                  </svg>
                </div>

                <div className="min-w-0">
                  <h2 className="text-sm font-semibold text-nexa-white sm:text-base">
                    {t.security}
                  </h2>
                  <p className="mt-0.5 text-xs text-nexa-muted sm:text-sm">
                    {t.securityDesc}
                  </p>
                </div>
              </div>

              <Link
                href="/forgot-password"
                className="inline-flex min-h-[44px] w-full items-center justify-center rounded-xl border border-nexa-border/70 bg-nexa-bg/80 px-5 py-3 text-sm font-medium text-nexa-silver transition hover:border-nexa-secondary hover:text-nexa-white sm:w-auto"
              >
                {t.changePassword}
              </Link>
            </div>
          </section>
        </div>

        <footer className="mt-8 border-t border-nexa-border/70 pt-5 text-center sm:mt-10">
          <p className="text-[10px] font-semibold tracking-[0.2em] text-nexa-muted">
            {t.signedIn}
          </p>
          <p dir="ltr" className="mt-2 break-all text-xs text-nexa-silver">
            {user.email}
          </p>
          <p className="mt-4 text-xs text-nexa-muted/70">NEXA Analytics</p>
        </footer>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="nexa-mobile-nav lg:hidden" aria-label={t.title}>
        {navigation.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="nexa-mobile-nav-link"
          >
            <NavIcon name={item.icon} />
            <span className="max-w-full truncate">{t[item.key]}</span>
          </Link>
        ))}
      </nav>
    </main>
  );
}
