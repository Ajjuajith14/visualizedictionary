import OpenAI from "openai"
import type { ResponseType } from "./promptai"
import { buildPrompt } from "./promptai"

// Lazy initialization to avoid build-time errors
let openaiClient: OpenAI | null = null

function getOpenAIClient() {
  if (!openaiClient) {
    const apiKey = process.env.OPENAI_API_KEY
    console.log(`🔑 OpenAI API Key configured: ${apiKey ? "Yes" : "No"}`)

    if (!apiKey) {
      console.log("⚠️ OpenAI client not available, using fallback")
      return null
    }

    try {
      openaiClient = new OpenAI({ apiKey })
      console.log("✅ OpenAI client initialized successfully")
    } catch (error) {
      console.error("❌ Failed to initialize OpenAI client:", error)
      return null
    }
  }
  return openaiClient
}

export function isOpenAIConfigured(): boolean {
  return !!process.env.OPENAI_API_KEY
}

const MODEL_NAME = "gpt-3.5-turbo"

export async function generateWordDefinition(
  word: string,
  _definition?: string,
  responseType: ResponseType = "simple",
) {
  console.log(`🤖 Generating definition for word: "${word}" with type: "${responseType}"`)

  const openai = getOpenAIClient()
  if (!openai) {
    const error = new Error("OpenAI not configured - API key missing or invalid")
    console.error("❌ OpenAI configuration error:", error.message)
    throw error
  }

  const { system, user } = buildPrompt(word, responseType)

  try {
    console.log("📡 Making OpenAI API request...")

    const completion = await openai.chat.completions.create({
      model: MODEL_NAME,
      messages: [
        { role: "system", content: system },
        { role: "user", content: user },
      ],
      temperature: 0.4,
      max_tokens: 900,
    })

    const raw = completion.choices[0]?.message?.content
    if (!raw) throw new Error("No response from OpenAI API")

    console.log("🤖 OpenAI raw response:", raw.substring(0, 200) + "...")

    const cleaned = raw
      .trim()
      .replace(/^```json\s*/i, "")
      .replace(/^```\s*/i, "")
      .replace(/```$/, "")
      .replace(/^`+|`+$/g, "")
      .trim()

    // console.log("🧹 Cleaned response:", cleaned.substring(0, 200) + "...")

    const parsed = JSON.parse(cleaned)

    const wordOut: string = parsed.word || word
    const pronunciation: string = parsed.pronunciation || `/${word}/`
    const partOfSpeech: string = parsed.partOfSpeech || "noun"
    const definition: string = parsed.definition || `A basic explanation of "${word}".`
    const trueMeaningNote: string = parsed.trueMeaningNote || "Aligned with standard dictionary usage."
    const simpleExplanation: string = parsed.simpleExplanation || `A simple way to understand "${word}".`
    const realWorldScenario: string =
      typeof parsed.realWorldScenario === "string" && parsed.realWorldScenario.trim().length > 0
        ? parsed.realWorldScenario.trim()
        : `A clear real-world scene showing the meaning of "${word}" in everyday life.`
    const examples: string[] =
      Array.isArray(parsed.examples) && parsed.examples.length > 0
        ? parsed.examples.slice(0, 2)
        : [
            `Example sentence using "${word}" in a common context.`,
            `Another example sentence that clarifies "${word}".`,
          ]

    let imagePrompt: string
    if (typeof parsed.imagePrompt === "string" && parsed.imagePrompt.trim()) {
      imagePrompt = parsed.imagePrompt.trim()
    } else {
      // derive from realWorldScenario with style hints based on responseType
      if (responseType === "friendly") {
        imagePrompt = `${realWorldScenario} — colorful, kid-safe cartoon illustration, clear focal characters, expressive emotions, simple backgrounds.`
      } else {
        imagePrompt = `${realWorldScenario} — realistic/neutral style, natural lighting, accurate details, no cartoon elements.`
      }
    }

    console.log("✅ Successfully parsed OpenAI response")

    return {
      word: wordOut,
      pronunciation,
      partOfSpeech,
      definition,
      trueMeaningNote,
      simpleExplanation,
      realWorldScenario,
      examples,
      imagePrompt,
      meta: { responseType },
    }
  } catch (error) {
    console.error("❌ OpenAI API error details:", error)
    if (error instanceof Error) {
      console.error("❌ Error message:", error.message)
      if (error.message.includes("401")) {
        console.error("❌ AUTHENTICATION ERROR - Check your OPENAI_API_KEY")
      }
    }
    throw error
  }
}
