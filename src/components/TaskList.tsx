import React from 'react'
import TaskCard from './TaskCard'

const mockTasks = [
  {
    id: '1',
    title: 'Walk my dog for 30 minutes',
    description: 'Looking for someone to walk my golden retriever around the neighborhood. Very friendly and well-behaved!',
    type: 'paid' as const,
    paymentAmount: '15 USDC',
    location: 'Downtown SF',
    timeAgo: '2 hours ago',
    poster: {
      name: 'Sarah Chen',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612e048?w=40&h=40&fit=crop&crop=face',
      rating: 4.9
    }
  },
  {
    id: '2',
    title: 'Help with React component',
    description: 'Need someone to help debug a React component that\'s not rendering properly. Should take about 1 hour.',
    type: 'paid' as const,
    paymentAmount: '25 USDC',
    location: 'Remote',
    timeAgo: '4 hours ago',
    poster: {
      name: 'Alex Kumar',
      avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=40&h=40&fit=crop&crop=face',
      rating: 4.8
    }
  },
  {
    id: '3',
    title: 'Grocery pickup from Whole Foods',
    description: 'I\'m stuck at work late today. Could someone pick up my grocery order? List is ready, just need pickup.',
    type: 'paid' as const,
    paymentAmount: '12 USDC',
    location: 'Mission District',
    timeAgo: '6 hours ago',
    poster: {
      name: 'Maria Lopez',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=40&h=40&fit=crop&crop=face',
      rating: 5.0
    }
  },
  {
    id: '4',
    title: 'Practice Spanish conversation',
    description: 'Looking for a native Spanish speaker to practice conversational Spanish with. Happy to help with English in return!',
    type: 'unpaid' as const,
    location: 'Coffee shop in SOMA',
    timeAgo: '8 hours ago',
    poster: {
      name: 'David Wilson',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=40&h=40&fit=crop&crop=face',
      rating: 4.7
    }
  },
  {
    id: '5',
    title: 'Social media design tips',
    description: 'I\'ll share my design expertise if someone can help me understand TikTok marketing strategies.',
    type: 'skillswap' as const,
    location: 'Video call',
    timeAgo: '1 day ago',
    poster: {
      name: 'Emma Rodriguez',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=40&h=40&fit=crop&crop=face',
      rating: 4.9
    }
  }
]

const TaskList: React.FC = () => {
  return (
    <div className="space-y-4 pt-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-semibold text-text-primary">Available Tasks</h2>
        <div className="flex gap-2">
          <button className="btn-ghost text-sm">All</button>
          <button className="btn-ghost text-sm">Paid</button>
          <button className="btn-ghost text-sm">Swaps</button>
        </div>
      </div>
      
      <div className="space-y-3">
        {mockTasks.map((task) => (
          <TaskCard key={task.id} task={task} />
        ))}
      </div>
    </div>
  )
}

export default TaskList
