import { motion } from 'framer-motion'
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Legend,
} from 'recharts'
import { MONTHS, fmt } from '../data'

export default function YearView({
  dark, muted, card,
  filterYear, yearTxns,
  chartData,
  yearIncome, yearExpense, yearBalance,
  onMonthClick,
}) {
  const tooltipStyle = {
    background: dark ? '#1a0a1e' : '#fff',
    border: '1px solid #fce7f3',
    borderRadius: 12,
    fontSize: 11,
  }

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
      <h2 className="font-black text-lg">Year Overview — {filterYear}</h2>

      {/* Year summary cards */}
      <div className="grid grid-cols-2 gap-3">
        {[
          { label: 'Total Income', val: yearIncome, g: 'linear-gradient(135deg,#34d399,#0d9488)' },
          { label: 'Total Expenses', val: yearExpense, g: 'linear-gradient(135deg,#f472b6,#f43f5e)' },
          {
            label: 'Net Balance',
            val: yearBalance,
            g: yearBalance >= 0
              ? 'linear-gradient(135deg,#a78bfa,#7c3aed)'
              : 'linear-gradient(135deg,#f87171,#e11d48)',
          },
          { label: 'Avg Monthly Savings', val: yearBalance / 12, g: 'linear-gradient(135deg,#fbbf24,#f97316)' },
        ].map((c) => (
          <div key={c.label} className={`${card} rounded-2xl p-4 shadow-sm`}>
            <div className="h-1 rounded-full mb-3" style={{ background: c.g }} />
            <p className={`text-[10px] font-bold uppercase ${muted}`}>{c.label}</p>
            <p className="font-black text-base mt-1">{fmt(c.val)}</p>
          </div>
        ))}
      </div>

      {/* Month-by-month table */}
      <div className={`${card} rounded-2xl p-4 shadow-sm overflow-x-auto`}>
        <h3 className="font-bold text-sm mb-3">Month-by-Month</h3>
        <table className="w-full text-xs">
          <thead>
            <tr className={muted}>
              <th className="text-left pb-2 font-bold">Month</th>
              <th className="text-right pb-2 font-bold">Income</th>
              <th className="text-right pb-2 font-bold">Expenses</th>
              <th className="text-right pb-2 font-bold">Balance</th>
            </tr>
          </thead>
          <tbody>
            {MONTHS.map((m, i) => {
              const mt = yearTxns.filter((t) => t.month === i)
              const inc = mt.filter((t) => t.type === 'income').reduce((s, t) => s + t.amount, 0)
              const exp = mt.filter((t) => t.type === 'expense').reduce((s, t) => s + t.amount, 0)
              const bal = inc - exp
              return (
                <tr
                  key={m}
                  onClick={() => onMonthClick(i)}
                  className={`border-t cursor-pointer hover:opacity-80 transition-opacity ${
                    dark ? 'border-pink-900/30' : 'border-pink-50'
                  }`}
                >
                  <td className="py-2 font-semibold">{m}</td>
                  <td className="py-2 text-right text-emerald-400 font-semibold">{fmt(inc)}</td>
                  <td className="py-2 text-right text-rose-400 font-semibold">{fmt(exp)}</td>
                  <td
                    className={`py-2 text-right font-bold ${
                      bal >= 0 ? 'text-violet-400' : 'text-red-400'
                    }`}
                  >
                    {fmt(bal)}
                  </td>
                </tr>
              )
            })}
          </tbody>
        </table>
      </div>

      {/* Yearly bar chart */}
      <div className={`${card} rounded-2xl p-4 shadow-sm`}>
        <h3 className="font-bold text-sm mb-4">Income vs Expenses</h3>
        <ResponsiveContainer width="100%" height={240}>
          <BarChart data={chartData}>
            <XAxis
              dataKey="name"
              tick={{ fontSize: 9, fill: dark ? '#f9a8d4' : '#be185d' }}
              axisLine={false}
              tickLine={false}
            />
            <YAxis
              tick={{ fontSize: 8, fill: dark ? '#f9a8d4' : '#be185d' }}
              axisLine={false}
              tickLine={false}
              tickFormatter={(v) => '₱' + Math.round(v / 1000) + 'k'}
            />
            <Tooltip formatter={(v) => fmt(v)} contentStyle={tooltipStyle} />
            <Bar dataKey="Income" fill="#10b981" radius={[3, 3, 0, 0]} />
            <Bar dataKey="Expenses" fill="#f43f5e" radius={[3, 3, 0, 0]} />
            <Legend wrapperStyle={{ fontSize: 10 }} />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </motion.div>
  )
}
