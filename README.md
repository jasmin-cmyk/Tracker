<<<<<<< HEAD
# 🌸 Bloom Tracker

A beautiful pink-themed Expense & Income Tracker built with React + Vite + Tailwind CSS.

## Quick Start

### 1. Install Node.js
Download from:
https://nodejs.org

(LTS version recommended)

### 2. Open in VS Code
```
File → Open Folder → select the bloom-tracker folder
```

### 3. Open the terminal in VS Code
```
Terminal → New Terminal  (or Ctrl + `)
```

### 4. Install dependencies
```bash
npm install
```

### 5. Start the dev server
```bash
npm run dev
```

### 6. Open in browser
Visit **http://localhost:5173**

---

## Build for production
```bash
npm run build
```
Output goes to the `dist/` folder — upload that to Netlify or GitHub Pages.

## Project Structure
```
bloom-tracker/
├── src/
│   ├── App.jsx              # Main app, state management
│   ├── main.jsx             # Entry point
│   ├── index.css            # Tailwind directives
│   ├── data.js              # Constants, demo data, localStorage
│   ├── components/
│   │   ├── TxnRow.jsx       # Transaction list item
│   │   ├── Modal.jsx        # Add/Edit modal
│   │   └── DeleteConfirm.jsx
│   └── pages/
│       ├── Dashboard.jsx    # Monthly overview
│       ├── Transactions.jsx # Full transaction list
│       ├── Analytics.jsx    # Charts & category breakdown
│       └── YearView.jsx     # Year overview table
├── index.html
├── vite.config.js
├── tailwind.config.js
├── postcss.config.js
└── package.json
```

## Features
- 📊 Dashboard with income, expenses, balance, savings cards
- 💸 Add/edit/delete income and expenses
- 🗂 5 expense categories: Bills, Food, Savings, PMG Bills, Personal Spending
- 📅 Monthly & yearly filtering
- 📈 Bar charts, line charts, pie charts (Recharts)
- 🌙 Dark mode toggle
- 💾 LocalStorage persistence — data never resets
- 📱 Mobile responsive
- 🧪 12 months of demo data pre-loaded for 2025
=======
# Tracker
>>>>>>> 93f6fed47cee691c5d3ee11754c51e6d1c9bc8ea
