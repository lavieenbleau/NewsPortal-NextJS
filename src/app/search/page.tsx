"use client";

import { useSearchNews } from "@/hooks/useNews";
import { NewsCard, NewsCardSkeleton } from "@/components/news/news-card";
import { useSearchParams } from "next/navigation";
import { Search } from "lucide-react";

export default function SearchPage() {
  const searchParams = useSearchParams();
  const query = searchParams.get("q") || "";
  
  const { data, isLoading, error } = useSearchNews({ q: query, max: 12 });

  return (
    <div className="py-6">
      <div className="flex items-center gap-3 mb-8">
        <Search className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-bold">
          {query ? `Search results for "${query}"` : "Search News"}
        </h1>
      </div>
      
      {error && (
        <div className="text-center py-12">
          <p className="text-destructive">Failed to fetch search results.</p>
        </div>
      )}

      {!query && (
        <div className="text-center py-20 flex flex-col items-center">
          <Search className="h-16 w-16 text-muted-foreground mb-4 opacity-50" />
          <p className="text-xl text-muted-foreground">Enter a search term to find news articles.</p>
        </div>
      )}

      {query && !isLoading && data?.articles?.length === 0 && (
        <div className="text-center py-20">
          <p className="text-xl text-muted-foreground">No articles found matching your search.</p>
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {isLoading && query
          ? Array.from({ length: 8 }).map((_, i) => <NewsCardSkeleton key={i} />)
          : data?.articles?.map((article, i) => (
              <NewsCard key={`${article.url}-${i}`} article={article} />
            ))}
      </div>
    </div>
  );
}
