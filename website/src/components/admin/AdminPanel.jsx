import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { LogOut, Radio, X } from 'lucide-react'
import TourEditorTab from './TourEditorTab'
import OfferEditorTab from './OfferEditorTab'
import FareEditorTab from './FareEditorTab'
import ConfigEditorTab from './ConfigEditorTab'

const TABS = ['Fares', 'Tours', 'Offers', 'Site Info']

export default function AdminPanel({
  open,
  onClose,
  onLogout,
  token,
  onAuthExpired,
  fares,
  setFares,
  tours,
  setTours,
  offers,
  setOffers,
  config,
  setConfig,
}) {
  const [tab, setTab] = useState('Tours')

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[100] flex justify-end bg-black/40"
        >
          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="flex h-full w-full max-w-xl flex-col bg-[#fbfaff] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-brand-purple-900/10 px-6 py-4">
              <div>
                <h2 className="text-lg font-bold text-brand-purple-950">Owner Panel</h2>
                <p className="text-xs text-brand-purple-900/50">Changes publish to the live site</p>
              </div>
              <div className="flex items-center gap-3">
                <button
                  onClick={onLogout}
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-brand-purple-900/60 hover:text-brand-purple-900"
                >
                  <LogOut size={15} />
                  Log out
                </button>
                <button
                  onClick={onClose}
                  aria-label="Close panel"
                  className="text-brand-purple-900/50 hover:text-brand-purple-900"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            <div className="flex items-start gap-2.5 bg-brand-gold-50 px-6 py-3 text-xs text-brand-gold-700">
              <Radio size={20} className="mt-0.5 shrink-0" />
              <p>
                Live mode: editing here updates the preview instantly, and clicking
                <strong> Save &amp; Publish</strong> on a tab writes straight to the real
                site — no downloading or uploading files.
              </p>
            </div>

            <div className="flex gap-1 border-b border-brand-purple-900/10 px-6 pt-3">
              {TABS.map((t) => (
                <button
                  key={t}
                  onClick={() => setTab(t)}
                  className={`rounded-t-lg px-4 py-2 text-sm font-semibold transition-colors ${
                    tab === t
                      ? 'bg-white text-brand-purple-900 shadow-[0_-1px_0_rgba(0,0,0,0.04)]'
                      : 'text-brand-purple-900/45 hover:text-brand-purple-900/70'
                  }`}
                >
                  {t}
                </button>
              ))}
            </div>

            <div className="flex-1 overflow-y-auto p-6">
              {tab === 'Fares' && (
                <FareEditorTab
                  fares={fares}
                  setFares={setFares}
                  token={token}
                  onAuthExpired={onAuthExpired}
                />
              )}
              {tab === 'Tours' && (
                <TourEditorTab
                  tours={tours}
                  setTours={setTours}
                  token={token}
                  onAuthExpired={onAuthExpired}
                />
              )}
              {tab === 'Offers' && (
                <OfferEditorTab
                  offers={offers}
                  setOffers={setOffers}
                  token={token}
                  onAuthExpired={onAuthExpired}
                />
              )}
              {tab === 'Site Info' && (
                <ConfigEditorTab
                  config={config}
                  setConfig={setConfig}
                  token={token}
                  onAuthExpired={onAuthExpired}
                />
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
