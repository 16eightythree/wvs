import React, { useMemo } from 'react'
import Avatar from './Avatar.jsx'
import Mascot from './Mascot.jsx'
import { CONTRIBUTION_TYPES } from '../utils/points.js'

function timeAgo(iso) {
  const diff = Math.max(0, (Date.now() - new Date(iso).getTime()) / 1000)
  if (diff < 60) return '방금 전'
  if (diff < 3600) return `${Math.floor(diff / 60)}분 전`
  if (diff < 86400) return `${Math.floor(diff / 3600)}시간 전`
  if (diff < 86400 * 7) return `${Math.floor(diff / 86400)}일 전`
  const d = new Date(iso)
  return `${d.getMonth() + 1}월 ${d.getDate()}일`
}

export default function Feed({ members, contributions, onAddClick }) {
  const byMember = useMemo(() => Object.fromEntries(members.map(m => [m.id, m])), [members])
  const sorted = useMemo(
    () => [...contributions].sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt)),
    [contributions],
  )

  const totalPoints = contributions.reduce((s, c) => s + c.totalPoints, 0)
  const totalMinutes = contributions.reduce((s, c) => s + (c.timeSavedMinutes || 0), 0)

  return (
    <div className="space-y-5">
      <section className="grid grid-cols-1 sm:grid-cols-3 gap-3">
        <StatCard label="누적 기여" value={contributions.length} suffix="건" />
        <StatCard label="누적 포인트" value={totalPoints} suffix="P" accent />
        <StatCard label="절감 시간" value={(totalMinutes / 60).toFixed(1)} suffix="시간" />
      </section>

      {sorted.length === 0 ? (
        <section className="card p-8 text-center">
          <div className="flex flex-col items-center gap-3">
            <Mascot size={120} mood="excited" />
            <h3 className="text-lg font-bold">첫 번째 기여를 기다리고 있어요!</h3>
            <p className="text-stone-500 text-sm max-w-sm">
              작은 자동화, 프롬프트, 프로세스 개선 아이디어 — 무엇이든 좋아요.
              첫 기여를 등록하고 팀의 AI 여정을 시작해볼까요?
            </p>
            <button className="btn-primary mt-2" onClick={onAddClick}>
              ➕ 기여 등록하기
            </button>
          </div>
        </section>
      ) : (
        <section>
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-sm font-semibold text-stone-500 uppercase tracking-wide">최근 기여</h2>
            <span className="text-xs text-stone-400">전체 {contributions.length}건 · 모두에게 공개</span>
          </div>
          <ul className="space-y-3">
            {sorted.map(c => {
              const member = byMember[c.memberId]
              const type = CONTRIBUTION_TYPES[c.type] || CONTRIBUTION_TYPES.knowledge
              return (
                <li key={c.id} className="card p-4 sm:p-5 animate-pop">
                  <div className="flex items-start gap-3">
                    <Avatar name={member?.name} size={44} />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-semibold text-stone-900">{member?.name || '(삭제된 멤버)'}</span>
                        {member?.role && (
                          <span className="text-xs text-stone-400">· {member.role}</span>
                        )}
                        <span className={`chip ${type.color}`}>
                          <span>{type.emoji}</span>{type.label}
                        </span>
                        <span className="ml-auto text-xs text-stone-400">{timeAgo(c.createdAt)}</span>
                      </div>
                      <p className="mt-2 text-stone-800 leading-relaxed">{c.description}</p>
                      <div className="mt-3 flex flex-wrap items-center gap-2 text-xs">
                        {c.timeSavedMinutes > 0 && (
                          <span className="chip bg-stone-100 text-stone-600">
                            ⏱️ {c.timeSavedMinutes}분 절감
                          </span>
                        )}
                        <span className="chip bg-coral-50 text-coral-700">
                          기본 {c.basePoints}P
                        </span>
                        {c.bonusPoints > 0 && (
                          <span className="chip bg-emerald-50 text-emerald-700">
                            +{c.bonusPoints}P 보너스
                          </span>
                        )}
                        <span className="ml-auto font-bold text-coral-600 text-sm">
                          +{c.totalPoints}P
                        </span>
                      </div>
                    </div>
                  </div>
                </li>
              )
            })}
          </ul>
        </section>
      )}
    </div>
  )
}

function StatCard({ label, value, suffix, accent }) {
  return (
    <div className={`card p-4 ${accent ? 'bg-gradient-to-br from-coral-50 to-white' : ''}`}>
      <div className="text-xs text-stone-500 uppercase tracking-wide">{label}</div>
      <div className="mt-1 flex items-baseline gap-1">
        <span className={`text-2xl font-extrabold ${accent ? 'text-coral-600' : 'text-stone-900'}`}>
          {value}
        </span>
        <span className="text-stone-500 text-sm">{suffix}</span>
      </div>
    </div>
  )
}
