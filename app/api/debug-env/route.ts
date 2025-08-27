// // Create this file at: app/api/debug-env/route.ts
// import { NextResponse } from "next/server"

// export async function GET() {
//   try {
//     const envCheck = {
//       nodeEnv: process.env.NODE_ENV,
//       timestamp: new Date().toISOString(),
      
//       // Check if environment variables exist
//       hasSupabaseUrl: !!process.env.NEXT_PUBLIC_SUPABASE_URL,
//       hasAnonKey: !!process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY,
//       hasServiceKey: !!process.env.SUPABASE_SERVICE_ROLE_KEY,
      
//       // Show partial values (safe to expose)
//       urlStart: process.env.NEXT_PUBLIC_SUPABASE_URL?.substring(0, 30),
//       anonKeyStart: process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY?.substring(0, 20),
//       serviceKeyStart: process.env.SUPABASE_SERVICE_ROLE_KEY?.substring(0, 20),
      
//       // Validate URL format
//       urlValid: (() => {
//         try {
//           const url = process.env.NEXT_PUBLIC_SUPABASE_URL
//           if (!url) return false
//           const parsed = new URL(url)
//           return parsed.hostname.includes('supabase.co')
//         } catch {
//           return false
//         }
//       })(),
      
//       // Check all environment variables (don't expose values)
//       allEnvKeys: Object.keys(process.env).filter(key => 
//         key.includes('SUPABASE') || key.includes('NEXT_PUBLIC')
//       )
//     }
    
//     return NextResponse.json(envCheck)
    
//   } catch (error) {
//     return NextResponse.json({
//       error: 'Failed to check environment',
//       message: error instanceof Error ? error.message : 'Unknown error'
//     }, { status: 500 })
//   }
// }