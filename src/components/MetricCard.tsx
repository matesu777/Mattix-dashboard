import type { ReactNode } from "react";

interface MetricCardProps {
  title: string;
  value: string | number;
  icon: ReactNode;
  trend?: string;
  trendUp?: boolean;
}

export function MetricCard({ title, value, icon, trend, trendUp }: MetricCardProps) {
  return (
    <div className="bg-gray-800 p-5 rounded-xl border border-gray-700 shadow-sm flex flex-col">
      <div className="flex justify-between items-center text-gray-400 mb-3">
        <h3 className="text-sm font-semibold uppercase tracking-wider">{title}</h3>
        <div className="text-gray-500">{icon}</div>
      </div>

      <div className="text-3xl font-bold text-gray-100">{value}</div>

      {trend && (
        <div className={`text-sm mt-2 font-medium ${trendUp ? "text-emerald-400" : "text-red-400"}`}>
          {trendUp ? "↑" : "↓"} {trend}
        </div>
      )}
    </div>
  );
}
