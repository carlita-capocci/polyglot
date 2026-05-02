import LanguageCard from './LanguageCard'
import { LANGUAGE_KEYS } from '../data/languages'

export default function ResultsGrid({ results, loading, sourceLang, error }) {
  const targetLangs = LANGUAGE_KEYS.filter(k => k !== sourceLang)

  if (error) {
    return (
      <div style={styles.centerBox}>
        <span style={styles.errorIcon}>⚠</span>
        <p style={styles.errorTitle}>Ocurrió un error</p>
        <p style={styles.errorMsg}>{error}</p>
      </div>
    )
  }

  if (loading) {
    return (
      <div style={styles.centerBox}>
        <div style={styles.spinner} />
        <p style={styles.loadingTitle}>Traduciendo tu código...</p>
        <p style={styles.loadingSubtitle}>Claude Opus 4.7 está convirtiendo a 7 lenguajes simultáneamente</p>
        <div style={styles.langDots}>
          {targetLangs.map((l, i) => (
            <span
              key={l}
              style={{
                ...styles.langDot,
                animationDelay: `${i * 0.15}s`,
              }}
            >
              {l}
            </span>
          ))}
        </div>
      </div>
    )
  }

  if (!results) {
    return (
      <div style={styles.centerBox}>
        <span style={styles.emptyIcon}>⬡</span>
        <p style={styles.emptyTitle}>Listo para convertir</p>
        <p style={styles.emptySubtitle}>
          Escribí o pegá tu código a la izquierda, elegí el lenguaje de origen y hacé click en <strong>Convertir</strong>.
        </p>
      </div>
    )
  }

  return (
    <div>
      <div style={styles.resultsHeader}>
        <h2 style={styles.resultsTitle}>
          Conversiones generadas
          <span style={styles.count}>{Object.keys(results).length} lenguajes</span>
        </h2>
      </div>
      <div style={styles.grid}>
        {targetLangs.map(lang => (
          results[lang] ? (
            <LanguageCard key={lang} langKey={lang} code={results[lang]} />
          ) : null
        ))}
      </div>
    </div>
  )
}

const styles = {
  centerBox: {
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    justifyContent: 'center',
    minHeight: '400px',
    gap: '0.75rem',
    textAlign: 'center',
    padding: '2rem',
  },
  emptyIcon: {
    fontSize: '3rem',
    color: '#30363D',
    marginBottom: '0.5rem',
  },
  emptyTitle: {
    color: '#E6EDF3',
    fontSize: '1.2rem',
    fontWeight: '600',
  },
  emptySubtitle: {
    color: '#8B949E',
    fontSize: '0.95rem',
    maxWidth: '400px',
    lineHeight: '1.6',
  },
  spinner: {
    width: '40px',
    height: '40px',
    border: '3px solid #30363D',
    borderTop: '3px solid #7C3AED',
    borderRadius: '50%',
    animation: 'spin 0.8s linear infinite',
    marginBottom: '0.5rem',
  },
  loadingTitle: {
    color: '#E6EDF3',
    fontSize: '1.1rem',
    fontWeight: '600',
  },
  loadingSubtitle: {
    color: '#8B949E',
    fontSize: '0.85rem',
    maxWidth: '360px',
  },
  langDots: {
    display: 'flex',
    gap: '0.5rem',
    flexWrap: 'wrap',
    justifyContent: 'center',
    marginTop: '0.5rem',
  },
  langDot: {
    background: 'rgba(124,58,237,0.15)',
    color: '#A78BFA',
    border: '1px solid rgba(124,58,237,0.3)',
    padding: '0.2rem 0.7rem',
    borderRadius: '999px',
    fontSize: '0.75rem',
    fontFamily: 'monospace',
    fontWeight: '600',
    animation: 'pulse 1.5s ease-in-out infinite',
  },
  errorIcon: {
    fontSize: '2.5rem',
    color: '#F85149',
  },
  errorTitle: {
    color: '#F85149',
    fontSize: '1.1rem',
    fontWeight: '600',
  },
  errorMsg: {
    color: '#8B949E',
    fontSize: '0.9rem',
    maxWidth: '400px',
  },
  resultsHeader: {
    marginBottom: '1.5rem',
  },
  resultsTitle: {
    color: '#E6EDF3',
    fontSize: '1.1rem',
    fontWeight: '700',
    display: 'flex',
    alignItems: 'center',
    gap: '0.75rem',
  },
  count: {
    background: 'rgba(124,58,237,0.15)',
    color: '#A78BFA',
    border: '1px solid rgba(124,58,237,0.3)',
    padding: '0.2rem 0.7rem',
    borderRadius: '999px',
    fontSize: '0.78rem',
    fontWeight: '600',
  },
  grid: {
    display: 'grid',
    gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))',
    gap: '1rem',
  },
}
