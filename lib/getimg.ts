import type { ResponseType } from "./promptai"

const GETIMG_KEY = process.env.GETIMG_API_KEY
const GETIMG_URL = "https://api.getimg.ai/v1/stable-diffusion-xl/text-to-image"

const MODEL_CARTOON = process.env.GETIMG_MODEL_CARTOON || "real-cartoon-xl-v6"
const MODEL_REAL = process.env.GETIMG_MODEL_REAL || "stable-diffusion-xl-v1-0"

const NEGATIVE_COMMON = [
  "violence",
  "blood",
  "gore",
  "injury",
  "weapon",
  "nudity",
  "adult content",
  "brand logos",
  "celebrities",
  "political figures",
  "religious symbols",
  "text overlay",
  "watermark",
  "signature",
  "low quality",
  "blurry",
  "deformed",
].join(", ")

const NEGATIVE_FOR_KIDS = [NEGATIVE_COMMON, "dark", "scary", "horror", "realistic", "photorealistic", "cinematic"].join(
  ", ",
)

const NEGATIVE_FOR_REAL = [
  NEGATIVE_COMMON,
  "cartoon",
  "anime",
  "clipart",
  "cel shading",
  "3d render",
  "pixar style",
  "illustration",
].join(", ")

const STYLE_KIDS_PREFIX =
  "colorful child-safe cartoon illustration, soft rounded shapes, bright palette, friendly expressions; "

const STYLE_REAL_PREFIX = "realistic photographic style, natural lighting, accurate proportions; "

type GetImgPayload = {
  model: string
  prompt: string
  negative_prompt: string
  width: number
  height: number
  steps: number
  guidance: number
  response_format: "b64" | "url"
  samples: number
  seed?: number
}

function buildPayload(imagePrompt: string, responseType: ResponseType): GetImgPayload {
  const isKids = responseType === "friendly"

  const model = isKids ? MODEL_CARTOON : MODEL_REAL
  const negative_prompt = isKids ? NEGATIVE_FOR_KIDS : NEGATIVE_FOR_REAL
  const stylePrefix = isKids ? STYLE_KIDS_PREFIX : STYLE_REAL_PREFIX

  const prompt = `${stylePrefix}${imagePrompt}`

  return {
    model,
    prompt,
    negative_prompt,
    width: 640,
    height: 640,
    steps: 28,
    guidance: 7.5,
    response_format: "b64",
    samples: 1,
  }
}

/**
 * Generate an image from getimg.ai.
 * - `responseType` controls style: kids cartoon vs realistic.
 * - `imagePrompt` should describe the scene clearly.
 */
export async function generateWordImage(imagePrompt: string, responseType: ResponseType = "simple"): Promise<string> {
  if (!GETIMG_KEY) {
    console.error("❌ GETIMG_API_KEY missing; returning placeholder.")
    return placeholderURL(imagePrompt)
  }

  const payload = buildPayload(imagePrompt, responseType)

  const tries = 2
  for (let attempt = 1; attempt <= tries; attempt++) {
    try {
      const res = await fetch(GETIMG_URL, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${GETIMG_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      })

      if (!res.ok) {
        const text = await safeText(res)
        console.error(`❌ getimg.ai error [${res.status}] attempt ${attempt}/${tries}:`, text)

        if (res.status === 401) console.error("🔐 AUTH ERROR: Check GETIMG_API_KEY")
        if (res.status === 400) console.error("🧾 BAD REQUEST: Verify payload/model availability")
        if (res.status === 429) console.error("⏳ RATE LIMIT: Slow down requests or upgrade plan")

        // Retry only on 429/5xx; otherwise break
        if (res.status === 429 || (res.status >= 500 && attempt < tries)) {
          await delay(600)
          continue
        }
        return placeholderURL(imagePrompt)
      }

      const data = await res.json()
      const url = extractImageUrl(data)
      if (!url) {
        console.error("⚠️ Unexpected getimg.ai response shape:", JSON.stringify(data, null, 2))
        return placeholderURL(imagePrompt)
      }

      console.log("✅ Image generated with getimg.ai:", payload.model)
      return url
    } catch (err) {
      console.error(`💥 Network/parse error attempt ${attempt}/${tries}:`, err)
      if (attempt < tries) {
        await delay(400)
        continue
      }
      return placeholderURL(imagePrompt)
    }
  }

  return placeholderURL(imagePrompt)
}

function extractImageUrl(data: any): string | null {
  if (!data) return null

  if (typeof data.url === "string" && data.url) return data.url

  if (typeof data.image === "string" && data.image) {
    return data.image.startsWith("data:") ? data.image : `data:image/png;base64,${data.image}`
  }

  if (Array.isArray(data.images) && data.images.length > 0) {
    const first = data.images[0]
    if (typeof first === "string") {
      return first.startsWith("data:") ? first : `data:image/png;base64,${first}`
    }
    if (first && typeof first.url === "string") return first.url
  }
  return null
}

function placeholderURL(text: string) {
  const url = `/placeholder.svg?height=640&width=640&text=${encodeURIComponent(text.slice(0, 50))}`
  console.log("🔄 Using placeholder URL:", url)
  return url
}

export function isGetImgConfigured(): boolean {
  const configured = !!GETIMG_KEY
  console.log(`🔍 isGetImgConfigured: ${configured}`)
  return configured
}

async function safeText(res: Response): Promise<string> {
  try {
    return await res.text()
  } catch {
    return "<no-body>"
  }
}

function delay(ms: number) {
  return new Promise((r) => setTimeout(r, ms))
}
