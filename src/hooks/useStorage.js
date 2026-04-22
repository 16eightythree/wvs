import { useCallback, useEffect, useState } from 'react'

export function useLocalStorage(key, initialValue) {
  const [value, setValue] = useState(() => {
    try {
      const raw = window.localStorage.getItem(key)
      if (raw === null) return typeof initialValue === 'function' ? initialValue() : initialValue
      return JSON.parse(raw)
    } catch {
      return typeof initialValue === 'function' ? initialValue() : initialValue
    }
  })

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value))
    } catch {
      /* quota / disabled storage — ignore */
    }
  }, [key, value])

  const reset = useCallback((next) => {
    const resolved = typeof next === 'function' ? next() : next
    setValue(resolved)
  }, [])

  return [value, setValue, reset]
}
