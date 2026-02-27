"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Mascot } from "@/components/ui/mascot";
import { SearchBar } from "@/components/search-bar";
import { WordResult } from "@/components/word-result";
import { DailyWord } from "@/components/daily-word";
import { TrialCounter } from "@/components/trial-counter";
import { UpgradeModal } from "@/components/upgrade-modal";
import { Navbar } from "@/components/navbar";
import { useAuth } from "@/lib/auth-context";
import {
  Brain,
  Palette,
  Zap,
  ArrowRight,
  BookOpen,
  Star,
  GraduationCap,
  Award,
  Heart,
  AlertCircle,
} from "lucide-react";
import { toast } from "sonner";
import type { WordResponse } from "@/lib/types";
import { FeedbackModal } from "@/components/feedback-modal";
import { StudentTestimonialsCarousel } from "@/components/student-testimonials-carousel";

export default function HomePage() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [searchResult, setSearchResult] = useState<WordResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [imageLoading, setImageLoading] = useState(false);
  const [showUpgradeModal, setShowUpgradeModal] = useState(false);
  const { user, profile, refreshProfile, error: authError } = useAuth();
  const [showFeedbackModal, setShowFeedbackModal] = useState(false);
  const year = new Date().getFullYear();

  useEffect(() => {
    const timer = setTimeout(() => setIsLoaded(true), 100);
    return () => clearTimeout(timer);
  }, []);

  const handleSearch = async (word: string, responseType = "friendly") => {
    // At this point, validation has already been done in SearchBar component
    setLoading(true);
    setImageLoading(true);
    setSearchResult(null);

    try {
      // Start the search API call
      const searchResponse = await fetch("/api/search", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ word, responseType }),
      });

      const data = await searchResponse.json();

      // Handle any remaining server-side errors (like word not found in dictionary)
      if (!searchResponse.ok) {
        let toastMessage = "An error occurred";
        let toastDescription = "Please try again";

        switch (data.type) {
          case "WORD_NOT_FOUND":
            toastMessage = "Word Not Found! 🔍";
            toastDescription =
              "This word wasn't found in our dictionary. Check the spelling?";
            break;
          case "INVALID_WORD":
            toastMessage = "Invalid Word! ⚠️";
            toastDescription =
              "This doesn't appear to be a real word. Try a different one?";
            break;
          case "API_ERROR":
            toastMessage = "Service Temporarily Unavailable! 🔧";
            toastDescription = "Please try again in a moment";
            break;
          default:
            toastMessage = data.error || "Something went wrong";
            toastDescription = "Please try again with a different word";
        }

        // Show toast for server-side errors
        toast.error(toastMessage, {
          description: toastDescription,
          duration: 3000,
        });

        // Reset the search state
        setLoading(false);
        setImageLoading(false);
        setSearchResult(null);
        return;
      }

      if (data.error) {
        throw new Error(data.error);
      }

      // Show the word definition immediately
      setSearchResult(data);
      setLoading(false);

      toast.success(`Found definition for "${word}"! 🎉`, {
        description: "Creating your visual... 🎨",
        duration: 2000,
      });

      // Now generate the image asynchronously
      if (data.imagePrompt) {
        try {
          const imageResponse = await fetch("/api/generate-image", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({
              imagePrompt: data.imagePrompt,
              word: word,
            }),
          });
          if (imageResponse.ok) {
            const imageData = await imageResponse.json();
            // Update the result with the generated image
            setSearchResult((prev) =>
              prev ? { ...prev, image_url: imageData.image_url } : null
            );
            toast.success("Visual masterpiece ready! 🎨✨", {
              duration: 2000,
            });
          } else {
            toast.info(
              "Definition ready! Visual couldn't be generated this time. 🖼️",
              {
                duration: 2000,
              }
            );
          }
        } catch (imageError) {
          // Image generation failed, but we still have the definition
          toast.info(
            "Definition ready! Visual couldn't be generated this time. 🖼️",
            {
              duration: 2000,
            }
          );
        } finally {
          setImageLoading(false);
        }
      } else {
        setImageLoading(false);
      }
    } catch (error: any) {
      console.error("Search error:", error);
      const errorMessage =
        error instanceof Error ? error.message : "An error occurred";

      toast.error("Search Failed! 💥", {
        description: errorMessage,
        duration: 3000,
      });

      setSearchResult(null);
      setLoading(false);
      setImageLoading(false);
    }
  };

  const handleUpgrade = async (plan: "monthly" | "yearly") => {
    try {
      const response = await fetch("/api/upgrade", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId: profile?.id,
          plan,
        }),
      });

      if (response.ok) {
        toast.success("Upgrade successful! 🎉", {
          description: `Welcome to the ${plan} plan!`,
          duration: 2000,
        });
        setShowUpgradeModal(false);
        if (user) {
          await refreshProfile();
        }
      }
    } catch (error) {
      toast.error("Upgrade failed 😞", {
        description: "Please try again later",
        duration: 2000,
      });
    }
  };

  const showConfigError = authError && authError.includes("Supabase");

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-purple-50">
      <Navbar />

      {showConfigError && (
        <div className="bg-amber-50 border-b border-amber-200 px-4 py-2.5">
          <div className="container mx-auto">
            <div className="flex items-center gap-2 text-amber-900 text-sm">
              <AlertCircle className="w-4 h-4 flex-shrink-0" />
              <span className="font-medium">
                Database not configured - some features may be limited.{" "}
                <Link href="/debug" className="underline hover:no-underline font-semibold">
                  Check configuration
                </Link>
              </span>
            </div>
          </div>
        </div>
      )}

      <main
        className={`transition-all duration-1000 ${
          isLoaded ? "animate-fade-in" : "opacity-0"
        }`}
      >
        <div className="container mx-auto px-4 py-12 md:py-20">
          <div className="text-center space-y-8 md:space-y-10 max-w-5xl mx-auto">
            {/* Hero Content */}
            <div className="space-y-6 md:space-y-8">
              <div className="flex justify-center items-center gap-4 sm:gap-5 md:gap-6">
                <div className="text-5xl sm:text-6xl md:text-7xl animate-pulse-slow">
                  📚
                </div>
                <div className="text-5xl sm:text-6xl md:text-7xl animate-bounce-gentle">
                  🤖
                </div>
                <div className="text-5xl sm:text-6xl md:text-7xl animate-pulse-slow">
                  🎨
                </div>
              </div>

              <div className="space-y-4 md:space-y-6">
                <h1 className="text-4xl sm:text-5xl md:text-7xl font-bold leading-tight tracking-tight">
                  Learn Words with{" "}
                  <span className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                    AI Magic
                  </span>
                </h1>

                <p className="text-lg sm:text-xl md:text-2xl text-slate-600 max-w-3xl mx-auto leading-relaxed">
                  Turn every word into a visual adventure. Our AI creates beautiful visuals and detailed explanations that make learning fun and comprehensive.
                </p>
              </div>

              <div className="flex flex-wrap justify-center items-center gap-4 sm:gap-6 md:gap-8 text-sm text-slate-600 pt-2">
                <div className="flex items-center gap-2 whitespace-nowrap">
                  <GraduationCap className="w-5 h-5 text-blue-600 flex-shrink-0" />
                  <span className="font-medium">Expert-Verified</span>
                </div>
                <div className="hidden sm:flex items-center text-slate-300">•</div>
                <div className="flex items-center gap-2 whitespace-nowrap">
                  <Award className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                  <span className="font-medium">Dictionary-Accurate</span>
                </div>
                <div className="hidden sm:flex items-center text-slate-300">•</div>
                <div className="flex items-center gap-2 whitespace-nowrap">
                  <Heart className="w-5 h-5 text-red-500 flex-shrink-0" />
                  <span className="font-medium">Child-Friendly</span>
                </div>
              </div>
            </div>

            <div className="space-y-6 max-w-2xl mx-auto pt-4">
              <SearchBar onSearch={handleSearch} loading={loading} />
              <div className="flex justify-center">
                <TrialCounter />
              </div>
            </div>

            {(loading || searchResult) && (
              <div className="pt-8">
                <WordResult
                  result={searchResult}
                  loading={loading}
                  imageLoading={imageLoading}
                />
              </div>
            )}

            {!loading && !searchResult && (
              <div className="pt-4">
                <DailyWord />
              </div>
            )}
          </div>
        </div>

        {/* Feature Cards Section */}
        <section className="py-20 bg-white/40 border-y border-slate-200/50">
          <div className="container mx-auto px-4">
            <div className="max-w-5xl mx-auto">
              <div className="text-center space-y-3 mb-14">
                <h2 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight">
                  Why Choose Visualize Dictionary?
                </h2>
                <p className="text-lg text-slate-600 max-w-2xl mx-auto">
                  Advanced AI technology meets expert educational content
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
                <Card className="border border-slate-200/80 bg-gradient-to-br from-blue-50 to-blue-50/50 rounded-2xl hover:shadow-lg hover:border-blue-300 transition-all duration-300 group">
                  <CardHeader className="text-center p-8 space-y-5">
                    <div className="flex justify-center">
                      <div className="p-3 bg-blue-100 rounded-xl group-hover:scale-110 transition-transform duration-300">
                        <Brain className="w-7 h-7 text-blue-600" />
                      </div>
                    </div>
                    <CardTitle className="text-xl text-slate-900">
                      Smart AI Brain
                    </CardTitle>
                    <CardDescription className="text-base text-slate-600 leading-relaxed">
                      Our AI creates comprehensive learning cards with pronunciations, definitions, examples, and real-world scenarios
                    </CardDescription>
                  </CardHeader>
                </Card>

                <Card className="border border-slate-200/80 bg-gradient-to-br from-purple-50 to-purple-50/50 rounded-2xl hover:shadow-lg hover:border-purple-300 transition-all duration-300 group">
                  <CardHeader className="text-center p-8 space-y-5">
                    <div className="flex justify-center">
                      <div className="p-3 bg-purple-100 rounded-xl group-hover:scale-110 transition-transform duration-300">
                        <Palette className="w-7 h-7 text-purple-600" />
                      </div>
                    </div>
                    <CardTitle className="text-xl text-slate-900">
                      Beautiful Illustrations
                    </CardTitle>
                    <CardDescription className="text-base text-slate-600 leading-relaxed">
                      Custom-generated, colorful illustrations that help visualize and remember word meanings better
                    </CardDescription>
                  </CardHeader>
                </Card>

                <Card className="border border-slate-200/80 bg-gradient-to-br from-pink-50 to-pink-50/50 rounded-2xl hover:shadow-lg hover:border-pink-300 transition-all duration-300 group">
                  <CardHeader className="text-center p-8 space-y-5">
                    <div className="flex justify-center">
                      <div className="p-3 bg-pink-100 rounded-xl group-hover:scale-110 transition-transform duration-300">
                        <Zap className="w-7 h-7 text-pink-600" />
                      </div>
                    </div>
                    <CardTitle className="text-xl text-slate-900">
                      Instant Learning
                    </CardTitle>
                    <CardDescription className="text-base text-slate-600 leading-relaxed">
                      Get comprehensive explanations, pronunciations, and visual aids in seconds
                    </CardDescription>
                  </CardHeader>
                </Card>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-gradient-to-b from-transparent via-slate-50/50 to-white/30">
          <div className="container mx-auto px-4">
            <div className="text-center space-y-8 max-w-3xl mx-auto">
              <div className="space-y-4">
                <h2 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight">
                  Ready to Start Learning?
                </h2>
                <p className="text-lg text-slate-600 leading-relaxed">
                  Join thousands of students expanding their vocabulary with AI-powered visual learning
                </p>
              </div>

              <div className="flex flex-col sm:flex-row gap-4 justify-center pt-2">
                <Button
                  onClick={() => setShowFeedbackModal(true)}
                  size="lg"
                  className="px-8 py-6 text-base font-semibold bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white rounded-xl shadow-md hover:shadow-lg transition-all duration-300"
                >
                  Share Your Experience
                  <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
                <Button
                  asChild
                  variant="outline"
                  size="lg"
                  className="px-8 py-6 text-base font-semibold border-2 border-slate-300 text-slate-900 hover:bg-slate-100 rounded-xl transition-all duration-300"
                >
                  <Link href="/pricing">View Pricing</Link>
                </Button>
              </div>

              <div className="flex flex-col sm:flex-row justify-center items-center gap-3 sm:gap-6 text-sm text-slate-600 pt-4">
                <span className="flex items-center gap-2">
                  <span className="text-green-600 font-bold">✓</span>
                  Comprehensive definitions
                </span>
                <span className="hidden sm:inline text-slate-300">•</span>
                <span className="flex items-center gap-2">
                  <span className="text-green-600 font-bold">✓</span>
                  Visual learning aids
                </span>
                <span className="hidden sm:inline text-slate-300">•</span>
                <span className="flex items-center gap-2">
                  <span className="text-green-600 font-bold">✓</span>
                  Expert-verified
                </span>
              </div>
            </div>
          </div>
        </section>

        {/* Educational Trust & Quality Section */}
        {/* <section className="py-16 bg-white/50">
          <div className="container mx-auto px-4">
            <div className="max-w-6xl mx-auto">
              <div className="text-center mb-12">
                <h2 className="text-3xl font-bold font-playful text-gray-800 mb-4">Trusted Educational Content 📖</h2>
                <p className="text-lg text-gray-600 font-playful">
                  Quality learning materials designed by education experts
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-8">
                <Card className="text-center p-6 rounded-2xl border-2 border-green-200 bg-green-50 cursor-pointer">
                  <GraduationCap className="w-12 h-12 mx-auto mb-4 text-green-600" />
                  <h3 className="text-lg font-bold font-playful text-green-700 mb-2">Expert-Verified Definitions</h3>
                  <p className="text-green-600 font-playful">
                    All definitions are cross-referenced with trusted dictionaries like Oxford and Merriam-Webster
                  </p>
                </Card>

                <Card className="text-center p-6 rounded-2xl border-2 border-blue-200 bg-blue-50 cursor-pointer">
                  <BookOpen className="w-12 h-12 mx-auto mb-4 text-blue-600" />
                  <h3 className="text-lg font-bold font-playful text-blue-700 mb-2">Age-Appropriate Content</h3>
                  <p className="text-blue-600 font-playful">
                    Carefully crafted explanations suitable for learners aged 6-18, with proper educational context
                  </p>
                </Card>

                <Card className="text-center p-6 rounded-2xl border-2 border-purple-200 bg-purple-50 cursor-pointer">
                  <Star className="w-12 h-12 mx-auto mb-4 text-purple-600" />
                  <h3 className="text-lg font-bold font-playful text-purple-700 mb-2">Comprehensive Learning</h3>
                  <p className="text-purple-600 font-playful">
                    Each word includes pronunciation, part of speech, examples, and real-world applications
                  </p>
                </Card>
              </div>
            </div>
          </div>
        </section> */}

        {/* Student Testimonials Section */}
        <section className="py-20 bg-gradient-to-b from-white/50 to-slate-50">
          <StudentTestimonialsCarousel />
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-slate-900 border-t border-slate-800 py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-6xl mx-auto">
            <div className="grid md:grid-cols-4 gap-12 mb-12 pb-12 border-b border-slate-800">
              <div className="space-y-3">
                <div className="flex items-center gap-2">
                  <Mascot className="text-3xl" />
                  <span className="text-lg font-bold text-white">
                    Visualize Dictionary
                  </span>
                </div>
                <p className="text-slate-400 text-sm leading-relaxed">
                  Making vocabulary learning magical with AI technology for students worldwide.
                </p>
              </div>

              <div className="space-y-4">
                <h4 className="font-semibold text-white text-sm uppercase tracking-wide">
                  Product
                </h4>
                <div className="space-y-2.5">
                  <Link
                    href="/learn"
                    className="block text-slate-400 hover:text-blue-400 text-sm transition-colors duration-200"
                  >
                    Learn
                  </Link>
                  <Link
                    href="/example"
                    className="block text-slate-400 hover:text-blue-400 text-sm transition-colors duration-200"
                  >
                    Example
                  </Link>
                  <Link
                    href="/pricing"
                    className="block text-slate-400 hover:text-blue-400 text-sm transition-colors duration-200"
                  >
                    Pricing
                  </Link>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-semibold text-white text-sm uppercase tracking-wide">
                  Support
                </h4>
                <div className="space-y-2.5">
                  <Link
                    href="/about"
                    className="block text-slate-400 hover:text-blue-400 text-sm transition-colors duration-200"
                  >
                    About Us
                  </Link>
                  <Link
                    href="/contact"
                    className="block text-slate-400 hover:text-blue-400 text-sm transition-colors duration-200"
                  >
                    Contact Us
                  </Link>
                </div>
              </div>

              <div className="space-y-4">
                <h4 className="font-semibold text-white text-sm uppercase tracking-wide">
                  Legal
                </h4>
                <div className="space-y-2.5">
                  <Link
                    href="/privacy"
                    className="block text-slate-400 hover:text-blue-400 text-sm transition-colors duration-200"
                  >
                    Privacy Policy
                  </Link>
                  <Link
                    href="/terms"
                    className="block text-slate-400 hover:text-blue-400 text-sm transition-colors duration-200"
                  >
                    Terms of Service
                  </Link>
                </div>
              </div>
            </div>

            <div className="text-center pt-8">
              <p className="text-slate-500 text-sm">
                © {year} Visualize Dictionary. Made with passion for curious young minds.
              </p>
            </div>
          </div>
        </div>
      </footer>

      <UpgradeModal
        open={showUpgradeModal}
        onClose={() => setShowUpgradeModal(false)}
        onUpgrade={handleUpgrade}
      />
      <FeedbackModal
        open={showFeedbackModal}
        onClose={() => setShowFeedbackModal(false)}
      />
    </div>
  );
}
