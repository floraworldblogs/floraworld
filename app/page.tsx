import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedArticle from "@/components/FeaturedArticle";
import LatestArticles from "@/components/LatestArticles";
import Categories from "@/components/Categories";
import Newsletter from "@/components/Newsletter";
import Footer from "@/components/Footer";
import Trending from "@/components/Trending";

export default function Home() {
  return (
    <main className="min-h-screen bg-white">

      <Navbar />

      <Hero />

      <FeaturedArticle />

      <LatestArticles />

      <Categories />

      <Newsletter />

<Footer />

    </main>
  );
}