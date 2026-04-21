export default function Followers({ title, data }) {
  return (
    <div className="bg-gray-800 p-5 rounded-xl mb-6">
      <h3 className="text-xl mb-4 font-semibold">{title}</h3>

      <div className="flex flex-wrap gap-3">
        {data.slice(0, 10).map((user) => (
          <img
            key={user.id}
            src={user.avatar_url}
            className="w-12 h-12 rounded-full"
          />
        ))}
      </div>
    </div>
  );
}