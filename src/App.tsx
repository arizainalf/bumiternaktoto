import Catalog from "./components/sections/Catalog";
import Faq from "./components/sections/Faq";
import Header from "./components/sections/Header";
import Hero from "./components/sections/Hero";
import HowItWorks from "./components/sections/HowItWorks";
import Services from "./components/sections/Services";
import Testimonials from "./components/sections/Testimonials";

export default function App() {
  return (
    <div className="min-h-dvh bg-cream font-sans text-ink">
      <Header />
      <main>
        <Hero />
        <Services />
        <Catalog />
        <HowItWorks />
        <Testimonials />
        <Faq />
      </main>
    </div>
  );
}
