import { HeroSection } from "@/components/HeroSection";
import { ReviewsSection } from "@/components/ReviewsSection";
import { NewsAndRankingSection } from "@/components/NewsAndRankingSection";
import { getPublishedPosts } from "@/db/queries";

export const dynamic = "force-dynamic";

export default async function Home() {
  const allPosts = await getPublishedPosts();

  const destaque = allPosts.find((p) => p.featured) ?? allPosts[0];
  const reviews = allPosts.filter((p) => p.category === "review").slice(0, 3);
  const outrasNoticias = allPosts.filter(
    (p) => p.slug !== destaque?.slug && p.category !== "review"
  );

  const cortes = outrasNoticias.slice(0, 2);
  const giroNoticias = outrasNoticias.slice(2, 6);
  const maisNoticias = outrasNoticias.slice(0, 4);
  const maisLidos = allPosts.slice(0, 5);

  return (
    <main className="flex-1">
      {destaque && (
        <HeroSection
          destaque={destaque}
          cortes={cortes}
          giroNoticias={giroNoticias}
        />
      )}
      <ReviewsSection reviews={reviews} />
      <NewsAndRankingSection
        maisNoticias={maisNoticias}
        maisLidos={maisLidos}
      />
    </main>
  );
}