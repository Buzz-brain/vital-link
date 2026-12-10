import React, { useState, useEffect } from "react";
import { Users, Stethoscope, Cpu, Bell, Activity, TrendingUp, AlertCircle } from "lucide-react";
import { BarChart, Bar, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import PageHeader from "@/components/app/PageHeader";
import AlertCard from "@/components/app/AlertCard";
import { patientService, doctorService, deviceService, alertService } from "@/api/services";

export default function AdminDashboard() {
  const [data, setData] = useState(null);
  useEffect(() => {
    Promise.all([patientService.getPatients(), doctorService.getDoctors(), deviceService.getDevices(), alertService.getAlerts()]).then(([p, d, dev, a]) => setData({ p, d, dev, a }));
  }, []);

  if (!data) return <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{Array.from({ length: 4 }).map((_, i) => <div key={i} className="h-28 animate-pulse rounded-2xl bg-muted" />)}</div>;
  const { p, d, dev, a } = data;
  const active = a.filter((x) => x.status === "active");
  const critical = a.filter((x) => x.type === "critical");
  const statusData = [
    { name: "Stable", count: p.filter((x) => x.status === "stable").length },
    { name: "Attention", count: p.filter((x) => x.status === "attention").length },
    { name: "Critical", count: p.filter((x) => x.status === "critical").length },
  ];

  return (
    <div className="space-y-6">
      <PageHeader title="Admin Dashboard" subtitle="Platform-wide overview of the telemedicine system." />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <Stat icon={Users} label="Total Patients" value={p.length} tone="primary" />
        <Stat icon={Stethoscope} label="Doctors" value={d.length} tone="info" />
        <Stat icon={Cpu} label="Active Devices" value={dev.filter((x) => x.connection === "Connected").length} tone="healthy" />
        <Stat icon={AlertCircle} label="Active Alerts" value={active.length} tone="critical" />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <div className="rounded-2xl border border-border bg-card p-5">
          <h2 className="text-lg font-semibold">Patient Status Distribution</h2>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={statusData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(190 18% 90%)" vertical={false} />
                <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12, fill: "hsl(200 12% 45%)" }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "hsl(200 12% 45%)" }} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid hsl(190 18% 90%)", fontSize: 12 }} />
                <Bar dataKey="count" fill="hsl(175 60% 32%)" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="rounded-2xl border border-border bg-card p-5">
          <h2 className="text-lg font-semibold">Recent Critical Alerts</h2>
          <div className="mt-4 space-y-3">
            {critical.slice(0, 4).map((al) => <AlertCard key={al.id} alert={al} compact />)}
            {critical.length === 0 && <p className="text-sm text-muted-foreground">No critical alerts.</p>}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
        <MiniStat label="Doctors Online" value={d.filter((x) => x.status === "online").length} icon={Activity} />
        <MiniStat label="Patients Monitored" value={p.length} icon={Users} />
        <MiniStat label="Devices Offline" value={dev.filter((x) => x.connection === "Disconnected").length} icon={Cpu} />
        <MiniStat label="Avg Patients/Doctor" value={Math.round(d.reduce((s, x) => s + x.patientsMonitored, 0) / d.length)} icon={TrendingUp} />
      </div>
    </div>
  );
}

function Stat({ icon: Icon, label, value, tone }) {
  const cls = { primary: "bg-primary/10 text-primary", info: "bg-info-soft text-info", healthy: "bg-healthy-soft text-healthy", critical: "bg-critical-soft text-critical" }[tone];
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <span className={`flex h-11 w-11 items-center justify-center rounded-xl ${cls}`}><Icon className="h-5 w-5" /></span>
      </div>
      <p className="mt-3 text-2xl font-bold tabular-nums">{value}</p>
      <p className="text-xs text-muted-foreground">{label}</p>
    </div>
  );
}

function MiniStat({ icon: Icon, label, value }) {
  return <div className="rounded-2xl border border-border bg-card p-4"><div className="flex items-center gap-2 text-muted-foreground"><Icon className="h-4 w-4" /><span className="text-xs">{label}</span></div><p className="mt-2 text-xl font-bold tabular-nums">{value}</p></div>;
}