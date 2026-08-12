import { useRef, useState } from 'react'
import { Check, ImagePlus, Loader2 } from 'lucide-react'
import { apiUploadImage } from '../../lib/api'
import { withBase } from '../../lib/paths'

function extensionFor(file) {
  const fromName = file.name.split('.').pop()
  if (fromName && fromName.length <= 5) return fromName.toLowerCase()
  if (file.type === 'image/png') return 'png'
  if (file.type === 'image/webp') return 'webp'
  return 'jpg'
}

/**
 * Lets the owner pick a local image, previews it immediately, and uploads
 * it straight to the live server under the filename the JSON expects.
 */
export default function ImagePicker({
  label,
  folder,
  fileBaseName,
  currentImage,
  onChange,
  token,
  onAuthExpired,
}) {
  const inputRef = useRef(null)
  const [preview, setPreview] = useState(null)
  const [status, setStatus] = useState('idle') // idle | uploading | uploaded | error
  const [error, setError] = useState('')

  const handleFile = async (e) => {
    const file = e.target.files?.[0]
    if (!file) return

    const previewUrl = URL.createObjectURL(file)
    setPreview(previewUrl)

    const ext = extensionFor(file)
    const filename = `${fileBaseName}.${ext}`

    setStatus('uploading')
    setError('')
    try {
      const result = await apiUploadImage(folder, filename, file, token)
      onChange(result.path)
      setStatus('uploaded')
      setTimeout(() => setStatus((s) => (s === 'uploaded' ? 'idle' : s)), 2500)
    } catch (err) {
      if (err.message?.toLowerCase().includes('expired') || err.message?.includes('401')) {
        onAuthExpired?.()
      }
      setStatus('error')
      setError(err.message || 'Upload failed.')
    }
  }

  const displayImage = preview || withBase(currentImage)

  return (
    <div>
      <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-brand-purple-900/50">
        {label}
      </label>
      <div className="flex items-center gap-3">
        <div className="flex h-16 w-16 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-brand-purple-50">
          {displayImage ? (
            <img src={displayImage} alt="" className="h-full w-full object-cover" />
          ) : (
            <ImagePlus size={20} className="text-brand-purple-900/30" />
          )}
        </div>
        <div className="flex flex-1 flex-col gap-1.5">
          <button
            type="button"
            onClick={() => inputRef.current?.click()}
            disabled={status === 'uploading'}
            className="inline-flex w-fit items-center gap-1.5 rounded-full bg-brand-purple-900 px-3.5 py-1.5 text-xs font-semibold text-white disabled:opacity-70"
          >
            {status === 'uploading' && <Loader2 size={13} className="animate-spin" />}
            {status === 'uploaded' && <Check size={13} />}
            {status === 'uploading'
              ? 'Uploading…'
              : status === 'uploaded'
                ? 'Uploaded!'
                : 'Choose & Upload Image'}
          </button>
          {status === 'error' && <p className="text-xs text-red-600">{error}</p>}
          {status !== 'error' && (
            <p className="break-all text-xs text-brand-purple-900/45">
              Uploads live to <code>assets/img/{folder}/</code>
            </p>
          )}
        </div>
        <input
          ref={inputRef}
          type="file"
          accept="image/*"
          onChange={handleFile}
          className="hidden"
        />
      </div>
    </div>
  )
}
