export const MONTHS = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']

export const CATEGORIES = ['Bills','Food','Savings','PMG Bills','Personal Spending']

export const CAT_COLORS = {
  Bills: '#e879a0',
  Food: '#f9a8d4',
  Savings: '#c084fc',
  'PMG Bills': '#fb923c',
  'Personal Spending': '#a78bfa',
}

export const CAT_ICONS = {
  Bills: '⚡',
  Food: '🍜',
  Savings: '💰',
  'PMG Bills': '📋',
  'Personal Spending': '💅',
}

export const fmt = (n) =>
  '₱' + Number(n).toLocaleString('en-PH', { minimumFractionDigits: 2, maximumFractionDigits: 2 })

export function generateDemoData() {
  const txns = []
  let id = 1
  const incomeNames = ['Salary', 'Freelance', 'Bonus', 'Side Project', 'Dividend']
  const expenseItems = {
    Bills: ['Electricity', 'Water', 'Internet', 'Rent', 'Phone'],
    Food: ['Groceries', 'Restaurant', 'Coffee', 'Delivery', 'Snacks'],
    Savings: ['Emergency Fund', 'Investment', 'Travel Fund', 'Retirement', 'Goal Save'],
    'PMG Bills': ['PMG Fee', 'PMG Premium', 'PMG Service', 'PMG Renewal', 'PMG Extra'],
    'Personal Spending': ['Clothes', 'Books', 'Skincare', 'Gym', 'Entertainment'],
  }

  for (let m = 0; m < 12; m++) {
    const incomeCount = Math.floor(Math.random() * 2) + 1
    for (let i = 0; i < incomeCount; i++) {
      txns.push({
        id: id++,
        type: 'income',
        name: incomeNames[Math.floor(Math.random() * incomeNames.length)],
        amount: Math.round((35000 + Math.random() * 15000) * 100) / 100,
        category: null,
        month: m,
        year: 2025,
        date: `2025-${String(m + 1).padStart(2, '0')}-${String(Math.floor(Math.random() * 28) + 1).padStart(2, '0')}`,
      })
    }
    const expCount = Math.floor(Math.random() * 4) + 3
    for (let i = 0; i < expCount; i++) {
      const cat = CATEGORIES[Math.floor(Math.random() * CATEGORIES.length)]
      txns.push({
        id: id++,
        type: 'expense',
        name: expenseItems[cat][Math.floor(Math.random() * 5)],
        amount: Math.round((500 + Math.random() * 9500) * 100) / 100,
        category: cat,
        month: m,
        year: 2025,
        date: `2025-${String(m + 1).padStart(2, '0')}-${String(Math.floor(Math.random() * 28) + 1).padStart(2, '0')}`,
      })
    }
  }
  return txns
}

export function loadFromStorage() {
  try {
    return JSON.parse(localStorage.getItem('bloom_txns')) || []
  } catch {
    return []
  }
}

export function saveToStorage(data) {
  localStorage.setItem('bloom_txns', JSON.stringify(data))
}
