import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { cookies } from "next/headers";
import Link from "next/link";

type Language = "ar" | "en";

type CustomersPageProps = {
  searchParams: Promise<{
    q?: string;
    edit?: string;
    view?: string;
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

export default async function CustomersPage({
  searchParams,
}: CustomersPageProps) {
  await connection();

  const params = await searchParams;
  const searchQuery = (params.q || "").trim();
  const editingCustomerId = params.edit || "";
  const viewingCustomerId = params.view || "";

  const supabase = await createClient();
  const cookieStore = await cookies();

  const language: Language =
    cookieStore.get("nexa-language")?.value === "ar" ? "ar" : "en";

  const isArabic = language === "ar";

  const t = {
    title: isArabic ? "إدارة العملاء" : "Customer Management",
    subtitle: isArabic
      ? "إدارة وتنظيم بيانات عملائك في مكان واحد."
      : "Manage and organize your customer information in one place.",
    back: isArabic ? "العودة للوحة التحكم" : "Back to Dashboard",
    add: isArabic ? "إضافة عميل جديد" : "Add New Customer",
    search: isArabic
      ? "ابحث بالاسم، البريد، الهاتف، أو الشركة..."
      : "Search by name, email, phone, or company...",
    searchButton: isArabic ? "بحث" : "Search",
    clear: isArabic ? "مسح" : "Clear",
    name: isArabic ? "اسم العميل" : "Customer Name",
    email: isArabic ? "البريد الإلكتروني" : "Email Address",
    phone: isArabic ? "رقم الهاتف" : "Phone Number",
    company: isArabic ? "الشركة" : "Company",
    notes: isArabic ? "ملاحظات" : "Notes",
    actions: isArabic ? "الإجراءات" : "Actions",
    save: isArabic ? "حفظ العميل" : "Save Customer",
    update: isArabic ? "حفظ التعديلات" : "Save Changes",
    edit: isArabic ? "تعديل" : "Edit",
    view: isArabic ? "عرض" : "View",
    fullDetails: isArabic ? "البيانات الكاملة للعميل" : "Full Customer Details",
    close: isArabic ? "إغلاق" : "Close",
    addedAt: isArabic ? "تاريخ الإضافة" : "Date Added",
    notProvided: isArabic ? "غير متوفر" : "Not provided",
    cancel: isArabic ? "إلغاء" : "Cancel",
    delete: isArabic ? "حذف" : "Delete",
    empty: isArabic ? "لا يوجد عملاء حتى الآن" : "No customers yet",
    emptyDescription: isArabic
      ? "ابدئي بإضافة أول عميل إلى مساحة عملك من النموذج أعلاه."
      : "Start by adding your first customer using the form above.",
    noResults: isArabic ? "لا توجد نتائج مطابقة" : "No matching customers",
    count: isArabic ? "إجمالي العملاء" : "Total Customers",
    success: isArabic ? "تمت إضافة العميل بنجاح." : "Customer added successfully.",
    updated: isArabic
      ? "تم تحديث بيانات العميل بنجاح."
      : "Customer updated successfully.",
    deleted: isArabic ? "تم حذف العميل." : "Customer deleted.",
    error: isArabic
      ? "حدث خطأ، حاولي مرة أخرى."
      : "Something went wrong. Please try again.",
    searchResults: isArabic ? "نتائج البحث" : "Search Results",
    customerList: isArabic ? "قائمة العملاء" : "Customer List",
    signedIn: isArabic ? "مسجل الدخول بواسطة" : "SIGNED IN AS",
    dashboard: isArabic ? "الرئيسية" : "Home",
    customers: isArabic ? "العملاء" : "Customers",
    sales: isArabic ? "المبيعات" : "Sales",
    expenses: isArabic ? "المصروفات" : "Expenses",
    products: isArabic ? "المنتجات" : "Products",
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

  if (!memberships || memberships.length === 0) {
    redirect("/onboarding");
  }

  const workspaceIds = memberships.map((item) => item.workspace_id);

  const { data: workspaces, error: workspaceError } = await supabase
    .from("workspaces")
    .select("id, name")
    .in("id", workspaceIds)
    .order("created_at", { ascending: true });

  if (workspaceError || !workspaces?.length) {
    console.error(workspaceError);
    redirect("/onboarding");
  }

  const workspace = workspaces[0];

  async function addCustomer(formData: FormData) {
    "use server";

    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) redirect("/login");

    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const company = String(formData.get("company") || "").trim();
    const notes = String(formData.get("notes") || "").trim();

    if (!name) redirect("/customers?error=required");

    const { error } = await supabase.from("customers").insert({
      workspace_id: workspace.id,
      name,
      email: email || null,
      phone: phone || null,
      company: company || null,
      notes: notes || null,
    });

    if (error) {
      console.error("Add customer error:", error);
      redirect("/customers?error=save");
    }

    redirect("/customers?success=added");
  }

  async function updateCustomer(formData: FormData) {
    "use server";

    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) redirect("/login");

    const customerId = String(formData.get("customerId") || "");
    const name = String(formData.get("name") || "").trim();
    const email = String(formData.get("email") || "").trim();
    const phone = String(formData.get("phone") || "").trim();
    const company = String(formData.get("company") || "").trim();
    const notes = String(formData.get("notes") || "").trim();

    if (!customerId || !name) {
      redirect("/customers?error=required");
    }

    const { error } = await supabase
      .from("customers")
      .update({
        name,
        email: email || null,
        phone: phone || null,
        company: company || null,
        notes: notes || null,
      })
      .eq("id", customerId)
      .eq("workspace_id", workspace.id);

    if (error) {
      console.error("Update customer error:", error);
      redirect("/customers?error=update");
    }

    redirect("/customers?success=updated");
  }

  async function deleteCustomer(formData: FormData) {
    "use server";

    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) redirect("/login");

    const customerId = String(formData.get("customerId") || "");
    if (!customerId) redirect("/customers");

    const { error } = await supabase
      .from("customers")
      .delete()
      .eq("id", customerId)
      .eq("workspace_id", workspace.id);

    if (error) {
      console.error("Delete customer error:", error);
      redirect("/customers?error=delete");
    }

    redirect("/customers?success=deleted");
  }

  let customersQuery = supabase
    .from("customers")
    .select("id, name, email, phone, company, notes, created_at")
    .eq("workspace_id", workspace.id)
    .order("created_at", { ascending: false });

  if (searchQuery) {
    const safeSearch = searchQuery.replace(/[%_,().]/g, " ").trim();
    if (safeSearch) {
      customersQuery = customersQuery.or(
        `name.ilike.%${safeSearch}%,email.ilike.%${safeSearch}%,phone.ilike.%${safeSearch}%,company.ilike.%${safeSearch}%`
      );
    }
  }

  const { data: customers, error: customersError } = await customersQuery;

  if (customersError) {
    console.error("Customers fetch error:", customersError);
    throw new Error(t.error);
  }

  const customerCount = customers?.length || 0;

  const { data: editingCustomer } = editingCustomerId
    ? await supabase
        .from("customers")
        .select("id, name, email, phone, company, notes")
        .eq("id", editingCustomerId)
        .eq("workspace_id", workspace.id)
        .maybeSingle()
    : { data: null };

  const { data: viewingCustomer } = viewingCustomerId
    ? await supabase
        .from("customers")
        .select("id, name, email, phone, company, notes, created_at")
        .eq("id", viewingCustomerId)
        .eq("workspace_id", workspace.id)
        .maybeSingle()
    : { data: null };

  const successMessage =
    params.success === "added"
      ? t.success
      : params.success === "updated"
        ? t.updated
        : params.success === "deleted"
          ? t.deleted
          : "";

  const errorMessage = params.error ? t.error : "";

  const querySuffix = searchQuery
    ? `&q=${encodeURIComponent(searchQuery)}`
    : "";
  const baseReturnUrl = searchQuery
    ? `/customers?q=${encodeURIComponent(searchQuery)}`
    : "/customers";

  const inputClass =
    "w-full rounded-lg border border-nexa-border/70 bg-nexa-bg px-3.5 py-2.5 text-sm text-nexa-text outline-none transition placeholder:text-nexa-muted/70 focus:border-nexa-secondary";

  return (
    <main
      dir={isArabic ? "rtl" : "ltr"}
      lang={language}
      className={`min-h-screen overflow-x-clip bg-nexa-bg pb-24 text-nexa-text lg:pb-10 ${
        isArabic ? "font-[var(--font-cairo)]" : "font-[var(--font-inter)]"
      }`}
    >
      {/* Top Bar */}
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

          <Link
            href="/dashboard"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-nexa-border/70 bg-nexa-card/70 px-3 py-2 text-xs font-medium text-nexa-silver transition hover:border-nexa-secondary/40 hover:text-nexa-white"
          >
            <span aria-hidden="true">{isArabic ? "→" : "←"}</span>
            <span className="hidden sm:inline">{t.back}</span>
            <span className="sm:hidden">{t.dashboard}</span>
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-7xl px-4 py-5 sm:px-6 sm:py-8 lg:px-8">
        {/* Page Title & KPI */}
        <section className="mb-5 flex flex-col gap-3.5 sm:mb-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-nexa-secondary">
              NEXA / CUSTOMERS
            </p>
            <h1 className="mt-1 text-xl font-bold text-nexa-white sm:text-3xl">
              {t.title}
            </h1>
            <p className="mt-1 text-xs text-nexa-muted sm:text-sm">
              {t.subtitle}
            </p>
          </div>

          <div className="flex items-center justify-between gap-4 rounded-xl border border-nexa-border/70 bg-nexa-card/70 px-4 py-3 sm:justify-start sm:px-5">
            <div>
              <p className="text-[11px] text-nexa-muted">{t.count}</p>
              <p className="text-lg font-black tabular-nums text-nexa-white sm:text-xl">
                {customerCount}
              </p>
            </div>
          </div>
        </section>

        {/* Feedback Banners */}
        {successMessage && (
          <div className="mb-5 rounded-xl border border-emerald-400/30 bg-emerald-400/10 px-4 py-3 text-xs text-emerald-300 sm:text-sm">
            {successMessage}
          </div>
        )}

        {errorMessage && (
          <div className="mb-5 rounded-xl border border-rose-400/30 bg-rose-400/10 px-4 py-3 text-xs text-rose-300 sm:text-sm">
            {errorMessage}
          </div>
        )}

        {/* Customer Details Modal */}
        {viewingCustomer && (
          <div
            className="fixed inset-0 z-50 flex items-end justify-center bg-black/75 p-3 backdrop-blur-sm sm:items-center sm:p-4"
            role="dialog"
            aria-modal="true"
            aria-labelledby="customer-details-title"
          >
            <section className="relative max-h-[85vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-nexa-border bg-nexa-sidebar p-5 pb-6 shadow-2xl sm:p-7">
              <div className="mb-5 flex items-start justify-between gap-4 border-b border-nexa-border/70 pb-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-nexa-secondary">
                    NEXA / CUSTOMER
                  </p>
                  <h2
                    id="customer-details-title"
                    className="mt-1 text-base font-bold text-nexa-white sm:text-xl"
                  >
                    {t.fullDetails}
                  </h2>
                </div>
                <Link
                  href={baseReturnUrl}
                  aria-label={t.close}
                  title={t.close}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-nexa-border/70 bg-nexa-card/70 text-xl text-nexa-silver transition hover:border-rose-400/40 hover:bg-rose-400/10 hover:text-rose-300"
                >
                  ×
                </Link>
              </div>

              <div className="grid gap-3 sm:grid-cols-2">
                {[
                  {
                    label: t.name,
                    value: viewingCustomer.name,
                    full: false,
                    ltr: false,
                  },
                  {
                    label: t.email,
                    value: viewingCustomer.email,
                    full: false,
                    ltr: true,
                  },
                  {
                    label: t.phone,
                    value: viewingCustomer.phone,
                    full: false,
                    ltr: true,
                  },
                  {
                    label: t.company,
                    value: viewingCustomer.company,
                    full: false,
                    ltr: false,
                  },
                  {
                    label: t.notes,
                    value: viewingCustomer.notes,
                    full: true,
                    ltr: false,
                  },
                  {
                    label: t.addedAt,
                    value: new Date(viewingCustomer.created_at).toLocaleString(
                      isArabic ? "ar" : "en",
                      { dateStyle: "medium", timeStyle: "short" }
                    ),
                    full: true,
                    ltr: false,
                  },
                ].map((item) => (
                  <div
                    key={item.label}
                    className={`rounded-xl border border-nexa-border/60 bg-nexa-card/60 p-3.5 sm:p-4 ${
                      item.full ? "sm:col-span-2" : ""
                    }`}
                  >
                    <p className="mb-1.5 text-[11px] font-medium text-nexa-muted">
                      {item.label}
                    </p>
                    <p
                      dir={item.ltr ? "ltr" : undefined}
                      className={`break-words whitespace-pre-wrap text-sm leading-6 text-nexa-text ${
                        item.ltr ? (isArabic ? "text-right" : "text-left") : ""
                      }`}
                    >
                      {item.value || (
                        <span className="text-nexa-muted">{t.notProvided}</span>
                      )}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-5 flex justify-end">
                <Link
                  href={baseReturnUrl}
                  className="w-full rounded-lg border border-nexa-border/70 bg-nexa-card px-5 py-2.5 text-center text-xs font-semibold text-nexa-silver transition hover:bg-nexa-card-hover hover:text-nexa-white sm:w-auto"
                >
                  {t.close}
                </Link>
              </div>
            </section>
          </div>
        )}

        {/* Edit Form (Shown when editing) */}
        {editingCustomer && (
          <section className="mb-6 rounded-xl border border-nexa-secondary/40 bg-nexa-card/80 p-4 sm:p-6">
            <div className="mb-4 flex items-center justify-between gap-2">
              <h2 className="truncate text-sm font-semibold text-nexa-secondary sm:text-base">
                {t.edit}: {editingCustomer.name}
              </h2>
              <Link
                href={baseReturnUrl}
                className="shrink-0 text-xs text-nexa-muted hover:text-nexa-text"
              >
                {t.cancel}
              </Link>
            </div>

            <form
              action={updateCustomer}
              className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4"
            >
              <input
                type="hidden"
                name="customerId"
                value={editingCustomer.id}
              />

              <div>
                <label
                  htmlFor="edit-name"
                  className="mb-1.5 block text-xs text-nexa-silver"
                >
                  {t.name} *
                </label>
                <input
                  id="edit-name"
                  name="name"
                  required
                  maxLength={150}
                  defaultValue={editingCustomer.name}
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="edit-email"
                  className="mb-1.5 block text-xs text-nexa-silver"
                >
                  {t.email}
                </label>
                <input
                  id="edit-email"
                  name="email"
                  type="email"
                  maxLength={254}
                  defaultValue={editingCustomer.email || ""}
                  dir="ltr"
                  className={`${inputClass} text-left`}
                />
              </div>

              <div>
                <label
                  htmlFor="edit-phone"
                  className="mb-1.5 block text-xs text-nexa-silver"
                >
                  {t.phone}
                </label>
                <input
                  id="edit-phone"
                  name="phone"
                  type="tel"
                  maxLength={40}
                  defaultValue={editingCustomer.phone || ""}
                  dir="ltr"
                  className={`${inputClass} text-left`}
                />
              </div>

              <div>
                <label
                  htmlFor="edit-company"
                  className="mb-1.5 block text-xs text-nexa-silver"
                >
                  {t.company}
                </label>
                <input
                  id="edit-company"
                  name="company"
                  maxLength={150}
                  defaultValue={editingCustomer.company || ""}
                  className={inputClass}
                />
              </div>

              <div className="sm:col-span-2 lg:col-span-4">
                <label
                  htmlFor="edit-notes"
                  className="mb-1.5 block text-xs text-nexa-silver"
                >
                  {t.notes}
                </label>
                <textarea
                  id="edit-notes"
                  name="notes"
                  rows={2}
                  maxLength={2000}
                  defaultValue={editingCustomer.notes || ""}
                  className={`${inputClass} resize-y`}
                />
              </div>

              <div className="flex flex-col gap-2 sm:col-span-2 sm:flex-row lg:col-span-4">
                <button
                  type="submit"
                  className="rounded-lg bg-nexa-secondary px-5 py-2.5 text-xs font-semibold text-nexa-bg transition hover:opacity-90"
                >
                  {t.update}
                </button>
                <Link
                  href={baseReturnUrl}
                  className="rounded-lg border border-nexa-border/70 px-4 py-2.5 text-center text-xs text-nexa-silver transition hover:bg-white/5"
                >
                  {t.cancel}
                </Link>
              </div>
            </form>
          </section>
        )}

        {/* Main Workspace Grid: Form (4 cols) + List/Table (8 cols on XL) */}
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-12 xl:gap-6">
          {/* Add Customer Card */}
          <section className="h-fit rounded-xl border border-nexa-border/70 bg-nexa-card/70 p-4 sm:p-5 xl:col-span-4">
            <h2 className="mb-4 text-sm font-semibold text-nexa-text">
              {t.add}
            </h2>

            <form action={addCustomer} className="space-y-3.5">
              <div>
                <label
                  htmlFor="name"
                  className="mb-1.5 block text-xs text-nexa-silver"
                >
                  {t.name} *
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  maxLength={150}
                  placeholder={t.name}
                  className={inputClass}
                />
              </div>

              <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 xl:grid-cols-1">
                <div>
                  <label
                    htmlFor="email"
                    className="mb-1.5 block text-xs text-nexa-silver"
                  >
                    {t.email}
                  </label>
                  <input
                    id="email"
                    name="email"
                    type="email"
                    maxLength={254}
                    placeholder="name@example.com"
                    dir="ltr"
                    className={`${inputClass} text-left`}
                  />
                </div>

                <div>
                  <label
                    htmlFor="phone"
                    className="mb-1.5 block text-xs text-nexa-silver"
                  >
                    {t.phone}
                  </label>
                  <input
                    id="phone"
                    name="phone"
                    type="tel"
                    maxLength={40}
                    placeholder="+970..."
                    dir="ltr"
                    className={`${inputClass} text-left`}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="company"
                  className="mb-1.5 block text-xs text-nexa-silver"
                >
                  {t.company}
                </label>
                <input
                  id="company"
                  name="company"
                  maxLength={150}
                  placeholder={t.company}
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
                  placeholder={t.notes}
                  className={`${inputClass} resize-y`}
                />
              </div>

              <button
                type="submit"
                className="w-full rounded-lg bg-nexa-secondary px-4 py-2.5 text-sm font-semibold text-nexa-bg transition hover:opacity-90"
              >
                {t.save}
              </button>
            </form>
          </section>

          {/* Search + List */}
          <div className="min-w-0 space-y-4 xl:col-span-8">
            <section className="rounded-xl border border-nexa-border/70 bg-nexa-card/70 p-3.5 sm:p-4">
              <form
                action="/customers"
                method="GET"
                className="flex flex-col gap-2 sm:flex-row sm:items-center"
              >
                <input
                  type="search"
                  name="q"
                  defaultValue={searchQuery}
                  placeholder={t.search}
                  className="min-w-0 flex-1 rounded-lg border border-nexa-border/70 bg-nexa-bg px-3.5 py-2.5 text-sm text-nexa-text outline-none placeholder:text-nexa-muted/70 focus:border-nexa-secondary sm:py-2"
                />
                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 rounded-lg bg-nexa-primary px-4 py-2.5 text-xs font-semibold text-white transition hover:opacity-90 sm:flex-initial sm:py-2"
                  >
                    {t.searchButton}
                  </button>
                  {searchQuery && (
                    <Link
                      href="/customers"
                      className="rounded-lg border border-nexa-border/70 px-3.5 py-2.5 text-xs text-nexa-muted transition hover:text-nexa-text sm:py-2"
                    >
                      {t.clear}
                    </Link>
                  )}
                </div>
              </form>
            </section>

            <section className="overflow-hidden rounded-xl border border-nexa-border/70 bg-nexa-card/70">
              <div className="flex items-center justify-between border-b border-nexa-border/70 px-4 py-3.5 sm:px-5">
                <h2 className="text-sm font-semibold">
                  {searchQuery ? t.searchResults : t.customerList}
                </h2>
                <span className="text-xs tabular-nums text-nexa-muted">
                  {customerCount}
                </span>
              </div>

              {customerCount === 0 ? (
                <div className="px-6 py-12 text-center">
                  <h3 className="text-base font-semibold">
                    {searchQuery ? t.noResults : t.empty}
                  </h3>
                  <p className="mt-1.5 text-xs text-nexa-muted">
                    {searchQuery ? t.search : t.emptyDescription}
                  </p>
                </div>
              ) : (
                <>
                  {/* Mobile Cards */}
                  <div className="divide-y divide-nexa-border/60 md:hidden">
                    {customers?.map((customer) => (
                      <div key={customer.id} className="space-y-2.5 p-4">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="truncate text-sm font-bold text-nexa-white">
                              {customer.name}
                            </p>
                            {customer.company && (
                              <p className="text-xs text-nexa-secondary">
                                {customer.company}
                              </p>
                            )}
                          </div>
                        </div>

                        <div className="space-y-1 text-xs text-nexa-muted">
                          {customer.email && (
                            <p dir="ltr" className="truncate text-start">
                              {customer.email}
                            </p>
                          )}
                          {customer.phone && (
                            <p dir="ltr" className="text-start">
                              {customer.phone}
                            </p>
                          )}
                          {customer.notes && (
                            <p className="line-clamp-2 text-[11px] text-nexa-muted/90">
                              {customer.notes}
                            </p>
                          )}
                        </div>

                        <div className="flex items-center gap-2 pt-1">
                          <Link
                            href={`/customers?view=${customer.id}${querySuffix}`}
                            className="flex-1 rounded-lg border border-nexa-border/70 bg-nexa-bg/70 py-2 text-center text-xs font-medium text-nexa-silver transition hover:border-nexa-secondary/40 hover:text-nexa-white"
                          >
                            {t.view}
                          </Link>
                          <Link
                            href={`/customers?edit=${customer.id}${querySuffix}`}
                            className="flex-1 rounded-lg border border-nexa-border/70 bg-nexa-bg/70 py-2 text-center text-xs font-medium text-nexa-silver transition hover:border-nexa-secondary/40 hover:text-nexa-white"
                          >
                            {t.edit}
                          </Link>
                          <form action={deleteCustomer} className="flex-1">
                            <input
                              type="hidden"
                              name="customerId"
                              value={customer.id}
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
                    <table className="w-full min-w-[700px] text-sm">
                      <thead className="bg-white/[0.03] text-xs text-nexa-muted">
                        <tr>
                          <th className="px-4 py-3 text-start font-medium">
                            {t.name}
                          </th>
                          <th className="px-4 py-3 text-start font-medium">
                            {t.email}
                          </th>
                          <th className="px-4 py-3 text-start font-medium">
                            {t.phone}
                          </th>
                          <th className="px-4 py-3 text-start font-medium">
                            {t.company}
                          </th>
                          <th className="px-4 py-3 text-end font-medium">
                            {t.actions}
                          </th>
                        </tr>
                      </thead>

                      <tbody className="divide-y divide-nexa-border/60">
                        {customers?.map((customer) => (
                          <tr
                            key={customer.id}
                            className="transition hover:bg-white/[0.03]"
                          >
                            <td className="px-4 py-3.5">
                              <p className="font-medium text-nexa-text">
                                {customer.name}
                              </p>
                              {customer.notes && (
                                <p className="mt-0.5 line-clamp-1 text-xs text-nexa-muted">
                                  {customer.notes}
                                </p>
                              )}
                            </td>
                            <td
                              dir="ltr"
                              className={`px-4 py-3.5 text-xs text-nexa-muted ${
                                isArabic ? "text-right" : "text-left"
                              }`}
                            >
                              {customer.email || "—"}
                            </td>
                            <td
                              dir="ltr"
                              className={`px-4 py-3.5 text-xs text-nexa-muted ${
                                isArabic ? "text-right" : "text-left"
                              }`}
                            >
                              {customer.phone || "—"}
                            </td>
                            <td className="px-4 py-3.5 text-xs text-nexa-muted">
                              {customer.company || "—"}
                            </td>
                            <td className="px-4 py-3.5">
                              <div className="flex items-center justify-end gap-2">
                                <Link
                                  href={`/customers?view=${customer.id}${querySuffix}`}
                                  className="rounded-md border border-nexa-border/70 bg-white/[0.03] px-2.5 py-1.5 text-xs text-nexa-silver transition hover:border-nexa-secondary/40 hover:text-nexa-white"
                                >
                                  {t.view}
                                </Link>
                                <Link
                                  href={`/customers?edit=${customer.id}${querySuffix}`}
                                  className="rounded-md border border-nexa-border/70 px-2.5 py-1.5 text-xs text-nexa-silver transition hover:border-nexa-secondary/40 hover:text-nexa-white"
                                >
                                  {t.edit}
                                </Link>

                                <form action={deleteCustomer}>
                                  <input
                                    type="hidden"
                                    name="customerId"
                                    value={customer.id}
                                  />
                                  <button
                                    type="submit"
                                    className="rounded-md border border-rose-400/20 bg-rose-400/5 px-2.5 py-1.5 text-xs text-rose-300 transition hover:bg-rose-400/15"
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
      <nav className="nexa-mobile-nav lg:hidden" aria-label={t.customers}>
        {navigation.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`nexa-mobile-nav-link ${
              item.href === "/customers" ? "active" : ""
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
