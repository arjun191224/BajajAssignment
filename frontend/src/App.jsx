import { useState } from 'react'
import Header from './components/Header'
import InputPanel from './components/InputPanel'
import ResultsPanel from './components/ResultsPanel'

function App() {
  const [results, setResults] = useState(null)
  const [error, setError] = useState(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleSubmit = async (inputString) => {
    setIsLoading(true)
    setError(null)
    
    // Parse input (comma or newline separated)
    const data = inputString
      .split(/[\n,]+/)
      .map(s => s.trim())
      .filter(Boolean)

    try {
      const response = await fetch(`${import.meta.env.VITE_API_BASE}/bfhl`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data })
      })

      if (!response.ok) {
        const errJson = await response.json().catch(() => ({}))
        throw new Error(errJson.error || `Server error: ${response.status}`)
      }

      const json = await response.json()
      setResults(json)
    } catch (err) {
      console.error('Fetch error:', err)
      setError(err.message)
      setResults(null)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="app-container">
      <div className="bg-particles">
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
      </div>

      <div className="app-wrapper">
        <Header />
        
        <main className="main-content">
          <InputPanel onSubmit={handleSubmit} isLoading={isLoading} />
          <ResultsPanel data={results} error={error} />
        </main>

        <footer className="footer">
          <p>SRM Full Stack Engineering Challenge &nbsp;·&nbsp; POST <code>/bfhl</code></p>
        </footer>
      </div>

      <style jsx="true">{`
        .app-container {
          position: relative;
          z-index: 1;
        }
        .app-wrapper {
          max-width: 1280px;
          margin: 0 auto;
          padding: 1.5rem 1.5rem 3rem;
          min-height: 100vh;
          display: flex;
          flex-direction: column;
        }
        .main-content {
          display: grid;
          grid-template-columns: 1fr 1.4fr;
          gap: 1.5rem;
          flex: 1;
          align-items: start;
        }
        .footer {
          text-align: center;
          padding: 2rem 1.5rem 1rem;
          font-size: 0.75rem;
          color: var(--text-muted);
        }
        code { color: var(--accent-primary); }

        @media (max-width: 900px) {
          .main-content { grid-template-columns: 1fr; }
        }
      `}</style>
    </div>
  )
}

export default App
