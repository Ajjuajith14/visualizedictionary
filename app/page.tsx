"use client";

import { useState, useCallback, useRef, useEffect } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { BookOpen, Lightbulb, Image as ImageIcon, Volume2, ArrowRight } from "lucide-react";
import { Navbar } from "@/components/navbar";
import { SearchBar } from "@/components/search-bar";
import { WordResult, WordData } from "@/components/word-result";
import { LoadingMessages } from "@/components/loading-messages";
import { DailyWord } from "@/components/daily-word";
import { StudentTestimonialsCarousel } from "@/components/student-testimonials-carousel";
import { FeedbackModal, FeedbackButton } from "@/components/feedback-modal";
import { TrialCounter, useTrialCounter } from "@/components/trial-counter";
import { UpgradeModal } from "@/components/upgrade-modal";
import { toast } from "sonner";
import { getOrCreateUid } from "@/lib/client-uid";
import Footer from "@/components/footer";

const features = [
  {
    icon: <ImageIcon className="h-5 w-5" />,
    title: "Visual Learning",
    description: "Curated images for every word",
  },
  {
    icon: <Volume2 className="h-5 w-5" />,
    title: "Pronunciation",
    description: "Native audio for clarity",
  },
  {
    icon: <BookOpen className="h-5 w-5" />,
    title: "Definitions",
    description: "Complete meanings & examples",
  },
  {
    icon: <Lightbulb className="h-5 w-5" />,
    title: "Smart Discovery",
    description: "Related words & synonyms",
  },
];

export default function HomePage() {
  const [wordData, setWordData] = useState<WordData | null>(null);
  const [wordImage, setWordImage] = useState<string | undefined>(undefined);
  const [isLoading, setIsLoading] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const [hasSearched, setHasSearched] = useState(false);
  
  const resultsRef = useRef<HTMLDivElement>(null);
  const { incrementSearch, canSearch, getSearchCount } = useTrialCounter();
  const [reactCount, setReactCount] = useState(0);

  // Initialize count on mount
  useEffect(() => {
    setReactCount(getSearchCount());
  }, [getSearchCount]);

  // Scroll to results when they are ready
  useEffect(() => {
    if ((wordData || isLoading) && hasSearched && resultsRef.current) {
      resultsRef.current.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }, [wordData, isLoading, hasSearched]);



  const handleSearch = useCallback(async (word: string) => {
    if (!canSearch(5)) {
      setShowUpgradeModal(true);
      toast.error("Daily search limit reached. Upgrade for unlimited access!");
      return;
    }

    setIsLoading(true);
    setHasSearched(true);
    setWordData(null);
    setWordImage(undefined);

    try {
      // 1. Get word definition from OpenAI
      const searchResponse = await fetch("/api/search", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "x-user-id": getOrCreateUid()
        },
        body: JSON.stringify({ word, responseType: "friendly" }),
      });

      if (!searchResponse.ok) {
        const errorData = await searchResponse.json();
        throw new Error(errorData.error || "Search failed");
      }

      const data = await searchResponse.json();
      setWordData(data);
      const newCount = incrementSearch();
      setReactCount(newCount);
      
      // Stop "Global Loading" once we have the definition
      // This allows WordResult to show the definition while the image is still being generated
      setIsLoading(false);

      // 2. Generate image using the prompt from OpenAI (background process)
      if (data.imagePrompt) {
        const controller = new AbortController();
        const timeoutId = setTimeout(() => controller.abort(), 10000); 

        try {
          const imageResponse = await fetch("/api/generate-image", {
            method: "POST",
            headers: { 
              "Content-Type": "application/json",
              "x-user-id": getOrCreateUid()
            },
            body: JSON.stringify({
              word,
              imagePrompt: data.imagePrompt,
              responseType: "friendly",
            }),
            signal: controller.signal,
          });

          clearTimeout(timeoutId);

          if (imageResponse.ok) {
            const imageData = await imageResponse.json();
            if (imageData.image_url) {
              setWordImage(imageData.image_url);
            } else {
              setWordImage("https://images.unsplash.com/photo-1546776310-eef45dd6d63c?w=1200&q=80");
            }
          } else {
            throw new Error("Image generation failed");
          }
        } catch (imageError) {
          console.error("Image generation error:", imageError);
          clearTimeout(timeoutId);
          setWordImage("https://images.unsplash.com/photo-1546776310-eef45dd6d63c?w=1200&q=80");
          if (imageError instanceof Error && imageError.name === 'AbortError') {
            toast.message("Visual generation took too long", {
              description: "Showing a default image instead"
            });
          }
        }
      }
    } catch (error) {
      console.error("Search error:", error);
      toast.error(error instanceof Error ? error.message : "Something went wrong. Please try again.");
      setIsLoading(false);
    }
  }, [canSearch, incrementSearch]);

  const handleWordClick = useCallback((word: string) => {
    handleSearch(word);
  }, [handleSearch]);

  return (
    <div className="min-h-screen bg-background">
      <Navbar onUpgradeClick={() => setShowUpgradeModal(true)} />

      <main>
        {/* Hero Section */}
        <section className="relative pt-20 pb-24 md:pt-28 md:pb-32">
          <div className="container mx-auto px-6 lg:px-8">
            {/* Hero Content */}
            <div className="text-center max-w-3xl mx-auto mb-14">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6 }}
              >
                <span className="inline-block text-sm font-medium text-primary tracking-wide uppercase mb-4">
                  Visual Dictionary
                </span>
                <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium text-foreground mb-6 leading-tight text-balance">
                  Learn Words Through{" "}
                  <span className="text-primary relative">
                    Visual Experience
                    <svg className="absolute -bottom-2 left-0 w-full h-3 text-primary/20" viewBox="0 0 200 12" preserveAspectRatio="none">
                      <path d="M0,8 Q50,0 100,8 T200,8" fill="none" stroke="currentColor" strokeWidth="3" />
                    </svg>
                  </span>
                </h1>
                <p className="text-lg md:text-xl text-muted-foreground leading-relaxed text-pretty max-w-2xl mx-auto">
                  Master vocabulary effortlessly with curated images, complete definitions, 
                  and native pronunciations.
                </p>
              </motion.div>
            </div>

            {/* Search Bar */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.15 }}
              className="flex justify-center mb-16"
            >
              <SearchBar onSearch={handleSearch} isLoading={isLoading} />
            </motion.div>

            {/* Feature Cards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.25 }}
              className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6 max-w-4xl mx-auto"
            >
              {features.map((feature, index) => (
                <motion.div
                  key={feature.title}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.4, delay: 0.3 + index * 0.08 }}
                  className="group relative"
                >
                  <div className="p-5 rounded-2xl bg-card border border-border/60 hover:border-primary/30 hover:shadow-lg hover:shadow-primary/5 transition-all duration-300">
                    <div className="h-11 w-11 rounded-xl bg-primary/8 text-primary flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-all duration-300">
                      {feature.icon}
                    </div>
                    <h3 className="font-medium text-foreground text-sm mb-1.5">
                      {feature.title}
                    </h3>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      {feature.description}
                    </p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>
        </section>

        {/* Search Results */}
        <AnimatePresence mode="wait">
          {(isLoading || wordData) && (
            <motion.section
              ref={resultsRef}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="py-12 md:py-16 bg-card border-y border-border/60 scroll-mt-20"
            >
              <div className="container mx-auto px-6 lg:px-8">
                {isLoading ? (
                  <LoadingMessages />
                ) : (
                  wordData && (
                    <WordResult
                      data={wordData}
                      imageUrl={wordImage}
                      onWordClick={handleWordClick}
                    />
                  )
                )}
              </div>
            </motion.section>
          )}
        </AnimatePresence>

        {/* Daily Word Section */}
        {!hasSearched && (
          <section className="py-16 md:py-20">
            <div className="container mx-auto px-6 lg:px-8">
              <DailyWord onExplore={handleWordClick} />
            </div>
          </section>
        )}

        {/* Testimonials */}
        <StudentTestimonialsCarousel />

        {/* CTA Section */}
        <section className="py-20 md:py-28 bg-card border-t border-border/60">
          <div className="container mx-auto px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center">
              <span className="inline-block text-sm font-medium text-primary tracking-wide uppercase mb-4">
                Start Learning
              </span>
              <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium text-foreground mb-6 text-balance">
                Ready to Expand Your Vocabulary?
              </h2>
              <p className="text-muted-foreground text-lg mb-10 max-w-xl mx-auto leading-relaxed">
                Join thousands of learners mastering new words every day 
                with Visual Dictionary.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <button
                  onClick={() => document.querySelector("input")?.focus()}
                  className="group inline-flex items-center gap-2 px-8 py-4 bg-primary text-primary-foreground rounded-xl font-medium hover:bg-primary/90 transition-all duration-300 shadow-lg shadow-primary/20 hover:shadow-xl hover:shadow-primary/30 hover:-translate-y-0.5"
                >
                  Start Searching
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-1 transition-transform" />
                </button>
                <button
                  onClick={() => setShowUpgradeModal(true)}
                  className="inline-flex items-center gap-2 px-8 py-4 bg-transparent border-2 border-border text-foreground rounded-xl font-medium hover:border-primary/40 hover:bg-primary/5 transition-all duration-300"
                >
                  View Pro Features
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* Footer */}
        <Footer />
      </main>

      {/* Trial Counter */}
      <TrialCounter onUpgradeClick={() => setShowUpgradeModal(true)} reactCount={reactCount} />

      {/* Feedback Button */}
      <FeedbackButton onClick={() => setShowFeedbackModal(true)} />

      {/* Modals */}
      <UpgradeModal
        isOpen={showUpgradeModal}
        onClose={() => setShowUpgradeModal(false)}
      />
      <FeedbackModal
        isOpen={showFeedbackModal}
        onClose={() => setShowFeedbackModal(false)}
        wordContext={wordData?.word}
      />
    </div>
  );
}
