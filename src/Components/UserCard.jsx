export default function UserCard({ user }) {
  return (
    <div className="bg-gray-800 p-6 rounded-xl mb-6">
      <div className="flex gap-6 items-center">
        <img
          src={user.avatar_url}
          className="w-28 h-28 rounded-full"
        />

        <div>
          <h2 className="text-3xl font-bold">{user.name}</h2>
          <p className="text-gray-400">@{user.login}</p>
          <p className="mt-2">{user.bio}</p>

          <div className="flex gap-6 mt-4 text-sm">
            <span>👥 {user.followers} Followers</span>
            <span>➡ {user.following} Following</span>
            <span>📦 {user.public_repos} Repos</span>
          </div>
        </div>
      </div>
    </div>
  );
}