import supplementsImg from "@/assets/review-supplements.jpg";
import techImg from "@/assets/review-tech.jpg";
import wellnessImg from "@/assets/review-wellness.jpg";
import mensImg from "@/assets/review-mens.jpg";
import lifestyleImg from "@/assets/review-lifestyle.jpg";
import trendingImg from "@/assets/review-trending.jpg";

export type Review = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  categorySlug: string;
  author: string;
  date: string;
  updated?: string;
  readTime: string;
  image: string;
  rating: number;
};

export const categories = [
  { slug: "supplements", name: "Supplements", description: "Evidence-based reviews of vitamins, nootropics and performance formulas.", image: supplementsImg },
  { slug: "mens-health", name: "Men's Health", description: "Independent reporting on testosterone, prostate, sleep and recovery.", image: mensImg },
  { slug: "wellness", name: "Wellness", description: "Daily rituals, recovery tools and longevity tested in real life.", image: wellnessImg },
  { slug: "technology", name: "Technology", description: "Wearables, smart home and health tech reviewed with rigor.", image: techImg },
  { slug: "lifestyle", name: "Lifestyle", description: "Everyday essentials, work tools and the brands worth your money.", image: lifestyleImg },
  { slug: "trending", name: "Trending Products", description: "What's selling, what's worth it — and what to skip this month.", image: trendingImg },
];

export const reviews: Review[] = [
  {
    slug: "prostavive-review",
    title: "Prostavive Review: An Honest Look at the Prostate Supplement Everyone's Talking About",
    excerpt: "We spent eight weeks testing Prostavive against three competing formulas. Here is what the ingredients, the science and real users actually say.",
    category: "Men's Health",
    categorySlug: "mens-health",
    author: "Daniel Hayes",
    date: "May 12, 2026",
    updated: "May 18, 2026",
    readTime: "12 min read",
    image: mensImg,
    rating: 4.3,
  },
  {
    slug: "magnesium-glycinate-2026",
    title: "The Best Magnesium Glycinate of 2026, Tested and Compared",
    excerpt: "We measured purity, third-party testing and absorption claims across 14 leading brands.",
    category: "Supplements",
    categorySlug: "supplements",
    author: "Dr. Mara Liu",
    date: "May 09, 2026",
    readTime: "9 min read",
    image: supplementsImg,
    rating: 4.6,
  },
  {
    slug: "oura-ring-4-review",
    title: "Oura Ring 4 Review: Still the Sleep Tracker to Beat?",
    excerpt: "Six months on a finger, three pulled muscles, and one very honest verdict on the latest Oura.",
    category: "Technology",
    categorySlug: "technology",
    author: "Marcus Chen",
    date: "May 02, 2026",
    readTime: "11 min read",
    image: techImg,
    rating: 4.5,
  },
  {
    slug: "morning-recovery-protocol",
    title: "The Morning Recovery Protocol Worth Adopting in 2026",
    excerpt: "Cold plunges, electrolytes, breathwork — we cut through the noise and rank what actually moved the needle.",
    category: "Wellness",
    categorySlug: "wellness",
    author: "Sara Whitfield",
    date: "Apr 28, 2026",
    readTime: "8 min read",
    image: wellnessImg,
    rating: 4.2,
  },
  {
    slug: "leather-everyday-carry",
    title: "Field Tested: The Leather Everyday Carry Worth the Splurge",
    excerpt: "A year with the most-recommended notebook, wallet and pen combo on the internet.",
    category: "Lifestyle",
    categorySlug: "lifestyle",
    author: "James Okafor",
    date: "Apr 22, 2026",
    readTime: "7 min read",
    image: lifestyleImg,
    rating: 4.4,
  },
  {
    slug: "trending-may-2026",
    title: "Trending This Month: 9 Products Our Editors Couldn't Stop Buying",
    excerpt: "From a $24 hydration mix to a sleep mask that genuinely works — May's standouts.",
    category: "Trending Products",
    categorySlug: "trending",
    author: "Editorial Team",
    date: "May 15, 2026",
    readTime: "6 min read",
    image: trendingImg,
    rating: 4.1,
  },
];
