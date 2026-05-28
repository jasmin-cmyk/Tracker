import { motion } from 'framer-motion'
import {
  BarChart, Bar, LineChart, Line,
  XAxis, YAxis, Tooltip, ResponsiveContainer, Legend,
} from 'recharts'
import { MONTHS, CATEGORIES, CAT_COLORS, fmt } from '../data'

export default function Analytics({
  dark, muted, card,
  filterMonth, filterYear,
  monthTxns, yearTxns,
  chartData, savingsData,
  yearIncome, yearExpense, yearBalance,
}) {
  const tooltipStyle = {
    background: dark ? '#1a0a1e' : '#fff',
    border: '1px solid #fce7f3',
    borderRadius: 12,
    fontSize: 11,
  }
  const tickStyle = { fontSize: 10, fill: dark ? '#f9a8d4' : '#be185d' }

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-5">
      <h2 className="font-black text-lg">Analytics — {filterYear}</h2>

      {/* Monthly bar chart */}
      <div className={`${card} rounded-2xl p-4 shadow-sm`}>
        <h3 className="font-bold text-sm mb-4">Monthly Overview</h3>
        <ResponsiveContainer width="100%" height={220}>
          <BarChart data={chartData} barCategoryGap="30%">
            <XAxis dataKey="name" tick={tickStyle} axisLine={false} tickLine={false} />
            <YAxis
              tick={{ fontSize: 9, fill: dark ? '#f9a8d4' : '#be185d' }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => '₱' + v.toLocaleString()}
            />
            <Tooltip formatter={(v) => fmt(v)} contentStyle={tooltipStyle} />
            <Bar dataKey="Income" fill="#10b981" radius={[4, 4, 0, 0]} />
            <Bar dataKey="Expenses" fill="#f43f5e" radius={[4, 4, 0, 0]} />
            <Legend wrapperStyle={{ fontSize: 11 }} />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* Savings line chart */}
      <div className={`${card} rounded-2xl p-4 shadow-sm`}>
        <h3 className="font-bold text-sm mb-4">Net Savings Trend</h3>
        <ResponsiveContainer width="100%" height={200}>
          <LineChart data={savingsData}>
            <XAxis dataKey="name" tick={tickStyle} axisLine={false} tickLine={false} />
            <YAxis
              tick={{ fontSize: 9, fill: dark ? '#f9a8d4' : '#be185d' }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => '₱' + v.toLocaleString()}
            />
            <Tooltip formatter={(v) => fmt(v)} contentStyle={tooltipStyle} />
            <Line
              type="monotone"
              dataKey="Savings"
              stroke="#c084fc"
              strokeWidth={2.5}
              dot={{ r: 4, fill: '#c084fc' }}
              activeDot={{ r: 6 }}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Category bars */}
      <div className={`${card} rounded-2xl p-4 shadow-sm`}>
        <h3 className="font-bold text-sm mb-3">
          Category Breakdown — {MONTHS[filterMonth < 0 ? 0 : filterMonth]}
        </h3>
        {CATEGORIES.map((cat) => {
          const source = filterMonth < 0 ? yearTxns : monthTxns
          const total = source
            .filter((t) => t.type === 'expense' && t.category === cat)
            .reduce((s, t) => s + t.amount, 0)
          const max = Math.max(
            1,
            ...CATEGORIES.map((c) =>
              source
                .filter((t) => t.type === 'expense' && t.category === c)
                .reduce((s, t) => s + t.amount, 0)
            )
          )
          return (
            <div key={cat} className="mb-3">
              <div className="flex justify-between text-xs font-semibold mb-1">
                <span>{cat}</span>
                <span>{fmt(total)}</span>
              </div>
              <div
                className={`h-2 rounded-full overflow-hidden ${
                  dark ? 'bg-gray-800' : 'bg-pink-50'
                }`}
              >
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${(total / max) * 100}%` }}
                  transition={{ duration: 0.8, ease: 'easeOut' }}
                  className="h-full rounded-full"
                  style={{ background: CAT_COLORS[cat] }}
                />
              </div>
            </div>
          )
        })}
      </div>

      {/* Year totals */}
      <div className="grid grid-cols-3 gap-3">
        {[
          { label: 'Year Income', val: yearIncome, color: 'text-emerald-400' },
          { label: 'Year Expenses', val: yearExpense, color: 'text-rose-400' },
          { label: 'Net Balance', val: yearBalance, color: 'text-violet-400' },
        ].map((s) => (
          <div key={s.label} className={`${card} rounded-2xl p-3 shadow-sm text-center`}>
            <p className={`text-[10px] font-bold uppercase ${muted} mb-1`}>{s.label}</p>
            <p className={`font-black text-sm ${s.color}`}>{fmt(s.val)}</p>
          </div>
        ))}
      </div>
    </motion.div>
  )
}
