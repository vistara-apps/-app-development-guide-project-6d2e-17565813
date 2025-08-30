import React, { useState } from 'react'
import { X, DollarSign, Heart, Repeat } from 'lucide-react'

interface PostTaskModalProps {
  onClose: () => void
}

const PostTaskModal: React.FC<PostTaskModalProps> = ({ onClose }) => {
  const [taskType, setTaskType] = useState<'paid' | 'unpaid' | 'skillswap'>('paid')
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [payment, setPayment] = useState('')
  const [location, setLocation] = useState('')

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle task submission
    console.log({ taskType, title, description, payment, location })
    onClose()
  }

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
      <div className="bg-surface rounded-lg w-full max-w-md max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-surface border-b border-border p-4 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-text-primary">Post a Task</h2>
          <button 
            onClick={onClose}
            className="p-1 rounded-md text-text-secondary hover:text-text-primary hover:bg-border/50 transition-colors"
          >
            <X size={20} />
          </button>
        </div>
        
        <form onSubmit={handleSubmit} className="p-4 space-y-4">
          <div>
            <label className="text-sm font-medium text-text-primary mb-2 block">
              Task Type
            </label>
            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => setTaskType('paid')}
                className={`p-3 rounded-md border transition-colors flex flex-col items-center gap-2 ${
                  taskType === 'paid' 
                    ? 'border-primary bg-primary/10 text-primary' 
                    : 'border-border text-text-secondary hover:border-primary/50'
                }`}
              >
                <DollarSign size={16} />
                <span className="text-xs font-medium">Paid</span>
              </button>
              
              <button
                type="button"
                onClick={() => setTaskType('unpaid')}
                className={`p-3 rounded-md border transition-colors flex flex-col items-center gap-2 ${
                  taskType === 'unpaid' 
                    ? 'border-text-secondary bg-text-secondary/10 text-text-secondary' 
                    : 'border-border text-text-secondary hover:border-text-secondary/50'
                }`}
              >
                <Heart size={16} />
                <span className="text-xs font-medium">Volunteer</span>
              </button>
              
              <button
                type="button"
                onClick={() => setTaskType('skillswap')}
                className={`p-3 rounded-md border transition-colors flex flex-col items-center gap-2 ${
                  taskType === 'skillswap' 
                    ? 'border-accent bg-accent/10 text-accent' 
                    : 'border-border text-text-secondary hover:border-accent/50'
                }`}
              >
                <Repeat size={16} />
                <span className="text-xs font-medium">Skill Swap</span>
              </button>
            </div>
          </div>
          
          <div>
            <label className="text-sm font-medium text-text-primary mb-2 block">
              Title
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="What do you need help with?"
              className="input-field w-full"
              required
            />
          </div>
          
          <div>
            <label className="text-sm font-medium text-text-primary mb-2 block">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Provide more details about the task..."
              rows={3}
              className="input-field w-full resize-none"
              required
            />
          </div>
          
          {taskType === 'paid' && (
            <div>
              <label className="text-sm font-medium text-text-primary mb-2 block">
                Payment (USDC)
              </label>
              <input
                type="number"
                value={payment}
                onChange={(e) => setPayment(e.target.value)}
                placeholder="0"
                min="0"
                step="0.01"
                className="input-field w-full"
                required
              />
            </div>
          )}
          
          <div>
            <label className="text-sm font-medium text-text-primary mb-2 block">
              Location
            </label>
            <input
              type="text"
              value={location}
              onChange={(e) => setLocation(e.target.value)}
              placeholder="Where should this task be completed?"
              className="input-field w-full"
              required
            />
          </div>
          
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="btn-secondary flex-1"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn-primary flex-1"
            >
              Post Task
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default PostTaskModal
