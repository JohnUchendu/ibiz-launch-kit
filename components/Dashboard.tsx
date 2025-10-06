interface DashboardCardProps {
  title: string;
  value: string;
}

export function DashboardCard({ title, value }: DashboardCardProps) {
  return (
    <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition text-center">
      <h3 className="font-semibold text-gray-500">{title}</h3>
      <p className="text-2xl font-bold mt-2">{value}</p>
    </div>
  );
}
