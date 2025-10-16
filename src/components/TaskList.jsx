import React from 'react'
import { useTasks } from '../context/TasksContext'
import TaskItem from './TaskItem'

export default function TaskList() {
  const { filteredTasks } = useTasks()

  if (!filteredTasks.length) {
    return <p className="empty">No tasks yet — add one above.</p>
  }

  return (
    <ul className="task-list">
      {filteredTasks.map(t => <TaskItem key={t.id} task={t} />)}
    </ul>
  )
}
