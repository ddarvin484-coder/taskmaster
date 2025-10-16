import React from 'react'
import { useTasks } from '../context/TasksContext'

export default function TaskFilters() {
  const { filter, setFilter, tasks, clearCompleted } = useTasks()
  const remaining = tasks.filter(t => !t.completed).length

  return (
    <div className="filters">
      <div>{remaining} items left</div>

      <div className="buttons">
        <button className={filter === 'all' ? 'active' : ''} onClick={() => setFilter('all')}>All</button>
        <button className={filter === 'active' ? 'active' : ''} onClick={() => setFilter('active')}>Active</button>
        <button className={filter === 'completed' ? 'active' : ''} onClick={() => setFilter('completed')}>Completed</button>
      </div>

      <div>
        <button onClick={() => clearCompleted()}>Clear Completed</button>
      </div>
    </div>
  )
}
