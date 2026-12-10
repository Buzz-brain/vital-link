import React, { useState, useEffect } from "react";
import { FileText, Search } from "lucide-react";
import PageHeader from "@/components/app/PageHeader";
import StatusBadge from "@/components/app/StatusBadge";
import EmptyState, { Skeleton } from "@/components/app/EmptyState";
import { patientService } from "@/api/services";

const PID = "PT-10001";
const fmt = (iso) => new Date(iso).toLocaleString([], { dateStyle: "medium", timeStyle: "short" });

export default function PatientMedicalRecords() {
  const [records, setRecords] = useState(null);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("all");

  useEffect(() => { patientService.getPatientRecords(PID).then(setRecords); }, []);

  const filtered = (records || [])
    .filter((r) => (type === "all" ? true : r.type === type))
    .filter((r) => !search || r.title.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  return (
    <div className="space-y-6">
      <PageHeader title="My Medical Records" subtitle="Your diagnoses, notes, and prescriptions." />

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search records…" className="h-10 w-full rounded-xl border border-input bg-card pl-10 pr-4 text-sm focus:border-primary focus:outline-none" />
        </div>
        <select value={type} onChange={(e) => setType(e.target.value)} className="h-10 rounded-xl border border-input bg-card px-3 text-sm focus:border-primary focus:outline-none">
          <option value="all">All types</option>
          {["Diagnosis", "Medical note", "Prescription", "Test result", "Consultation"].map((t) => <option key={t}>{t}</option>)}
        </select>
      </div>

      {!records ? (
        <div className="space-y-3">{Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-24 rounded-xl" />)}</div>
      ) : filtered.length === 0 ? (
        <EmptyState icon={FileText} title="No records" description="No medical records found." />
      ) : (
        <div className="space-y-3">
          {filtered.map((r) => (
            <div key={r.id} className="rounded-2xl border border-border bg-card p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary"><FileText className="h-5 w-5" /></span>
                  <div><p className="text-sm font-semibold text-foreground">{r.title}</p><p className="text-xs text-muted-foreground">{r.doctorName}</p></div>
                </div>
                <StatusBadge status={r.type} />
              </div>
              {r.content && <p className="mt-3 text-sm text-muted-foreground">{r.content}</p>}
              {r.prescription && <p className="mt-2 rounded-lg bg-muted px-3 py-2 text-xs font-medium text-foreground">💊 {r.prescription}</p>}
              <p className="mt-3 text-xs text-muted-foreground">{fmt(r.createdAt)}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}