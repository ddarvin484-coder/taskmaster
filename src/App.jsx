import React from 'react'
import TaskInput from './components/TaskInput'
import TaskList from './components/TaskList'
import TaskFilters from './components/TaskFilters'

export default function App() {
  return (
    <div className="container">
      <header>
        <h1>TaskMaster</h1>
        <p>Simple task manager built with React</p>
      </header>

      <main>
        <TaskInput />
        <TaskFilters />
        <TaskList />
      </main>

      <footer>
        <small>Built with React • Demo project</small>
      </footer>
    </div>
  )
}
