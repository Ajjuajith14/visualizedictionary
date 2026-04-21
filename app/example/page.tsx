"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import {
  ArrowLeft,
  Search,
  Sparkles,
  BookOpen,
  Volume2,
  Star,
} from "lucide-react";
import Footer from "@/components/footer";

export default function ExamplesPage() {
  const [selectedExample, setSelectedExample] = useState<number | null>(null);

  const exampleWords = [
    {
      word: "Elephant",
      pronunciation: "el-uh-fuhnt",
      partOfSpeech: "noun",
      difficulty: "Easy",
      definition:
        "A very large gray animal with a long trunk, big ears, and tusks. Elephants are the largest land animals on Earth!",
      examples: [
        "The elephant used its trunk to spray water.",
        "We saw a baby elephant at the zoo.",
        "Elephants are very intelligent and have excellent memories.",
      ],
      imageUrl: "/images/elephant_vd.png",
      ageGroup: "6-10",
      color: "from-blue-400 to-blue-600",
    },
    {
      word: "Photosynthesis",
      pronunciation: "foh-toh-sin-thuh-sis",
      partOfSpeech: "noun",
      difficulty: "Medium",
      definition:
        "The process by which green plants use sunlight, water, and carbon dioxide to make their own food and release oxygen.",
      examples: [
        "Plants create energy through photosynthesis.",
        "Chlorophyll is essential for photosynthesis to occur.",
        "During photosynthesis, plants absorb carbon dioxide from the air.",
      ],
      imageUrl: "/images/photosynthesis_vd.png",
      ageGroup: "11-14",
      color: "from-green-400 to-green-600",
    },
    {
      word: "Resilience",
      pronunciation: "ri-zil-yuhns",
      partOfSpeech: "noun",
      difficulty: "Hard",
      definition:
        "The ability to recover quickly from difficulties or adapt well to challenges. It means bouncing back when things get tough.",
      examples: [
        "Her resilience helped her overcome many obstacles.",
        "Building resilience is important for mental health.",
        "The community showed great resilience after the natural disaster.",
      ],
      imageUrl: "/images/Resilience_vd.png",
      ageGroup: "15-18",
      color: "from-purple-400 to-purple-600",
    },
    {
      word: "Butterfly",
      pronunciation: "buht-er-flahy",
      partOfSpeech: "noun",
      difficulty: "Easy",
      definition:
        "A beautiful flying insect with large, colorful wings. Butterflies start life as caterpillars before transforming.",
      examples: [
        "A colorful butterfly landed on the flower.",
        "Butterflies help plants by spreading pollen.",
        "We watched butterflies in the garden.",
      ],
      imageUrl: "/images/Butterfly_vd.png",
      ageGroup: "6-10",
      color: "from-pink-400 to-pink-600",
    },
    {
      word: "Democracy",
      pronunciation: "dih-mok-ruh-see",
      partOfSpeech: "noun",
      difficulty: "Medium",
      definition:
        "A system of government where citizens have the power to choose their leaders through voting and participate in decision-making.",
      examples: [
        "Democracy allows people to vote for their representatives.",
        "Freedom of speech is an important part of democracy.",
        "In a democracy, everyone's voice should be heard.",
      ],
      imageUrl: "/images/Democracy _vd.png",
      ageGroup: "11-14",
      color: "from-blue-400 to-indigo-600",
    },
    {
      word: "Perseverance",
      pronunciation: "pur-suh-veer-uhns",
      partOfSpeech: "noun",
      difficulty: "Hard",
      definition:
        "Continued effort to achieve something despite difficulties, failure, or opposition. It means never giving up on your goals.",
      examples: [
        "His perseverance led him to finally master the skill.",
        "Success often requires years of perseverance.",
        "The athlete's perseverance paid off when she won the championship.",
      ],
      imageUrl: "/images/Perseverance_vd.png",
      ageGroup: "15-18",
      color: "from-orange-400 to-red-600",
    },
  ];

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case "Easy":
        return "bg-green-100 text-green-700";
      case "Medium":
        return "bg-yellow-100 text-yellow-700";
      case "Hard":
        return "bg-red-100 text-red-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="min-h-screen bg-background font-sans">
      {/* Header handled by root layout or navbar component if imported, but this page has its own header. Updating it. */}
      <header className="border-b bg-background/80 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 py-4 flex items-center justify-between">
          <Button variant="ghost" asChild className="rounded-xl hover:bg-muted hover:text-primary font-medium px-4">
            <Link href="/" className="flex items-center gap-2">
              <ArrowLeft className="w-4 h-4" />
              Back to Home
            </Link>
          </Button>
          <Link
            href="/"
            className="text-2xl font-serif font-medium text-foreground tracking-tight"
          >
            Visual Dictionary
          </Link>
        </div>
      </header>

      <main className="container mx-auto px-4 py-20 space-y-32">
        {/* Hero Section */}
        <section className="text-center space-y-8 max-w-4xl mx-auto">
          <div className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary mb-2">
            <Sparkles className="h-8 w-8" />
          </div>
          <div className="space-y-4">
            <h1 className="text-5xl md:text-7xl font-serif font-medium text-foreground tracking-tight leading-[1.1]">
              Example <span className="text-primary italic">Searches</span>
            </h1>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Explore how our AI transforms complex words into intuitive visual learning experiences with rich context and crystal-clear illustrations.
            </p>
          </div>
        </section>

        {/* Benefits Section */}
        <section className="space-y-16">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-serif font-medium text-foreground">What You'll Get</h2>
            <p className="text-lg text-muted-foreground">Every search is a comprehensive learning package designed to make vocabulary acquisition effortless.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { icon: <BookOpen className="w-6 h-6" />, title: "Clear Definition", text: "Simple, age-appropriate explanations for everyone." },
              { icon: <Volume2 className="w-6 h-6" />, title: "Pronunciation", text: "Master the correct way to say every word." },
              { icon: <Star className="w-6 h-6" />, title: "Rich Context", text: "Multiple example sentences for real-world use." },
              { icon: <Sparkles className="w-6 h-6" />, title: "AI Visuals", text: "Stunning images to create mental anchors." }
            ].map((item, i) => (
              <Card key={i} className="p-8 rounded-3xl border-border/50 shadow-xl bg-card hover:border-primary/30 transition-all duration-300">
                <CardContent className="space-y-4 p-0 text-center">
                  <div className="w-14 h-14 bg-primary/10 rounded-2xl mx-auto flex items-center justify-center text-primary">
                    {item.icon}
                  </div>
                  <div className="space-y-2">
                    <h3 className="font-serif font-medium text-xl text-foreground">{item.title}</h3>
                    <p className="text-muted-foreground text-sm leading-relaxed">{item.text}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Example Words Grid */}
        <section className="space-y-16 py-12">
          <div className="text-center space-y-4 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-serif font-medium text-foreground">Try These Examples</h2>
            <p className="text-lg text-muted-foreground">Select a word below to reveal the full visual definition and learning context.</p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {exampleWords.map((example, index) => (
              <Card
                key={index}
                className={`cursor-pointer transition-all duration-500 rounded-[2rem] border-border/50 bg-card overflow-hidden group ${
                  selectedExample === index
                    ? "ring-2 ring-primary shadow-2xl scale-[1.02]"
                    : "hover:shadow-xl hover:border-primary/20"
                }`}
                onClick={() =>
                  setSelectedExample(selectedExample === index ? null : index)
                }
              >
                <div className="relative aspect-video bg-muted overflow-hidden">
                  <Image
                    src={example.imageUrl || "/placeholder.svg"}
                    alt={example.word}
                    fill
                    className={`object-cover transition-transform duration-700 ${selectedExample === index ? "scale-110" : "group-hover:scale-105"}`}
                  />
                  <div className="absolute top-4 right-4">
                    <Badge className={`${getDifficultyColor(example.difficulty)} rounded-full px-3 py-1 text-xs font-medium border-none shadow-sm`}>
                      {example.difficulty}
                    </Badge>
                  </div>
                </div>
                
                <CardContent className="p-8 space-y-6">
                  <div className="space-y-2">
                    <div className="flex items-center justify-between">
                      <h3 className="text-3xl font-serif font-medium text-foreground tracking-tight">{example.word}</h3>
                      <Volume2 className="h-5 w-5 text-muted-foreground hover:text-primary transition-colors cursor-pointer" />
                    </div>
                    <p className="text-primary font-mono text-xs uppercase tracking-widest">{example.pronunciation}</p>
                  </div>

                  <div className="flex gap-2">
                    <Badge variant="outline" className="rounded-full px-3 py-0.5 text-[10px] uppercase font-bold border-border/60 text-muted-foreground">
                      {example.partOfSpeech}
                    </Badge>
                    <Badge variant="outline" className="rounded-full px-3 py-0.5 text-[10px] uppercase font-bold border-border/60 text-muted-foreground">
                      Ages {example.ageGroup}
                    </Badge>
                  </div>

                  {selectedExample === index && (
                    <div className="space-y-8 pt-4 border-t border-border/50 animate-in fade-in slide-in-from-top-4 duration-500">
                      <div className="space-y-3">
                        <h4 className="text-sm font-bold text-foreground uppercase tracking-wider">Definition:</h4>
                        <p className="text-muted-foreground leading-relaxed">
                          {example.definition}
                        </p>
                      </div>
                      <div className="space-y-4">
                        <h4 className="text-sm font-bold text-foreground uppercase tracking-wider">Usage Examples:</h4>
                        <ul className="space-y-4">
                          {example.examples.map((ex, exIndex) => (
                            <li
                              key={exIndex}
                              className="text-muted-foreground text-sm flex items-start gap-3 p-4 bg-muted/30 rounded-2xl border border-border/40 italic"
                            >
                              <span className="text-primary font-bold">“</span>
                              <span>{ex}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* Comparison Section */}
        <section className="bg-muted/30 rounded-[3rem] p-12 md:p-20 border border-border/50">
          <div className="text-center space-y-6 mb-20 max-w-2xl mx-auto">
            <h2 className="text-3xl md:text-5xl font-serif font-medium text-foreground tracking-tight">The Visual Advantage</h2>
            <p className="text-lg text-muted-foreground">Our methodology is designed around how the human brain actually processes and retains information.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-10">
            {[
              { icon: "🎯", title: "3x Faster", text: "Visual learning helps students understand and remember words in one-third the time." },
              { icon: "💡", title: "65% Better", text: "Retention rates jump by 65% when learning with images versus abstract text definitions alone." },
              { icon: "✨", title: "Pure Joy", text: "AI-generated art makes every exploratory search feel like a discovery, not a chore." }
            ].map((stat, i) => (
              <div key={i} className="text-center space-y-6">
                <div className="text-6xl">{stat.icon}</div>
                <div className="space-y-2">
                  <h3 className="font-serif font-medium text-2xl text-foreground">{stat.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{stat.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CTA Section */}
        <section className="text-center space-y-10 py-20 bg-primary rounded-[3rem] text-primary-foreground shadow-2xl shadow-primary/20">
          <div className="space-y-4 max-w-3xl mx-auto px-6">
            <h2 className="text-3xl md:text-5xl font-serif font-medium tracking-tight">Ready to Try It Yourself?</h2>
            <p className="text-xl text-primary-foreground/80 leading-relaxed">
              Start your own learning journey today with 5 free searches every day.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row gap-5 justify-center px-6 pt-4">
            <Button
              asChild
              size="lg"
              className="bg-white text-primary hover:bg-white/90 h-16 px-10 text-lg rounded-2xl shadow-xl transition-all font-medium"
            >
              <Link href="/">Try Your First Word</Link>
            </Button>
            <Button
              asChild
              variant="outline"
              size="lg"
              className="border-accent/30 text-accent h-16 px-10 text-lg rounded-2xl hover:bg-white/50 hover:text-primary transition-all font-medium backdrop-blur-sm"
            >
              <Link href="/learn">View Learning Tips</Link>
            </Button>
          </div>
        </section>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  );
}
