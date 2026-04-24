import { useState } from 'react'
import styles from './ResultsPanel.module.css'
import HierarchyCard from './HierarchyCard'

export default function ResultsPanel({ data, error }) {
  const [activeTab, setActiveTab] = useState('hierarchies')

  if (error) {
    return (
      <div className={styles.errorState}>
        <div className={styles.errorIcon}>⚠</div>
        <p className={styles.errorTitle}>API Error</p>
        <p className={styles.errorDesc}>{error}</p>
      </div>
    )
  }

  if (!data) {
    return (
      <div className={styles.emptyState}>
        <div className={styles.emptyIcon}>🌲</div>
        <p className={styles.emptyTitle}>No data yet</p>
        <p className={styles.emptyDesc}>Submit edge strings to visualize your tree hierarchies here.</p>
      </div>
    )
  }

  const { hierarchies, invalid_entries, duplicate_edges, summary } = data

  return (
    <section className={styles.panel}>
      <div className={styles.panelHeader}>
        <h2 className={styles.panelTitle}>📊 Results</h2>
      </div>

      <div className={styles.summaryGrid}>
        <div className={styles.summaryCard}>
          <div className={styles.summaryValue}>{summary.total_trees}</div>
          <div className={styles.summaryLabel}>Trees</div>
        </div>
        <div className={styles.summaryCard}>
          <div className={styles.summaryValue}>{summary.total_cycles}</div>
          <div className={styles.summaryLabel}>Cycles</div>
        </div>
        <div className={styles.summaryCard}>
          <div className={styles.summaryValue}>{summary.largest_tree_root || '—'}</div>
          <div className={styles.summaryLabel}>Largest Root</div>
        </div>
      </div>

      <div className={styles.tabs}>
        <button 
          className={`${styles.tab} ${activeTab === 'hierarchies' ? styles.active : ''}`}
          onClick={() => setActiveTab('hierarchies')}
        >
          Hierarchies
        </button>
        <button 
          className={`${styles.tab} ${activeTab === 'invalid' ? styles.active : ''}`}
          onClick={() => setActiveTab('invalid')}
        >
          Invalid <span className={styles.tabBadge}>{invalid_entries.length}</span>
        </button>
        <button 
          className={`${styles.tab} ${activeTab === 'duplicates' ? styles.active : ''}`}
          onClick={() => setActiveTab('duplicates')}
        >
          Duplicates <span className={styles.tabBadge}>{duplicate_edges.length}</span>
        </button>
        <button 
          className={`${styles.tab} ${activeTab === 'raw' ? styles.active : ''}`}
          onClick={() => setActiveTab('raw')}
        >
          Raw JSON
        </button>
      </div>

      <div className={styles.tabContent}>
        {activeTab === 'hierarchies' && (
          <div className={styles.hierarchiesList}>
            {hierarchies.length === 0 ? (
              <p className={styles.listEmpty}>No hierarchies found.</p>
            ) : (
              hierarchies.map((h, i) => <HierarchyCard key={i} data={h} />)
            )}
          </div>
        )}

        {activeTab === 'invalid' && (
          <div className={styles.simpleList}>
            {invalid_entries.length === 0 ? (
              <p className={styles.listEmpty}>No invalid entries.</p>
            ) : (
              invalid_entries.map((item, i) => (
                <div key={i} className={styles.listItem}>
                  <span className={styles.listItemIcon}>✗</span> {item}
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'duplicates' && (
          <div className={styles.simpleList}>
            {duplicate_edges.length === 0 ? (
              <p className={styles.listEmpty}>No duplicates found.</p>
            ) : (
              duplicate_edges.map((item, i) => (
                <div key={i} className={styles.listItem}>
                  <span className={styles.listItemIcon}>⊘</span> {item}
                </div>
              ))
            )}
          </div>
        )}

        {activeTab === 'raw' && (
          <pre className={styles.rawJson}>
            {JSON.stringify(data, null, 2)}
          </pre>
        )}
      </div>
    </section>
  )
}
