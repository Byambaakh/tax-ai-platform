export default function DashboardCard({ title, count }) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-md w-full">
      <h3 className="text-lg font-semibold text-gray-800 mb-2">{title}</h3>
      <p className="text-2xl font-bold text-blue-600">{count}</p>
    </div>
  );
}