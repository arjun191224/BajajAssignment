import styles from './ResultsPanel.module.css'

function TreeNode({ name, children, isRoot = false, isLast = true }) {
  const childEntries = Object.entries(children)
  
  return (
    <div className={`${styles.treeNode} ${isRoot ? styles.rootTreeNode : ''}`}>
      <div className={`${styles.treeLabel} ${isRoot ? styles.rootNode : ''}`}>
        {!isRoot && <span className={styles.treeConnector}>{isLast ? '└─' : '├─'}</span>}
        <span className={styles.treeNodeName}>{name}</span>
      </div>
      {childEntries.map(([childName, grandChildren], index) => (
        <TreeNode 
          key={childName} 
          name={childName} 
          children={grandChildren} 
          isLast={index === childEntries.length - 1}
        />
      ))}
    </div>
  )
}

export default function HierarchyCard({ data }) {
  const isCycle = data.has_cycle

  return (
    <div className={`${styles.hierarchyCard} ${isCycle ? styles.hasCycle : ''}`}>
      <div className={styles.hierarchyHeader}>
        <div className={styles.hierarchyRoot}>
          <div className={styles.rootBadge}>{data.root}</div>
          <div className={styles.rootInfo}>
            <div className={styles.rootLabel}>Root Node</div>
            <div className={styles.rootName}>{data.root}</div>
          </div>
        </div>
        <div className={styles.hierarchyMeta}>
          {isCycle ? (
            <span className={`${styles.metaChip} ${styles.cycleChip}`}>⚠ Cycle Detected</span>
          ) : (
            <span className={`${styles.metaChip} ${styles.depthChip}`}>Depth {data.depth}</span>
          )}
        </div>
      </div>
      <div className={styles.hierarchyBody}>
        {isCycle ? (
          <p className={styles.cycleMessage}>
            This group forms a cycle — no tree structure can be derived.
          </p>
        ) : (
          <div className={styles.treeView}>
             <TreeNode name={data.root} children={data.tree} isRoot={true} />
          </div>
        )}
      </div>
    </div>
  )
}
