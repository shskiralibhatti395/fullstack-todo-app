import { useEffect, useState } from "react";
import axios from "axios";

const Todos = () => {
  const [todos, setTodos] = useState([]);
  const [input, setInput] = useState("");

  useEffect(() => {
    axios.get("http://localhost:5000/todos")
    .then((res) => setTodos(res.data))
    .catch((err) => console.log("Error fetching:", err));
  }, []);

  const handleAdd = async () => {
    if (!input.trim()) return;
    await axios.post("http://localhost:5000/todos", {
        title: input,
        completed: false
    })
    setInput("")
    const res = await axios.get("http://localhost:5000/todos")
    setTodos(res.data)
};
  const handleDelete = async (id) => {
    await axios.delete(`http://localhost:5000/todos/${id}`)
    const res = await axios.get("http://localhost:5000/todos")
    setTodos(res.data)
  }
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-gray-800 p-8">
      <div className="max-w-lg mx-auto bg-white rounded-2xl shadow-2xl p-8">
        <h1 className="text-3xl font-bold text-center mb-6 text-gray-800">My Todos</h1>
        <div className="flex gap-2 mb-6">
          <input
            value={input}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Add a todo..."
            className="flex-1 p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          <button
            onClick={handleAdd}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold hover:bg-blue-700 transition cursor-pointer"
          >
            Add
          </button>
        </div>
        <div className="space-y-3">
          {todos.map((todo) => (
            <div key={todo._id} className="flex items-center justify-between bg-gray-50 p-4 rounded-lg shadow-sm">
              <p className="text-gray-700 font-medium">{todo.title}</p>
              <button
                onClick={() => handleDelete(todo._id)}
                className="bg-red-500 text-white px-4 py-2 rounded-lg text-sm hover:bg-red-600 transition cursor-pointer"
              >
                Delete
              </button>
            </div>
          ))}
          {todos.length === 0 && (
            <p className="text-center text-gray-400 py-8">No todos yet. Add one above!</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Todos;
