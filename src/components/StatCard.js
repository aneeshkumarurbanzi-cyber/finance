export default function StatCard({
  title,
  value,
  sub,
  color,
}) {
  return (
    <div className="bg-[#121826] border border-white/5 rounded-3xl p-6">
      <p className="text-xs text-gray-400">{title}</p>

      <h1 className="text-4xl font-bold mt-4">
        {value}
      </h1>

      <p className={`mt-5 text-sm ${color}`}>
        {sub}
      </p>
    </div>
  );
}