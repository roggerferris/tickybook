import { Mail, MapPin, Phone } from 'lucide-react'
import { withBase } from '../lib/paths'

function InstagramIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.2" cy="6.8" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

function FacebookIcon(props) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" {...props}>
      <path d="M15 8.5h-2a1.5 1.5 0 0 0-1.5 1.5v2h3.5l-.5 3H11.5v6h-3v-6H7v-3h1.5v-2A3.5 3.5 0 0 1 12 5.5h3z" />
    </svg>
  )
}

const LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Fares', href: '#fares' },
  { label: 'Packages', href: '#packages' },
  { label: 'Offers', href: '#offers' },
  { label: 'Why Us', href: '#why-us' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer({ config, onOwnerClick }) {
  const year = new Date().getFullYear()

  return (
    <footer className="bg-brand-purple-950 pt-16">
      <div className="mx-auto max-w-6xl px-5 pb-10 md:px-8">
        <div className="grid gap-10 border-b border-white/10 pb-12 sm:grid-cols-2 lg:grid-cols-4">
          <div>
            <span className="inline-flex items-center rounded-2xl bg-white/90 px-3.5 py-2 shadow-sm">
              <img
                src={withBase('/assets/img/brand/logo.png')}
                alt={config?.brandName || 'TickyBook'}
                className="h-10 w-auto"
              />
            </span>
            <p className="mt-4 text-sm text-white/50">
              {config?.tagline || 'Your Journey, Our Priority'}
            </p>
            {(config?.socials?.instagram || config?.socials?.facebook) && (
              <div className="mt-5 flex gap-3">
                {config?.socials?.instagram && (
                  <a
                    href={config.socials.instagram}
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/70 transition-colors hover:bg-white/20 hover:text-white"
                  >
                    <InstagramIcon width={16} height={16} />
                  </a>
                )}
                {config?.socials?.facebook && (
                  <a
                    href={config.socials.facebook}
                    target="_blank"
                    rel="noreferrer"
                    className="flex h-9 w-9 items-center justify-center rounded-full bg-white/10 text-white/70 transition-colors hover:bg-white/20 hover:text-white"
                  >
                    <FacebookIcon width={16} height={16} />
                  </a>
                )}
              </div>
            )}
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-white/40">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2.5">
              {LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="text-sm text-white/65 hover:text-white">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-white/40">
              Contact
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-white/65">
              <li className="flex items-center gap-2">
                <Phone size={15} className="text-brand-gold-400" />
                {config?.phoneDisplay}
              </li>
              <li className="flex items-center gap-2">
                <Mail size={15} className="text-brand-gold-400" />
                {config?.email}
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wide text-white/40">
              Locations
            </h4>
            <ul className="mt-4 space-y-3 text-sm text-white/65">
              {config?.locations?.map((loc) => (
                <li key={loc.city} className="flex items-center gap-2">
                  <MapPin size={15} className="text-brand-gold-400" />
                  {loc.city}, {loc.region}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <p className="flex items-center justify-center gap-2 pt-8 text-center text-xs text-white/35">
          &copy; {year} {config?.brandName || 'TickyBook'}. All rights reserved.
          <button
            type="button"
            onClick={onOwnerClick}
            className="text-[10px] tracking-wide text-white/10 transition-colors hover:text-white/40 focus:text-white/40 focus:outline-none"
          >
            Owner
          </button>
        </p>
      </div>
    </footer>
  )
}
