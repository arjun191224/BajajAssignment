// backend/utils/treeBuilder.js
// Tree construction, depth calculation, and summary generation

const { hasCycle } = require("./cycleDetector");

/**
 * Finds all connected components (groups) in an undirected sense
 * from the directed valid edges using Union-Find.
 *
 * @param {Array<{parent: string, child: string}>} edges
 * @returns {string[][]} - array of node groups
 */
function findGroups(edges) {
  const parent = {};

  function find(x) {
    if (parent[x] === undefined) parent[x] = x;
    if (parent[x] !== x) parent[x] = find(parent[x]);
    return parent[x];
  }

  function union(a, b) {
    const ra = find(a), rb = find(b);
    if (ra !== rb) parent[ra] = rb;
  }

  const allNodes = new Set();
  for (const { parent: p, child: c } of edges) {
    allNodes.add(p);
    allNodes.add(c);
    union(p, c);
  }

  const groups = {};
  for (const node of allNodes) {
    const root = find(node);
    if (!groups[root]) groups[root] = [];
    groups[root].push(node);
  }

  return Object.values(groups);
}

/**
 * Builds the adjacency list and child-set for a group of edges.
 * Multi-parent conflict: first-encountered parent edge wins.
 *
 * @param {Array<{parent: string, child: string}>} edges
 * @returns {{
 *   adjacency: Map<string, string[]>,
 *   childParentMap: Map<string, string>
 * }}
 */
function buildAdjacency(edges) {
  const adjacency = new Map();   // parent -> [children]
  const childParentMap = new Map(); // child -> parent (first-wins)

  for (const { parent, child } of edges) {
    // Multi-parent conflict: skip if child already has a parent
    if (childParentMap.has(child)) continue;

    childParentMap.set(child, parent);

    if (!adjacency.has(parent)) adjacency.set(parent, []);
    adjacency.get(parent).push(child);
  }

  return { adjacency, childParentMap };
}

/**
 * Recursively builds the tree object (nested children map).
 *
 * @param {string} node
 * @param {Map<string, string[]>} adjacency
 * @returns {object} nested tree
 */
function buildTreeObject(node, adjacency) {
  const children = adjacency.get(node) || [];
  const result = {};
  for (const child of children) {
    result[child] = buildTreeObject(child, adjacency);
  }
  return result;
}

/**
 * Calculates the maximum depth (longest root-to-leaf path, counting nodes).
 *
 * @param {string} node
 * @param {Map<string, string[]>} adjacency
 * @returns {number}
 */
function calcDepth(node, adjacency) {
  const children = adjacency.get(node) || [];
  if (children.length === 0) return 1;
  return 1 + Math.max(...children.map((c) => calcDepth(c, adjacency)));
}

/**
 * Main function: processes valid edges into hierarchy objects and a summary.
 *
 * @param {Array<{parent: string, child: string}>} validEdges
 * @returns {{
 *   hierarchies: object[],
 *   summary: { total_trees: number, total_cycles: number, largest_tree_root: string | null }
 * }}
 */
function buildHierarchies(validEdges) {
  if (validEdges.length === 0) {
    return {
      hierarchies: [],
      summary: { total_trees: 0, total_cycles: 0, largest_tree_root: null },
    };
  }

  const groups = findGroups(validEdges);
  const hierarchies = [];
  let total_trees = 0;
  let total_cycles = 0;
  let largestDepth = -1;
  let largest_tree_root = null;

  for (const group of groups) {
    const groupSet = new Set(group);

    // Get all edges that belong to this group
    const groupEdges = validEdges.filter(
      ({ parent, child }) => groupSet.has(parent) && groupSet.has(child)
    );

    const { adjacency, childParentMap } = buildAdjacency(groupEdges);

    // Check for cycle
    const cycleExists = hasCycle(group, adjacency);

    if (cycleExists) {
      // Pure cycle — use lexicographically smallest node as root
      const pseudoRoot = [...group].sort()[0];
      total_cycles++;
      hierarchies.push({
        root: pseudoRoot,
        has_cycle: true,
        tree: {},
      });
      continue;
    }

    // Find actual root(s): nodes that never appear as children
    const children = new Set(childParentMap.keys());
    const roots = group.filter((n) => !children.has(n)).sort();

    // Should normally be one root; handle edge case of multiple disconnected roots
    // by picking lexicographically smallest (shouldn't happen with union-find grouping
    // but being defensive)
    const root = roots[0];

    const tree = buildTreeObject(root, adjacency);
    const depth = calcDepth(root, adjacency);

    total_trees++;
    hierarchies.push({
      root,
      has_cycle: false,
      depth,
      tree,
    });

    // Track largest tree for summary
    if (depth > largestDepth || (depth === largestDepth && root < largest_tree_root)) {
      largestDepth = depth;
      largest_tree_root = root;
    }
  }

  // Sort hierarchies by root for deterministic output
  hierarchies.sort((a, b) => a.root.localeCompare(b.root));

  return {
    hierarchies,
    summary: {
      total_trees,
      total_cycles,
      largest_tree_root,
    },
  };
}

module.exports = { buildHierarchies };
