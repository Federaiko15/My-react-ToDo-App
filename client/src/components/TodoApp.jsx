import React, { useState, useEffect } from 'react'
import './todoapp.css'

function TodoApp() {
  const [todos, setTodos] = useState([])
  const [newTodo, setNewTodo] = useState('')
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const API_URL = 'http://localhost:5000/api/todos'

  useEffect(() => {
    fetchTodos()
  }, [])

  const fetchTodos = async () => {
    try {
        const response = await fetch(API_URL)
        const data = await response.json()
        setTodos(data || [])
        setLoading(false)
    } catch (err){
        setError(err.message)
        setLoading(false)
    }
  }

  // creazione del todo
  const createTodo = async () => {
    if(!newTodo.trim()) return

    try {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify({body: newTodo, completed: false })
        })
        
        const todo = await response.json()
        setTodos([...todos, todo])
        setNewTodo('')
    } catch (err) {
        setError(err.message)
    }
  }

  //aggiornamento del todo
  const updateTodo = async (id) => {
        try {
            await fetch(`${API_URL}/${id}`, {
                method: 'PATCH',
            });
            fetchTodos(); // Ricarica i todo dopo l'aggiornamento
        } catch (err) {
            setError(err.message);
        }
    };
    
    // eliminazione del todo
    const deleteTodo = async (id) => {
        try {
            await fetch(`${API_URL}/${id}`, {
                method: 'DELETE',
            });
            setTodos(todos.filter(todo => todo._id !== id));
        } catch (err) {
            setError(err.message);
        }
    };
    
    if (loading) return <div>Caricamento...</div>;
    if (error) return <div>Errore: {error}</div>;

  return (
    <div className='container'>
      <h1 className='title'>TO DO LIST</h1>

      <div className='input-div'>
        <input 
        className='input-todo'
            placeholder='Inserisci l`attività da svolgere' 
            type="text" 
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            onKeyDown={(e) => {
                if(e.key === 'Enter') {
                    createTodo()
                }
            }}
        />
        <button onClick={createTodo} className='input-button'>crea todo</button>
      </div>

      <div className='ul-div'>
        <ul className='ul-todos'>
            {todos.map(todo => (
                <li key={todo._id} className='single-todo'>
                    <span style={{textDecoration: todo.completed ? 'line-through' : 'none'}}>
                        {todo.body}
                    </span>
                    <button onClick={() => updateTodo(todo._id)} className='todo-button'>
                        {todo.completed ? 'Completata': 'Completa'}
                    </button>
                    <button onClick={() => deleteTodo(todo._id)} className='todo-button'>
                        Elimina
                    </button>
                </li>
            ))}
        </ul>
      </div>

    </div>
  )
}

export default TodoApp
