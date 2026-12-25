import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { cookies } from "next/headers";
import Link from "next/link";
import LanguageSwitcher from "@/app/components/language-switcher";

type Language = "ar" | "en";

type SalesPageProps = {
  searchParams: Promise<{
    q?: string;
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

export default async function SalesPage({ searchParams }: SalesPageProps) {
  await connection();

  const params = await searchParams;
  const searchQuery = (params.q || "").trim();
  const editingSaleId = params.edit || "";

  const supabase = await createClient();
  const cookieStore = await cookies();

  const language: Language =
    cookieStore.get("nexa-language")?.value === "ar" ? "ar" : "en";

  const isArabic = language === "ar";

  const t = {
    title: isArabic ? "إدارة المبيعات" : "Sales Management",
    subtitle: isArabic
      ? "أنشئي فواتير المبيعات وتابعي عمليات البيع."
      : "Create sales invoices and track your transactions.",
    back: isArabic ? "العودة للوحة التحكم" : "Back to Dashboard",
    add: isArabic ? "إنشاء عملية بيع جديدة" : "Create New Sale",
    customer: isArabic ? "العميل" : "Customer",
    item: isArabic ? "المنتج أو الخدمة" : "Product or Service",
    selectItem: isArabic
      ? "اختاري منتجًا أو خدمة"
      : "Select a product or service",
    service: isArabic ? "خدمة" : "Service",
    product: isArabic ? "منتج" : "Product",
    quantity: isArabic ? "الكمية" : "Quantity",
    discount: isArabic ? "الخصم" : "Discount",
    tax: isArabic ? "الضريبة" : "Tax",
    notes: isArabic ? "ملاحظات" : "Notes",
    create: isArabic ? "إنشاء الفاتورة" : "Create Invoice",
    edit: isArabic ? "تعديل" : "Edit",
    editTitle: isArabic ? "تعديل الفاتورة" : "Edit Invoice",
    updateInvoice: isArabic ? "حفظ التعديلات" : "Save Changes",
    cancelEdit: isArabic ? "إلغاء التعديل" : "Cancel Editing",
    updated: isArabic
      ? "تم تحديث الفاتورة بنجاح."
      : "Invoice updated successfully.",
    invoice: isArabic ? "رقم الفاتورة" : "Invoice Number",
    date: isArabic ? "التاريخ" : "Date",
    subtotal: isArabic ? "المجموع الفرعي" : "Subtotal",
    total: isArabic ? "الإجمالي" : "Total",
    status: isArabic ? "الحالة" : "Status",
    pending: isArabic ? "قيد الانتظار" : "Pending",
    paid: isArabic ? "مدفوعة" : "Paid",
    cancelled: isArabic ? "ملغاة" : "Cancelled",
    list: isArabic ? "سجل المبيعات" : "Sales History",
    count: isArabic ? "عدد عمليات البيع" : "Total Sales",
    search: isArabic
      ? "ابحث برقم الفاتورة..."
      : "Search by invoice number...",
    searchButton: isArabic ? "بحث" : "Search",
    clear: isArabic ? "مسح" : "Clear",
    empty: isArabic ? "لا توجد مبيعات حتى الآن" : "No sales yet",
    noResults: isArabic ? "لا توجد نتائج مطابقة" : "No matching sales",
    emptyDescription: isArabic
      ? "ابدئي بإنشاء أول فاتورة من النموذج."
      : "Start by creating your first invoice.",
    noCustomer: isArabic ? "بدون عميل" : "No customer",
    noItems: isArabic
      ? "لا توجد منتجات أو خدمات نشطة. أضيفي عنصرًا أولًا."
      : "No active products or services. Add an item first.",
    added: isArabic
      ? "تم إنشاء الفاتورة بنجاح."
      : "Invoice created successfully.",
    statusUpdated: isArabic
      ? "تم تحديث حالة الفاتورة."
      : "Invoice status updated.",
    deleted: isArabic
      ? "تم حذف الفاتورة بنجاح."
      : "Invoice deleted successfully.",
    delete: isArabic ? "حذف" : "Delete",
    deleteError: isArabic
      ? "تعذر حذف الفاتورة. تحققي من صلاحيات الحذف والعلاقات المرتبطة بها."
      : "Could not delete the invoice. Check delete permissions and related records.",
    required: isArabic
      ? "اختاري منتجًا أو خدمة وأدخلي كمية صحيحة."
      : "Select an item and enter a valid quantity.",
    invalidAmounts: isArabic
      ? "تحققي من قيمة الخصم والضريبة."
      : "Check the discount and tax amounts.",
    error: isArabic
      ? "حدث خطأ، حاولي مرة أخرى."
      : "Something went wrong. Please try again.",
    signedIn: isArabic ? "مسجل الدخول بواسطة" : "SIGNED IN AS",
    updateStatus: isArabic ? "تحديث الحالة" : "Update Status",
    save: isArabic ? "حفظ" : "Save",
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

  async function createSale(formData: FormData) {
    "use server";

    const actionClient = await createClient();
    const {
      data: { user: actionUser },
    } = await actionClient.auth.getUser();

    if (!actionUser) redirect("/login");

    const customerId = String(formData.get("customer_id") || "");
    const productId = String(formData.get("product_id") || "");
    const quantity = Number(formData.get("quantity"));
    const discount = Number(formData.get("discount") || 0);
    const tax = Number(formData.get("tax") || 0);
    const notes = String(formData.get("notes") || "").trim();

    if (!productId || !Number.isInteger(quantity) || quantity < 1) {
      redirect("/sales?error=required");
    }

    if (
      !Number.isFinite(discount) ||
      !Number.isFinite(tax) ||
      discount < 0 ||
      tax < 0
    ) {
      redirect("/sales?error=amounts");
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

    const actionWorkspaceId = actionMembership.workspace_id;

    const { data: product, error: productError } = await actionClient
      .from("products")
      .select("id, name, item_type, unit_price, is_active")
      .eq("id", productId)
      .eq("workspace_id", actionWorkspaceId)
      .eq("is_active", true)
      .maybeSingle();

    if (productError || !product) {
      console.error("Product lookup error:", productError);
      redirect("/sales?error=product");
    }

    if (customerId) {
      const { data: customer, error: customerError } = await actionClient
        .from("customers")
        .select("id")
        .eq("id", customerId)
        .eq("workspace_id", actionWorkspaceId)
        .maybeSingle();

      if (customerError || !customer) {
        redirect("/sales?error=customer");
      }
    }

    const unitPrice = Number(product.unit_price);
    const subtotal = unitPrice * quantity;

    if (
      !Number.isFinite(unitPrice) ||
      !Number.isFinite(subtotal) ||
      unitPrice < 0 ||
      discount > subtotal
    ) {
      redirect("/sales?error=amounts");
    }

    const total = subtotal - discount + tax;
    const saleNumber = `NEXA-${Date.now()}`;

    const { data: sale, error: saleError } = await actionClient
      .from("sales")
      .insert({
        workspace_id: actionWorkspaceId,
        sale_number: saleNumber,
        customer_id: customerId || null,
        status: "pending",
        sale_date: new Date().toISOString().slice(0, 10),
        currency_code: workspace.currency_code,
        subtotal,
        discount,
        tax,
        total,
        notes: notes || null,
      })
      .select("id")
      .single();

    if (saleError || !sale) {
      console.error("Create sale error:", saleError);
      redirect("/sales?error=save");
    }

    const { error: itemError } = await actionClient.from("sale_items").insert({
      workspace_id: actionWorkspaceId,
      sale_id: sale.id,
      product_id: product.id,
      item_name: product.name,
      item_type: product.item_type,
      quantity,
      unit_price: unitPrice,
      line_total: subtotal,
    });

    if (itemError) {
      console.error("Create sale item error:", itemError);

      const { error: rollbackError } = await actionClient
        .from("sales")
        .delete()
        .eq("id", sale.id)
        .eq("workspace_id", actionWorkspaceId);

      if (rollbackError) {
        console.error("Sale rollback error:", rollbackError);
      }

      redirect("/sales?error=save");
    }

    redirect("/sales?success=added");
  }

  async function updateSale(formData: FormData) {
    "use server";

    const actionClient = await createClient();
    const {
      data: { user: actionUser },
    } = await actionClient.auth.getUser();
    if (!actionUser) redirect("/login");

    const saleId = String(formData.get("saleId") || "");
    const customerId = String(formData.get("customer_id") || "");
    const productId = String(formData.get("product_id") || "");
    const quantity = Number(formData.get("quantity"));
    const discount = Number(formData.get("discount") || 0);
    const tax = Number(formData.get("tax") || 0);
    const notes = String(formData.get("notes") || "").trim();

    if (!saleId || !productId || !Number.isInteger(quantity) || quantity < 1) {
      redirect(`/sales?edit=${saleId}&error=required`);
    }
    if (
      !Number.isFinite(discount) ||
      !Number.isFinite(tax) ||
      discount < 0 ||
      tax < 0
    ) {
      redirect(`/sales?edit=${saleId}&error=amounts`);
    }

    const { data: membership } = await actionClient
      .from("workspace_members")
      .select("workspace_id")
      .eq("user_id", actionUser.id)
      .eq("workspace_id", workspace.id)
      .maybeSingle();
    if (!membership) redirect("/onboarding");

    const { data: existingSale } = await actionClient
      .from("sales")
      .select("id")
      .eq("id", saleId)
      .eq("workspace_id", membership.workspace_id)
      .maybeSingle();
    if (!existingSale) redirect("/sales?error=update");

    const { data: product, error: productError } = await actionClient
      .from("products")
      .select("id, name, item_type, unit_price")
      .eq("id", productId)
      .eq("workspace_id", membership.workspace_id)
      .maybeSingle();
    if (productError || !product)
      redirect(`/sales?edit=${saleId}&error=product`);

    if (customerId) {
      const { data: customer } = await actionClient
        .from("customers")
        .select("id")
        .eq("id", customerId)
        .eq("workspace_id", membership.workspace_id)
        .maybeSingle();
      if (!customer) redirect(`/sales?edit=${saleId}&error=customer`);
    }

    const unitPrice = Number(product.unit_price);
    const subtotal = unitPrice * quantity;
    if (!Number.isFinite(subtotal) || unitPrice < 0 || discount > subtotal) {
      redirect(`/sales?edit=${saleId}&error=amounts`);
    }
    const total = subtotal - discount + tax;

    const { error: saleUpdateError } = await actionClient
      .from("sales")
      .update({
        customer_id: customerId || null,
        subtotal,
        discount,
        tax,
        total,
        notes: notes || null,
      })
      .eq("id", saleId)
      .eq("workspace_id", membership.workspace_id);
    if (saleUpdateError) {
      console.error("Update invoice error:", saleUpdateError);
      redirect(`/sales?edit=${saleId}&error=update`);
    }

    const { data: oldItems, error: oldItemsError } = await actionClient
      .from("sale_items")
      .select("id")
      .eq("sale_id", saleId)
      .eq("workspace_id", membership.workspace_id);
    if (oldItemsError || !oldItems?.length)
      redirect(`/sales?edit=${saleId}&error=update`);

    const { error: itemUpdateError } = await actionClient
      .from("sale_items")
      .update({
        product_id: product.id,
        item_name: product.name,
        item_type: product.item_type,
        quantity,
        unit_price: unitPrice,
        line_total: subtotal,
      })
      .eq("id", oldItems[0].id)
      .eq("workspace_id", membership.workspace_id);
    if (itemUpdateError) {
      console.error("Update invoice item error:", itemUpdateError);
      redirect(`/sales?edit=${saleId}&error=update`);
    }

    redirect("/sales?success=updated");
  }

  async function updateSaleStatus(formData: FormData) {
    "use server";

    const actionClient = await createClient();
    const {
      data: { user: actionUser },
    } = await actionClient.auth.getUser();

    if (!actionUser) redirect("/login");

    const saleId = String(formData.get("saleId") || "");
    const status = String(formData.get("status") || "");

    if (!saleId || !["pending", "paid", "cancelled"].includes(status)) {
      redirect("/sales");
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

    const { data: updatedSale, error } = await actionClient
      .from("sales")
      .update({ status })
      .eq("id", saleId)
      .eq("workspace_id", actionMembership.workspace_id)
      .select("id")
      .maybeSingle();

    if (error || !updatedSale) {
      console.error("Update sale status error:", error);
      redirect("/sales?error=status");
    }

    redirect("/sales?success=status");
  }

  async function deleteSale(formData: FormData) {
    "use server";

    const actionClient = await createClient();
    const {
      data: { user: actionUser },
    } = await actionClient.auth.getUser();

    if (!actionUser) redirect("/login");

    const saleId = String(formData.get("saleId") || "");
    if (!saleId) redirect("/sales");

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

    const actionWorkspaceId = actionMembership.workspace_id;

    const { data: existingSale, error: existingSaleError } = await actionClient
      .from("sales")
      .select("id")
      .eq("id", saleId)
      .eq("workspace_id", actionWorkspaceId)
      .maybeSingle();

    if (existingSaleError || !existingSale) {
      console.error("Find sale before delete error:", existingSaleError);
      redirect("/sales?error=delete");
    }

    const { error: itemsDeleteError } = await actionClient
      .from("sale_items")
      .delete()
      .eq("sale_id", saleId)
      .eq("workspace_id", actionWorkspaceId);

    if (itemsDeleteError) {
      console.error("Delete sale items error:", itemsDeleteError);
      redirect("/sales?error=delete");
    }

    const { data: deletedSale, error: saleDeleteError } = await actionClient
      .from("sales")
      .delete()
      .eq("id", saleId)
      .eq("workspace_id", actionWorkspaceId)
      .select("id")
      .maybeSingle();

    if (saleDeleteError || !deletedSale) {
      console.error("Delete sale error:", saleDeleteError);
      redirect("/sales?error=delete");
    }

    redirect("/sales?success=deleted");
  }

  const { data: customers, error: customersError } = await supabase
    .from("customers")
    .select("id, name")
    .eq("workspace_id", workspace.id)
    .order("name");

  if (customersError) {
    console.error(customersError);
    throw new Error(t.error);
  }

  const { data: products, error: productsError } = await supabase
    .from("products")
    .select("id, name, item_type, unit_price")
    .eq("workspace_id", workspace.id)
    .eq("is_active", true)
    .order("name");

  if (productsError) {
    console.error(productsError);
    throw new Error(t.error);
  }

  const { data: editingSale } = editingSaleId
    ? await supabase
        .from("sales")
        .select("id, customer_id, discount, tax, notes")
        .eq("id", editingSaleId)
        .eq("workspace_id", workspace.id)
        .maybeSingle()
    : { data: null };

  const { data: editingSaleItems } = editingSale
    ? await supabase
        .from("sale_items")
        .select("product_id, quantity")
        .eq("sale_id", editingSale.id)
        .eq("workspace_id", workspace.id)
        .limit(1)
    : { data: null };
  const editingSaleItem = editingSaleItems?.[0] || null;

  let salesQuery = supabase
    .from("sales")
    .select(
      "id, sale_number, customer_id, status, sale_date, currency_code, subtotal, discount, tax, total, notes"
    )
    .eq("workspace_id", workspace.id)
    .order("created_at", { ascending: false });

  if (searchQuery) {
    const safeSearch = searchQuery.replace(/[%_,().]/g, " ").trim();

    if (safeSearch) {
      salesQuery = salesQuery.ilike("sale_number", `%${safeSearch}%`);
    }
  }

  const { data: sales, error: salesError } = await salesQuery;

  if (salesError) {
    console.error(salesError);
    throw new Error(t.error);
  }

  const { count: totalSalesCount, error: countError } = await supabase
    .from("sales")
    .select("id", { count: "exact", head: true })
    .eq("workspace_id", workspace.id);

  if (countError) {
    console.error(countError);
    throw new Error(t.error);
  }

  const customerMap = new Map(
    (customers || []).map((customer) => [customer.id, customer.name])
  );

  const saleCount = sales?.length || 0;

  const successMessage =
    params.success === "added"
      ? t.added
      : params.success === "updated"
        ? t.updated
        : params.success === "status"
          ? t.statusUpdated
          : params.success === "deleted"
            ? t.deleted
            : "";

  const errorMessage =
    params.error === "required"
      ? t.required
      : params.error === "amounts"
        ? t.invalidAmounts
        : params.error === "delete"
          ? t.deleteError
          : params.error === "update"
            ? t.error
            : params.error
              ? t.error
              : "";

  const currency = workspace.currency_code || "";

  const formatPrice = (value: number | string) =>
    new Intl.NumberFormat(isArabic ? "ar" : "en", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(Number(value) || 0);

  const statusLabel = (status: string) => {
    if (status === "paid") return t.paid;
    if (status === "cancelled") return t.cancelled;
    return t.pending;
  };

  const statusClass = (status: string) => {
    if (status === "paid") {
      return "border-emerald-400/25 bg-emerald-400/10 text-emerald-300";
    }

    if (status === "cancelled") {
      return "border-rose-400/25 bg-rose-400/10 text-rose-300";
    }

    return "border-amber-400/25 bg-amber-400/10 text-amber-300";
  };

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
              NEXA / SALES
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
                {totalSalesCount ?? 0}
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
          {/* Create / Edit Form */}
          <section className="h-fit rounded-xl border border-nexa-border/70 bg-nexa-card/70 p-4 sm:p-5 xl:col-span-4">
            <div className="mb-4 flex items-center justify-between gap-2">
              <h2 className="text-sm font-semibold text-nexa-text">
                {editingSale ? t.editTitle : t.add}
              </h2>
              {editingSale && (
                <Link
                  href="/sales"
                  className="shrink-0 text-xs text-nexa-muted hover:text-nexa-text"
                >
                  {t.cancelEdit}
                </Link>
              )}
            </div>

            {products?.length ? (
              <form
                action={editingSale ? updateSale : createSale}
                className="space-y-3.5"
              >
                {editingSale && (
                  <input type="hidden" name="saleId" value={editingSale.id} />
                )}

                <div>
                  <label
                    htmlFor="customer_id"
                    className="mb-1.5 block text-xs text-nexa-silver"
                  >
                    {t.customer}
                  </label>

                  <select
                    id="customer_id"
                    name="customer_id"
                    defaultValue={editingSale?.customer_id || ""}
                    className={selectClass}
                  >
                    <option value="">{t.noCustomer}</option>

                    {customers?.map((customer) => (
                      <option key={customer.id} value={customer.id}>
                        {customer.name}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="product_id"
                    className="mb-1.5 block text-xs text-nexa-silver"
                  >
                    {t.item} *
                  </label>

                  <select
                    id="product_id"
                    name="product_id"
                    required
                    defaultValue={editingSaleItem?.product_id || ""}
                    className={selectClass}
                  >
                    <option value="">{t.selectItem}</option>

                    {products?.map((product) => (
                      <option key={product.id} value={product.id}>
                        {product.name} — {formatPrice(product.unit_price)}{" "}
                        {currency} (
                        {product.item_type === "service"
                          ? t.service
                          : t.product}
                        )
                      </option>
                    ))}
                  </select>
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="quantity"
                      className="mb-1.5 block text-xs text-nexa-silver"
                    >
                      {t.quantity} *
                    </label>

                    <input
                      id="quantity"
                      name="quantity"
                      type="number"
                      min="1"
                      step="1"
                      defaultValue={editingSaleItem?.quantity || 1}
                      required
                      dir="ltr"
                      className={`${inputClass} text-left`}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="discount"
                      className="mb-1.5 block text-xs text-nexa-silver"
                    >
                      {t.discount}
                    </label>

                    <input
                      id="discount"
                      name="discount"
                      type="number"
                      min="0"
                      step="0.01"
                      defaultValue={
                        editingSale ? Number(editingSale.discount || 0) : 0
                      }
                      dir="ltr"
                      className={`${inputClass} text-left`}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="tax"
                      className="mb-1.5 block text-xs text-nexa-silver"
                    >
                      {t.tax}
                    </label>

                    <input
                      id="tax"
                      name="tax"
                      type="number"
                      min="0"
                      step="0.01"
                      defaultValue={
                        editingSale ? Number(editingSale.tax || 0) : 0
                      }
                      dir="ltr"
                      className={`${inputClass} text-left`}
                    />
                  </div>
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
                    defaultValue={editingSale?.notes || ""}
                    className={`${inputClass} resize-y`}
                  />
                </div>

                <button
                  type="submit"
                  className="w-full rounded-lg bg-nexa-secondary px-4 py-2.5 text-sm font-semibold text-nexa-bg transition hover:opacity-90"
                >
                  {editingSale ? t.updateInvoice : t.create}
                </button>
              </form>
            ) : (
              <p className="rounded-lg border border-nexa-border/70 bg-nexa-bg/60 p-4 text-xs leading-6 text-nexa-muted">
                {t.noItems}{" "}
                <Link
                  href="/products"
                  className="font-semibold text-nexa-secondary underline underline-offset-4"
                >
                  {isArabic
                    ? "إدارة المنتجات والخدمات"
                    : "Manage Products & Services"}
                </Link>
              </p>
            )}
          </section>

          {/* Search + List */}
          <div className="min-w-0 space-y-4 xl:col-span-8">
            <section className="rounded-xl border border-nexa-border/70 bg-nexa-card/70 p-3.5 sm:p-4">
              <form
                action="/sales"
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
                      href="/sales"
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
                  {saleCount}
                </span>
              </div>

              {saleCount === 0 ? (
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
                    {sales?.map((sale) => (
                      <div key={sale.id} className="space-y-3 p-4">
                        <div className="flex items-start justify-between gap-3">
                          <div className="min-w-0">
                            <p
                              dir="ltr"
                              className="truncate text-start text-sm font-bold text-nexa-white"
                            >
                              {sale.sale_number}
                            </p>
                            <p className="mt-0.5 truncate text-xs text-nexa-muted">
                              {sale.customer_id
                                ? customerMap.get(sale.customer_id) ||
                                  t.noCustomer
                                : t.noCustomer}
                            </p>
                          </div>

                          <span
                            className={`shrink-0 rounded-full border px-2.5 py-0.5 text-[11px] font-medium ${statusClass(
                              sale.status
                            )}`}
                          >
                            {statusLabel(sale.status)}
                          </span>
                        </div>

                        <div className="flex items-center justify-between gap-2 rounded-lg border border-nexa-border/50 bg-nexa-bg/50 px-3 py-2 text-xs">
                          <div>
                            <span className="text-nexa-muted">{t.date}: </span>
                            <span dir="ltr" className="text-nexa-silver">
                              {sale.sale_date}
                            </span>
                          </div>
                          <div dir="ltr" className="font-black tabular-nums text-nexa-secondary">
                            {formatPrice(sale.total)}{" "}
                            <span className="text-[10px] text-nexa-muted">
                              {sale.currency_code || currency}
                            </span>
                          </div>
                        </div>

                        <form
                          action={updateSaleStatus}
                          className="flex items-center gap-2"
                        >
                          <input type="hidden" name="saleId" value={sale.id} />
                          <select
                            name="status"
                            defaultValue={sale.status}
                            aria-label={t.updateStatus}
                            className="min-w-0 flex-1 rounded-lg border border-nexa-border/70 bg-nexa-bg px-2.5 py-2 text-xs text-nexa-text outline-none focus:border-nexa-secondary [&>option]:bg-nexa-sidebar"
                          >
                            <option value="pending">{t.pending}</option>
                            <option value="paid">{t.paid}</option>
                            <option value="cancelled">{t.cancelled}</option>
                          </select>
                          <button
                            type="submit"
                            className="shrink-0 rounded-lg border border-nexa-border/70 bg-nexa-bg/80 px-3 py-2 text-xs font-medium text-nexa-silver transition hover:border-nexa-secondary/40 hover:text-nexa-white"
                          >
                            {t.save}
                          </button>
                        </form>

                        <div className="flex items-center gap-2">
                          <Link
                            href={`/sales?edit=${sale.id}${
                              searchQuery
                                ? `&q=${encodeURIComponent(searchQuery)}`
                                : ""
                            }`}
                            className="flex-1 rounded-lg border border-nexa-border/70 bg-nexa-bg/70 py-2 text-center text-xs font-medium text-nexa-silver transition hover:border-nexa-secondary/40 hover:text-nexa-white"
                          >
                            {t.edit}
                          </Link>

                          <form action={deleteSale} className="flex-1">
                            <input type="hidden" name="saleId" value={sale.id} />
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
                    <table className="w-full min-w-[820px] text-sm">
                      <thead className="bg-white/[0.03] text-xs text-nexa-muted">
                        <tr>
                          <th className="px-4 py-3 text-start font-medium">
                            {t.invoice}
                          </th>
                          <th className="px-4 py-3 text-start font-medium">
                            {t.customer}
                          </th>
                          <th className="px-4 py-3 text-start font-medium">
                            {t.date}
                          </th>
                          <th className="px-4 py-3 text-start font-medium">
                            {t.subtotal}
                          </th>
                          <th className="px-4 py-3 text-start font-medium">
                            {t.total}
                          </th>
                          <th className="px-4 py-3 text-start font-medium">
                            {t.status}
                          </th>
                          <th className="px-4 py-3 text-end font-medium">
                            {t.updateStatus}
                          </th>
                          <th className="px-4 py-3 text-end font-medium">
                            {t.edit}
                          </th>
                          <th className="px-4 py-3 text-end font-medium">
                            {t.delete}
                          </th>
                        </tr>
                      </thead>

                      <tbody className="divide-y divide-nexa-border/60">
                        {sales?.map((sale) => (
                          <tr
                            key={sale.id}
                            className="transition hover:bg-white/[0.03]"
                          >
                            <td
                              dir="ltr"
                              className={`px-4 py-3.5 text-xs font-semibold text-nexa-white ${
                                isArabic ? "text-right" : "text-left"
                              }`}
                            >
                              {sale.sale_number}
                            </td>

                            <td className="px-4 py-3.5 text-xs text-nexa-muted">
                              {sale.customer_id
                                ? customerMap.get(sale.customer_id) ||
                                  t.noCustomer
                                : t.noCustomer}
                            </td>

                            <td
                              dir="ltr"
                              className={`px-4 py-3.5 text-xs text-nexa-muted ${
                                isArabic ? "text-right" : "text-left"
                              }`}
                            >
                              {sale.sale_date}
                            </td>

                            <td
                              dir="ltr"
                              className={`px-4 py-3.5 text-xs tabular-nums text-nexa-muted ${
                                isArabic ? "text-right" : "text-left"
                              }`}
                            >
                              {formatPrice(sale.subtotal)}{" "}
                              {sale.currency_code || currency}
                            </td>

                            <td
                              dir="ltr"
                              className={`px-4 py-3.5 text-xs font-bold tabular-nums text-nexa-secondary ${
                                isArabic ? "text-right" : "text-left"
                              }`}
                            >
                              {formatPrice(sale.total)}{" "}
                              {sale.currency_code || currency}
                            </td>

                            <td className="px-4 py-3.5">
                              <span
                                className={`inline-flex rounded-full border px-2.5 py-0.5 text-xs font-medium ${statusClass(
                                  sale.status
                                )}`}
                              >
                                {statusLabel(sale.status)}
                              </span>
                            </td>

                            <td className="px-4 py-3.5">
                              <form
                                action={updateSaleStatus}
                                className="flex items-center justify-end gap-1.5"
                              >
                                <input
                                  type="hidden"
                                  name="saleId"
                                  value={sale.id}
                                />
                                <select
                                  name="status"
                                  defaultValue={sale.status}
                                  className="rounded-md border border-nexa-border/70 bg-nexa-bg px-2 py-1 text-xs text-nexa-text outline-none focus:border-nexa-secondary [&>option]:bg-nexa-sidebar"
                                >
                                  <option value="pending">{t.pending}</option>
                                  <option value="paid">{t.paid}</option>
                                  <option value="cancelled">
                                    {t.cancelled}
                                  </option>
                                </select>
                                <button
                                  type="submit"
                                  className="rounded-md border border-nexa-border/70 bg-white/5 px-2.5 py-1 text-xs text-nexa-silver transition hover:border-nexa-secondary/40 hover:text-nexa-white"
                                >
                                  {t.save}
                                </button>
                              </form>
                            </td>

                            <td className="px-4 py-3.5 text-end">
                              <Link
                                href={`/sales?edit=${sale.id}${
                                  searchQuery
                                    ? `&q=${encodeURIComponent(searchQuery)}`
                                    : ""
                                }`}
                                className="inline-flex rounded-md border border-nexa-border/70 px-2.5 py-1.5 text-xs text-nexa-silver transition hover:border-nexa-secondary/40 hover:text-nexa-white"
                              >
                                {t.edit}
                              </Link>
                            </td>

                            <td className="px-4 py-3.5 text-end">
                              <form action={deleteSale}>
                                <input
                                  type="hidden"
                                  name="saleId"
                                  value={sale.id}
                                />
                                <button
                                  type="submit"
                                  className="rounded-md border border-rose-400/20 bg-rose-400/5 px-2.5 py-1.5 text-xs text-rose-300 transition hover:bg-rose-400/15"
                                >
                                  {t.delete}
                                </button>
                              </form>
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
      <nav className="nexa-mobile-nav lg:hidden" aria-label={t.sales}>
        {navigation.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className={`nexa-mobile-nav-link ${
              item.href === "/sales" ? "active" : ""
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
