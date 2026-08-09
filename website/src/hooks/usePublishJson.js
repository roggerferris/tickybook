import { useState } from 'react'
import { apiSaveJson } from '../lib/api'

export function usePublishJson(target, token, onAuthExpired) {
  const [status, setStatus] = useState('idle') // idle | saving | saved | error
  const [error, setError] = useState('')

  const publish = async (data) => {
    setStatus('saving')
    setError('')
    try {
      await apiSaveJson(target, data, token)
      setStatus('saved')
      setTimeout(() => setStatus((s) => (s === 'saved' ? 'idle' : s)), 2500)
    } catch (err) {
      if (err.message?.toLowerCase().includes('expired') || err.message?.includes('401')) {
        onAuthExpired?.()
      }
      setStatus('error')
      setError(err.message || 'Failed to publish.')
    }
  }

  return { status, error, publish }
}
