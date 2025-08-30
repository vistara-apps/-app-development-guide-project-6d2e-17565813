import React from 'react'
import { Plus, Bell } from 'lucide-react'

interface HeaderProps {
  onPostTask: () => void
}

const Header: React.FC<HeaderProps> = ({ onPostTask }) => {
  return (
    <header className="sticky top-0 bg-bg/95 backdrop-blur-sm z-10 py-4">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-text-primary">TaskHive</h1>
          <p className="text-sm text-text-secondary">Connect, Collaborate, Complete</p>
        </div>
        
        <div className="flex items-center gap-2">
          <button className="p-2 rounded-md text-text-secondary hover:text-text-primary hover:bg-border/50 transition-colors">
            <Bell size={20} />
          </button>
          
          <button 
            onClick={onPostTask}
            className="btn-primary flex items-center gap-2"
          >
            <Plus size={16} />
            Post
          </button>
        </div>
      </div>
    </header>
  )
}

export default Header
