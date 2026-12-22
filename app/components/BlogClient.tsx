"use client";

import { useEffect, useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  CalendarDays,
  Clock3,
  Search,
  X,
  Sparkles,
} from "lucide-react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

type Article = {
  id: number;
  category: string;
  title: string;
  excerpt: string;
  date: string;
  readTime: string;
  author: string;
  image: string;
  featured?: boolean;
  content: string[];
};

const categories = [
  "All",
  "Buying Guides",
  "Smartphone Tips",
  "Comparisons",
  "Tech & Trends",
  "Refurbished",
];

const articles: Article[] = [
  {
    id: 1,
    category: "Buying Guides",
    title: "Buying a smartphone in 2026? Here's what actually matters",
    excerpt:
      "Forget the marketing noise. These are the features worth paying attention to before choosing your next smartphone",
    date: "November 14, 2026",
    readTime: "6 min read",
    author: "PhoneBhai Editorial",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=1500&q=85",
    featured: true,
    content: [
      "A new smartphone launch can make every previous model feel outdated. But the truth is that choosing a phone should be about what you actually need, not what a marketing campaign tells you to want.",
      "Start with the essentials: display quality, battery life, camera consistency, processor performance and software support. These are the things you will notice every day, long after the excitement of unboxing has faded.",
      "Think about your usage. If you take lots of photographs, prioritise camera quality and storage. If you play games, look at sustained performance and thermal management. If you mainly browse, message and stream, a balanced device may offer much better value.",
      "Finally, compare the total value rather than just the launch price. A carefully selected previous-generation or refurbished phone can sometimes offer a better experience for your budget.",
    ],
  },
  {
    id: 2,
    category: "Refurbished",
    title: "Refurbished vs. second-hand phones: know the difference.",
    excerpt:
      "They may sound similar, but the buying experience and checks behind them can be very different",
    date: "November 12, 2026",
    readTime: "5 min read",
    author: "PhoneBhai Editorial",
    image:
      "https://images.unsplash.com/photo-1592750475338-74b7b21085ab?auto=format&fit=crop&w=1100&q=85",
    content: [
      "The terms refurbished and second-hand are often used interchangeably, but they do not necessarily describe the same process.",
      "A second-hand phone is generally a device previously owned by someone else. Its condition can vary considerably, depending on how it was used and maintained.",
      "A refurbished phone should go through an inspection and preparation process before being offered for sale. The quality of that process matters, so always ask what checks have actually been performed.",
      "Before buying, check the display, cameras, speakers, charging port, battery condition, network connectivity and device identifiers. Also read the seller's replacement and warranty policies carefully.",
    ],
  },
  {
    id: 3,
    category: "Smartphone Tips",
    title: "5 simple habits that can help your phone battery last longer.",
    excerpt:
      "Small everyday changes can make a meaningful difference to battery health and daily usage",
    date: "November 10, 2026",
    readTime: "4 min read",
    author: "PhoneBhai Editorial",
    image:
      "https://images.unsplash.com/photo-1605236453806-6ff36851218e?auto=format&fit=crop&w=1100&q=85",
    content: [
      "Your phone battery naturally ages with use. While no setting can stop that process, a few sensible habits can help you avoid unnecessary battery stress.",
      "Avoid exposing your phone to excessive heat. High temperatures are particularly hard on lithium-ion batteries, especially while charging.",
      "Use battery optimisation features when available, keep your software updated and avoid leaving demanding applications running unnecessarily.",
      "You do not need to obsess over every percentage point. Focus on keeping your phone cool and using reliable chargers and cables.",
    ],
  },
  {
    id: 4,
    category: "Comparisons",
    title: "Flagship or mid-range? Where should your money go?",
    excerpt:
      "Premium phones are impressive, but a mid-range device might be all you need",
    date: "November 8, 2026",
    readTime: "7 min read",
    author: "PhoneBhai Editorial",
    image:
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=1100&q=85",
    content: [
      "Flagship smartphones usually bring the best available hardware, premium materials and advanced camera systems. But that does not automatically make them the right choice for everyone.",
      "Mid-range phones have become remarkably capable. For everyday tasks, social media, video streaming and photography, many offer more than enough performance.",
      "Consider which features you will actually use. If you rarely shoot professional-style video or play demanding games, paying extra for the highest-end processor may not make sense.",
      "The smartest purchase is the one that gives you the experience you want without paying for features you will never use.",
    ],
  },
  {
    id: 5,
    category: "Tech & Trends",
    title: "Why smartphone cameras are about more than megapixels.",
    excerpt:
      "Sensor size, processing and stabilisation often matter more than a big number on the box",
    date: "November 6, 2026",
    readTime: "5 min read",
    author: "PhoneBhai Editorial",
    image:
      "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=1100&q=85",
    content: [
      "A camera specification sheet can be confusing. One phone advertises 200 megapixels while another has a much smaller number. Which one takes better photographs?",
      "Megapixels describe image resolution, but they do not tell the whole story. Sensor size, lens quality, image processing, autofocus and optical stabilisation all contribute to the final result.",
      "Look at real-world sample photographs, especially in low light and with moving subjects. Consistency matters more than a single impressive specification.",
      "A good camera is a complete system. Evaluate the results rather than buying based on one number.",
    ],
  },
  {
    id: 6,
    category: "Buying Guides",
    title: "A practical checklist before you buy your next phone.",
    excerpt:
      "Keep this checklist handy and make a more confident decision before you place your order",
    date: "November 4, 2026",
    readTime: "4 min read",
    author: "PhoneBhai Editorial",
    image:
      "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=1100&q=85",
    content: [
      "A little preparation can prevent a lot of regret. Before buying, decide your budget and identify the features you genuinely need.",
      "Compare storage, battery capacity, display quality, camera performance and software support. Do not forget to check whether the phone supports the network bands and connectivity features you need.",
      "For pre-owned or refurbished devices, inspect the physical condition and test the important hardware functions. Confirm what accessories are included and understand the seller's policies.",
      "Take your time, compare a few options and choose the phone that fits your actual usage.",
    ],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" as const },
  },
};

function ArticleImage({
  src,
  alt,
  className = "",
}: {
  src: string;
  alt: string;
  className?: string;
}) {
  return (
    <div
      role="img"
      aria-label={alt}
      className={`bg-cover bg-center transition-transform duration-700 ${className}`}
      style={{ backgroundImage: `url("${src}")` }}
    />
  );
}

export default function BlogClient() {
  const [activeCategory, setActiveCategory] = useState("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedArticle, setSelectedArticle] = useState<Article | null>(null);

  const reduceMotion = useReducedMotion();
  const featuredArticle = articles[0];

  const filteredArticles = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();

    return articles.filter((article) => {
      const matchesCategory =
        activeCategory === "All" || article.category === activeCategory;

      const matchesSearch =
        !query ||
        article.title.toLowerCase().includes(query) ||
        article.excerpt.toLowerCase().includes(query) ||
        article.category.toLowerCase().includes(query);

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const displayedArticles =
    activeCategory === "All" && !searchQuery.trim()
      ? filteredArticles.filter((article) => !article.featured)
      : filteredArticles;

  useEffect(() => {
    if (!selectedArticle) return;

    const previousOverflow = document.body.style.overflow;

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setSelectedArticle(null);
      }
    };

    document.addEventListener("keydown", handleEscape);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = previousOverflow;
    };
  }, [selectedArticle]);

  const animationProps = reduceMotion
    ? {}
    : {
        initial: "hidden" as const,
        whileInView: "visible" as const,
        viewport: { once: true, amount: 0.12 },
        variants: fadeUp,
      };

  return (
    <main className="min-h-screen overflow-x-hidden bg-[#f7f7f5] text-[#111111]">
      {/* COMPACT HERO */}
      <section className="relative overflow-hidden bg-[#090909] px-4 pb-7 pt-7 text-white sm:px-6 sm:pb-8 sm:pt-9 lg:px-8 lg:pb-9 lg:pt-10">
        <div className="pointer-events-none absolute -right-32 -top-32 h-[230px] w-[230px] rounded-full border border-white/[0.07] sm:h-[350px] sm:w-[350px]" />
        <div className="pointer-events-none absolute -right-16 -top-16 h-[160px] w-[160px] rounded-full border border-white/[0.08] sm:h-[240px] sm:w-[240px]" />

        <div className="relative mx-auto max-w-[1440px]">
          <motion.div
            initial={reduceMotion ? false : "hidden"}
            animate={reduceMotion ? undefined : "visible"}
            variants={fadeUp}
            className="mb-4 flex items-center gap-2 sm:mb-4"
          >
            <span className="h-px w-6 bg-white sm:w-8" />
            <span className="text-[8px] font-bold uppercase tracking-[0.25em] text-white/60 sm:text-[9px] sm:tracking-[0.3em]">
              The PhoneBhai Journal
            </span>
          </motion.div>

          <div className="grid items-center gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-8">
            <motion.div
              initial={reduceMotion ? false : "hidden"}
              animate={reduceMotion ? undefined : "visible"}
              variants={fadeUp}
            >
              <h1 className="max-w-4xl text-[clamp(2rem,5.5vw,4.5rem)] font-black leading-[0.92] tracking-[-0.065em] sm:text-[clamp(2.7rem,5vw,4.5rem)]">
                Tech
                <br />
                <span className="text-white/35">Without</span>
                <br />
                The Noise
              </h1>

              <div className="mt-4 flex flex-col gap-2 sm:mt-5 sm:flex-row sm:items-end sm:justify-between">
                <p className="max-w-sm text-xs leading-5 text-white/55 sm:text-sm sm:leading-6">
                  Smart reads, honest insights and everything worth knowing
                  about the technology in your pocket
                </p>

                <a
                  href="#latest"
                  className="group inline-flex w-fit items-center gap-2 border-b border-white/40 pb-1 text-[9px] font-bold uppercase tracking-[0.18em] transition hover:border-white sm:text-[10px]"
                >
                  Explore stories
                  <ArrowDown
                    size={13}
                    className="transition-transform duration-300 group-hover:translate-y-1"
                  />
                </a>
              </div>
            </motion.div>

            <motion.div
              initial={reduceMotion ? false : { opacity: 0, x: 25 }}
              animate={reduceMotion ? undefined : { opacity: 1, x: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="relative mx-auto w-full max-w-[300px] lg:ml-auto"
            >
              <div className="relative">
                <div className="absolute -left-2 -top-2 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white text-black sm:-left-3 sm:-top-3 sm:h-11 sm:w-11">
                  <Sparkles size={17} strokeWidth={1.5} />
                </div>

                <div className="aspect-[16/9] overflow-hidden sm:aspect-[4/3] lg:aspect-[4/3]">
                  <ArticleImage
                    src={featuredArticle.image}
                    alt="Featured smartphone editorial"
                    className="h-full w-full grayscale transition-all duration-700 hover:scale-105 hover:grayscale-0"
                  />
                </div>

                <div className="absolute -bottom-2 left-2 bg-white px-3 py-2 text-black shadow-xl sm:-bottom-3 sm:-left-3 sm:px-4">
                  <p className="text-[7px] font-bold uppercase tracking-[0.18em] text-black/45">
                    Curiosity looks good on you.
                  </p>
                  <p className="mt-0.5 text-xs font-black tracking-tight sm:text-sm">
                    Stay in the know.
                  </p>
                </div>
              </div>
            </motion.div>
          </div>

          <div className="mt-7 flex flex-col gap-1 border-t border-white/15 pt-3 text-[7px] font-bold uppercase tracking-[0.17em] text-white/35 sm:mt-8 sm:flex-row sm:items-center sm:justify-between sm:text-[8px]">
            <span>Ideas for a smarter digital life</span>
            <span>Read. Discover. Decide.</span>
          </div>
        </div>
      </section>

      {/* FEATURED ARTICLE */}
      <section className="px-4 py-7 sm:px-6 sm:py-9 lg:px-8 lg:py-11">
        <div className="mx-auto max-w-[1440px]">
          <div className="mb-4 flex items-center justify-between sm:mb-5">
            <div className="flex items-center gap-2">
              <span className="h-1.5 w-1.5 rounded-full bg-black" />
              <p className="text-[8px] font-black uppercase tracking-[0.2em] sm:text-[9px]">
                Editor&apos;s Pick
              </p>
            </div>
            <span className="text-[7px] font-semibold uppercase tracking-[0.12em] text-black/35 sm:text-[8px]">
              01 / Featured story
            </span>
          </div>

          <motion.article
            {...animationProps}
            className="grid overflow-hidden bg-white lg:grid-cols-2"
          >
            <div className="group relative min-h-[170px] overflow-hidden sm:min-h-[250px] lg:min-h-[320px]">
              <ArticleImage
                src={featuredArticle.image}
                alt={featuredArticle.title}
                className="absolute inset-0 h-full w-full grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
              />
              <div className="absolute left-3 top-3 bg-white px-2.5 py-1.5 text-[7px] font-black uppercase tracking-[0.16em] text-black sm:left-4 sm:top-4 sm:text-[8px]">
                Featured
              </div>
            </div>

            <div className="flex flex-col justify-center px-4 py-5 sm:px-6 sm:py-7 lg:px-8 lg:py-9">
              <span className="text-[8px] font-black uppercase tracking-[0.2em] text-black/40 sm:text-[9px]">
                {featuredArticle.category}
              </span>

              <h2 className="mt-2 text-2xl font-black leading-[1.05] tracking-[-0.055em] sm:mt-3 sm:text-3xl lg:text-4xl">
                {featuredArticle.title}
              </h2>

              <p className="mt-2 max-w-lg text-xs leading-6 text-black/55 sm:mt-3 sm:text-sm">
                {featuredArticle.excerpt}
              </p>

              <div className="mt-4 flex flex-wrap items-center gap-3 text-[8px] font-semibold uppercase tracking-[0.08em] text-black/40 sm:mt-5 sm:gap-4 sm:text-[9px]">
                <span className="flex items-center gap-1.5">
                  <CalendarDays size={12} />
                  {featuredArticle.date}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock3 size={12} />
                  {featuredArticle.readTime}
                </span>
              </div>

              <button
                onClick={() => setSelectedArticle(featuredArticle)}
                className="group mt-5 flex w-fit items-center gap-3 border-b border-black pb-2 text-[8px] font-black uppercase tracking-[0.18em] sm:mt-6 sm:text-[9px]"
              >
                Read the story
                <ArrowUpRight
                  size={15}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </button>
            </div>
          </motion.article>
        </div>
      </section>

      {/* LATEST STORIES */}
      <section
        id="latest"
        className="scroll-mt-12 border-t border-black/10 bg-[#f7f7f5] px-4 py-7 sm:px-6 sm:py-9 lg:px-8 lg:py-11"
      >
        <div className="mx-auto max-w-[1440px]">
          <motion.div
            {...animationProps}
            className="flex flex-col justify-between gap-4 lg:flex-row lg:items-end"
          >
            <div>
              <span className="text-[8px] font-black uppercase tracking-[0.22em] text-black/40 sm:text-[9px]">
                Fresh perspectives
              </span>
              <h2 className="mt-2 text-4xl font-black tracking-[-0.07em] sm:text-6xl">
                The Latest
              </h2>
              <p className="mt-2 max-w-md text-xs leading-5 text-black/50 sm:text-sm">
                Explore guides, comparisons and ideas to help you make smarter
                tech decisions
              </p>
            </div>

            <div className="relative w-full lg:max-w-[280px]">
              <Search
                size={15}
                className="absolute left-0 top-1/2 -translate-y-1/2 text-black/40"
              />
              <input
                type="search"
                value={searchQuery}
                onChange={(event) => setSearchQuery(event.target.value)}
                placeholder="Search stories..."
                aria-label="Search blog stories"
                className="w-full border-b border-black/25 bg-transparent py-2.5 pl-7 pr-2 text-xs text-black outline-none transition placeholder:text-black/35 focus:border-black sm:text-sm"
              />
            </div>
          </motion.div>

          {/* CATEGORY FILTERS */}
          <div className="mt-5 flex gap-1.5 overflow-x-auto border-b border-black/10 pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:mt-6">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                aria-pressed={activeCategory === category}
                className={`shrink-0 rounded-full border px-3 py-2 text-[7px] font-black uppercase tracking-[0.1em] transition-all duration-300 sm:px-4 sm:text-[8px] ${
                  activeCategory === category
                    ? "border-black bg-black text-white"
                    : "border-black/15 bg-transparent text-black/55 hover:border-black hover:text-black"
                }`}
              >
                {category}
              </button>
            ))}
          </div>

          {/* ARTICLE GRID */}
          <motion.div
            layout={!reduceMotion}
            className="mt-5 grid grid-cols-1 gap-x-4 gap-y-6 sm:mt-6 sm:grid-cols-2 sm:gap-x-5 sm:gap-y-7 lg:grid-cols-3"
          >
            <AnimatePresence mode="popLayout">
              {displayedArticles.map((article, index) => (
                <motion.article
                  key={article.id}
                  layout={!reduceMotion}
                  initial={reduceMotion ? false : { opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={reduceMotion ? undefined : { opacity: 0, scale: 0.97 }}
                  transition={{
                    duration: reduceMotion ? 0 : 0.3,
                    delay: reduceMotion ? 0 : index * 0.025,
                  }}
                  className="group cursor-pointer"
                  onClick={() => setSelectedArticle(article)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      setSelectedArticle(article);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-label={`Read ${article.title}`}
                >
                  <div className="relative aspect-[5/4] overflow-hidden bg-[#e5e5e2]">
                    <ArticleImage
                      src={article.image}
                      alt={article.title}
                      className="h-full w-full grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
                    />

                    <span className="absolute left-2.5 top-2.5 bg-white px-2.5 py-1.5 text-[7px] font-black uppercase tracking-[0.12em] text-black sm:left-3 sm:top-3 sm:text-[8px]">
                      {article.category}
                    </span>

                    <div className="absolute bottom-2 right-2 flex h-8 w-8 items-center justify-center rounded-full bg-white text-black transition-all duration-300 group-hover:-translate-y-1 group-hover:bg-black group-hover:text-white sm:bottom-3 sm:right-3 sm:h-9 sm:w-9">
                      <ArrowUpRight size={15} />
                    </div>
                  </div>

                  <div className="pt-3 sm:pt-3.5">
                    <div className="flex flex-wrap items-center gap-2 text-[7px] font-bold uppercase tracking-[0.1em] text-black/40 sm:text-[8px]">
                      <span>{article.date}</span>
                      <span className="h-1 w-1 rounded-full bg-black/30" />
                      <span>{article.readTime}</span>
                    </div>

                    <h3 className="mt-2 text-lg font-black leading-[1.12] tracking-[-0.045em] transition-colors group-hover:text-black/55 sm:text-xl">
                      {article.title}
                    </h3>

                    <p className="mt-2 line-clamp-2 text-xs leading-5 text-black/50 sm:text-sm">
                      {article.excerpt}
                    </p>

                    <div className="mt-3 flex items-center justify-between gap-2 border-t border-black/10 pt-3">
                      <span className="text-[7px] font-bold uppercase tracking-[0.1em] text-black/40 sm:text-[8px]">
                        {article.author}
                      </span>
                      <span className="flex shrink-0 items-center gap-1.5 text-[7px] font-black uppercase tracking-[0.1em] sm:text-[8px]">
                        Read more
                        <ArrowRight
                          size={12}
                          className="transition-transform group-hover:translate-x-1"
                        />
                      </span>
                    </div>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>

          {displayedArticles.length === 0 && (
            <div className="py-12 text-center sm:py-16">
              <Search size={25} className="mx-auto text-black/25" />
              <h3 className="mt-3 text-xl font-black tracking-tight">
                No stories found.
              </h3>
              <p className="mt-1.5 text-xs text-black/45">
                Try another search or choose a different category
              </p>
              <button
                onClick={() => {
                  setSearchQuery("");
                  setActiveCategory("All");
                }}
                className="mt-4 border-b border-black pb-1 text-[9px] font-bold uppercase tracking-widest"
              >
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>

      {/* COMPACT BLACK CTA */}
      <section className="bg-black px-4 py-8 text-white sm:px-6 sm:py-11 lg:px-8 lg:py-14">
        <motion.div
          {...animationProps}
          className="mx-auto flex max-w-[1440px] flex-col justify-between gap-5 lg:flex-row lg:items-end"
        >
          <div>
            <span className="flex items-center gap-2 text-[8px] font-bold uppercase tracking-[0.22em] text-white/45 sm:text-[9px]">
              <Sparkles size={12} />
              Your next upgrade starts here
            </span>

            <h2 className="mt-3 text-4xl font-black leading-[0.95] tracking-[-0.07em] sm:text-6xl lg:text-7xl">
              Find your
              <br />
              next favourite.
            </h2>

            <p className="mt-3 max-w-md text-xs leading-5 text-white/50 sm:mt-4 sm:text-sm">
              Done reading? Explore smartphones and discover a device that fits
              your world
            </p>
          </div>

          <a
            href="/buy"
            className="group flex w-fit items-center gap-4 border border-white/30 px-4 py-3 text-[8px] font-black uppercase tracking-[0.16em] transition-all duration-300 hover:bg-white hover:text-black sm:px-5 sm:py-3.5 sm:text-[9px]"
          >
            Explore phones
            <ArrowUpRight
              size={16}
              className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
            />
          </a>
        </motion.div>
      </section>

      {/* FOOTER SEPARATOR */}
      <div className="relative bg-[#f7f7f5] px-4 py-4 sm:px-6 sm:py-5 lg:px-8">
        <div className="mx-auto flex max-w-[1440px] items-center gap-3">
          <span className="h-px flex-1 bg-black/10" />
          <span className="text-[7px] font-bold uppercase tracking-[0.25em] text-black/35 sm:text-[8px]">
            The PhoneBhai Experience
          </span>
          <span className="h-px flex-1 bg-black/10" />
        </div>
      </div>

      {/* ARTICLE READER MODAL */}
      <AnimatePresence>
        {selectedArticle && (
          <motion.div
            className="fixed inset-0 z-[100] flex items-end justify-center bg-black/75 p-0 backdrop-blur-sm sm:items-center sm:p-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedArticle(null)}
          >
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-labelledby="article-modal-title"
              initial={
                reduceMotion ? false : { opacity: 0, y: 25, scale: 0.98 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                reduceMotion ? undefined : { opacity: 0, y: 20, scale: 0.98 }
              }
              transition={{ duration: reduceMotion ? 0 : 0.25 }}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[94dvh] w-full max-w-3xl overflow-y-auto overscroll-contain bg-[#f7f7f5] text-black shadow-2xl sm:max-h-[90dvh]"
            >
              <button
                onClick={() => setSelectedArticle(null)}
                aria-label="Close article"
                className="absolute right-2 top-2 z-10 flex h-8 w-8 items-center justify-center rounded-full bg-white text-black shadow-md transition hover:bg-black hover:text-white sm:right-3 sm:top-3"
              >
                <X size={16} />
              </button>

              <div className="relative h-40 overflow-hidden sm:h-56 md:h-64">
                <ArticleImage
                  src={selectedArticle.image}
                  alt={selectedArticle.title}
                  className="h-full w-full"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/55 to-transparent" />
                <span className="absolute bottom-3 left-3 bg-white px-2.5 py-1.5 text-[7px] font-black uppercase tracking-[0.16em] text-black sm:bottom-4 sm:left-4 sm:text-[8px]">
                  {selectedArticle.category}
                </span>
              </div>

              <div className="px-4 py-5 sm:px-7 sm:py-7 md:px-9">
                <div className="flex flex-wrap items-center gap-3 text-[7px] font-bold uppercase tracking-[0.12em] text-black/40 sm:text-[8px]">
                  <span className="flex items-center gap-1.5">
                    <CalendarDays size={12} />
                    {selectedArticle.date}
                  </span>
                  <span className="flex items-center gap-1.5">
                    <Clock3 size={12} />
                    {selectedArticle.readTime}
                  </span>
                </div>

                <h2
                  id="article-modal-title"
                  className="mt-3 text-2xl font-black leading-[1.05] tracking-[-0.055em] sm:mt-4 sm:text-4xl"
                >
                  {selectedArticle.title}
                </h2>

                <p className="mt-3 border-l-2 border-black pl-3 text-xs font-medium leading-6 text-black/60 sm:mt-4 sm:pl-4 sm:text-sm">
                  {selectedArticle.excerpt}
                </p>

                <div className="mt-5 space-y-4 sm:mt-6 sm:space-y-5">
                  {selectedArticle.content.map((paragraph, index) => (
                    <p
                      key={index}
                      className="text-xs leading-6 text-black/70 sm:text-sm sm:leading-7"
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>

                <div className="mt-6 flex flex-col gap-3 border-t border-black/10 pt-4 sm:mt-8 sm:flex-row sm:items-center sm:justify-between">
                  <span className="text-[7px] font-bold uppercase tracking-[0.13em] text-black/40 sm:text-[8px]">
                    {selectedArticle.author}
                  </span>
                  <button
                    onClick={() => setSelectedArticle(null)}
                    className="flex w-fit items-center gap-2 text-[8px] font-black uppercase tracking-[0.13em] sm:text-[9px]"
                  >
                    Close story
                    <X size={13} />
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </main>
  );
}
