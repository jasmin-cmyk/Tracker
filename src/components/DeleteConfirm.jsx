import { motion, AnimatePresence } from 'framer-motion'

export default function DeleteConfirm({ id, onConfirm, onCancel, dark }) {
  const btnGhost = dark
    ? 'border border-pink-800 text-pink-300 rounded-xl px-4 py-2 hover:bg-pink-900/30 transition-all font-bold'
    : 'border border-pink-200 text-rose-500 rounded-xl px-4 py-2 hover:bg-pink-50 transition-all font-bold'

  return (
    <AnimatePresence>
      {id && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/40 backdrop-blur-sm"
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.9, opacity: 0 }}
            className={`w-80 rounded-3xl p-6 text-center shadow-2xl ${
              dark
                ? 'bg-gray-900 border border-pink-900/40'
                : 'bg-white border border-pink-100'
            }`}
          >
            <div className="text-4xl mb-3">🌸</div>
            <h3 className="font-black text-base mb-1">Delete Transaction?</h3>
            <p className={`text-sm mb-5 ${dark ? 'text-pink-300/60' : 'text-rose-400'}`}>
              This can't be undone.
            </p>
            <div className="flex gap-3">
              <button onClick={onCancel} className={`flex-1 ${btnGhost}`}>
                Cancel
              </button>
              <button
                onClick={() => onConfirm(id)}
                className="flex-1 bg-rose-500 text-white font-bold rounded-xl py-2 hover:bg-rose-600 transition-colors"
              >
                Delete
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
