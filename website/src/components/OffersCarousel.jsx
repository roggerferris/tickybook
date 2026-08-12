import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight } from 'lucide-react'
import { withBase } from '../lib/paths'

const STAGE_MAX_WIDTH = 384
const STAGE_MAX_HEIGHT = 480
const FALLBACK_RATIO = 4 / 5

function boxSizeForRatio(ratio) {
  let width = STAGE_MAX_WIDTH
  let height = width / ratio
  if (height > STAGE_MAX_HEIGHT) {
    height = STAGE_MAX_HEIGHT
    width = height * ratio
  }
  return { width: Math.round(width), height: Math.round(height) }
}

export default function OffersCarousel({ offers, config }) {
  const active = (offers || []).filter((o) => o.active !== false)
  const [index, setIndex] = useState(0)
  const [direction, setDirection] = useState(1)
  const [paused, setPaused] = useState(false)
  const [ratios, setRatios] = useState({})

  // Preload each poster once to read its natural aspect ratio, so the frame
  // can be sized to match exactly — no cropping and no empty padding,
  // regardless of whether a poster is portrait, square, or landscape.
  useEffect(() => {
    active.forEach((offer) => {
      if (!offer.image || ratios[offer.id]) return
      const img = new Image()
      img.onload = () => {
        setRatios((prev) => ({
          ...prev,
          [offer.id]: img.naturalWidth / img.naturalHeight,
        }))
      }
      img.src = withBase(offer.image)
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [offers])

  useEffect(() => {
    if (active.length < 2 || paused) return
    const id = setInterval(() => {
      setDirection(1)
      setIndex((i) => (i + 1) % active.length)
    }, 6000)
    return () => clearInterval(id)
  }, [active.length, paused])

  if (!active.length) return null

  const offer = active[index]
  const box = boxSizeForRatio(ratios[offer.id] || FALLBACK_RATIO)
  const waLink = config?.whatsappNumber
    ? `https://wa.me/${config.whatsappNumber}?text=${encodeURIComponent(
        offer.whatsappMessage || `Hi TickyBook, I'm interested in "${offer.title}".`,
      )}`
    : '#'

  const go = (dir) => {
    setDirection(dir)
    setIndex((i) => (i + dir + active.length) % active.length)
  }

  return (
    <section
      id="offers"
      className="mx-auto max-w-6xl px-5 py-24 md:px-8"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.6 }}
        transition={{ duration: 0.6 }}
        className="mx-auto max-w-xl text-center"
      >
        <h2 className="text-3xl font-extrabold tracking-tight text-brand-purple-950 sm:text-4xl">
          Latest Offers
        </h2>
        <p className="mt-3 text-brand-purple-900/60">
          Fresh deals and visa updates, straight from our desk.
        </p>
      </motion.div>

      <div className="mt-14 grid items-center gap-10 md:grid-cols-2">
        <div className="flex justify-center" style={{ height: STAGE_MAX_HEIGHT }}>
          <div
            className="relative overflow-hidden self-center rounded-[2rem] card-shadow transition-[width,height] duration-300"
            style={{ width: box.width, height: box.height }}
          >
            <AnimatePresence initial={false} custom={direction} mode="wait">
              <motion.img
                key={offer.id}
                src={withBase(offer.image)}
                alt={offer.title}
                custom={direction}
                initial={{ opacity: 0, x: direction > 0 ? 60 : -60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: direction > 0 ? -60 : 60 }}
                transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </AnimatePresence>

            {active.length > 1 && (
              <>
                <button
                  onClick={() => go(-1)}
                  aria-label="Previous offer"
                  className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-brand-purple-900 shadow-md transition-transform hover:scale-110"
                >
                  <ChevronLeft size={18} />
                </button>
                <button
                  onClick={() => go(1)}
                  aria-label="Next offer"
                  className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 text-brand-purple-900 shadow-md transition-transform hover:scale-110"
                >
                  <ChevronRight size={18} />
                </button>
              </>
            )}
          </div>
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={offer.id}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.4 }}
            className="mx-auto max-w-md text-center md:text-left"
          >
            <span className="inline-block rounded-full bg-brand-gold-100 px-3 py-1 text-xs font-semibold uppercase tracking-wide text-brand-gold-700">
              Limited time
            </span>
            <h3 className="mt-4 text-2xl font-extrabold text-brand-purple-950 sm:text-3xl">
              {offer.title}
            </h3>
            <p className="mt-3 text-brand-purple-900/65">{offer.subtitle}</p>
            <a
              href={waLink}
              target="_blank"
              rel="noreferrer"
              className="mt-6 inline-flex items-center gap-2 rounded-full bg-brand-purple-900 px-6 py-3 text-sm font-semibold text-white transition-transform hover:scale-[1.03] active:scale-95"
            >
              {offer.cta || 'Enquire Now'}
            </a>

            {active.length > 1 && (
              <div className="mt-8 flex justify-center gap-2 md:justify-start">
                {active.map((o, i) => (
                  <button
                    key={o.id}
                    aria-label={`Go to offer ${i + 1}`}
                    onClick={() => {
                      setDirection(i > index ? 1 : -1)
                      setIndex(i)
                    }}
                    className={`h-2 rounded-full transition-all ${
                      i === index ? 'w-6 bg-brand-purple-900' : 'w-2 bg-brand-purple-900/25'
                    }`}
                  />
                ))}
              </div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
