import * as Icons from "lucide-react";

interface ToolCardProps {
  name: string;
  icon: string;
}

export function ToolCard({ name, icon }: ToolCardProps) {
  const Icon = (Icons as any)[icon];
  return (
    <div className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition cursor-pointer text-center">
      <Icon className="w-10 h-10 text-blue-500 mx-auto mb-4"/>
      <h3 className="font-semibold">{name}</h3>
    </div>
  );
}
