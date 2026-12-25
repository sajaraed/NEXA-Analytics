"use client";

type Props = {
  language: "ar" | "en";
};

export default function PrintButton({ language }: Props) {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="inline-flex items-center gap-2 rounded-lg border border-nexa-secondary/40 bg-nexa-secondary/10 px-4 py-2 text-xs font-semibold text-nexa-secondary transition hover:bg-nexa-secondary hover:text-nexa-bg"
    >
      <svg
        className="h-4 w-4"
        fill="none"
        viewBox="0 0 24 24"
        strokeWidth={1.8}
        stroke="currentColor"
        aria-hidden="true"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M6.72 13.829c-.24.03-.48.062-.72.096m.72-.096a42.415 42.415 0 0110.56 0m-10.56 0L6.34 18m10.94-4.171c.24.03.48.062.72.096m-.72-.096L17.66 18m0 0l.229 2.523a1.125 1.125 0 01-1.12 1.227H7.231c-1.18 0-2.08-1.033-1.944-2.208L6.34 18m11.32 0h.008v.008h-.008V18zm-11.32 0h.008v.008h-.008V18zm1.5-10.5V4.875c0-.621.504-1.125 1.125-1.125h5.25c.621 0 1.125.504 1.125 1.125V7.5m-7.5 0h7.5m-7.5 0A2.25 2.25 0 005.25 9.75v.75m13.5-3a2.25 2.25 0 012.25 2.25v.75m-15.75 0h15.75"
        />
      </svg>
      <span>{language === "ar" ? "طباعة الفاتورة" : "Print Invoice"}</span>
    </button>
  );
}
