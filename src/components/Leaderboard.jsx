import React, { useMemo } from 'react'
import Avatar from './Avatar.jsx'
import Mascot from './Mascot.jsx'
import { getTier, REWARD_TIERS } from '../utils/points.js'

const MEDAL = ['🥇', '🥈', '🥉']

export default function Leaderboard({ members, contributions }) {
  const rows = useMemo(() => {
    const totals = new Map()
    for (const m of members) totals.set(m.id, { member: m, points: 0, count: 0, minutes: 0 })
    for (const c of contributions) {
      const row = totals.get(c.memberId)
      if (!row) continue
      row.points += c.totalPoints
      row.count += 1
      row.minutes += c.timeSavedMinutes || 0
    }
    return [...totals.values()].sort((a, b) => b.points - a.points || b.count - a.count)
  }, [members, contributions])

  const maxPoints = Math.max(1, ...rows.map(r => r.points))

  if (rows.length === 0) {
    return (
      <div className="card p-8 text-center">
        <Mascot size={100} />
        <p className="mt-3 text-stone-500">아직 멤버가 없어요. 먼저 멤버를 추가해볼까요?</p>
      </div>
    )
  }

  return (
    <div className="space-y-5">
      <section>
        <h2 className="text-sm font-semibold text-stone-500 uppercase tracking-wide mb-2">리더보드</h2>
        <ul className="space-y-2">
          {rows.map((r, i) => {
            const tier = getTier(r.points)
            const pct = (r.points / maxPoints) * 100
            const medal = MEDAL[i]
            return (
              <li key={r.member.id} className="card p-4 sm:p-5">
                <div className="flex items-center gap-3">
                  <div className="w-8 text-center text-lg font-bold text-stone-500">
                    {medal ? <span className="text-2xl">{medal}</span> : i + 1}
                  </div>
                  <Avatar name={r.member.name} size={44} />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2 flex-wrap">
                      <span className="font-semibold text-stone-900">{r.member.name}</span>
                      {r.member.role && <span className="text-xs text-stone-400">· {r.member.role}</span>}
                      {tier && (
                        <span className="chip bg-coral-50 text-coral-700">
                          {tier.emoji} {tier.name}
                        </span>
                      )}
                    </div>
                    <div className="mt-2 h-2.5 bg-stone-100 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-coral-400 to-coral-600 transition-all"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                    <div className="mt-1.5 flex flex-wrap gap-3 text-xs text-stone-500">
                      <span>기여 {r.count}건</span>
                      <span>절감 {(r.minutes / 60).toFixed(1)}시간</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="text-xl sm:text-2xl font-extrabold text-coral-600">{r.points}P</div>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </section>

      <section className="card p-4 sm:p-5">
        <h3 className="text-sm font-semibold text-stone-500 uppercase tracking-wide mb-3">보상 단계</h3>
        <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {REWARD_TIERS.map(t => (
            <li key={t.points} className="rounded-xl border border-stone-100 p-3 bg-stone-50/60">
              <div className="text-2xl">{t.emoji}</div>
              <div className="font-semibold mt-1">{t.points}P · {t.name}</div>
              <div className="text-xs text-stone-500 mt-1">{t.detail}</div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
