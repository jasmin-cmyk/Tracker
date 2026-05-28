import { motion } from 'framer-motion'
import { MONTHS } from '../data'
import TxnRow from '../components/TxnRow'

export default function Transactions({
  dark, muted, card, btnPrimary, btnGhost,
  filterMonth, setFilterMonth,
  monthTxns, yearTxns,
  onAddIncome, onAddExpense,
  onEdit, onDelete,
}) {
  const list = filterMonth === -1 ? yearTxns : monthTxns

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="font-black text-lg">Transactions</h2>
        <div className="flex gap-2">
          <button
            onClick={onAddIncome}
            className={`${btnGhost} text-xs`}
            style={{ borderColor: '#10b981', color: '#10b981' }}
          >
            + Income
          </button>
          <button onClick={onAddExpense} className={`${btnPrimary} text-xs`}>
            + Expense
          </button>
        </div>
      </div>

      {/* Month filter */}
      <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
        <button
          onClick={() => setFilterMonth(-1)}
          className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
            filterMonth === -1
              ? 'bg-gradient-to-r from-pink-500 to-rose-400 text-white'
              : dark
              ? 'bg-gray-800 text-pink-300'
              : 'bg-white text-rose-400 border border-pink-100'
          }`}
        >
          All
        </button>
        {MONTHS.map((m, i) => (
          <button
            key={m}
            onClick={() => setFilterMonth(i)}
            className={`flex-shrink-0 px-3 py-1.5 rounded-full text-xs font-bold transition-all ${
              filterMonth === i
                ? 'bg-gradient-to-r from-pink-500 to-rose-400 text-white'
                : dark
                ? 'bg-gray-800 text-pink-300'
                : 'bg-white text-rose-400 border border-pink-100'
            }`}
          >
            {m}
          </button>
        ))}
      </div>

      {/* List */}
      <div className={`${card} rounded-2xl p-4 shadow-sm`}>
        {list.length === 0 ? (
          <p className={`text-sm ${muted} text-center py-8`}>No transactions found 🌸</p>
        ) : (
          list
            .slice()
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .map((t) => (
              <TxnRow
                key={t.id}
                t={t}
                dark={dark}
                onEdit={() => onEdit(t)}
                onDelete={() => onDelete(t.id)}
                showDate
              />
            ))
        )}
      </div>
    </motion.div>
  )
}
