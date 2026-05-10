export default function MessageBubble({ role, content }) {
  const isAssistant = role === 'assistant'
  return (
    <div style={{ ...styles.row, justifyContent: isAssistant ? 'flex-start' : 'flex-end' }}>
      <div style={{ ...styles.bubble, ...(isAssistant ? styles.assistant : styles.user) }}>
        {content}
      </div>
    </div>
  )
}

const styles = {
  row: {
    display: 'flex',
    marginBottom: 12,
  },
  bubble: {
    maxWidth: '72%',
    padding: '12px 16px',
    borderRadius: 12,
    fontSize: 15,
    lineHeight: 1.5,
    whiteSpace: 'pre-wrap',
  },
  assistant: {
    background: '#f0f0f0',
    color: '#111',
    borderBottomLeftRadius: 4,
  },
  user: {
    background: '#2563eb',
    color: '#fff',
    borderBottomRightRadius: 4,
  },
}
