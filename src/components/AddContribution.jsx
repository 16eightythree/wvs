import React, { useMemo, useState } from 'react'
import Mascot from './Mascot.jsx'
import { CONTRIBUTION_TYPES, calcPoints } from '../utils/points.js'
import { uid } from '../utils/seed.js'

export default function AddContribution({ members, onCreate, onCancel }) {
  const [step, setStep] = useState(1)
  const [memberId, setMemberId] = useState('')
  const [type, setType] = useState('')
  const [description, setDescription] = useState('')
  const [timeSavedMinutes, setTimeSavedMinutes] = useState('')
  const [celebrating, setCelebrating] = useState(false)

  const preview = useMemo(() => {
    if (!type) return { basePoints: 0, bonusPoints: 0, totalPoints: 0 }
    return calcPoints(type, Number(timeSavedMinutes) || 0)
  }, [type, timeSavedMinutes])

  if (members.length === 0) {
    return (
      <div className="card p-8 text-center">
        <Mascot size={100} />
        <h3 className="mt-3 font-bold">멤버가 없어요</h3>
        <p className="text-sm text-stone-500 mt-1">먼저 [멤버] 탭에서 팀원을 추가해주세요.</p>
      </div>
    )
  }

  function submit() {
    if (!memberId || !type || !description.trim()) return
    const minutes = Math.max(0, Number(timeSavedMinutes) || 0)
    const p = calcPoints(type, minutes)
    const newItem = {
      id: uid(),
      memberId,
      type,
      description: description.trim(),
      timeSavedMinutes: minutes,
      basePoints: p.basePoints,
      bonusPoints: p.bonusPoints,
      totalPoints: p.totalPoints,
      createdAt: new Date().toISOString(),
    }
    setCelebrating(true)
    setTimeout(() => {
      onCreate(newItem)
      setCelebrating(false)
    }, 1100)
  }

  const canNext1 = !!memberId
  const canNext2 = !!type
  const canSubmit = canNext1 && canNext2 && description.trim().length > 0

  return (
    <div className="card p-5 sm:p-7 relative overflow-hidden">
      {celebrating && <Confetti />}

      <div className="flex items-center justify-between mb-4">
        <h2 className="font-bold text-lg">기여 등록</h2>
        <Stepper step={step} />
      </div>

      {step === 1 && (
        <div className="space-y-3 animate-pop">
          <div>
            <label className="label">기여자 선택</label>
            <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
              {members.map(m => (
                <button
                  key={m.id}
                  onClick={() => setMemberId(m.id)}
                  className={
                    'text-left rounded-xl border px-3 py-2.5 transition ' +
                    (memberId === m.id
                      ? 'border-coral-400 bg-coral-50 text-coral-700'
                      : 'border-stone-200 hover:border-coral-300')
                  }
                >
                  <div className="font-semibold text-sm">{m.name}</div>
                  {m.role && <div className="text-xs text-stone-500">{m.role}</div>}
                </button>
              ))}
            </div>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <button className="btn-ghost" onClick={onCancel}>취소</button>
            <button className="btn-primary" disabled={!canNext1} onClick={() => setStep(2)}>다음</button>
          </div>
        </div>
      )}

      {step === 2 && (
        <div className="space-y-3 animate-pop">
          <div>
            <label className="label">기여 유형</label>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {Object.values(CONTRIBUTION_TYPES).map(t => (
                <button
                  key={t.id}
                  onClick={() => setType(t.id)}
                  className={
                    'text-left rounded-xl border px-3.5 py-3 transition ' +
                    (type === t.id
                      ? 'border-coral-400 bg-coral-50'
                      : 'border-stone-200 hover:border-coral-300')
                  }
                >
                  <div className="flex items-center gap-2">
                    <span className="text-xl">{t.emoji}</span>
                    <span className="font-semibold">{t.label}</span>
                    <span className="ml-auto text-sm font-bold text-coral-600">{t.basePoints}P</span>
                  </div>
                  <div className="text-xs text-stone-500 mt-1">{t.description}</div>
                </button>
              ))}
            </div>
          </div>
          <div className="flex justify-between gap-2 pt-2">
            <button className="btn-ghost" onClick={() => setStep(1)}>이전</button>
            <div className="flex gap-2">
              <button className="btn-ghost" onClick={onCancel}>취소</button>
              <button className="btn-primary" disabled={!canNext2} onClick={() => setStep(3)}>다음</button>
            </div>
          </div>
        </div>
      )}

      {step === 3 && (
        <div className="space-y-4 animate-pop">
          <div>
            <label className="label">설명 (1-2줄)</label>
            <textarea
              className="input min-h-[84px]"
              placeholder="예: 일러스트레이터 패키지 자동화 스크립트 개발 — 시즌 컬렉션 패키지 파일 일괄 생성"
              value={description}
              onChange={e => setDescription(e.target.value)}
              maxLength={240}
            />
            <div className="text-right text-xs text-stone-400 mt-1">{description.length}/240</div>
          </div>

          <div>
            <label className="label">예상 시간 절감 (분)</label>
            <div className="flex items-center gap-2">
              <input
                type="number"
                min="0"
                className="input"
                placeholder="예: 100"
                value={timeSavedMinutes}
                onChange={e => setTimeSavedMinutes(e.target.value)}
              />
              <span className="text-sm text-stone-500 shrink-0">분</span>
            </div>
            <div className="text-xs text-stone-400 mt-1">
              1시간 절감 인정 시 +10P 보너스 (반올림 기준)
            </div>
          </div>

          <PointPreview preview={preview} typeId={type} />

          <div className="flex justify-between gap-2 pt-2">
            <button className="btn-ghost" onClick={() => setStep(2)}>이전</button>
            <div className="flex gap-2">
              <button className="btn-ghost" onClick={onCancel}>취소</button>
              <button className="btn-primary" disabled={!canSubmit} onClick={submit}>
                등록하기
              </button>
            </div>
          </div>
        </div>
      )}

      {celebrating && (
        <div className="absolute inset-0 bg-white/80 backdrop-blur-sm flex flex-col items-center justify-center z-10 animate-pop">
          <Mascot size={140} mood="excited" />
          <div className="mt-2 text-2xl font-extrabold text-coral-600">+{preview.totalPoints}P</div>
          <div className="text-stone-600 text-sm">기여 등록 완료! 고마워요 🎉</div>
        </div>
      )}
    </div>
  )
}

function Stepper({ step }) {
  return (
    <div className="flex items-center gap-1.5">
      {[1, 2, 3].map(i => (
        <div
          key={i}
          className={`h-1.5 rounded-full transition-all ${
            i === step ? 'w-8 bg-coral-500' : i < step ? 'w-4 bg-coral-300' : 'w-4 bg-stone-200'
          }`}
        />
      ))}
    </div>
  )
}

function PointPreview({ preview, typeId }) {
  const type = CONTRIBUTION_TYPES[typeId]
  return (
    <div className="rounded-2xl bg-gradient-to-br from-coral-50 to-white border border-coral-100 p-4">
      <div className="flex items-center gap-2 text-xs font-semibold text-coral-700 uppercase tracking-wide">
        <span>포인트 미리보기</span>
        {type && <span className="chip bg-white text-coral-700">{type.emoji} {type.label}</span>}
      </div>
      <div className="mt-2 flex items-baseline gap-2">
        <span className="text-3xl font-extrabold text-coral-600">+{preview.totalPoints}</span>
        <span className="text-stone-500">포인트</span>
      </div>
      <div className="mt-1 text-xs text-stone-600">
        기본 <b>{preview.basePoints}P</b>
        {preview.bonusPoints > 0 && <> + 시간 절감 보너스 <b>{preview.bonusPoints}P</b></>}
      </div>
    </div>
  )
}

function Confetti() {
  const colors = ['#e8775a', '#f6c4b6', '#f59e0b', '#34d399', '#60a5fa', '#a78bfa']
  const pieces = Array.from({ length: 18 }, (_, i) => ({
    id: i,
    left: (i * 5.5 + (i % 3) * 7) % 100,
    color: colors[i % colors.length],
    delay: (i % 6) * 40,
  }))
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden z-20">
      {pieces.map(p => (
        <span
          key={p.id}
          className="absolute top-2 w-2 h-3 rounded-sm animate-confetti"
          style={{ left: `${p.left}%`, background: p.color, animationDelay: `${p.delay}ms` }}
        />
      ))}
    </div>
  )
}
