import axios from "axios";
import { FetchNewsParams, NewsResponse } from "@/types";

// Fallback mock data when API key is missing or quota exceeded
import { mockArticles } from "./mockData";

const API_KEY = process.env.NEXT_PUBLIC_GNEWS_API_KEY || "";
const BASE_URL = "https://gnews.io/api/v4";

const api = axios.create({
  baseURL: BASE_URL,
});

// Interceptor to append API key and language to every request
api.interceptors.request.use((config) => {
  config.params = config.params || {};
  config.params.apikey = API_KEY;
  config.params.lang = "en";
  return config;
});

export const newsApi = {
  getTopHeadlines: async (params?: FetchNewsParams): Promise<NewsResponse> => {
    if (!API_KEY) {
      console.warn("No GNEWS API Key provided. Returning mock data.");
      return { totalArticles: mockArticles.length, articles: mockArticles };
    }
    
    try {
      const response = await api.get<NewsResponse>("/top-headlines", {
        params: {
          category: params?.category || "general",
          max: params?.max || 10,
        },
      });
      return response.data;
    } catch (error) {
      console.error("Error fetching top headlines:", error);
      return { totalArticles: mockArticles.length, articles: mockArticles }; // Fallback
    }
  },

  searchNews: async (params: FetchNewsParams): Promise<NewsResponse> => {
    if (!API_KEY) {
      console.warn("No GNEWS API Key provided. Returning mock data.");
      return { totalArticles: mockArticles.length, articles: mockArticles };
    }

    try {
      const response = await api.get<NewsResponse>("/search", {
        params: {
          q: params.q,
          max: params.max || 10,
        },
      });
      return response.data;
    } catch (error) {
      console.error("Error searching news:", error);
      return { totalArticles: mockArticles.length, articles: mockArticles }; // Fallback
    }
  },
};
