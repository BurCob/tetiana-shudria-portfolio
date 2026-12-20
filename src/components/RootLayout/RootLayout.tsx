import { Oswald, Bebas_Neue, Manrope } from "next/font/google";
import { Toaster } from "react-hot-toast";
import Header from "@/components/Header/Header";
import { LocaleProvider } from "@/i18n/LocaleProvider";
import { htmlLang, type Locale } from "@/i18n/config";
import "@/app/globals.css";

const bebasNeue = Bebas_Neue({
  variable: "--font-bebas",
  subsets: ["latin"],
  weight: "400",
});

const oswald = Oswald({
  variable: "--font-oswald",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "700"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin", "cyrillic"],
  weight: ["400", "500", "700"],
});

export default function RootLayout({
  locale,
  children,
}: {
  locale: Locale;
  children: React.ReactNode;
}) {
  return (
    <html lang={htmlLang(locale)}>
      <body
        className={`${bebasNeue.variable} ${oswald.variable} ${manrope.variable}`}
      >
        <LocaleProvider locale={locale}>
          <Header />
          {children}
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 4000,
              style: {
                background: "var(--color-black)",
                color: "var(--color-white)",
                borderRadius: "var(--radius-toast)",
                padding: "16px 24px",
                fontFamily: "var(--font-manrope)",
              },
              success: {
                iconTheme: {
                  primary: "var(--color-accent)",
                  secondary: "var(--color-black)",
                },
              },
            }}
          />
        </LocaleProvider>
      </body>
    </html>
  );
}
