import { useState, useCallback } from 'react'
import WelcomeScreen from './components/WelcomeScreen'
import ChatWindow from './components/ChatWindow'
import CompletionScreen from './components/CompletionScreen'
import { submitComplete } from './api'

const SCREENS = { WELCOME: 'welcome', CHAT: 'chat', COMPLETE: 'complete' }

function generateSessionId() {
  return crypto.randomUUID()
}

export default function App() {
  const [screen, setScreen] = useState(SCREENS.WELCOME)
  const [sessionId] = useState(generateSessionId)

  const handleStart = useCallback(() => {
    setScreen(SCREENS.CHAT)
  }, [])

  const handleConversationComplete = useCallback(
    async (finalHistory) => {
      setScreen(SCREENS.COMPLETE)
      await submitComplete(sessionId, finalHistory).catch(console.error)
    },
    [sessionId]
  )

  if (screen === SCREENS.WELCOME) {
    return <WelcomeScreen onStart={handleStart} />
  }

  if (screen === SCREENS.CHAT) {
    return (
      <ChatWindow
        sessionId={sessionId}
        onConversationComplete={handleConversationComplete}
      />
    )
  }

  return <CompletionScreen />
}
