import { Check, Loader2, UploadCloud } from 'lucide-react'

export default function PublishButton({ status, error, onClick, label = 'Save & Publish' }) {
  return (
    <div className="flex flex-col items-start gap-1.5">
      <button
        type="button"
        onClick={onClick}
        disabled={status === 'saving'}
        className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-sm font-semibold text-white transition-colors disabled:opacity-70 ${
          status === 'saved' ? 'bg-emerald-600' : 'bg-brand-purple-900'
        }`}
      >
        {status === 'saving' && <Loader2 size={15} className="animate-spin" />}
        {status === 'saved' && <Check size={15} />}
        {status !== 'saving' && status !== 'saved' && <UploadCloud size={15} />}
        {status === 'saving' ? 'Publishing…' : status === 'saved' ? 'Published!' : label}
      </button>
      {status === 'error' && <p className="text-xs text-red-600">{error}</p>}
    </div>
  )
}
