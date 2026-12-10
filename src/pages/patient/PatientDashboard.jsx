import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { HeartPulse, Droplet, Thermometer, Gauge, CalendarDays, Bell, MessageSquare, Activity, ArrowRight } from "lucide-react";
import { LineChart, Line, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";
import PageHeader from "@/components/app/PageHeader";
import VitalCard from "@/components/app/VitalCard";
import StatusBadge from "@/components/app/StatusBadge";
import AlertCard, { timeAgo } from "@/components/app/AlertCard";
import EmptyState, { Skeleton } from "@/components/app/EmptyState";
import { patientService, alertService, appointmentService, messageService } from "@/api/services";

const PID = "PT-10001";

export default function PatientDashboard() {
  const [data, setData] = useState(null);
  useEffect(() => {
    Promise.all([
      patientService.getPatient(PID), patientService.getPatientVitals(PID),
      patientService.getPatientAlerts(PID), patientService.getPatientAppointments(PID),
      messageService.getConversation(PID),
    ]).then(([p, v, a, ap, m]) => setData({ p, v, a, ap, m }));
  }, []);

  if (!data) return <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-36 rounded-2xl" />)}</div>;
  const { p, v, a, ap, m } = data;
  const latest = v[v.length - 1];
  const nextAppt = ap.find((x) => x.status === "upcoming" || x.status === "today");
  const chartData = v.map((x) => ({ t: new Date(x.recordedAt).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }), hr: x.heartRate, spo2: x.spo2 }));

  return (
    <div className="space-y-6">
      <PageHeader title={`Welcome, ${p.firstName}`} subtitle="Here's your health overview for today." />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <VitalCard label="Heart Rate" value={latest?.heartRate || "—"} unit="BPM" status={hrStatus(latest?.heartRate)} icon={HeartPulse} accent updated={latest ? timeAgo(latest.recordedAt) : ""} trend={1.2} />
        <VitalCard label="SpO₂" value={latest?.spo2 || "—"} unit="%" status={spo2Status(latest?.spo2)} icon={Droplet} accent updated={latest ? timeAgo(latest.recordedAt) : ""} trend={-0.3} />
        <VitalCard label="Temperature" value={latest?.temperature || "—"} unit="°C" status={tempStatus(latest?.temperature)} icon={Thermometer} accent updated={latest ? timeAgo(latest.recordedAt) : ""} trend={0.1} />
        <VitalCard label="Blood Pressure" value={latest ? `${latest.systolic}/${latest.diastolic}` : "—"} unit="mmHg" status={bpStatus(latest?.systolic)} icon={Gauge} accent updated={latest ? timeAgo(latest.recordedAt) : ""} trend={0.8} />
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2 rounded-2xl border border-border bg-card p-5">
          <h2 className="text-lg font-semibold">Vital Trends</h2>
          <div className="mt-4 h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={chartData} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(190 18% 90%)" vertical={false} />
                <XAxis dataKey="t" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "hsl(200 12% 45%)" }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "hsl(200 12% 45%)" }} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid hsl(190 18% 90%)", fontSize: 12 }} />
                <Line type="monotone" dataKey="hr" name="Heart Rate" stroke="hsl(175 60% 32%)" strokeWidth={2} dot={false} />
                <Line type="monotone" dataKey="spo2" name="SpO₂" stroke="hsl(205 80% 52%)" strokeWidth={2} dot={false} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>

        <div className="space-y-4">
          <div className="rounded-2xl border border-border bg-card p-5">
            <div className="flex items-center gap-2"><CalendarDays className="h-4 w-4 text-primary" /><h2 className="text-sm font-semibold">Next Appointment</h2></div>
            {nextAppt ? (
              <div className="mt-3">
                <p className="text-sm font-medium">{nextAppt.type}</p>
                <p className="text-xs text-muted-foreground">{new Date(nextAppt.date).toLocaleString([], { dateStyle: "medium", timeStyle: "short" })}</p>
                <p className="mt-1 text-xs text-muted-foreground">with {nextAppt.doctorName}</p>
                <Link to="/patient/appointments" className="mt-3 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline">View <ArrowRight className="h-3 w-3" /></Link>
              </div>
            ) : <p className="mt-3 text-sm text-muted-foreground">No upcoming appointments.</p>}
          </div>
          <div className="rounded-2xl border border-border bg-card p-5">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2"><Bell className="h-4 w-4 text-primary" /><h2 className="text-sm font-semibold">Recent Alerts</h2></div>
              <Link to="/patient/messages" className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"><MessageSquare className="h-3 w-3" /> {m?.unread || 0}</Link>
            </div>
            <div className="mt-3 space-y-2">
              {a.slice(0, 2).map((al) => <AlertCard key={al.id} alert={al} compact />)}
              {a.length === 0 && <p className="text-sm text-muted-foreground">No alerts. You're doing great!</p>}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const hrStatus = (v) => (v == null ? "stable" : v < 50 || v > 110 ? "critical" : v < 60 || v > 100 ? "attention" : "stable");
const spo2Status = (v) => (v == null ? "stable" : v < 90 ? "critical" : v < 95 ? "attention" : "stable");
const tempStatus = (v) => (v == null ? "stable" : v >= 38 ? "critical" : v >= 37.5 ? "attention" : "stable");
const bpStatus = (v) => (v == null ? "stable" : v >= 150 ? "critical" : v >= 130 ? "attention" : "stable");