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
  const apiKey = import.meta.env.VITE_OPENROUTER_API_KEY
  if (!apiKey || apiKey === 'your-api-key-here') {
    throw new Error('API_KEY_MISSING')
  }

  const targetLanguages = LANGUAGE_KEYS.filter(l => l !== sourceLanguage)
  const keysDoc = targetLanguages.map(k => `"${k}"`).join(', ')

  const userMessage = `Translate this ${sourceLanguage} code to all other languages.
Return a JSON object with exactly these keys: ${keysDoc}

\`\`\`${sourceLanguage}
${code}
\`\`\``

  const response = await fetch('https://openrouter.ai/api/v1/chat/completions', {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      model: 'nvidia/nemotron-3-super-120b-a12b:free',
      stream: true,
      max_tokens: 16000,
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: userMessage },
      ],
    }),
  })

  if (!response.ok) {
    const err = await response.text()
    throw new Error(`${response.status} ${err}`)
  }

  const reader = response.body.getReader()
  const decoder = new TextDecoder()
  let fullText = ''
  let buffer = ''

  while (true) {
    const { done, value } = await reader.read()
    if (done) break

    buffer += decoder.decode(value, { stream: true })
    const lines = buffer.split('\n')
    buffer = lines.pop()

    for (const line of lines) {
      if (!line.startsWith('data: ')) continue
      const data = line.slice(6).trim()
      if (data === '[DONE]') continue
      try {
        const parsed = JSON.parse(data)
        const delta = parsed.choices?.[0]?.delta?.content || ''
        fullText += delta
        onProgress?.(Math.min(90, fullText.length / 100))
      } catch {
        // skip malformed chunks
      }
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
