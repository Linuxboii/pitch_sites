import { useState, useRef, useEffect } from 'react'
import MessageBubble from './MessageBubble'
import TypingIndicator from './TypingIndicator'
import { sendMessage } from '../api'

export default function ChatWindow({ sessionId, onConversationComplete }) {
  const [messages, setMessages] = useState([])
  const [input, setInput] = useState('')
  const [isTyping, setIsTyping] = useState(false)
  const [isSending, setIsSending] = useState(false)
  const bottomRef = useRef(null)

  useEffect(() => {
    triggerAssistantTurn([], '__START__')
  }, [])

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages, isTyping])

  async function triggerAssistantTurn(history, userMessage) {
    setIsTyping(true)
    let assistantContent = ''
    let firstChunk = true

    await sendMessage(
      sessionId,
      history,
      userMessage,
      (chunk) => {
        assistantContent += chunk
        if (firstChunk) {
          firstChunk = false
          setIsTyping(false)
        }
        setMessages((prev) => {
          const last = prev[prev.length - 1]
          if (last?.role === 'assistant' && last.streaming) {
            return [...prev.slice(0, -1), { role: 'assistant', content: assistantContent, streaming: true }]
          }
          return [...prev, { role: 'assistant', content: assistantContent, streaming: true }]
        })
      },
      (conversationComplete) => {
        setIsTyping(false)
        setMessages((prev) => {
          const last = prev[prev.length - 1]
          if (last?.streaming) {
            return [...prev.slice(0, -1), { role: 'assistant', content: last.content }]
          }
          return prev
        })
        if (conversationComplete) {
          // Build final history from what we know — avoids React state timing issues
          const userEntry = userMessage !== '__START__'
            ? [{ role: 'user', content: userMessage }]
            : []
          const finalHistory = [
            ...history,
            ...userEntry,
            { role: 'assistant', content: assistantContent },
          ]
          onConversationComplete(finalHistory)
        }
      }
    )
  }

  async function handleSend() {
    if (!input.trim() || isSending) return
    const userMessage = input.trim()
    // Snapshot current history BEFORE adding the new user message
    const currentHistory = messages
      .filter((m) => !m.streaming)
      .map(({ streaming: _s, ...m }) => m)
    setMessages((prev) => [...prev, { role: 'user', content: userMessage }])
    setInput('')
    setIsSending(true)
    await triggerAssistantTurn(currentHistory, userMessage)
    setIsSending(false)
  }

  function handleKeyDown(e) {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  return (
    <div style={styles.container}>
      <div style={styles.messages}>
        {messages.map((msg, i) => (
          <MessageBubble key={i} role={msg.role} content={msg.content} />
        ))}
        {isTyping && <TypingIndicator />}
        <div ref={bottomRef} />
      </div>
      <div style={styles.inputRow}>
        <textarea
          style={styles.textarea}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Type your answer..."
          rows={2}
          disabled={isTyping || isSending}
        />
        <button
          style={{
            ...styles.sendBtn,
            opacity: (isTyping || isSending || !input.trim()) ? 0.4 : 1,
          }}
          onClick={handleSend}
          disabled={isTyping || isSending || !input.trim()}
        >
          Send
        </button>
      </div>
    </div>
  )
}

const styles = {
  container: {
    display: 'flex',
    flexDirection: 'column',
    height: '100vh',
    maxWidth: 720,
    margin: '0 auto',
  },
  messages: {
    flex: 1,
    overflowY: 'auto',
    padding: '24px 16px',
  },
  inputRow: {
    display: 'flex',
    gap: 8,
    padding: '12px 16px',
    borderTop: '1px solid #e5e5e5',
    background: '#fff',
  },
  textarea: {
    flex: 1,
    resize: 'none',
    border: '1px solid #ddd',
    borderRadius: 8,
    padding: '10px 12px',
    fontSize: 15,
    fontFamily: 'inherit',
  },
  sendBtn: {
    background: '#2563eb',
    color: '#fff',
    border: 'none',
    borderRadius: 8,
    padding: '0 20px',
    fontWeight: 600,
    cursor: 'pointer',
    fontSize: 15,
  },
}
