"use client";

import { useState, useEffect } from "react";
import { Article } from "@/types";

export const useBookmarks = () => {
  const [bookmarks, setBookmarks] = useState<Article[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem("news-bookmarks");
    if (stored) {
      try {
        setBookmarks(JSON.parse(stored));
      } catch (error) {
        console.error("Failed to parse bookmarks", error);
      }
    }
  }, []);

  const toggleBookmark = (article: Article) => {
    setBookmarks((prev) => {
      const exists = prev.some((b) => b.url === article.url);
      let updated;
      if (exists) {
        updated = prev.filter((b) => b.url !== article.url);
      } else {
        updated = [...prev, article];
      }
      localStorage.setItem("news-bookmarks", JSON.stringify(updated));
      return updated;
    });
  };

  const isBookmarked = (url: string) => {
    return bookmarks.some((b) => b.url === url);
  };

  return { bookmarks, toggleBookmark, isBookmarked };
};
