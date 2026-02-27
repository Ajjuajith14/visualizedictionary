"use client"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Mascot } from "@/components/ui/mascot"
import { useAuth } from "@/lib/auth-context"
import { FeedbackModal } from "@/components/feedback-modal"
import { useState } from "react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetTrigger } from "@/components/ui/sheet"
import {
  User,
  CreditCard,
  History,
  Heart,
  LogOut,
  Settings,
  Menu,
  Home,
  BookOpen,
  FileText,
  DollarSign,
  Info,
  Mail,
  MessageSquare,
} from "lucide-react"

export function Navbar() {
  const { user, profile, signOut } = useAuth()
  const [showFeedbackModal, setShowFeedbackModal] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleSignOut = async () => {
    await signOut()
    setMobileMenuOpen(false)
  }

  const closeMobileMenu = () => {
    setMobileMenuOpen(false)
  }

  return (
    <>
      <header className="border-b bg-white/80 backdrop-blur-sm sticky top-0 z-50">
        <div className="container mx-auto px-4 py-2">
          <div className="flex items-center justify-between">
            <Link href="/" className="flex items-center gap-3">
              <Mascot className="text-4xl" />
              <div>
                <h1 className="text-2xl font-bold font-playful bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                  Visualize Dictionary
                </h1>
                <p className="text-xs text-gray-500 font-playful">Visualize your learning journey</p>
              </div>
              <Badge variant="secondary" className="hidden sm:flex bg-green-100 text-green-700 font-playful">
                AI Powered
              </Badge>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-8">
              <Link href="/learn" className="text-gray-600 hover:text-blue-600 transition-colors font-playful">
                Learn
              </Link>
              <Link href="/example" className="text-gray-600 hover:text-blue-600 transition-colors font-playful">
                Examples
              </Link>
              <Link href="/pricing" className="text-gray-600 hover:text-blue-600 transition-colors font-playful">
                Pricing
              </Link>
              <Link href="/about" className="text-gray-600 hover:text-blue-600 transition-colors font-playful">
                About
              </Link>
              <Link href="/contact" className="text-gray-600 hover:text-blue-600 transition-colors font-playful">
                Contact
              </Link>

              {user && profile ? (
                <DropdownMenu>
                  <DropdownMenuTrigger asChild>
                    <Button variant="ghost" className="relative h-10 w-10 rounded-full">
                      <Avatar className="h-10 w-10">
                        <AvatarImage src={profile.avatar_url || ""} alt={profile.full_name || ""} />
                        <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-500 text-white">
                          {profile.full_name?.charAt(0) || profile.email.charAt(0)}
                        </AvatarFallback>
                      </Avatar>
                    </Button>
                  </DropdownMenuTrigger>
                  <DropdownMenuContent className="w-56" align="end" forceMount>
                    <div className="flex flex-col space-y-1 p-2">
                      <p className="text-sm font-medium leading-none">{profile.full_name || "User"}</p>
                      <p className="text-xs leading-none text-muted-foreground">{profile.email}</p>
                      <div className="flex items-center gap-2 mt-2">
                        <Badge variant="outline" className="text-xs">
                          {profile.credits} credits
                        </Badge>
                        {profile.phone_verified && (
                          <Badge variant="outline" className="text-xs bg-green-50 text-green-700">
                            📱 Verified
                          </Badge>
                        )}
                        {profile.email_verified && (
                          <Badge variant="outline" className="text-xs bg-blue-50 text-blue-700">
                            📧 Verified
                          </Badge>
                        )}
                      </div>
                    </div>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem asChild>
                      <Link href="/profile" className="cursor-pointer">
                        <User className="mr-2 h-4 w-4" />
                        Profile Settings
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/history" className="cursor-pointer">
                        <History className="mr-2 h-4 w-4" />
                        Search History
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/favorites" className="cursor-pointer">
                        <Heart className="mr-2 h-4 w-4" />
                        Favorites
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/subscription" className="cursor-pointer">
                        <CreditCard className="mr-2 h-4 w-4" />
                        Subscription
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuItem asChild>
                      <Link href="/settings" className="cursor-pointer">
                        <Settings className="mr-2 h-4 w-4" />
                        Account Settings
                      </Link>
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleSignOut} className="cursor-pointer">
                      <LogOut className="mr-2 h-4 w-4" />
                      Sign Out
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              ) : (
                <Button
                  onClick={() => setShowFeedbackModal(true)}
                  className="bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 font-playful"
                >
                  💭 Share Feedback
                </Button>
              )}
            </nav>

            {/* Mobile Menu Button */}
            <Sheet open={mobileMenuOpen} onOpenChange={setMobileMenuOpen}>
              <SheetTrigger asChild className="md:hidden">
                <Button variant="ghost" size="icon">
                  <Menu className="h-6 w-6" />
                </Button>
              </SheetTrigger>
              <SheetContent side="right" className="w-[300px] sm:w-[400px]">
                <SheetHeader>
                  <SheetTitle className="text-left">
                    <div className="flex items-center gap-2">
                      <Mascot className="text-3xl" />
                      <span className="font-playful bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
                        Menu
                      </span>
                    </div>
                  </SheetTitle>
                </SheetHeader>

                <div className="mt-8 flex flex-col gap-4">
                  {/* User Profile Section (Mobile) */}
                  {user && profile && (
                    <div className="pb-4 border-b">
                      <div className="flex items-center gap-3 mb-3">
                        <Avatar className="h-12 w-12">
                          <AvatarImage src={profile.avatar_url || ""} alt={profile.full_name || ""} />
                          <AvatarFallback className="bg-gradient-to-r from-blue-500 to-purple-500 text-white">
                            {profile.full_name?.charAt(0) || profile.email.charAt(0)}
                          </AvatarFallback>
                        </Avatar>
                        <div>
                          <p className="text-sm font-medium">{profile.full_name || "User"}</p>
                          <p className="text-xs text-muted-foreground">{profile.email}</p>
                        </div>
                      </div>
                      <Badge variant="outline" className="text-xs">
                        {profile.credits} credits
                      </Badge>
                    </div>
                  )}

                  {/* Navigation Links */}
                  <Link
                    href="/"
                    onClick={closeMobileMenu}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-blue-50 transition-colors font-playful text-gray-700"
                  >
                    <Home className="h-5 w-5 text-blue-600" />
                    Home
                  </Link>

                  <Link
                    href="/learn"
                    onClick={closeMobileMenu}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-purple-50 transition-colors font-playful text-gray-700"
                  >
                    <BookOpen className="h-5 w-5 text-purple-600" />
                    Learn
                  </Link>

                  <Link
                    href="/example"
                    onClick={closeMobileMenu}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-green-50 transition-colors font-playful text-gray-700"
                  >
                    <FileText className="h-5 w-5 text-green-600" />
                    Examples
                  </Link>

                  <Link
                    href="/pricing"
                    onClick={closeMobileMenu}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-yellow-50 transition-colors font-playful text-gray-700"
                  >
                    <DollarSign className="h-5 w-5 text-yellow-600" />
                    Pricing
                  </Link>

                  <Link
                    href="/about"
                    onClick={closeMobileMenu}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-pink-50 transition-colors font-playful text-gray-700"
                  >
                    <Info className="h-5 w-5 text-pink-600" />
                    About
                  </Link>

                  <Link
                    href="/contact"
                    onClick={closeMobileMenu}
                    className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-indigo-50 transition-colors font-playful text-gray-700"
                  >
                    <Mail className="h-5 w-5 text-indigo-600" />
                    Contact
                  </Link>

                  {/* User Account Links (Mobile) */}
                  {user && profile ? (
                    <>
                      <div className="border-t pt-4 mt-4">
                        <Link
                          href="/profile"
                          onClick={closeMobileMenu}
                          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-50 transition-colors font-playful text-gray-700"
                        >
                          <User className="h-5 w-5 text-gray-600" />
                          Profile Settings
                        </Link>

                        <Link
                          href="/history"
                          onClick={closeMobileMenu}
                          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-50 transition-colors font-playful text-gray-700"
                        >
                          <History className="h-5 w-5 text-gray-600" />
                          Search History
                        </Link>

                        <Link
                          href="/favorites"
                          onClick={closeMobileMenu}
                          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-50 transition-colors font-playful text-gray-700"
                        >
                          <Heart className="h-5 w-5 text-gray-600" />
                          Favorites
                        </Link>

                        <Link
                          href="/subscription"
                          onClick={closeMobileMenu}
                          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-50 transition-colors font-playful text-gray-700"
                        >
                          <CreditCard className="h-5 w-5 text-gray-600" />
                          Subscription
                        </Link>

                        <Link
                          href="/settings"
                          onClick={closeMobileMenu}
                          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-gray-50 transition-colors font-playful text-gray-700"
                        >
                          <Settings className="h-5 w-5 text-gray-600" />
                          Account Settings
                        </Link>

                        <button
                          onClick={handleSignOut}
                          className="flex items-center gap-3 px-4 py-3 rounded-lg hover:bg-red-50 transition-colors font-playful text-red-600 w-full text-left"
                        >
                          <LogOut className="h-5 w-5" />
                          Sign Out
                        </button>
                      </div>
                    </>
                  ) : (
                    <div className="border-t pt-4 mt-4">
                      <Button
                        onClick={() => {
                          setShowFeedbackModal(true)
                          closeMobileMenu()
                        }}
                        className="w-full bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600 font-playful"
                      >
                        <MessageSquare className="h-4 w-4 mr-2" />
                        Share Feedback
                      </Button>
                    </div>
                  )}
                </div>
              </SheetContent>
            </Sheet>
          </div>
        </div>
      </header>

      <FeedbackModal open={showFeedbackModal} onClose={() => setShowFeedbackModal(false)} />
    </>
  )
}
