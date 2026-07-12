import { BrowserRouter, Routes, Route, Link } from "react-router-dom"
import Register from "./Register"
import Login from "./Login"
import ProtectedRoute from "./ProtectedRoute"
import Profile from "./Profile"
import Todos from "./Todos"

const App = () => {
  return (
    <BrowserRouter>
      <nav className="bg-gray-900 text-white p-4 shadow-md flex justify-center gap-6">
        <Link to="/register" className="hover:text-blue-400 transition font-medium">Register</Link>
        <Link to="/login" className="hover:text-blue-400 transition font-medium">Login</Link>
        <Link to="/profile" className="hover:text-blue-400 transition font-medium">Profile</Link>
        <Link to="/todos" className="hover:text-blue-400 transition font-medium">Todos</Link>
      </nav>
      <Routes>
        <Route path="/register" element={<Register />} />
        <Route path="/login" element={<Login />} />
        <Route path="/profile" element={
          <ProtectedRoute>
            <Profile />
          </ProtectedRoute>
        } />
        <Route path="/todos" element={
          <ProtectedRoute>
            <Todos />
          </ProtectedRoute>
        } />
      </Routes>
    </BrowserRouter>
  )
}

export default App
