"use client";

import { useTopHeadlines } from "@/hooks/useNews";
import { NewsCard, NewsCardSkeleton } from "@/components/news/news-card";
import { NewsCategory } from "@/types";
import { use, useEffect } from "react";

export default function CategoryPage({ params }: { params: Promise<{ category: string }> }) {
  const resolvedParams = use(params);
  const category = resolvedParams.category as NewsCategory;
  
  const { data, isLoading, error } = useTopHeadlines({ category, max: 12 });

  return (
    <div className="py-6">
      <h1 className="text-3xl font-bold mb-8 capitalize">{category} News</h1>
      
      {error && (
        <div className="text-center py-12">
          <p className="text-destructive">Failed to load news for this category.</p>
        </div>
      )}

      {!isLoading && data?.articles?.length === 0 && (
        <div className="text-center py-12">
          <p className="text-muted-foreground">No articles found in this category.</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {isLoading
          ? Array.from({ length: 8 }).map((_, i) => <NewsCardSkeleton key={i} />)
          : data?.articles?.map((article, i) => (
              <NewsCard key={`${article.url}-${i}`} article={article} />
            ))}
      </div>
    </div>
  );
}
