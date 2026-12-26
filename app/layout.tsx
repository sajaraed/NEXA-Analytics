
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
    "NEXA Analytics - منصة ذكية لإدارة وتحليل أداء الأعمال، ومتابعة المبيعات والإيرادات والمصروفات والعملاء من مكان واحد.",

  applicationName: "NEXA Analytics",

  icons: {
    icon: "/logo.png",
    shortcut: "/logo.png",
    apple: "/logo.png",
  },

  openGraph: {
    title: "NEXA Analytics | تحليلات الأعمال",
    description:
      "أدر أعمالك بذكاء مع NEXA Analytics. تابع المبيعات والإيرادات والمصروفات والعملاء وحلّل أداء مشروعك من لوحة تحكم واحدة.",
    siteName: "NEXA Analytics",
    images: [
      {
        url: "/logo.png",
        width: 512,
        height: 512,
        alt: "NEXA Analytics Logo",
      },
    ],
    type: "website",
  },

  twitter: {
    card: "summary",
    title: "NEXA Analytics | تحليلات الأعمال",
    description:
      "منصة ذكية لإدارة وتحليل أداء الأعمال والمبيعات والإيرادات.",
    images: ["/logo.png"],
  },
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
