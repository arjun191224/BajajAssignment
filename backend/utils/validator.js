// backend/utils/validator.js
// Input validation logic for node edge strings

/**
 * Validates a single edge string.
 * Valid format: single uppercase letter -> single uppercase letter
 * Self-loops (A->A) are invalid.
 * @param {string} entry - raw string to validate
 * @returns {{ valid: boolean, parent?: string, child?: string }}
 */
function validateEntry(entry) {
  if (typeof entry !== "string") return { valid: false };

  const trimmed = entry.trim();

  // Must match exactly: one uppercase letter, "->", one uppercase letter
  const pattern = /^([A-Z])->([A-Z])$/;
  const match = trimmed.match(pattern);

  if (!match) return { valid: false };

  const [, parent, child] = match;

  // Self-loops are invalid
  if (parent === child) return { valid: false };

  return { valid: true, parent, child };
}

/**
 * Validates all entries and separates valid edges from invalid ones.
 * Also detects and removes duplicate edges (keeps only the first occurrence).
 *
 * @param {string[]} data - raw array of edge strings
 * @returns {{
 *   validEdges: Array<{parent: string, child: string}>,
 *   invalidEntries: string[],
 *   duplicateEdges: string[]
 * }}
 */
function processEntries(data) {
  const validEdges = [];
  const invalidEntries = [];
  const duplicateEdges = [];
  const seenEdges = new Set();

  for (const entry of data) {
    const result = validateEntry(entry);

    if (!result.valid) {
      invalidEntries.push(typeof entry === "string" ? entry.trim() : String(entry));
      continue;
    }

    const edgeKey = `${result.parent}->${result.child}`;

    if (seenEdges.has(edgeKey)) {
      // Push duplicate (only once, the trimmed canonical form)
      if (!duplicateEdges.includes(edgeKey)) {
        duplicateEdges.push(edgeKey);
      }
    } else {
      seenEdges.add(edgeKey);
      validEdges.push({ parent: result.parent, child: result.child });
    }
  }

  return { validEdges, invalidEntries, duplicateEdges };
}

module.exports = { validateEntry, processEntries };
