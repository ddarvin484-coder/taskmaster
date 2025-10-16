import React, { createContext, useContext, useEffect, useState } from 'react'

const TasksContext = createContext()

export function useTasks() {
  return useContext(TasksContext)
}

const STORAGE_KEY = 'taskmaster.tasks.v1'

export function TasksProvider({ children }) {
  const [tasks, setTasks] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? JSON.parse(raw) : []
    } catch {
      return []
    }
  })

  const [filter, setFilter] = useState('all') // all | active | completed

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks))
  }, [tasks])

  const addTask = (title) => {
    if (!title.trim()) return
    setTasks(prev => [
      ...prev,
      { id: Date.now(), title: title.trim(), completed: false }
    ])
  }

  const toggleTask = (id) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, completed: !t.completed } : t))
  }

  const removeTask = (id) => {
    setTasks(prev => prev.filter(t => t.id !== id))
  }

  const editTask = (id, title) => {
    setTasks(prev => prev.map(t => t.id === id ? { ...t, title } : t))
  }

  const clearCompleted = () => {
    setTasks(prev => prev.filter(t => !t.completed))
  }

  const filteredTasks = tasks.filter(task => {
    if (filter === 'active') return !task.completed
    if (filter === 'completed') return task.completed
    return true
  })

  return (
    <TasksContext.Provider value={{
      tasks,
      filteredTasks,
      addTask,
      toggleTask,
      removeTask,
      editTask,
      filter,
      setFilter,
      clearCompleted
    }}>
      {children}
    </TasksContext.Provider>
  )
}
