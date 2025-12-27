import React from 'react'

function Todo({ todo,index,delTodo}) {
  return (
    <div className="todo-item">
      <p>{todo}</p>
      <div className="actions">
        <input type="checkbox" />
        <button className="delete" onClick={()=>delTodo(index)}>Delete</button>
      </div>
    </div>
  )
}


export default Todo
