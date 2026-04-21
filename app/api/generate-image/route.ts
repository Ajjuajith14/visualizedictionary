import { type NextRequest, NextResponse } from "next/server"
import { generateWordImage } from "@/lib/getimg"
import type { ResponseType } from "@/lib/promptai"
import { enforceUsageLimit, registerGuardFailure, withUsage } from "@/lib/api-usage-guard"

export const dynamic = "force-dynamic"

export async function POST(request: NextRequest) {
  console.log("🖼️ Generate Image API called")
  let usage: { remainingRequests: number; totalLimit: number } | null = null

  try {
    const body = await request.json()
    console.log("📦 Request body:", JSON.stringify(body, null, 2))

    const { imagePrompt, prompt, word, responseType = "simple" } = body
    const guardResult = await enforceUsageLimit(request, {
      input: typeof word === "string" ? word : "",
    })
    if (!guardResult.ok) return guardResult.response
    const { usage: guardUsage, context } = guardResult
    usage = guardUsage
    const fail = (payload: Record<string, unknown>, status: number) => {
      const blockedResponse = registerGuardFailure(context)
      if (blockedResponse) return blockedResponse
      return NextResponse.json(withUsage(payload, guardUsage), { status })
    }

    let finalPrompt = imagePrompt || prompt

    console.log("🔍 Raw prompt type:", typeof finalPrompt)
    console.log("🔍 Raw prompt value:", finalPrompt)

    if (finalPrompt && typeof finalPrompt === "object") {
      console.log("🔄 Converting object prompt to string...")

      if (finalPrompt.keyActionsOrMood) {
        finalPrompt = finalPrompt.keyActionsOrMood
      } else {
        const characters = Array.isArray(finalPrompt.charactersOrObjects)
          ? finalPrompt.charactersOrObjects.join(", ")
          : "children"
        const environment = finalPrompt.environment || "a colorful scene"
        const colors = Array.isArray(finalPrompt.colorsStyleCues)
          ? finalPrompt.colorsStyleCues.join(", ")
          : "bright colors"

        finalPrompt = `A cartoon-style illustration showing ${characters} in ${environment} with ${colors}, child-friendly and educational`
      }

      console.log("✅ Converted to string prompt:", finalPrompt)
    }

    if (!finalPrompt || typeof finalPrompt !== "string" || finalPrompt.trim() === "") {
      console.error("❌ Invalid prompt parameter after processing. Received:", {
        imagePrompt,
        prompt,
        word,
        finalPrompt,
      })
      return fail(
        {
          error: "Image prompt is required and must be a string",
          received: { imagePrompt, prompt, word, finalPrompt },
        },
        400,
      )
    }

    console.log(`🎨 Final prompt: "${finalPrompt.substring(0, 100)}..."`)
    console.log(`🎨 Response type: ${responseType}`)
    console.log("🎨 Generating image...")

    const imageUrl = await generateWordImage(finalPrompt.trim(), responseType as ResponseType)

    if (imageUrl) {
      console.log("✅ Image generation successful")
      return NextResponse.json(withUsage({ image_url: imageUrl }, guardUsage))
    } else {
      console.error("❌ Image generation failed")
      return fail({ error: "Failed to generate image" }, 500)
    }
  } catch (error) {
    console.error("❌ Generate Image API error:", error)
    return NextResponse.json(
      usage
        ? withUsage(
            {
              error: "Failed to generate image",
              details: error instanceof Error ? error.message : "Unknown error",
              timestamp: new Date().toISOString(),
            },
            usage,
          )
        : {
            error: "Failed to generate image",
            details: error instanceof Error ? error.message : "Unknown error",
            timestamp: new Date().toISOString(),
          },
      { status: 500 },
    )
  }
}
