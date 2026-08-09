import { useState } from 'react'
import { ChevronDown, Copy, Plus, Trash2 } from 'lucide-react'
import ImagePicker from './ImagePicker'
import PublishButton from './PublishButton'
import { slugify } from '../../lib/download'
import { usePublishJson } from '../../hooks/usePublishJson'

const ICONS = ['waves', 'mountain', 'building-2', 'plane']

function TourRow({ tour, onUpdate, onDelete, token, onAuthExpired }) {
  const [open, setOpen] = useState(false)

  const set = (field, value) => onUpdate({ ...tour, [field]: value })

  return (
    <div className="rounded-2xl border border-brand-purple-900/10">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between px-4 py-3 text-left"
      >
        <div>
          <p className="text-sm font-semibold text-brand-purple-950">
            {tour.title || 'Untitled package'}
          </p>
          <p className="text-xs text-brand-purple-900/45">{tour.country}</p>
        </div>
        <ChevronDown
          size={18}
          className={`text-brand-purple-900/50 transition-transform ${open ? 'rotate-180' : ''}`}
        />
      </button>

      {open && (
        <div className="space-y-3 border-t border-brand-purple-900/10 p-4">
          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Country">
              <input
                value={tour.country}
                onChange={(e) => set('country', e.target.value)}
                className="input"
              />
            </Field>
            <Field label="Title">
              <input
                value={tour.title}
                onChange={(e) => set('title', e.target.value)}
                className="input"
              />
            </Field>
            <Field label="Duration">
              <input
                value={tour.duration}
                onChange={(e) => set('duration', e.target.value)}
                className="input"
              />
            </Field>
            <Field label="Price note">
              <input
                value={tour.priceNote}
                onChange={(e) => set('priceNote', e.target.value)}
                className="input"
              />
            </Field>
          </div>

          <Field label="Tagline">
            <input
              value={tour.tagline}
              onChange={(e) => set('tagline', e.target.value)}
              className="input"
            />
          </Field>

          <Field label="Highlights (one per line)">
            <textarea
              rows={4}
              value={(tour.highlights || []).join('\n')}
              onChange={(e) => set('highlights', e.target.value.split('\n').filter(Boolean))}
              className="input resize-none"
            />
          </Field>

          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Icon (used when no photo)">
              <select
                value={tour.icon}
                onChange={(e) => set('icon', e.target.value)}
                className="input"
              >
                {ICONS.map((i) => (
                  <option key={i} value={i}>
                    {i}
                  </option>
                ))}
              </select>
            </Field>
            <Field label="Featured badge">
              <label className="flex h-[42px] items-center gap-2 text-sm text-brand-purple-900/70">
                <input
                  type="checkbox"
                  checked={!!tour.featured}
                  onChange={(e) => set('featured', e.target.checked)}
                />
                Show &quot;Popular&quot; badge
              </label>
            </Field>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Gradient color 1">
              <input
                type="color"
                value={tour.gradient?.[0] || '#47228c'}
                onChange={(e) => set('gradient', [e.target.value, tour.gradient?.[1] || '#f5a623'])}
                className="h-10 w-full rounded-lg"
              />
            </Field>
            <Field label="Gradient color 2">
              <input
                type="color"
                value={tour.gradient?.[1] || '#f5a623'}
                onChange={(e) => set('gradient', [tour.gradient?.[0] || '#47228c', e.target.value])}
                className="h-10 w-full rounded-lg"
              />
            </Field>
          </div>

          <ImagePicker
            label="Photo"
            folder="tours"
            fileBaseName={tour.id}
            currentImage={tour.image}
            onChange={(path) => set('image', path)}
            token={token}
            onAuthExpired={onAuthExpired}
          />

          <div className="flex justify-between pt-2">
            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText(tour.id)
              }}
              className="inline-flex items-center gap-1.5 text-xs text-brand-purple-900/40"
              title="Copy id"
            >
              <Copy size={12} />
              id: {tour.id}
            </button>
            <button
              type="button"
              onClick={onDelete}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-600"
            >
              <Trash2 size={13} />
              Delete package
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

export default function TourEditorTab({ tours, setTours, token, onAuthExpired }) {
  const { status, error, publish } = usePublishJson('tours', token, onAuthExpired)
  const updateAt = (index, next) => {
    setTours((prev) => prev.map((t, i) => (i === index ? next : t)))
  }
  const deleteAt = (index) => {
    setTours((prev) => prev.filter((_, i) => i !== index))
  }
  const addTour = () => {
    const title = 'New Destination'
    const id = `${slugify(title)}-${Date.now().toString(36)}`
    setTours((prev) => [
      ...prev,
      {
        id,
        featured: false,
        country: 'Country',
        title,
        duration: '3 Nights / 4 Days',
        tagline: 'Short description of the trip',
        image: '',
        gradient: ['#47228c', '#f5a623'],
        icon: 'plane',
        highlights: ['Highlight one', 'Highlight two'],
        priceNote: 'Enquire for best price',
      },
    ])
  }

  return (
    <div>
      <div className="space-y-3">
        {tours.map((tour, i) => (
          <TourRow
            key={tour.id}
            tour={tour}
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
          onClick={addTour}
          className="inline-flex items-center gap-1.5 rounded-full bg-brand-purple-50 px-4 py-2 text-sm font-semibold text-brand-purple-800"
        >
          <Plus size={15} />
          Add package
        </button>
        <PublishButton status={status} error={error} onClick={() => publish(tours)} />
      </div>
    </div>
  )
}
