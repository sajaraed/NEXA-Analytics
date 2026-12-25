import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { cookies } from "next/headers";
import Link from "next/link";

type Language = "ar" | "en";

type Props = {
  searchParams: Promise<{
    from?: string;
    to?: string;
  }>;
};

type DonutSegment = {
  label: string;
  value: number;
  color: string;
  textClass: string;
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
    title: "التقارير والتحليلات",
    subtitle: "قراءة تنفيذية لأداء مساحة العمل خلال الفترة المحددة.",
    back: "لوحة التحكم",
    from: "من تاريخ",
    to: "إلى تاريخ",
    filter: "تطبيق الفلتر",
    reset: "أكتوبر - ديسمبر",
    sales: "إجمالي المبيعات",
    expenses: "إجمالي المصروفات",
    profit: "صافي الربح",
    invoices: "عدد الفواتير",
    paid: "مدفوعة",
    pending: "قيد الانتظار",
    cancelled: "ملغاة",
    monthly: "المبيعات والمصروفات الشهرية",
    monthlyDesc: "مقارنة الإيرادات بالمصروفات لكل شهر ضمن النطاق.",
    categories: "المصروفات حسب التصنيف",
    categoriesDesc: "توزيع المصروفات المسجلة بدائرة نسبية.",
    statuses: "حالات الفواتير",
    statusesDesc: "توزيع الفواتير حسب حالة الدفع.",
    recentSales: "أحدث الفواتير",
    recentExpenses: "أحدث المصروفات",
    invoice: "رقم الفاتورة",
    date: "التاريخ",
    amount: "المبلغ",
    category: "التصنيف",
    noSales: "لا توجد فواتير خلال هذه الفترة.",
    noExpenses: "لا توجد مصروفات خلال هذه الفترة.",
    noCategories: "لا توجد مصروفات مصنفة.",
    noData: "لا توجد بيانات كافية لعرض الرسم البياني.",
    currency: "العملة",
    invalidDate: "تاريخ البداية يجب أن يكون قبل تاريخ النهاية.",
    totalInvoicesLabel: "إجمالي الفواتير",
    totalExpensesLabel: "إجمالي المصروفات",
    margin: "هامش الربح",
    dashboard: "الرئيسية",
    customers: "العملاء",
    products: "المنتجات",
  },
  en: {
    title: "Reports & Analytics",
    subtitle: "Executive overview of workspace performance for the selected period.",
    back: "Dashboard",
    from: "From",
    to: "To",
    filter: "Apply Filter",
    reset: "Oct - Dec",
    sales: "Total Sales",
    expenses: "Total Expenses",
    profit: "Net Profit",
    invoices: "Invoices",
    paid: "Paid",
    pending: "Pending",
    cancelled: "Cancelled",
    monthly: "Monthly Sales & Expenses",
    monthlyDesc: "Revenue vs. expense comparison for each month in range.",
    categories: "Expenses by Category",
    categoriesDesc: "Recorded expenses grouped in a donut chart.",
    statuses: "Invoice Statuses",
    statusesDesc: "Invoices grouped by payment status.",
    recentSales: "Recent Invoices",
    recentExpenses: "Recent Expenses",
    invoice: "Invoice",
    date: "Date",
    amount: "Amount",
    category: "Category",
    noSales: "No invoices during this period.",
    noExpenses: "No expenses during this period.",
    noCategories: "No categorized expenses.",
    noData: "Not enough data to display this chart.",
    currency: "Currency",
    invalidDate: "Start date must be before end date.",
    totalInvoicesLabel: "Total Invoices",
    totalExpensesLabel: "Total Expenses",
    margin: "Profit Margin",
    dashboard: "Home",
    customers: "Customers",
    products: "Products",
  },
};

const categoryPalette = [
  { color: "#38BDF8", textClass: "text-sky-300" },
  { color: "#2563EB", textClass: "text-blue-300" },
  { color: "#34D399", textClass: "text-emerald-300" },
  { color: "#FBBF24", textClass: "text-amber-300" },
  { color: "#A78BFA", textClass: "text-violet-300" },
  { color: "#FB7185", textClass: "text-rose-300" },
];

function getDateValue(value?: string) {
  return value && /^\d{4}-\d{2}-\d{2}$/.test(value) ? value : undefined;
}

function formatNumber(value: number, language: Language) {
  return new Intl.NumberFormat(language === "ar" ? "ar-PS" : "en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  }).format(value);
}

function formatDate(value: string, language: Language) {
  return new Intl.DateTimeFormat(language === "ar" ? "ar-PS" : "en-GB", {
    year: "numeric",
    month: "short",
    day: "numeric",
  }).format(new Date(`${value}T12:00:00`));
}

function DonutChart({
  segments,
  centerLabel,
  centerValue,
  emptyText,
}: {
  segments: DonutSegment[];
  centerLabel: string;
  centerValue: string;
  emptyText: string;
}) {
  const total = segments.reduce((sum, item) => sum + item.value, 0);
  const radius = 58;
  const circumference = 2 * Math.PI * radius;

  if (total <= 0) {
    return (
      <div className="flex h-44 items-center justify-center rounded-xl border border-dashed border-nexa-border/70 bg-nexa-bg/40 px-4 text-center text-xs text-nexa-muted sm:h-52">
        {emptyText}
      </div>
    );
  }

  let accumulated = 0;

  return (
    <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center sm:gap-6">
      <div className="relative flex h-40 w-40 shrink-0 items-center justify-center sm:h-44 sm:w-44">
        <svg
          viewBox="0 0 160 160"
          className="h-full w-full -rotate-90"
          role="img"
          aria-label={centerLabel}
        >
          <circle
            cx="80"
            cy="80"
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.07)"
            strokeWidth="15"
          />

          {segments.map((segment) => {
            if (segment.value <= 0) return null;

            const fraction = segment.value / total;
            const dashLength = fraction * circumference;
            const dashOffset = -accumulated * circumference;
            accumulated += fraction;

            return (
              <circle
                key={segment.label}
                cx="80"
                cy="80"
                r={radius}
                fill="none"
                stroke={segment.color}
                strokeWidth="15"
                strokeLinecap="round"
                strokeDasharray={`${Math.max(0, dashLength - 3)} ${circumference}`}
                strokeDashoffset={dashOffset}
                className="transition-all duration-500"
              />
            );
          })}
        </svg>

        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-3 text-center">
          <span className="text-[10px] font-medium uppercase tracking-wider text-nexa-muted">
            {centerLabel}
          </span>
          <span className="mt-0.5 max-w-full truncate text-sm font-black tabular-nums text-nexa-white sm:text-base">
            {centerValue}
          </span>
        </div>
      </div>

      <div className="w-full min-w-0 flex-1 space-y-2">
        {segments.map((segment) => {
          const pct = total > 0 ? Math.round((segment.value / total) * 100) : 0;

          return (
            <div
              key={segment.label}
              className="flex items-center justify-between gap-2.5 rounded-lg border border-nexa-border/50 bg-nexa-bg/50 px-3 py-2 text-xs"
            >
              <div className="flex min-w-0 items-center gap-2">
                <span
                  className="h-2.5 w-2.5 shrink-0 rounded-full"
                  style={{ backgroundColor: segment.color }}
                />
                <span className="truncate font-medium text-nexa-text">
                  {segment.label}
                </span>
              </div>

              <div className="flex shrink-0 items-center gap-1.5 tabular-nums">
                <span className={`font-bold ${segment.textClass}`}>
                  {pct}%
                </span>
                <span className="text-nexa-muted">({segment.value})</span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default async function ReportsPage({ searchParams }: Props) {
  await connection();

  const cookieStore = await cookies();
  const language: Language =
    cookieStore.get("nexa-language")?.value === "ar" ? "ar" : "en";

  const isArabic = language === "ar";
  const t = translations[language];

  const params = await searchParams;

  const currentYear = new Date().getFullYear();
  const defaultFrom = `${currentYear}-10-01`;
  const defaultTo = `${currentYear}-12-31`;

  const from = getDateValue(params.from) ?? defaultFrom;
  const to = getDateValue(params.to) ?? defaultTo;
  const invalidDate = from > to;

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
    .select("id, name, currency_code")
    .eq("id", membership.workspace_id)
    .maybeSingle();

  if (workspaceError) throw new Error(workspaceError.message);
  if (!workspace) redirect("/onboarding");

  const [
    { data: sales, error: salesError },
    { data: expenses, error: expensesError },
  ] = invalidDate
    ? [
        { data: [], error: null },
        { data: [], error: null },
      ]
    : await Promise.all([
        supabase
          .from("sales")
          .select("id, sale_number, sale_date, total, status")
          .eq("workspace_id", workspace.id)
          .gte("sale_date", from)
          .lte("sale_date", to)
          .order("sale_date", { ascending: false }),

        supabase
          .from("expenses")
          .select("id, title, category, amount, expense_date")
          .eq("workspace_id", workspace.id)
          .gte("expense_date", from)
          .lte("expense_date", to)
          .order("expense_date", { ascending: false }),
      ]);

  if (salesError) throw new Error(salesError.message);
  if (expensesError) throw new Error(expensesError.message);

  const salesList = sales ?? [];
  const expensesList = expenses ?? [];

  const activeSales = salesList.filter((sale) => sale.status !== "cancelled");

  const totalSales = activeSales.reduce(
    (sum, sale) => sum + Number(sale.total || 0),
    0
  );

  const totalExpenses = expensesList.reduce(
    (sum, expense) => sum + Number(expense.amount || 0),
    0
  );

  const netProfit = totalSales - totalExpenses;
  const profitMargin =
    totalSales > 0 ? Math.round((netProfit / totalSales) * 100) : 0;

  const paidCount = salesList.filter((sale) => sale.status === "paid").length;
  const pendingCount = salesList.filter(
    (sale) => sale.status === "pending"
  ).length;
  const cancelledCount = salesList.filter(
    (sale) => sale.status === "cancelled"
  ).length;

  const formatter = (value: number) => formatNumber(value, language);

  const monthlyData: {
    key: string;
    label: string;
    sales: number;
    expenses: number;
  }[] = [];

  const startDate = new Date(`${from}T12:00:00`);
  const endDate = new Date(`${to}T12:00:00`);
  const monthCursor = new Date(startDate.getFullYear(), startDate.getMonth(), 1);

  while (monthCursor <= endDate) {
    const year = monthCursor.getFullYear();
    const month = monthCursor.getMonth();
    const key = `${year}-${String(month + 1).padStart(2, "0")}`;

    const monthSales = activeSales
      .filter((sale) => {
        const date = new Date(`${sale.sale_date}T12:00:00`);
        return date.getFullYear() === year && date.getMonth() === month;
      })
      .reduce((sum, sale) => sum + Number(sale.total || 0), 0);

    const monthExpenses = expensesList
      .filter((expense) => {
        const date = new Date(`${expense.expense_date}T12:00:00`);
        return date.getFullYear() === year && date.getMonth() === month;
      })
      .reduce((sum, expense) => sum + Number(expense.amount || 0), 0);

    monthlyData.push({
      key,
      label: new Intl.DateTimeFormat(language === "ar" ? "ar-PS" : "en-US", {
        month: "long",
        year: "numeric",
      }).format(monthCursor),
      sales: monthSales,
      expenses: monthExpenses,
    });

    monthCursor.setMonth(monthCursor.getMonth() + 1);
  }

  const maxMonthlyValue = Math.max(
    1,
    ...monthlyData.flatMap((item) => [item.sales, item.expenses])
  );

  const categoryMap = new Map<string, number>();

  expensesList.forEach((expense) => {
    const category =
      expense.category?.trim() || (isArabic ? "غير مصنف" : "Uncategorized");

    categoryMap.set(
      category,
      (categoryMap.get(category) ?? 0) + Number(expense.amount || 0)
    );
  });

  const categoryData = Array.from(categoryMap.entries())
    .map(([name, amount], index) => {
      const palette = categoryPalette[index % categoryPalette.length];
      return { name, amount, ...palette };
    })
    .sort((a, b) => b.amount - a.amount);

  const categoryDonutSegments: DonutSegment[] = categoryData.map((item) => ({
    label: item.name,
    value: Number(item.amount.toFixed(2)),
    color: item.color,
    textClass: item.textClass,
  }));

  const statusDonutSegments: DonutSegment[] = [
    {
      label: t.paid,
      value: paidCount,
      color: "#34D399",
      textClass: "text-emerald-300",
    },
    {
      label: t.pending,
      value: pendingCount,
      color: "#FBBF24",
      textClass: "text-amber-300",
    },
    {
      label: t.cancelled,
      value: cancelledCount,
      color: "#FB7185",
      textClass: "text-rose-300",
    },
  ];

  const totalInvoices = salesList.length || 0;

  const stats = [
    {
      title: t.sales,
      value: formatter(totalSales),
      meta: workspace.currency_code,
      color: "text-nexa-secondary",
    },
    {
      title: t.expenses,
      value: formatter(totalExpenses),
      meta: workspace.currency_code,
      color: "text-amber-400",
    },
    {
      title: t.profit,
      value: formatter(netProfit),
      meta: `${t.margin}: ${profitMargin}%`,
      color: netProfit >= 0 ? "text-emerald-400" : "text-rose-400",
    },
    {
      title: t.invoices,
      value: totalInvoices.toLocaleString(isArabic ? "ar-PS" : "en-US"),
      meta: `${paidCount} ${t.paid}`,
      color: "text-sky-400",
    },
  ];

  const inputClass =
    "w-full rounded-lg border border-nexa-border/70 bg-nexa-bg px-3.5 py-2.5 text-sm text-nexa-text outline-none transition focus:border-nexa-secondary";

  return (
    <main
      dir={isArabic ? "rtl" : "ltr"}
      lang={language}
      className={`min-h-screen overflow-x-clip bg-nexa-bg pb-24 text-nexa-text lg:pb-10 ${
        isArabic ? "font-[var(--font-cairo)]" : "font-[var(--font-inter)]"
      }`}
    >
      <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-8 lg:px-8">
        {/* Header */}
        <header className="mb-5 flex flex-col gap-3.5 border-b border-nexa-border/70 pb-5 sm:mb-7 sm:flex-row sm:items-center sm:justify-between sm:pb-6">
          <div className="min-w-0">
            <div className="flex items-center gap-2.5">
              <Link
                href="/dashboard"
                dir="ltr"
                className="text-xl font-black tracking-widest text-nexa-white"
              >
                NEXA<span className="text-nexa-secondary">.</span>
              </Link>
              <Link
                href="/dashboard"
                className="inline-flex items-center gap-1.5 rounded-md border border-nexa-border/70 bg-nexa-card/70 px-3 py-1 text-xs font-medium text-nexa-muted transition hover:border-nexa-secondary/40 hover:text-nexa-text"
              >
                <span aria-hidden="true">{isArabic ? "→" : "←"}</span>
                {t.back}
              </Link>
            </div>

            <h1 className="mt-2.5 text-xl font-black text-nexa-white sm:mt-3 sm:text-3xl">
              {t.title}
            </h1>
            <p className="mt-1 text-xs text-nexa-muted sm:text-sm">
              {workspace.name} — {t.subtitle}
            </p>
          </div>

          <div className="flex w-fit items-center gap-2 rounded-xl border border-nexa-border/70 bg-nexa-card/70 px-4 py-2 text-xs sm:py-2.5">
            <span className="text-nexa-muted">{t.currency}:</span>
            <span className="font-bold text-nexa-secondary">
              {workspace.currency_code}
            </span>
          </div>
        </header>

        {/* Date Range Filter */}
        <section className="mb-5 rounded-2xl border border-nexa-border/70 bg-nexa-card/70 p-4 sm:mb-7 sm:p-5">
          <form
            method="GET"
            action="/reports"
            className="flex flex-col gap-3 sm:flex-row sm:items-end sm:gap-4"
          >
            <div className="min-w-0 flex-1">
              <label
                htmlFor="from"
                className="mb-1.5 block text-xs font-medium text-nexa-muted"
              >
                {t.from}
              </label>
              <input
                id="from"
                name="from"
                type="date"
                defaultValue={from}
                max={to}
                className={inputClass}
              />
            </div>

            <div className="min-w-0 flex-1">
              <label
                htmlFor="to"
                className="mb-1.5 block text-xs font-medium text-nexa-muted"
              >
                {t.to}
              </label>
              <input
                id="to"
                name="to"
                type="date"
                defaultValue={to}
                min={from}
                className={inputClass}
              />
            </div>

            <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
              <button
                type="submit"
                className="rounded-lg bg-nexa-primary px-5 py-2.5 text-sm font-semibold text-white transition hover:opacity-90"
              >
                {t.filter}
              </button>

              <Link
                href="/reports"
                className="rounded-lg border border-nexa-secondary/30 bg-nexa-secondary/10 px-5 py-2.5 text-center text-sm font-medium text-nexa-secondary transition hover:bg-nexa-secondary/20"
              >
                {t.reset}
              </Link>
            </div>
          </form>

          {invalidDate && (
            <p className="mt-3 text-sm text-rose-400">{t.invalidDate}</p>
          )}
        </section>

        {!invalidDate && (
          <>
            {/* KPI Cards */}
            <section className="mb-5 grid grid-cols-1 gap-3.5 sm:mb-7 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
              {stats.map((stat) => (
                <div
                  key={stat.title}
                  className="min-w-0 rounded-2xl border border-nexa-border/70 bg-nexa-card/70 p-4 transition hover:border-nexa-secondary/35 sm:p-5"
                >
                  <p className="text-xs font-medium text-nexa-muted">
                    {stat.title}
                  </p>
                  <p
                    className={`mt-2.5 break-all text-xl font-black tabular-nums sm:mt-3 sm:text-2xl ${stat.color}`}
                  >
                    {stat.value}
                  </p>
                  <p className="mt-1.5 text-[11px] text-nexa-muted sm:mt-2">
                    {stat.meta}
                  </p>
                </div>
              ))}
            </section>

            {/* Donut Charts */}
            <section className="mb-5 grid grid-cols-1 gap-4 sm:mb-7 lg:grid-cols-2 lg:gap-5">
              <div className="min-w-0 rounded-2xl border border-nexa-border/70 bg-nexa-card/70 p-4 sm:p-5">
                <div className="mb-4 sm:mb-5">
                  <h2 className="text-sm font-bold text-nexa-white">
                    {t.statuses}
                  </h2>
                  <p className="mt-1 text-xs text-nexa-muted">
                    {t.statusesDesc}
                  </p>
                </div>

                <DonutChart
                  segments={statusDonutSegments}
                  centerLabel={t.totalInvoicesLabel}
                  centerValue={String(totalInvoices)}
                  emptyText={t.noData}
                />
              </div>

              <div className="min-w-0 rounded-2xl border border-nexa-border/70 bg-nexa-card/70 p-4 sm:p-5">
                <div className="mb-4 sm:mb-5">
                  <h2 className="text-sm font-bold text-nexa-white">
                    {t.categories}
                  </h2>
                  <p className="mt-1 text-xs text-nexa-muted">
                    {t.categoriesDesc}
                  </p>
                </div>

                <DonutChart
                  segments={categoryDonutSegments}
                  centerLabel={t.totalExpensesLabel}
                  centerValue={formatter(totalExpenses)}
                  emptyText={t.noCategories}
                />
              </div>
            </section>

            {/* Monthly Comparison */}
            <section className="mb-5 rounded-2xl border border-nexa-border/70 bg-nexa-card/70 p-4 sm:mb-7 sm:p-5">
              <div className="mb-4 flex flex-col gap-2.5 sm:mb-5 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                <div>
                  <h2 className="text-sm font-bold text-nexa-white">
                    {t.monthly}
                  </h2>
                  <p className="mt-1 text-xs text-nexa-muted">
                    {t.monthlyDesc}
                  </p>
                </div>

                <div className="flex flex-wrap gap-4 text-xs">
                  <span className="flex items-center gap-2 text-nexa-muted">
                    <span className="h-2.5 w-2.5 rounded-full bg-nexa-secondary" />
                    {t.sales}
                  </span>
                  <span className="flex items-center gap-2 text-nexa-muted">
                    <span className="h-2.5 w-2.5 rounded-full bg-amber-400" />
                    {t.expenses}
                  </span>
                </div>
              </div>

              {monthlyData.length === 0 ? (
                <p className="py-10 text-center text-sm text-nexa-muted">
                  {t.noData}
                </p>
              ) : (
                <div className="grid grid-cols-1 gap-3.5 md:grid-cols-3 md:gap-4">
                  {monthlyData.map((item) => (
                    <div
                      key={item.key}
                      className="rounded-xl border border-nexa-border/70 bg-nexa-bg/50 p-4"
                    >
                      <div className="mb-3 flex items-center justify-between text-xs">
                        <span className="font-bold text-nexa-white">
                          {item.label}
                        </span>
                        <span className="tabular-nums text-nexa-muted">
                          {workspace.currency_code}
                        </span>
                      </div>

                      <div className="space-y-2.5 text-xs">
                        <div>
                          <div className="mb-1 flex justify-between gap-2 tabular-nums">
                            <span className="text-nexa-secondary">
                              {t.sales}
                            </span>
                            <span className="font-semibold text-nexa-text">
                              {formatter(item.sales)}
                            </span>
                          </div>
                          <div className="h-2 overflow-hidden rounded-full bg-white/5">
                            <div
                              className="h-full rounded-full bg-nexa-secondary transition-all"
                              style={{
                                width: `${(item.sales / maxMonthlyValue) * 100}%`,
                              }}
                            />
                          </div>
                        </div>

                        <div>
                          <div className="mb-1 flex justify-between gap-2 tabular-nums">
                            <span className="text-amber-300">{t.expenses}</span>
                            <span className="font-semibold text-nexa-text">
                              {formatter(item.expenses)}
                            </span>
                          </div>
                          <div className="h-2 overflow-hidden rounded-full bg-white/5">
                            <div
                              className="h-full rounded-full bg-amber-400 transition-all"
                              style={{
                                width: `${(item.expenses / maxMonthlyValue) * 100}%`,
                              }}
                            />
                          </div>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* Recent Activity */}
            <section className="grid grid-cols-1 gap-4 lg:grid-cols-2 lg:gap-5">
              <div className="min-w-0 overflow-hidden rounded-2xl border border-nexa-border/70 bg-nexa-card/70">
                <div className="border-b border-nexa-border/70 px-4 py-3.5 sm:px-5 sm:py-4">
                  <h2 className="text-sm font-bold text-nexa-white">
                    {t.recentSales}
                  </h2>
                </div>

                {salesList.length === 0 ? (
                  <p className="p-6 text-center text-sm text-nexa-muted">
                    {t.noSales}
                  </p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[340px] text-start text-xs">
                      <thead className="bg-white/[0.03] text-nexa-muted">
                        <tr>
                          <th className="px-3.5 py-3 text-start sm:px-4">
                            {t.invoice}
                          </th>
                          <th className="px-3.5 py-3 text-start sm:px-4">
                            {t.date}
                          </th>
                          <th className="px-3.5 py-3 text-end sm:px-4">
                            {t.amount}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-nexa-border/60">
                        {salesList.slice(0, 6).map((sale) => (
                          <tr key={sale.id} className="hover:bg-white/[0.02]">
                            <td className="px-3.5 py-3 font-medium text-nexa-text sm:px-4">
                              <Link
                                href={`/sales/${sale.id}`}
                                dir="ltr"
                                className="inline-block hover:text-nexa-secondary hover:underline"
                              >
                                {sale.sale_number}
                              </Link>
                            </td>
                            <td className="px-3.5 py-3 text-nexa-muted sm:px-4">
                              {formatDate(sale.sale_date, language)}
                            </td>
                            <td className="px-3.5 py-3 text-end font-semibold tabular-nums text-nexa-text sm:px-4">
                              {formatter(Number(sale.total || 0))}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>

              <div className="min-w-0 overflow-hidden rounded-2xl border border-nexa-border/70 bg-nexa-card/70">
                <div className="border-b border-nexa-border/70 px-4 py-3.5 sm:px-5 sm:py-4">
                  <h2 className="text-sm font-bold text-nexa-white">
                    {t.recentExpenses}
                  </h2>
                </div>

                {expensesList.length === 0 ? (
                  <p className="p-6 text-center text-sm text-nexa-muted">
                    {t.noExpenses}
                  </p>
                ) : (
                  <div className="overflow-x-auto">
                    <table className="w-full min-w-[340px] text-start text-xs">
                      <thead className="bg-white/[0.03] text-nexa-muted">
                        <tr>
                          <th className="px-3.5 py-3 text-start sm:px-4">
                            {t.category}
                          </th>
                          <th className="px-3.5 py-3 text-start sm:px-4">
                            {t.date}
                          </th>
                          <th className="px-3.5 py-3 text-end sm:px-4">
                            {t.amount}
                          </th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-nexa-border/60">
                        {expensesList.slice(0, 6).map((expense) => (
                          <tr key={expense.id} className="hover:bg-white/[0.02]">
                            <td className="px-3.5 py-3 font-medium text-nexa-text sm:px-4">
                              {expense.category || expense.title}
                            </td>
                            <td className="px-3.5 py-3 text-nexa-muted sm:px-4">
                              {formatDate(expense.expense_date, language)}
                            </td>
                            <td className="px-3.5 py-3 text-end font-semibold tabular-nums text-nexa-text sm:px-4">
                              {formatter(Number(expense.amount || 0))}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                )}
              </div>
            </section>
          </>
        )}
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
