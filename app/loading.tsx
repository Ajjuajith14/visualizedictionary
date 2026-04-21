import { BookOpen } from "lucide-react"

export default function Loading() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-background">
      <div className="text-center space-y-8 max-w-sm mx-auto px-6">
        <div className="relative">
          <div className="h-20 w-20 bg-primary/10 rounded-2xl flex items-center justify-center text-primary mx-auto relative z-10 animate-pulse">
            <BookOpen className="h-10 w-10" />
          </div>
          <div className="absolute inset-0 bg-primary/20 blur-3xl -z-0 rounded-full animate-pulse" />
        </div>
        
        <div className="space-y-3">
          <h2 className="text-2xl font-serif font-medium text-foreground tracking-tight">
            Visual Dictionary
          </h2>
          <div className="flex items-center justify-center gap-1.5">
            {[0, 1, 2].map((i) => (
              <div
                key={i}
                className="h-1.5 w-1.5 rounded-full bg-primary animate-bounce"
                style={{ animationDelay: `${i * 0.15}s` }}
              />
            ))}
          </div>
          <p className="text-sm text-muted-foreground font-medium italic">
            Bringing language to life...
          </p>
        </div>
      </div>
    </div>
  )
}
