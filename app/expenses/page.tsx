import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { cookies } from "next/headers";
import Link from "next/link";
import LanguageSwitcher from "@/app/components/language-switcher";

type Language = "ar" | "en";

type ExpensesPageProps = {
  searchParams: Promise<{
    q?: string;
    category?: string;
    from?: string;
    to?: string;
    edit?: string;
    success?: string;
    error?: string;
  }>;
};

const categories = [
  "rent",
  "salaries",
  "marketing",
  "utilities",
  "supplies",
  "transport",
  "software",
  "other",
];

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

export default async function ExpensesPage({
  searchParams,
}: ExpensesPageProps) {
  await connection();

  const params = await searchParams;
  const searchQuery = (params.q || "").trim();
  const selectedCategory = params.category || "";
  const dateFrom = params.from || "";
  const dateTo = params.to || "";
  const editId = params.edit || "";

  const supabase = await createClient();
  const cookieStore = await cookies();

  const language: Language =
    cookieStore.get("nexa-language")?.value === "ar" ? "ar" : "en";

  const isArabic = language === "ar";

  const t = {
    title: isArabic ? "إدارة المصروفات" : "Expense Management",
    subtitle: isArabic
      ? "سجّلي مصروفات نشاطك التجاري وتابعي نفقاتك."
      : "Record your business expenses and track your spending.",
    back: isArabic ? "العودة للوحة التحكم" : "Back to Dashboard",
    add: isArabic ? "إضافة مصروف جديد" : "Add New Expense",
    edit: isArabic ? "تعديل المصروف" : "Edit Expense",
    titleLabel: isArabic ? "اسم المصروف" : "Expense Title",
    titlePlaceholder: isArabic ? "مثال: إيجار المكتب" : "e.g. Office rent",
    category: isArabic ? "التصنيف" : "Category",
    amount: isArabic ? "المبلغ" : "Amount",
    date: isArabic ? "التاريخ" : "Date",
    vendor: isArabic ? "المورد / الجهة" : "Vendor",
    vendorPlaceholder: isArabic
      ? "اسم المورد أو الجهة"
      : "Vendor or company name",
    notes: isArabic ? "ملاحظات" : "Notes",
    notesPlaceholder: isArabic
      ? "تفاصيل إضافية عن المصروف..."
      : "Additional expense details...",
    save: isArabic ? "حفظ المصروف" : "Save Expense",
    update: isArabic ? "حفظ التعديلات" : "Save Changes",
    cancel: isArabic ? "إلغاء" : "Cancel",
    list: isArabic ? "سجل المصروفات" : "Expense History",
    count: isArabic ? "عدد المصروفات" : "Total Expenses",
    total: isArabic ? "إجمالي المصروفات" : "Total Spending",
    search: isArabic
      ? "ابحث باسم المصروف أو المورد..."
      : "Search expenses or vendors...",
    searchButton: isArabic ? "بحث" : "Search",
    clear: isArabic ? "مسح الفلاتر" : "Clear Filters",
    filterCategory: isArabic ? "كل التصنيفات" : "All Categories",
    from: isArabic ? "من تاريخ" : "From Date",
    to: isArabic ? "إلى تاريخ" : "To Date",
    empty: isArabic ? "لا توجد مصروفات حتى الآن" : "No expenses yet",
    noResults: isArabic
      ? "لا توجد مصروفات مطابقة"
      : "No matching expenses",
    emptyDescription: isArabic
      ? "ابدئي بإضافة أول مصروف لنشاطك التجاري."
      : "Start by adding your first business expense.",
    added: isArabic
      ? "تمت إضافة المصروف بنجاح."
      : "Expense added successfully.",
    updated: isArabic
      ? "تم تعديل المصروف بنجاح."
      : "Expense updated successfully.",
    deleted: isArabic
      ? "تم حذف المصروف بنجاح."
      : "Expense deleted successfully.",
    error: isArabic
      ? "حدث خطأ، حاولي مرة أخرى."
      : "Something went wrong. Please try again.",
    delete: isArabic ? "حذف" : "Delete",
    actions: isArabic ? "الإجراءات" : "Actions",
    signedIn: isArabic ? "مسجل الدخول بواسطة" : "SIGNED IN AS",
    dashboard: isArabic ? "الرئيسية" : "Home",
    customers: isArabic ? "العملاء" : "Customers",
    sales: isArabic ? "المبيعات" : "Sales",
    expenses: isArabic ? "المصروفات" : "Expenses",
    products: isArabic ? "المنتجات" : "Products",
    categories: {
      rent: isArabic ? "إيجار" : "Rent",
      salaries: isArabic ? "رواتب" : "Salaries",
      marketing: isArabic ? "تسويق" : "Marketing",
      utilities: isArabic ? "فواتير وخدمات" : "Utilities",
      supplies: isArabic ? "مستلزمات" : "Supplies",
      transport: isArabic ? "مواصلات" : "Transportation",
      software: isArabic ? "برامج واشتراكات" : "Software & Subscriptions",
      other: isArabic ? "أخرى" : "Other",
    },
  };

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const { data: memberships, error: membershipError } = await supabase
    .from("workspace_members")
    .select("workspace_id")
    .eq("user_id", user.id);

  if (membershipError) {
    console.error(membershipError);
    throw new Error(t.error);
  }

  if (!memberships?.length) redirect("/onboarding");

  const workspaceIds = memberships.map((item) => item.workspace_id);

  const { data: workspaces, error: workspaceError } = await supabase
    .from("workspaces")
    .select("id, name, currency_code")
    .in("id", workspaceIds)
    .order("created_at", { ascending: true });

  if (workspaceError || !workspaces?.length) {
    console.error(workspaceError);
    redirect("/onboarding");
  }

  const workspace = workspaces[0];

  async function createExpense(formData: FormData) {
    "use server";

    const actionClient = await createClient();
    const {
      data: { user: actionUser },
    } = await actionClient.auth.getUser();

    if (!actionUser) redirect("/login");

    const title = String(formData.get("title") || "").trim();
    const category = String(formData.get("category") || "other");
    const amount = Number(formData.get("amount"));
    const expenseDate = String(formData.get("expense_date") || "");
    const vendor = String(formData.get("vendor") || "").trim();
    const notes = String(formData.get("notes") || "").trim();

    if (!title) redirect("/expenses?error=required");

    if (!Number.isFinite(amount) || amount <= 0) {
      redirect("/expenses?error=amount");
    }

    if (!categories.includes(category)) {
      redirect("/expenses?error=category");
    }

    if (!/^\d{4}-\d{2}-\d{2}$/.test(expenseDate)) {
      redirect("/expenses?error=date");
    }

    const { data: actionMembership, error: actionMembershipError } =
      await actionClient
        .from("workspace_members")
        .select("workspace_id")
        .eq("user_id", actionUser.id)
        .eq("workspace_id", workspace.id)
        .maybeSingle();

    if (actionMembershipError || !actionMembership) {
      redirect("/onboarding");
    }

    const { error } = await actionClient.from("expenses").insert({
      workspace_id: actionMembership.workspace_id,
      title,
      category,
      amount,
      currency_code: workspace.currency_code,
      expense_date: expenseDate,
      vendor: vendor || null,
      notes: notes || null,
    });

    if (error) {
      console.error("Create expense error:", error);
      redirect("/expenses?error=save");
    }

    redirect("/expenses?success=added");
  }

  async function updateExpense(formData: FormData) {
    "use server";

    const actionClient = await createClient();
    const {
      data: { user: actionUser },
    } = await actionClient.auth.getUser();

    if (!actionUser) redirect("/login");

    const expenseId = String(formData.get("expenseId") || "");
    const title = String(formData.get("title") || "").trim();
    const category = String(formData.get("category") || "");
    const amount = Number(formData.get("amount"));
    const expenseDate = String(formData.get("expense_date") || "");
    const vendor = String(formData.get("vendor") || "").trim();
    const notes = String(formData.get("notes") || "").trim();

    if (!expenseId || !title) {
      redirect("/expenses?error=required");
    }

    if (!Number.isFinite(amount) || amount <= 0) {
      redirect(`/expenses?edit=${expenseId}&error=amount`);
    }

    if (
      !categories.includes(category) ||
      !/^\d{4}-\d{2}-\d{2}$/.test(expenseDate)
    ) {
      redirect(`/expenses?edit=${expenseId}&error=invalid`);
    }

    const { data: actionMembership, error: actionMembershipError } =
      await actionClient
        .from("workspace_members")
        .select("workspace_id")
        .eq("user_id", actionUser.id)
        .eq("workspace_id", workspace.id)
        .maybeSingle();

    if (actionMembershipError || !actionMembership) {
      redirect("/onboarding");
    }

    const { error } = await actionClient
      .from("expenses")
      .update({
        title,
        category,
        amount,
        expense_date: expenseDate,
        vendor: vendor || null,
        notes: notes || null,
        updated_at: new Date().toISOString(),
      })
      .eq("id", expenseId)
      .eq("workspace_id", actionMembership.workspace_id);

    if (error) {
      console.error("Update expense error:", error);
      redirect(`/expenses?edit=${expenseId}&error=save`);
    }

    redirect("/expenses?success=updated");
  }

  async function deleteExpense(formData: FormData) {
    "use server";

    const actionClient = await createClient();
    const {
      data: { user: actionUser },
    } = await actionClient.auth.getUser();

    if (!actionUser) redirect("/login");

    const expenseId = String(formData.get("expenseId") || "");

    if (!expenseId) redirect("/expenses");

    const { data: actionMembership, error: actionMembershipError } =
      await actionClient
        .from("workspace_members")
        .select("workspace_id")
        .eq("user_id", actionUser.id)
        .eq("workspace_id", workspace.id)
        .maybeSingle();

    if (actionMembershipError || !actionMembership) {
      redirect("/onboarding");
    }

    const { error } = await actionClient
      .from("expenses")
      .delete()
      .eq("id", expenseId)
      .eq("workspace_id", actionMembership.workspace_id);

    if (error) {
      console.error("Delete expense error:", error);
      redirect("/expenses?error=delete");
    }

    redirect("/expenses?success=deleted");
  }

  let expensesQuery = supabase
    .from("expenses")
    .select(
      "id, title, category, amount, currency_code, expense_date, vendor, notes, created_at"
    )
    .eq("workspace_id", workspace.id)
    .order("expense_date", { ascending: false })
    .order("created_at", { ascending: false });

  if (searchQuery) {
    const safeSearch = searchQuery.replace(/[%_,().]/g, " ").trim();

    if (safeSearch) {
      expensesQuery = expensesQuery.or(
        `title.ilike.%${safeSearch}%,vendor.ilike.%${safeSearch}%,notes.ilike.%${safeSearch}%`
      );
    }
  }

  if (selectedCategory && categories.includes(selectedCategory)) {
    expensesQuery = expensesQuery.eq("category", selectedCategory);
  }

  if (dateFrom && /^\d{4}-\d{2}-\d{2}$/.test(dateFrom)) {
    expensesQuery = expensesQuery.gte("expense_date", dateFrom);
  }

  if (dateTo && /^\d{4}-\d{2}-\d{2}$/.test(dateTo)) {
    expensesQuery = expensesQuery.lte("expense_date", dateTo);
  }

  const { data: expenses, error: expensesError } = await expensesQuery;

  if (expensesError) {
    console.error(expensesError);
    throw new Error(t.error);
  }

  const { count: totalExpensesCount, error: countError } = await supabase
    .from("expenses")
    .select("id", { count: "exact", head: true })
    .eq("workspace_id", workspace.id);

  if (countError) {
    console.error(countError);
    throw new Error(t.error);
  }

  const { data: editingExpense, error: editingError } = editId
    ? await supabase
        .from("expenses")
        .select("id, title, category, amount, expense_date, vendor, notes")
        .eq("id", editId)
        .eq("workspace_id", workspace.id)
        .maybeSingle()
    : { data: null, error: null };

  if (editingError) {
    console.error(editingError);
    throw new Error(t.error);
  }

  const expenseList = expenses || [];
  const totalAmount = expenseList.reduce(
    (sum, expense) => sum + Number(expense.amount || 0),
    0
  );

  const currency = workspace.currency_code || "";

  const formatPrice = (value: number | string) =>
    new Intl.NumberFormat(isArabic ? "ar" : "en", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(Number(value) || 0);

  const categoryLabel = (category: string) =>
    t.categories[category as keyof typeof t.categories] || category;

  const successMessage =
    params.success === "added"
      ? t.added
      : params.success === "updated"
        ? t.updated
        : params.success === "deleted"
          ? t.deleted
          : "";

  const errorMessage = params.error ? t.error : "";

  const filterParams = new URLSearchParams();
  if (searchQuery) filterParams.set("q", searchQuery);
  if (selectedCategory) filterParams.set("category", selectedCategory);
  if (dateFrom) filterParams.set("from", dateFrom);
  if (dateTo) filterParams.set("to", dateTo);
  const filterPrefix = filterParams.toString()
    ? `${filterParams.toString()}&`
    : "";

  const hasActiveFilters = Boolean(
    searchQuery || selectedCategory || dateFrom || dateTo
  );

  const inputClass =
    "w-full rounded-lg border border-nexa-border/70 bg-nexa-bg px-3.5 py-2.5 text-sm text-nexa-text outline-none transition placeholder:text-nexa-muted/70 focus:border-nexa-secondary";

  const currentDate = new Date().toISOString().slice(0, 10);

  return (
    <main
      dir={isArabic ? "rtl" : "ltr"}
      lang={language}
      className={`min-h-screen overflow-x-clip bg-nexa-bg pb-24 text-nexa-text lg:pb-10 ${
        isArabic ? "font-[var(--font-cairo)]" : "font-[var(--font-inter)]"
      }`}
    >
      <header className="sticky top-0 z-30 border-b border-nexa-border/70 bg-nexa-sidebar/90 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex min-w-0 items-center gap-2.5">
            <Link
              href="/dashboard"
              dir="ltr"
              className="shrink-0 text-xl font-black tracking-widest text-nexa-white sm:text-2xl"
            >
              NEXA<span className="text-nexa-secondary">.</span>
            </Link>

            <span className="truncate rounded-md border border-nexa-border/70 bg-nexa-card/70 px-2.5 py-0.5 text-[11px] text-nexa-muted">
              {workspace.name}
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <Link
              href="/dashboard"
              className="inline-flex items-center gap-1.5 rounded-lg border border-nexa-border/70 bg-nexa-card/70 px-3 py-2 text-xs font-medium text-nexa-silver transition hover:border-nexa-secondary/40 hover:text-nexa-white"
            >
              <span aria-hidden="true">{isArabic ? "→" : "←"}</span>
              <span className="hidden sm:inline">{t.back}</span>
              <span className="sm:hidden">{t.dashboard}</span>
            </Link>

            <LanguageSwitcher language={language} />
          </div>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-8 lg:px-8">
        <section className="mb-5 flex flex-col gap-3.5 sm:mb-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-nexa-secondary">
              NEXA / EXPENSES
            </p>
            <h1 className="mt-1 text-xl font-bold text-nexa-white sm:text-3xl">
              {t.title}
            </h1>
            <p className="mt-1 text-xs text-nexa-muted sm:text-sm">
              {t.subtitle}
            </p>
          </div>

          <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
            <div className="rounded-xl border border-nexa-border/70 bg-nexa-card/70 px-4 py-3">
              <p className="text-[11px] text-nexa-muted">{t.count}</p>
              <p className="mt-1 text-lg font-black tabular-nums text-nexa-white sm:text-xl">
                {totalExpensesCount ?? 0}
              </p>
            </div>

            <div className="rounded-xl border border-nexa-border/70 bg-nexa-card/70 px-4 py-3">
              <p className="text-[11px] text-nexa-muted">{t.total}</p>
              <p
                className="mt-1 truncate text-lg font-black tabular-nums text-amber-300 sm:text-xl"
                dir="ltr"
              >
                {formatPrice(totalAmount)}{" "}
                <span className="text-[11px] font-semibold text-nexa-muted">
                  {currency}
                </span>
              </p>
            </div>
          </div>
        </section>

        {successMessage && (
          <div
            role="status"
            className="mb-5 rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-xs text-emerald-300 sm:text-sm"
          >
            {successMessage}
          </div>
        )}

        {errorMessage && (
          <div
            role="alert"
            className="mb-5 rounded-xl border border-rose-400/30 bg-rose-400/10 px-4 py-3 text-xs text-rose-300 sm:text-sm"
          >
            {errorMessage}
          </div>
        )}

        <div className="grid grid-cols-1 gap-5 xl:grid-cols-12 xl:gap-6">
          <section className="h-fit rounded-xl border border-nexa-border/70 bg-nexa-card/70 p-4 sm:p-5 xl:col-span-4">
            <h2 className="mb-4 text-sm font-semibold text-nexa-text">
              {editingExpense ? t.edit : t.add}
            </h2>

            <form
              action={editingExpense ? updateExpense : createExpense}
              className="space-y-3.5"
            >
              {editingExpense && (
                <input
                  type="hidden"
                  name="expenseId"
                  value={editingExpense.id}
                />
              )}

              <div>
                <label
                  htmlFor="title"
                  className="mb-1.5 block text-xs text-nexa-silver"
                >
                  {t.titleLabel} *
                </label>
                <input
                  id="title"
                  name="title"
                  type="text"
                  required
                  maxLength={150}
                  defaultValue={editingExpense?.title || ""}
                  placeholder={t.titlePlaceholder}
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-1">
                <div>
                  <label
                    htmlFor="category"
                    className="mb-1.5 block text-xs text-nexa-silver"
                  >
                    {t.category} *
                  </label>
                  <select
                    id="category"
                    name="category"
                    required
                    defaultValue={editingExpense?.category || "other"}
                    className={inputClass}
                  >
                    {categories.map((category) => (
                      <option key={category} value={category}>
                        {categoryLabel(category)}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="amount"
                    className="mb-1.5 block text-xs text-nexa-silver"
                  >
                    {t.amount} ({currency}) *
                  </label>
                  <input
                    id="amount"
                    name="amount"
                    type="number"
                    min="0.01"
                    step="0.01"
                    required
                    dir="ltr"
                    defaultValue={editingExpense?.amount ?? ""}
                    placeholder="0.00"
                    className={`${inputClass} text-left`}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="expense_date"
                  className="mb-1.5 block text-xs text-nexa-silver"
                >
                  {t.date} *
                </label>
                <input
                  id="expense_date"
                  name="expense_date"
                  type="date"
                  required
                  defaultValue={editingExpense?.expense_date || currentDate}
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="vendor"
                  className="mb-1.5 block text-xs text-nexa-silver"
                >
                  {t.vendor}
                </label>
                <input
                  id="vendor"
                  name="vendor"
                  type="text"
                  maxLength={150}
                  defaultValue={editingExpense?.vendor || ""}
                  placeholder={t.vendorPlaceholder}
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="notes"
                  className="mb-1.5 block text-xs text-nexa-silver"
                >
                  {t.notes}
                </label>
                <textarea
                  id="notes"
                  name="notes"
                  rows={2}
                  maxLength={2000}
                  defaultValue={editingExpense?.notes || ""}
                  placeholder={t.notesPlaceholder}
                  className={`${inputClass} resize-y`}
                />
              </div>

              <div className="flex flex-col gap-2 sm:flex-row">
                <button
                  type="submit"
                  className="flex-1 rounded-lg bg-nexa-secondary px-4 py-2.5 text-sm font-semibold text-nexa-bg transition hover:opacity-90"
                >
                  {editingExpense ? t.update : t.save}
                </button>

                {editingExpense && (
                  <Link
                    href="/expenses"
                    className="rounded-lg border border-nexa-border/70 px-4 py-2.5 text-center text-sm text-nexa-silver transition hover:bg-white/5"
                  >
                    {t.cancel}
                  </Link>
                )}
              </div>
            </form>
          </section>

          <div className="min-w-0 space-y-4 xl:col-span-8">
            <section className="rounded-xl border border-nexa-border/70 bg-nexa-card/70 p-3.5 sm:p-4">
              <form
                action="/expenses"
                method="GET"
                className="grid grid-cols-1 gap-3 sm:grid-cols-2"
              >
                <input
                  type="search"
                  name="q"
                  defaultValue={searchQuery}
                  placeholder={t.search}
                  className={inputClass}
                />

                <select
                  name="category"
                  defaultValue={selectedCategory}
                  className={inputClass}
                >
                  <option value="">{t.filterCategory}</option>
                  {categories.map((category) => (
                    <option key={category} value={category}>
                      {categoryLabel(category)}
                    </option>
                  ))}
                </select>

                <div>
                  <label
                    htmlFor="from"
                    className="mb-1 block text-xs text-nexa-muted"
                  >
                    {t.from}
                  </label>
                  <input
                    id="from"
                    type="date"
                    name="from"
                    defaultValue={dateFrom}
                    className={inputClass}
                  />
                </div>

                <div>
                  <label
                    htmlFor="to"
                    className="mb-1 block text-xs text-nexa-muted"
                  >
                    {t.to}
                  </label>
                  <input
                    id="to"
                    type="date"
                    name="to"
                    defaultValue={dateTo}
                    className={inputClass}
                  />
                </div>

                <div className="flex gap-2 sm:col-span-2">
                  <button
                    type="submit"
                    className="flex-1 rounded-lg bg-nexa-primary px-4 py-2.5 text-xs font-semibold text-white transition hover:opacity-90 sm:flex-initial"
                  >
                    {t.searchButton}
                  </button>

                  {hasActiveFilters && (
                    <Link
                      href="/expenses"
                      className="rounded-lg border border-nexa-border/70 px-4 py-2.5 text-xs text-nexa-muted transition hover:text-nexa-text"
                    >
                      {t.clear}
                    </Link>
                  )}
                </div>
              </form>
            </section>

            <section className="overflow-hidden rounded-xl border border-nexa-border/70 bg-nexa-card/70">
              <div className="flex items-center justify-between border-b border-nexa-border/70 px-4 py-3.5 sm:px-5">
                <h2 className="text-sm font-semibold">{t.list}</h2>
                <span className="text-xs tabular-nums text-nexa-muted">
                  {expenseList.length}
                </span>
              </div>

              {expenseList.length === 0 ? (
                <div className="px-6 py-12 text-center">
                  <h3 className="text-base font-semibold">
                    {hasActiveFilters ? t.noResults : t.empty}
                  </h3>
                  <p className="mt-1.5 text-xs text-nexa-muted">
                    {t.emptyDescription}
                  </p>
                </div>
              ) : (
                <>
                  {/* Mobile Cards */}
                  <div className="divide-y divide-nexa-border/60 md:hidden">
                    {expenseList.map((expense) => (
                      <div key={expense.id} className="space-y-2.5 p-4">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="truncate text-sm font-bold text-nexa-white">
                              {expense.title}
                            </p>
                            <div className="mt-1 flex flex-wrap items-center gap-2 text-[11px] text-nexa-muted">
                              <span className="rounded bg-white/5 px-2 py-0.5 text-nexa-secondary">
                                {categoryLabel(expense.category)}
                              </span>
                              <span dir="ltr">{expense.expense_date}</span>
                            </div>
                          </div>

                          <p
                            dir="ltr"
                            className="shrink-0 text-sm font-black tabular-nums text-amber-300"
                          >
                            {formatPrice(expense.amount)}{" "}
                            <span className="text-[10px] text-nexa-muted">
                              {expense.currency_code}
                            </span>
                          </p>
                        </div>

                        {expense.vendor && (
                          <p className="truncate text-xs text-nexa-muted">
                            {expense.vendor}
                          </p>
                        )}

                        <div className="flex items-center gap-2 pt-1">
                          <Link
                            href={`/expenses?${filterPrefix}edit=${expense.id}`}
                            className="flex-1 rounded-lg border border-nexa-border/70 bg-nexa-bg/70 py-2 text-center text-xs font-medium text-nexa-silver transition hover:border-nexa-secondary/40 hover:text-nexa-white"
                          >
                            {t.edit}
                          </Link>

                          <form action={deleteExpense} className="flex-1">
                            <input
                              type="hidden"
                              name="expenseId"
                              value={expense.id}
                            />
                            <button
                              type="submit"
                              className="w-full rounded-lg border border-rose-400/25 bg-rose-400/10 py-2 text-xs font-medium text-rose-300 transition hover:bg-rose-400/20"
                            >
                              {t.delete}
                            </button>
                          </form>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Tablet & Desktop Table */}
                  <div className="hidden overflow-x-auto md:block">
                    <table className="w-full min-w-[720px] text-sm">
                      <thead className="bg-white/[0.03] text-xs text-nexa-muted">
                        <tr>
                          <th className="px-4 py-3 text-start font-medium">
                            {t.titleLabel}
                          </th>
                          <th className="px-4 py-3 text-start font-medium">
                            {t.category}
                          </th>
                          <th className="px-4 py-3 text-start font-medium">
                            {t.date}
                          </th>
                          <th className="px-4 py-3 text-start font-medium">
                            {t.amount}
                          </th>
                          <th className="px-4 py-3 text-end font-medium">
                            {t.actions}
                          </th>
                        </tr>
                      </thead>

                      <tbody className="divide-y divide-nexa-border/60">
                        {expenseList.map((expense) => (
                          <tr
                            key={expense.id}
                            className="transition hover:bg-white/[0.03]"
                          >
                            <td className="px-4 py-3.5">
                              <p className="font-medium text-nexa-text">
                                {expense.title}
                              </p>
                              {expense.vendor && (
                                <p className="mt-0.5 text-xs text-nexa-muted">
                                  {expense.vendor}
                                </p>
                              )}
                            </td>

                            <td className="px-4 py-3.5 text-xs text-nexa-muted">
                              {categoryLabel(expense.category)}
                            </td>

                            <td
                              dir="ltr"
                              className={`px-4 py-3.5 text-xs text-nexa-muted ${
                                isArabic ? "text-right" : "text-left"
                              }`}
                            >
                              {expense.expense_date}
                            </td>

                            <td
                              dir="ltr"
                              className={`px-4 py-3.5 text-xs font-semibold tabular-nums text-nexa-text ${
                                isArabic ? "text-right" : "text-left"
                              }`}
                            >
                              {formatPrice(expense.amount)}{" "}
                              {expense.currency_code}
                            </td>

                            <td className="px-4 py-3.5">
                              <div className="flex items-center justify-end gap-2">
                                <Link
                                  href={`/expenses?${filterPrefix}edit=${expense.id}`}
                                  className="rounded-md border border-nexa-border/70 bg-white/5 px-3 py-1.5 text-xs text-nexa-silver transition hover:border-nexa-secondary/40 hover:text-nexa-white"
                                >
                                  {t.edit}
                                </Link>

                                <form action={deleteExpense}>
                                  <input
                                    type="hidden"
                                    name="expenseId"
                                    value={expense.id}
                                  />
                                  <button
                                    type="submit"
                                    className="rounded-md border border-rose-400/20 bg-rose-400/5 px-3 py-1.5 text-xs text-rose-300 transition hover:bg-rose-400/10"
                                  >
                                    {t.delete}
                                  </button>
                                </form>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </>
              )}
            </section>
          </div>
        </div>

        <p className="mt-7 break-all text-center text-xs text-nexa-muted">
          {t.signedIn}: {user.email}
        </p>
      </div>

      {/* Mobile Bottom Navigation */}
      <nav className="nexa-mobile-nav lg:hidden" aria-label={t.expenses}>
        {navigation.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`nexa-mobile-nav-link ${
              item.href === "/expenses" ? "active" : ""
            }`}
          >
            <NavIcon name={item.icon} />
            <span className="max-w-full truncate">{t[item.key]}</span>
          </Link>
        ))}
      </nav>
    </main>
  );
}
