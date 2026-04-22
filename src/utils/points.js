export const CONTRIBUTION_TYPES = {
  tool: {
    id: 'tool',
    label: '도구/스크립트 개발',
    emoji: '🛠️',
    basePoints: 50,
    description: '반복 작업을 자동화하는 스크립트, 플러그인, 도구 제작',
    color: 'bg-coral-100 text-coral-700',
  },
  prompt: {
    id: 'prompt',
    label: '프롬프트 개발',
    emoji: '📋',
    basePoints: 20,
    description: '재사용 가능한 AI 프롬프트 제작 및 공유',
    color: 'bg-amber-100 text-amber-700',
  },
  process: {
    id: 'process',
    label: '프로세스 개선 제안',
    emoji: '💡',
    basePoints: 15,
    description: 'AI를 활용한 업무 프로세스 개선 아이디어 제안 및 적용',
    color: 'bg-emerald-100 text-emerald-700',
  },
  knowledge: {
    id: 'knowledge',
    label: '지식 공유',
    emoji: '📚',
    basePoints: 10,
    description: 'AI 활용법, 팁, 케이스 스터디 내부 공유',
    color: 'bg-sky-100 text-sky-700',
  },
}

export const REWARD_TIERS = [
  { emoji: '🥉', points: 50,  name: '감사 표시',      detail: '커피 기프티콘 등 소정의 감사 표시' },
  { emoji: '🥈', points: 150, name: '반기 성과',      detail: '반기 성과 보상에 반영' },
  { emoji: '🥇', points: 300, name: '연간 우수 기여자', detail: '연간 우수 기여자 선정 + 특별 보상' },
]

/**
 * 시간 절감 보너스: 1시간(60분)당 +10P.
 * 예: 100분 절감 → 10P + 10P? → 1.67시간 → 10P 보너스 (내림이 아닌 반올림 처리).
 */
export function calcBonus(timeSavedMinutes) {
  const minutes = Math.max(0, Number(timeSavedMinutes) || 0)
  const hours = minutes / 60
  return Math.round(hours) * 10
}

export function calcPoints(type, timeSavedMinutes) {
  const def = CONTRIBUTION_TYPES[type]
  if (!def) return { basePoints: 0, bonusPoints: 0, totalPoints: 0 }
  const basePoints = def.basePoints
  const bonusPoints = calcBonus(timeSavedMinutes)
  return { basePoints, bonusPoints, totalPoints: basePoints + bonusPoints }
}

export function getTier(points) {
  let matched = null
  for (const tier of REWARD_TIERS) {
    if (points >= tier.points) matched = tier
  }
  return matched
}
