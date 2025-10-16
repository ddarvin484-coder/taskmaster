import React, { useState } from 'react'
import { useTasks } from '../context/TasksContext'

export default function TaskItem({ task }) {
  const { toggleTask, removeTask, editTask } = useTasks()
  const [editing, setEditing] = useState(false)
  const [text, setText] = useState(task.title)

  const save = () => {
    if (text.trim()) editTask(task.id, text.trim())
    setEditing(false)
  }

  return (
    <li className={`task-item ${task.completed ? 'completed' : ''}`}>
      <input
        type="checkbox"
        checked={task.completed}
        onChange={() => toggleTask(task.id)}
      />

      {editing ? (
        <>
          <input
            value={text}
            onChange={e => setText(e.target.value)}
            onBlur={save}
            onKeyDown={e => { if (e.key === 'Enter') save() }}
            autoFocus
          />
        </>
      ) : (
        <label onDoubleClick={() => setEditing(true)}>{task.title}</label>
      )}

      <button className="remove" onClick={() => removeTask(task.id)}>✕</button>
    </li>
  )
}
