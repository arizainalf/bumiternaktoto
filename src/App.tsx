import Header from "./components/sections/Header";
import Hero from "./components/sections/Hero";

export default function App() {
  return (
    <div className="min-h-dvh bg-cream font-sans text-ink">
      <Header />
      <main>
        <Hero />
      </main>
    </div>
  );
}
