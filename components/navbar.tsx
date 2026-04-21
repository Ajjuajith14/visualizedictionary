"use client";

import { useState } from "react";
import Link from "next/link";
import { BookOpen, Menu, X, Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { Mascot } from "./ui/mascot";

interface NavbarProps {
  onUpgradeClick?: () => void;
}

export function Navbar({ onUpgradeClick }: NavbarProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navLinks = [
    { href: "/learn", label: "Method" },
    { href: "/example", label: "Examples" },
    { href: "/about", label: "Our Vision" },
    { href: "/contact", label: "Support" },
  ];

  return (
    <header className="sticky top-0 top-4 z-50 bg-secondary/50 backdrop-blur-md border-b border-border/50 md:w-4/5 w-4/5 mx-auto p-2 rounded-lg md:p-4 md:rounded-full transition-all duration-300">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="flex h-16 md:h-20 items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="flex items-center justify-center rounded-2xl bg-secondary text-primary-foreground transition-all duration-300 group-hover:shadow-lg group-hover:shadow-primary/20 group-hover:-rotate-3">
              <Mascot />
            </div>
            <span className="font-serif text-xl md:text-2xl font-medium text-black tracking-tight">
              Visual Dictionary
            </span>
          </Link>
 
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-2">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="relative px-4 py-2 text-md font-semibold text-primary hover:text-primary transition-colors rounded-xl group overflow-hidden"
              >
                <span className="relative z-10">{link.label}</span>
                <span className="absolute inset-x-0 bottom-1.5 h-0.5 bg-primary/20 scale-x-0 group-hover:scale-x-100 transition-transform duration-300 origin-center" />
              </Link>
            ))}
          </nav>
 
          {/* Desktop Actions */}
          <div className="hidden md:flex items-center gap-4">
            {/* <Button
              variant="outline"
              className="rounded-xl border-border/80 hover:bg-muted/50 font-medium px-5"
              asChild
            >
              <Link href="/contact">Sign In</Link>
            </Button> */}
            <Button
              size="lg"
              onClick={onUpgradeClick}
              className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2 shadow-lg shadow-primary/10 hover:shadow-primary/20 transition-all duration-300 rounded-xl px-6"
            >
              <Sparkles className="h-4 w-4" />
              Get Pro
            </Button>
          </div>
 
          {/* Mobile Menu Button */}
          <Button
            variant="ghost"
            size="icon"
            className="md:hidden h-11 w-11 bg-primary rounded-2xl hover:bg-primary"
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? (
              <X className="h-5 w-5 text-white" />
            ) : (
              <Menu className="h-5 w-5" />
            ) }
            <span className="sr-only">Toggle menu</span>
          </Button>
        </div>
 
        {/* Mobile Menu */}
        <div
          className={cn(
            "md:hidden overflow-hidden transition-all duration-500 ease-in-out",
            isMobileMenuOpen ? "max-h-[500px] border-t border-border/50 py-8" : "max-h-0"
          )}
        >
          <nav className="flex flex-col gap-3">
            {navLinks.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                className="px-6 py-4 text-lg font-serif font-medium text-muted-foreground hover:text-primary hover:bg-primary/5 rounded-2xl transition-all"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
            <div className="flex flex-col gap-4 mt-4 pt-6 border-t border-border/50 px-6">
              {/* <Button
                variant="outline"
                className="rounded-2xl h-14 text-lg font-medium border-border/80"
                asChild
              >
                <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)}>Sign In</Link>
              </Button> */}
              <Button
                onClick={() => {
                  setIsMobileMenuOpen(false);
                  onUpgradeClick?.();
                }}
                className="bg-primary text-primary-foreground hover:bg-primary/90 gap-2 shadow-xl shadow-primary/10 rounded-2xl h-14 text-lg font-medium"
              >
                <Sparkles className="h-5 w-5" />
                Upgrade to Pro
              </Button>
            </div>
          </nav>
        </div>
      </div>
    </header>
  );
}
