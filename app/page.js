'use client'
import { useState } from 'react'

export default function Home() {
  const [prompt, setPrompt] = useState('')
  const [language, setLanguage] = useState('English')
  const [generatedCode, setGeneratedCode] = useState('')
  const [loading, setLoading] = useState(false)

  const generateWebsite = async () => {
    setLoading(true)
    try {
      const response = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt, language })
      })
      const data = await response.json()
      setGeneratedCode(data.html)
    } catch (error) {
      alert('Error: ' + error.message)
    }
    setLoading(false)
  }

  return (
    <div style={{ maxWidth: '1200px', margin: '0 auto', padding: '20px' }}>
      <h1>🔥 HackerVibecode - AI Website Builder</h1>
      <p>Vibe coding with DeepSeek AI - Multi-language support</p>
      
      <div style={{ display: 'flex', gap: '10px', margin: '20px 0' }}>
        <select 
          value={language}
          onChange={(e) => setLanguage(e.target.value)}
          style={{ padding: '10px', borderRadius: '5px' }}
        >
          <option>English</option>
          <option>Hindi</option>
          <option>Urdu</option>
          <option>Spanish</option>
          <option>French</option>
          <option>Arabic</option>
        </select>
        
        <input
          type="text"
          placeholder="Describe your dream website..."
          value={prompt}
          onChange={(e) => setPrompt(e.target.value)}
          style={{ flex: 1, padding: '10px', borderRadius: '5px' }}
        />
        
        <button 
          onClick={generateWebsite}
          disabled={loading}
          style={{
            padding: '10px 30px',
            background: '#0070f3',
            color: 'white',
            border: 'none',
            borderRadius: '5px',
            cursor: 'pointer'
          }}
        >
          {loading ? 'Generating...' : '🚀 Generate'}
        </button>
      </div>

      {generatedCode && (
        <div style={{ 
          border: '1px solid #ddd', 
          borderRadius: '10px',
          padding: '20px',
          background: '#f5f5f5'
        }}>
          <h3>📱 Your Generated Website:</h3>
          <div dangerouslySetInnerHTML={{ __html: generatedCode }} />
          <button 
            onClick={() => {
              const blob = new Blob([generatedCode], {type: 'text/html'})
              const a = document.createElement('a')
              a.href = URL.createObjectURL(blob)
              a.download = 'website.html'
              a.click()
            }}
            style={{ marginTop: '10px', padding: '10px 20px', background: 'green', color: 'white', border: 'none', borderRadius: '5px' }}
          >
            ⬇️ Download HTML
          </button>
        </div>
      )}
    </div>
  )
}
