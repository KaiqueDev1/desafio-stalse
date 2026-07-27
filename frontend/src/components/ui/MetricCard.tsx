interface MetricCardProps {
  title: string;
  value: string | number;
}

export function MetricCard({ title, value }: MetricCardProps) {
  return (
    <div className="bg-gray-800 p-6 rounded-xl border border-gray-700 shadow-sm">
      <p className="text-gray-400 text-sm font-medium">{title}</p>
      <p className="text-4xl font-extrabold text-blue-400 mt-2">{value}</p>
    </div>
  );
}