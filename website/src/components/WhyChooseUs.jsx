import { motion } from 'framer-motion'
import { Headset, ShieldCheck, Tag, Zap } from 'lucide-react'

const POINTS = [
  {
    icon: Tag,
    title: 'Best Market Prices',
    description: 'We shop the market so your fares and packages stay competitive.',
  },
  {
    icon: Zap,
    title: 'Fast & Easy Booking',
    description: 'Quick turnarounds on tickets, visas and itineraries — no waiting around.',
  },
  {
    icon: ShieldCheck,
    title: 'Secure & Reliable',
    description: 'Transparent pricing and dependable service, every single time.',
  },
  {
    icon: Headset,
    title: 'Trusted Travel Assistance',
    description: 'Real people on call/WhatsApp for support before, during and after your trip.',
  },
]

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.1 } },
}
const item = {
  hidden: { opacity: 0, scale: 0.92 },
  show: { opacity: 1, scale: 1, transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] } },
}

export default function WhyChooseUs() {
  return (
    <section id="why-us" className="bg-brand-purple-950 py-24">
      <div className="mx-auto max-w-6xl px-5 md:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.6 }}
          transition={{ duration: 0.6 }}
          className="mx-auto max-w-xl text-center"
        >
          <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            Why travel with TickyBook
          </h2>
          <p className="mt-3 text-white/55">
            Simple process, dedicated support, and a team that actually picks up the phone.
          </p>
        </motion.div>

        <motion.div
          variants={container}
          initial="hidden"
          whileInView="show"
          viewport={{ once: true, amount: 0.3 }}
          className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4"
        >
          {POINTS.map(({ icon: Icon, title, description }) => (
            <motion.div
              key={title}
              variants={item}
              whileHover={{ y: -6 }}
              className="rounded-3xl bg-white/5 p-7 ring-1 ring-inset ring-white/10 transition-colors hover:bg-white/10"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-brand-gold-500/15 text-brand-gold-300">
                <Icon size={22} strokeWidth={1.8} />
              </div>
              <h3 className="mt-5 text-lg font-bold text-white">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-white/55">{description}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  )
}
