"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { Search, X, Loader2, ArrowRight } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import Fuse from "fuse.js";
import words from "an-array-of-english-words";

interface SearchBarProps {
  onSearch: (word: string) => void;
  isLoading?: boolean;
  className?: string;
}

const commonWords = words.filter(
  (word) => word.length >= 3 && word.length <= 15 && /^[a-z]+$/.test(word)
);
const fuse = new Fuse(commonWords, {
  threshold: 0.3,
  distance: 100,
  minMatchCharLength: 2,
});

export function SearchBar({
  onSearch,
  isLoading = false,
  className,
}: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const suggestionsRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (query.length < 2) {
      setSuggestions([]);
      return;
    }

    const timer = setTimeout(() => {
      const results = fuse.search(query, { limit: 6 });
      setSuggestions(results.map((r) => r.item));
    }, 150);

    return () => clearTimeout(timer);
  }, [query]);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        suggestionsRef.current &&
        !suggestionsRef.current.contains(event.target as Node) &&
        !inputRef.current?.contains(event.target as Node)
      ) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleSubmit = useCallback(
    (word: string) => {
      if (word.trim()) {
        onSearch(word.trim().toLowerCase());
        setShowSuggestions(false);
        setSelectedIndex(-1);
      }
    },
    [onSearch]
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!showSuggestions || suggestions.length === 0) {
      if (e.key === "Enter") {
        handleSubmit(query);
      }
      return;
    }

    switch (e.key) {
      case "ArrowDown":
        e.preventDefault();
        setSelectedIndex((prev) =>
          prev < suggestions.length - 1 ? prev + 1 : prev
        );
        break;
      case "ArrowUp":
        e.preventDefault();
        setSelectedIndex((prev) => (prev > 0 ? prev - 1 : -1));
        break;
      case "Enter":
        e.preventDefault();
        if (selectedIndex >= 0) {
          setQuery(suggestions[selectedIndex]);
          handleSubmit(suggestions[selectedIndex]);
        } else {
          handleSubmit(query);
        }
        break;
      case "Escape":
        setShowSuggestions(false);
        setSelectedIndex(-1);
        break;
    }
  };

  const clearSearch = () => {
    setQuery("");
    setSuggestions([]);
    setShowSuggestions(false);
    inputRef.current?.focus();
  };

  return (
    <div className={cn("relative w-full max-w-xl", className)}>
      <div className="relative flex items-center group">
        <div className="absolute left-5 text-muted-foreground transition-colors group-focus-within:text-primary">
          {isLoading ? (
            <Loader2 className="h-5 w-5 animate-spin" />
          ) : (
            <Search className="h-5 w-5" />
          )}
        </div>
        <Input
          ref={inputRef}
          type="text"
          placeholder="Search any word..."
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setShowSuggestions(true);
            setSelectedIndex(-1);
          }}
          onFocus={() => query.length >= 2 && setShowSuggestions(true)}
          onKeyDown={handleKeyDown}
          className="h-14 pl-14 pr-28 text-base rounded-2xl border-2 border-border/80 bg-card shadow-sm transition-all duration-300 focus:border-primary focus:shadow-lg focus:shadow-primary/10 placeholder:text-muted-foreground/60"
        />
        <div className="absolute right-2 flex items-center gap-1.5">
          {query && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={clearSearch}
              className="h-8 w-8 text-muted-foreground hover:text-foreground rounded-lg"
            >
              <X className="h-4 w-4" />
              <span className="sr-only">Clear search</span>
            </Button>
          )}
          <Button
            type="button"
            onClick={() => handleSubmit(query)}
            disabled={!query.trim() || isLoading}
            className="h-10 px-5 bg-primary text-primary-foreground hover:bg-primary/90 rounded-xl shadow-sm shadow-primary/20 transition-all duration-300 disabled:opacity-40"
          >
            <span className="hidden sm:inline mr-2">Search</span>
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </div>

      {/* Suggestions Dropdown */}
      {showSuggestions && suggestions.length > 0 && (
        <div
          ref={suggestionsRef}
          className="absolute top-full left-0 right-0 mt-2 bg-card border border-border/80 rounded-xl shadow-xl shadow-black/5 overflow-hidden z-50"
        >
          <ul className="py-2">
            {suggestions.map((suggestion, index) => (
              <li key={suggestion}>
                <button
                  type="button"
                  onClick={() => {
                    setQuery(suggestion);
                    handleSubmit(suggestion);
                  }}
                  className={cn(
                    "w-full px-5 py-3 text-left text-sm transition-colors flex items-center gap-3 group/item",
                    index === selectedIndex
                      ? "bg-primary/8 text-primary"
                      : "hover:bg-muted/60"
                  )}
                >
                  <Search className="h-4 w-4 text-muted-foreground group-hover/item:text-primary transition-colors" />
                  <span className="capitalize font-medium">{suggestion}</span>
                  <ArrowRight className="h-3.5 w-3.5 ml-auto opacity-0 group-hover/item:opacity-100 text-primary transition-opacity" />
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
