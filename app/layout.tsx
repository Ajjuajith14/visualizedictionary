import type React from "react";
import type { Metadata } from "next";
import "./globals.css";
import { AuthProvider } from "@/lib/auth-context";
import { Toaster } from "sonner";
import { GoogleAnalytics } from "@/components/analytics/google-analytics";

const siteUrl =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://visualizedictionary.com";

export const metadata: Metadata = {
  title:
    "Visualize Dictionary – AI-Powered Visual Vocabulary for Kids & Learners",
  description:
    "Visualize Dictionary turns words into vivid images and simple explanations — helping kids and language learners remember and enjoy vocabulary.",
  keywords: [
    "visual dictionary",
    "visual vocabulary",
    "AI visual dictionary",
    "interactive visual dictionary",
    "learn vocabulary with images",
    "picture dictionary app",
    "educational visual dictionary",
    "vocabulary builder for kids",
    "kids vocabulary learning",
    "children learning app",
    "kids dictionary",
    "visual learning dictionary",
    "word visualization platform",
    "child friendly dictionary",
    "AI dictionary for children",
    "visual learning tool",
    "vocabulary retention app",
    "learning words visually",
    "ESL visual dictionary",
    "English picture dictionary",
    "AI learning platform for kids",
    "visual flashcards",
    "vocabulary picture cards",
    "learn English visually",
    "language learning for kids",
    "educational technology for children",
    "visual learning education",
    "AI education tool",
    "digital visual dictionary",
    "interactive learning app",
    "image based learning tool",
    "visual word learning",
    "image dictionary for kids",
    "online visual dictionary",
    "AI powered vocabulary builder",
    "kids educational website",
    "learning platform for schools",
    "visual learning app",
    "AI picture dictionary",
    "AI based dictionary",
    "fun learning for kids",
    "how to learn vocabulary visually",
    "visual learning benefits for children",
    "best visual dictionary for kids",
    "AI image dictionary",
    "ESL vocabulary learning app",
    "AI word learning for kids",
    "interactive visual education",
    "AI dictionary online",
    "vocabulary building for children",
    "learn English with images",
  ],
  authors: [{ name: "Visualize Dictionary Team" }],
  creator: "Visualize Dictionary",
  publisher: "Visualize Dictionary",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  metadataBase: new URL(siteUrl),
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title:
      "Visualize Dictionary – AI-Powered Visual Vocabulary for Kids & Learners",
    description:
      "Visualize Dictionary turns words into vivid images and simple explanations — helping kids and language learners remember vocabulary easily.",
    url: siteUrl,
    siteName: "Visualize Dictionary",
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "Visualize Dictionary | Visual vocabulary for kids",
      },
    ],
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Visualize Dictionary – AI-Powered Visual Vocabulary for Kids",
    description:
      "Turns words into vivid images + easy explanations — perfect for kids, ESL, or visual learners.",
    images: ["/og-image.png"],
    creator: "@VisualizeDict",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  verification: {
    google: "YOUR_GOOGLE_VERIFICATION_CODE",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
        <link rel="icon" href="/favicon.svg" type="image/svg+xml" />
        <link rel="apple-touch-icon" href="/apple-touch-icon.png" />
        <link rel="manifest" href="/site.webmanifest" />
        <meta name="theme-color" content="#ffffff" />
        {/* Preconnect font optimizations */}
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <GoogleAnalytics />
      </head>
      <body className="font-sans antialiased bg-white text-gray-900">
        <AuthProvider>
          {children}
          <Toaster
            position="top-center"
            expand={true}
            richColors={true}
            closeButton={true}
            duration={4000}
            toastOptions={{
              style: {
                background: "white",
                border: "1px solid #e5e7eb",
                color: "#374151",
                fontSize: "14px",
                fontWeight: "400",
                borderRadius: "12px",
                padding: "16px",
                boxShadow:
                  "0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -2px rgba(0, 0, 0, 0.05)",
                fontFamily:
                  "ABeeZee, -apple-system, BlinkMacSystemFont, Segoe UI, Roboto, Helvetica Neue, Arial, sans-serif",
              },
              className: "font-playful",
            }}
          />
        </AuthProvider>
      </body>
    </html>
  );
}
