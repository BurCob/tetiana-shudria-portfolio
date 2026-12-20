import Footer from "@/components/Footer/Footer";
import Hero from "@/components/Hero/Hero";
import Projects from "@/components/Projects/Projects";
import Services from "@/components/Services/Services";
import HowIWork from "@/components/HowIWork/HowIWork";
import About from "@/components/About/About";
import Contacts from "@/components/Contacts/Contacts";
import JsonLd from "@/components/JsonLd/JsonLd";
import { getDictionary } from "@/i18n/dictionaries";
import type { Locale } from "@/i18n/config";

export default function HomePage({ locale }: { locale: Locale }) {
  const dictionary = getDictionary(locale);

  return (
    <>
      <JsonLd locale={locale} />
      <main>
        <Hero copy={dictionary.hero} />
        <Projects />
        <Services />
        <HowIWork copy={dictionary.howIWork} />
        <About copy={dictionary.about} />
        <Contacts />
      </main>
      <Footer copy={dictionary} locale={locale} />
    </>
  );
}
