import { useState } from 'react'
import Header from './components/Header'
import CodeInput from './components/CodeInput'
import ResultsGrid from './components/ResultsGrid'
import { convertCode } from './services/claude'

export default function App() {
  const [code, setCode] = useState('')
  const [sourceLang, setSourceLang] = useState('javascript')
  const [results, setResults] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState(null)
  const [progress, setProgress] = useState(0)

  const handleConvert = async () => {
    if (!code.trim()) return
    setLoading(true)
    setError(null)
    setResults(null)
    setProgress(0)

    try {
      const data = await convertCode(code, sourceLang, setProgress)
      setResults(data)
      setProgress(100)
    } catch (err) {
      if (err.message === 'API_KEY_MISSING') {
        setError('Falta la API key de Anthropic. Creá un archivo .env con VITE_ANTHROPIC_API_KEY=tu-clave.')
      } else {
        setError(err.message || 'Error desconocido. Intentá de nuevo.')
      }
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={styles.app}>
      <Header />
      <main style={styles.main}>
        <div style={styles.left}>
          <CodeInput
            code={code}
            setCode={setCode}
            sourceLang={sourceLang}
            setSourceLang={setSourceLang}
            onConvert={handleConvert}
            loading={loading}
            progress={progress}
          />
        </div>
        <div style={styles.right}>
          <ResultsGrid
            results={results}
            loading={loading}
            sourceLang={sourceLang}
            error={error}
          />
        </div>
      </main>
    </div>
  )
}

const styles = {
  app: {
    minHeight: '100vh',
    background: '#0D1117',
    display: 'flex',
    flexDirection: 'column',
  },
  main: {
    display: 'grid',
    gridTemplateColumns: '380px 1fr',
    gap: '1.5rem',
    padding: '1.5rem 2rem',
    flex: 1,
    alignItems: 'start',
  },
  left: {
    position: 'sticky',
    top: '1.5rem',
  },
  right: {
    minWidth: 0,
  },
}
