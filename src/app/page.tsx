"use client";

import { useTopHeadlines } from "@/hooks/useNews";
import { NewsCard, NewsCardSkeleton } from "@/components/news/news-card";
import { Button, buttonVariants } from "@/components/ui/button";
import { ArrowRight, TrendingUp, Zap } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { formatDistanceToNow } from "date-fns";

export default function Home() {
  const { data, isLoading, error } = useTopHeadlines({ max: 10 });

  if (error) {
    return (
      <div className="flex flex-col items-center justify-center min-h-[50vh] text-center">
        <h2 className="text-2xl font-bold mb-4">Failed to load news</h2>
        <p className="text-muted-foreground mb-4">Please check your connection or API key.</p>
        <Button onClick={() => window.location.reload()}>Try Again</Button>
      </div>
    );
  }

  const articles = data?.articles || [];
  const heroArticle = articles[0];
  const breakingNews = articles.slice(1, 4);
  const latestNews = articles.slice(4);

  return (
    <div className="flex flex-col gap-12 pb-8">
      {/* Hero Section */}
      <section className="mt-4">
        {isLoading ? (
          <div className="w-full h-[60vh] bg-muted animate-pulse rounded-2xl" />
        ) : heroArticle ? (
          <div className="relative w-full h-[60vh] min-h-[400px] rounded-2xl overflow-hidden group">
            <Image
              src={heroArticle.image || "https://images.unsplash.com/photo-1585829365295-ab7cd400c167?q=80&w=1200"}
              alt={heroArticle.title}
              fill
              className="object-cover transition-transform duration-700 group-hover:scale-105"
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background/95 via-background/40 to-transparent" />
            <div className="absolute bottom-0 left-0 w-full p-6 md:p-12 flex flex-col justify-end">
              <div className="flex items-center gap-2 mb-3">
                <span className="px-3 py-1 bg-primary text-primary-foreground text-xs font-bold uppercase tracking-wider rounded-full flex items-center gap-1">
                  <Zap className="h-3 w-3" /> Top Story
                </span>
                <span className="text-sm text-foreground/80 font-medium">
                  {formatDistanceToNow(new Date(heroArticle.publishedAt), { addSuffix: true })}
                </span>
              </div>
              <h1 className="text-3xl md:text-5xl font-extrabold text-foreground mb-4 max-w-4xl leading-tight">
                {heroArticle.title}
              </h1>
              <p className="text-lg text-foreground/80 mb-6 max-w-2xl line-clamp-2 md:line-clamp-3">
                {heroArticle.description}
              </p>
              <div>
                <a 
                  href={heroArticle.url} 
                  target="_blank" 
                  rel="noopener noreferrer"
                  className={buttonVariants({ size: "lg", className: "rounded-full shadow-lg" })}
                >
                  Read Full Story <ArrowRight className="ml-2 h-4 w-4" />
                </a>
              </div>
            </div>
          </div>
        ) : null}
      </section>

      {/* Breaking News */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <TrendingUp className="h-6 w-6 text-primary" /> Trending Now
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoading
            ? Array.from({ length: 3 }).map((_, i) => <NewsCardSkeleton key={i} />)
            : breakingNews.map((article, i) => (
                <NewsCard key={`${article.url}-${i}`} article={article} />
              ))}
        </div>
      </section>

      {/* Latest News */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold">Latest Headlines</h2>
          <Link href="/category/general" className={buttonVariants({ variant: "ghost" })}>
            View All <ArrowRight className="ml-2 h-4 w-4" />
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {isLoading
            ? Array.from({ length: 6 }).map((_, i) => <NewsCardSkeleton key={i} />)
            : latestNews.map((article, i) => (
                <NewsCard key={`${article.url}-${i}`} article={article} />
              ))}
        </div>
      </section>
    </div>
  );
}
