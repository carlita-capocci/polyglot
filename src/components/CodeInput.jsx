import { LANGUAGES } from '../data/languages'

const EXAMPLE_CODE = `function fibonacci(n) {
  if (n <= 1) return n;
  return fibonacci(n - 1) + fibonacci(n - 2);
}

console.log(fibonacci(10));`

export default function CodeInput({ code, setCode, sourceLang, setSourceLang, onConvert, loading, progress }) {
  return (
    <div style={styles.panel}>
      <div style={styles.header}>
        <label style={styles.label}>Código fuente</label>
        <button style={styles.exampleBtn} onClick={() => setCode(EXAMPLE_CODE)}>
          Cargar ejemplo
        </button>
      </div>

      <textarea
        value={code}
        onChange={e => setCode(e.target.value)}
        placeholder="Pegá o escribí tu código aquí..."
        style={styles.textarea}
        spellCheck={false}
      />

      <div style={styles.controls}>
        <div style={styles.langField}>
          <label style={styles.selectLabel}>Lenguaje de origen</label>
          <select
            value={sourceLang}
            onChange={e => setSourceLang(e.target.value)}
            style={styles.select}
            disabled={loading}
          >
            {Object.entries(LANGUAGES).map(([key, { label }]) => (
              <option key={key} value={key}>{label}</option>
            ))}
          </select>
        </div>

        <button
          onClick={onConvert}
          disabled={loading || !code.trim()}
          style={{
            ...styles.btn,
            opacity: (loading || !code.trim()) ? 0.6 : 1,
            cursor: (loading || !code.trim()) ? 'not-allowed' : 'pointer',
          }}
        >
          {loading ? '⟳ Convirtiendo...' : '⬡ Convertir a todos los lenguajes'}
        </button>
      </div>

      {loading && (
        <div style={styles.progressWrap}>
          <div style={{ ...styles.progressBar, width: `${progress}%` }} />
          <p style={styles.progressText}>
            Traduciendo con Claude Opus 4.7... {Math.round(progress)}%
          </p>
        </div>
      )}
    </div>
  )
}

const styles = {
  panel: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    height: '100%',
  },
  header: {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  label: {
    color: '#E6EDF3',
    fontWeight: '600',
    fontSize: '0.9rem',
  },
  exampleBtn: {
    background: 'none',
    border: '1px solid #30363D',
    color: '#8B949E',
    padding: '0.3rem 0.8rem',
    borderRadius: '6px',
    fontSize: '0.8rem',
    cursor: 'pointer',
  },
  textarea: {
    flex: 1,
    minHeight: '340px',
    background: '#0D1117',
    border: '1px solid #30363D',
    borderRadius: '10px',
    color: '#C9D1D9',
    padding: '1rem',
    fontFamily: '"Fira Code", "Cascadia Code", "Consolas", monospace',
    fontSize: '0.88rem',
    lineHeight: '1.6',
    resize: 'vertical',
    outline: 'none',
  },
  controls: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
  },
  langField: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.4rem',
  },
  selectLabel: {
    color: '#8B949E',
    fontSize: '0.8rem',
  },
  select: {
    background: '#161B22',
    border: '1px solid #30363D',
    borderRadius: '8px',
    color: '#C9D1D9',
    padding: '0.6rem 1rem',
    fontSize: '0.9rem',
    outline: 'none',
  },
  btn: {
    background: '#7C3AED',
    color: '#fff',
    padding: '0.85rem',
    borderRadius: '10px',
    fontWeight: '700',
    fontSize: '0.95rem',
    border: 'none',
    letterSpacing: '0.3px',
  },
  progressWrap: {
    borderRadius: '8px',
    overflow: 'hidden',
    background: '#21262D',
  },
  progressBar: {
    height: '4px',
    background: 'linear-gradient(90deg, #7C3AED, #A78BFA)',
    transition: 'width 0.3s ease',
  },
  progressText: {
    color: '#8B949E',
    fontSize: '0.8rem',
    padding: '0.5rem 1rem',
    textAlign: 'center',
  },
}
