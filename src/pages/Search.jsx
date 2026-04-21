import { useState } from "react";
import axios from "axios";
import UserCard from "../components/UserCard";
import RepoSection from "../components/RepoSection";
import Followers from "../components/Followers";
import Stats from "../components/Stats";

export default function Search() {
  const [username, setUsername] = useState("");
  const [user, setUser] = useState(null);
  const [repos, setRepos] = useState([]);
  const [followers, setFollowers] = useState([]);
  const [following, setFollowing] = useState([]);
  const [loading, setLoading] = useState(false);

  const handleSearch = async () => {
    if (!username) return;

    try {
      setLoading(true);

      const [userRes, repoRes, followerRes, followingRes] =
        await Promise.all([
          axios.get(`https://api.github.com/users/${username}`),
          axios.get(
            `https://api.github.com/users/${username}/repos?per_page=100`
          ),
          axios.get(
            `https://api.github.com/users/${username}/followers`
          ),
          axios.get(
            `https://api.github.com/users/${username}/following`
          ),
        ]);

      setUser(userRes.data);
      setRepos(repoRes.data);
      setFollowers(followerRes.data);
      setFollowing(followingRes.data);
    } catch {
      alert("User not found");
    } finally {
      setLoading(false);
    }
  };

  // 🔥 Derived Data
  const topRepos = [...repos]
    .sort((a, b) => b.stargazers_count - a.stargazers_count)
    .slice(0, 5);

  const recentRepos = [...repos]
    .sort((a, b) => new Date(b.created_at) - new Date(a.created_at))
    .slice(0, 5);

  return (
    <div className="min-h-screen bg-gray-900 text-white p-6">
      <div className="max-w-6xl mx-auto">

        {/* Search */}
        <div className="flex gap-3 mb-6">
          <input
            className="flex-1 p-3 rounded-lg text-white bg-gray-800 focus:outline-none"
            placeholder="Enter GitHub username..."
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
          <button
            onClick={handleSearch}
            className="bg-blue-600 px-6 rounded-lg"
          >
            Search
          </button>
        </div>

        {loading && <p>Loading...</p>}

        {user && (
          <>
            <UserCard user={user} />
            <Stats username={user.login} />
            <RepoSection title="⭐ Top Repositories" repos={topRepos} />
            <RepoSection title="🆕 Recent Repositories" repos={recentRepos} />
            <Followers title="Followers" data={followers} />
            <Followers title="Following" data={following} />
          </>
        )}
      </div>
    </div>
  );
}