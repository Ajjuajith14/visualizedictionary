"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, Quote, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface Testimonial {
  id: number;
  name: string;
  role: string;
  avatar: string;
  content: string;
  rating: number;
}

const testimonials: Testimonial[] = [
  {
    id: 1,
    name: "Vishnu Lakshmi",
    role: "Ayurveda Student",
    avatar:
      "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=150&q=80",
    content:
      "Understanding complex Sanskrit-based medical terminology was always challenging. Visual Dictionary made it much easier by connecting meanings with clear imagery, improving both recall and clarity.",
    rating: 5,
  },
  {
    id: 2,
    name: "Shiva Shakti",
    role: "Yoga & Philosophy Instructor",
    avatar:
      "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=150&q=80",
    content:
      "Many philosophical concepts are difficult to explain in simple terms. This platform helps bridge that gap by making abstract ideas visually understandable for my students.",
    rating: 5,
  },
  {
    id: 3,
    name: "Rama Lakshmana",
    role: "UPSC Aspirant",
    avatar:
      "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=150&q=80",
    content:
      "Vocabulary preparation is a major part of competitive exams. The visual approach here helped me retain meanings faster and revise more effectively.",
    rating: 5,
  },
  {
    id: 4,
    name: "Abhimanyu Vachaspati",
    role: "Sanskrit Research Scholar",
    avatar:
      "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&q=80",
    content:
      "Working with classical texts requires deep understanding of word meanings and context. This tool adds an extra layer of clarity through visual representation.",
    rating: 5,
  },
  {
    id: 5,
    name: "Krishna Sri",
    role: "Spiritual Content Writer",
    avatar:
      "https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=150&q=80",
    content:
      "While writing on spiritual topics, finding the right words matters a lot. This platform helps me explore meanings and nuances more effectively, improving my writing quality.",
    rating: 5,
  },
];

export function StudentTestimonialsCarousel() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const slideVariants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 100 : -100,
      opacity: 0,
    }),
    center: {
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      x: direction < 0 ? 100 : -100,
      opacity: 0,
    }),
  };

  const navigate = useCallback(
    (newDirection: number) => {
      setDirection(newDirection);
      setCurrentIndex((prevIndex) => {
        if (newDirection > 0) {
          return prevIndex === testimonials.length - 1 ? 0 : prevIndex + 1;
        }
        return prevIndex === 0 ? testimonials.length - 1 : prevIndex - 1;
      });
    },
    []
  );

  useEffect(() => {
    if (isPaused) return;

    const interval = setInterval(() => {
      navigate(1);
    }, 6000);

    return () => clearInterval(interval);
  }, [isPaused, navigate]);

  const currentTestimonial = testimonials[currentIndex];

  return (
    <section className="py-20 md:py-28 bg-muted/40">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="text-center mb-14">
          <span className="inline-block text-sm font-medium text-primary tracking-wide uppercase mb-4">
            Testimonials
          </span>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-medium text-foreground mb-4 text-balance">
            Loved by Learners Worldwide
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Join thousands of students who have transformed their vocabulary
            learning experience.
          </p>
        </div>

        <div
          className="relative max-w-3xl mx-auto"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <div className="overflow-hidden rounded-2xl bg-card border border-border/60 shadow-xl shadow-black/5">
            <div className="p-8 md:p-12 lg:p-14">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={currentIndex}
                  custom={direction}
                  variants={slideVariants}
                  initial="enter"
                  animate="center"
                  exit="exit"
                  transition={{ duration: 0.4, ease: "easeInOut" }}
                >
                  <div className="flex flex-col items-center text-center">
                    <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center mb-8">
                      <Quote className="h-5 w-5 text-primary" />
                    </div>

                    <p className="text-lg md:text-xl lg:text-2xl text-foreground leading-relaxed mb-10 max-w-2xl font-medium">
                      &ldquo;{currentTestimonial.content}&rdquo;
                    </p>

                    <div className="flex items-center gap-1 mb-6">
                      {Array.from({ length: 5 }).map((_, i) => (
                        <Star
                          key={i}
                          className={cn(
                            "h-4 w-4",
                            i < currentTestimonial.rating
                              ? "text-primary fill-primary"
                              : "text-muted"
                          )}
                        />
                      ))}
                    </div>

                    <div className="flex items-center gap-4">
                      {/* <div className="relative h-14 w-14 rounded-full overflow-hidden ring-2 ring-border">
                        <Image
                          src={currentTestimonial.avatar}
                          alt={currentTestimonial.name}
                          fill
                          className="object-cover"
                        /> 
                      </div> */}
                      <div className="text-left">
                        <p className="font-medium text-foreground">
                          {currentTestimonial.name}
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {currentTestimonial.role}
                        </p>
                      </div>
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>

          {/* Navigation Buttons */}
          <Button
            variant="outline"
            size="icon"
            onClick={() => navigate(-1)}
            className="absolute left-0 top-1/2 -translate-y-1/2 -translate-x-1/2 rounded-full h-11 w-11 bg-card shadow-lg border-border/60 hover:border-primary/40 hover:bg-primary/5 hidden md:flex transition-all"
          >
            <ChevronLeft className="h-5 w-5" />
            <span className="sr-only">Previous testimonial</span>
          </Button>

          <Button
            variant="outline"
            size="icon"
            onClick={() => navigate(1)}
            className="absolute right-0 top-1/2 -translate-y-1/2 translate-x-1/2 rounded-full h-11 w-11 bg-card shadow-lg border-border/60 hover:border-primary/40 hover:bg-primary/5 hidden md:flex transition-all"
          >
            <ChevronRight className="h-5 w-5" />
            <span className="sr-only">Next testimonial</span>
          </Button>

          {/* Dots */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setDirection(index > currentIndex ? 1 : -1);
                  setCurrentIndex(index);
                }}
                className={cn(
                  "h-2 rounded-full transition-all duration-300",
                  index === currentIndex
                    ? "w-8 bg-primary"
                    : "w-2 bg-primary/25 hover:bg-primary/40"
                )}
              >
                <span className="sr-only">Go to testimonial {index + 1}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
