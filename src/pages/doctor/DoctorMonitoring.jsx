import React, { useState, useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { Activity, HeartPulse, Droplet, Thermometer, Gauge, Radio, Maximize2 } from "lucide-react";
import PageHeader from "@/components/app/PageHeader";
import StatusBadge from "@/components/app/StatusBadge";
import EmptyState, { Skeleton } from "@/components/app/EmptyState";
import { patientService } from "@/api/services";
import { vitals as allVitals } from "@/api/mockData";
import { timeAgo } from "@/components/app/AlertCard";

export default function DoctorMonitoring() {
  const [patients, setPatients] = useState(null);
  const [live, setLive] = useState({});
  const [expanded, setExpanded] = useState(null);
  const timers = useRef({});

  useEffect(() => {
    patientService.getPatients().then((list) => {
      setPatients(list);
      const init = {};
      list.forEach((p) => {
        const v = allVitals.filter((x) => x.patientId === p.id).sort((a, b) => new Date(a.recordedAt) - new Date(b.recordedAt));
        init[p.id] = v[v.length - 1] || null;
      });
      setLive(init);
    });
    return () => Object.values(timers.current).forEach(clearInterval);
  }, []);

  // Simulate live vital updates
  useEffect(() => {
    if (!patients) return;
    patients.forEach((p) => {
      timers.current[p.id] = setInterval(() => {
        setLive((prev) => {
          const cur = prev[p.id];
          if (!cur) return prev;
          return { ...prev, [p.id]: { ...cur, heartRate: clamp(cur.heartRate + jitter(4), 45, 140), spo2: clamp(cur.spo2 + jitter(1), 85, 100), temperature: +(cur.temperature + jitter(0.2)).toFixed(1), systolic: clamp(cur.systolic + jitter(3), 90, 180), diastolic: clamp(cur.diastolic + jitter(2), 60, 110), recordedAt: new Date().toISOString() } };
        });
      }, 3000 + Math.random() * 2000);
    });
    return () => Object.values(timers.current).forEach(clearInterval);
  }, [patients]);

  if (!patients) return <div className="space-y-4">{Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-32 rounded-2xl" />)}</div>;

  const monitored = patients.filter((p) => live[p.id]);
  const critical = monitored.filter((p) => p.status === "critical");
  const attention = monitored.filter((p) => p.status === "attention");

  return (
    <div className="space-y-6">
      <PageHeader title="Live Monitoring" subtitle="Real-time vital signs from connected patient devices." action={
        <span className="inline-flex items-center gap-2 rounded-full bg-healthy-soft px-3 py-1.5 text-xs font-semibold text-healthy">
          <span className="relative flex h-2 w-2"><span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-healthy opacity-75" /><span className="relative inline-flex h-2 w-2 rounded-full bg-healthy" /></span>
          Live
        </span>
      } />

      <div className="grid grid-cols-3 gap-4">
        <Summary label="Monitored" value={monitored.length} />
        <Summary label="Needs Attention" value={attention.length} tone="warning" />
        <Summary label="Critical" value={critical.length} tone="critical" />
      </div>

      {monitored.length === 0 ? (
        <EmptyState icon={Radio} title="No live data" description="No patients are currently being monitored." />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {monitored.map((p) => {
            const v = live[p.id];
            return <MonitorCard key={p.id} patient={p} vital={v} expanded={expanded === p.id} onToggle={() => setExpanded(expanded === p.id ? null : p.id)} />;
          })}
        </div>
      )}
    </div>
  );
}

function MonitorCard({ patient, vital, expanded, onToggle }) {
  if (!vital) return null;
  return (
    <div className={`rounded-2xl border bg-card p-4 transition-shadow ${patient.status === "critical" ? "border-critical/40" : patient.status === "attention" ? "border-warning/40" : "border-border"}`}>
      <div className="flex items-center justify-between">
        <Link to={`/doctor/patients/${patient.id}`} className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">{patient.fullName.charAt(0)}</div>
          <div>
            <p className="text-sm font-semibold text-foreground hover:text-primary">{patient.fullName}</p>
            <p className="text-xs text-muted-foreground">{patient.id}</p>
          </div>
        </Link>
        <StatusBadge status={patient.status} />
      </div>
      <div className="mt-4 grid grid-cols-2 gap-3">
        <Metric icon={HeartPulse} label="HR" value={vital.heartRate} unit="BPM" status={hrStatus(vital.heartRate)} />
        <Metric icon={Droplet} label="SpO₂" value={vital.spo2} unit="%" status={spo2Status(vital.spo2)} />
        <Metric icon={Thermometer} label="Temp" value={vital.temperature} unit="°C" status={tempStatus(vital.temperature)} />
        <Metric icon={Gauge} label="BP" value={`${vital.systolic}/${vital.diastolic}`} unit="mmHg" status={bpStatus(vital.systolic)} />
      </div>
      <div className="mt-3 flex items-center justify-between border-t border-border pt-3">
        <span className="inline-flex items-center gap-1 text-xs text-muted-foreground"><Activity className="h-3 w-3" /> {timeAgo(vital.recordedAt)}</span>
        <button onClick={onToggle} className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline">
          {expanded ? "Hide" : "Detail"} <Maximize2 className="h-3 w-3" />
        </button>
      </div>
      {expanded && (
        <div className="mt-3 space-y-1.5 rounded-xl bg-muted/30 p-3 text-xs text-muted-foreground">
          <Row k="Device" v={patient.deviceId} />
          <Row k="Conditions" v={patient.conditions?.join(", ") || "—"} />
          <Row k="Doctor" v={patient.doctorName} />
        </div>
      )}
    </div>
  );
}

function Metric({ icon: Icon, label, value, unit, status }) {
  const tone = { stable: "text-healthy", attention: "text-warning", critical: "text-critical" }[status];
  return (
    <div className="rounded-xl bg-muted/30 p-2.5">
      <div className="flex items-center gap-1.5 text-xs text-muted-foreground"><Icon className="h-3.5 w-3.5" /> {label}</div>
      <p className={`mt-1 text-lg font-bold tabular-nums ${tone}`}>{value}<span className="ml-1 text-xs font-normal text-muted-foreground">{unit}</span></p>
    </div>
  );
}

function Row({ k, v }) { return <div className="flex justify-between"><span>{k}</span><span className="font-medium text-foreground">{v}</span></div>; }
function Summary({ label, value, tone }) {
  const cls = { healthy: "text-healthy", warning: "text-warning", critical: "text-critical" }[tone] || "text-foreground";
  return <div className="rounded-2xl border border-border bg-card p-4"><p className="text-xs font-medium text-muted-foreground">{label}</p><p className={`mt-1 text-2xl font-bold tabular-nums ${cls}`}>{value}</p></div>;
}

const jitter = (n) => (Math.random() - 0.5) * 2 * n;
const clamp = (n, min, max) => Math.round(Math.max(min, Math.min(max, n)));
const hrStatus = (v) => (v < 50 || v > 110 ? "critical" : v < 60 || v > 100 ? "attention" : "stable");
const spo2Status = (v) => (v < 90 ? "critical" : v < 95 ? "attention" : "stable");
const tempStatus = (v) => (v >= 38 ? "critical" : v >= 37.5 ? "attention" : "stable");
const bpStatus = (v) => (v >= 150 ? "critical" : v >= 130 ? "attention" : "stable");