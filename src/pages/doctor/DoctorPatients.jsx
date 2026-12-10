import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Search, Users, Filter, ArrowRight } from "lucide-react";
import PageHeader from "@/components/app/PageHeader";
import StatusBadge from "@/components/app/StatusBadge";
import EmptyState, { Skeleton } from "@/components/app/EmptyState";
import { patientService } from "@/api/services";
import { vitals as allVitals } from "@/api/mockData";
import { timeAgo } from "@/components/app/AlertCard";

export default function DoctorPatients() {
  const [patients, setPatients] = useState(null);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");
  const [sort, setSort] = useState("name");

  useEffect(() => {
    patientService.getPatients().then(setPatients);
  }, []);

  const filtered = (patients || [])
    .filter((p) => (status === "all" ? true : p.status === status))
    .filter((p) => !search || p.fullName.toLowerCase().includes(search.toLowerCase()) || p.id.toLowerCase().includes(search))
    .sort((a, b) => {
      if (sort === "name") return a.fullName.localeCompare(b.fullName);
      if (sort === "age") return a.age - b.age;
      if (sort === "status") return rank(a.status) - rank(b.status);
      return 0;
    });

  const latest = (id) => {
    const v = allVitals.filter((x) => x.patientId === id).sort((a, b) => new Date(a.recordedAt) - new Date(b.recordedAt));
    return v[v.length - 1];
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Patients" subtitle="Manage and monitor all patients under your care." />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by name or patient ID…"
            className="h-11 w-full rounded-xl border border-input bg-card pl-10 pr-4 text-sm focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
          />
        </div>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="h-11 rounded-xl border border-input bg-card px-3 text-sm focus:border-primary focus:outline-none">
          <option value="all">All statuses</option>
          <option value="stable">Normal</option>
          <option value="attention">Needs Attention</option>
          <option value="critical">Critical</option>
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)} className="h-11 rounded-xl border border-input bg-card px-3 text-sm focus:border-primary focus:outline-none">
          <option value="name">Sort: Name</option>
          <option value="age">Sort: Age</option>
          <option value="status">Sort: Status</option>
        </select>
      </div>

      <div className="rounded-2xl border border-border bg-card">
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border bg-muted/30 text-left text-xs text-muted-foreground">
                <th className="px-5 py-3 font-medium">Patient</th>
                <th className="px-5 py-3 font-medium">Age</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium">Heart Rate</th>
                <th className="px-5 py-3 font-medium">SpO₂</th>
                <th className="px-5 py-3 font-medium">Last Reading</th>
                <th className="px-5 py-3 font-medium">Assigned Doctor</th>
                <th className="px-5 py-3 font-medium"></th>
              </tr>
            </thead>
            <tbody>
              {!patients ? (
                Array.from({ length: 6 }).map((_, i) => (
                  <tr key={i} className="border-b border-border"><td colSpan={8} className="px-5 py-4"><Skeleton className="h-8 w-full" /></td></tr>
                ))
              ) : filtered.length === 0 ? (
                <tr><td colSpan={8} className="p-0"><div className="m-4"><EmptyState icon={Users} title="No patients found" description="Try adjusting your search or filters." /></div></td></tr>
              ) : (
                filtered.map((p) => {
                  const v = latest(p.id);
                  return (
                    <tr key={p.id} className="border-b border-border last:border-0 hover:bg-muted/30">
                      <td className="px-5 py-3">
                        <Link to={`/doctor/patients/${p.id}`} className="flex items-center gap-3">
                          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">{p.fullName.charAt(0)}</div>
                          <div>
                            <p className="font-medium text-foreground hover:text-primary">{p.fullName}</p>
                            <p className="text-xs text-muted-foreground">{p.id}</p>
                          </div>
                        </Link>
                      </td>
                      <td className="px-5 py-3 text-muted-foreground">{p.age}</td>
                      <td className="px-5 py-3"><StatusBadge status={p.status} /></td>
                      <td className="px-5 py-3 tabular-nums">{v?.heartRate || "—"} <span className="text-xs text-muted-foreground">BPM</span></td>
                      <td className="px-5 py-3 tabular-nums">{v?.spo2 || "—"}%</td>
                      <td className="px-5 py-3 text-xs text-muted-foreground">{v ? timeAgo(v.recordedAt) : "—"}</td>
                      <td className="px-5 py-3 text-xs text-muted-foreground">{p.doctorName}</td>
                      <td className="px-5 py-3 text-right">
                        <Link to={`/doctor/patients/${p.id}`} className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline">
                          View <ArrowRight className="h-3 w-3" />
                        </Link>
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

function rank(s) { return s === "critical" ? 0 : s === "attention" ? 1 : 2; }