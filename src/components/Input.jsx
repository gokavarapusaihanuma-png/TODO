import React from 'react'
import List from './List'

function Input({textIn,funcIn,addToDo}) {
  return (
    <div className='input-container'>
        <input type='text' placeholder='Enter a task' value={textIn} onChange={funcIn} />
        <button className='add' onClick={addToDo}>+</button>
      </div>
  )
}

export default Input