"use client";

import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

const loadingMessages = [
  { text: "Creating magic for you", icon: "sparkles" },
  { text: "Gathering word wisdom", icon: "book" },
  { text: "Painting your picture", icon: "palette" },
  { text: "Crafting perfect examples", icon: "lightbulb" },
  { text: "Adding pronunciation magic", icon: "volume" },
  { text: "Polishing your learning card", icon: "star" },
  { text: "Almost ready to learn", icon: "rocket" },
  { text: "Final touches of brilliance", icon: "sparkle" },
];

export function LoadingMessages({ className }: { className?: string }) {
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % loadingMessages.length);
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  const currentMessage = loadingMessages[currentIndex];

  return (
    <div className={cn("flex flex-col items-center justify-center py-16", className)}>
      {/* Elegant spinner */}
      <div className="relative mb-8">
        <div className="w-16 h-16 rounded-full border-2 border-primary/20" />
        <div className="absolute inset-0 w-16 h-16 rounded-full border-2 border-transparent border-t-primary animate-spin" />
        <div className="absolute inset-2 w-12 h-12 rounded-full border-2 border-transparent border-b-primary/50 animate-spin" style={{ animationDirection: "reverse", animationDuration: "1.5s" }} />
      </div>

      {/* Message */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="text-center"
        >
          <p className="font-serif text-xl text-foreground">
            {currentMessage.text}
          </p>
        </motion.div>
      </AnimatePresence>

      {/* Progress dots */}
      <div className="flex items-center gap-2 mt-6">
        {loadingMessages.map((_, index) => (
          <div
            key={index}
            className={cn(
              "h-1.5 rounded-full transition-all duration-500",
              index === currentIndex
                ? "w-6 bg-primary"
                : index < currentIndex
                ? "w-1.5 bg-primary/60"
                : "w-1.5 bg-primary/20"
            )}
          />
        ))}
      </div>
    </div>
  );
}
