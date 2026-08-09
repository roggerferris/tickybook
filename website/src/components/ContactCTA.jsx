import { motion } from 'framer-motion'
import { Mail, MessageCircle, Phone } from 'lucide-react'

export default function ContactCTA({ config }) {
  const waLink = config?.whatsappNumber
    ? `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(
        "Hi TickyBook, I'd like to start planning my trip.",
      )}`
    : '#'

  return (
    <section id="contact" className="relative overflow-hidden bg-hero-gradient py-24">
      <div className="bg-noise pointer-events-none absolute inset-0 opacity-30" />
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.6 }}
        className="relative mx-auto max-w-3xl px-5 text-center md:px-8"
      >
        <h2 className="text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
          Ready to start your journey?
        </h2>
        <p className="mt-4 text-white/75">
          Call, WhatsApp, or drop us an email — we usually reply within minutes.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <a
            href={`tel:${config?.phoneDial || ''}`}
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3.5 text-[15px] font-semibold text-brand-purple-900 shadow-xl transition-transform hover:scale-[1.03] active:scale-95"
          >
            <Phone size={17} />
            {config?.phoneDisplay || 'Call Us'}
          </a>
          <a
            href={waLink}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-semibold text-white ring-1 ring-inset ring-white/40 transition-transform hover:scale-[1.03] hover:bg-white/10 active:scale-95"
          >
            <MessageCircle size={17} />
            WhatsApp
          </a>
          <a
            href={`mailto:${config?.email || ''}`}
            className="inline-flex items-center gap-2 rounded-full px-6 py-3.5 text-[15px] font-semibold text-white ring-1 ring-inset ring-white/40 transition-transform hover:scale-[1.03] hover:bg-white/10 active:scale-95"
          >
            <Mail size={17} />
            {config?.email || 'Email Us'}
          </a>
        </div>
      </motion.div>
    </section>
  )
}
