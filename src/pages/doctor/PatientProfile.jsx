import React, { useState, useEffect } from "react";
import { useParams, Link } from "react-router-dom";
import { ArrowLeft, HeartPulse, Droplet, Thermometer, Gauge, Cpu, Battery, Wifi, Clock, Activity, FileText, Stethoscope } from "lucide-react";
import { LineChart, Line, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import VitalCard from "@/components/app/VitalCard";
import StatusBadge from "@/components/app/StatusBadge";
import EmptyState, { Skeleton, ErrorState } from "@/components/app/EmptyState";
import { timeAgo } from "@/components/app/AlertCard";
import {
  patientService, alertService, deviceService, medicalRecordService,
} from "@/api/services";

export default function PatientProfile() {
  const { id } = useParams();
  const [patient, setPatient] = useState(null);
  const [vitals, setVitals] = useState(null);
  const [alerts, setAlerts] = useState(null);
  const [device, setDevice] = useState(null);
  const [timeline, setTimeline] = useState(null);
  const [error, setError] = useState(false);

  useEffect(() => {
    setError(false);
    Promise.all([
      patientService.getPatient(id),
      patientService.getPatientVitals(id),
      patientService.getPatientAlerts(id),
      patientService.getPatientDevice(id),
      patientService.getPatientTimeline(id),
    ]).then(([p, v, a, d, t]) => {
      if (!p) setError(true);
      setPatient(p); setVitals(v); setAlerts(a); setDevice(d); setTimeline(t);
    }).catch(() => setError(true));
  }, [id]);

  if (error) return <ErrorState title="Unable to load patient data" description="This patient could not be found." onRetry={() => window.location.reload()} />;
  if (!patient) return <ProfileSkeleton />;

  const latest = vitals?.[vitals.length - 1];
  const chartData = (vitals || []).map((v) => ({
    t: new Date(v.recordedAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    hr: v.heartRate, spo2: v.spo2, temp: v.temperature, sys: v.systolic, dia: v.diastolic,
  }));

  return (
    <div className="space-y-6">
      <Link to="/doctor/patients" className="inline-flex items-center gap-1.5 text-sm font-medium text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> Back to patients
      </Link>

      {/* Patient header */}
      <div className="rounded-2xl border border-border bg-card p-5">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-xl font-semibold text-primary">{patient.fullName.charAt(0)}</div>
            <div>
              <h1 className="text-2xl font-bold tracking-tight">{patient.fullName}</h1>
              <p className="text-sm text-muted-foreground">{patient.gender === "F" ? "Female" : "Male"} • {patient.age} years • {patient.id}</p>
              <div className="mt-2 flex flex-wrap items-center gap-2">
                <StatusBadge status={patient.status} />
                <StatusBadge status={device?.connection === "Connected" ? "Connected" : "Disconnected"} />
                <span className="inline-flex items-center gap-1 rounded-full border border-border px-2.5 py-1 text-xs text-muted-foreground">
                  <Stethoscope className="h-3 w-3" /> {patient.doctorName}
                </span>
              </div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3 text-sm sm:text-right">
            <div><p className="text-xs text-muted-foreground">Phone</p><p className="font-medium">{patient.phone}</p></div>
            <div><p className="text-xs text-muted-foreground">Location</p><p className="font-medium">{patient.city}</p></div>
          </div>
        </div>
        {patient.conditions?.length > 0 && (
          <div className="mt-4 flex flex-wrap gap-2 border-t border-border pt-4">
            {patient.conditions.map((c) => (
              <span key={c} className="rounded-lg bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">{c}</span>
            ))}
          </div>
        )}
      </div>

      {/* Current vitals */}
      <div>
        <h2 className="mb-3 text-lg font-semibold">Current Vitals</h2>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <VitalCard label="Heart Rate" value={latest?.heartRate || "—"} unit="BPM" status={vitalStatus(latest?.heartRate, 60, 100)} icon={HeartPulse} accent updated={latest ? timeAgo(latest.recordedAt) : ""} trend={2.1} />
          <VitalCard label="SpO₂" value={latest?.spo2 || "—"} unit="%" status={vitalStatus(latest?.spo2, 95, 100, true)} icon={Droplet} accent updated={latest ? timeAgo(latest.recordedAt) : ""} trend={-0.4} />
          <VitalCard label="Temperature" value={latest?.temperature || "—"} unit="°C" status={vitalStatus(latest?.temperature, 36.1, 37.5)} icon={Thermometer} accent updated={latest ? timeAgo(latest.recordedAt) : ""} trend={0.3} />
          <VitalCard label="Blood Pressure" value={latest ? `${latest.systolic}/${latest.diastolic}` : "—"} unit="mmHg" status={vitalStatus(latest?.systolic, 90, 130)} icon={Gauge} accent updated={latest ? timeAgo(latest.recordedAt) : ""} trend={1.2} />
        </div>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Vital trends */}
        <div className="lg:col-span-2 rounded-2xl border border-border bg-card p-5">
          <h2 className="text-lg font-semibold">Vital Trends</h2>
          <p className="text-sm text-muted-foreground">Historical readings for this patient</p>
          <div className="mt-4 h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(190 18% 90%)" vertical={false} />
                <XAxis dataKey="t" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "hsl(200 12% 45%)" }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "hsl(200 12% 45%)" }} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid hsl(190 18% 90%)", fontSize: 12 }} />
                <Line type="monotone" dataKey="hr" name="Heart Rate" stroke="hsl(175 60% 32%)" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="spo2" name="SpO₂" stroke="hsl(205 80% 52%)" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="sys" name="Systolic" stroke="hsl(36 92% 50%)" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Device */}
        <div className="rounded-2xl border border-border bg-card p-5">
          <h2 className="text-lg font-semibold">Connected Device</h2>
          {!device ? (
            <EmptyState icon={Cpu} title="No device connected" description="No IoT device is assigned to this patient." />
          ) : (
            <div className="mt-4 space-y-4">
              <div className="flex items-center gap-3 rounded-xl border border-border bg-muted/30 p-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary"><Cpu className="h-5 w-5" /></span>
                <div>
                  <p className="text-sm font-semibold">{device.type}</p>
                  <p className="text-xs text-muted-foreground">{device.id} · {device.model}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm">
                <Stat label="Connection" value={device.connection} icon={Wifi} />
                <Stat label="Battery" value={`${device.battery}%`} icon={Battery} />
                <Stat label="Last Sync" value={device.lastSync} icon={Clock} />
                <Stat label="Status" value={device.status} icon={Activity} />
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground">Sensors</p>
                <div className="mt-2 flex flex-wrap gap-1.5">
                  {device.sensors.map((s) => (
                    <span key={s} className="rounded-lg bg-muted px-2 py-1 text-xs text-muted-foreground">{s}</span>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Health timeline */}
      <div className="rounded-2xl border border-border bg-card p-5">
        <h2 className="text-lg font-semibold">Health Timeline</h2>
        <p className="text-sm text-muted-foreground">Chronological activity for this patient</p>
        <div className="mt-5 space-y-4">
          {!timeline ? (
            Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-12 rounded-xl" />)
          ) : timeline.length === 0 ? (
            <EmptyState icon={Activity} title="No activity yet" description="Readings and notes will appear here." />
          ) : (
            timeline.map((item, i) => (
              <div key={i} className="flex gap-3">
                <div className="flex flex-col items-center">
                  <span className={`flex h-8 w-8 items-center justify-center rounded-full ${item.type === "vital" ? "bg-primary/10 text-primary" : "bg-muted text-muted-foreground"}`}>
                    {item.type === "vital" ? <Activity className="h-4 w-4" /> : <FileText className="h-4 w-4" />}
                  </span>
                  {i < timeline.length - 1 && <span className="mt-1 w-px flex-1 bg-border" />}
                </div>
                <div className="pb-2">
                  <p className="text-sm font-medium text-foreground">{item.label}</p>
                  <p className="text-xs text-muted-foreground">{item.detail}</p>
                  <p className="mt-0.5 text-xs text-muted-foreground">{new Date(item.time).toLocaleString([], { dateStyle: "medium", timeStyle: "short" })}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

function Stat({ label, value, icon: Icon }) {
  return (
    <div className="rounded-xl border border-border bg-muted/30 p-3">
      <div className="flex items-center gap-1.5 text-xs text-muted-foreground"><Icon className="h-3 w-3" /> {label}</div>
      <p className="mt-1 text-sm font-semibold">{value}</p>
    </div>
  );
}

function vitalStatus(val, min, max, upperOnly) {
  if (val == null) return "stable";
  if (upperOnly ? val < min : (val < min || val > max)) return "critical";
  if (upperOnly ? val < min + 2 : (val < min + 3 || val > max - 3)) return "attention";
  return "stable";
}

function ProfileSkeleton() {
  return (
    <div className="space-y-6">
      <Skeleton className="h-5 w-32" />
      <Skeleton className="h-32 rounded-2xl" />
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-36 rounded-2xl" />)}
      </div>
      <Skeleton className="h-80 rounded-2xl" />
    </div>
  );
}