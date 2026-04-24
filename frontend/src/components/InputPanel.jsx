import { useState } from 'react'
import styles from './InputPanel.module.css'

export default function InputPanel({ onSubmit, isLoading }) {
  const [input, setInput] = useState('')

  const handleExample = () => {
    const example = ["A->B", "A->C", "B->D", "B->E", "C->F", "G->H", "H->G", "A->B", "1->2", "AB->C", "X->X", "Z->Y", "Y->W"].join('\n')
    setInput(example)
  }

  const handleClear = () => setInput('')

  const handleSubmit = () => {
    if (!input.trim()) return
    onSubmit(input)
  }

  return (
    <section className={styles.panel}>
      <div className={styles.header}>
        <h2 className={styles.title}>
          <span className={styles.icon}>⌨</span> Edge Input
        </h2>
        <div className={styles.actions}>
          <button onClick={handleExample} className={styles.btnGhost}>Load Example</button>
          <button onClick={handleClear} className={styles.btnGhost}>Clear</button>
        </div>
      </div>

      <div className={styles.inputGroup}>
        <label className={styles.label}>
          Node Edge Strings
          <span className={styles.hint}>One per line or comma-separated · Format: <code>A-&gt;B</code></span>
        </label>
        <textarea
          className={styles.textarea}
          value={input}
          onChange={(e) => setInput(e.target.value)}
          placeholder="A->B&#10;A->C&#10;B->D"
          rows="10"
          spellCheck="false"
        />
        <p className={styles.helper}>Single uppercase letters only.</p>
      </div>

      <button 
        onClick={handleSubmit} 
        className={`${styles.btnPrimary} ${isLoading ? styles.loading : ''}`}
        disabled={isLoading}
      >
        <span className={styles.btnText}>{isLoading ? 'Processing...' : 'Analyze Hierarchy'}</span>
        {!isLoading && <span className={styles.btnIcon}>→</span>}
      </button>
    </section>
  )
}
