import { useNavigate } from "react-router-dom";

export default function Welcome() {
  const navigate = useNavigate();

  return (
    <div className="h-screen flex items-center justify-center bg-gradient-to-br from-black via-gray-900 to-gray-800 text-white">
      <div className="text-center space-y-6">
        <h1 className="text-5xl font-bold">GitHub Explorer 🚀</h1>
        <p className="text-gray-400 max-w-md mx-auto">
          Discover GitHub users, their repositories, stats, and contributions.
        </p>

        <button
          onClick={() => navigate("/search")}
          className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-xl text-lg transition"
        >
          Get Started →
        </button>
      </div>
    </div>
  );
}