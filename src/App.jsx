import { useEffect } from "react"
import { useState } from "react"


function App() {
  const [todos, setTodos] = useState([])
  const fetchTodo = async () => {
    const response = await fetch('http://localhost:3000/api/todo')
    const data = await response.json()
    console.log(data);

    setTodos(data)
  }

  const [input, setInput] = useState('')

  useEffect(() => {
    fetchTodo()
  }, [])

  const handleAdd = async () => {
    const todoTitle = input
    if (!todoTitle) return alert('Please enter a todo')

    const response = await fetch('http://localhost:3000/api/todo', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ title: todoTitle })
    })

    const data = await response.json()
    console.log(data);
    setTodos([...todos, data])
    setInput('')
  }
  return (
    <div className="h-screen w-screen flex flex-col items-center justify-center bg-gray-500 text-white">
      <h1 className="text-4xl font-bold">Todo App</h1>

      <div className="bg-black/50 p-6 rounded shadow-md w-96">
      <div className="flex gap-2">
        <input value={input} onChange={(e) => setInput(e.target.value)} type="text" className="w-full bg-transparent p-2 border-b border-white/50 focus:border-white outline-none" placeholder="Add a new todo" />
       <button onClick={handleAdd} type="button" className="text-white p-2 px-6 rounded-md bg-gray-600 cursor-pointer">Add</button>
      </div>
       <ul className="mt-4 w-full space-y-2">
          {todos.map(todo => (
            <li className="border-b border-white/50 p-2 bg-gray-600 rounded-md" key={todo._id}>{todo.title}</li>
          ))}
        </ul>
      </div>
    </div>
  )
}

export default App
