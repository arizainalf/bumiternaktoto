import Catalog from "./components/sections/Catalog";
import Header from "./components/sections/Header";
import Hero from "./components/sections/Hero";
import Services from "./components/sections/Services";

export default function App() {
  return (
    <div className="min-h-dvh bg-cream font-sans text-ink">
      <Header />
      <main>
        <Hero />
        <Services />
        <Catalog />
      </main>
    </div>
  );
}
