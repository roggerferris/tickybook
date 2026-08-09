import { motion } from 'framer-motion'
import { MapPin } from 'lucide-react'

export default function AboutLocations({ config }) {
  return (
    <section id="about" className="mx-auto max-w-6xl px-5 py-24 md:px-8">
      <div className="grid gap-14 md:grid-cols-2 md:items-center">
        <motion.div
          initial={{ opacity: 0, x: -24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-3xl font-extrabold tracking-tight text-brand-purple-950 sm:text-4xl">
            About {config?.brandName || 'TickyBook'}
          </h2>
          <p className="mt-5 text-[17px] leading-relaxed text-brand-purple-900/65">
            {config?.brandName || 'TickyBook'} is a travel and ticketing company based in Kerala,
            helping travelers book flights, secure visas, and explore the world through
            carefully curated holiday packages. Whether it&apos;s a quick domestic hop or a
            once-in-a-lifetime international trip, we handle the details so you can focus on
            the journey.
          </p>
          <p className="mt-4 text-[17px] leading-relaxed text-brand-purple-900/65">
            From our desks in Kochi and Calicut, our team works directly with you — over a
            call or on WhatsApp — to plan itineraries, process paperwork, and find fares that
            fit your budget.
          </p>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 24 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="grid gap-5 sm:grid-cols-2"
        >
          {config?.locations?.map((loc, i) => (
            <motion.div
              key={loc.city}
              whileHover={{ y: -6 }}
              className="card-shadow rounded-3xl bg-white p-7"
              style={{ marginTop: i % 2 ? 24 : 0 }}
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-gold-100 text-brand-gold-600">
                <MapPin size={20} />
              </div>
              <h3 className="mt-5 text-lg font-bold text-brand-purple-950">{loc.city}</h3>
              <p className="mt-1 text-sm text-brand-purple-900/55">{loc.region}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
