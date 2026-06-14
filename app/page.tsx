import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Solutions from "@/components/Solutions";
import SolarCalculator from "@/components/SolarCalculator";
import Products from "@/components/Products";
import Projects from "@/components/Projects";
import WhyUs from "@/components/WhyUs";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="overflow-x-hidden">
      <Navbar />
      <Hero />
      <Solutions />
      <SolarCalculator />
      <Products />
      <Projects />
      <WhyUs />
      <Contact />
      <Footer />
    </main>
  );
}
