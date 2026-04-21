"use client";

import { motion, AnimatePresence } from "framer-motion";
import { X, Check, Sparkles, Zap, Crown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface UpgradeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

interface PlanFeature {
  text: string;
  included: boolean;
}

interface Plan {
  name: string;
  price: string;
  period: string;
  description: string;
  features: PlanFeature[];
  popular?: boolean;
  icon: React.ReactNode;
}

const plans: Plan[] = [
  {
    name: "Free",
    price: "$0",
    period: "forever",
    description: "Perfect for casual learners",
    icon: <Zap className="h-5 w-5" />,
    features: [
      { text: "10 searches per day", included: true },
      { text: "Basic definitions", included: true },
      { text: "Word of the Day", included: true },
      { text: "Visual images", included: false },
      { text: "Audio pronunciations", included: false },
      { text: "Save words to collections", included: false },
      { text: "Ad-free experience", included: false },
    ],
  },
  {
    name: "Pro",
    price: "$9",
    period: "per month",
    description: "For serious vocabulary builders",
    popular: true,
    icon: <Crown className="h-5 w-5" />,
    features: [
      { text: "Unlimited searches", included: true },
      { text: "Complete definitions", included: true },
      { text: "Word of the Day", included: true },
      { text: "HD visual images", included: true },
      { text: "Audio pronunciations", included: true },
      { text: "Unlimited collections", included: true },
      { text: "Ad-free experience", included: true },
    ],
  },
];

export function UpgradeModal({ isOpen, onClose }: UpgradeModalProps) {
  const handleSubscribe = (planName: string) => {
    if (planName === "Free") {
      onClose();
      return;
    }
    toast.success(`Starting subscription to ${planName} plan...`);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50"
          />

          {/* Modal Container */}
          <div className="fixed inset-0 flex items-center justify-center z-50 p-4 pointer-events-none">
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.25, ease: "easeOut" }}
              className="w-full max-w-3xl max-h-[90vh] overflow-y-auto pointer-events-auto shadow-2xl"
            >
              <div className="bg-card border border-border/60 rounded-2xl overflow-hidden shadow-2xl">
              {/* Header */}
              <div className="relative p-8 md:p-10 text-center border-b border-border/60">
                <Button
                  variant="ghost"
                  size="icon"
                  onClick={onClose}
                  className="absolute top-4 right-4 text-muted-foreground hover:text-foreground rounded-xl"
                >
                  <X className="h-5 w-5" />
                  <span className="sr-only">Close</span>
                </Button>

                <div className="inline-flex items-center justify-center h-14 w-14 rounded-2xl bg-primary/10 mb-5">
                  <Sparkles className="h-7 w-7 text-primary" />
                </div>
                <h2 className="font-serif text-3xl md:text-4xl font-medium text-foreground mb-3">
                  Upgrade Your Learning
                </h2>
                <p className="text-muted-foreground max-w-md mx-auto">
                  Get unlimited access to visual definitions, audio
                  pronunciations, and more.
                </p>
              </div>

              {/* Plans */}
              <div className="p-6 md:p-8">
                <div className="grid md:grid-cols-2 gap-5">
                  {plans.map((plan) => (
                    <div
                      key={plan.name}
                      className={cn(
                        "relative rounded-2xl border p-6 transition-all duration-300",
                        plan.popular
                          ? "border-primary bg-primary/5 shadow-lg shadow-primary/10"
                          : "border-border/60 hover:border-primary/30"
                      )}
                    >
                      {plan.popular && (
                        <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                          <span className="bg-primary text-primary-foreground text-xs font-medium px-3 py-1 rounded-full shadow-md shadow-primary/30">
                            Most Popular
                          </span>
                        </div>
                      )}

                      <div className="flex items-center gap-3 mb-5">
                        <div
                          className={cn(
                            "h-11 w-11 rounded-xl flex items-center justify-center",
                            plan.popular
                              ? "bg-primary text-primary-foreground"
                              : "bg-muted text-muted-foreground"
                          )}
                        >
                          {plan.icon}
                        </div>
                        <div>
                          <h3 className="font-medium text-foreground">
                            {plan.name}
                          </h3>
                          <p className="text-sm text-muted-foreground">
                            {plan.description}
                          </p>
                        </div>
                      </div>

                      <div className="mb-6">
                        <span className="text-4xl font-bold text-foreground">
                          {plan.price}
                        </span>
                        <span className="text-muted-foreground ml-1">
                          /{plan.period}
                        </span>
                      </div>

                      <ul className="space-y-3 mb-6">
                        {plan.features.map((feature, index) => (
                          <li
                            key={index}
                            className="flex items-center gap-3 text-sm"
                          >
                            <div
                              className={cn(
                                "h-5 w-5 rounded-full flex items-center justify-center flex-shrink-0",
                                feature.included
                                  ? "bg-primary/15 text-primary"
                                  : "bg-muted text-muted-foreground"
                              )}
                            >
                              {feature.included ? (
                                <Check className="h-3 w-3" />
                              ) : (
                                <X className="h-3 w-3" />
                              )}
                            </div>
                            <span
                              className={cn(
                                feature.included
                                  ? "text-foreground"
                                  : "text-muted-foreground line-through"
                              )}
                            >
                              {feature.text}
                            </span>
                          </li>
                        ))}
                      </ul>

                      <Button
                        onClick={() => handleSubscribe(plan.name)}
                        className={cn(
                          "w-full rounded-xl",
                          plan.popular
                            ? "bg-primary text-primary-foreground hover:bg-primary/90 shadow-md shadow-primary/20"
                            : "bg-muted text-foreground hover:bg-muted/80"
                        )}
                      >
                        {plan.name === "Free" ? "Current Plan" : "Get Started"}
                      </Button>
                    </div>
                  ))}
                </div>

                {/* Footer */}
                <p className="text-center text-sm text-muted-foreground mt-8">
                  Cancel anytime. No questions asked.{" "}
                  <a href="#" className="text-primary hover:underline underline-offset-2">
                    View terms
                  </a>
                </p>
              </div>
            </div>
          </motion.div>
        </div>
        </>
      )}
    </AnimatePresence>
  );
}
