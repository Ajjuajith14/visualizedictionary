import { createClient } from "@supabase/supabase-js"

// Environment variable validation
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
const supabaseAnonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY

// Validate Supabase URL format
function isValidSupabaseUrl(url: string | undefined): boolean {
  if (!url) return false
  try {
    const parsedUrl = new URL(url)
    return parsedUrl.hostname.includes("supabase.co") || parsedUrl.hostname.includes("localhost")
  } catch {
    return false
  }
}

// Check if Supabase is properly configured (for client-side)
export const isSupabaseConfigured = Boolean(supabaseUrl && supabaseAnonKey && isValidSupabaseUrl(supabaseUrl))

// Check if server-side Supabase is properly configured
const isServerSupabaseConfigured = Boolean(supabaseUrl && supabaseServiceKey && isValidSupabaseUrl(supabaseUrl))

console.log("🔧 Supabase Configuration Check:")
console.log("  - URL configured:", !!supabaseUrl)
console.log("  - Anon key configured:", !!supabaseAnonKey)
console.log("  - Service key configured:", !!supabaseServiceKey)
console.log("  - Client configured:", isSupabaseConfigured)
console.log("  - Server configured:", isServerSupabaseConfigured)

// Create a mock client for when Supabase is not configured
const createMockClient = () => ({
  auth: {
    getUser: async () => ({ data: { user: null }, error: null }),
    getSession: async () => ({ data: { session: null }, error: null }),
    signInWithPassword: async () => ({ data: null, error: { message: "Supabase not configured" } }),
    signUp: async () => ({ data: null, error: { message: "Supabase not configured" } }),
    signOut: async () => ({ error: null }),
    onAuthStateChange: () => ({ data: { subscription: { unsubscribe: () => {} } } }),
  },
  from: () => ({
    select: () => ({ data: [], error: null }),
    insert: () => ({ data: null, error: { message: "Supabase not configured - missing environment variables" } }),
    update: () => ({ data: null, error: { message: "Supabase not configured - missing environment variables" } }),
    delete: () => ({ data: null, error: { message: "Supabase not configured - missing environment variables" } }),
    single: () => ({ data: null, error: { message: "Supabase not configured - missing environment variables" } }),
  }),
})

// Client-side Supabase client
export const supabase = isSupabaseConfigured
  ? createClient(supabaseUrl!, supabaseAnonKey!)
  : (createMockClient() as any)

// Server-side Supabase client with proper error handling
export function createServerClient() {
  console.log("🔧 Creating server client...")
  console.log("- URL exists:", !!supabaseUrl)
  console.log("- Service key exists:", !!supabaseServiceKey)
  console.log("- isServerSupabaseConfigured:", isServerSupabaseConfigured)

  if (!isServerSupabaseConfigured) {
    console.error("❌ Server Supabase not configured!")
    console.error("Missing variables:", {
      url: !supabaseUrl,
      serviceKey: !supabaseServiceKey,
    })
    throw new Error("Supabase server configuration incomplete - missing environment variables")
  }

  try {
    const client = createClient(supabaseUrl!, supabaseServiceKey!, {
      auth: {
        autoRefreshToken: false,
        persistSession: false,
      },
    })
    console.log("✅ Server client created successfully")
    return client
  } catch (error) {
    console.error("❌ Failed to create Supabase server client:", error)
    throw error
  }
}

// Service role client for admin operations
export function createServiceClient() {
  if (!isServerSupabaseConfigured) {
    console.error("❌ Service role not configured!")
    throw new Error("Supabase service role configuration incomplete")
  }

  try {
    return createClient(supabaseUrl!, supabaseServiceKey!)
  } catch (error) {
    console.error("❌ Failed to create Supabase service client:", error)
    throw error
  }
}

// Export configuration status and variables for debugging
export { supabaseUrl, supabaseAnonKey, supabaseServiceKey, isServerSupabaseConfigured }
