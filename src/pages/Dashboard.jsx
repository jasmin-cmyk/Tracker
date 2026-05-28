import { motion } from 'framer-motion'
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'
import { MONTHS, CAT_COLORS, fmt } from '../data'
import TxnRow from '../components/TxnRow'

export default function Dashboard({
  dark, muted, card,
  filterMonth, setFilterMonth,
  filterYear,
  monthTxns, monthIncome, monthExpense, monthBalance,
  categoryData,
  onAddIncome, onAddExpense,
  onEdit, onDelete,
}) {
  const tooltipStyle = {
    background: dark ? '#1a0a1e' : '#fff',
    border: '1px solid #fce7f3',
    borderRadius: 12,
    fontSize: 11,
  }

  const summaryCards = [
    { label: 'Income', val: monthIncome, bg: 'linear-gradient(135deg,#34d399,#0d9488)', icon: '↑' },
    { label: 'Expenses', val: monthExpense, bg: 'linear-gradient(135deg,#ec4899,#f43f5e)', icon: '↓' },
    {
      label: 'Balance',
      val: monthBalance,
      bg: monthBalance >= 0
        ? 'linear-gradient(135deg,#a78bfa,#7c3aed)'
        : 'linear-gradient(135deg,#f87171,#e11d48)',
      icon: '=',
    },
    { label: 'Monthly Savings', val: monthBalance, bg: 'linear-gradient(135deg,#fbbf24,#f97316)', icon: '❋' },
  ]

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
      {/* Month filter */}
      <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
        {MONTHS.map((m, i) => (
          <button
            key={m}
            onClick={() => setFilterMonth(i)}
            className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
              filterMonth === i
                ? 'bg-gradient-to-r from-pink-500 to-rose-400 text-white shadow-md shadow-pink-200/50'
                : dark
                ? 'bg-gray-800 text-pink-300'
                : 'bg-white text-rose-400 border border-pink-100'
            }`}
          >
            {m}
          </button>
        ))}
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 gap-3">
        {summaryCards.map((c) => (
          <motion.div key={c.label} whileHover={{ scale: 1.02 }} className={`${card} rounded-2xl p-4 shadow-sm`}>
            <div
              className="w-8 h-8 rounded-xl flex items-center justify-center text-white font-black text-sm mb-2"
              style={{ background: c.bg }}
            >
              {c.icon}
            </div>
            <p className={`text-[10px] font-semibold uppercase tracking-wider ${muted}`}>{c.label}</p>
            <p className="font-black text-base mt-0.5 leading-tight">{fmt(c.val)}</p>
          </motion.div>
        ))}
      </div>

      {/* Quick actions */}
      <div className="flex gap-3">
        <button
          onClick={onAddIncome}
          className="flex-1 text-white font-bold rounded-xl px-5 py-2.5 text-sm shadow-lg hover:opacity-90 active:scale-95 transition-all"
          style={{ background: 'linear-gradient(135deg,#10b981,#059669)' }}
        >
          + Add Income
        </button>
        <button
          onClick={onAddExpense}
          className="flex-1 bg-gradient-to-r from-pink-500 to-rose-500 text-white font-bold rounded-xl px-5 py-2.5 text-sm shadow-lg shadow-pink-200/50 hover:opacity-90 active:scale-95 transition-all"
        >
          + Add Expense
        </button>
      </div>

      {/* Pie chart */}
      {categoryData.length > 0 && (
        <div className={`${card} rounded-2xl p-4 shadow-sm`}>
          <h3 className="font-bold text-sm mb-3">
            Expenses by Category — {MONTHS[filterMonth]}
          </h3>
          <ResponsiveContainer width="100%" height={200}>
            <PieChart>
              <Pie
                data={categoryData}
                cx="50%"
                cy="50%"
                innerRadius={50}
                outerRadius={80}
                paddingAngle={3}
                dataKey="value"
              >
                {categoryData.map((e, i) => (
                  <Cell key={i} fill={CAT_COLORS[e.name] || '#f9a8d4'} />
                ))}
              </Pie>
              <Tooltip formatter={(v) => fmt(v)} contentStyle={tooltipStyle} />
            </PieChart>
          </ResponsiveContainer>
          <div className="flex flex-wrap gap-2 mt-2">
            {categoryData.map((e) => (
              <span key={e.name} className="flex items-center gap-1 text-[10px] font-semibold">
                <span
                  className="w-2.5 h-2.5 rounded-full inline-block"
                  style={{ background: CAT_COLORS[e.name] }}
                />
                {e.name}
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Recent transactions */}
      <div className={`${card} rounded-2xl p-4 shadow-sm`}>
        <h3 className="font-bold text-sm mb-3">
          Recent — {MONTHS[filterMonth]} {filterYear}
        </h3>
        {monthTxns.length === 0 ? (
          <p className={`text-sm ${muted} text-center py-4`}>No transactions yet. Add one! 🌸</p>
        ) : (
          monthTxns
            .slice()
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .slice(0, 8)
            .map((t) => (
              <TxnRow
                key={t.id}
                t={t}
                dark={dark}
                onEdit={() => onEdit(t)}
                onDelete={() => onDelete(t.id)}
              />
            ))
        )}
      </div>
    </motion.div>
  )
}
