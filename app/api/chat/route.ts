import { createOpenAI } from '@ai-sdk/openai'
import { streamText } from 'ai'
import { SYSTEM_PROMPT } from '@/lib/prompt'

export const runtime = 'edge'

export async function POST(req: Request) {
  const { messages } = await req.json()

  // Supports both Groq (preferred, fast & free) and OpenAI as fallback
  const useGroq = !!process.env.GROQ_API_KEY

  const provider = useGroq
    ? createOpenAI({
        baseURL: 'https://api.groq.com/openai/v1',
        apiKey: process.env.GROQ_API_KEY ?? '',
      })
    : createOpenAI({
        apiKey: process.env.OPENAI_API_KEY ?? '',
      })

  const model = useGroq
    ? provider('llama-3.3-70b-versatile')
    : provider('gpt-4o-mini')

  const result = await streamText({
    model,
    system: SYSTEM_PROMPT,
    messages,
    maxTokens: 600,
    temperature: 0.8,
  })

  return result.toDataStreamResponse()
}
