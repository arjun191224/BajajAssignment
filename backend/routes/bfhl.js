// backend/routes/bfhl.js
// POST /bfhl route — full processing pipeline

const express = require("express");
const router = express.Router();

const { processEntries } = require("../utils/validator");
const { buildHierarchies } = require("../utils/treeBuilder");

// Identity — loaded from backend/.env
const USER_ID             = process.env.USER_ID             || "fullname_ddmmyyyy";
const EMAIL_ID            = process.env.EMAIL_ID            || "yourname@srmist.edu.in";
const COLLEGE_ROLL_NUMBER = process.env.COLLEGE_ROLL_NUMBER || "RA2111003010000";

/**
 * POST /bfhl
 * Body: { "data": ["A->B", "A->C", "B->D", ...] }
 */
router.post("/", (req, res) => {
  try {
    const { data } = req.body;

    // Guard: data must be an array
    if (!Array.isArray(data)) {
      return res.status(400).json({
        error: "Request body must contain a 'data' array of strings.",
      });
    }

    // Step 1: Validate entries and extract valid edges + invalid/duplicate lists
    const { validEdges, invalidEntries, duplicateEdges } = processEntries(data);

    // Step 2: Build hierarchies and summary from valid edges
    const { hierarchies, summary } = buildHierarchies(validEdges);

    // Step 3: Compose final response
    return res.status(200).json({
      user_id: USER_ID,
      email_id: EMAIL_ID,
      college_roll_number: COLLEGE_ROLL_NUMBER,
      hierarchies,
      invalid_entries: invalidEntries,
      duplicate_edges: duplicateEdges,
      summary,
    });
  } catch (err) {
    console.error("Error processing /bfhl:", err);
    return res.status(500).json({ error: "Internal server error." });
  }
});

module.exports = router;
