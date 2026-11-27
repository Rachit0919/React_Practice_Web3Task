import React, { useState } from 'react'

function TodoApp() {
    const [task, setTask] = useState("")
    const [todo, setTodo] = useState([])

    const submitform = (e) =>{
        e.preventDefault()
        const newTodo = {
            id: Date.now(),
            todo: task,
            completed: false
        }
        setTodo([...todo, newTodo])
        setTask("")
    }

    // delete todo

    const deleteTodo = (id) =>{
        setTodo(todo.filter((todo) => todo.id !== id))
    }
    // toggleComplete

    const toggleComplete = (id)=>{
        setTodo(todo.map((todo) => todo.id === id? {...todo, completed: !todo.completed} : todo))
    }

    return (
        <>
            <div>
                <h1>Todo App</h1>
                <form onSubmit={submitform}>
                    <input onSubmit={submitform}
                    type="text"
                    value= {task}
                    placeholder='Enter a task'
                    onChange={(e) => setTask(e.target.value)}
                    />
                    <button type='submit'>Submit</button>
                </form>
            </div>
            <ul>
        {todo.map((t) => (
          <li key={t.id}>
            <span
              style={{ textDecoration: t.completed ? "line-through" : "none" }}
            >
              {t.todo}
            </span>
            <button onClick={() => toggleComplete(t.id)}>Toggle</button>
            <button onClick={() => deleteTodo(t.id)}>Delete</button>
          </li>
        ))}
      </ul>
        </>
    )
}

export default TodoApp
