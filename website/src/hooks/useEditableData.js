import { useEffect, useRef, useState } from 'react'

/**
 * Like useJsonData, but also exposes a setter so the admin panel can edit
 * the data in-memory for a live preview. The fetch only ever seeds the
 * initial value once — after that, state is owned by the app.
 */
export function useEditableData(path, fallback) {
  const [value, setValue] = useState(fallback)
  const seeded = useRef(false)

  useEffect(() => {
    fetch(path, { cache: 'no-store' })
      .then((res) => res.json())
      .then((json) => {
        if (!seeded.current) {
          seeded.current = true
          setValue(json)
        }
      })
      .catch(() => {})
  }, [path])

  return [value, setValue]
}
