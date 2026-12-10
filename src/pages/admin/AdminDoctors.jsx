import React, { useState, useEffect } from "react";
import { Search, Stethoscope, Mail, Phone } from "lucide-react";
import PageHeader from "@/components/app/PageHeader";
import StatusBadge from "@/components/app/StatusBadge";
import EmptyState, { Skeleton } from "@/components/app/EmptyState";
import { doctorService } from "@/api/services";

export default function AdminDoctors() {
  const [doctors, setDoctors] = useState(null);
  const [search, setSearch] = useState("");
  useEffect(() => { doctorService.getDoctors().then(setDoctors); }, []);

  const filtered = (doctors || []).filter((d) => !search || `${d.firstName} ${d.lastName}`.toLowerCase().includes(search.toLowerCase()) || d.specialty.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <PageHeader title="Doctors" subtitle="Manage physicians on the platform." />
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by name or specialty…" className="h-10 w-full rounded-xl border border-input bg-card pl-10 pr-4 text-sm focus:border-primary focus:outline-none" />
      </div>
      {!doctors ? (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{Array.from({ length: 6 }).map((_, i) => <Skeleton key={i} className="h-48 rounded-2xl" />)}</div>
      ) : filtered.length === 0 ? (
        <EmptyState icon={Stethoscope} title="No doctors found" />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((d) => (
            <div key={d.id} className="rounded-2xl border border-border bg-card p-5">
              <div className="flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">{d.firstName.charAt(0)}{d.lastName.charAt(0)}</div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold">{d.title} {d.firstName} {d.lastName}</p>
                  <p className="truncate text-xs text-muted-foreground">{d.specialty}</p>
                </div>
                <StatusBadge status={d.status === "online" ? "online" : d.status === "away" ? "attention" : "Offline"} />
              </div>
              <div className="mt-4 space-y-1.5 border-t border-border pt-3 text-xs text-muted-foreground">
                <p className="flex items-center gap-1.5"><Mail className="h-3 w-3" /> {d.email}</p>
                <p className="flex items-center gap-1.5"><Phone className="h-3 w-3" /> {d.phone}</p>
              </div>
              <div className="mt-3 flex items-center justify-between rounded-xl bg-muted/30 px-3 py-2">
                <span className="text-xs text-muted-foreground">Patients monitored</span>
                <span className="text-sm font-bold tabular-nums text-primary">{d.patientsMonitored}</span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}