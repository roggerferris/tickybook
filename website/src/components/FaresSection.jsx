import { motion } from 'framer-motion'
import { Flame, Plane } from 'lucide-react'

function formatDate(dateStr) {
  if (!dateStr) return ''
  const d = new Date(dateStr)
  if (Number.isNaN(d.getTime())) return dateStr
  return d.toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })
}

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08 } },
}
const item = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
}

function FareRow({ fare, config }) {
  const waLink = config?.whatsappNumber
    ? `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(
        `Hi TickyBook, I'd like to book the ${fare.origin} to ${fare.destination} (${fare.tripType}) fare at ${fare.currency}${fare.price?.toLocaleString('en-IN')}.`,
      )}`
    : '#'

  return (
    <motion.div
      variants={item}
      className={`flex flex-col gap-4 p-5 transition-colors hover:bg-brand-purple-50/60 sm:flex-row sm:items-center sm:justify-between sm:gap-6 ${
        fare.featured ? 'border-l-4 border-brand-gold-500 bg-brand-gold-50/40' : ''
      }`}
    >
      <div className="flex items-center gap-3 sm:gap-4">
        <div className="flex items-center gap-2 text-lg font-bold text-brand-purple-950 sm:text-xl">
          <span>{fare.origin}</span>
          <Plane size={16} className="shrink-0 rotate-90 text-brand-gold-600" />
          <span>{fare.destination}</span>
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-2">
        <span className="rounded-full bg-brand-purple-50 px-2.5 py-1 text-xs font-semibold text-brand-purple-800">
          {fare.tripType}
        </span>
        {fare.featured && (
          <span className="inline-flex items-center gap-1 rounded-full bg-brand-gold-100 px-2.5 py-1 text-xs font-semibold text-brand-gold-700">
            <Flame size={12} />
            Hot Deal
          </span>
        )}
        {fare.validTill && (
          <span className="text-xs text-brand-purple-900/45">
            Valid till {formatDate(fare.validTill)}
          </span>
        )}
      </div>

      <div className="flex items-center justify-between gap-4 sm:justify-end sm:gap-6">
        <div className="text-right">
          <p className="text-2xl font-extrabold text-brand-purple-950">
            {fare.currency}
            {fare.price?.toLocaleString('en-IN')}
          </p>
          {fare.note && <p className="text-xs text-brand-purple-900/45">{fare.note}</p>}
        </div>
        <a
          href={waLink}
          target="_blank"
          rel="noreferrer"
          className="shrink-0 rounded-full bg-brand-purple-900 px-4 py-2 text-sm font-semibold text-white transition-transform hover:scale-[1.03] active:scale-95"
        >
          Book Now
        </a>
      </div>
    </motion.div>
  )
}

export default function FaresSection({ fares, config }) {
  const active = (fares || []).filter((f) => f.active !== false)
  if (!active.length) return null

  return (
    <section id="fares" className="mx-auto max-w-6xl px-5 py-24 md:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-xl text-center"
      >
        <h2 className="text-3xl font-extrabold tracking-tight text-brand-purple-950 sm:text-4xl">
          Special Ticket Fares
        </h2>
        <p className="mt-3 text-brand-purple-900/60">
          Updated regularly — prices are indicative and subject to availability.
        </p>
      </motion.div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="card-shadow mt-14 divide-y divide-brand-purple-900/8 overflow-hidden rounded-3xl bg-white"
      >
        {active.map((fare) => (
          <FareRow key={fare.id} fare={fare} config={config} />
        ))}
      </motion.div>
    </section>
  )
}
