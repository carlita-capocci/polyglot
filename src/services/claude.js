import Anthropic from '@anthropic-ai/sdk'
import { LANGUAGE_KEYS } from '../data/languages'

const SYSTEM_PROMPT = `You are an expert multilingual code translator. When given code in one programming language, you translate it faithfully to other programming languages while:
- Preserving the exact logic and functionality
- Using idiomatic, native patterns for each target language
- Handling language-specific requirements:
  * C/C++: include necessary headers, use pointers/manual memory where appropriate
  * Java: wrap in a proper class with main method
  * COBOL: use correct IDENTIFICATION, ENVIRONMENT, DATA, and PROCEDURE DIVISIONS with proper column formatting
  * TypeScript: add appropriate type annotations
  * Ruby: use Ruby idioms (blocks, symbols, etc.)
- Adding necessary boilerplate for each language

Return ONLY a valid JSON object. No markdown code fences, no backticks, no explanation — just raw JSON with language keys as properties and translated code as string values.`

export async function convertCode(code, sourceLanguage, onProgress) {
  const apiKey = import.meta.env.VITE_ANTHROPIC_API_KEY
  if (!apiKey || apiKey === 'your-api-key-here') {
    throw new Error('API_KEY_MISSING')
  }

  const client = new Anthropic({
    apiKey,
    dangerouslyAllowBrowser: true,
  })

  const targetLanguages = LANGUAGE_KEYS.filter(l => l !== sourceLanguage)
  const keysDoc = targetLanguages.map(k => `"${k}"`).join(', ')

  const userMessage = `Translate this ${sourceLanguage} code to all other languages.
Return a JSON object with exactly these keys: ${keysDoc}

\`\`\`${sourceLanguage}
${code}
\`\`\``

  const stream = client.messages.stream({
    model: 'claude-opus-4-7',
    max_tokens: 16000,
    thinking: { type: 'adaptive' },
    system: [
      {
        type: 'text',
        text: SYSTEM_PROMPT,
        cache_control: { type: 'ephemeral' },
      },
    ],
    messages: [{ role: 'user', content: userMessage }],
  })

  let fullText = ''

  for await (const event of stream) {
    if (event.type === 'content_block_delta' && event.delta.type === 'text_delta') {
      fullText += event.delta.text
      onProgress?.(Math.min(90, fullText.length / 100))
    }
  }

  onProgress?.(95)

  try {
    return JSON.parse(fullText)
  } catch {
    const match = fullText.match(/\{[\s\S]*\}/)
    if (match) return JSON.parse(match[0])
    throw new Error('No se pudo interpretar la respuesta. Intentá de nuevo.')
  }
}
