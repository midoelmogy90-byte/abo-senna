import type { Metadata, Viewport } from "next";
import { AuthProvider } from "@/hooks/useAuth";
import "./globals.css";

export const metadata: Metadata = {
  title:       "أبو سِنة — شبكة الرعاية السنية المصرية",
  description: "منصة مصرية تربط المرضى بطلاب وأطباء الأسنان من جميع الجامعات. رعاية مجانية في كل محافظات مصر.",
  keywords:    "أسنان, أطباء أسنان, علاج مجاني, مصر, طلاب أسنان",
  authors:     [{ name: "Abo Senna" }],
  manifest:    "/manifest.json",
  icons: {
    icon: "/favicon.ico",
  },
  openGraph: {
    title:       "أبو سِنة — رعاية أسنان مجانية",
    description: "تواصل مع أطباء أسنان معتمدين مجاناً في كل مصر",
    locale:      "ar_EG",
    type:        "website",
  },
};

export const viewport: Viewport = {
  width:               "device-width",
  initialScale:        1,
  maximumScale:        1,
  themeColor:          "#0B1C3A",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Tajawal:wght@300;400;500;700;800;900&family=JetBrains+Mono:wght@400;600&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
