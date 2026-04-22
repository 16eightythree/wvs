import React from 'react'

const PALETTE = [
  'bg-coral-200 text-coral-700',
  'bg-amber-200 text-amber-800',
  'bg-emerald-200 text-emerald-800',
  'bg-sky-200 text-sky-800',
  'bg-violet-200 text-violet-800',
  'bg-rose-200 text-rose-800',
  'bg-lime-200 text-lime-800',
]

function hash(s = '') {
  let h = 0
  for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0
  return h
}

export default function Avatar({ name = '', size = 40 }) {
  const initial = (name || '?').trim().charAt(0).toUpperCase()
  const cls = PALETTE[hash(name) % PALETTE.length]
  return (
    <div
      className={`inline-flex items-center justify-center rounded-full font-bold shrink-0 ${cls}`}
      style={{ width: size, height: size, fontSize: size * 0.42 }}
      aria-hidden
    >
      {initial}
    </div>
  )
}
