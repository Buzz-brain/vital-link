import React, { useState, useEffect } from "react";
import { Cpu, Battery, Wifi, Search } from "lucide-react";
import PageHeader from "@/components/app/PageHeader";
import StatusBadge from "@/components/app/StatusBadge";
import EmptyState, { Skeleton } from "@/components/app/EmptyState";
import { deviceService } from "@/api/services";

export default function AdminDevices() {
  const [devices, setDevices] = useState(null);
  const [search, setSearch] = useState("");
  const [conn, setConn] = useState("all");
  useEffect(() => { deviceService.getDevices().then(setDevices); }, []);

  const filtered = (devices || [])
    .filter((d) => (conn === "all" ? true : d.connection === conn))
    .filter((d) => !search || d.patientName.toLowerCase().includes(search.toLowerCase()) || d.id.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <PageHeader title="All Devices" subtitle="Manage IoT monitoring devices across the platform." />
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search devices…" className="h-10 w-full rounded-xl border border-input bg-card pl-10 pr-4 text-sm focus:border-primary focus:outline-none" />
        </div>
        <select value={conn} onChange={(e) => setConn(e.target.value)} className="h-10 rounded-xl border border-input bg-card px-3 text-sm focus:border-primary focus:outline-none">
          <option value="all">All connections</option><option value="Connected">Connected</option><option value="Disconnected">Disconnected</option><option value="Syncing">Syncing</option>
        </select>
      </div>
      <div className="rounded-2xl border border-border bg-card overflow-x-auto scrollbar-thin">
        <table className="w-full text-sm">
          <thead><tr className="border-b border-border bg-muted/30 text-left text-xs text-muted-foreground">
            <th className="px-5 py-3 font-medium">Device ID</th><th className="px-5 py-3 font-medium">Type</th><th className="px-5 py-3 font-medium">Patient</th><th className="px-5 py-3 font-medium">Connection</th><th className="px-5 py-3 font-medium">Battery</th><th className="px-5 py-3 font-medium">Last Sync</th><th className="px-5 py-3 font-medium">Status</th>
          </tr></thead>
          <tbody>
            {!devices ? Array.from({ length: 6 }).map((_, i) => <tr key={i}><td colSpan={7} className="px-5 py-4"><Skeleton className="h-8 w-full" /></td></tr>) :
              filtered.length === 0 ? <tr><td colSpan={7} className="p-0"><div className="m-4"><EmptyState icon={Cpu} title="No devices found" /></div></td></tr> :
              filtered.map((d) => (
                <tr key={d.id} className="border-b border-border last:border-0 hover:bg-muted/30">
                  <td className="px-5 py-3 font-mono text-xs">{d.id}</td>
                  <td className="px-5 py-3">{d.type}</td>
                  <td className="px-5 py-3 text-xs text-muted-foreground">{d.patientName}</td>
                  <td className="px-5 py-3"><StatusBadge status={d.connection === "Connected" ? "Connected" : "Disconnected"} /></td>
                  <td className="px-5 py-3"><span className={`tabular-nums font-medium ${d.battery < 20 ? "text-critical" : ""}`}>{d.battery}%</span></td>
                  <td className="px-5 py-3 text-xs text-muted-foreground">{d.lastSync}</td>
                  <td className="px-5 py-3 text-xs">{d.status}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}