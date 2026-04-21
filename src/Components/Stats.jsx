export default function Stats({ username }) {
  return (
    <div className="grid md:grid-cols-2 gap-6 mb-6">

      <img
        src={`https://github-readme-stats.vercel.app/api?username=${username}&show_icons=true&theme=dark`}
      />

      <img
        src={`https://ghchart.rshah.org/${username}`}
      />
    </div>
  );
}