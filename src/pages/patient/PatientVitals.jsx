import React, { useState, useEffect } from "react";
import { Activity, HeartPulse, Droplet, Thermometer, Gauge } from "lucide-react";
import { LineChart, Line, ResponsiveContainer, XAxis, YAxis, Tooltip, CartesianGrid, Legend } from "recharts";
import PageHeader from "@/components/app/PageHeader";
import EmptyState, { Skeleton } from "@/components/app/EmptyState";
import { patientService } from "@/api/services";

const PID = "PT-10001";

export default function PatientVitals() {
  const [vitals, setVitals] = useState(null);
  const [metric, setMetric] = useState("all");

  useEffect(() => { patientService.getPatientVitals(PID).then(setVitals); }, []);

  const data = (vitals || []).map((v) => ({
    t: new Date(v.recordedAt).toLocaleString([], { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" }),
    hr: v.heartRate, spo2: v.spo2, temp: v.temperature, sys: v.systolic, dia: v.diastolic,
  }));

  return (
    <div className="space-y-6">
      <PageHeader title="My Vitals" subtitle="History of your recorded health readings." />

      <div className="flex flex-wrap gap-2">
        {[{ k: "all", l: "All" }, { k: "hr", l: "Heart Rate" }, { k: "spo2", l: "SpO₂" }, { k: "temp", l: "Temperature" }, { k: "bp", l: "Blood Pressure" }].map((m) => (
          <button key={m.k} onClick={() => setMetric(m.k)} className={`rounded-xl px-4 py-2 text-sm font-medium ${metric === m.k ? "bg-primary text-primary-foreground" : "border border-border bg-card text-foreground hover:bg-muted"}`}>{m.l}</button>
        ))}
      </div>

      <div className="rounded-2xl border border-border bg-card p-5">
        <h2 className="text-lg font-semibold">Trends</h2>
        {!vitals ? <Skeleton className="mt-4 h-64 rounded-xl" /> : vitals.length === 0 ? <EmptyState icon={Activity} title="No vitals recorded" /> : (
          <div className="mt-4 h-72">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={data} margin={{ top: 10, right: 10, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="hsl(190 18% 90%)" vertical={false} />
                <XAxis dataKey="t" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: "hsl(200 12% 45%)" }} />
                <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 11, fill: "hsl(200 12% 45%)" }} />
                <Tooltip contentStyle={{ borderRadius: 12, border: "1px solid hsl(190 18% 90%)", fontSize: 12 }} />
                <Legend wrapperStyle={{ fontSize: 12 }} />
                {(metric === "all" || metric === "hr") && <Line type="monotone" dataKey="hr" name="Heart Rate" stroke="hsl(175 60% 32%)" strokeWidth={2} dot={false} />}
                {(metric === "all" || metric === "spo2") && <Line type="monotone" dataKey="spo2" name="SpO₂" stroke="hsl(205 80% 52%)" strokeWidth={2} dot={false} />}
                {(metric === "all" || metric === "temp") && <Line type="monotone" dataKey="temp" name="Temp" stroke="hsl(36 92% 50%)" strokeWidth={2} dot={false} />}
                {(metric === "all" || metric === "bp") && <Line type="monotone" dataKey="sys" name="Systolic" stroke="hsl(0 72% 58%)" strokeWidth={2} dot={false} />}
                {(metric === "all" || metric === "bp") && <Line type="monotone" dataKey="dia" name="Diastolic" stroke="hsl(280 65% 60%)" strokeWidth={2} dot={false} />}
              </LineChart>
            </ResponsiveContainer>
          </div>
        )}
      </div>

      <div className="rounded-2xl border border-border bg-card">
        <h2 className="border-b border-border p-4 text-base font-semibold">Reading History</h2>
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-border bg-muted/30 text-left text-xs text-muted-foreground">
              <th className="px-4 py-2.5 font-medium">Time</th><th className="px-4 py-2.5 font-medium">HR</th><th className="px-4 py-2.5 font-medium">SpO₂</th><th className="px-4 py-2.5 font-medium">Temp</th><th className="px-4 py-2.5 font-medium">BP</th>
            </tr></thead>
            <tbody>
              {!vitals ? <tr><td colSpan={5} className="p-4"><Skeleton className="h-8 w-full" /></td></tr> :
                [...vitals].reverse().map((v) => (
                  <tr key={v.id} className="border-b border-border last:border-0">
                    <td className="px-4 py-2.5 text-xs text-muted-foreground">{new Date(v.recordedAt).toLocaleString([], { dateStyle: "medium", timeStyle: "short" })}</td>
                    <td className="px-4 py-2.5 tabular-nums">{v.heartRate}</td><td className="px-4 py-2.5 tabular-nums">{v.spo2}%</td><td className="px-4 py-2.5 tabular-nums">{v.temperature}°C</td><td className="px-4 py-2.5 tabular-nums">{v.systolic}/{v.diastolic}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}