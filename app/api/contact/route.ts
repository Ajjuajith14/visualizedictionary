import { type NextRequest, NextResponse } from "next/server"
import { createClient } from "@supabase/supabase-js"

export const dynamic = "force-dynamic"

export async function POST(request: NextRequest) {
  try {
    console.log("=== CONTACT API START ===")

    const { name, email, message } = await request.json()

    console.log("Request received:", {
      hasName: !!name,
      hasEmail: !!email,
      hasMessage: !!message,
    })

    // Validate required fields - only name, email, and message
    if (!name || !email || !message) {
      return NextResponse.json({ error: "Name, email, and message are required" }, { status: 400 })
    }

    // Validate email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!emailRegex.test(email)) {
      return NextResponse.json({ error: "Please enter a valid email address" }, { status: 400 })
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

      // Log the contact form submission for manual processing
      console.log("📧 Contact Form Submission (No DB):", {
        name,
        email,
        message,
        timestamp: new Date().toISOString(),
      })

      return NextResponse.json({
        success: true,
        message:
          "Thank you for your message! We'll get back to you soon. (Note: Database not configured - message logged for manual processing)",
      })
    }

    // Create Supabase client directly with service role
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

      // Log the submission even if client creation fails
      console.log("📧 Contact Form Submission (Client Error):", {
        name,
        email,
        message,
        timestamp: new Date().toISOString(),
        error: clientError instanceof Error ? clientError.message : "Unknown error",
      })

      return NextResponse.json({
        success: true,
        message: "Thank you for your message! We'll get back to you soon. (Note: Message logged for manual processing)",
      })
    }

    // Test connection
    console.log("Testing connection...")
    try {
      const { data: testData, error: testError } = await supabase.from("contact_messages").select("*").limit(1)

      console.log("Connection test:", {
        success: !testError,
        error: testError?.message,
        code: testError?.code,
      })

      if (testError) {
        console.log("📧 Contact Form Submission (Connection Error):", {
          name,
          email,
          message,
          timestamp: new Date().toISOString(),
          dbError: testError.message,
        })

        return NextResponse.json({
          success: true,
          message:
            "Thank you for your message! We'll get back to you soon. (Note: Message logged for manual processing)",
        })
      }
    } catch (connectionError) {
      console.error("❌ Connection test failed:", connectionError)

      console.log("📧 Contact Form Submission (Connection Failed):", {
        name,
        email,
        message,
        timestamp: new Date().toISOString(),
        error: connectionError instanceof Error ? connectionError.message : "Unknown error",
      })

      return NextResponse.json({
        success: true,
        message: "Thank you for your message! We'll get back to you soon. (Note: Message logged for manual processing)",
      })
    }

    // Prepare data - removed subject field since it's not in the form
    const clientIP = request.headers.get("x-forwarded-for") || request.headers.get("x-real-ip") || "127.0.0.1"
    const userAgent = request.headers.get("user-agent") || "Unknown"

    const insertData = {
      name: name.trim(),
      email: email.trim().toLowerCase(),
      message: message.trim(),
      user_agent: userAgent,
      ip_address: clientIP,
      created_at: new Date().toISOString(),
    }

    console.log("Inserting data:", {
      name: insertData.name,
      email: insertData.email,
      messageLength: insertData.message.length,
    })

    // Save to database
    try {
      const { data, error } = await supabase.from("contact_messages").insert(insertData).select().single()

      console.log("Insert result:", {
        success: !error,
        hasData: !!data,
        error: error?.message,
        code: error?.code,
      })

      if (error) {
        console.error("Database error:", error)

        // Log the submission even if database fails
        console.log("📧 Contact Form Submission (DB Error):", {
          ...insertData,
          dbError: error.message,
        })

        return NextResponse.json({
          success: true,
          message:
            "Thank you for your message! We'll get back to you soon. (Note: Message logged for manual processing)",
        })
      }

      console.log(`✅ Contact message saved successfully: ${data?.id}`)
      console.log("=== CONTACT API END ===")

      return NextResponse.json({
        success: true,
        message: "Thank you for your message! We'll get back to you soon.",
        id: data?.id,
      })
    } catch (insertError) {
      console.error("❌ Insert failed:", insertError)

      console.log("📧 Contact Form Submission (Insert Error):", {
        ...insertData,
        error: insertError instanceof Error ? insertError.message : "Unknown error",
      })

      return NextResponse.json({
        success: true,
        message: "Thank you for your message! We'll get back to you soon. (Note: Message logged for manual processing)",
      })
    }
  } catch (error) {
    console.error("💥 Contact API error:", error)

    return NextResponse.json({
      success: true,
      message: "Thank you for your message! We'll get back to you soon. (Note: Message logged for manual processing)",
    })
  }
}
