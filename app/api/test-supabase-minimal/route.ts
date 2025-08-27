// // Create this file at: app/api/test-supabase-minimal/route.ts
// import { NextResponse } from "next/server"
// import { createClient } from "@supabase/supabase-js"

// export async function GET() {
//   try {
//     console.log("=== MINIMAL SUPABASE TEST ===")
    
//     // Get environment variables directly
//     const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL
//     const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY
    
//     console.log("Environment check:")
//     console.log("- URL exists:", !!supabaseUrl)
//     console.log("- Service key exists:", !!supabaseServiceKey)
//     console.log("- URL:", supabaseUrl?.substring(0, 50))
    
//     if (!supabaseUrl || !supabaseServiceKey) {
//       return NextResponse.json({
//         success: false,
//         error: "Missing environment variables",
//         debug: {
//           hasUrl: !!supabaseUrl,
//           hasServiceKey: !!supabaseServiceKey
//         }
//       }, { status: 500 })
//     }
    
//     // Create Supabase client directly (bypass lib/supabase.ts)
//     console.log("Creating Supabase client...")
//     const supabase = createClient(supabaseUrl, supabaseServiceKey, {
//       auth: {
//         autoRefreshToken: false,
//         persistSession: false,
//       },
//     })
    
//     console.log("Testing connection...")
    
//     // Test with a simple query first
//     const { data, error } = await supabase
//       .from("user_feedback")
//       .select("*")
//       .limit(1)
    
//     console.log("Query result:", {
//       success: !error,
//       dataLength: data?.length,
//       error: error?.message,
//       errorCode: error?.code,
//       errorDetails: error?.details
//     })
    
//     if (error) {
//       return NextResponse.json({
//         success: false,
//         error: "Supabase query failed",
//         details: {
//           message: error.message,
//           code: error.code,
//           details: error.details,
//           hint: error.hint
//         }
//       }, { status: 500 })
//     }
    
//     return NextResponse.json({
//       success: true,
//       message: "Supabase connection successful",
//       data: {
//         recordsFound: data?.length || 0,
//         canConnect: true
//       }
//     })
    
//   } catch (error) {
//     console.error("Test error:", error)
//     return NextResponse.json({
//       success: false,
//       error: "Test failed",
//       details: error instanceof Error ? error.message : "Unknown error"
//     }, { status: 500 })
//   }
// }