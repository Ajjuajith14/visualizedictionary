"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { BookmarkPlus, Share2, ExternalLink, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

export interface WordData {
  word: string;
  pronunciation: string;
  partOfSpeech: string;
  definition: string;
  trueMeaningNote: string;
  simpleExplanation: string;
  realWorldScenario: string;
  examples: string[];
  imagePrompt: string;
  image_url?: string | null;
}

interface WordResultProps {
  data: WordData;
  imageUrl?: string;
  onWordClick?: (word: string) => void;
}

export function WordResult({ data, imageUrl, onWordClick }: WordResultProps) {
  const [imageLoading, setImageLoading] = useState(true);
  const [imageError, setImageError] = useState(false);

  const handleShare = async () => {
    try {
      await navigator.share({
        title: `Definition of "${data.word}"`,
        text: `Learn the meaning of "${data.word}" on Visual Dictionary`,
        url: window.location.href,
      });
    } catch {
      await navigator.clipboard.writeText(window.location.href);
      toast.success("Link copied to clipboard");
    }
  };

  const handleBookmark = () => {
    toast.success(`"${data.word}" added to your saved words`);
  };

  const phonetic = data.pronunciation;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="w-full max-w-4xl mx-auto"
    >
      <div className="overflow-hidden rounded-2xl bg-card border border-border/60 shadow-xl shadow-black/5">
        <div className="p-6 md:p-8">
          {/* Header Section - Always at the top */}
          <div className="mb-8 flex flex-col md:flex-row md:items-end md:justify-between gap-4">
            <div>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-medium text-foreground capitalize">
                {data.word}
              </h1>
              {phonetic && (
                <p className="text-muted-foreground text-lg mt-2 font-medium">
                  {phonetic}
                </p>
              )}
            </div>
            <div className="flex items-center gap-2">
              <Badge className="bg-primary/10 text-primary font-medium border-0 rounded-lg px-3 py-1 text-sm">
                {data.partOfSpeech}
              </Badge>
            </div>
          </div>

          <div className="space-y-8">
            {/* Top Action Buttons */}
            <div className="flex flex-wrap items-center gap-2">
              <Button
                variant="outline"
                size="sm"
                onClick={handleBookmark}
                className="gap-2 rounded-xl border-border/80 hover:border-primary/40 hover:bg-primary/5 transition-all"
              >
                <BookmarkPlus className="h-4 w-4" />
                Save word
              </Button>
              <Button
                variant="outline"
                size="sm"
                onClick={handleShare}
                className="gap-2 rounded-xl border-border/80 hover:border-primary/40 hover:bg-primary/5 transition-all"
              >
                <Share2 className="h-4 w-4" />
                Share definition
              </Button>
            </div>

            {/* Definition Section */}
            <div className="space-y-6">
              <div className="p-6 rounded-2xl bg-primary/5 border border-primary/10">
                <h3 className="text-sm font-semibold text-primary uppercase tracking-wider mb-2">
                  Primary Meaning
                </h3>
                <p className="text-xl md:text-2xl font-serif text-foreground leading-snug">
                  {data.definition}
                </p>
              </div>

              {/* Simple & True Meaning */}
              <div className="grid md:grid-cols-2 gap-4">
                <div className="p-5 rounded-xl border border-border/60 bg-muted/30">
                  <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-3">
                    Simple Breakdown
                  </h4>
                  <p className="text-sm text-foreground leading-relaxed">
                    {data.simpleExplanation}
                  </p>
                </div>
                <div className="p-5 rounded-xl border border-border/60 bg-muted/30">
                  <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-3">
                    Professional Usage
                  </h4>
                  <p className="text-sm text-foreground leading-relaxed">
                    {data.trueMeaningNote}
                  </p>
                </div>
              </div>

              {/* Examples */}
              <div className="space-y-4">
                <h4 className="text-sm font-semibold text-foreground flex items-center gap-2">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                  Real-world Usage Examples
                </h4>
                <div className="space-y-3">
                  {data.examples.map((example, i) => (
                    <div
                      key={i}
                      className="pl-4 border-l-2 border-primary/20 py-1"
                    >
                      <p className="text-foreground italic">
                        &ldquo;{example}&rdquo;
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Visual Context Text */}
              <div className="pt-2">
                <h4 className="text-sm font-semibold text-foreground mb-3 flex items-center gap-2">
                  <ExternalLink className="h-4 w-4 text-primary" />
                  Visual Representation Context
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed bg-muted/20 p-4 rounded-xl border border-border/40">
                  {data.realWorldScenario}
                </p>
              </div>

              {/* Image Section - Balanced ratio for desktop */}
              <div className="mt-6 md:mt-8">
                {imageUrl && !imageError ? (
                  <div className="relative w-full h-[220px] sm:h-[260px] md:h-[320px] lg:h-[400px] bg-muted rounded-xl md:rounded-2xl overflow-hidden shadow-inner">
                    {imageLoading && (
                      <div className="absolute inset-0 flex items-center justify-center bg-muted">
                        <Loader2 className="h-6 w-6 md:h-8 md:w-8 animate-spin text-muted-foreground" />
                      </div>
                    )}

                    <Image
                      src={imageUrl}
                      alt={`Visual representation of ${data.word}`}
                      fill
                      className={cn(
                        "object-cover transition-opacity duration-500 md:duration-700",
                        imageLoading ? "opacity-0" : "opacity-100",
                      )}
                      onLoad={() => setImageLoading(false)}
                      onError={() => {
                        setImageLoading(false);
                        setImageError(true);
                      }}
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  </div>
                ) : (
                  !imageUrl && (
                    <div className="flex flex-col items-center justify-center p-8 md:p-12 bg-muted/20 rounded-xl md:rounded-2xl border-2 border-dashed border-border/40 text-center">
                      <Loader2 className="h-6 w-6 md:h-8 md:w-8 animate-spin text-primary/40 mb-2 md:mb-3" />
                      <p className="text-xs md:text-sm text-muted-foreground">
                        Generating visual representation...
                      </p>
                    </div>
                  )
                )}

                {imageError && (
                  <div className="flex items-center justify-center p-8 md:p-12 bg-muted/20 rounded-xl md:rounded-2xl border-2 border-dashed border-destructive/20 text-center">
                    <p className="text-xs md:text-sm text-destructive/60">
                      Failed to load visual representation.
                    </p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  );
}
