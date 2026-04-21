import React from "react";
import Link from "next/link";
import { BookOpen } from "lucide-react";

export default function Footer() {
  return (
    <footer className="py-10 md:py-12 border-t border-border/60">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="h-9 w-9 rounded-xl bg-primary text-primary-foreground flex items-center justify-center">
              <BookOpen className="h-4 w-4" />
            </div>
            <span className="font-serif text-lg font-medium text-foreground">
              Visual Dictionary
            </span>
          </div>
          <nav className="flex items-center gap-8 text-sm text-muted-foreground">
            <Link
              href="/privacy"
              className="hover:text-foreground transition-colors"
            >
              Privacy
            </Link>
            <Link
              href="/terms"
              className="hover:text-foreground transition-colors"
            >
              Terms
            </Link>
            <Link
              href="/contact"
              className="hover:text-foreground transition-colors"
            >
              Contact
            </Link>
          </nav>
          <p className="text-sm text-muted-foreground">
            {new Date().getFullYear()} Visual Dictionary
          </p>
        </div>
      </div>
    </footer>
  );
}
