"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, MessageSquare, Star, Send, Loader2, Bug, Sparkles, Book } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface FeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
  wordContext?: string;
}

type FeedbackType = "general" | "bug" | "feature" | "word";

const feedbackTypes: { value: FeedbackType; label: string; icon: any }[] = [
  { value: "general", label: "General", icon: MessageSquare },
  { value: "bug", label: "Bug Report", icon: Bug },
  { value: "feature", label: "Feature", icon: Sparkles },
  { value: "word", label: "Word", icon: Book },
];

export function FeedbackModal({
  isOpen,
  onClose,
  wordContext,
}: FeedbackModalProps) {
  const [feedbackType, setFeedbackType] = useState<FeedbackType>(
    wordContext ? "word" : "general"
  );
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState(
    wordContext ? `Regarding the word "${wordContext}":\n\n` : ""
  );
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!message.trim()) {
      toast.error("Please enter your feedback");
      return;
    }

    setIsSubmitting(true);
    await new Promise((resolve) => setTimeout(resolve, 1000));

    toast.success("Thank you for your feedback!");
    setIsSubmitting(false);
    onClose();

    setFeedbackType("general");
    setRating(0);
    setEmail("");
    setMessage("");
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-background/80 backdrop-blur-md z-0"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            transition={{ type: "spring", damping: 25, stiffness: 300 }}
            className="relative w-full max-w-lg bg-card border border-border/50 rounded-[2rem] shadow-2xl overflow-hidden z-10"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-8 border-b border-border/50 bg-muted/30">
              <div className="flex items-center gap-4">
                <div className="h-12 w-12 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                  <MessageSquare className="h-6 w-6" />
                </div>
                <div>
                  <h2 className="font-serif text-2xl font-medium text-foreground tracking-tight">
                    Send Feedback
                  </h2>
                  <p className="text-sm text-muted-foreground">
                    Your input helps us improve
                  </p>
                </div>
              </div>
              <Button
                variant="ghost"
                size="icon"
                onClick={onClose}
                className="text-muted-foreground hover:text-foreground h-10 w-10 rounded-xl hover:bg-muted"
              >
                <X className="h-5 w-5" />
                <span className="sr-only">Close</span>
              </Button>
            </div>

            {/* Form - with scrollable area if needed */}
            <div className="max-h-[70vh] overflow-y-auto p-8 custom-scrollbar">
              <form onSubmit={handleSubmit} className="space-y-8">
                {/* Feedback Type */}
                <div className="space-y-4">
                  <Label className="text-foreground font-medium text-base">Feedback Type</Label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    {feedbackTypes.map((type) => {
                      const Icon = type.icon;
                      return (
                        <button
                          key={type.value}
                          type="button"
                          onClick={() => setFeedbackType(type.value)}
                          className={cn(
                            "flex flex-col items-center gap-2 p-4 rounded-2xl border transition-all duration-300",
                            feedbackType === type.value
                              ? "border-primary bg-primary/5 text-primary ring-2 ring-primary/20"
                              : "border-border/50 hover:border-primary/30 text-muted-foreground hover:bg-muted/50"
                          )}
                        >
                          <Icon className={cn("h-5 w-5", feedbackType === type.value ? "text-primary" : "text-muted-foreground/60")} />
                          <span className="text-xs font-semibold uppercase tracking-wider">
                            {type.label}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Rating */}
                <div className="space-y-4">
                  <Label className="text-foreground font-medium text-base">
                    Your Rating
                  </Label>
                  <div className="flex items-center gap-2 justify-center py-4 bg-muted/20 rounded-2xl">
                    {[1, 2, 3, 4, 5].map((star) => (
                      <button
                        key={star}
                        type="button"
                        onClick={() => setRating(star)}
                        onMouseEnter={() => setHoveredRating(star)}
                        onMouseLeave={() => setHoveredRating(0)}
                        className="p-1 transition-all hover:scale-125"
                      >
                        <Star
                          className={cn(
                            "h-8 w-8 transition-colors duration-200",
                            (hoveredRating || rating) >= star
                              ? "text-primary fill-primary"
                              : "text-muted-foreground/20"
                          )}
                        />
                        <span className="sr-only">Rate {star} stars</span>
                      </button>
                    ))}
                  </div>
                  {rating > 0 && (
                    <p className="text-center text-sm font-medium text-primary">
                      {rating === 5 ? "Love it!" : rating === 4 ? "Great experience" : rating === 3 ? "It's good" : rating === 2 ? "Could be better" : "Needs work"}
                    </p>
                  )}
                </div>

                {/* Email */}
                <div className="space-y-2">
                  <Label htmlFor="email" className="text-foreground font-medium">
                    Email address <span className="text-muted-foreground text-xs font-normal">(optional)</span>
                  </Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="name@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="h-12 rounded-xl border-border/80 focus:border-primary bg-background focus:ring-4 focus:ring-primary/5 transition-all"
                  />
                </div>

                {/* Message */}
                <div className="space-y-2">
                  <Label htmlFor="message" className="text-foreground font-medium">
                    Feedback Details
                  </Label>
                  <Textarea
                    id="message"
                    placeholder="Tell us what's on your mind..."
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    rows={4}
                    className="rounded-xl border-border/80 focus:border-primary bg-background focus:ring-4 focus:ring-primary/5 transition-all resize-none p-4"
                  />
                </div>
              </form>
            </div>

            {/* Footer Actions */}
            <div className="p-8 border-t border-border/50 bg-muted/30">
              <Button
                type="submit"
                onClick={handleSubmit}
                disabled={isSubmitting || !message.trim()}
                className="w-full h-14 bg-primary text-primary-foreground hover:bg-primary/90 gap-2 rounded-2xl shadow-xl shadow-primary/20 text-lg font-medium transition-all hover:-translate-y-0.5 active:translate-y-0"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="h-5 w-5 animate-spin" />
                    Submitting...
                  </>
                ) : (
                  <>
                    <Send className="h-5 w-5" />
                    Submit Feedback
                  </>
                )}
              </Button>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

// Floating feedback button
export function FeedbackButton({ onClick }: { onClick: () => void }) {
  return (
    <motion.button
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: 1, duration: 0.3 }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
      className="fixed bottom-6 right-6 h-14 w-14 rounded-2xl bg-primary text-primary-foreground shadow-lg shadow-primary/30 flex items-center justify-center z-40 hover:bg-primary/90 transition-colors"
    >
      <MessageSquare className="h-5 w-5" />
      <span className="sr-only">Send feedback</span>
    </motion.button>
  );
}
