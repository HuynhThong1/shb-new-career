import { Footer } from "@/components/layout/footer";
import { FeaturedJobs } from "@/components/home/featured-jobs";
import { Hero } from "@/components/home/hero";
import { Process } from "@/components/home/process";
import { CtaBanner, NewsStories, Regions, WhySHB } from "@/components/home/sections";

export default function HomePage() {
  return (
    <>
      <Hero />
      <FeaturedJobs />
      <Regions />
      <WhySHB />
      <Process />
      <NewsStories />
      <CtaBanner />
      <Footer />
    </>
  );
}
