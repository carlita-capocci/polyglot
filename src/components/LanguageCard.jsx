import { useEffect, useRef, useState } from 'react'
import hljs from 'highlight.js/lib/core'
import javascript from 'highlight.js/lib/languages/javascript'
import python from 'highlight.js/lib/languages/python'
import java from 'highlight.js/lib/languages/java'
import typescript from 'highlight.js/lib/languages/typescript'
import c from 'highlight.js/lib/languages/c'
import cpp from 'highlight.js/lib/languages/cpp'
import ruby from 'highlight.js/lib/languages/ruby'
import lua from 'highlight.js/lib/languages/lua'
import { LANGUAGES } from '../data/languages'

hljs.registerLanguage('javascript', javascript)
hljs.registerLanguage('python', python)
hljs.registerLanguage('java', java)
hljs.registerLanguage('typescript', typescript)
hljs.registerLanguage('c', c)
hljs.registerLanguage('cpp', cpp)
hljs.registerLanguage('ruby', ruby)
hljs.registerLanguage('lua', lua)

export default function LanguageCard({ langKey, code }) {
  const lang = LANGUAGES[langKey]
  const codeRef = useRef(null)
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    if (codeRef.current && code) {
      if (lang.hljs) {
        codeRef.current.innerHTML = hljs.highlight(code, { language: lang.hljs }).value
      } else {
        codeRef.current.textContent = code
      }
    }
  }, [code, lang.hljs])

  const handleCopy = () => {
    navigator.clipboard.writeText(code)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div style={styles.card}>
      <div style={{ ...styles.cardHeader, borderBottom: `2px solid ${lang.color}` }}>
        <div style={styles.langInfo}>
          <span style={{ ...styles.dot, background: lang.color }} />
          <span style={styles.langName}>{lang.label}</span>
        </div>
        <button onClick={handleCopy} style={styles.copyBtn}>
          {copied ? '✓ Copiado' : 'Copiar'}
        </button>
      </div>
      <div style={styles.codeWrap}>
        <pre style={styles.pre}>
          <code ref={codeRef} style={styles.code} />
        </pre>
      </div>
    </div>
  )
}

const styles = {
  card: {
    background: '#161B22',
    border: '1px solid #30363D',
    borderRadius: '12px',
    overflow: 'hidden',
    display: 'flex',
    flexDirection: 'column',
  },
  cardHeader: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '0.7rem 1rem',
    background: '#0D1117',
  },
  langInfo: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  dot: {
    width: '10px',
    height: '10px',
    borderRadius: '50%',
  },
  langName: {
    color: '#E6EDF3',
    fontWeight: '700',
    fontSize: '0.88rem',
    fontFamily: 'monospace',
  },
  copyBtn: {
    background: 'rgba(255,255,255,0.07)',
    border: '1px solid #30363D',
    color: '#8B949E',
    padding: '0.3rem 0.7rem',
    borderRadius: '6px',
    fontSize: '0.75rem',
    cursor: 'pointer',
  },
  codeWrap: {
    overflow: 'auto',
    maxHeight: '300px',
  },
  pre: {
    margin: 0,
    padding: '1rem',
  },
  code: {
    fontFamily: '"Fira Code", "Cascadia Code", Consolas, monospace',
    fontSize: '0.8rem',
    lineHeight: '1.6',
    background: 'transparent',
  },
}
