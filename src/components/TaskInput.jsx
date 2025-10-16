import React, { useState } from 'react'
import { useTasks } from '../context/TasksContext'

export default function TaskInput() {
  const [text, setText] = useState('')
  const { addTask } = useTasks()

  const submit = (e) => {
    e.preventDefault()
    addTask(text)
    setText('')
  }

  return (
    <form className="task-input" onSubmit={submit}>
      <input
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Add a new task..."
        aria-label="New task"
      />
      <button type="submit">Add</button>
    </form>
  )
}
