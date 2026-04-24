import styles from './Header.module.css'

export default function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.logo}>
        <div className={styles.logoIcon} aria-hidden="true">
          <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
            <circle cx="14" cy="5" r="4" fill="url(#g1)" />
            <circle cx="6"  cy="20" r="4" fill="url(#g1)" />
            <circle cx="22" cy="20" r="4" fill="url(#g1)" />
            <line x1="14" y1="9" x2="6"  y2="16" stroke="url(#g1)" strokeWidth="1.5" />
            <line x1="14" y1="9" x2="22" y2="16" stroke="url(#g1)" strokeWidth="1.5" />
            <defs>
              <linearGradient id="g1" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%"   stopColor="#818cf8" />
                <stop offset="100%" stopColor="#06b6d4" />
              </linearGradient>
            </defs>
          </svg>
        </div>
        <div>
          <h1 className={styles.title}>BFHL Tree Visualizer</h1>
          <p className={styles.subtitle}>SRM Full Stack Engineering Challenge</p>
        </div>
      </div>
      <div className={styles.badge} role="status" aria-label="API status: live">
        <span className={styles.dot} />
        API Live
      </div>
    </header>
  )
}
