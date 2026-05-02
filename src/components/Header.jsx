export default function Header() {
  return (
    <header style={styles.header}>
      <div style={styles.logo}>
        <span style={styles.icon}>⬡</span>
        <span style={styles.name}>Polyglot</span>
      </div>
      <p style={styles.tagline}>Conversor de código entre lenguajes de programación</p>
      <div style={styles.langs}>
        {['JS', 'PY', 'Java', 'TS', 'C', 'C++', 'COBOL', 'Ruby', 'Lua'].map(l => (
          <span key={l} style={styles.badge}>{l}</span>
        ))}
      </div>
    </header>
  )
}

const styles = {
  header: {
    padding: '1.5rem 2rem',
    borderBottom: '1px solid #30363D',
    display: 'flex',
    alignItems: 'center',
    gap: '1.5rem',
    flexWrap: 'wrap',
  },
  logo: {
    display: 'flex',
    alignItems: 'center',
    gap: '0.5rem',
  },
  icon: {
    fontSize: '1.6rem',
    color: '#7C3AED',
  },
  name: {
    fontSize: '1.5rem',
    fontWeight: '800',
    color: '#E6EDF3',
    letterSpacing: '1px',
  },
  tagline: {
    color: '#8B949E',
    fontSize: '0.9rem',
    flex: 1,
  },
  langs: {
    display: 'flex',
    gap: '0.4rem',
    flexWrap: 'wrap',
  },
  badge: {
    background: 'rgba(124,58,237,0.15)',
    color: '#A78BFA',
    border: '1px solid rgba(124,58,237,0.3)',
    padding: '0.2rem 0.6rem',
    borderRadius: '999px',
    fontSize: '0.75rem',
    fontWeight: '600',
    fontFamily: 'monospace',
  },
}
