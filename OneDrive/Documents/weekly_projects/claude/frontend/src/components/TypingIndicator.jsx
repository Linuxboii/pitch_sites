export default function TypingIndicator() {
  return (
    <div style={styles.row}>
      <div style={styles.bubble}>
        <span style={{ ...styles.dot, animationDelay: '0ms' }} />
        <span style={{ ...styles.dot, animationDelay: '160ms' }} />
        <span style={{ ...styles.dot, animationDelay: '320ms' }} />
      </div>
      <style>{`
        @keyframes bounce {
          0%, 80%, 100% { transform: translateY(0); }
          40% { transform: translateY(-6px); }
        }
      `}</style>
    </div>
  )
}

const styles = {
  row: { display: 'flex', marginBottom: 12 },
  bubble: {
    background: '#f0f0f0',
    borderRadius: 12,
    borderBottomLeftRadius: 4,
    padding: '14px 18px',
    display: 'flex',
    gap: 4,
    alignItems: 'center',
  },
  dot: {
    display: 'inline-block',
    width: 8,
    height: 8,
    borderRadius: '50%',
    background: '#888',
    animation: 'bounce 1.2s infinite ease-in-out',
  },
}
