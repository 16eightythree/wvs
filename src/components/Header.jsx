import React, { useMemo } from 'react'
import Mascot from './Mascot.jsx'

const MESSAGES = [
  '오늘도 AI와 함께 20분 벌어가세요!',
  '작은 자동화가 큰 시간을 만들어요 ✨',
  '좋은 프롬프트는 공유할수록 커져요.',
  '반복되는 일이 있다면, 기회가 있는 거예요.',
  '당신의 아이디어가 팀의 속도를 바꿉니다.',
  '오늘 1%의 개선이 내년의 37배를 만듭니다.',
]

export default function Header({ tab, onTab }) {
  const message = useMemo(() => MESSAGES[Math.floor(Math.random() * MESSAGES.length)], [])

  const tabs = [
    { id: 'feed',        label: '홈', icon: '🏠' },
    { id: 'leaderboard', label: '리더보드', icon: '🏆' },
    { id: 'add',         label: '기여 등록', icon: '➕' },
    { id: 'members',     label: '멤버', icon: '👥' },
    { id: 'criteria',    label: '기준', icon: '📋' },
  ]

  return (
    <header className="sticky top-0 z-30 backdrop-blur bg-white/70 border-b border-stone-100">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 py-4 sm:py-5">
        <div className="flex items-center gap-3 sm:gap-4">
          <div className="relative shrink-0">
            <Mascot size={64} />
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2">
              <h1 className="text-lg sm:text-xl font-extrabold tracking-tight text-stone-900">
                WV <span className="text-coral-500">Boost</span>
              </h1>
              <span className="chip bg-coral-50 text-coral-600 hidden sm:inline-flex">AI 기여 보상</span>
            </div>
            <div className="mt-1 relative max-w-md">
              <div className="text-xs sm:text-sm text-stone-600 bg-white border border-stone-200 rounded-2xl px-3 py-1.5 shadow-soft relative">
                <span className="pr-1">{message}</span>
                <span className="absolute -left-1.5 top-3 w-2 h-2 bg-white border-l border-b border-stone-200 rotate-45" />
              </div>
            </div>
          </div>
          <button
            onClick={() => onTab('add')}
            className="hidden sm:inline-flex btn-primary"
          >
            <span>➕</span> 기여 등록
          </button>
        </div>

        <nav className="mt-4 -mx-1 overflow-x-auto">
          <ul className="flex gap-1 px-1 min-w-max">
            {tabs.map(t => {
              const active = tab === t.id
              return (
                <li key={t.id}>
                  <button
                    onClick={() => onTab(t.id)}
                    className={
                      'whitespace-nowrap px-3.5 py-2 rounded-xl text-sm font-medium transition ' +
                      (active
                        ? 'bg-coral-500 text-white shadow-soft'
                        : 'text-stone-600 hover:text-coral-600 hover:bg-coral-50')
                    }
                  >
                    <span className="mr-1">{t.icon}</span>{t.label}
                  </button>
                </li>
              )
            })}
          </ul>
        </nav>
      </div>
    </header>
  )
}
