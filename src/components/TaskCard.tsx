import React from 'react'
import { MapPin, Clock, Star, ArrowRight } from 'lucide-react'

interface Task {
  id: string
  title: string
  description: string
  type: 'paid' | 'unpaid' | 'skillswap'
  paymentAmount?: string
  location: string
  timeAgo: string
  poster: {
    name: string
    avatar: string
    rating: number
  }
}

interface TaskCardProps {
  task: Task
}

const TaskCard: React.FC<TaskCardProps> = ({ task }) => {
  const getTaskTypeStyle = () => {
    switch (task.type) {
      case 'paid':
        return 'bg-primary/10 text-primary border-primary/20'
      case 'skillswap':
        return 'bg-accent/10 text-accent border-accent/20'
      default:
        return 'bg-text-secondary/10 text-text-secondary border-text-secondary/20'
    }
  }

  const getTaskTypeLabel = () => {
    switch (task.type) {
      case 'paid':
        return task.paymentAmount
      case 'skillswap':
        return 'Skill Swap'
      default:
        return 'Volunteer'
    }
  }

  return (
    <div className="card hover:shadow-lg transition-all duration-250 cursor-pointer group">
      <div className="flex items-start gap-3">
        <img 
          src={task.poster.avatar} 
          alt={task.poster.name}
          className="w-10 h-10 rounded-full object-cover"
        />
        
        <div className="flex-1 min-w-0">
          <div className="flex items-start justify-between gap-2 mb-2">
            <div className="flex-1">
              <h3 className="font-semibold text-text-primary group-hover:text-primary transition-colors">
                {task.title}
              </h3>
              <div className="flex items-center gap-2 text-sm text-text-secondary mt-1">
                <span>{task.poster.name}</span>
                <div className="flex items-center gap-1">
                  <Star size={12} className="fill-current text-yellow-400" />
                  <span>{task.poster.rating}</span>
                </div>
              </div>
            </div>
            
            <div className={`px-2 py-1 rounded-md text-xs font-medium border ${getTaskTypeStyle()}`}>
              {getTaskTypeLabel()}
            </div>
          </div>
          
          <p className="text-sm text-text-secondary leading-relaxed mb-3">
            {task.description}
          </p>
          
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4 text-xs text-text-secondary">
              <div className="flex items-center gap-1">
                <MapPin size={12} />
                <span>{task.location}</span>
              </div>
              <div className="flex items-center gap-1">
                <Clock size={12} />
                <span>{task.timeAgo}</span>
              </div>
            </div>
            
            <button className="text-primary hover:text-primary/80 transition-colors p-1">
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TaskCard
