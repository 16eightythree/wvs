import React from 'react'
import Mascot from './Mascot.jsx'
import { CONTRIBUTION_TYPES, REWARD_TIERS } from '../utils/points.js'

export default function Criteria() {
  return (
    <div className="space-y-5">
      <section className="card p-5 sm:p-6">
        <div className="flex items-start gap-4">
          <Mascot size={72} mood="wink" />
          <div>
            <h2 className="text-lg font-bold">투명한 평가 기준</h2>
            <p className="text-sm text-stone-600 mt-1 leading-relaxed">
              누구나 언제든 이 페이지에서 포인트 기준과 보상 단계를 확인할 수 있어요.
              기여의 크기보다 <b>꾸준함</b>과 <b>팀에 미치는 파급력</b>을 함께 봅니다.
            </p>
          </div>
        </div>
      </section>

      <section>
        <h3 className="text-sm font-semibold text-stone-500 uppercase tracking-wide mb-2">
          기여 유형별 포인트
        </h3>
        <div className="card overflow-hidden">
          <table className="w-full text-sm">
            <thead className="bg-stone-50 text-stone-500">
              <tr>
                <th className="text-left px-4 py-3 font-semibold">유형</th>
                <th className="text-left px-4 py-3 font-semibold hidden sm:table-cell">설명</th>
                <th className="text-right px-4 py-3 font-semibold">기본 포인트</th>
              </tr>
            </thead>
            <tbody>
              {Object.values(CONTRIBUTION_TYPES).map((t, i) => (
                <tr key={t.id} className={i > 0 ? 'border-t border-stone-100' : ''}>
                  <td className="px-4 py-3">
                    <span className={`chip ${t.color}`}>
                      <span>{t.emoji}</span> {t.label}
                    </span>
                  </td>
                  <td className="px-4 py-3 text-stone-600 hidden sm:table-cell">{t.description}</td>
                  <td className="px-4 py-3 text-right font-bold text-coral-600">{t.basePoints}P</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="card p-5">
        <h3 className="font-bold">⏱️ 시간 절감 보너스</h3>
        <p className="text-sm text-stone-600 mt-1 leading-relaxed">
          1시간 절감 인정 시 <b>+10P</b> 추가 부여 (반올림 기준).
          <br />
          예: 월 20회 × 5분 절감 = 100분 ≈ 1.67시간 → <b>+10P</b>
        </p>
      </section>

      <section>
        <h3 className="text-sm font-semibold text-stone-500 uppercase tracking-wide mb-2">보상 단계</h3>
        <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {REWARD_TIERS.map(t => (
            <li key={t.points} className="card p-4">
              <div className="text-3xl">{t.emoji}</div>
              <div className="mt-2 font-bold">{t.points}P · {t.name}</div>
              <div className="text-sm text-stone-600 mt-1">{t.detail}</div>
            </li>
          ))}
        </ul>
      </section>
    </div>
  )
}
