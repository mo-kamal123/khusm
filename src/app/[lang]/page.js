import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import LogoSlider from "@/components/sections/LogoSlider";
import Services from "@/components/sections/Services";
import Products from "@/components/sections/Products";
import Process from "@/components/sections/Process";
import WhyUs from "@/components/sections/WhyUs";
import Contact from "@/components/sections/Contact";
import { getTranslations } from "@/i18n/server";
import { isLocale } from "@/i18n/config";
import { notFound } from "next/navigation";

export default async function Home({ params }) {
  const { lang } = await params;
  if (!isLocale(lang)) notFound();
  const t = await getTranslations(lang);
  return <main><Hero t={t} /><About t={t} /><Services t={t} /><LogoSlider /><Products t={t} /><Process t={t} /><WhyUs t={t} /><Contact t={t} /></main>;
}
