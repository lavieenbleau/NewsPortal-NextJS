"use client";

import { Article } from "@/types";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button, buttonVariants } from "@/components/ui/button";
import { Bookmark, BookmarkCheck, ExternalLink, Calendar } from "lucide-react";
import { useBookmarks } from "@/hooks/useBookmarks";
import { formatDistanceToNow } from "date-fns";
import Image from "next/image";

interface NewsCardProps {
  article: Article;
}

export function NewsCard({ article }: NewsCardProps) {
  const { isBookmarked, toggleBookmark } = useBookmarks();
  const bookmarked = isBookmarked(article.url);

  // Fallback for image
  const imageUrl = article.image || "https://images.unsplash.com/photo-1585829365295-ab7cd400c167?q=80&w=800&auto=format&fit=crop";

  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 group">
      <div className="relative w-full h-48 overflow-hidden bg-muted">
        <Image
          src={imageUrl}
          alt={article.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        <div className="absolute top-2 right-2 z-10">
          <Badge variant="secondary" className="bg-background/80 backdrop-blur-sm">
            {article.source.name}
          </Badge>
        </div>
      </div>
      <CardHeader className="flex-grow pb-2">
        <div className="flex items-center text-xs text-muted-foreground mb-2 gap-1">
          <Calendar className="h-3 w-3" />
          {formatDistanceToNow(new Date(article.publishedAt), { addSuffix: true })}
        </div>
        <h3 className="font-semibold text-lg line-clamp-2 leading-tight">
          {article.title}
        </h3>
      </CardHeader>
      <CardContent className="pb-4">
        <p className="text-sm text-muted-foreground line-clamp-3">
          {article.description}
        </p>
      </CardContent>
      <CardFooter className="flex justify-between items-center pt-2 border-t mt-auto gap-2">
        <Button
          variant="ghost"
          size="sm"
          className="text-xs"
          onClick={() => toggleBookmark(article)}
        >
          {bookmarked ? (
            <BookmarkCheck className="h-4 w-4 mr-2 text-primary" />
          ) : (
            <Bookmark className="h-4 w-4 mr-2" />
          )}
          {bookmarked ? "Saved" : "Save"}
        </Button>
        <a 
          href={article.url} 
          target="_blank" 
          rel="noopener noreferrer"
          className={buttonVariants({ variant: "default", size: "sm", className: "text-xs rounded-full" })}
        >
          Read More <ExternalLink className="h-3 w-3 ml-1" />
        </a>
      </CardFooter>
    </Card>
  );
}

export function NewsCardSkeleton() {
  return (
    <Card className="flex flex-col h-full overflow-hidden">
      <div className="w-full h-48 bg-muted animate-pulse" />
      <CardHeader className="flex-grow pb-2">
        <div className="h-3 w-24 bg-muted animate-pulse mb-3 rounded" />
        <div className="h-5 w-full bg-muted animate-pulse mb-2 rounded" />
        <div className="h-5 w-3/4 bg-muted animate-pulse rounded" />
      </CardHeader>
      <CardContent className="pb-4">
        <div className="h-4 w-full bg-muted animate-pulse mb-2 rounded" />
        <div className="h-4 w-full bg-muted animate-pulse mb-2 rounded" />
        <div className="h-4 w-2/3 bg-muted animate-pulse rounded" />
      </CardContent>
      <CardFooter className="pt-2 border-t mt-auto">
        <div className="flex justify-between w-full">
          <div className="h-8 w-20 bg-muted animate-pulse rounded" />
          <div className="h-8 w-24 bg-muted animate-pulse rounded-full" />
        </div>
      </CardFooter>
    </Card>
  );
}
