import { createClient } from "@/lib/supabase/server";
import { redirect, notFound } from "next/navigation";
import { cookies } from "next/headers";
import Link from "next/link";
import PrintButton from "../../components/print-button";

type Props = {
  params: Promise<{ id: string }>;
};

type SaleItem = {
  id: string;
  item_name: string;
  item_type: string;
  quantity: number;
  unit_price: number;
  line_total: number;
};

type Customer = {
  name: string;
  email: string | null;
  phone: string | null;
  company: string | null;
};

export default async function SaleDetailsPage({ params }: Props) {
  const { id } = await params;
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) redirect("/login");

  const cookieStore = await cookies();
  const language: "ar" | "en" =
    cookieStore.get("nexa-language")?.value === "en" ? "en" : "ar";
  const isArabic = language === "ar";

  const { data: membership } = await supabase
    .from("workspace_members")
    .select("workspace_id")
    .eq("user_id", user.id)
    .limit(1)
    .maybeSingle();

  if (!membership) redirect("/onboarding");

  const { data: sale, error } = await supabase
    .from("sales")
    .select(
      `
      *,
      customers (
        name,
        email,
        phone,
        company
      ),
      sale_items (
        id,
        item_name,
        item_type,
        quantity,
        unit_price,
        line_total
      )
    `
    )
    .eq("id", id)
    .eq("workspace_id", membership.workspace_id)
    .single();

  if (error || !sale) notFound();

  const currency = sale.currency_code || "ILS";

  const formatMoney = (amount: number) =>
    new Intl.NumberFormat(isArabic ? "ar" : "en", {
      style: "currency",
      currency,
      maximumFractionDigits: 2,
    }).format(amount || 0);

  const statusLabels: Record<string, { ar: string; en: string }> = {
    draft: { ar: "مسودة", en: "Draft" },
    pending: { ar: "قيد الانتظار", en: "Pending" },
    paid: { ar: "مدفوعة", en: "Paid" },
    completed: { ar: "مكتملة", en: "Completed" },
    cancelled: { ar: "ملغاة", en: "Cancelled" },
    refunded: { ar: "مستردة", en: "Refunded" },
  };

  const statusStyle = (statusKey: string) => {
    if (statusKey === "paid" || statusKey === "completed") {
      return "border-emerald-400/25 bg-emerald-400/10 text-emerald-300";
    }
    if (statusKey === "cancelled" || statusKey === "refunded") {
      return "border-rose-400/25 bg-rose-400/10 text-rose-300";
    }
    return "border-amber-400/25 bg-amber-400/10 text-amber-300";
  };

  const status = statusLabels[sale.status] || {
    ar: sale.status,
    en: sale.status,
  };

  const customer = sale.customers as Customer | null;
  const items = (sale.sale_items || []) as SaleItem[];

  return (
    <main
      dir={isArabic ? "rtl" : "ltr"}
      lang={language}
      className={`min-h-screen overflow-x-clip bg-nexa-bg px-4 py-5 text-nexa-text sm:px-6 sm:py-8 lg:px-8 ${
        isArabic ? "font-[var(--font-cairo)]" : "font-[var(--font-inter)]"
      }`}
    >
      <div className="mx-auto max-w-5xl space-y-5 sm:space-y-6">
        {/* Top Action Bar */}
        <div className="no-print flex flex-col gap-3 border-b border-nexa-border/70 pb-4 sm:flex-row sm:items-center sm:justify-between sm:pb-5">
          <div className="min-w-0">
            <Link
              href="/sales"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-nexa-muted transition hover:text-nexa-text"
            >
              <span aria-hidden="true">{isArabic ? "→" : "←"}</span>
              {isArabic ? "العودة للمبيعات" : "Back to Sales"}
            </Link>

            <h1 className="mt-1.5 text-xl font-bold text-nexa-white sm:text-2xl">
              {isArabic ? "تفاصيل الفاتورة" : "Invoice Details"}
            </h1>

            <p className="mt-0.5 text-xs text-nexa-muted">
              {isArabic ? "رقم الفاتورة: " : "Invoice Number: "}
              <span
                dir="ltr"
                className="inline-block font-semibold text-nexa-secondary"
              >
                {sale.sale_number}
              </span>
            </p>
          </div>

          <div className="shrink-0">
            <PrintButton language={language} />
          </div>
        </div>

        {/* Invoice Card */}
        <section className="invoice-section rounded-2xl border border-nexa-border/70 bg-nexa-card/70 p-4 sm:p-8">
          {/* Brand & Status */}
          <div className="flex flex-wrap items-start justify-between gap-4 border-b border-nexa-border/70 pb-5 sm:pb-6">
            <div>
              <div
                dir="ltr"
                className="text-2xl font-black tracking-widest text-nexa-white"
              >
                NEXA<span className="text-nexa-secondary">.</span>
              </div>
              <p className="mt-1 text-xs font-medium text-nexa-muted">
                {isArabic
                  ? "فاتورة مبيعات رسمية"
                  : "Official Sales Invoice"}
              </p>
            </div>

            <div className="text-end">
              <p className="text-[11px] uppercase tracking-wider text-nexa-muted">
                {isArabic ? "الحالة" : "Status"}
              </p>
              <span
                className={`mt-1.5 inline-flex rounded-full border px-3 py-1 text-xs font-semibold ${statusStyle(
                  sale.status
                )}`}
              >
                {isArabic ? status.ar : status.en}
              </span>
            </div>
          </div>

          {/* Customer & Invoice Meta */}
          <div className="grid gap-4 border-b border-nexa-border/70 py-5 sm:grid-cols-2 sm:gap-6 sm:py-6">
            <div className="min-w-0 rounded-xl border border-nexa-border/70 bg-nexa-bg/50 p-4">
              <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-nexa-secondary">
                {isArabic ? "بيانات العميل" : "Customer Information"}
              </h2>

              <p className="truncate text-sm font-semibold text-nexa-text">
                {customer?.name ||
                  (isArabic ? "عميل غير محدد" : "No customer")}
              </p>

              {customer?.company && (
                <p className="mt-1.5 truncate text-xs text-nexa-muted">
                  {customer.company}
                </p>
              )}

              {customer?.email && (
                <p
                  dir="ltr"
                  className={`mt-1.5 break-all text-xs text-nexa-muted ${
                    isArabic ? "text-right" : "text-left"
                  }`}
                >
                  {customer.email}
                </p>
              )}

              {customer?.phone && (
                <p
                  dir="ltr"
                  className={`mt-1.5 text-xs text-nexa-muted ${
                    isArabic ? "text-right" : "text-left"
                  }`}
                >
                  {customer.phone}
                </p>
              )}
            </div>

            <div className="min-w-0 rounded-xl border border-nexa-border/70 bg-nexa-bg/50 p-4">
              <h2 className="mb-3 text-xs font-semibold uppercase tracking-wider text-nexa-secondary">
                {isArabic ? "معلومات الفاتورة" : "Invoice Information"}
              </h2>

              <div className="space-y-2 text-xs">
                <div className="flex items-center justify-between gap-4">
                  <span className="text-nexa-muted">
                    {isArabic ? "رقم الفاتورة" : "Invoice Number"}
                  </span>
                  <span dir="ltr" className="font-semibold text-nexa-text">
                    {sale.sale_number}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <span className="text-nexa-muted">
                    {isArabic ? "التاريخ" : "Date"}
                  </span>
                  <span className="font-medium text-nexa-text">
                    {new Date(sale.sale_date).toLocaleDateString(
                      isArabic ? "ar" : "en"
                    )}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4">
                  <span className="text-nexa-muted">
                    {isArabic ? "العملة" : "Currency"}
                  </span>
                  <span className="font-semibold text-nexa-secondary">
                    {currency}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Line Items */}
          <div className="py-5 sm:py-6">
            <h2 className="mb-3.5 text-sm font-semibold text-nexa-text">
              {isArabic ? "المنتجات والخدمات" : "Products & Services"}
            </h2>

            {items.length === 0 ? (
              <div className="rounded-xl border border-nexa-border/70 bg-nexa-bg/40 px-4 py-10 text-center text-xs text-nexa-muted">
                {isArabic ? "لا توجد عناصر في الفاتورة" : "No invoice items"}
              </div>
            ) : (
              <>
                {/* Mobile Cards */}
                <div className="space-y-2.5 md:hidden">
                  {items.map((item) => (
                    <div
                      key={item.id}
                      className="rounded-xl border border-nexa-border/70 bg-nexa-bg/50 p-3.5"
                    >
                      <div className="flex items-start justify-between gap-3">
                        <div className="min-w-0">
                          <p className="truncate text-sm font-semibold text-nexa-white">
                            {item.item_name}
                          </p>
                          <span
                            className={`mt-1 inline-flex rounded-md px-2 py-0.5 text-[11px] font-medium ${
                              item.item_type === "service"
                                ? "bg-sky-400/10 text-sky-300 ring-1 ring-sky-400/20"
                                : "bg-white/5 text-nexa-silver ring-1 ring-white/10"
                            }`}
                          >
                            {item.item_type === "service"
                              ? isArabic
                                ? "خدمة"
                                : "Service"
                              : isArabic
                                ? "منتج"
                                : "Product"}
                          </span>
                        </div>

                        <p className="shrink-0 text-sm font-bold tabular-nums text-nexa-secondary">
                          {formatMoney(Number(item.line_total))}
                        </p>
                      </div>

                      <div className="mt-2.5 flex items-center justify-between border-t border-nexa-border/50 pt-2 text-xs text-nexa-muted">
                        <span>
                          {isArabic ? "الكمية" : "Qty"}: {item.quantity}
                        </span>
                        <span className="tabular-nums">
                          {isArabic ? "السعر" : "Price"}:{" "}
                          {formatMoney(Number(item.unit_price))}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Tablet & Desktop Table */}
                <div className="hidden overflow-x-auto rounded-xl border border-nexa-border/70 md:block">
                  <table className="w-full min-w-[600px] text-sm">
                    <thead className="bg-white/[0.03] text-xs text-nexa-muted">
                      <tr>
                        <th className="px-4 py-3 text-start font-medium">
                          {isArabic ? "الاسم" : "Name"}
                        </th>
                        <th className="px-4 py-3 text-start font-medium">
                          {isArabic ? "النوع" : "Type"}
                        </th>
                        <th className="px-4 py-3 text-start font-medium">
                          {isArabic ? "الكمية" : "Quantity"}
                        </th>
                        <th className="px-4 py-3 text-start font-medium">
                          {isArabic ? "السعر" : "Unit Price"}
                        </th>
                        <th className="px-4 py-3 text-end font-medium">
                          {isArabic ? "الإجمالي" : "Total"}
                        </th>
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-nexa-border/60">
                      {items.map((item) => (
                        <tr
                          key={item.id}
                          className="transition hover:bg-white/[0.02]"
                        >
                          <td className="px-4 py-3.5 font-medium text-nexa-text">
                            {item.item_name}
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
                                ? isArabic
                                  ? "خدمة"
                                  : "Service"
                                : isArabic
                                  ? "منتج"
                                  : "Product"}
                            </span>
                          </td>
                          <td className="px-4 py-3.5 text-xs text-nexa-silver">
                            {item.quantity}
                          </td>
                          <td className="px-4 py-3.5 text-xs tabular-nums text-nexa-muted">
                            {formatMoney(Number(item.unit_price))}
                          </td>
                          <td className="px-4 py-3.5 text-end text-xs font-semibold tabular-nums text-nexa-text">
                            {formatMoney(Number(item.line_total))}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </>
            )}
          </div>

          {/* Totals Summary */}
          <div className="flex justify-end border-t border-nexa-border/70 pt-5 sm:pt-6">
            <div className="w-full space-y-3 rounded-xl border border-nexa-border/70 bg-nexa-bg/50 p-4 text-sm sm:max-w-sm sm:p-5">
              <div className="flex justify-between gap-4">
                <span className="text-xs text-nexa-muted">
                  {isArabic ? "المجموع الفرعي" : "Subtotal"}
                </span>
                <span className="text-xs font-medium tabular-nums text-nexa-silver">
                  {formatMoney(Number(sale.subtotal))}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-xs text-nexa-muted">
                  {isArabic ? "الخصم" : "Discount"}
                </span>
                <span className="text-xs font-medium tabular-nums text-nexa-silver">
                  {formatMoney(Number(sale.discount))}
                </span>
              </div>

              <div className="flex justify-between gap-4">
                <span className="text-xs text-nexa-muted">
                  {isArabic ? "الضريبة" : "Tax"}
                </span>
                <span className="text-xs font-medium tabular-nums text-nexa-silver">
                  {formatMoney(Number(sale.tax))}
                </span>
              </div>

              <div className="flex items-baseline justify-between gap-4 border-t border-nexa-border/70 pt-3.5">
                <span className="text-sm font-bold text-nexa-text">
                  {isArabic ? "الإجمالي النهائي" : "Grand Total"}
                </span>
                <span className="text-lg font-black tabular-nums text-nexa-secondary">
                  {formatMoney(Number(sale.total))}
                </span>
              </div>
            </div>
          </div>

          {/* Notes */}
          {sale.notes && (
            <div className="mt-5 border-t border-nexa-border/70 pt-4 sm:mt-6 sm:pt-5">
              <h2 className="mb-2 text-xs font-semibold uppercase tracking-wider text-nexa-muted">
                {isArabic ? "ملاحظات" : "Notes"}
              </h2>
              <p className="whitespace-pre-wrap text-sm leading-7 text-nexa-muted">
                {sale.notes}
              </p>
            </div>
          )}
        </section>
      </div>

      <style>{`
        @media print {
          @page {
            size: auto;
            margin: 15mm;
          }

          body {
            background: white !important;
            color: #111827 !important;
            print-color-adjust: exact;
            -webkit-print-color-adjust: exact;
          }

          main {
            min-height: auto !important;
            padding: 0 !important;
            background: white !important;
            color: #111827 !important;
          }

          .no-print,
          .nexa-mobile-nav {
            display: none !important;
          }

          .invoice-section {
            border: 1px solid #d1d5db !important;
            background: white !important;
            box-shadow: none !important;
            color: #111827 !important;
          }

          .invoice-section * {
            color: #111827 !important;
            border-color: #d1d5db !important;
          }

          .invoice-section thead tr {
            background: #f3f4f6 !important;
          }

          .invoice-section span {
            print-color-adjust: exact;
          }
        }
      `}</style>
    </main>
  );
}
