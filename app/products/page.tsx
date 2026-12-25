import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { cookies } from "next/headers";
import Link from "next/link";

type Language = "ar" | "en";

type ProductsPageProps = {
  searchParams: Promise<{
    q?: string;
    type?: string;
    edit?: string;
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

export default async function ProductsPage({
  searchParams,
}: ProductsPageProps) {
  await connection();

  const params = await searchParams;
  const searchQuery = (params.q || "").trim();
  const selectedType =
    params.type === "product" || params.type === "service"
      ? params.type
      : "all";
  const editingId = params.edit || "";

  const supabase = await createClient();
  const cookieStore = await cookies();

  const language: Language =
    cookieStore.get("nexa-language")?.value === "ar" ? "ar" : "en";

  const isArabic = language === "ar";

  const t = {
    title: isArabic ? "إدارة المنتجات والخدمات" : "Products & Services",
    subtitle: isArabic
      ? "أضيفي منتجاتك وخدماتك ونظّمي أسعارها."
      : "Add and manage your products, services and prices.",
    back: isArabic ? "العودة للوحة التحكم" : "Back to Dashboard",
    add: isArabic ? "إضافة منتج أو خدمة" : "Add Product or Service",
    name: isArabic ? "الاسم" : "Name",
    type: isArabic ? "النوع" : "Type",
    product: isArabic ? "منتج" : "Product",
    service: isArabic ? "خدمة" : "Service",
    sku: isArabic ? "رمز المنتج (SKU)" : "SKU",
    description: isArabic ? "الوصف" : "Description",
    price: isArabic ? "السعر" : "Unit Price",
    active: isArabic ? "نشط" : "Active",
    inactive: isArabic ? "غير نشط" : "Inactive",
    actions: isArabic ? "الإجراءات" : "Actions",
    save: isArabic ? "حفظ العنصر" : "Save Item",
    update: isArabic ? "حفظ التعديلات" : "Save Changes",
    edit: isArabic ? "تعديل" : "Edit",
    cancel: isArabic ? "إلغاء" : "Cancel",
    delete: isArabic ? "حذف" : "Delete",
    activate: isArabic ? "تفعيل" : "Activate",
    deactivate: isArabic ? "تعطيل" : "Deactivate",
    search: isArabic
      ? "ابحث بالاسم أو رمز المنتج..."
      : "Search by name or SKU...",
    searchButton: isArabic ? "بحث" : "Search",
    clear: isArabic ? "مسح" : "Clear",
    all: isArabic ? "الكل" : "All",
    count: isArabic ? "عدد العناصر" : "Total Items",
    empty: isArabic
      ? "لا توجد منتجات أو خدمات حتى الآن"
      : "No products or services yet",
    emptyDescription: isArabic
      ? "ابدئي بإضافة أول منتج أو خدمة من النموذج."
      : "Start by adding your first product or service.",
    noResults: isArabic ? "لا توجد نتائج مطابقة" : "No matching results",
    required: isArabic ? "اسم العنصر مطلوب." : "Item name is required.",
    invalidPrice: isArabic
      ? "أدخلي سعرًا صحيحًا."
      : "Please enter a valid price.",
    added: isArabic ? "تمت الإضافة بنجاح." : "Item added successfully.",
    updated: isArabic
      ? "تم تحديث البيانات بنجاح."
      : "Item updated successfully.",
    deleted: isArabic ? "تم حذف العنصر." : "Item deleted.",
    statusUpdated: isArabic
      ? "تم تحديث حالة العنصر."
      : "Item status updated.",
    error: isArabic
      ? "حدث خطأ، حاولي مرة أخرى."
      : "Something went wrong. Please try again.",
    signedIn: isArabic ? "مسجل الدخول بواسطة" : "SIGNED IN AS",
    list: isArabic
      ? "قائمة المنتجات والخدمات"
      : "Products & Services List",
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

  async function addItem(formData: FormData) {
    "use server";

    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) redirect("/login");

    const name = String(formData.get("name") || "").trim();
    const itemType = String(formData.get("item_type") || "");
    const sku = String(formData.get("sku") || "").trim();
    const description = String(formData.get("description") || "").trim();
    const priceValue = String(formData.get("unit_price") || "").trim();
    const unitPrice = Number(priceValue);

    if (!name) redirect("/products?error=required");
    if (itemType !== "product" && itemType !== "service") {
      redirect("/products?error=save");
    }
    if (!priceValue || !Number.isFinite(unitPrice) || unitPrice < 0) {
      redirect("/products?error=price");
    }

    const { data: membership } = await supabase
      .from("workspace_members")
      .select("workspace_id")
      .eq("user_id", user.id)
      .eq("workspace_id", workspace.id)
      .maybeSingle();

    if (!membership) redirect("/onboarding");

    const { error } = await supabase.from("products").insert({
      workspace_id: workspace.id,
      name,
      item_type: itemType,
      sku: sku || null,
      description: description || null,
      unit_price: unitPrice,
      is_active: true,
    });

    if (error) {
      console.error("Add item error:", error);
      redirect("/products?error=save");
    }

    redirect("/products?success=added");
  }

  async function updateItem(formData: FormData) {
    "use server";

    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) redirect("/login");

    const itemId = String(formData.get("itemId") || "");
    const name = String(formData.get("name") || "").trim();
    const itemType = String(formData.get("item_type") || "");
    const sku = String(formData.get("sku") || "").trim();
    const description = String(formData.get("description") || "").trim();
    const priceValue = String(formData.get("unit_price") || "").trim();
    const unitPrice = Number(priceValue);

    if (!itemId || !name) redirect("/products?error=required");
    if (itemType !== "product" && itemType !== "service") {
      redirect("/products?error=save");
    }
    if (!priceValue || !Number.isFinite(unitPrice) || unitPrice < 0) {
      redirect(`/products?edit=${itemId}&error=price`);
    }

    const { data: membership } = await supabase
      .from("workspace_members")
      .select("workspace_id")
      .eq("user_id", user.id)
      .eq("workspace_id", workspace.id)
      .maybeSingle();

    if (!membership) redirect("/onboarding");

    const { error } = await supabase
      .from("products")
      .update({
        name,
        item_type: itemType,
        sku: sku || null,
        description: description || null,
        unit_price: unitPrice,
      })
      .eq("id", itemId)
      .eq("workspace_id", workspace.id);

    if (error) {
      console.error("Update item error:", error);
      redirect(`/products?edit=${itemId}&error=update`);
    }

    redirect("/products?success=updated");
  }

  async function deleteItem(formData: FormData) {
    "use server";

    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) redirect("/login");

    const itemId = String(formData.get("itemId") || "");
    if (!itemId) redirect("/products");

    const { data: membership } = await supabase
      .from("workspace_members")
      .select("workspace_id")
      .eq("user_id", user.id)
      .eq("workspace_id", workspace.id)
      .maybeSingle();

    if (!membership) redirect("/onboarding");

    const { error } = await supabase
      .from("products")
      .delete()
      .eq("id", itemId)
      .eq("workspace_id", workspace.id);

    if (error) {
      console.error("Delete item error:", error);
      redirect("/products?error=delete");
    }

    redirect("/products?success=deleted");
  }

  async function toggleStatus(formData: FormData) {
    "use server";

    const supabase = await createClient();
    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) redirect("/login");

    const itemId = String(formData.get("itemId") || "");
    const nextStatus = String(formData.get("nextStatus") || "");

    if (!itemId || !["true", "false"].includes(nextStatus)) {
      redirect("/products");
    }

    const { data: membership } = await supabase
      .from("workspace_members")
      .select("workspace_id")
      .eq("user_id", user.id)
      .eq("workspace_id", workspace.id)
      .maybeSingle();

    if (!membership) redirect("/onboarding");

    const { error } = await supabase
      .from("products")
      .update({ is_active: nextStatus === "true" })
      .eq("id", itemId)
      .eq("workspace_id", workspace.id);

    if (error) {
      console.error("Toggle status error:", error);
      redirect("/products?error=status");
    }

    redirect("/products?success=status");
  }

  let itemsQuery = supabase
    .from("products")
    .select(
      "id, name, item_type, sku, description, unit_price, is_active, created_at"
    )
    .eq("workspace_id", workspace.id)
    .order("created_at", { ascending: false });

  if (searchQuery) {
    const safeSearch = searchQuery.replace(/[%_,().]/g, " ").trim();
    if (safeSearch) {
      itemsQuery = itemsQuery.or(
        `name.ilike.%${safeSearch}%,sku.ilike.%${safeSearch}%`
      );
    }
  }

  if (selectedType !== "all") {
    itemsQuery = itemsQuery.eq("item_type", selectedType);
  }

  const { data: items, error: itemsError } = await itemsQuery;

  if (itemsError) {
    console.error("Products fetch error:", itemsError);
    throw new Error(t.error);
  }

  const { data: editingItem } = editingId
    ? await supabase
        .from("products")
        .select("id, name, item_type, sku, description, unit_price")
        .eq("id", editingId)
        .eq("workspace_id", workspace.id)
        .maybeSingle()
    : { data: null };

  const { data: allItems, error: countError } = await supabase
    .from("products")
    .select("id")
    .eq("workspace_id", workspace.id);

  if (countError) {
    console.error(countError);
    throw new Error(t.error);
  }

  const itemCount = allItems?.length || 0;

  const successMessage =
    params.success === "added"
      ? t.added
      : params.success === "updated"
        ? t.updated
        : params.success === "deleted"
          ? t.deleted
          : params.success === "status"
            ? t.statusUpdated
            : "";

  const errorMessage =
    params.error === "required"
      ? t.required
      : params.error === "price"
        ? t.invalidPrice
        : params.error
          ? t.error
          : "";

  const currency = workspace.currency_code || "";

  const formatPrice = (price: number) =>
    new Intl.NumberFormat(isArabic ? "ar" : "en", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(price);

  const queryString = new URLSearchParams();
  if (searchQuery) queryString.set("q", searchQuery);
  if (selectedType !== "all") queryString.set("type", selectedType);
  const currentQuery = queryString.toString();

  const inputClass =
    "w-full rounded-lg border border-nexa-border/70 bg-nexa-bg px-3.5 py-2.5 text-sm text-nexa-text outline-none transition placeholder:text-nexa-muted/70 focus:border-nexa-secondary";

  const selectClass = `${inputClass} [&>option]:bg-nexa-sidebar [&>option]:text-nexa-text`;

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
        {/* Title & Count */}
        <section className="mb-5 flex flex-col gap-3.5 sm:mb-6 sm:flex-row sm:items-center sm:justify-between">
          <div className="min-w-0">
            <p className="text-[11px] font-semibold uppercase tracking-widest text-nexa-secondary">
              NEXA / PRODUCTS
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
                {itemCount}
              </p>
            </div>
          </div>
        </section>

        {/* Feedback Banners */}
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

        {/* Edit Form */}
        {editingItem && (
          <section className="mb-6 rounded-xl border border-nexa-secondary/40 bg-nexa-card/80 p-4 sm:p-6">
            <div className="mb-4 flex items-center justify-between gap-2">
              <h2 className="truncate text-sm font-semibold text-nexa-secondary sm:text-base">
                {t.edit}: {editingItem.name}
              </h2>
              <Link
                href={currentQuery ? `/products?${currentQuery}` : "/products"}
                className="shrink-0 text-xs text-nexa-muted hover:text-nexa-text"
              >
                {t.cancel}
              </Link>
            </div>

            <form
              action={updateItem}
              className="grid gap-3.5 sm:grid-cols-2 lg:grid-cols-4"
            >
              <input type="hidden" name="itemId" value={editingItem.id} />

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
                  defaultValue={editingItem.name}
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="edit-item_type"
                  className="mb-1.5 block text-xs text-nexa-silver"
                >
                  {t.type}
                </label>
                <select
                  id="edit-item_type"
                  name="item_type"
                  defaultValue={editingItem.item_type}
                  required
                  className={selectClass}
                >
                  <option value="product">{t.product}</option>
                  <option value="service">{t.service}</option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="edit-sku"
                  className="mb-1.5 block text-xs text-nexa-silver"
                >
                  {t.sku}
                </label>
                <input
                  id="edit-sku"
                  name="sku"
                  maxLength={100}
                  defaultValue={editingItem.sku || ""}
                  dir="ltr"
                  className={`${inputClass} text-left`}
                />
              </div>

              <div>
                <label
                  htmlFor="edit-unit_price"
                  className="mb-1.5 block text-xs text-nexa-silver"
                >
                  {t.price} ({currency})
                </label>
                <input
                  id="edit-unit_price"
                  name="unit_price"
                  type="number"
                  required
                  min="0"
                  step="0.01"
                  defaultValue={editingItem.unit_price}
                  dir="ltr"
                  className={`${inputClass} text-left`}
                />
              </div>

              <div className="sm:col-span-2 lg:col-span-4">
                <label
                  htmlFor="edit-description"
                  className="mb-1.5 block text-xs text-nexa-silver"
                >
                  {t.description}
                </label>
                <textarea
                  id="edit-description"
                  name="description"
                  rows={2}
                  maxLength={2000}
                  defaultValue={editingItem.description || ""}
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
                  href={currentQuery ? `/products?${currentQuery}` : "/products"}
                  className="rounded-lg border border-nexa-border/70 px-4 py-2.5 text-center text-xs text-nexa-silver transition hover:bg-white/5"
                >
                  {t.cancel}
                </Link>
              </div>
            </form>
          </section>
        )}

        {/* Main Workspace Grid */}
        <div className="grid grid-cols-1 gap-5 xl:grid-cols-12 xl:gap-6">
          {/* Add Item Card */}
          <section className="h-fit rounded-xl border border-nexa-border/70 bg-nexa-card/70 p-4 sm:p-5 xl:col-span-4">
            <h2 className="mb-4 text-sm font-semibold text-nexa-text">
              {t.add}
            </h2>

            <form action={addItem} className="space-y-3.5">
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
                    htmlFor="item_type"
                    className="mb-1.5 block text-xs text-nexa-silver"
                  >
                    {t.type}
                  </label>
                  <select
                    id="item_type"
                    name="item_type"
                    required
                    defaultValue="product"
                    className={selectClass}
                  >
                    <option value="product">{t.product}</option>
                    <option value="service">{t.service}</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="unit_price"
                    className="mb-1.5 block text-xs text-nexa-silver"
                  >
                    {t.price} ({currency})
                  </label>
                  <input
                    id="unit_price"
                    name="unit_price"
                    type="number"
                    required
                    min="0"
                    step="0.01"
                    placeholder="0.00"
                    dir="ltr"
                    className={`${inputClass} text-left`}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="sku"
                  className="mb-1.5 block text-xs text-nexa-silver"
                >
                  {t.sku}
                </label>
                <input
                  id="sku"
                  name="sku"
                  maxLength={100}
                  placeholder="e.g. PRD-001"
                  dir="ltr"
                  className={`${inputClass} text-left`}
                />
              </div>

              <div>
                <label
                  htmlFor="description"
                  className="mb-1.5 block text-xs text-nexa-silver"
                >
                  {t.description}
                </label>
                <textarea
                  id="description"
                  name="description"
                  rows={2}
                  maxLength={2000}
                  placeholder={t.description}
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
                action="/products"
                method="GET"
                className="flex flex-col gap-2 sm:flex-row sm:flex-wrap sm:items-center"
              >
                <input
                  type="search"
                  name="q"
                  defaultValue={searchQuery}
                  placeholder={t.search}
                  className="min-w-0 flex-1 rounded-lg border border-nexa-border/70 bg-nexa-bg px-3.5 py-2.5 text-sm text-nexa-text outline-none placeholder:text-nexa-muted/70 focus:border-nexa-secondary sm:py-2"
                />

                <select
                  name="type"
                  defaultValue={selectedType}
                  className={`rounded-lg border border-nexa-border/70 bg-nexa-bg px-3.5 py-2.5 text-sm text-nexa-text outline-none focus:border-nexa-secondary sm:py-2 [&>option]:bg-nexa-sidebar [&>option]:text-nexa-text`}
                >
                  <option value="all">{t.all}</option>
                  <option value="product">{t.product}</option>
                  <option value="service">{t.service}</option>
                </select>

                <div className="flex gap-2">
                  <button
                    type="submit"
                    className="flex-1 rounded-lg bg-nexa-primary px-4 py-2.5 text-xs font-semibold text-white transition hover:opacity-90 sm:flex-initial sm:py-2"
                  >
                    {t.searchButton}
                  </button>

                  {(searchQuery || selectedType !== "all") && (
                    <Link
                      href="/products"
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
                <h2 className="text-sm font-semibold">{t.list}</h2>
                <span className="text-xs tabular-nums text-nexa-muted">
                  {items?.length || 0}
                </span>
              </div>

              {items?.length === 0 ? (
                <div className="px-6 py-12 text-center">
                  <h3 className="text-base font-semibold">
                    {searchQuery || selectedType !== "all"
                      ? t.noResults
                      : t.empty}
                  </h3>
                  <p className="mt-1.5 text-xs text-nexa-muted">
                    {searchQuery || selectedType !== "all"
                      ? t.search
                      : t.emptyDescription}
                  </p>
                </div>
              ) : (
                <>
                  {/* Mobile Cards */}
                  <div className="divide-y divide-nexa-border/60 md:hidden">
                    {items?.map((item) => (
                      <div key={item.id} className="space-y-2.5 p-4">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p className="truncate text-sm font-bold text-nexa-white">
                              {item.name}
                            </p>
                            <div className="mt-1 flex flex-wrap items-center gap-1.5 text-[11px]">
                              <span
                                className={`inline-flex rounded-md px-2 py-0.5 font-medium ${
                                  item.item_type === "service"
                                    ? "bg-sky-400/10 text-sky-300 ring-1 ring-sky-400/20"
                                    : "bg-white/5 text-nexa-silver ring-1 ring-white/10"
                                }`}
                              >
                                {item.item_type === "service"
                                  ? t.service
                                  : t.product}
                              </span>
                              <span
                                className={`inline-flex rounded-full px-2 py-0.5 font-medium ${
                                  item.is_active
                                    ? "bg-emerald-400/10 text-emerald-300 ring-1 ring-emerald-400/20"
                                    : "bg-white/5 text-nexa-muted ring-1 ring-white/10"
                                }`}
                              >
                                {item.is_active ? t.active : t.inactive}
                              </span>
                            </div>
                          </div>

                          <p
                            dir="ltr"
                            className="shrink-0 text-sm font-black tabular-nums text-nexa-secondary"
                          >
                            {formatPrice(Number(item.unit_price))}{" "}
                            <span className="text-[10px] text-nexa-muted">
                              {currency}
                            </span>
                          </p>
                        </div>

                        {item.sku && (
                          <p dir="ltr" className="text-start text-[11px] text-nexa-muted">
                            SKU: {item.sku}
                          </p>
                        )}

                        {item.description && (
                          <p className="line-clamp-2 text-xs text-nexa-muted">
                            {item.description}
                          </p>
                        )}

                        <div className="flex items-center gap-2 pt-1">
                          <Link
                            href={`/products?edit=${item.id}${
                              currentQuery ? `&${currentQuery}` : ""
                            }`}
                            className="flex-1 rounded-lg border border-nexa-border/70 bg-nexa-bg/70 py-2 text-center text-xs font-medium text-nexa-silver transition hover:border-nexa-secondary/40 hover:text-nexa-white"
                          >
                            {t.edit}
                          </Link>

                          <form action={toggleStatus} className="flex-1">
                            <input
                              type="hidden"
                              name="itemId"
                              value={item.id}
                            />
                            <input
                              type="hidden"
                              name="nextStatus"
                              value={item.is_active ? "false" : "true"}
                            />
                            <button
                              type="submit"
                              className="w-full rounded-lg border border-nexa-border/70 bg-nexa-bg/70 py-2 text-xs font-medium text-nexa-silver transition hover:bg-white/5"
                            >
                              {item.is_active ? t.deactivate : t.activate}
                            </button>
                          </form>

                          <form action={deleteItem} className="flex-1">
                            <input
                              type="hidden"
                              name="itemId"
                              value={item.id}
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
                    <table className="w-full min-w-[760px] text-sm">
                      <thead className="bg-white/[0.03] text-xs text-nexa-muted">
                        <tr>
                          <th className="px-4 py-3 text-start font-medium">
                            {t.name}
                          </th>
                          <th className="px-4 py-3 text-start font-medium">
                            {t.type}
                          </th>
                          <th className="px-4 py-3 text-start font-medium">
                            {t.sku}
                          </th>
                          <th className="px-4 py-3 text-start font-medium">
                            {t.price}
                          </th>
                          <th className="px-4 py-3 text-start font-medium">
                            {t.active}
                          </th>
                          <th className="px-4 py-3 text-end font-medium">
                            {t.actions}
                          </th>
                        </tr>
                      </thead>

                      <tbody className="divide-y divide-nexa-border/60">
                        {items?.map((item) => (
                          <tr
                            key={item.id}
                            className="transition hover:bg-white/[0.03]"
                          >
                            <td className="px-4 py-3.5">
                              <p className="font-medium text-nexa-text">
                                {item.name}
                              </p>
                              {item.description && (
                                <p className="mt-0.5 max-w-xs truncate text-xs text-nexa-muted">
                                  {item.description}
                                </p>
                              )}
                            </td>

                            <td className="px-4 py-3.5">
                              <span
                                className={`inline-flex rounded-md px-2 py-0.5 text-xs font-medium ${
                                  item.item_type === "service"
                                    ? "bg-sky-400/10 text-sky-300 ring-1 ring-sky-400/20"
                                    : "bg-white/5 text-nexa-silver ring-1 ring-white/10"
                                }`}
                              >
                                {item.item_type === "service"
                                  ? t.service
                                  : t.product}
                              </span>
                            </td>

                            <td
                              dir="ltr"
                              className={`px-4 py-3.5 text-xs text-nexa-muted ${
                                isArabic ? "text-right" : "text-left"
                              }`}
                            >
                              {item.sku || "—"}
                            </td>

                            <td
                              dir="ltr"
                              className={`px-4 py-3.5 text-xs font-semibold tabular-nums text-nexa-text ${
                                isArabic ? "text-right" : "text-left"
                              }`}
                            >
                              {formatPrice(Number(item.unit_price))} {currency}
                            </td>

                            <td className="px-4 py-3.5">
                              <span
                                className={`inline-flex rounded-full px-2.5 py-0.5 text-xs font-medium ${
                                  item.is_active
                                    ? "bg-emerald-400/10 text-emerald-300 ring-1 ring-emerald-400/20"
                                    : "bg-white/5 text-nexa-muted ring-1 ring-white/10"
                                }`}
                              >
                                {item.is_active ? t.active : t.inactive}
                              </span>
                            </td>

                            <td className="px-4 py-3.5">
                              <div className="flex items-center justify-end gap-1.5">
                                <Link
                                  href={`/products?edit=${item.id}${
                                    currentQuery ? `&${currentQuery}` : ""
                                  }`}
                                  className="rounded-md border border-nexa-border/70 px-2.5 py-1.5 text-xs text-nexa-silver transition hover:border-nexa-secondary/40 hover:text-nexa-white"
                                >
                                  {t.edit}
                                </Link>

                                <form action={toggleStatus}>
                                  <input
                                    type="hidden"
                                    name="itemId"
                                    value={item.id}
                                  />
                                  <input
                                    type="hidden"
                                    name="nextStatus"
                                    value={item.is_active ? "false" : "true"}
                                  />
                                  <button
                                    type="submit"
                                    className="rounded-md border border-nexa-border/70 px-2.5 py-1.5 text-xs text-nexa-silver transition hover:bg-white/5"
                                  >
                                    {item.is_active ? t.deactivate : t.activate}
                                  </button>
                                </form>

                                <form action={deleteItem}>
                                  <input
                                    type="hidden"
                                    name="itemId"
                                    value={item.id}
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
      <nav className="nexa-mobile-nav lg:hidden" aria-label={t.products}>
        {navigation.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`nexa-mobile-nav-link ${
              item.href === "/products" ? "active" : ""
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
