import React, { useState } from 'react'
import Header from './components/Header.jsx'
import Feed from './components/Feed.jsx'
import Leaderboard from './components/Leaderboard.jsx'
import AddContribution from './components/AddContribution.jsx'
import Members from './components/Members.jsx'
import Criteria from './components/Criteria.jsx'
import { useLocalStorage } from './hooks/useStorage.js'
import { buildSeedData } from './utils/seed.js'

export default function App() {
  const [data, setData] = useLocalStorage('wv-boost:v1', buildSeedData)
  const [tab, setTab] = useState('feed')

  const { members = [], contributions = [] } = data

  function addMember(member) {
    setData(d => ({ ...d, members: [...(d.members || []), member] }))
  }

  function removeMember(id) {
    setData(d => ({ ...d, members: (d.members || []).filter(m => m.id !== id) }))
  }

  function addContribution(c) {
    setData(d => ({ ...d, contributions: [c, ...(d.contributions || [])] }))
    setTab('feed')
  }

  return (
    <div className="min-h-full pb-20">
      <Header tab={tab} onTab={setTab} />

      <main className="max-w-5xl mx-auto px-4 sm:px-6 py-6">
        {tab === 'feed' && (
          <Feed members={members} contributions={contributions} onAddClick={() => setTab('add')} />
        )}
        {tab === 'leaderboard' && (
          <Leaderboard members={members} contributions={contributions} />
        )}
        {tab === 'add' && (
          <AddContribution
            members={members}
            onCreate={addContribution}
            onCancel={() => setTab('feed')}
          />
        )}
        {tab === 'members' && (
          <Members
            members={members}
            contributions={contributions}
            onAdd={addMember}
            onRemove={removeMember}
          />
        )}
        {tab === 'criteria' && <Criteria />}
      </main>

      <footer className="max-w-5xl mx-auto px-4 sm:px-6 pb-8 text-center text-xs text-stone-400">
        WV Design · AI 기여 보상 트래커 · 투명하고 공정하게
      </footer>

      {/* 모바일 플로팅 액션 */}
      <button
        onClick={() => setTab('add')}
        className="sm:hidden fixed bottom-5 right-5 z-20 bg-coral-500 text-white w-14 h-14 rounded-full shadow-lift flex items-center justify-center text-2xl hover:bg-coral-600 active:scale-95 transition"
        aria-label="기여 등록"
      >
        ＋
      </button>
    </div>
  )
}
