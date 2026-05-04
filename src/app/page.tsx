import Categories from "@/components/Categories";
import FeaturedProducts from "@/components/FeaturedProducts";
import FloatingButtons from "@/components/FloatingButtons";
import Footer from "@/components/Footer";
import Hero from "@/components/Hero";
import Navbar from "@/components/navbar";
import SocialSection from "@/components/SocialSection";

export default function Home() {
  return (
    <main>
      <Navbar />
      <Hero />
      <Categories />
      <FeaturedProducts />
      <SocialSection />
      <Footer />
      <FloatingButtons />
    </main>
  );
}