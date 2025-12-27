import './App.css'
import List from './components/List'
import Input from './components/Input'
import { useState } from 'react'

function App() {

  const [inVal, setIn] = useState("")
  const [addtd, settd] = useState([])

  function getInput(e) {
    setIn(e.target.value)
  }

  function addToDo() {
    if (inVal.trim() !== "") {
      settd((prev) => [...prev, inVal])
      setIn("")
    }
  }

  function delTodo(index) {
    settd((prevTodos) =>
      prevTodos.filter((_, todoIndex) => todoIndex !== index)
    )
  }

  return (
    <main>
      <div className='Title'>
        <h1>To-Do List</h1>
      </div>

      <Input 
        textIn={inVal} 
        funcIn={getInput} 
        addToDo={addToDo} 
      />

      <List 
        todos={addtd} 
        delTodo={delTodo} 
      />
    </main>
  )
}

export default App
