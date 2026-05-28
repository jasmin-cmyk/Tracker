
import { useState, useEffect, useMemo } from 'react'
import { MONTHS, CATEGORIES, loadFromStorage, saveToStorage } from './data'

import Modal from './components/Modal'
import DeleteConfirm from './components/DeleteConfirm'

import Dashboard from './pages/Dashboard'
import Transactions from './pages/Transactions'
import Analytics from './pages/Analytics'
import YearView from './pages/YearView'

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

const TABS = [
  { id: 'dashboard', icon: '⊞', label: 'Dashboard' },
  { id: 'transactions', icon: '≡', label: 'Transactions' },
  { id: 'analytics', icon: '◈', label: 'Analytics' },
  { id: 'yearly', icon: '◉', label: 'Year View' },
]

export default function App() {

  const [txns, setTxns] = useState(loadFromStorage)

  const [dark, setDark] = useState(
    () => localStorage.getItem('bloom_dark') === '1'
  )

  const [tab, setTab] = useState('dashboard')

  const [filterMonth, setFilterMonth] = useState(
    new Date().getMonth()
  )

  const [filterYear, setFilterYear] = useState(2026)

  const [modal, setModal] = useState(null)

  const [deleteConfirm, setDeleteConfirm] = useState(null)

  const [form, setForm] = useState({
    type: 'expense',
    name: '',
    amount: '',
    category: CATEGORIES[0],
    date: '2026-01-01',
  })

  // SAVE TO LOCAL STORAGE
  useEffect(() => {
    saveToStorage(txns)
  }, [txns])

  // DARK MODE
  useEffect(() => {
    localStorage.setItem('bloom_dark', dark ? '1' : '0')

    document.documentElement.classList.toggle(
      'dark',
      dark
    )
  }, [dark])

  // FILTERED DATA
  const monthTxns = useMemo(() => {
    return txns.filter(
      (t) =>
        t.month === filterMonth &&
        t.year === filterYear
    )
  }, [txns, filterMonth, filterYear])

  const yearTxns = useMemo(() => {
    return txns.filter(
      (t) => t.year === filterYear
    )
  }, [txns, filterYear])

  // TOTALS
  const monthIncome = useMemo(() => {
    return monthTxns
      .filter((t) => t.type === 'income')
      .reduce((s, t) => s + t.amount, 0)
  }, [monthTxns])

  const monthExpense = useMemo(() => {
    return monthTxns
      .filter((t) => t.type === 'expense')
      .reduce((s, t) => s + t.amount, 0)
  }, [monthTxns])

  const monthBalance =
    monthIncome - monthExpense

  const yearIncome = useMemo(() => {
    return yearTxns
      .filter((t) => t.type === 'income')
      .reduce((s, t) => s + t.amount, 0)
  }, [yearTxns])

  const yearExpense = useMemo(() => {
    return yearTxns
      .filter((t) => t.type === 'expense')
      .reduce((s, t) => s + t.amount, 0)
  }, [yearTxns])

  const yearBalance =
    yearIncome - yearExpense

  // CHARTS
  const chartData = useMemo(() => {
    return MONTHS.map((label, i) => {

      const mt = yearTxns.filter(
        (t) => t.month === i
      )

      return {
        name: label,

        Income: mt
          .filter((t) => t.type === 'income')
          .reduce((s, t) => s + t.amount, 0),

        Expenses: mt
          .filter((t) => t.type === 'expense')
          .reduce((s, t) => s + t.amount, 0),
      }
    })
  }, [yearTxns])

  const savingsData = useMemo(() => {
    return MONTHS.map((label, i) => {

      const mt = yearTxns.filter(
        (t) => t.month === i
      )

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
    })
  }, [yearTxns])

  // CATEGORY DATA
  const categoryData = useMemo(() => {

    const map = {}

    monthTxns
      .filter((t) => t.type === 'expense')
      .forEach((t) => {
        map[t.category] =
          (map[t.category] || 0) + t.amount
      })

    return Object.entries(map).map(
      ([name, value]) => ({
        name,
        value,
      })
    )

  }, [monthTxns])

  // ADD TRANSACTION
  function openAdd(type = 'expense') {

    setForm({
      type,
      name: '',
      amount: '',
      category: CATEGORIES[0],
      date: `${filterYear}-${String(
        filterMonth + 1
      ).padStart(2, '0')}-01`,
    })

    setModal({
      mode: 'add',
    })
  }

  // EDIT TRANSACTION
  function openEdit(txn) {

    setForm({
      type: txn.type,
      name: txn.name,
      amount: String(txn.amount),
      category:
        txn.category || CATEGORIES[0],
      date: txn.date,
    })

    setModal({
      mode: 'edit',
      txn,
    })
  }

  // SAVE TRANSACTION
  function submitForm() {

    if (
      !form.name.trim() ||
      !form.amount
    ) {
      return
    }

    const d = new Date(form.date)

    const entry = {
      id:
        modal?.mode === 'edit'
          ? modal.txn.id
          : Date.now(),

      type: form.type,

      name: form.name.trim(),

      amount: Number(form.amount),

      category:
        form.type === 'expense'
          ? form.category
          : null,

      month: d.getMonth(),

      year: d.getFullYear(),

      date: form.date,
    }

    if (modal?.mode === 'edit') {

      setTxns((prev) =>
        prev.map((t) =>
          t.id === entry.id
            ? entry
            : t
        )
      )

    } else {

      setTxns((prev) => [
        ...prev,
        entry,
      ])
    }

    setModal(null)
  }

  // DELETE
  function deleteTxn(id) {

    setTxns((prev) =>
      prev.filter((t) => t.id !== id)
    )

    setDeleteConfirm(null)
  }

  // THEME
  const bg = dark
    ? 'bg-gray-950 text-pink-100'
    : 'bg-rose-50 text-rose-900'

  const muted = dark
    ? 'text-pink-300/60'
    : 'text-rose-400'

  const card = dark
    ? 'bg-gray-900 border border-pink-900/40'
    : 'bg-white border border-pink-100'

  const btnPrimary =
    'bg-pink-500 text-white px-4 py-2 rounded-xl font-bold'

  const btnGhost = dark
    ? 'border border-pink-800 text-pink-300 rounded-xl px-4 py-2'
    : 'border border-pink-200 text-rose-500 rounded-xl px-4 py-2'

  const sharedProps = {
    dark,
    muted,
    card,
    btnPrimary,
    btnGhost,
  }

  return (

    <div className={`min-h-screen ${bg}`}>

      {/* HEADER */}
      <header className="sticky top-0 z-20 px-4 py-3 border-b flex justify-between items-center">

        <div>
          <h1 className="text-2xl font-black text-pink-500">
            🌸 Bloom Tracker
          </h1>

          <p className={`text-xs ${muted}`}>
            Your financial garden
          </p>
        </div>

        <div className="flex gap-2 items-center">

          {/* YEAR */}
          <select
            value={filterYear}
            onChange={(e) =>
              setFilterYear(
                Number(e.target.value)
              )
            }
            className="border rounded-lg px-2 py-1"
          >
            {YEARS.map((y) => (
              <option
                key={y}
                value={y}
              >
                {y}
              </option>
            ))}
          </select>

          {/* DARK MODE */}
          <button
            onClick={() =>
              setDark((d) => !d)
            }
            className="text-xl"
          >
            {dark ? '☀' : '🌙'}
          </button>
        </div>
      </header>

      {/* NAVIGATION */}
      <nav className="flex border-b">

        {TABS.map((t) => (

          <button
            key={t.id}
            onClick={() =>
              setTab(t.id)
            }
            className={`flex-1 py-3 text-sm font-bold ${
              tab === t.id
                ? 'text-pink-500'
                : muted
            }`}
          >
            {t.icon} {t.label}
          </button>

        ))}
      </nav>

      {/* CONTENT */}
      <main className="max-w-3xl mx-auto p-4 pb-24">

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
            onAddIncome={() =>
              openAdd('income')
            }
            onAddExpense={() =>
              openAdd('expense')
            }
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
            onAddIncome={() =>
              openAdd('income')
            }
            onAddExpense={() =>
              openAdd('expense')
            }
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

      {/* MODAL */}
      <Modal
        modal={modal}
        form={form}
        setForm={setForm}
        onSubmit={submitForm}
        onClose={() =>
          setModal(null)
        }
        dark={dark}
      />

      {/* DELETE */}
      <DeleteConfirm
        id={deleteConfirm}
        onConfirm={deleteTxn}
        onCancel={() =>
          setDeleteConfirm(null)
        }
        dark={dark}
      />
    </div>
  )
}
