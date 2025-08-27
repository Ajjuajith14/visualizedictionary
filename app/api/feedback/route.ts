import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"

export const dynamic = "force-dynamic"

export async function POST(request: NextRequest) {
  try {
    console.log("=== SAFE FEEDBACK API START ===")
    
    // Parse request
    const body = await request.json()
    const { name, email, age, feedbackType, message, rating } = body
    
    console.log("Request received:", {
      hasName: !!name,
      hasEmail: !!email,
      hasAge: !!age,
      hasFeedbackType: !!feedbackType,
      hasMessage: !!message,
      hasRating: !!rating
    })

    if (!message || !message.trim()) {
      return NextResponse.json({ error: "Message is required" }, { status: 400 })
    }

    // Environment check
    const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
    const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY
    
    console.log("Environment variables:")
    console.log("- URL exists:", !!supabaseUrl)
    console.log("- Service key exists:", !!supabaseServiceKey)
    console.log("- Node env:", process.env.NODE_ENV)
    
    if (!supabaseUrl || !supabaseServiceKey) {
      console.log("❌ Missing environment variables")
      return NextResponse.json({
        success: false,
        error: "Server configuration error - missing environment variables",
        debug: {
          hasUrl: !!supabaseUrl,
          hasServiceKey: !!supabaseServiceKey,
          nodeEnv: process.env.NODE_ENV
        }
      }, { status: 500 })
    }

    // Create Supabase client
    console.log("Creating Supabase client...")
    let supabase
    
    try {
      supabase = createClient(supabaseUrl, supabaseServiceKey, {
        auth: {
          autoRefreshToken: false,
          persistSession: false,
        },
      })
      console.log("✅ Supabase client created")
    } catch (clientError) {
      console.error("❌ Failed to create client:", clientError)
      return NextResponse.json({
        success: false,
        error: "Failed to initialize database client",
        details: clientError instanceof Error ? clientError.message : "Unknown error"
      }, { status: 500 })
    }

    // Test connection
    console.log("Testing connection...")
    try {
      const { data: testData, error: testError } = await supabase
        .from("user_feedback")
        .select("*")
        .limit(1)
      
      console.log("Connection test:", {
        success: !testError,
        error: testError?.message,
        code: testError?.code
      })
      
      if (testError) {
        return NextResponse.json({
          success: false,
          error: "Database connection failed",
          details: {
            message: testError.message,
            code: testError.code,
            details: testError.details
          }
        }, { status: 500 })
      }
    } catch (connectionError) {
      console.error("❌ Connection test failed:", connectionError)
      return NextResponse.json({
        success: false,
        error: "Connection test failed",
        details: connectionError instanceof Error ? connectionError.message : "Unknown error"
      }, { status: 500 })
    }

    // Prepare data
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
    
    console.log("Inserting data:", {
      name: insertData.name,
      hasEmail: !!insertData.email,
      age: insertData.age,
      feedbackType: insertData.feedback_type,
      messageLength: insertData.message.length,
      rating: insertData.rating
    })

    // Insert data
    try {
      const { data, error } = await supabase
        .from("user_feedback")
        .insert(insertData)
        .select()
        .single()

      console.log("Insert result:", {
        success: !error,
        hasData: !!data,
        error: error?.message,
        code: error?.code
      })

      if (error) {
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

      console.log(`✅ Feedback saved successfully: ${data?.id}`)
      console.log("=== SAFE FEEDBACK API END ===")

      return NextResponse.json({
        success: true,
        message: "Feedback submitted successfully",
        id: data?.id,
      })

    } catch (insertError) {
      console.error("❌ Insert failed:", insertError)
      return NextResponse.json({
        success: false,
        error: "Database insert failed",
        details: insertError instanceof Error ? insertError.message : "Unknown error"
      }, { status: 500 })
    }

  } catch (error) {
    console.error("💥 API Error:", error)
    return NextResponse.json({
      success: false,
      error: "Internal server error",
      details: error instanceof Error ? error.message : "Unknown error",
      stack: error instanceof Error ? error.stack : undefined
    }, { status: 500 })
  }
}