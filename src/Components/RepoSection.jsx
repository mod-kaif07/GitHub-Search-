export default function RepoSection({ title, repos }) {
  return (
    <div className="bg-gray-800 p-5 rounded-xl mb-6">
      <h3 className="text-xl mb-4 font-semibold">{title}</h3>

      {repos.map((repo) => (
        <div key={repo.id} className="mb-3 border-b pb-2">
          <a
            href={repo.html_url}
            target="_blank"
            className="text-blue-400 font-semibold"
          >
            {repo.name}
          </a>

          <p className="text-sm text-gray-400">
            ⭐ {repo.stargazers_count} | 🍴 {repo.forks_count}
          </p>
        </div>
      ))}
    </div>
  );
}