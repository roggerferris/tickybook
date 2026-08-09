import { useState } from 'react'
import { ChevronDown, Copy, Plus, Trash2 } from 'lucide-react'
import PublishButton from './PublishButton'
import { usePublishJson } from '../../hooks/usePublishJson'

const TRIP_TYPES = ['One-way', 'Round-trip']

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

function FareRow({ fare, onUpdate, onDelete }) {
  const [open, setOpen] = useState(false)
  const set = (field, value) => onUpdate({ ...fare, [field]: value })

  return (
    <div className="rounded-2xl border border-brand-purple-900/10">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between px-4 py-3 text-left"
      >
        <div>
          <p className="text-sm font-semibold text-brand-purple-950">
            {fare.origin} &rarr; {fare.destination}
          </p>
          <p className="text-xs text-brand-purple-900/45">
            {fare.currency}
            {fare.price?.toLocaleString('en-IN')} &middot; {fare.tripType}
            {fare.active === false ? ' · Hidden' : ''}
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
            <Field label="Origin city">
              <input value={fare.origin} onChange={(e) => set('origin', e.target.value)} className="input" />
            </Field>
            <Field label="Origin code (optional)">
              <input value={fare.originCode || ''} onChange={(e) => set('originCode', e.target.value)} className="input" />
            </Field>
            <Field label="Destination city">
              <input value={fare.destination} onChange={(e) => set('destination', e.target.value)} className="input" />
            </Field>
            <Field label="Destination code (optional)">
              <input value={fare.destinationCode || ''} onChange={(e) => set('destinationCode', e.target.value)} className="input" />
            </Field>
          </div>

          <div className="grid gap-3 sm:grid-cols-3">
            <Field label="Trip type">
              <select value={fare.tripType} onChange={(e) => set('tripType', e.target.value)} className="input">
                {TRIP_TYPES.map((t) => (
                  <option key={t} value={t}>{t}</option>
                ))}
              </select>
            </Field>
            <Field label="Currency symbol">
              <input value={fare.currency || '₹'} onChange={(e) => set('currency', e.target.value)} className="input" />
            </Field>
            <Field label="Price">
              <input
                type="number"
                value={fare.price ?? 0}
                onChange={(e) => set('price', Number(e.target.value) || 0)}
                className="input"
              />
            </Field>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            <Field label="Valid till">
              <input
                type="date"
                value={fare.validTill || ''}
                onChange={(e) => set('validTill', e.target.value)}
                className="input"
              />
            </Field>
            <Field label="Note (shown under the price)">
              <input value={fare.note || ''} onChange={(e) => set('note', e.target.value)} className="input" />
            </Field>
          </div>

          <div className="flex flex-wrap gap-5">
            <label className="flex items-center gap-2 text-sm text-brand-purple-900/70">
              <input
                type="checkbox"
                checked={fare.active !== false}
                onChange={(e) => set('active', e.target.checked)}
              />
              Show on site
            </label>
            <label className="flex items-center gap-2 text-sm text-brand-purple-900/70">
              <input
                type="checkbox"
                checked={!!fare.featured}
                onChange={(e) => set('featured', e.target.checked)}
              />
              Mark as &quot;Hot Deal&quot;
            </label>
          </div>

          <div className="flex justify-between pt-2">
            <button
              type="button"
              onClick={() => navigator.clipboard?.writeText(fare.id)}
              className="inline-flex items-center gap-1.5 text-xs text-brand-purple-900/40"
              title="Copy id"
            >
              <Copy size={12} />
              id: {fare.id}
            </button>
            <button
              type="button"
              onClick={onDelete}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-red-600"
            >
              <Trash2 size={13} />
              Delete fare
            </button>
          </div>
        </div>
      )}
    </div>
  )
}

export default function FareEditorTab({ fares, setFares, token, onAuthExpired }) {
  const { status, error, publish } = usePublishJson('fares', token, onAuthExpired)
  const updateAt = (index, next) =>
    setFares((prev) => prev.map((f, i) => (i === index ? next : f)))
  const deleteAt = (index) => setFares((prev) => prev.filter((_, i) => i !== index))
  const addFare = () => {
    const id = `fare-${Date.now().toString(36)}`
    setFares((prev) => [
      ...prev,
      {
        id,
        active: true,
        featured: false,
        origin: 'Kochi',
        originCode: 'COK',
        destination: 'Destination',
        destinationCode: '',
        tripType: 'One-way',
        currency: '₹',
        price: 0,
        validTill: '',
        note: 'Taxes included, limited seats',
      },
    ])
  }

  return (
    <div>
      <div className="space-y-3">
        {fares.map((fare, i) => (
          <FareRow
            key={fare.id}
            fare={fare}
            onUpdate={(next) => updateAt(i, next)}
            onDelete={() => deleteAt(i)}
          />
        ))}
      </div>

      <div className="mt-4 flex flex-wrap gap-3">
        <button
          type="button"
          onClick={addFare}
          className="inline-flex items-center gap-1.5 rounded-full bg-brand-purple-50 px-4 py-2 text-sm font-semibold text-brand-purple-800"
        >
          <Plus size={15} />
          Add fare
        </button>
        <PublishButton status={status} error={error} onClick={() => publish(fares)} />
      </div>
    </div>
  )
}
