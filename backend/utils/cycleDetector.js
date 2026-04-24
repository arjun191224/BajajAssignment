// backend/utils/cycleDetector.js
// Cycle detection using Depth-First Search (DFS)

/**
 * Detects whether a directed graph (represented as an adjacency list)
 * contains a cycle using DFS with three-color marking.
 *
 * Colors:
 *   0 = WHITE (unvisited)
 *   1 = GRAY  (currently in the recursion stack)
 *   2 = BLACK (fully processed)
 *
 * @param {string[]} nodes - all nodes in the group
 * @param {Map<string, string[]>} adjacency - parent -> [children]
 * @returns {boolean} - true if a cycle exists
 */
function hasCycle(nodes, adjacency) {
  const color = {};
  for (const node of nodes) color[node] = 0; // WHITE

  function dfs(u) {
    color[u] = 1; // GRAY — currently being explored
    const children = adjacency.get(u) || [];
    for (const v of children) {
      if (color[v] === 1) return true;  // back-edge → cycle
      if (color[v] === 0 && dfs(v)) return true;
    }
    color[u] = 2; // BLACK — fully explored
    return false;
  }

  for (const node of nodes) {
    if (color[node] === 0) {
      if (dfs(node)) return true;
    }
  }
  return false;
}

module.exports = { hasCycle };
