# BFHL Tree Visualizer — SRM Full Stack Engineering Challenge

A full-stack application that processes hierarchical node edge strings, constructs tree structures, detects cycles, and returns structured JSON via a REST API.

---

## 🚀 Live URLs

| Component | URL |
|-----------|-----|
| **Backend API** | `https://bajajassignment-76qf.onrender.com` |
| **Frontend** | `https://bajaj-assignment-rho-inky.vercel.app/` |

> Replace the above with your actual deployed URLs after deployment.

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

## 🚀 Deployment Guide

This project is a monorepo. Follow these steps to deploy the backend and frontend separately.

### 1. Backend on Render (Web Service)
1.  Go to [Render Dashboard](https://dashboard.render.com/).
2.  **New +** > **Web Service**.
3.  Connect your GitHub repository.
4.  **Settings:**
    *   **Name:** `bajaj-backend`
    *   **Root Directory:** `backend`
    *   **Runtime:** `Node`
    *   **Build Command:** `npm install`
    *   **Start Command:** `node index.js`
5.  **Environment Variables:**
    *   `USER_ID`: `yourname_ddmmyyyy`
    *   `EMAIL_ID`: `your@srmist.edu.in`
    *   `COLLEGE_ROLL_NUMBER`: `RA...`
6.  Click **Create Web Service**. 
7.  **Note your URL:** It will look like `https://bajaj-backend.onrender.com`.

### 2. Frontend on Vercel
1.  Go to [Vercel Dashboard](https://vercel.com/dashboard).
2.  **Add New...** > **Project**.
3.  Import your GitHub repository.
4.  **Project Settings:**
    *   **Root Directory:** `frontend`
    *   **Framework Preset:** `Vite`
5.  **Environment Variables:**
    *   Add a variable named **`VITE_API_BASE`**.
    *   **Value:** `https://bajaj-backend.onrender.com` (Use your actual Render URL from step 1).
6.  Click **Deploy**.

---

## 📋 Commit History
```
chore: init project structure and package.json
chore: configure express server with cors and json middleware
feat: add input validation logic for node format
feat: add duplicate edge detection
feat: add tree construction from valid edges
feat: add cycle detection using dfs
feat: add depth calculation for non-cyclic trees
feat: add summary object generation
feat: wire up POST /bfhl route with full processing pipeline
fix: handle edge cases -- self-loops, multi-parent nodes, pure cycles
feat: build frontend ui with input, submit, and response display
chore: add vercel/render config for deployment
fix: verify cors and response schema against spec
chore: add readme with api docs and hosted urls
```

---

## 📄 License

MIT — Original work for SRM Full Stack Engineering Challenge.
