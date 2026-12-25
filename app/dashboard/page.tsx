import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { cookies } from "next/headers";
import Link from "next/link";
import LanguageSwitcher from "@/app/components/language-switcher";

type Language = "ar" | "en";

const translations = {
  ar: {
    welcome: "أهلاً بك",
    subtitle: "ملخص سريع لأداء مساحة العمل والوصول للعمليات اليومية.",
    overview: "نظرة عامة",
    totalSales: "إجمالي المبيعات",
    totalCustomers: "العملاء",
    totalExpenses: "إجمالي المصروفات",
    netProfit: "صافي الربح",
    overviewHint: "إحصائيات مساحة العمل الحالية",
    management: "الوصول السريع والإدارة",
    customers: "العملاء",
    customersDesc: "إدارة بيانات العملاء والمتابعة.",
    products: "المنتجات والخدمات",
    productsDesc: "تنظيم الكتالوج والأسعار.",
    sales: "المبيعات والفواتير",
    salesDesc: "إنشاء الفواتير وحالة الدفع.",
    expenses: "المصروفات",
    expensesDesc: "تسجيل وتصنيف التكاليف.",
    reports: "التقارير والتحليلات",
    reportsDesc: "رسوم بيانية وتحليل الأداء.",
    settings: "الإعدادات",
    settingsDesc: "تفضيلات مساحة العمل.",
    open: "فتح القسم",
    comingSoon: "قريباً",
    services: "خدمات",
    retail: "تجارة تجزئة",
    ecommerce: "تجارة إلكترونية",
    general: "نشاط عام",
    other: "أخرى",
    dashboard: "الرئيسية",
    newSale: "فاتورة جديدة",
    workspace: "مساحة العمل",
    businessType: "نوع النشاط",
    currency: "العملة",
    monthlyActivity: "الأداء خلال آخر 6 أشهر",
    salesLabel: "المبيعات",
    expensesLabel: "المصروفات",
    noChartData: "ستظهر البيانات هنا بعد تسجيل العمليات.",
    logout: "تسجيل الخروج",
  },
  en: {
    welcome: "Welcome back",
    subtitle: "A quick overview of your workspace and daily operations.",
    overview: "Overview",
    totalSales: "Total Sales",
    totalCustomers: "Customers",
    totalExpenses: "Total Expenses",
    netProfit: "Net Profit",
    overviewHint: "Current workspace statistics",
    management: "Quick Access & Management",
    customers: "Customers",
    customersDesc: "Manage customer records and follow-ups.",
    products: "Products & Services",
    productsDesc: "Organize your catalog and pricing.",
    sales: "Sales & Invoices",
    salesDesc: "Create invoices and track payments.",
    expenses: "Expenses",
    expensesDesc: "Record and categorize costs.",
    reports: "Reports & Analytics",
    reportsDesc: "Charts and performance insights.",
    settings: "Settings",
    settingsDesc: "Workspace preferences.",
    open: "Open section",
    comingSoon: "Coming soon",
    services: "Services",
    retail: "Retail",
    ecommerce: "E-commerce",
    general: "General",
    other: "Other",
    dashboard: "Home",
    newSale: "New Invoice",
    workspace: "Workspace",
    businessType: "Business type",
    currency: "Currency",
    monthlyActivity: "Performance over the last 6 months",
    salesLabel: "Sales",
    expensesLabel: "Expenses",
    noChartData: "Your activity will appear here once you add records.",
    logout: "Log out",
  },
};

const businessTypes: Record<string, keyof typeof translations.ar> = {
  services: "services",
  retail: "retail",
  ecommerce: "ecommerce",
  general: "general",
  other: "other",
};

const navigation = [
  { key: "dashboard", href: "/dashboard", icon: "grid" },
  { key: "customers", href: "/customers", icon: "users" },
  { key: "sales", href: "/sales", icon: "receipt" },
  { key: "products", href: "/products", icon: "box" },
  { key: "expenses", href: "/expenses", icon: "wallet" },
  { key: "reports", href: "/reports", icon: "chart" },
] as const;

function Icon({
  name,
  className = "h-4 w-4",
}: {
  name: string;
  className?: string;
}) {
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
    chart: (
      <>
        <path d="M3 3v18h18" />
        <path d="m7 14 4-4 4 3 6-7" />
      </>
    ),
    settings: (
      <>
        <circle cx="12" cy="12" r="3" />
        <path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.6a8 8 0 0 1-1.7 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.7-1l-1.7.6-1.4-2.4 1.4-1.1a8 8 0 0 1 0-2l-1.4-1.1 1.4-2.4 1.7.6a8 8 0 0 1 1.7-1l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.7 1l1.7-.6 1.4 2.4-1.4 1.1a8 8 0 0 1 0 2Z" />
      </>
    ),
    trend: (
      <>
        <path d="m3 17 6-6 4 4 8-9" />
        <path d="M15 6h6v6" />
      </>
    ),
    plus: <path d="M12 5v14M5 12h14" />,
    logout: (
      <>
        <path d="M10 17l5-5-5-5M15 12H3" />
        <path d="M12 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7" />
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
      className={className}
      aria-hidden="true"
    >
      {paths[name] ?? paths.grid}
    </svg>
  );
}

function makeLine(values: number[]) {
  if (!values.length) return "";

  const max = Math.max(...values, 1);
  const min = Math.min(...values, 0);
  const range = max - min || 1;

  return values
    .map((value, index) => {
      const x = 3 + (index / Math.max(values.length - 1, 1)) * 94;
      const y = 35 - ((value - min) / range) * 28;
      return `${index === 0 ? "M" : "L"} ${x} ${y}`;
    })
    .join(" ");
}

function Sparkline({ values, color }: { values: number[]; color: string }) {
  const hasData = values.some((value) => value > 0);
  const path = makeLine(values);
  const max = Math.max(...values, 1);
  const min = Math.min(...values, 0);
  const range = max - min || 1;
  const lastY = 35 - ((values[values.length - 1] - min) / range) * 28;

  return (
    <svg viewBox="0 0 100 40" className="h-8 w-full sm:h-9" preserveAspectRatio="none">
      {hasData && (
        <>
          <path d={`${path} L 97 40 L 3 40 Z`} fill={color} opacity="0.12" />
          <path
            d={path}
            fill="none"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="97" cy={lastY} r="2.4" fill={color} />
        </>
      )}
    </svg>
  );
}

export default async function DashboardPage() {
  await connection();

  const cookieStore = await cookies();
  const language: Language =
    cookieStore.get("nexa-language")?.value === "ar" ? "ar" : "en";

  const isArabic = language === "ar";
  const direction = isArabic ? "rtl" : "ltr";
  const t = translations[language];

  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: membership, error: membershipError } = await supabase
    .from("workspace_members")
    .select("workspace_id")
    .eq("user_id", user.id)
    .limit(1)
    .maybeSingle();

  if (membershipError) throw new Error(membershipError.message);
  if (!membership) redirect("/onboarding");

  const { data: workspace, error: workspaceError } = await supabase
    .from("workspaces")
    .select("id, name, business_type, currency_code")
    .eq("id", membership.workspace_id)
    .maybeSingle();

  if (workspaceError) throw new Error(workspaceError.message);
  if (!workspace) redirect("/onboarding");

  const [
    { data: sales, error: salesError },
    { data: expenses, error: expensesError },
    { count: customersCount, error: customersError },
  ] = await Promise.all([
    supabase
      .from("sales")
      .select("total, status, sale_date")
      .eq("workspace_id", workspace.id)
      .neq("status", "cancelled"),

    supabase
      .from("expenses")
      .select("amount, expense_date")
      .eq("workspace_id", workspace.id),

    supabase
      .from("customers")
      .select("id", { count: "exact", head: true })
      .eq("workspace_id", workspace.id),
  ]);

  if (salesError) throw new Error(salesError.message);
  if (expensesError) throw new Error(expensesError.message);
  if (customersError) throw new Error(customersError.message);

  const totalSales = (sales ?? []).reduce(
    (sum, sale) => sum + Number(sale.total || 0),
    0
  );

  const totalExpenses = (expenses ?? []).reduce(
    (sum, expense) => sum + Number(expense.amount || 0),
    0
  );

  const netProfit = totalSales - totalExpenses;

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat(isArabic ? "ar-PS" : "en-US", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);

  const businessTypeKey = businessTypes[workspace.business_type] ?? "other";

  const monthFormatter = new Intl.DateTimeFormat(
    isArabic ? "ar-PS" : "en-US",
    { month: "short" }
  );

  const monthlyData = Array.from({ length: 6 }, (_, index) => {
    const date = new Date();
    date.setDate(1);
    date.setMonth(date.getMonth() - (5 - index));

    const year = date.getFullYear();
    const month = date.getMonth();

    const monthSales = (sales ?? [])
      .filter((sale) => {
        if (!sale.sale_date) return false;
        const saleDate = new Date(`${sale.sale_date}T00:00:00`);
        return (
          saleDate.getFullYear() === year && saleDate.getMonth() === month
        );
      })
      .reduce((sum, sale) => sum + Number(sale.total || 0), 0);

    const monthExpenses = (expenses ?? [])
      .filter((expense) => {
        if (!expense.expense_date) return false;
        const expenseDate = new Date(`${expense.expense_date}T00:00:00`);
        return (
          expenseDate.getFullYear() === year && expenseDate.getMonth() === month
        );
      })
      .reduce((sum, expense) => sum + Number(expense.amount || 0), 0);

    return {
      label: monthFormatter.format(date),
      sales: monthSales,
      expenses: monthExpenses,
    };
  });

  const salesValues = monthlyData.map((item) => item.sales);
  const expenseValues = monthlyData.map((item) => item.expenses);

  const stats = [
    {
      key: "sales",
      title: t.totalSales,
      value: formatCurrency(totalSales),
      color: "#38BDF8",
      icon: "trend",
      values: salesValues,
    },
    {
      key: "customers",
      title: t.totalCustomers,
      value: (customersCount ?? 0).toLocaleString(isArabic ? "ar-PS" : "en-US"),
      color: "#2563EB",
      icon: "users",
      values: Array(6).fill(customersCount ?? 0),
    },
    {
      key: "expenses",
      title: t.totalExpenses,
      value: formatCurrency(totalExpenses),
      color: "#FBBF24",
      icon: "wallet",
      values: expenseValues,
    },
    {
      key: "profit",
      title: t.netProfit,
      value: formatCurrency(netProfit),
      color: netProfit >= 0 ? "#34D399" : "#FB7185",
      icon: "trend",
      values: salesValues.map((value, index) => value - expenseValues[index]),
    },
  ];

  const cards = [
    {
      title: t.customers,
      description: t.customersDesc,
      href: "/customers",
      icon: "users",
      available: true,
    },
    {
      title: t.products,
      description: t.productsDesc,
      href: "/products",
      icon: "box",
      available: true,
    },
    {
      title: t.sales,
      description: t.salesDesc,
      href: "/sales",
      icon: "receipt",
      available: true,
    },
    {
      title: t.expenses,
      description: t.expensesDesc,
      href: "/expenses",
      icon: "wallet",
      available: true,
    },
    {
      title: t.reports,
      description: t.reportsDesc,
      href: "/reports",
      icon: "chart",
      available: true,
    },
    {
      title: t.settings,
      description: t.settingsDesc,
      href: "/settings",
      icon: "settings",
      available: false,
    },
  ];

  const mobileNavigation = [
    navigation[0],
    navigation[2],
    navigation[1],
    navigation[4],
    navigation[3],
  ];

  const maxChartValue = Math.max(
    ...monthlyData.flatMap((item) => [item.sales, item.expenses]),
    1
  );

  return (
    <main
      dir={direction}
      lang={language}
      className={`nexa-dashboard min-h-screen overflow-x-clip bg-nexa-bg text-nexa-text lg:h-screen lg:overflow-hidden ${
        isArabic ? "font-[var(--font-cairo)]" : "font-[var(--font-inter)]"
      }`}
    >
      <div className="flex min-h-screen lg:h-full">
        {/* Desktop Sidebar */}
        <aside className="hidden w-60 shrink-0 flex-col border-s border-nexa-border/70 bg-nexa-sidebar lg:flex">
          <Link
            href="/dashboard"
            className="flex h-16 shrink-0 items-center gap-3 border-b border-nexa-border/70 px-5"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg border border-nexa-secondary/30 bg-nexa-secondary/10 text-nexa-secondary">
              <Icon name="grid" />
            </div>
            <div>
              <p
                dir="ltr"
                className="text-lg font-black tracking-widest text-nexa-white"
              >
                NEXA<span className="text-nexa-secondary">.</span>
              </p>
              <p className="text-[11px] text-nexa-muted">{t.dashboard}</p>
            </div>
          </Link>

          <nav className="flex-1 space-y-1 overflow-y-auto px-3 py-3">
            {navigation.map((item) => {
              const active = item.href === "/dashboard";

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`flex items-center gap-3 rounded-lg px-3.5 py-2 text-xs font-medium transition ${
                    active
                      ? "border border-nexa-secondary/25 bg-nexa-primary/20 font-semibold text-nexa-secondary"
                      : "text-nexa-muted hover:bg-white/[0.04] hover:text-nexa-text"
                  }`}
                >
                  <Icon name={item.icon} />
                  <span>{t[item.key]}</span>
                </Link>
              );
            })}

            <div className="my-2.5 border-t border-nexa-border/60" />

            <div className="flex items-center gap-3 rounded-lg px-3.5 py-2 text-xs text-nexa-muted/60">
              <Icon name="settings" />
              <span>{t.settings}</span>
              <span className="ms-auto rounded bg-white/5 px-1.5 py-0.5 text-[10px]">
                {t.comingSoon}
              </span>
            </div>
          </nav>

          <div className="shrink-0 border-t border-nexa-border/70 p-3">
            <div className="mb-2 flex items-center gap-2.5 rounded-lg border border-nexa-border/60 bg-nexa-card/60 p-2">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-nexa-primary/25 text-xs font-bold text-nexa-secondary">
                {workspace.name.slice(0, 1).toUpperCase()}
              </div>
              <div className="min-w-0">
                <p className="truncate text-xs font-semibold text-nexa-text">
                  {workspace.name}
                </p>
                <p className="text-[10px] text-nexa-muted">{t.workspace}</p>
              </div>
            </div>

            <form action="/auth/signout" method="post">
              <button
                type="submit"
                className="flex w-full items-center gap-2.5 rounded-lg px-3 py-1.5 text-xs font-medium text-nexa-muted transition hover:bg-rose-400/10 hover:text-rose-300"
              >
                <Icon name="logout" />
                {t.logout}
              </button>
            </form>
          </div>
        </aside>

        {/* Main Content */}
        <div className="flex min-h-screen min-w-0 flex-1 flex-col lg:h-full lg:min-h-0">
          <div className="mx-auto flex w-full max-w-7xl flex-1 flex-col gap-3.5 px-3.5 py-3.5 sm:gap-4 sm:px-6 sm:py-4 lg:min-h-0 lg:px-8">
            {/* Header */}
            <header className="flex shrink-0 flex-col gap-2.5 border-b border-nexa-border/70 pb-3 xl:flex-row xl:items-center xl:justify-between">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <div className="flex items-center gap-2">
                    <h1 className="text-lg font-bold tracking-tight text-nexa-white sm:text-xl">
                      {t.dashboard}
                    </h1>
                    <span className="rounded-md border border-nexa-secondary/30 bg-nexa-secondary/10 px-2 py-0.5 text-[10px] font-bold text-nexa-secondary lg:hidden">
                      NEXA
                    </span>
                  </div>
                  <p className="mt-0.5 text-[11px] leading-5 text-nexa-muted sm:text-xs">
                    {t.welcome}،{" "}
                    <span className="font-semibold text-nexa-silver">
                      {workspace.name}
                    </span>
                    <span className="hidden sm:inline"> — {t.subtitle}</span>
                  </p>
                </div>

                <Link
                  href="/sales"
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg bg-nexa-primary px-3 py-1.5 text-xs font-semibold text-white transition hover:opacity-90 xl:hidden"
                >
                  <Icon name="plus" className="h-3.5 w-3.5" />
                  {t.newSale}
                </Link>
              </div>

              <div className="no-scrollbar flex items-center gap-2 overflow-x-auto pb-0.5 xl:flex-wrap xl:overflow-visible xl:pb-0">
                <div className="shrink-0">
                  <LanguageSwitcher language={language} />
                </div>

                <div className="shrink-0 rounded-lg border border-nexa-border/70 bg-nexa-card/70 px-2.5 py-1.5 text-[11px] text-nexa-silver">
                  <span className="text-nexa-muted">{t.businessType}: </span>
                  {t[businessTypeKey]}
                </div>

                <div className="shrink-0 rounded-lg border border-nexa-border/70 bg-nexa-card/70 px-2.5 py-1.5 text-[11px] text-nexa-silver">
                  <span className="text-nexa-muted">{t.currency}: </span>
                  <span className="font-semibold text-nexa-secondary">
                    {workspace.currency_code}
                  </span>
                </div>

                <Link
                  href="/sales"
                  className="hidden items-center gap-1.5 rounded-lg bg-nexa-primary px-3.5 py-1.5 text-xs font-semibold text-white transition hover:opacity-90 xl:inline-flex"
                >
                  <Icon name="plus" className="h-3.5 w-3.5" />
                  {t.newSale}
                </Link>
              </div>
            </header>

            {/* Statistics */}
            <section className="shrink-0">
              <div className="mb-2 flex items-center justify-between">
                <h2 className="text-xs font-bold text-nexa-text sm:text-sm">
                  {t.overview}
                </h2>
                <span className="text-[10px] text-nexa-muted">
                  {t.overviewHint}
                </span>
              </div>

              <div className="nexa-kpi-grid grid grid-cols-2 gap-2.5 sm:gap-3 xl:grid-cols-4">
                {stats.map((stat) => (
                  <div
                    key={stat.key}
                    className="group relative min-w-0 overflow-hidden rounded-xl border border-nexa-border/70 bg-nexa-card/70 p-3 transition hover:border-nexa-secondary/40 hover:bg-nexa-card-hover sm:p-3.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="truncate text-[11px] font-medium text-nexa-muted sm:text-xs">
                        {stat.title}
                      </span>
                      <div
                        className="flex h-6 w-6 shrink-0 items-center justify-center rounded-md border sm:h-7 sm:w-7 sm:rounded-lg"
                        style={{
                          color: stat.color,
                          backgroundColor: `${stat.color}18`,
                          borderColor: `${stat.color}35`,
                        }}
                      >
                        <Icon name={stat.icon} className="h-3.5 w-3.5" />
                      </div>
                    </div>

                    <div className="mt-1.5 flex items-baseline gap-1 sm:mt-2 sm:gap-1.5">
                      <p className="min-w-0 truncate text-base font-black tabular-nums text-nexa-white sm:text-lg xl:text-xl">
                        {stat.value}
                      </p>
                      {stat.key !== "customers" && (
                        <span className="shrink-0 text-[9px] font-semibold text-nexa-muted sm:text-[10px]">
                          {workspace.currency_code}
                        </span>
                      )}
                    </div>

                    <div className="mt-1">
                      <Sparkline values={stat.values} color={stat.color} />
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Monthly Chart */}
            <section className="shrink-0 rounded-xl border border-nexa-border/70 bg-nexa-card/70 p-3.5 sm:p-4">
              <div className="mb-2.5 flex flex-wrap items-center justify-between gap-2">
                <h2 className="text-xs font-bold text-nexa-text sm:text-sm">
                  {t.monthlyActivity}
                </h2>

                <div className="flex items-center gap-3 text-[11px] sm:gap-4 sm:text-xs">
                  <span className="flex items-center gap-1.5 text-nexa-muted">
                    <span className="h-2 w-2 rounded-full bg-nexa-secondary sm:h-2.5 sm:w-2.5" />
                    {t.salesLabel}
                  </span>
                  <span className="flex items-center gap-1.5 text-nexa-muted">
                    <span className="h-2 w-2 rounded-full bg-amber-400 sm:h-2.5 sm:w-2.5" />
                    {t.expensesLabel}
                  </span>
                </div>
              </div>

              {monthlyData.some(
                (item) => item.sales > 0 || item.expenses > 0
              ) ? (
                <div className="no-scrollbar overflow-x-auto">
                  <div className="flex h-24 min-w-[360px] items-end justify-between gap-3 border-b border-nexa-border/70 px-1 sm:h-28 sm:gap-6">
                    {monthlyData.map((item) => (
                      <div
                        key={item.label}
                        className="flex h-full flex-1 flex-col items-center justify-end gap-1.5"
                      >
                        <div className="flex h-full w-full items-end justify-center gap-1 sm:gap-1.5">
                          <div
                            title={`${t.salesLabel}: ${formatCurrency(item.sales)} ${workspace.currency_code}`}
                            className="w-full max-w-7 rounded-t-md bg-nexa-secondary transition-all duration-500 hover:opacity-80 sm:max-w-8"
                            style={{
                              height: `${Math.max(
                                (item.sales / maxChartValue) * 86,
                                item.sales > 0 ? 6 : 0
                              )}%`,
                            }}
                          />
                          <div
                            title={`${t.expensesLabel}: ${formatCurrency(item.expenses)} ${workspace.currency_code}`}
                            className="w-full max-w-7 rounded-t-md bg-amber-400 transition-all duration-500 hover:opacity-80 sm:max-w-8"
                            style={{
                              height: `${Math.max(
                                (item.expenses / maxChartValue) * 86,
                                item.expenses > 0 ? 6 : 0
                              )}%`,
                            }}
                          />
                        </div>
                        <span className="pb-1 text-[10px] font-medium text-nexa-muted">
                          {item.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : (
                <div className="flex h-20 items-center justify-center rounded-lg border border-dashed border-nexa-border text-xs text-nexa-muted sm:h-24">
                  {t.noChartData}
                </div>
              )}
            </section>

            {/* Quick Access */}
            <section className="flex min-h-0 flex-1 flex-col">
              <div className="mb-2 flex shrink-0 items-center justify-between">
                <h2 className="text-xs font-bold text-nexa-text sm:text-sm">
                  {t.management}
                </h2>
              </div>

              <div className="grid min-h-0 flex-1 grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3.5 lg:grid-cols-3 lg:grid-rows-2">
                {cards.map((card) => {
                  const content = (
                    <div className="flex h-full w-full items-center gap-3.5 sm:gap-4">
                      <div
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border sm:h-12 sm:w-12 ${
                          card.available
                            ? "border-nexa-secondary/30 bg-nexa-secondary/10 text-nexa-secondary"
                            : "border-nexa-border/60 bg-white/[0.03] text-nexa-muted"
                        }`}
                      >
                        <Icon name={card.icon} className="h-4 w-4 sm:h-5 sm:w-5" />
                      </div>

                      <div className="flex min-w-0 flex-1 flex-col justify-center">
                        <div className="flex items-center justify-between gap-2">
                          <h3 className="truncate text-sm font-bold text-nexa-text">
                            {card.title}
                          </h3>
                          {!card.available && (
                            <span className="shrink-0 rounded bg-white/[0.05] px-2 py-0.5 text-[10px] text-nexa-muted">
                              {t.comingSoon}
                            </span>
                          )}
                        </div>

                        <p className="mt-0.5 line-clamp-1 text-[11px] leading-5 text-nexa-muted sm:mt-1 sm:line-clamp-none sm:text-xs">
                          {card.description}
                        </p>

                        {card.available && (
                          <span className="mt-1.5 inline-flex items-center gap-1.5 text-[11px] font-semibold text-nexa-secondary sm:mt-2.5 sm:text-xs">
                            {t.open}
                            <span>{isArabic ? "←" : "→"}</span>
                          </span>
                        )}
                      </div>
                    </div>
                  );

                  return card.available ? (
                    <Link
                      key={card.href}
                      href={card.href}
                      className="group flex min-h-[76px] items-center rounded-xl border border-nexa-border/70 bg-nexa-card/70 p-3.5 transition hover:-translate-y-0.5 hover:border-nexa-secondary/45 hover:bg-nexa-card-hover sm:min-h-[88px] sm:rounded-2xl sm:p-5"
                    >
                      {content}
                    </Link>
                  ) : (
                    <div
                      key={card.href}
                      className="flex min-h-[76px] cursor-not-allowed items-center rounded-xl border border-nexa-border/50 bg-nexa-card/40 p-3.5 opacity-55 sm:min-h-[88px] sm:rounded-2xl sm:p-5"
                    >
                      {content}
                    </div>
                  );
                })}
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="nexa-mobile-nav lg:hidden" aria-label={t.management}>
        {mobileNavigation.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`nexa-mobile-nav-link ${
              item.href === "/dashboard" ? "active" : ""
            }`}
          >
            <Icon name={item.icon} className="h-5 w-5" />
            <span className="truncate max-w-full">{t[item.key]}</span>
          </Link>
        ))}
      </nav>
    </main>
  );
}
