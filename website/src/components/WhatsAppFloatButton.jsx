import { motion } from 'framer-motion'
import { MessageCircle } from 'lucide-react'

export default function WhatsAppFloatButton({ config }) {
  if (!config?.whatsappNumber) return null

  const waLink = `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(
    "Hi TickyBook, I'd like to know more about your travel services.",
  )}`

  return (
    <motion.a
      href={waLink}
      target="_blank"
      rel="noreferrer"
      aria-label="Chat on WhatsApp"
      initial={{ opacity: 0, scale: 0.6 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: 1, duration: 0.4 }}
      whileHover={{ scale: 1.08 }}
      whileTap={{ scale: 0.95 }}
      className="fixed bottom-6 right-6 z-50 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] text-white shadow-xl animate-pulse-ring"
    >
      <MessageCircle size={26} fill="white" strokeWidth={0} />
    </motion.a>
  )
}
