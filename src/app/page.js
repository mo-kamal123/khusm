import Hero from "@/components/sections/Hero";
import About from "@/components/sections/About";
import LogoSlider from "@/components/sections/LogoSlider";
import Services from "@/components/sections/Services";
import Products from "@/components/sections/Products";
import Process from "@/components/sections/Process";
import WhyUs from "@/components/sections/WhyUs";
import Contact from "@/components/sections/Contact";

export default function Home() {
  return <main><Hero /><About /><Services /><LogoSlider /><Products /><Process /><WhyUs /><Contact /></main>;
}
