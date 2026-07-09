import { type LucideIcon } from 'lucide-react';

interface StatCardProps {
  label: string;
  value: number | string;
  icon?: LucideIcon;
  color?: string;
  subtitle?: string;
}

export function StatCard({ label, value, icon: Icon, color = 'bg-navy-50 text-navy-700', subtitle }: StatCardProps) {
  return (
    <div className="bg-white rounded-lg border border-gray-200 shadow-sm p-4">
      {Icon && (
        <div className={`w-9 h-9 rounded-lg flex items-center justify-center mb-3 ${color}`}>
          <Icon className="w-4 h-4" />
        </div>
      )}
      <div className="text-2xl font-bold text-navy-900">{value}</div>
      <div className="text-xs text-gray-500 mt-1">{label}</div>
      {subtitle && <div className="text-xs text-gray-400 mt-0.5">{subtitle}</div>}
    </div>
  );
}
