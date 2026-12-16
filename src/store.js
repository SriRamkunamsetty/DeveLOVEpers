import { useEffect, useState } from 'react'

// Small choices saved in this browser only. Accounts and progress live in Supabase (src/lib).
export function useSaved(key, initial) {
  const [value, setValue] = useState(() => {
    try { return JSON.parse(localStorage.getItem(key)) ?? initial } catch { return initial }
  })
  useEffect(() => {
    try { localStorage.setItem(key, JSON.stringify(value)) } catch { /* storage blocked */ }
  }, [key, value])
  return [value, setValue]
}

export const calm = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches

// every course climbs from zero to advanced in three stages
export const levelOf = (i, total) => (i < total / 3 ? 'Beginner' : i < (total * 2) / 3 ? 'Intermediate' : 'Advanced')
