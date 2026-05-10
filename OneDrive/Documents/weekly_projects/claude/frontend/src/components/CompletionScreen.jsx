export default function CompletionScreen() {
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <div style={styles.icon}>✓</div>
        <h1 style={styles.heading}>You're all set!</h1>
        <p style={styles.body}>
          Thank you for sharing details about your business. We'll review your
          profile and reach out with tailored automation recommendations soon.
        </p>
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
  icon: { fontSize: 48, color: '#16a34a', marginBottom: 16 },
  heading: { fontSize: 24, fontWeight: 700, color: '#111', marginBottom: 16 },
  body: { fontSize: 16, color: '#555', lineHeight: 1.6 },
}
