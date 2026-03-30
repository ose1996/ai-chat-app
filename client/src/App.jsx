import { useState } from 'react'

function App() {
  const [message, setMessage] = useState('')
  const [response, setResponse] = useState('')
  const [loading, setLoading] = useState(false)

  const handleSend = async () => {
    if (!message.trim()) return
    setLoading(true)
    setResponse('')

    try {
      const res = await fetch('/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
      })
      const data = await res.json()
      setResponse(data.reply)
    } catch (err) {
      console.error(err)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div style={{ maxWidth: 600, margin: '60px auto', fontFamily: 'sans-serif' }}>
      <h1>AI Chat</h1>
      <textarea
        rows={4}
        style={{ width: '100%', padding: 8, fontSize: 16, boxSizing: 'border-box' }}
        placeholder="Type your message..."
        value={message}
        onChange={(e) => setMessage(e.target.value)}
      />
      <button
        onClick={handleSend}
        disabled={loading}
        style={{ marginTop: 8, padding: '8px 20px', fontSize: 16 }}
      >
        {loading ? 'Sending...' : 'Send'}
      </button>
      {response && (
        <div style={{ marginTop: 24, padding: 16, background: '#f4f4f4', borderRadius: 8 }}>
          <strong>Response:</strong>
          <p style={{ marginTop: 8, whiteSpace: 'pre-wrap' }}>{response}</p>
        </div>
      )}
    </div>
  )
}

export default App
