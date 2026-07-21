import { Article } from "@/types";

export const mockArticles: Article[] = [
  {
    title: "The Future of Artificial Intelligence: Next-Gen Models",
    description: "An in-depth look at how next-generation AI models are shaping the tech landscape and revolutionizing various industries.",
    content: "Full content here...",
    url: "#",
    image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?q=80&w=800&auto=format&fit=crop",
    publishedAt: new Date().toISOString(),
    source: { name: "Tech Weekly", url: "#" },
  },
  {
    title: "Global Markets Rally as Tech Stocks Surge",
    description: "Major indices hit record highs today driven by a strong rally in large-cap technology stocks.",
    content: "Full content here...",
    url: "#",
    image: "https://images.unsplash.com/photo-1611974789855-9c2a0a7236a3?q=80&w=800&auto=format&fit=crop",
    publishedAt: new Date(Date.now() - 3600000).toISOString(),
    source: { name: "Financial Times", url: "#" },
  },
  {
    title: "Sustainable Energy Breakthrough Announced",
    description: "Scientists have discovered a highly efficient way to store solar energy, paving the way for a greener future.",
    content: "Full content here...",
    url: "#",
    image: "https://images.unsplash.com/photo-1497435334941-8c899ee9e8e9?q=80&w=800&auto=format&fit=crop",
    publishedAt: new Date(Date.now() - 7200000).toISOString(),
    source: { name: "Science Daily", url: "#" },
  },
  {
    title: "New Electric Vehicle Breaks Range Records",
    description: "The latest EV model from a leading manufacturer has shattered previous battery range records on a single charge.",
    content: "Full content here...",
    url: "#",
    image: "https://images.unsplash.com/photo-1593941707882-a5bba14938c7?q=80&w=800&auto=format&fit=crop",
    publishedAt: new Date(Date.now() - 10800000).toISOString(),
    source: { name: "Auto World", url: "#" },
  },
  {
    title: "Space Tourism: The Next Frontier",
    description: "Commercial space flights are becoming more accessible, opening up new possibilities for everyday citizens.",
    content: "Full content here...",
    url: "#",
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop",
    publishedAt: new Date(Date.now() - 14400000).toISOString(),
    source: { name: "Galaxy News", url: "#" },
  },
  {
    title: "Breakthrough in Quantum Computing",
    description: "Researchers have successfully maintained quantum coherence at room temperature for a record duration.",
    content: "Full content here...",
    url: "#",
    image: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb?q=80&w=800&auto=format&fit=crop",
    publishedAt: new Date(Date.now() - 18000000).toISOString(),
    source: { name: "Tech Insider", url: "#" },
  }
];
