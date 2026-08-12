import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { Menu, MessageCircle, X } from 'lucide-react'
import { withBase } from '../lib/paths'

const LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Fares', href: '#fares' },
  { label: 'Packages', href: '#packages' },
  { label: 'Offers', href: '#offers' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar({ config }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const waLink = config?.whatsappNumber
    ? `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(
        "Hi TickyBook, I'd like to know more about your travel services.",
      )}`
    : '#'

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-colors duration-500 ${
        scrolled ? 'glass-nav shadow-[0_1px_0_rgba(0,0,0,0.06)]' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5 py-3 md:px-8">
        <a
          href="#home"
          className={`inline-flex items-center rounded-2xl transition-all duration-500 ${
            scrolled ? '' : 'bg-white/90 px-3.5 py-2 shadow-sm shadow-black/5'
          }`}
        >
          <img
            src={withBase('/assets/img/brand/logo.png')}
            alt={config?.brandName || 'TickyBook'}
            className="h-9 w-auto transition-all duration-500 md:h-11"
          />
        </a>

        <ul className="hidden items-center gap-8 md:flex">
          {LINKS.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                className={`text-[15px] font-medium transition-colors ${
                  scrolled
                    ? 'text-brand-purple-900/80 hover:text-brand-purple-900'
                    : 'text-white/85 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        <a
          href={waLink}
          target="_blank"
          rel="noreferrer"
          className={`hidden items-center gap-2 rounded-full px-4 py-2 text-sm font-semibold transition-all md:inline-flex ${
            scrolled
              ? 'bg-brand-purple-900 text-white hover:bg-brand-purple-800'
              : 'bg-white/15 text-white ring-1 ring-inset ring-white/40 hover:bg-white/25'
          }`}
        >
          <MessageCircle size={16} />
          Chat with us
        </a>

        <button
          onClick={() => setOpen((v) => !v)}
          aria-label="Toggle menu"
          className={`inline-flex h-10 w-10 items-center justify-center rounded-full md:hidden ${
            scrolled ? 'text-brand-purple-900' : 'text-white'
          }`}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="overflow-hidden glass-nav md:hidden"
          >
            <ul className="flex flex-col gap-1 px-5 pb-5 pt-1">
              {LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={() => setOpen(false)}
                    className="block rounded-lg px-3 py-2.5 text-[15px] font-medium text-brand-purple-900/85 hover:bg-brand-purple-50"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
              <li className="pt-2">
                <a
                  href={waLink}
                  target="_blank"
                  rel="noreferrer"
                  onClick={() => setOpen(false)}
                  className="flex items-center justify-center gap-2 rounded-full bg-brand-purple-900 px-4 py-2.5 text-sm font-semibold text-white"
                >
                  <MessageCircle size={16} />
                  Chat with us
                </a>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
