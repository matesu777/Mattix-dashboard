import { Cpu, HardDrive, Network, ScreenShare, ClockFading } from "lucide-react";
import Sidebar from "../components/Siderbar";
import { SidebarItem } from "../components/Siderbar";
import { LayoutDashboard } from "lucide-react";
import { useMetrics } from "../hook/useMetrics";
import { MetricCard } from "../components/MetricCard";
import { formatBytes } from "../utils/formatBytes";
import { formatUptime } from "../utils/formatUptime";
import { useState } from "react";

export default function AppLayout() {
  const [activeTab, setActiveTab] = useState("dashboard");

  return (
    <div className="flex bg-gray-950 text-gray-100 min-h-screen">
      <Sidebar>
        <SidebarItem
          icon={<LayoutDashboard size={20} />}
          text="Monitoramento"
          active={activeTab === "dashboard"}
          onClick={() => setActiveTab("dashboard")}
        />
      </Sidebar>

      <main className="flex-1 p-8 overflow-y-auto">
        {activeTab === "dashboard" && <DashboardView />}
      </main>
    </div>
  );
}

export function DashboardView() {
  const { data, isLoading, error } = useMetrics();

  if (isLoading) return <h1 className="p-8 text-gray-100">Carregando métricas...</h1>;
  if (error) return <h1 className="p-8 text-red-400">Erro ao conectar ao agent.</h1>;
  if (!data) return <>err</>;

  return (
    <>
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-100">Visão geral</h1>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <MetricCard
          title="Uso de CPU"
          value={`${data.cpu.usage.toFixed(2) || 0}%`}
          icon={<Cpu size={20} />}
          trendUp={false}
        />
        <MetricCard
          title="Memória RAM"
          value={`${formatBytes(data.memory.used) || 0} GB`}
          icon={<HardDrive size={20} />}
        />
        <MetricCard
          title="Uptime"
          value={`${formatUptime(data.uptime)}`}
          icon={<ClockFading size={20} />}
        />
        <MetricCard
          title="Hostname"
          value={`${data.hostname}`}
          icon={<ScreenShare size={20} />}
        />
        <MetricCard
          title="Download"
          value={`${formatBytes(data.network.rx_bytes) || 0}`}
          icon={<Network size={20} />}
          trendUp={true}
        />
        <MetricCard
          title="Upload"
          value={`${formatBytes(data.network.tx_bytes) || 0}`}
          icon={<Network size={20} />}
          trendUp={true}
        />
      </div>
    </>
  );
}
