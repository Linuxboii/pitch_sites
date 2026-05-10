export default function WelcomeScreen({ onStart }) {
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.heading}>Business Automation Discovery</h1>
        <p style={styles.body}>
          Answer a few questions about your business and we'll identify your
          top automation opportunities. This takes about 5–10 minutes.
        </p>
        <button style={styles.button} onClick={onStart}>
          Get Started
        </button>
      </div>
    </div>
  )
}

const styles = {
  container: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    height: '100vh',
    background: '#f5f5f5',
  },
  card: {
    background: '#fff',
    borderRadius: 12,
    padding: '48px 40px',
    maxWidth: 480,
    width: '100%',
    boxShadow: '0 4px 24px rgba(0,0,0,0.08)',
    textAlign: 'center',
  },
  heading: {
    fontSize: 24,
    fontWeight: 700,
    color: '#111',
    marginBottom: 16,
  },
  body: {
    fontSize: 16,
    color: '#555',
    lineHeight: 1.6,
    marginBottom: 32,
  },
  button: {
    background: '#2563eb',
    color: '#fff',
    border: 'none',
    borderRadius: 8,
    padding: '14px 32px',
    fontSize: 16,
    fontWeight: 600,
    cursor: 'pointer',
  },
}
