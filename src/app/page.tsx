import { HeroSection } from "@/components/HeroSection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { NewsAndRankingSection } from "@/components/NewsAndRankingSection";

export default function Home() {
  return (
    <main className="flex-1">
      <HeroSection />
      <ReviewsSection />
      <NewsAndRankingSection />
    </main>
  );
}