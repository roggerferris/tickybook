import { motion } from 'framer-motion'
import { ArrowRight, ChevronDown, MessageCircle, Plane, Ticket } from 'lucide-react'
import HeroOfferSpotlight from './HeroOfferSpotlight'

export default function Hero({ config, offers }) {
  const waLink = config?.whatsappNumber
    ? `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(
        "Hi TickyBook, I'd like to plan a trip. Can you help?",
      )}`
    : '#'

  return (
    <section
      id="home"
      className="relative flex min-h-screen items-center overflow-hidden bg-hero-gradient animate-gradient"
    >
      <div className="bg-noise pointer-events-none absolute inset-0 opacity-40" />

      <motion.div
        aria-hidden
        className="pointer-events-none absolute -left-10 top-24 text-white/10"
        animate={{ x: ['-5%', '10%', '-5%'], y: [0, -10, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Plane size={140} strokeWidth={1} />
      </motion.div>
      <motion.div
        aria-hidden
        className="pointer-events-none absolute bottom-16 right-0 text-brand-gold-300/20"
        animate={{ x: ['0%', '-8%', '0%'], y: [0, 14, 0], rotate: [0, 8, 0] }}
        transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
      >
        <Plane size={100} strokeWidth={1} />
      </motion.div>

      <div className="relative mx-auto grid max-w-6xl gap-10 px-5 pt-28 pb-20 md:px-8 md:pt-24">
        <HeroOfferSpotlight offers={offers} />

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="text-sm font-semibold uppercase tracking-[0.2em] text-brand-gold-300"
        >
          Flights &middot; Visas &middot; Holiday Packages
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="max-w-3xl text-5xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-6xl md:text-7xl"
        >
          {config?.tagline || 'Your Journey, Our Priority'}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="max-w-xl text-lg text-white/80 md:text-xl"
        >
          {config?.brandName || 'TickyBook'} helps you book flights at the best fares,
          secure your visa hassle-free, and explore curated holiday packages —
          all from one trusted travel partner.
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-wrap items-center gap-4 pt-2"
        >
          <a
            href="#packages"
            className="group inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-[15px] font-semibold text-brand-purple-900 shadow-xl shadow-black/10 transition-transform hover:scale-[1.03] active:scale-95"
          >
            Explore Packages
            <ArrowRight size={17} className="transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href="#fares"
            className="inline-flex items-center gap-2 rounded-full bg-brand-gold-500 px-6 py-3.5 text-[15px] font-semibold text-brand-purple-950 shadow-xl shadow-black/10 transition-transform hover:scale-[1.03] hover:bg-brand-gold-400 active:scale-95"
          >
            <Ticket size={17} />
            Special Fares
          </a>
          <a
            href={waLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-semibold text-white ring-1 ring-inset ring-white/40 backdrop-blur-sm transition-transform hover:scale-[1.03] hover:bg-white/10 active:scale-95"
          >
            <MessageCircle size={17} />
            Chat on WhatsApp
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="grid grid-cols-2 gap-6 pt-10 text-white/85 sm:flex sm:gap-10"
        >
          {config?.locations?.map((loc) => (
            <div key={loc.city}>
              <p className="text-2xl font-bold text-white">{loc.city}</p>
              <p className="text-sm text-white/60">{loc.region}</p>
            </div>
          ))}
        </motion.div>
      </div>

      <motion.a
        href="#packages"
        aria-label="Scroll to packages"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-white/70"
      >
        <ChevronDown size={26} />
      </motion.a>
    </section>
  )
}
