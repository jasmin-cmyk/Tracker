
import { useState, useEffect, useMemo } from 'react'
import { MONTHS, CATEGORIES, loadFromStorage, saveToStorage } from './data'
import Modal from './components/Modal'
import DeleteConfirm from './components/DeleteConfirm'
import Dashboard from './pages/Dashboard'
import Transactions from './pages/Transactions'
import Analytics from './pages/Analytics'
import YearView from './pages/YearView'

const TABS = [
  { id: 'dashboard', icon: '⊞', label: 'Dashboard' },
  { id: 'transactions', icon: '≡', label: 'Transactions' },
  { id: 'analytics', icon: '◈', label: 'Analytics' },
  { id: 'yearly', icon: '◉', label: 'Year View' },
]

const YEARS = [
  2026,
  2027,
  2028,
  2029,
  2030,
  2031,
  2032,
  2033,
  2034,
  2035,
]

export default function App() {
  const [txns, setTxns] = useState(loadFromStorage)
  const [dark, setDark] = useState(() => localStorage.getItem('bloom_dark') === '1')
  const [tab, setTab] = useState('dashboard')
  const [filterMonth, setFilterMonth] = useState(new Date().getMonth())
  const [filterYear, setFilterYear] = useState(2026)

  const [modal, setModal] = useState(null)

  const [form, setForm] = useState({
    type: 'expense',
    name: '',
    amount: '',
    category: CATEGORIES[0],
    date: new Date().toISOString().slice(0, 10),
  })

  const [deleteConfirm, setDeleteConfirm] = useState(null)

  // Persist
  useEffect(() => {
    saveToStorage(txns)
  }, [txns])

  useEffect(() => {
    localStorage.setItem('bloom_dark', dark ? '1' : '0')
    document.documentElement.classList.toggle('dark', dark)
  }, [dark])

  // Derived data
  const monthTxns = useMemo(
    () => txns.filter((t) => t.month === filterMonth && t.year === filterYear),
    [txns, filterMonth, filterYear]
  )

  const yearTxns = useMemo(
    () => txns.filter((t) => t.year === filterYear),
    [txns, filterYear]
  )

  const monthIncome = useMemo(
    () =>
      monthTxns
        .filter((t) => t.type === 'income')
        .reduce((s, t) => s + t.amount, 0),
    [monthTxns]
  )

  const monthExpense = useMemo(
    () =>
      monthTxns
        .filter((t) => t.type === 'expense')
        .reduce((s, t) => s + t.amount, 0),
    [monthTxns]
  )

  const monthBalance = monthIncome - monthExpense

  const yearIncome = useMemo(
    () =>
      yearTxns
        .filter((t) => t.type === 'income')
        .reduce((s, t) => s + t.amount, 0),
    [yearTxns]
  )

  const yearExpense = useMemo(
    () =>
      yearTxns
        .filter((t) => t.type === 'expense')
        .reduce((s, t) => s + t.amount, 0),
    [yearTxns]
  )

  const yearBalance = yearIncome - yearExpense

  const chartData = useMemo(
    () =>
      MONTHS.map((label, i) => {
        const mt = yearTxns.filter((t) => t.month === i)

        return {
          name: label,
          Income: mt
            .filter((t) => t.type === 'income')
            .reduce((s, t) => s + t.amount, 0),

          Expenses: mt
            .filter((t) => t.type === 'expense')
            .reduce((s, t) => s + t.amount, 0),
        }
      }),
    [yearTxns]
  )

  const savingsData = useMemo(
    () =>
      MONTHS.map((label, i) => {
        const mt = yearTxns.filter((t) => t.month === i)

        const inc = mt
          .filter((t) => t.type === 'income')
          .reduce((s, t) => s + t.amount, 0)

        const exp = mt
          .filter((t) => t.type === 'expense')
          .reduce((s, t) => s + t.amount, 0)

        return {
          name: label,
          Savings: inc - exp,
        }
      }),
    [yearTxns]
  )

  const categoryData = useMemo(() => {
    const map = {}

    monthTxns
      .filter((t) => t.type === 'expense')
      .forEach((t) => {
        map[t.category] = (map[t.category] || 0) + t.amount
      })

    return Object.entries(map).map(([name, value]) => ({
      name,
      value,
    }))
  }, [monthTxns])

  // CRUD
function openAdd(type = 'expense') {
  setForm({
    type,
    name: '',
    amount: '',
    category: CATEGORIES[0],
    date: `${filterYear}-${String(filterMonth + 1).padStart(2, '0')}-01`,
  })

  setModal({ mode: 'add' })
}



  function openEdit(txn) {
    setForm({
      type: txn.type,
      name: txn.name,
      amount: String(txn.amount),
      category: txn.category || CATEGORIES[0],
      date: txn.date,
    })

    setModal({ mode: 'edit', txn })
  }

  function submitForm() {
    if (!form.name.trim() || !form.amount) return

    const d = new Date(form.date)

    const entry = {
      id: modal.mode === 'edit' ? modal.txn.id : Date.now(),
      type: form.type,
      name: form.name.trim(),
      amount: parseFloat(form.amount),
      category: form.type === 'expense' ? form.category : null,
      month: d.getMonth(),
      year: d.getFullYear(),
      date: form.date,
    }

    if (modal.mode === 'edit') {
      setTxns((prev) =>
        prev.map((t) => (t.id === entry.id ? entry : t))
      )
    } else {
      setTxns((prev) => [...prev, entry])
    }

    setModal(null)
  }

  function deleteTxn(id) {
    setTxns((prev) => prev.filter((t) => t.id !== id))
    setDeleteConfirm(null)
  }

  // Theme classes
  const bg = dark
    ? 'bg-gray-950 text-pink-100'
    : 'bg-rose-50 text-rose-900'

  const card = dark
    ? 'bg-gray-900 border border-pink-900/40'
    : 'bg-white/80 border border-pink-100 backdrop-blur'

  const muted = dark
    ? 'text-pink-300/60'
    : 'text-rose-400'

  const btnPrimary =
    'bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold rounded-xl px-5 py-2 hover:opacity-90 active:scale-95 transition-all shadow-lg shadow-pink-200/50'

  const btnGhost = dark
    ? 'border border-pink-800 text-pink-300 rounded-xl px-4 py-2 hover:bg-pink-900/30 transition-all font-bold'
    : 'border border-pink-200 text-rose-500 rounded-xl px-4 py-2 hover:bg-pink-50 transition-all font-bold'

  const sharedProps = {
    dark,
    muted,
    card,
    btnPrimary,
    btnGhost,
  }

  return (
    <div className={`min-h-screen font-nunito transition-colors duration-300 ${bg}`}>

      {/* Header */}
      <header
        className={`sticky top-0 z-30 backdrop-blur-md border-b px-4 py-3 flex items-center justify-between ${
          dark
            ? 'bg-gray-950/90 border-pink-900/30'
            : 'bg-rose-50/90 border-pink-100'
        }`}
      >
        <div className="flex items-center gap-2">
          <span className="text-2xl">🌸</span>

          <div>
            <h1
              className="font-black text-lg leading-none"
              style={{
                background: 'linear-gradient(135deg,#ec4899,#f43f5e)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
              }}
            >
              Bloom Tracker
            </h1>

            <p className={`text-[10px] ${muted}`}>
              Your financial garden
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">

          {/* YEAR SELECT */}
          <select
            value={filterYear}
            onChange={(e) => setFilterYear(Number(e.target.value))}
            className={`text-xs rounded-lg px-2 py-1 border outline-none ${
              dark
                ? 'bg-gray-800 border-pink-800 text-pink-100'
                : 'bg-pink-50 border-pink-200 text-rose-800'
            }`}
          >
            {YEARS.map((y) => (
              <option key={y} value={y}>
                {y}
              </option>
            ))}
          </select>

          {/* DARK MODE */}
          <button
            onClick={() => setDark((d) => !d)}
            className={`w-9 h-9 rounded-full flex items-center justify-center text-lg transition-colors ${
              dark
                ? 'bg-pink-900/40 text-yellow-300'
                : 'bg-pink-100 text-rose-500'
            }`}
          >
            {dark ? '☀' : '🌙'}
          </button>
        </div>
      </header>

      {/* Navigation */}
      <nav
        className={`sticky top-[57px] z-20 backdrop-blur-md border-b flex overflow-x-auto no-scrollbar ${
          dark
            ? 'bg-gray-950/90 border-pink-900/30'
            : 'bg-rose-50/90 border-pink-100'
        }`}
      >
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`flex-1 min-w-[80px] py-2.5 text-xs font-bold transition-all relative whitespace-nowrap px-2 ${
              tab === t.id ? 'text-pink-500' : muted
            }`}
          >
            <span className="block text-base mb-0.5">
              {t.icon}
            </span>

            {t.label}

            {tab === t.id && (
              <div
                className="absolute bottom-0 left-2 right-2 h-0.5 rounded-full"
                style={{
                  background:
                    'linear-gradient(90deg,#f472b6,#f43f5e)',
                }}
              />
            )}
          </button>
        ))}
      </nav>

      {/* Main */}
      <main className="max-w-2xl mx-auto px-4 py-5 pb-24">

        {tab === 'dashboard' && (
          <Dashboard
            {...sharedProps}
            filterMonth={filterMonth}
            setFilterMonth={setFilterMonth}
            filterYear={filterYear}
            monthTxns={monthTxns}
            monthIncome={monthIncome}
            monthExpense={monthExpense}
            monthBalance={monthBalance}
            categoryData={categoryData}
            onAddIncome={() => openAdd('income')}
            onAddExpense={() => openAdd('expense')}
            onEdit={openEdit}
            onDelete={setDeleteConfirm}
          />
        )}

        {tab === 'transactions' && (
          <Transactions
            {...sharedProps}
            filterMonth={filterMonth}
            setFilterMonth={setFilterMonth}
            monthTxns={monthTxns}
            yearTxns={yearTxns}
            onAddIncome={() => openAdd('income')}
            onAddExpense={() => openAdd('expense')}
            onEdit={openEdit}
            onDelete={setDeleteConfirm}
          />
        )}

        {tab === 'analytics' && (
          <Analytics
            {...sharedProps}
            filterMonth={filterMonth}
            filterYear={filterYear}
            monthTxns={monthTxns}
            yearTxns={yearTxns}
            chartData={chartData}
            savingsData={savingsData}
            yearIncome={yearIncome}
            yearExpense={yearExpense}
            yearBalance={yearBalance}
          />
        )}

        {tab === 'yearly' && (
          <YearView
            {...sharedProps}
            filterYear={filterYear}
            yearTxns={yearTxns}
            chartData={chartData}
            yearIncome={yearIncome}
            yearExpense={yearExpense}
            yearBalance={yearBalance}
            onMonthClick={(i) => {
              setFilterMonth(i)
              setTab('dashboard')
            }}
          />
        )}
      </main>

      {/* Modals */}
      <Modal
        modal={modal}
        form={form}
        setForm={setForm}
        onSubmit={submitForm}
        onClose={() => setModal(null)}
        dark={dark}
      />

      <DeleteConfirm
        id={deleteConfirm}
        onConfirm={deleteTxn}
        onCancel={() => setDeleteConfirm(null)}
        dark={dark}
      />
    </div>
  )
}
