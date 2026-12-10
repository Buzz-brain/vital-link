import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Cpu, Battery, Wifi, Search } from "lucide-react";
import PageHeader from "@/components/app/PageHeader";
import StatusBadge from "@/components/app/StatusBadge";
import EmptyState, { Skeleton } from "@/components/app/EmptyState";
import { deviceService } from "@/api/services";

export default function DoctorDevices() {
  const [devices, setDevices] = useState(null);
  const [search, setSearch] = useState("");
  const [conn, setConn] = useState("all");

  useEffect(() => { deviceService.getDevices().then(setDevices); }, []);

  const filtered = (devices || [])
    .filter((d) => (conn === "all" ? true : d.connection === conn))
    .filter((d) => !search || d.patientName.toLowerCase().includes(search.toLowerCase()) || d.id.toLowerCase().includes(search.toLowerCase()));

  const stats = {
    total: (devices || []).length,
    connected: (devices || []).filter((d) => d.connection === "Connected").length,
    lowBattery: (devices || []).filter((d) => d.battery < 20).length,
    offline: (devices || []).filter((d) => d.connection === "Disconnected").length,
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Devices" subtitle="IoT health monitoring devices assigned to patients." />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Stat label="Total Devices" value={stats.total} />
        <Stat label="Connected" value={stats.connected} tone="healthy" />
        <Stat label="Low Battery" value={stats.lowBattery} tone="warning" />
        <Stat label="Offline" value={stats.offline} tone="critical" />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by patient or device ID…" className="h-10 w-full rounded-xl border border-input bg-card pl-10 pr-4 text-sm focus:border-primary focus:outline-none" />
        </div>
        <select value={conn} onChange={(e) => setConn(e.target.value)} className="h-10 rounded-xl border border-input bg-card px-3 text-sm focus:border-primary focus:outline-none">
          <option value="all">All connections</option>
          <option value="Connected">Connected</option>
          <option value="Disconnected">Disconnected</option>
          <option value="Syncing">Syncing</option>
        </select>
      </div>

      {!devices ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-44 rounded-2xl" />)}</div>
      ) : filtered.length === 0 ? (
        <EmptyState icon={Cpu} title="No devices" description="No devices match your filters." />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((d) => (
            <div key={d.id} className="rounded-2xl border border-border bg-card p-5">
              <div className="flex items-start justify-between">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary"><Cpu className="h-5 w-5" /></span>
                <StatusBadge status={d.connection === "Connected" ? "Connected" : "Disconnected"} />
              </div>
              <p className="mt-3 text-sm font-semibold text-foreground">{d.type}</p>
              <p className="text-xs text-muted-foreground">{d.id} · {d.model}</p>
              <Link to={`/doctor/patients/${d.patientId}`} className="mt-1 inline-block text-xs font-medium text-primary hover:underline">{d.patientName}</Link>
              <div className="mt-4 grid grid-cols-3 gap-2 border-t border-border pt-3 text-center">
                <div><Wifi className="mx-auto h-4 w-4 text-muted-foreground" /><p className="mt-1 text-xs text-muted-foreground">{d.connection === "Connected" ? "Live" : "Off"}</p></div>
                <div><Battery className="mx-auto h-4 w-4 text-muted-foreground" /><p className="mt-1 text-xs font-medium">{d.battery}%</p></div>
                <div><p className="text-[10px] uppercase text-muted-foreground">Sync</p><p className="mt-1 text-xs text-muted-foreground">{d.lastSync}</p></div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function Stat({ label, value, tone }) {
  const cls = { healthy: "text-healthy", warning: "text-warning", critical: "text-critical" }[tone] || "text-foreground";
  return (
    <div className="rounded-2xl border border-border bg-card p-4">
      <p className="text-xs font-medium text-muted-foreground">{label}</p>
      <p className={`mt-1 text-2xl font-bold tabular-nums ${cls}`}>{value}</p>
    </div>
  );
}