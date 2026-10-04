import Navbar from "@/components/navbar";
import Hero from "@/components/hero";
import Workflow from "@/components/Workflow";
import PriceCalculator from "@/components/PriceCalculator";
import Portfolio from "@/components/Portfolio";
import Testimonials from "@/components/Testimonials";
import FAQ from "@/components/faq";
import Footer from "@/components/footer";

export default function Home() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground antialiased selection:bg-foreground/20 selection:text-foreground">
      <Navbar />
      <main className="flex-grow">
        <Hero />
        <Workflow />
        <PriceCalculator />
        <Portfolio />
        <Testimonials />
        <FAQ />
      </main>
      <Footer />
    </div>
  );
}
