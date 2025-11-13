// import { useState } from 'react'
import React from 'react'
import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom'
import { TaskProvider } from './context/taskcontext.jsx'
import TaskList from './components/tasklist.jsx';
import EditTask from './components/edittast.jsx';
import AddTask from './components/addtask.jsx'
import '../src/App.css'



function App() {


  return (
    <TaskProvider>
      <Router>
        <div className="app">
          <nav className="navbar">
            <h1> Task Manager</h1>
            <ul>
              <li><Link to="/">All Tasks</Link></li>
              <li><Link to="/add">add Task</Link></li>
            </ul>
          </nav>

          <Routes>
            <Route path='/' element={<TaskList />} />
            <Route path='/edit/:id' element={<EditTask />} />
            <Route path='/add' element={<AddTask/>}/>
          </Routes>
        </div>
      </Router>
    </TaskProvider>
  )
}

export default App
