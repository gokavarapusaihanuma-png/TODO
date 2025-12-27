import React from 'react'
import Todo from './Todo'

function List({ todos,delTodo }) {
  return (
    <div className="tasks">
      {todos.map((todo, index) => (
        <Todo key={index} todo={todo} index={index} delTodo={delTodo}/>
      ))}
    </div>
  )
}

export default List
