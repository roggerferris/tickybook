import { motion } from 'framer-motion'
import { IdCard, MapPinned, PlaneTakeoff } from 'lucide-react'

const SERVICES = [
  {
    icon: PlaneTakeoff,
    title: 'Flight Booking',
    description:
      'Domestic or international, we compare fares to get you the best available price with fast, easy booking.',
  },
  {
    icon: IdCard,
    title: 'Visa Assistance',
    description:
      'Simple documentation and expert support for tourist visas, including fast-track Dubai visa processing.',
  },
  {
    icon: MapPinned,
    title: 'Holiday Packages',
    description:
      'Curated getaways across Southeast Asia and beyond — flights, stays and sightseeing planned end to end.',
  },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.12 } },
}

const item = {
  hidden: { opacity: 0, y: 26 },
  show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: [0.22, 1, 0.36, 1] } },
}

export default function Services() {
  return (
    <section className="mx-auto max-w-6xl px-5 py-24 md:px-8">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-xl text-center"
      >
        <h2 className="text-3xl font-extrabold tracking-tight text-brand-purple-950 sm:text-4xl">
          Everything you need to travel, in one place
        </h2>
        <p className="mt-3 text-brand-purple-900/60">
          From the first booking to the last stamp on your passport.
        </p>
      </motion.div>

      <motion.div
        variants={container}
        initial="hidden"
        whileInView="show"
        viewport={{ once: true, amount: 0.3 }}
        className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
      >
        {SERVICES.map(({ icon: Icon, title, description }) => (
          <motion.div
            key={title}
            variants={item}
            whileHover={{ y: -6 }}
            className="card-shadow group rounded-3xl bg-white p-8 transition-shadow hover:shadow-2xl"
          >
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-purple-50 text-brand-purple-700 transition-colors group-hover:bg-brand-purple-900 group-hover:text-brand-gold-300">
              <Icon size={24} strokeWidth={1.8} />
            </div>
            <h3 className="mt-6 text-xl font-bold text-brand-purple-950">{title}</h3>
            <p className="mt-2 text-[15px] leading-relaxed text-brand-purple-900/60">
              {description}
            </p>
          </motion.div>
        ))}
      </motion.div>
    </section>
  )
}
