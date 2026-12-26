
import type { Metadata } from "next";
import { Cairo, Inter } from "next/font/google";
import { cookies } from "next/headers";
import "./globals.css";

export const instant = false;

const cairo = Cairo({
  subsets: ["arabic", "latin"],
  variable: "--font-cairo",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  title: {
    default: "NEXA Analytics | تحليلات الأعمال",
    template: "%s | NEXA Analytics",
  },
  description:
    "NEXA Analytics - منصة ذكية لتحليل أداء الأعمال والمبيعات والإيرادات.",
  applicationName: "NEXA Analytics",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const cookieStore = await cookies();

  const language =
    cookieStore.get("nexa-language")?.value === "ar" ? "ar" : "en";

  const direction = language === "ar" ? "rtl" : "ltr";

  return (
    <html lang={language} dir={direction}>
      <body className={`${cairo.variable} ${inter.variable} antialiased`}>
        {children}
      </body>
    </html>
  );
}
