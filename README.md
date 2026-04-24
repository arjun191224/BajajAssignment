# BFHL Tree Visualizer — SRM Full Stack Engineering Challenge

A full-stack application that processes hierarchical node edge strings, constructs tree structures, detects cycles, and returns structured JSON via a REST API.

---

## 🚀 Live URLs

| Component | URL |
|-----------|-----|
| **Backend API** | `https://bajajassignment-76qf.onrender.com` |
| **Frontend** | `https://bajaj-assignment-rho-inky.vercel.app/` |



---

## 🗂 Project Structure

```
/
├── backend/
│   ├── index.js              # Express server (CORS + JSON)
│   ├── routes/
│   │   └── bfhl.js           # POST /bfhl handler
│   └── utils/
│       ├── validator.js      # Edge format validation & deduplication
│       ├── treeBuilder.js    # Tree construction + depth + summary
│       └── cycleDetector.js  # DFS cycle detection (3-color marking)
├── frontend/
│   ├── index.html            # Semantic HTML UI
│   ├── style.css             # Dark glassmorphism design
│   └── app.js                # Fetch API + tree renderer
├── vercel.json               # Vercel deployment config
└── README.md
```

---

## ⚙️ API Documentation

### `POST /bfhl`

**Content-Type:** `application/json`

#### Request Body

```json
{
  "data": ["A->B", "A->C", "B->D", "C->E"]
}
```

#### Response Schema

```json
{
  "user_id": "fullname_ddmmyyyy",
  "email_id": "yourname@srmist.edu.in",
  "college_roll_number": "RA2111003010000",
  "hierarchies": [
    {
      "root": "A",
      "has_cycle": false,
      "depth": 3,
      "tree": {
        "B": { "D": {} },
        "C": { "E": {} }
      }
    }
  ],
  "invalid_entries": [],
  "duplicate_edges": [],
  "summary": {
    "total_trees": 1,
    "total_cycles": 0,
    "largest_tree_root": "A"
  }
}
```

#### Validation Rules

| Condition | Result |
|-----------|--------|
| Doesn't match `X->Y` (single uppercase) | `invalid_entries` |
| Self-loop (`A->A`) | `invalid_entries` |
| Wrong separator (`A-B`, `A>B`) | `invalid_entries` |
| Multi-char nodes (`AB->C`) | `invalid_entries` |
| Digit nodes (`1->2`) | `invalid_entries` |
| Empty string | `invalid_entries` |
| Same edge repeated | `duplicate_edges` (first kept) |
| Multi-parent conflict | First-encountered parent wins |
| Pure cycle (no root) | `has_cycle: true`, `tree: {}`, lexicographically smallest pseudo-root |

---

## 🏃 Running Locally

### Backend

```bash
cd backend
npm install
npm run dev     # uses nodemon for hot-reload
# or
npm start       # production start
```

Server runs at: `http://localhost:3000`

### Frontend

Open `frontend/index.html` directly in a browser, or serve with any static server:

```bash
npx -y serve frontend
```

> **Important:** Make sure `API_BASE` in `frontend/app.js` points to your running backend URL.

---

## 🧪 Sample Test Payloads

### Valid Tree
```json
{ "data": ["A->B", "A->C", "B->D", "C->E"] }
```

### With Cycle
```json
{ "data": ["A->B", "B->C", "C->A"] }
```

### Mixed (valid + invalid + duplicate + cycle)
```json
{
  "data": [
    "A->B", "A->C", "B->D",
    "G->H", "H->G",
    "A->B",
    "1->2", "AB->C", "X->X", ""
  ]
}
```

---


MIT — Original work for SRM Full Stack Engineering Challenge.
