import React, { useState, useEffect } from "react";
import { Search, Users } from "lucide-react";
import PageHeader from "@/components/app/PageHeader";
import StatusBadge from "@/components/app/StatusBadge";
import EmptyState, { Skeleton } from "@/components/app/EmptyState";
import { patientService } from "@/api/services";

export default function AdminPatients() {
  const [patients, setPatients] = useState(null);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("all");

  useEffect(() => { patientService.getPatients().then(setPatients); }, []);

  const filtered = (patients || [])
    .filter((p) => (status === "all" ? true : p.status === status))
    .filter((p) => !search || p.fullName.toLowerCase().includes(search.toLowerCase()) || p.id.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <PageHeader title="All Patients" subtitle="Manage every patient on the platform." />
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search patients…" className="h-10 w-full rounded-xl border border-input bg-card pl-10 pr-4 text-sm focus:border-primary focus:outline-none" />
        </div>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="h-10 rounded-xl border border-input bg-card px-3 text-sm focus:border-primary focus:outline-none">
          <option value="all">All statuses</option><option value="stable">Normal</option><option value="attention">Needs Attention</option><option value="critical">Critical</option>
        </select>
      </div>
      <div className="rounded-2xl border border-border bg-card">
        <div className="overflow-x-auto scrollbar-thin">
          <table className="w-full text-sm">
            <thead><tr className="border-b border-border bg-muted/30 text-left text-xs text-muted-foreground">
              <th className="px-5 py-3 font-medium">Patient</th><th className="px-5 py-3 font-medium">Age</th><th className="px-5 py-3 font-medium">Status</th><th className="px-5 py-3 font-medium">Doctor</th><th className="px-5 py-3 font-medium">Device</th><th className="px-5 py-3 font-medium">Location</th>
            </tr></thead>
            <tbody>
              {!patients ? Array.from({ length: 6 }).map((_, i) => <tr key={i}><td colSpan={6} className="px-5 py-4"><Skeleton className="h-8 w-full" /></td></tr>) :
                filtered.length === 0 ? <tr><td colSpan={6} className="p-0"><div className="m-4"><EmptyState icon={Users} title="No patients found" /></div></td></tr> :
                filtered.map((p) => (
                  <tr key={p.id} className="border-b border-border last:border-0 hover:bg-muted/30">
                    <td className="px-5 py-3"><div className="flex items-center gap-3"><div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">{p.fullName.charAt(0)}</div><div><p className="font-medium">{p.fullName}</p><p className="text-xs text-muted-foreground">{p.id}</p></div></div></td>
                    <td className="px-5 py-3 text-muted-foreground">{p.age}</td>
                    <td className="px-5 py-3"><StatusBadge status={p.status} /></td>
                    <td className="px-5 py-3 text-xs text-muted-foreground">{p.doctorName}</td>
                    <td className="px-5 py-3 text-xs text-muted-foreground">{p.deviceId}</td>
                    <td className="px-5 py-3 text-xs text-muted-foreground">{p.city}</td>
                  </tr>
                ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}