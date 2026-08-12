import { motion } from 'framer-motion'
import { Check, Clock3 } from 'lucide-react'
import { fallbackTourIcon, tourIconMap } from '../lib/icons'
import { withBase } from '../lib/paths'

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.14 } },
}

const item = {
  hidden: { opacity: 0, y: 32 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] } },
}

function TourCard({ tour, config }) {
  const Icon = tourIconMap[tour.icon] || fallbackTourIcon
  const [from, to] = tour.gradient || ['#47228c', '#f5a623']
  const waLink = config?.whatsappNumber
    ? `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(
        `Hi TickyBook, I'd like to enquire about the ${tour.title} package.`,
      )}`
    : '#'

  return (
    <motion.article
      variants={item}
      whileHover={{ y: -8 }}
      className="card-shadow group flex flex-col overflow-hidden rounded-3xl bg-white transition-shadow hover:shadow-2xl"
    >
      <div
        className="relative flex aspect-video items-center justify-center overflow-hidden"
        style={
          tour.image
            ? undefined
            : { background: `linear-gradient(135deg, ${from}, ${to})` }
        }
      >
        {tour.image ? (
          <img
            src={withBase(tour.image)}
            alt={tour.title}
            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-110"
          />
        ) : (
          <>
            <Icon
              size={72}
              strokeWidth={1}
              className="text-white/25 transition-transform duration-700 group-hover:scale-110"
            />
            <span className="absolute bottom-3 left-4 text-sm font-semibold uppercase tracking-wide text-white/80">
              {tour.country}
            </span>
          </>
        )}
        {tour.featured && (
          <span className="absolute right-3 top-3 rounded-full bg-white/90 px-3 py-1 text-xs font-bold text-brand-purple-900">
            Popular
          </span>
        )}
      </div>

      <div className="flex flex-1 flex-col p-7">
        <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wide text-brand-gold-600">
          <Clock3 size={14} />
          {tour.duration}
        </div>
        <h3 className="mt-2 text-xl font-bold text-brand-purple-950">{tour.title}</h3>
        <p className="mt-1 text-[15px] text-brand-purple-900/60">{tour.tagline}</p>

        <ul className="mt-5 space-y-2">
          {(tour.highlights || []).slice(0, 4).map((h) => (
            <li key={h} className="flex items-start gap-2 text-sm text-brand-purple-900/75">
              <Check size={16} className="mt-0.5 shrink-0 text-brand-gold-600" />
              <span>{h}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto flex items-center justify-between pt-6">
          <span className="text-sm font-medium text-brand-purple-900/50">
            {tour.priceNote || 'Enquire for best price'}
          </span>
          <a
            href={waLink}
            target="_blank"
            rel="noreferrer"
            className="rounded-full bg-brand-purple-50 px-4 py-2 text-sm font-semibold text-brand-purple-800 transition-colors group-hover:bg-brand-purple-900 group-hover:text-white"
          >
            Enquire
          </a>
        </div>
      </div>
    </motion.article>
  )
}

export default function ToursGrid({ tours, config }) {
  return (
    <section id="packages" className="mx-auto max-w-6xl px-5 py-24 md:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-xl text-center"
      >
        <h2 className="text-3xl font-extrabold tracking-tight text-brand-purple-950 sm:text-4xl">
          Popular Holiday Packages
        </h2>
        <p className="mt-3 text-brand-purple-900/60">
          Hand-picked getaways, fully planned so you don&apos;t have to.
        </p>
      </motion.div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.15 }}
        className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-3"
      >
        {(tours || []).map((tour) => (
          <TourCard key={tour.id} tour={tour} config={config} />
        ))}
      </motion.div>
    </section>
  )
}
