import { motion } from 'framer-motion'
import { CAT_ICONS, fmt } from '../data'

export default function TxnRow({ t, dark, onEdit, onDelete, showDate = false }) {
  const muted = dark ? 'text-pink-300/60' : 'text-rose-400'

  return (
    <motion.div
      layout
      initial={{ opacity: 0, x: -10 }}
      animate={{ opacity: 1, x: 0 }}
      className={`flex items-center gap-3 py-2.5 border-b last:border-0 ${
        dark ? 'border-pink-900/20' : 'border-pink-50'
      }`}
    >
      <div
        className={`w-9 h-9 rounded-full flex items-center justify-center text-sm flex-shrink-0 ${
          t.type === 'income'
            ? 'bg-emerald-100 text-emerald-600'
            : 'bg-pink-100 text-pink-600'
        }`}
      >
        {t.type === 'income' ? '↑' : CAT_ICONS[t.category] || '↓'}
      </div>

      <div className="flex-1 min-w-0">
        <p className="font-semibold text-sm truncate">{t.name}</p>
        <p className={`text-[10px] ${muted}`}>
          {t.category || 'Income'}
          {showDate && ` · ${t.date}`}
        </p>
      </div>

      <span
        className={`font-black text-sm whitespace-nowrap ${
          t.type === 'income' ? 'text-emerald-400' : 'text-rose-400'
        }`}
      >
        {t.type === 'income' ? '+' : '-'}
        {fmt(t.amount)}
      </span>

      <div className="flex gap-1 flex-shrink-0">
        <button
          onClick={onEdit}
          className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs transition-colors ${
            dark ? 'hover:bg-gray-800 text-pink-300' : 'hover:bg-pink-50 text-rose-600'
          }`}
        >
          ✎
        </button>
        <button
          onClick={onDelete}
          className={`w-7 h-7 rounded-lg flex items-center justify-center text-xs transition-colors ${
            dark ? 'hover:bg-rose-900/40 text-rose-400' : 'hover:bg-rose-50 text-rose-400'
          }`}
        >
          ✕
        </button>
      </div>
    </motion.div>
  )
}
