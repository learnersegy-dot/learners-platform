import { Hero } from "@/components/home/hero";
import { Stats } from "@/components/home/stats";
import { FeaturedCourses } from "@/components/home/featured-courses";
import { About } from "@/components/home/about";
import { CTA } from "@/components/home/cta";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Stats />
      <FeaturedCourses />
      <About />
      <CTA />
    </>
  );
}