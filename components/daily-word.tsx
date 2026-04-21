"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { Sparkles, ArrowRight, Volume2, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface DailyWordData {
  word: string;
  phonetic: string;
  partOfSpeech: string;
  definition: string;
  example: string;
  imageUrl: string;
  audioUrl?: string;
}

const dailyWords: DailyWordData[] = [
  {
    word: "Serendipity",
    phonetic: "/ˌserənˈdipitē/",
    partOfSpeech: "noun",
    definition:
      "The occurrence of events by chance in a happy or beneficial way.",
    example:
      "A fortunate stroke of serendipity brought them together at the conference.",
    imageUrl:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80",
  },
  {
    word: "Ephemeral",
    phonetic: "/əˈfem(ə)rəl/",
    partOfSpeech: "adjective",
    definition: "Lasting for a very short time.",
    example: "The ephemeral beauty of cherry blossoms draws visitors each spring.",
    imageUrl:
      "https://images.unsplash.com/photo-1522383225653-ed111181a951?w=800&q=80",
  },
  {
    word: "Mellifluous",
    phonetic: "/məˈliflo͞oəs/",
    partOfSpeech: "adjective",
    definition: "Sweet or musical; pleasant to hear.",
    example: "Her mellifluous voice captivated the entire audience.",
    imageUrl:
      "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=800&q=80",
  },
  {
    word: "Quintessential",
    phonetic: "/ˌkwintəˈsen(t)SHəl/",
    partOfSpeech: "adjective",
    definition:
      "Representing the most perfect or typical example of a quality or class.",
    example:
      "The small cafe is the quintessential Parisian experience.",
    imageUrl:
      "https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=800&q=80",
  },
  {
    word: "Luminous",
    phonetic: "/ˈlo͞omənəs/",
    partOfSpeech: "adjective",
    definition: "Full of or shedding light; bright or shining.",
    example: "The luminous stars filled the night sky with wonder.",
    imageUrl:
      "https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=800&q=80",
  },
];

interface DailyWordProps {
  onExplore?: (word: string) => void;
}

export function DailyWord({ onExplore }: DailyWordProps) {
  const [dailyWord, setDailyWord] = useState<DailyWordData | null>(null);
  const [imageLoading, setImageLoading] = useState(true);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const today = new Date();
    const dayOfYear = Math.floor(
      (today.getTime() - new Date(today.getFullYear(), 0, 0).getTime()) /
        (1000 * 60 * 60 * 24)
    );
    const wordIndex = dayOfYear % dailyWords.length;
    setDailyWord(dailyWords[wordIndex]);
  }, []);

  const playPronunciation = () => {
    if (dailyWord?.audioUrl) {
      setIsPlaying(true);
      const audio = new Audio(dailyWord.audioUrl);
      audio.onended = () => setIsPlaying(false);
      audio.onerror = () => setIsPlaying(false);
      audio.play();
    } else {
      toast.info("Pronunciation audio not available");
    }
  };

  if (!dailyWord) {
    return (
      <div className="overflow-hidden rounded-2xl border border-border/60 bg-card">
        <div className="aspect-[16/9] md:aspect-[21/9] w-full bg-muted animate-shimmer" />
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
    >
      <div className="overflow-hidden rounded-2xl border border-primary/20 shadow-xl shadow-primary/5 bg-card">
        <div className="relative">
          {/* Badge */}
          <div className="absolute top-5 left-5 z-10">
            <span className="inline-flex items-center gap-1.5 bg-primary text-primary-foreground text-xs font-medium px-3 py-1.5 rounded-full shadow-lg shadow-primary/30">
              <Sparkles className="h-3 w-3" />
              Word of the Day
            </span>
          </div>

          {/* Image */}
          <div className="relative aspect-[16/9] md:aspect-[21/9] w-full bg-muted overflow-hidden">
            {imageLoading && (
              <div className="absolute inset-0 flex items-center justify-center">
                <Loader2 className="h-8 w-8 animate-spin text-muted-foreground" />
              </div>
            )}
            <Image
              src={dailyWord.imageUrl}
              alt={`Visual representation of ${dailyWord.word}`}
              fill
              className={cn(
                "object-cover transition-opacity duration-700",
                imageLoading ? "opacity-0" : "opacity-100"
              )}
              onLoad={() => setImageLoading(false)}
              priority
            />
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/50 to-transparent" />

            {/* Content Overlay */}
            <div className="absolute inset-0 flex items-center">
              <div className="px-6 md:px-10 lg:px-12 max-w-2xl">
                <div className="flex items-center gap-3 mb-3">
                  <h2 className="font-serif text-3xl md:text-5xl lg:text-6xl font-medium text-white">
                    {dailyWord.word}
                  </h2>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={playPronunciation}
                    className="text-white/70 hover:text-white hover:bg-white/10 h-10 w-10 rounded-xl"
                  >
                    <Volume2
                      className={cn("h-5 w-5", isPlaying && "animate-pulse")}
                    />
                    <span className="sr-only">Play pronunciation</span>
                  </Button>
                </div>
                <p className="text-white/60 text-sm md:text-base mb-4">
                  {dailyWord.phonetic} · {dailyWord.partOfSpeech}
                </p>
                <p className="text-white/90 text-base md:text-lg leading-relaxed mb-6 hidden sm:block max-w-xl">
                  {dailyWord.definition}
                </p>
                <Button
                  onClick={() => onExplore?.(dailyWord.word.toLowerCase())}
                  className="group bg-white text-foreground hover:bg-white/95 gap-2 rounded-xl shadow-lg transition-all duration-300 hover:shadow-xl"
                >
                  Explore Word
                  <ArrowRight className="h-4 w-4 group-hover:translate-x-0.5 transition-transform" />
                </Button>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Definition */}
        <div className="p-5 sm:hidden border-t border-border/60">
          <p className="text-muted-foreground text-sm mb-3 leading-relaxed">
            {dailyWord.definition}
          </p>
          <p className="text-sm italic text-muted-foreground/70 leading-relaxed">
            &ldquo;{dailyWord.example}&rdquo;
          </p>
        </div>
      </div>
    </motion.div>
  );
}
