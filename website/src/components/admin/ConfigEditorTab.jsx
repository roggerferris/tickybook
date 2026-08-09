import { Plus, Trash2 } from 'lucide-react'
import PublishButton from './PublishButton'
import { usePublishJson } from '../../hooks/usePublishJson'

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

export default function ConfigEditorTab({ config, setConfig, token, onAuthExpired }) {
  const { status, error, publish } = usePublishJson('config', token, onAuthExpired)
  const set = (field, value) => setConfig((prev) => ({ ...prev, [field]: value }))

  const setLocation = (i, field, value) => {
    const next = [...(config.locations || [])]
    next[i] = { ...next[i], [field]: value }
    set('locations', next)
  }
  const addLocation = () =>
    set('locations', [...(config.locations || []), { city: 'City', region: 'Region' }])
  const removeLocation = (i) =>
    set('locations', (config.locations || []).filter((_, idx) => idx !== i))

  const setStat = (i, field, value) => {
    const next = [...(config.stats || [])]
    next[i] = { ...next[i], [field]: field === 'value' ? Number(value) || 0 : value }
    set('stats', next)
  }
  const addStat = () =>
    set('stats', [...(config.stats || []), { label: 'New Stat', value: 0, suffix: '' }])
  const removeStat = (i) => set('stats', (config.stats || []).filter((_, idx) => idx !== i))

  return (
    <div className="space-y-6">
      <div className="grid gap-3 sm:grid-cols-2">
        <Field label="Brand name">
          <input value={config.brandName || ''} onChange={(e) => set('brandName', e.target.value)} className="input" />
        </Field>
        <Field label="Tagline">
          <input value={config.tagline || ''} onChange={(e) => set('tagline', e.target.value)} className="input" />
        </Field>
        <Field label="Phone (display)">
          <input value={config.phoneDisplay || ''} onChange={(e) => set('phoneDisplay', e.target.value)} className="input" />
        </Field>
        <Field label="Phone (dial, e.g. +919539601316)">
          <input value={config.phoneDial || ''} onChange={(e) => set('phoneDial', e.target.value)} className="input" />
        </Field>
        <Field label="WhatsApp number (digits only, with country code)">
          <input value={config.whatsappNumber || ''} onChange={(e) => set('whatsappNumber', e.target.value)} className="input" />
        </Field>
        <Field label="Email">
          <input value={config.email || ''} onChange={(e) => set('email', e.target.value)} className="input" />
        </Field>
        <Field label="Instagram URL (optional)">
          <input
            value={config.socials?.instagram || ''}
            onChange={(e) => set('socials', { ...config.socials, instagram: e.target.value })}
            className="input"
          />
        </Field>
        <Field label="Facebook URL (optional)">
          <input
            value={config.socials?.facebook || ''}
            onChange={(e) => set('socials', { ...config.socials, facebook: e.target.value })}
            className="input"
          />
        </Field>
      </div>

      <div>
        <p className="mb-2 text-sm font-bold text-brand-purple-950">Locations</p>
        <div className="space-y-2">
          {(config.locations || []).map((loc, i) => (
            <div key={i} className="flex gap-2">
              <input
                value={loc.city}
                onChange={(e) => setLocation(i, 'city', e.target.value)}
                placeholder="City"
                className="input"
              />
              <input
                value={loc.region}
                onChange={(e) => setLocation(i, 'region', e.target.value)}
                placeholder="Region"
                className="input"
              />
              <button type="button" onClick={() => removeLocation(i)} className="shrink-0 text-red-600">
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={addLocation}
          className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-purple-700"
        >
          <Plus size={14} /> Add location
        </button>
      </div>

      <div>
        <p className="mb-2 text-sm font-bold text-brand-purple-950">Homepage stats</p>
        <div className="space-y-2">
          {(config.stats || []).map((stat, i) => (
            <div key={i} className="flex gap-2">
              <input
                value={stat.label}
                onChange={(e) => setStat(i, 'label', e.target.value)}
                placeholder="Label"
                className="input"
              />
              <input
                type="number"
                value={stat.value}
                onChange={(e) => setStat(i, 'value', e.target.value)}
                placeholder="Value"
                className="input w-24"
              />
              <input
                value={stat.suffix}
                onChange={(e) => setStat(i, 'suffix', e.target.value)}
                placeholder="Suffix"
                className="input w-20"
              />
              <button type="button" onClick={() => removeStat(i)} className="shrink-0 text-red-600">
                <Trash2 size={16} />
              </button>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={addStat}
          className="mt-2 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-purple-700"
        >
          <Plus size={14} /> Add stat
        </button>
      </div>

      <PublishButton status={status} error={error} onClick={() => publish(config)} />
    </div>
  )
}
