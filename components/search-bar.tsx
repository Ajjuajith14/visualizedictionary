"use client";

import type React from "react";
import { useState, useEffect, useRef, useCallback } from "react";
import { Search, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandItem,
  CommandList,
} from "@/components/ui/command";
import { toast } from "sonner";
import Fuse from "fuse.js";
import { getResponseTypeLabel, type ResponseType } from "@/lib/promptai";

interface SearchBarProps {
  onSearch: (query: string, responseType?: string) => Promise<void>;
  loading?: boolean;
}

let fuseInstance: Fuse<string> | null = null;
let wordsLoaded = false;

async function loadWordList(): Promise<Fuse<string>> {
  if (fuseInstance) return fuseInstance;

  try {
    const { default: words } = await import("an-array-of-english-words");
    const wordList = Array.isArray(words) ? words : [];

    fuseInstance = new Fuse(wordList, {
      threshold: 0.3,
      distance: 100,
      minMatchCharLength: 2,
      keys: [""],
      includeScore: true,
    });

    wordsLoaded = true;
    return fuseInstance;
  } catch (error) {
    console.error("[v0] Failed to load word list:", error);
    throw error;
  }
}

// quick sample words
const quickWords: {
  word: string;
  language: "EN" | "HI" | "ES";
  responseType: ResponseType;
}[] = [
  { word: "serenity", language: "EN", responseType: "detailed" },
  { word: "wanderlust", language: "EN", responseType: "friendly" },
  { word: "nostalgia", language: "EN", responseType: "learner" },

  { word: "खुशबू", language: "HI", responseType: "friendly" }, // fragrance
  { word: "साहस", language: "HI", responseType: "simple" }, // courage

  { word: "corazón", language: "ES", responseType: "detailed" }, // heart
];

export function SearchBar({ onSearch, loading = false }: SearchBarProps) {
  const [query, setQuery] = useState("");
  const [responseType, setResponseType] = useState<ResponseType>("simple");
  const [suggestions, setSuggestions] = useState<string[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [selectedIndex, setSelectedIndex] = useState(-1);
  const [fuse, setFuse] = useState<Fuse<string> | null>(null);
  const debounceTimerRef = useRef<NodeJS.Timeout | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    loadWordList()
      .then(setFuse)
      .catch(() => {
        console.error("[v0] Autocomplete unavailable");
      });
  }, []);

  const searchSuggestions = useCallback(
    (searchQuery: string) => {
      if (!fuse || !searchQuery || searchQuery.length < 2) {
        setSuggestions([]);
        setIsOpen(false);
        return;
      }

      if (debounceTimerRef.current) {
        clearTimeout(debounceTimerRef.current);
      }

      debounceTimerRef.current = setTimeout(() => {
        const trimmedQuery = searchQuery.trim().toLowerCase();
        const fuzzyResults = fuse.search(trimmedQuery, { limit: 20 });

        const prefixMatches: string[] = [];
        const otherMatches: string[] = [];

        fuzzyResults.forEach((result) => {
          const word = result.item;
          if (word.toLowerCase().startsWith(trimmedQuery)) {
            prefixMatches.push(word);
          } else {
            otherMatches.push(word);
          }
        });

        const combined = [...prefixMatches, ...otherMatches].slice(0, 8);

        setSuggestions(combined);
        setIsOpen(combined.length > 0);
        setSelectedIndex(-1);
      }, 150);
    },
    [fuse]
  );

  const validateWord = (
    word: string
  ): { isValid: boolean; error?: string; description?: string } => {
    if (!word || typeof word !== "string") {
      return {
        isValid: false,
        error: "Please Enter a Word!",
        description: "Type a word to learn about",
      };
    }

    // if (word.includes(" ") || word.trim() !== word) {
    //   return {
    //     isValid: false,
    //     error: "No Spaces Allowed!",
    //     description: "Please enter a single word without spaces",
    //   };
    // }

    if (word.length > 30) {
      return {
        isValid: false,
        error: "Word Too Long!",
        description: `Please enter a word with less than 30 characters (current: ${word.length})`,
      };
    }

    if (word.length < 1) {
      return {
        isValid: false,
        error: "Please Enter a Word!",
        description: "Type a word to learn about",
      };
    }

    const validWordPattern = /^[\p{L}\p{M}ʼ'’-]+$/u;
    if (!validWordPattern.test(word)) {
      return {
        isValid: false,
        error: "Invalid Characters!",
        description:
          "Only valid letters from all languages, hyphens (-), and apostrophes (') are allowed",
      };
    }

    const repeatedCharPattern = /(.)\1{4,}/;
    if (repeatedCharPattern.test(word)) {
      return {
        isValid: false,
        error: "Not a Real Word!",
        description:
          "Please enter a real word without too many repeated characters",
      };
    }

    const commonNonWords = [
      "asdf",
      "qwerty",
      "zxcv",
      "hjkl",
      "test",
      "abc",
      "xyz",
      "aaa",
      "bbb",
      "ccc",
    ];
    if (commonNonWords.includes(word.toLowerCase())) {
      return {
        isValid: false,
        error: "Please Enter a Real Word!",
        description: "Try searching for a common English word",
      };
    }

    return { isValid: true };
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (loading) return;

    const trimmedQuery = query.trim();
    const validation = validateWord(trimmedQuery);

    if (!validation.isValid) {
      toast.error(validation.error!, {
        description: validation.description,
        duration: 4000,
      });

      const inputElement = document.querySelector(
        'input[type="text"]'
      ) as HTMLInputElement;
      if (inputElement) {
        inputElement.style.borderColor = "#ef4444";
        inputElement.style.boxShadow = "0 0 0 3px rgba(239, 68, 68, 0.1)";
        setTimeout(() => {
          inputElement.style.borderColor = "";
          inputElement.style.boxShadow = "";
        }, 2000);
      }

      return;
    }

    setIsOpen(false);
    setSuggestions([]);

    try {
      await onSearch(trimmedQuery, responseType);
    } catch (error) {
      console.error("Search error:", error);
      toast.error("Search Failed!", {
        description: "Something went wrong. Please try again.",
        duration: 4000,
      });
    }
  };

  const selectSuggestion = useCallback(
    (word: string) => {
      setQuery(word);
      setIsOpen(false);
      setSuggestions([]);
      setSelectedIndex(-1);

      const validation = validateWord(word);
      if (validation.isValid) {
        onSearch(word, responseType);
      }
    },
    [onSearch, responseType]
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (!isOpen || suggestions.length === 0) {
      if (e.key === "Enter" && !loading) {
        handleSubmit(e);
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
        if (selectedIndex >= 0 && selectedIndex < suggestions.length) {
          selectSuggestion(suggestions[selectedIndex]);
        } else {
          handleSubmit(e);
        }
        break;
      case "Escape":
        e.preventDefault();
        setIsOpen(false);
        setSuggestions([]);
        setSelectedIndex(-1);
        break;
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value;
    setQuery(value);
    searchSuggestions(value);

    if (value.length > 25) {
      toast.warning("Getting close to character limit!", {
        description: `${30 - value.length} characters remaining`,
        duration: 2000,
      });
    }

    // if (value.includes(" ")) {
    //   toast.error("No Spaces Allowed!", {
    //     description: "Please enter a single word without spaces",
    //     duration: 3000,
    //   });
    // }

    const validWordPattern =
      /^[\u0027\u2019\u02BC\u00AA\u00BA\u01BB\u01C0-\u01C3\u05D0-\u05EA\u0620-\u063F\u0641-\u064A\u066E-\u066F\u0671-\u06D3\u06FA-\u06FF\u0750-\u077F\u08A0-\u08FF\u0900-\u097F\u0980-\u09FF\u0A00-\u0A7F\u0A80-\u0AFF\u0B00-\u0B7F\u0B80-\u0BFF\u0C00-\u0C7F\u0C80-\u0CFF\u0D00-\u0D7F\u0D80-\u0DFF\u0E00-\u0E7F\u0E80-\u0EFF\u0F00-\u0FFF\u1000-\u109F\u10A0-\u10FF\u1200-\u137F\u1380-\u139F\u13A0-\u13FF\u1400-\u167F\u1680-\u169F\u16A0-\u16FF\u1700-\u171F\u1720-\u173F\u1740-\u175F\u1760-\u177F\u1780-\u17FF\u1800-\u18AF\u1E00-\u1EFF\u1F00-\u1FFF\u200C-\u200D\u2C00-\u2C5F\u2C60-\u2C7F\u2D00-\u2D2F\u2D30-\u2D7F\u3000-\u303F\u3040-\u309F\u30A0-\u30FF\u3100-\u312F\u3130-\u318F\u31A0-\u31BF\u3400-\u4DBF\u4E00-\u9FFF\uA000-\uA48F\uA490-\uA4CF\uA500-\uA63F\uA640-\uA69F\uA6A0-\uA6FF\uA720-\uA7FF\uA800-\uA82F\uA840-\uA87F\uA880-\uA8DF\uA8E0-\uA8FF\uA900-\uA92F\uA930-\uA95F\uA960-\uA97F\uA980-\uA9DF\uAA00-\uAA5F\uAA60-\uAA7F\uAA80-\uAADF\uAB00-\uAB2F\uAB30-\uAB6F\uABC0-\uABFF\uAC00-\uD7AF\uD7B0-\uD7FF\uF900-\uFAFF\uFB00-\uFB4F\uFB50-\uFDFF\uFE70-\uFEFF\uFF21-\uFF3A\uFF41-\uFF5A]+$/;
    if (value && !validWordPattern.test(value)) {
      toast.error("Invalid Characters!", {
        description:
          "Only valid letters from all languages, hyphens (-), and apostrophes (') are allowed",
        duration: 3000,
      });
    }
  };

  const handleQuickWordClick = async (item: (typeof quickWords)[number]) => {
    if (loading) return;

    setQuery(item.word);
    setResponseType(item.responseType);

    const validation = validateWord(item.word);
    if (!validation.isValid) {
      toast.error(validation.error!, {
        description: validation.description,
        duration: 3000,
      });
      return;
    }

    try {
      await onSearch(item.word, item.responseType);
    } catch (error) {
      console.error("Quick search error:", error);
      toast.error("Search Failed!", {
        description: "Something went wrong. Please try again.",
        duration: 4000,
      });
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto space-y-4">
      <form onSubmit={handleSubmit} className="flex gap-2">
        <div className="flex-1 relative">
          <Popover open={isOpen} onOpenChange={setIsOpen}>
            <PopoverTrigger asChild>
              <div className="relative">
                <Input
                  ref={inputRef}
                  type="text"
                  placeholder="Enter a word to visualize..."
                  value={query}
                  onChange={handleInputChange}
                  onKeyDown={handleKeyDown}
                  disabled={loading}
                  // ⬇️ bumped sizes to match bigger font
                  className="text-lg sm:text-xl lg:text-2xl py-3.5 sm:py-4 lg:py-5 px-4 sm:px-5 pr-28 transition-all duration-200"
                  maxLength={35}
                  autoComplete="off"
                  role="combobox"
                  aria-autocomplete="list"
                  aria-expanded={isOpen}
                  aria-controls="autocomplete-list"
                />
                <div className="absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none">
                  <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-[10px] sm:text-xs lg:text-sm font-medium bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 border border-blue-200">
                    {getResponseTypeLabel(responseType)}
                  </span>
                </div>
              </div>
            </PopoverTrigger>
            <PopoverContent
              className="w-[var(--radix-popover-trigger-width)] p-0"
              align="start"
              onOpenAutoFocus={(e) => e.preventDefault()}
            >
              <Command>
                <CommandList id="autocomplete-list">
                  <CommandEmpty>No suggestions found</CommandEmpty>
                  <CommandGroup>
                    {suggestions.map((word, index) => (
                      <CommandItem
                        key={word}
                        value={word}
                        onSelect={() => selectSuggestion(word)}
                        className={`cursor-pointer ${
                          index === selectedIndex ? "bg-accent" : ""
                        }`}
                      >
                        {word}
                      </CommandItem>
                    ))}
                  </CommandGroup>
                </CommandList>
              </Command>
            </PopoverContent>
          </Popover>
        </div>

        <Button
          type="submit"
          disabled={loading || !query.trim()}
          // ⬇️ bigger button to match input height
          className="px-6 py-3.5 sm:px-7 sm:py-4 lg:px-8 lg:py-5"
        >
          {loading ? (
            // ⬇️ bigger icon sizes
            <Loader2 className="h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8 animate-spin" />
          ) : (
            <Search className="h-6 w-6 sm:h-7 sm:w-7 lg:h-8 lg:w-8" />
          )}
        </Button>
      </form>

      <div className="flex justify-center">
        <Select
          value={responseType}
          onValueChange={(value) => setResponseType(value as ResponseType)}
        >
          <SelectTrigger className="w-40 sm:w-48 lg:w-56">
            <SelectValue placeholder="Choose explanation style" />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="simple">Simple</SelectItem>
            <SelectItem value="friendly">Kids Friendly</SelectItem>
            <SelectItem value="learner">New Learners</SelectItem>
            <SelectItem value="detailed">Detailed</SelectItem>
          </SelectContent>
        </Select>
      </div>

      <div className="space-y-2">
        <p className="text-center text-xs sm:text-sm lg:text-base text-muted-foreground">
          Or try one of these words to see how Visual Dictionary works:
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          {quickWords.map((item) => (
            <Button
              key={`${item.word}-${item.language}-${item.responseType}`}
              type="button"
              variant="outline"
              size="sm"
              disabled={loading}
              onClick={() => handleQuickWordClick(item)}
              // ⬇️ 2 per row on mobile, bigger text on larger screens
              className="flex items-center gap-2 rounded-full px-3 py-1 text-xs sm:text-sm lg:text-base w-[48%] sm:w-auto justify-center"
            >
              <span className="font-medium capitalize truncate">
                {item.word}
              </span>

              {/* ⬇️ HIDE type pill on mobile, show from sm+ */}
              <span className="hidden sm:inline-flex items-center px-2 py-0.5 rounded-full text-[10px] sm:text-[11px] lg:text-xs font-medium bg-gradient-to-r from-blue-100 to-purple-100 text-blue-700 border border-blue-200">
                {getResponseTypeLabel(item.responseType)}
              </span>

              <span className="text-[10px] sm:text-[11px] lg:text-xs uppercase tracking-wide text-muted-foreground border border-border rounded px-1.5">
                {item.language}
              </span>
            </Button>
          ))}
        </div>
      </div>
    </div>
  );
}
