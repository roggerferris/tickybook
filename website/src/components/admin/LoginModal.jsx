import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Lock, X } from 'lucide-react'
import { apiLogin } from '../../lib/api'

export default function LoginModal({ open, onClose, onSuccess }) {
  const [username, setUsername] = useState('')
  const [password, setPassword] = useState('')
  const [error, setError] = useState('')
  const [checking, setChecking] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setChecking(true)
    setError('')
    try {
      const token = await apiLogin(username.trim(), password)
      setPassword('')
      onSuccess(token)
    } catch (err) {
      setError(err.message || 'Incorrect username or password.')
    } finally {
      setChecking(false)
    }
  }

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/50 px-5"
          onClick={onClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 16, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.97 }}
            transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-3xl bg-white p-7 shadow-2xl"
          >
            <div className="flex items-start justify-between">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-purple-50 text-brand-purple-700">
                <Lock size={20} />
              </div>
              <button
                onClick={onClose}
                aria-label="Close"
                className="text-brand-purple-900/40 hover:text-brand-purple-900"
              >
                <X size={20} />
              </button>
            </div>

            <h2 className="mt-5 text-xl font-bold text-brand-purple-950">Owner Login</h2>
            <p className="mt-1 text-sm text-brand-purple-900/55">
              Changes you save here publish straight to the live site.
            </p>

            <form onSubmit={handleSubmit} className="mt-5 space-y-3">
              <input
                autoFocus
                type="text"
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="w-full rounded-xl border border-brand-purple-900/15 px-4 py-2.5 text-[15px] outline-none focus:border-brand-purple-500"
              />
              <input
                type="password"
                placeholder="Password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full rounded-xl border border-brand-purple-900/15 px-4 py-2.5 text-[15px] outline-none focus:border-brand-purple-500"
              />
              {error && <p className="text-sm text-red-600">{error}</p>}
              <button
                type="submit"
                disabled={checking}
                className="w-full rounded-full bg-brand-purple-900 py-3 text-[15px] font-semibold text-white transition-transform hover:scale-[1.02] active:scale-95 disabled:opacity-60"
              >
                {checking ? 'Checking…' : 'Log In'}
              </button>
            </form>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
