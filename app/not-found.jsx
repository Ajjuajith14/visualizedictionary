"use client"

import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Home, ArrowLeft } from "lucide-react"

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-purple-50 to-pink-50 flex items-center justify-center p-4">
      <div className="text-center space-y-8 max-w-md mx-auto">
        {/* Animated 404 Text */}
        <div className="space-y-4">
          <h1 className="text-8xl font-bold font-playful bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent animate-bounce">
            404
          </h1>
          <div className="animate-pulse">
            <p className="text-2xl font-playful text-gray-700 mb-2">Oops! Page Not Found</p>
            <p className="text-gray-600 font-playful">Looks like this page went on an adventure!</p>
          </div>
        </div>

        {/* Cute Cat Image */}
        <div className="relative">
          <div className="animate-float rounded-full">
            <img src="/cutecat.jpg" alt="Cute confused cat" className="w-80 h-80 mx-auto drop-shadow-2xl rounded-md" />
          </div>
          {/* Floating elements around the cat */}
          <div className="absolute -top-4 -left-4 animate-bounce delay-100">
            <div className="w-6 h-6 bg-blue-400 rounded-full opacity-70"></div>
          </div>
          <div className="absolute -top-2 -right-6 animate-bounce delay-300">
            <div className="w-4 h-4 bg-purple-400 rounded-full opacity-70"></div>
          </div>
          <div className="absolute -bottom-4 -left-2 animate-bounce delay-500">
            <div className="w-5 h-5 bg-pink-400 rounded-full opacity-70"></div>
          </div>
          <div className="absolute -bottom-2 -right-4 animate-bounce delay-700">
            <div className="w-3 h-3 bg-green-400 rounded-full opacity-70"></div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-4 animate-fade-in-up">
          <Button
            asChild
            className="bg-gradient-to-r from-blue-500 to-purple-500 hover:from-blue-600 hover:to-purple-600 font-playful text-lg px-8 py-3 rounded-2xl shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-300"
          >
            <Link href="/" className="flex items-center gap-2">
              <Home className="w-5 h-5" />
              Go Home
            </Link>
          </Button>

          <Button
            asChild
            variant="outline"
            className="font-playful text-lg px-8 py-3 rounded-2xl border-2 border-purple-300 hover:bg-purple-50 transform hover:scale-105 transition-all duration-300 bg-transparent"
          >
            <Link href="javascript:history.back()" className="flex items-center gap-2">
              <ArrowLeft className="w-5 h-5" />
              Go Back
            </Link>
          </Button>
        </div>

        {/* Fun message */}
        <div className="animate-pulse delay-1000">
          <p className="text-sm text-gray-500 font-playful">Don't worry, even cats get lost sometimes! 🐱</p>
        </div>
      </div>

      {/* Background animated elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-10 w-20 h-20 bg-blue-200 rounded-full opacity-20 animate-float"></div>
        <div className="absolute top-40 right-20 w-16 h-16 bg-purple-200 rounded-full opacity-20 animate-float delay-1000"></div>
        <div className="absolute bottom-32 left-20 w-24 h-24 bg-pink-200 rounded-full opacity-20 animate-float delay-2000"></div>
        <div className="absolute bottom-20 right-10 w-18 h-18 bg-green-200 rounded-full opacity-20 animate-float delay-3000"></div>
      </div>

      <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        @keyframes fade-in-up {
          from {
            opacity: 0;
            transform: translateY(30px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }
        
        .animate-float {
          animation: float 3s ease-in-out infinite;
        }
        
        .animate-fade-in-up {
          animation: fade-in-up 0.8s ease-out 0.5s both;
        }
      `}</style>
    </div>
  )
}
