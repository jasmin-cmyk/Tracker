import { motion, AnimatePresence } from 'framer-motion'
import { CATEGORIES } from '../data'

export default function Modal({ modal, form, setForm, onSubmit, onClose, dark }) {
  const inp = dark
    ? 'bg-gray-800 border-pink-800 text-pink-100 placeholder-pink-700 focus:border-pink-500'
    : 'bg-pink-50 border-pink-200 text-rose-800 placeholder-pink-300 focus:border-pink-400'

  const btnGhost = dark
    ? 'border border-pink-800 text-pink-300 rounded-xl px-4 py-2.5 hover:bg-pink-900/30 transition-all font-bold'
    : 'border border-pink-200 text-rose-500 rounded-xl px-4 py-2.5 hover:bg-pink-50 transition-all font-bold'

  return (
    <AnimatePresence>
      {modal && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
          onClick={(e) => { if (e.target === e.currentTarget) onClose() }}
        >
          <motion.div
            initial={{ y: 60, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: 60, opacity: 0 }}
            transition={{ type: 'spring', damping: 25 }}
            className={`w-full max-w-md rounded-3xl p-6 shadow-2xl ${
              dark
                ? 'bg-gray-900 border border-pink-900/40'
                : 'bg-white border border-pink-100'
            }`}
          >
            {/* Header */}
            <div className="flex items-center justify-between mb-5">
              <h3 className="font-black text-base">
                {modal.mode === 'add'
                  ? `Add ${form.type === 'income' ? 'Income' : 'Expense'}`
                  : 'Edit Transaction'}
              </h3>
              <button
                onClick={onClose}
                className={`w-8 h-8 rounded-full flex items-center justify-center text-lg transition-colors ${
                  dark ? 'bg-gray-800 hover:bg-gray-700' : 'bg-pink-50 hover:bg-pink-100'
                }`}
              >
                ×
              </button>
            </div>

            {/* Type toggle (add only) */}
            {modal.mode === 'add' && (
              <div
                className={`flex rounded-xl overflow-hidden border mb-4 ${
                  dark ? 'border-pink-900' : 'border-pink-100'
                }`}
              >
                {['income', 'expense'].map((tp) => (
                  <button
                    key={tp}
                    onClick={() => setForm((f) => ({ ...f, type: tp }))}
                    className={`flex-1 py-2 text-sm font-bold capitalize transition-all ${
                      form.type === tp
                        ? tp === 'income'
                          ? 'bg-emerald-500 text-white'
                          : 'bg-gradient-to-r from-pink-500 to-rose-400 text-white'
                        : dark
                        ? 'text-pink-300'
                        : 'text-rose-400'
                    }`}
                  >
                    {tp === 'income' ? '↑ Income' : '↓ Expense'}
                  </button>
                ))}
              </div>
            )}

            {/* Fields */}
            <div className="space-y-3">
              <input
                placeholder="Name / Description"
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                className={`w-full border rounded-xl px-4 py-2.5 text-sm outline-none transition-colors ${inp}`}
              />
              <input
                type="number"
                placeholder="Amount"
                value={form.amount}
                onChange={(e) => setForm((f) => ({ ...f, amount: e.target.value }))}
                className={`w-full border rounded-xl px-4 py-2.5 text-sm outline-none transition-colors ${inp}`}
              />
              <input
                type="date"
                value={form.date}
                onChange={(e) => setForm((f) => ({ ...f, date: e.target.value }))}
                className={`w-full border rounded-xl px-4 py-2.5 text-sm outline-none transition-colors ${inp}`}
              />
              {form.type === 'expense' && (
                <select
                  value={form.category}
                  onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                  className={`w-full border rounded-xl px-4 py-2.5 text-sm outline-none transition-colors ${inp}`}
                >
                  {CATEGORIES.map((c) => (
                    <option key={c}>{c}</option>
                  ))}
                </select>
              )}
            </div>

            {/* Actions */}
            <div className="flex gap-3 mt-5">
              <button onClick={onClose} className={`flex-1 ${btnGhost}`}>
                Cancel
              </button>
              <button
                onClick={onSubmit}
                className="flex-1 text-white font-bold rounded-xl px-5 py-2.5 transition-all shadow-lg"
                style={{
                  background:
                    form.type === 'income'
                      ? 'linear-gradient(135deg,#10b981,#059669)'
                      : 'linear-gradient(135deg,#ec4899,#f43f5e)',
                }}
              >
                {modal.mode === 'add' ? 'Add' : 'Save Changes'}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
