// components/RepoList.jsx
export default function ReposrtList({ repos }) {
  return (
    <div className="bg-gray-800 p-5 rounded-xl mb-6">
      <h3 className="text-xl mb-3 font-semibold">Repositories</h3>

      {repos.slice(0, 5).map((repo) => (
        <div key={repo.id} className="mb-2">
          <a
            href={repo.html_url}
            target="_blank"
            className="text-blue-400"
          >
            {repo.name}
          </a>
        </div>
      ))}
    </div>
  );
}