import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import MenuPreview from "@/components/MenuPreview";
import SpecialDishes from "@/components/SpecialDishes";
import Reservation from "@/components/Reservation";
import Testimonials from "@/components/Testimonials";
import Gallery from "@/components/Gallery";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col bg-primary text-secondary selection:bg-accent selection:text-primary overflow-hidden">
      <Navbar />
      <Hero />
      <About />
      <MenuPreview />
      <SpecialDishes />
      <Reservation />
      <Testimonials />
      <Gallery />
      <Footer />
    </main>
  );
}
