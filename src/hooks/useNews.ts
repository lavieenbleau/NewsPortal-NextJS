"use client";

import { useQuery } from "@tanstack/react-query";
import { newsApi } from "@/services/newsApi";
import { FetchNewsParams } from "@/types";

export const useTopHeadlines = (params?: FetchNewsParams) => {
  return useQuery({
    queryKey: ["topHeadlines", params],
    queryFn: () => newsApi.getTopHeadlines(params),
    staleTime: 5 * 60 * 1000, // 5 minutes
  });
};

export const useSearchNews = (params: FetchNewsParams) => {
  return useQuery({
    queryKey: ["searchNews", params],
    queryFn: () => newsApi.searchNews(params),
    enabled: !!params.q,
    staleTime: 5 * 60 * 1000,
  });
};
