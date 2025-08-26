import { type NextRequest, NextResponse } from "next/server"
import { createServerClient, isSupabaseConfigured, supabaseUrl, supabaseAnonKey, supabaseServiceKey } from "@/lib/supabase"

export const dynamic = "force-dynamic"

export async function POST(request: NextRequest) {
  try {
    const { name, email, age, feedbackType, message, rating } = await request.json()

    if (!message || !message.trim()) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 })
    }

    console.log("=== COMPREHENSIVE SUPABASE DEBUG ===")
    
    // 1. Environment Variables Check
    console.log("🔍 Environment Variables:")
    console.log("- NODE_ENV:", process.env.NODE_ENV)
    console.log("- NEXT_PUBLIC_SUPABASE_URL exists:", !!process.env.NEXT_PUBLIC_SUPABASE_URL)
    console.log("- NEXT_PUBLIC_SUPABASE_ANON_KEY exists:", !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
    console.log("- SUPABASE_SERVICE_ROLE_KEY exists:", !!process.env.SUPABASE_SERVICE_ROLE_KEY)
    
    // 2. Parsed Variables from lib/supabase
    console.log("📋 Parsed Variables from lib/supabase:")
    console.log("- supabaseUrl exists:", !!supabaseUrl)
    console.log("- supabaseAnonKey exists:", !!supabaseAnonKey)
    console.log("- supabaseServiceKey exists:", !!supabaseServiceKey)
    console.log("- isSupabaseConfigured:", isSupabaseConfigured)
    
    // 3. Show partial values (first 20 chars)
    console.log("🔑 Partial Values:")
    console.log("- URL starts with:", supabaseUrl?.substring(0, 30))
    console.log("- Anon key starts with:", supabaseAnonKey?.substring(0, 20))
    console.log("- Service key starts with:", supabaseServiceKey?.substring(0, 20))
    
    // 4. Check if we'll get a mock client
    const willUseMockClient = !isSupabaseConfigured || !supabaseServiceKey
    console.log("🤖 Will use mock client:", willUseMockClient)
    
    if (willUseMockClient) {
      console.log("❌ CRITICAL: Using mock client - data will NOT be saved!")
      return NextResponse.json({
        success: false,
        error: "Database not properly configured",
        debug: {
          isSupabaseConfigured,
          hasServiceKey: !!supabaseServiceKey,
          hasUrl: !!supabaseUrl,
          hasAnonKey: !!supabaseAnonKey
        }
      }, { status: 500 })
    }

    // 5. Create client and test
    console.log("🔧 Creating Supabase client...")
    const supabase = createServerClient()
    
    // 6. Test connection
    console.log("📡 Testing connection...")
    const { data: testData, error: testError } = await supabase
      .from("user_feedback")
      .select("*")
      .limit(1)
    
    console.log("📊 Connection test result:")
    console.log("- Success:", !testError)
    console.log("- Error message:", testError?.message)
    console.log("- Error code:", testError?.code)
    console.log("- Error details:", testError?.details)
    console.log("- Error hint:", testError?.hint)
    
    if (testError) {
      console.log("❌ Connection failed")
      return NextResponse.json({
        success: false,
        error: "Database connection failed",
        details: {
          message: testError.message,
          code: testError.code,
          details: testError.details,
          hint: testError.hint
        }
      }, { status: 500 })
    }

    // 7. Prepare and insert data
    const clientIP = request.headers.get("x-forwarded-for") || request.headers.get("x-real-ip") || "127.0.0.1"
    const userAgent = request.headers.get("user-agent") || "Unknown"

    const insertData = {
      name: name || "Anonymous",
      email: email || null,
      age: age || null,
      feedback_type: feedbackType || "general",
      message: message.trim(),
      rating: rating || null,
      user_agent: userAgent,
      ip_address: clientIP,
    }
    
    console.log("💾 Inserting data:", insertData)

    const { data, error } = await supabase
      .from("user_feedback")
      .insert(insertData)
      .select()
      .single()

    console.log("📤 Insert result:")
    console.log("- Success:", !error)
    console.log("- Data:", data)
    console.log("- Error message:", error?.message)
    console.log("- Error code:", error?.code)
    console.log("- Error details:", error?.details)
    console.log("- Error hint:", error?.hint)

    if (error) {
      console.log("❌ Insert failed")
      return NextResponse.json({
        success: false,
        error: "Failed to save feedback",
        details: {
          message: error.message,
          code: error.code,
          details: error.details,
          hint: error.hint
        }
      }, { status: 500 })
    }

    console.log(`✅ Success! Feedback saved with ID: ${data?.id}`)
    console.log("=== DEBUG END ===")

    return NextResponse.json({
      success: true,
      message: "Feedback submitted successfully",
      id: data?.id,
    })

  } catch (error) {
    console.error("💥 API Error:", error)
    return NextResponse.json({
      success: false,
      error: "Internal server error",
      details: error instanceof Error ? error.message : "Unknown error"
    }, { status: 500 })
  }
}