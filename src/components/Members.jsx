import React, { useMemo, useState } from 'react'
import Avatar from './Avatar.jsx'
import { uid } from '../utils/seed.js'

export default function Members({ members, contributions, onAdd, onRemove }) {
  const [name, setName] = useState('')
  const [role, setRole] = useState('')

  const counts = useMemo(() => {
    const map = new Map()
    for (const c of contributions) map.set(c.memberId, (map.get(c.memberId) || 0) + 1)
    return map
  }, [contributions])

  function handleAdd(e) {
    e.preventDefault()
    const trimmed = name.trim()
    if (!trimmed) return
    onAdd({
      id: uid(),
      name: trimmed,
      role: role.trim(),
      createdAt: new Date().toISOString(),
    })
    setName('')
    setRole('')
  }

  function handleRemove(m) {
    const count = counts.get(m.id) || 0
    const msg = count > 0
      ? `${m.name} 님에게 ${count}건의 기여 기록이 있습니다. 멤버는 삭제되지만 기여 내역은 그대로 유지됩니다. 계속할까요?`
      : `${m.name} 님을 삭제할까요?`
    if (window.confirm(msg)) onRemove(m.id)
  }

  return (
    <div className="space-y-5">
      <form onSubmit={handleAdd} className="card p-4 sm:p-5">
        <h2 className="font-bold mb-3">멤버 추가</h2>
        <div className="grid grid-cols-1 sm:grid-cols-[1fr_1fr_auto] gap-2">
          <div>
            <label className="label">이름</label>
            <input
              className="input"
              value={name}
              onChange={e => setName(e.target.value)}
              placeholder="홍길동"
              maxLength={24}
            />
          </div>
          <div>
            <label className="label">역할 / 직책</label>
            <input
              className="input"
              value={role}
              onChange={e => setRole(e.target.value)}
              placeholder="디자이너"
              maxLength={24}
            />
          </div>
          <div className="flex items-end">
            <button className="btn-primary w-full sm:w-auto" type="submit" disabled={!name.trim()}>
              추가
            </button>
          </div>
        </div>
      </form>

      <section>
        <h2 className="text-sm font-semibold text-stone-500 uppercase tracking-wide mb-2">
          멤버 ({members.length})
        </h2>
        {members.length === 0 ? (
          <div className="card p-6 text-center text-stone-500 text-sm">
            아직 등록된 멤버가 없어요.
          </div>
        ) : (
          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {members.map(m => (
              <li key={m.id} className="card p-4 flex items-center gap-3">
                <Avatar name={m.name} size={44} />
                <div className="min-w-0 flex-1">
                  <div className="font-semibold">{m.name}</div>
                  <div className="text-xs text-stone-500">
                    {m.role || '—'} · 기여 {counts.get(m.id) || 0}건
                  </div>
                </div>
                <button
                  className="text-xs text-stone-400 hover:text-red-500 px-2 py-1 rounded-md transition"
                  onClick={() => handleRemove(m)}
                  aria-label="삭제"
                >
                  삭제
                </button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  )
}
