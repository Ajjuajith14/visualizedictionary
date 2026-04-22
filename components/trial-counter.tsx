"use client";

import { useState, useEffect, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Sparkles, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface TrialCounterProps {
  maxSearches?: number;
  onUpgradeClick?: () => void;
  reactCount: number;
}

const STORAGE_KEY = "visual-dictionary-trial";

interface TrialData {
  searchCount: number;
  lastResetDate: string;
}

export function TrialCounter({
  maxSearches = 5,
  onUpgradeClick,
  reactCount,
}: TrialCounterProps) {
  const [isDismissed, setIsDismissed] = useState(false);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsVisible(true), 1500);
    return () => clearTimeout(timer);
  }, []);

  const remainingSearches = Math.max(0, maxSearches - reactCount);
  const percentUsed = (reactCount / maxSearches) * 100;
  const isLow = remainingSearches <= 3;
  const isExhausted = remainingSearches === 0;

  if (isDismissed || !isVisible) return null;

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0, y: 50, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 50, scale: 0.95 }}
        transition={{ duration: 0.3 }}
        className="fixed bottom-6 left-6 z-40"
      >
        <div
          className={cn(
            "bg-card rounded-2xl shadow-xl shadow-black/10 p-5 max-w-xs border",
            isExhausted
              ? "border-destructive/40"
              : isLow
                ? "border-yellow-500/40"
                : "border-border/60",
          )}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-3">
              <div
                className={cn(
                  "h-11 w-11 rounded-xl flex items-center justify-center",
                  isExhausted
                    ? "bg-destructive/10"
                    : isLow
                      ? "bg-yellow-500/10"
                      : "bg-primary/10",
                )}
              >
                <Search
                  className={cn(
                    "h-5 w-5",
                    isExhausted
                      ? "text-destructive"
                      : isLow
                        ? "text-yellow-600"
                        : "text-primary",
                  )}
                />
              </div>

              <div>
                <p className="font-medium text-foreground text-sm">
                  {isExhausted
                    ? "Daily limit reached"
                    : `${remainingSearches} searches left`}
                </p>
                <p className="text-xs text-muted-foreground mt-0.5">
                  {isExhausted
                    ? "Upgrade for unlimited access"
                    : "Free trial resets daily"}
                </p>
              </div>
            </div>
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setIsDismissed(true)}
              className="h-7 w-7 text-muted-foreground hover:text-foreground -mt-1 -mr-1 rounded-lg"
            >
              <X className="h-4 w-4" />
              <span className="sr-only">Dismiss</span>
            </Button>
          </div>

          {/* Progress Bar */}
          <div className="mt-4 mb-4">
            <div className="h-1.5 bg-muted rounded-full overflow-hidden">
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: `${percentUsed}%` }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                className={cn(
                  "h-full rounded-full",
                  isExhausted
                    ? "bg-destructive"
                    : isLow
                      ? "bg-yellow-500"
                      : "bg-primary",
                )}
              />
            </div>
          </div>

          {/* Upgrade Button */}
          {(isLow || isExhausted) && (
            <Button
              onClick={onUpgradeClick}
              size="sm"
              className="w-full bg-primary text-primary-foreground hover:bg-primary/90 gap-2 rounded-xl shadow-sm shadow-primary/20"
            >
              <Sparkles className="h-3.5 w-3.5" />
              Upgrade to Pro
            </Button>
          )}
        </div>
      </motion.div>
    </AnimatePresence>
  );
}

export function useTrialCounter() {
  const incrementSearch = useCallback(() => {
    if (typeof window === "undefined") return 0;
    
    const stored = localStorage.getItem(STORAGE_KEY);
    const today = new Date().toDateString();
    let data: TrialData;

    if (stored) {
      data = JSON.parse(stored);
      if (data.lastResetDate === today) {
        data.searchCount += 1;
      } else {
        data.searchCount = 1;
        data.lastResetDate = today;
      }
    } else {
      data = {
        searchCount: 1,
        lastResetDate: today,
      };
    }

    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    return data.searchCount;
  }, []);

  const getSearchCount = useCallback(() => {
    if (typeof window === "undefined") return 0;

    const stored = localStorage.getItem(STORAGE_KEY);
    const today = new Date().toDateString();

    if (stored) {
      const data: TrialData = JSON.parse(stored);
      if (data.lastResetDate === today) {
        return data.searchCount;
      }
      
      // If it's a new day, reset it
      const newData: TrialData = {
        searchCount: 0,
        lastResetDate: today,
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(newData));
      return 0;
    }
    
    // Initialize if not exists
    const newData: TrialData = {
      searchCount: 0,
      lastResetDate: today,
    };
    localStorage.setItem(STORAGE_KEY, JSON.stringify(newData));
    return 0;
  }, []);

  const canSearch = useCallback((maxSearches: number = 5) => {
    return getSearchCount() < maxSearches;
  }, [getSearchCount]);

  return { incrementSearch, getSearchCount, canSearch };
}
