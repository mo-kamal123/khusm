import { Geist, Geist_Mono } from "next/font/google";
import SmoothScrollProvider from "@/components/providers/SmoothScrollProvider";
import MotionPreferenceProvider from "@/components/providers/MotionPreferenceProvider";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import I18nProvider from "@/components/providers/I18nProvider";
import { notFound } from "next/navigation";
import { direction, isLocale, locales } from "@/i18n/config";
import { getTranslations, resources } from "@/i18n/server";
import { arabic } from "@/lib/fonts";
import "@/styles/globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

export async function generateMetadata({ params }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = await getTranslations(lang);
  return {
    title: t("meta.title"),
    description: t("meta.description"),
    icons: { icon: "/images/Khusm-logo.png" },
    alternates: { languages: { en: "/en", ar: "/ar", "x-default": "/en" } },
  };
}

export default async function RootLayout({ children, params }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = await getTranslations(lang);
  return (
    <html
      lang={lang}
      dir={direction(lang)}
      className={`${geistSans.variable} ${geistMono.variable} ${arabic.variable}`}
    >
      <body>
        <I18nProvider key={lang} locale={lang} resources={resources}><MotionPreferenceProvider><SmoothScrollProvider>
          <a href="#main-content" className="skip-link">{t("common.skip")}</a>
          <Navbar />
          <div id="main-content" tabIndex={-1}>{children}</div>
          <Footer t={t} />
        </SmoothScrollProvider></MotionPreferenceProvider></I18nProvider>
      </body>
    </html>
  );
}

