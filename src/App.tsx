import React, { useState } from 'react'
import Header from './components/Header'
import TaskList from './components/TaskList'
import PostTaskModal from './components/PostTaskModal'
import BottomNavigation from './components/BottomNavigation'

function App() {
  const [showPostModal, setShowPostModal] = useState(false)
  const [activeTab, setActiveTab] = useState('tasks')

  return (
    <div className="min-h-screen bg-bg">
      <div className="max-w-xl mx-auto px-4 relative">
        <Header onPostTask={() => setShowPostModal(true)} />
        
        <main className="pb-20">
          {activeTab === 'tasks' && <TaskList />}
          {activeTab === 'skills' && (
            <div className="pt-8 text-center text-text-secondary">
              <p>Skill swaps coming soon!</p>
            </div>
          )}
          {activeTab === 'profile' && (
            <div className="pt-8 text-center text-text-secondary">
              <p>Profile coming soon!</p>
            </div>
          )}
        </main>

        <BottomNavigation activeTab={activeTab} onTabChange={setActiveTab} />
        
        {showPostModal && (
          <PostTaskModal onClose={() => setShowPostModal(false)} />
        )}
      </div>
    </div>
  )
}

export default App
