import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Users, Activity, Bell, CalendarDays, HeartPulse, Droplet, Thermometer, Gauge, ArrowRight, Clock } from "lucide-react";
import { LineChart, Line, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from "recharts";
import PageHeader from "@/components/app/PageHeader";
import StatCard from "@/components/app/StatCard";
import AlertCard, { timeAgo } from "@/components/app/AlertCard";
import StatusBadge from "@/components/app/StatusBadge";
import EmptyState, { Skeleton } from "@/components/app/EmptyState";
import { useRoleAuth } from "@/lib/RoleAuthContext";
import { patientService, alertService, appointmentService } from "@/api/services";
import { patients as allPatients, vitals as allVitals } from "@/api/mockData";

const ranges = { "24h": 24, "7d": 7, "30d": 30 };

export default function DoctorDashboard() {
  const { session } = useRoleAuth();
  const [patients, setPatients] = useState(null);
  const [alerts, setAlerts] = useState(null);
  const [appts, setAppts] = useState(null);
  const [range, setRange] = useState("24h");

  useEffect(() => {
    patientService.getPatients({ doctorId: session?.id }).then(setPatients);
    alertService.getActiveAlerts().then(setAlerts);
    appointmentService.getAppointments({ status: "today" }).then(setAppts);
  }, [session]);

  const firstName = session?.name?.split(" ")[1] || session?.name || "Doctor";
  const hour = new Date().getHours();
  const greeting = hour < 12 ? "Good morning" : hour < 18 ? "Good afternoon" : "Good evening";

  const counts = patients
    ? { total: patients.length, monitoring: patients.length, critical: patients.filter((p) => p.status === "critical").length }
    : null;
  const todayAppts = appts?.length || 0;

  return (
    <div className="space-y-8">
      <PageHeader title={`${greeting}, ${firstName}`} subtitle="Here's your patient monitoring overview." />

      {/* Stat cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {!counts ? (
          Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-28 rounded-2xl" />)
        ) : (
          <>
            <StatCard label="Total Patients" value={counts.total} icon={Users} tone="primary" sublabel="Under your care" />
            <StatCard label="Currently Monitoring" value={counts.monitoring} icon={Activity} tone="info" sublabel="Active IoT devices" />
            <StatCard label="Active Alerts" value={alerts?.length || 0} icon={Bell} tone="critical" sublabel="Require attention" />
            <StatCard label="Today's Appointments" value={todayAppts} icon={CalendarDays} tone="healthy" sublabel="Scheduled today" />
          </>
        )}
      </div>

      {/* Patient health overview */}
      <div className="grid gap-4 sm:grid-cols-3">
        {(["stable", "attention", "critical"]).map((status) => {
          const list = patients?.filter((p) => p.status === status) || [];
          const cfg = {
            stable: { label: "Normal", tone: "healthy", icon: HeartPulse },
            attention: { label: "Needs Attention", tone: "warning", icon: Activity },
            critical: { label: "Critical", tone: "critical", icon: Bell },
          }[status];
          const Icon = cfg.icon;
          return (
            <div key={status} className={`rounded-2xl border bg-card p-5 ${status === "critical" ? "border-critical/30" : status === "attention" ? "border-warning/30" : "border-border"}`}>
              <div className="flex items-center justify-between">
                <span className="flex items-center gap-2 text-sm font-medium text-muted-foreground">
                  <Icon className={`h-4 w-4 ${status === "critical" ? "text-critical" : status === "attention" ? "text-warning" : "text-healthy"}`} />
                  {cfg.label}
                </span>
                <span className="text-2xl font-semibold tabular-nums">{patients ? list.length : "—"}</span>
              </div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-muted">
                <div className={`h-full ${status === "critical" ? "bg-critical" : status === "attention" ? "bg-warning" : "bg-healthy"}`} style={{ width: patients ? `${(list.length / Math.max(patients.length, 1)) * 100}%` : "0%" }} />
              </div>
            </div>
          );
        })}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Vital trends */}
        <div className="lg:col-span-2 rounded-2xl border border-border bg-card p-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold">Vital Trends</h2>
              <p className="text-sm text-muted-foreground">Aggregate readings across your patients</p>
            </div>
            <div className="flex rounded-lg border border-border bg-muted/40 p-0.5">
              {Object.keys(ranges).map((r) => (
                <button
                  key={r}
                  onClick={() => setRange(r)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium transition-colors ${range === r ? "bg-card text-foreground shadow-sm" : "text-muted-foreground hover:text-foreground"}`}
                >
                  {r === "24h" ? "24 hours" : r === "7d" ? "7 days" : "30 days"}
                </button>
              ))}
            </div>
          </div>
          <div className="mt-5 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData(range)} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(190 18% 90%)" vertical={false} />
                <XAxis dataKey="t" axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "hsl(200 12% 45%)" }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "hsl(200 12% 45%)" }} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid hsl(190 18% 90%)", fontSize: 12 }} />
                <Legend iconType="circle" wrapperStyle={{ fontSize: 12 }} />
                <Line type="monotone" dataKey="hr" name="Heart Rate" stroke="hsl(175 60% 32%)" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="spo2" name="SpO₂" stroke="hsl(205 80% 52%)" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="temp" name="Temp" stroke="hsl(36 92% 50%)" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Recent alerts */}
        <div className="rounded-2xl border border-border bg-card p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-lg font-semibold">Recent Alerts</h2>
            <Link to="/doctor/alerts" className="text-xs font-semibold text-primary hover:underline">View all</Link>
          </div>
          <div className="mt-4 space-y-3">
            {!alerts ? (
              Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-20 rounded-xl" />)
            ) : alerts.length === 0 ? (
              <EmptyState icon={Bell} title="No active alerts" description="All your patients are within normal range." />
            ) : (
              alerts.slice(0, 5).map((a) => <AlertCard key={a.id} alert={a} compact />)
            )}
          </div>
        </div>
      </div>

      {/* Recent patients */}
      <div className="rounded-2xl border border-border bg-card">
        <div className="flex items-center justify-between p-5">
          <h2 className="text-lg font-semibold">Recent Patients</h2>
          <Link to="/doctor/patients" className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline">
            All patients <ArrowRight className="h-3 w-3" />
          </Link>
        </div>
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-y border-border bg-muted/30 text-left text-xs text-muted-foreground">
                <th className="px-5 py-3 font-medium">Patient</th>
                <th className="px-5 py-3 font-medium">Age</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium">Heart Rate</th>
                <th className="px-5 py-3 font-medium">SpO₂</th>
                <th className="px-5 py-3 font-medium">Last Update</th>
                <th className="px-5 py-3 font-medium"></th>
              </tr>
            </thead>
            <tbody>
              {!patients ? (
                Array.from({ length: 5 }).map((_, i) => (
                  <tr key={i} className="border-b border-border"><td colSpan={7} className="px-5 py-4"><Skeleton className="h-8 w-full" /></td></tr>
                ))
              ) : (
                patients.slice(0, 6).map((p) => {
                  const pv = allPatients.find((x) => x.id === p.id);
                  const v = latestVital(p.id);
                  return (
                    <tr key={p.id} className="border-b border-border last:border-0 hover:bg-muted/30">
                      <td className="px-5 py-3">
                        <div className="flex items-center gap-3">
                          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">{p.fullName.charAt(0)}</div>
                          <div>
                            <p className="font-medium text-foreground">{p.fullName}</p>
                            <p className="text-xs text-muted-foreground">{p.id}</p>
                          </div>
                        </div>
                      </td>
                      <td className="px-5 py-3 text-muted-foreground">{p.age}</td>
                      <td className="px-5 py-3"><StatusBadge status={p.status} /></td>
                      <td className="px-5 py-3 tabular-nums">{v?.heartRate || "—"} <span className="text-xs text-muted-foreground">BPM</span></td>
                      <td className="px-5 py-3 tabular-nums">{v?.spo2 || "—"}%</td>
                      <td className="px-5 py-3 text-xs text-muted-foreground">{v ? timeAgo(v.recordedAt) : "—"}</td>
                      <td className="px-5 py-3 text-right">
                        <Link to={`/doctor/patients/${p.id}`} className="text-xs font-semibold text-primary hover:underline">View</Link>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

function latestVital(patientId) {
  const v = allVitals.filter((x) => x.patientId === patientId).sort((a, b) => new Date(a.recordedAt) - new Date(b.recordedAt));
  return v[v.length - 1];
}

function trendData(range) {
  const points = range === "24h" ? 12 : range === "7d" ? 7 : 30;
  const labels = range === "24h"
    ? ["00", "02", "04", "06", "08", "10", "12", "14", "16", "18", "20", "22"]
    : range === "7d"
    ? ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]
    : Array.from({ length: 30 }, (_, i) => `${i + 1}`);
  return labels.map((t, i) => ({
    t,
    hr: 68 + Math.round(Math.sin(i / 2) * 6 + (i % 3)),
    spo2: 96 + (i % 3),
    temp: +(36.6 + Math.sin(i / 3) * 0.3).toFixed(1),
  }));
}