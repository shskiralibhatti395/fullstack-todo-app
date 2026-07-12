import { useNavigate } from "react-router-dom"

const Profile = () => {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem("token")
    navigate("/login")
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-gray-900 to-gray-800">
      <div className="bg-white p-10 rounded-2xl shadow-2xl text-center">
        <div className="text-6xl mb-4">👤</div>
        <h1 className="text-3xl font-bold text-gray-800 mb-2">Welcome to Profile!</h1>
        <p className="text-gray-500 mb-6">You are logged in successfully</p>
        <button
          onClick={handleLogout}
          className="bg-red-500 text-white px-8 py-3 rounded-lg font-semibold hover:bg-red-600 transition cursor-pointer"
        >
          Logout
        </button>
      </div>
    </div>
  )
}

export default Profile
