import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronRight, Megaphone } from 'lucide-react'

export default function HeroOfferSpotlight({ offers }) {
  const active = (offers || []).filter((o) => o.active !== false)
  const [index, setIndex] = useState(0)

  useEffect(() => {
    if (active.length < 2) return
    const id = setInterval(() => setIndex((i) => (i + 1) % active.length), 4000)
    return () => clearInterval(id)
  }, [active.length])

  if (!active.length) return null

  const offer = active[index % active.length]

  return (
    <motion.a
      href="#offers"
      initial={{ opacity: 0, y: -10, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
      className="group relative inline-flex max-w-full items-center gap-3 self-start rounded-full bg-gradient-to-r from-brand-gold-400 to-brand-gold-500 py-2.5 pl-2.5 pr-5 shadow-lg shadow-brand-gold-500/30 transition-transform hover:scale-[1.03] active:scale-95 animate-glow-pulse"
    >
      <span className="relative flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-brand-purple-950 text-brand-gold-300">
        <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-white/40" />
        <Megaphone size={15} className="relative" />
      </span>

      <span className="min-w-0 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.span
            key={offer.id}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35 }}
            className="flex items-center gap-2 truncate text-sm font-semibold text-brand-purple-950 sm:text-base"
          >
            <span className="shrink-0 uppercase tracking-wide">Latest offer:</span>
            <span className="truncate">{offer.title}</span>
          </motion.span>
        </AnimatePresence>
      </span>

      <span className="ml-auto flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-brand-purple-950/10 text-brand-purple-950 transition-transform group-hover:translate-x-0.5">
        <ChevronRight size={15} />
      </span>
    </motion.a>
  )
}
