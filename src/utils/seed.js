import { calcPoints } from './points.js'

function uid() {
  return (crypto?.randomUUID?.() || Math.random().toString(36).slice(2) + Date.now().toString(36))
}

function daysAgo(n) {
  const d = new Date()
  d.setDate(d.getDate() - n)
  return d.toISOString()
}

export function buildSeedData() {
  const minji  = { id: uid(), name: '김민지', role: '디자이너',    createdAt: daysAgo(40) }
  const junho  = { id: uid(), name: '이준호', role: '아트디렉터', createdAt: daysAgo(40) }
  const soyeon = { id: uid(), name: '박소연', role: 'PM',         createdAt: daysAgo(40) }

  const members = [minji, junho, soyeon]

  const contributions = [
    makeContribution(minji.id, 'tool', '일러스트레이터 패키지 자동화 스크립트 개발 — 시즌 컬렉션 패키지 파일 일괄 생성', 100, 7),
    makeContribution(junho.id, 'prompt', '브랜드 톤에 맞춘 AI 카피 생성 프롬프트 세트 공유', 40, 4),
    makeContribution(soyeon.id, 'process', '클라이언트 리뷰 미팅 노트 자동 요약 워크플로우 도입', 60, 2),
  ]

  return { members, contributions }
}

function makeContribution(memberId, type, description, timeSavedMinutes, daysAgoN) {
  const p = calcPoints(type, timeSavedMinutes)
  return {
    id: uid(),
    memberId,
    type,
    description,
    timeSavedMinutes,
    basePoints: p.basePoints,
    bonusPoints: p.bonusPoints,
    totalPoints: p.totalPoints,
    createdAt: daysAgo(daysAgoN),
  }
}

export { uid }
