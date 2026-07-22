import { Article } from "@/types";

export const getMockArticlesByCategory = (category: string = "science"): Article[] => {
  const capCategory = category.charAt(0).toUpperCase() + category.slice(1);
  return [
    {
      title: `Latest Breakthrough in ${capCategory} Today`,
      description: `Explore the most recent developments and updates happening in the world of ${category}. Stay informed with our in-depth coverage.`,
      content: "Full content here...",
      url: `https://news.google.com/search?q=${category}`,
      image: `https://picsum.photos/seed/${category}-1/800/600`,
      publishedAt: new Date().toISOString(),
      source: { name: `${capCategory} Daily`, url: `https://news.google.com/search?q=${category}` },
    },
    {
      title: `Why ${capCategory} is Changing the World`,
      description: `Experts discuss the profound impact of recent ${category} trends on society and what the future might hold.`,
      content: "Full content here...",
      url: `https://news.google.com/search?q=${category}`,
      image: `https://picsum.photos/seed/${category}-2/800/600`,
      publishedAt: new Date(Date.now() - 3600000).toISOString(),
      source: { name: `Global ${capCategory} Network`, url: `https://news.google.com/search?q=${category}` },
    },
    {
      title: `Top 5 ${capCategory} Highlights of the Week`,
      description: `A quick roundup of the most important ${category} news you might have missed this week.`,
      content: "Full content here...",
      url: `https://news.google.com/search?q=${category}`,
      image: `https://picsum.photos/seed/${category}-3/800/600`,
      publishedAt: new Date(Date.now() - 7200000).toISOString(),
      source: { name: `${capCategory} Insider`, url: `https://news.google.com/search?q=${category}` },
    },
    {
      title: `In-Depth Analysis: The State of ${capCategory}`,
      description: `An exclusive look into the current landscape of ${category}, featuring interviews with industry leaders.`,
      content: "Full content here...",
      url: `https://news.google.com/search?q=${category}`,
      image: `https://picsum.photos/seed/${category}-4/800/600`,
      publishedAt: new Date(Date.now() - 10800000).toISOString(),
      source: { name: `${capCategory} Journal`, url: `https://news.google.com/search?q=${category}` },
    },
    {
      title: `What's Next for ${capCategory}?`,
      description: `Predictions and forecasts for the upcoming year in the realm of ${category}.`,
      content: "Full content here...",
      url: `https://news.google.com/search?q=${category}`,
      image: `https://picsum.photos/seed/${category}-5/800/600`,
      publishedAt: new Date(Date.now() - 14400000).toISOString(),
      source: { name: `Future of ${capCategory}`, url: `https://news.google.com/search?q=${category}` },
    },
    {
      title: `Community Reactions to Recent ${capCategory} Events`,
      description: `How people are responding to the latest controversial developments in ${category}.`,
      content: "Full content here...",
      url: `https://news.google.com/search?q=${category}`,
      image: `https://picsum.photos/seed/${category}-6/800/600`,
      publishedAt: new Date(Date.now() - 18000000).toISOString(),
      source: { name: `${capCategory} Community`, url: `https://news.google.com/search?q=${category}` },
    }
  ];
};

export const mockArticles: Article[] = getMockArticlesByCategory("science");
