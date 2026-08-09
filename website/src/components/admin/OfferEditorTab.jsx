import { useState } from 'react'
import { ChevronDown, Copy, Plus, Trash2 } from 'lucide-react'
import ImagePicker from './ImagePicker'
import PublishButton from './PublishButton'
import { slugify } from '../../lib/download'
import { usePublishJson } from '../../hooks/usePublishJson'

function OfferRow({ offer, onUpdate, onDelete, token, onAuthExpired }) {
  const [open, setOpen] = useState(false)
  const set = (field, value) => onUpdate({ ...offer, [field]: value })

  return (
    <div className="rounded-2xl border border-brand-purple-900/10">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between px-4 py-3 text-left"
      >
        <div>
          <p className="text-sm font-semibold text-brand-purple-950">
            {offer.title || 'Untitled offer'}
          </p>
          <p className="text-xs text-brand-purple-900/45">
            {offer.active === false ? 'Hidden' : 'Active'}
          </p>
        </div>
        <ChevronDown
          size={18}
          className={`text-brand-purple-900/50 transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div className="space-y-3 border-t border-brand-purple-900/10 p-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Title">
              <input
                value={offer.title}
                onChange={(e) => set('title', e.target.value)}
                className="input"
              />
            </Field>
            <Field label="CTA button text">
              <input
                value={offer.cta}
                onChange={(e) => set('cta', e.target.value)}
                className="input"
              />
            </Field>
          </div>

          <Field label="Subtitle">
            <input
              value={offer.subtitle}
              onChange={(e) => set('subtitle', e.target.value)}
              className="input"
            />
          </Field>

          <Field label="WhatsApp pre-filled message">
            <textarea
              rows={2}
              value={offer.whatsappMessage}
              onChange={(e) => set('whatsappMessage', e.target.value)}
              className="input resize-none"
            />
          </Field>

          <Field label="Active">
            <label className="flex items-center gap-2 text-sm text-brand-purple-900/70">
              <input
                type="checkbox"
                checked={offer.active !== false}
                onChange={(e) => set('active', e.target.checked)}
              />
              Show in the carousel
            </label>
          </Field>

          <ImagePicker
            label="Poster image"
            folder="offers"
            fileBaseName={offer.id}
            currentImage={offer.image}
            onChange={(path) => set('image', path)}
            token={token}
            onAuthExpired={onAuthExpired}
          />

          <div className="flex justify-between pt-2">
            <button
              type="button"
              onClick={() => navigator.clipboard?.writeText(offer.id)}
              className="inline-flex items-center gap-1.5 text-xs text-brand-purple-900/40"
              title="Copy id"
            >
              <Copy size={12} />
              id: {offer.id}
            </button>
            <button
              type="button"
              onClick={onDelete}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-600"
            >
              <Trash2 size={13} />
              Delete offer
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

function Field({ label, children }) {
  return (
    <div>
      <label className="mb-1 block text-xs font-semibold uppercase tracking-wide text-brand-purple-900/50">
        {label}
      </label>
      {children}
    </div>
  )
}

export default function OfferEditorTab({ offers, setOffers, token, onAuthExpired }) {
  const { status, error, publish } = usePublishJson('offers', token, onAuthExpired)
  const updateAt = (index, next) =>
    setOffers((prev) => prev.map((o, i) => (i === index ? next : o)))
  const deleteAt = (index) => setOffers((prev) => prev.filter((_, i) => i !== index))
  const addOffer = () => {
    const title = 'New Offer'
    const id = `${slugify(title)}-${Date.now().toString(36)}`
    setOffers((prev) => [
      ...prev,
      {
        id,
        active: true,
        title,
        subtitle: 'Short description of the offer',
        image: '',
        cta: 'Enquire Now',
        whatsappMessage: `Hi TickyBook, I'm interested in "${title}".`,
      },
    ])
  }

  return (
    <div>
      <div className="space-y-3">
        {offers.map((offer, i) => (
          <OfferRow
            key={offer.id}
            offer={offer}
            onUpdate={(next) => updateAt(i, next)}
            onDelete={() => deleteAt(i)}
            token={token}
            onAuthExpired={onAuthExpired}
          />
        ))}
      </div>

      <div className="mt-4 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={addOffer}
          className="inline-flex items-center gap-1.5 rounded-full bg-brand-purple-50 px-4 py-2 text-sm font-semibold text-brand-purple-800"
        >
          <Plus size={15} />
          Add offer
        </button>
        <PublishButton status={status} error={error} onClick={() => publish(offers)} />
      </div>
    </div>
  )
}
