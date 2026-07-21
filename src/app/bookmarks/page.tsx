"use client";

import { useBookmarks } from "@/hooks/useBookmarks";
import { NewsCard } from "@/components/news/news-card";
import { Bookmark } from "lucide-react";
import Link from "next/link";
import { Button, buttonVariants } from "@/components/ui/button";

export default function BookmarksPage() {
  const { bookmarks } = useBookmarks();

  return (
    <div className="py-6 min-h-[60vh]">
      <div className="flex items-center gap-3 mb-8">
        <Bookmark className="h-8 w-8 text-primary" />
        <h1 className="text-3xl font-bold">Saved Articles</h1>
      </div>

      {bookmarks.length === 0 ? (
        <div className="text-center py-20 flex flex-col items-center">
          <Bookmark className="h-16 w-16 text-muted-foreground mb-4 opacity-20" />
          <h2 className="text-2xl font-semibold mb-2">No bookmarks yet</h2>
          <p className="text-muted-foreground mb-6">
            Articles you save will appear here for easy access later.
          </p>
          <Link href="/" className={buttonVariants()}>Explore News</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {bookmarks.map((article, i) => (
            <NewsCard key={`${article.url}-${i}`} article={article} />
          ))}
        </div>
      )}
    </div>
  );
}
