import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { FileText, Plus, Search, X } from "lucide-react";
import PageHeader from "@/components/app/PageHeader";
import StatusBadge from "@/components/app/StatusBadge";
import EmptyState, { Skeleton } from "@/components/app/EmptyState";
import { medicalRecordService } from "@/api/services";

const fmt = (iso) => new Date(iso).toLocaleString([], { dateStyle: "medium", timeStyle: "short" });

export default function DoctorMedicalRecords() {
  const [records, setRecords] = useState(null);
  const [search, setSearch] = useState("");
  const [type, setType] = useState("all");
  const [showForm, setShowForm] = useState(false);
  const [form, setForm] = useState({ patientName: "", type: "Medical note", title: "", content: "" });

  useEffect(() => { medicalRecordService.getRecords().then(setRecords); }, []);

  const filtered = (records || [])
    .filter((r) => (type === "all" ? true : r.type === type))
    .filter((r) => !search || r.patientName.toLowerCase().includes(search.toLowerCase()) || r.title.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.patientName || !form.title) return;
    const rec = await medicalRecordService.addRecord({ ...form, doctorId: "DOC-001", doctorName: "Dr. Chinomso Okafor" });
    setRecords((prev) => [rec, ...(prev || [])]);
    setForm({ patientName: "", type: "Medical note", title: "", content: "" });
    setShowForm(false);
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Medical Records" subtitle="Diagnoses, notes, prescriptions, and test results." action={
        <button onClick={() => setShowForm((s) => !s)} className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
          <Plus className="h-4 w-4" /> New Record
        </button>
      } />

      {showForm && (
        <form onSubmit={submit} className="space-y-4 rounded-2xl border border-border bg-card p-5">
          <div className="flex items-center justify-between">
            <h2 className="text-base font-semibold">New Medical Record</h2>
            <button type="button" onClick={() => setShowForm(false)} className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted"><X className="h-4 w-4" /></button>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label="Patient name"><input value={form.patientName} onChange={(e) => setForm({ ...form, patientName: e.target.value })} className="h-10 w-full rounded-lg border border-input bg-card px-3 text-sm focus:border-primary focus:outline-none" placeholder="e.g. Sarah Johnson" /></Field>
            <Field label="Type">
              <select value={form.type} onChange={(e) => setForm({ ...form, type: e.target.value })} className="h-10 w-full rounded-lg border border-input bg-card px-3 text-sm focus:border-primary focus:outline-none">
                {["Diagnosis", "Medical note", "Prescription", "Test result", "Consultation"].map((t) => <option key={t}>{t}</option>)}
              </select>
            </Field>
          </div>
          <Field label="Title"><input value={form.title} onChange={(e) => setForm({ ...form, title: e.target.value })} className="h-10 w-full rounded-lg border border-input bg-card px-3 text-sm focus:border-primary focus:outline-none" placeholder="e.g. Hypertension follow-up" /></Field>
          <Field label="Content"><textarea value={form.content} onChange={(e) => setForm({ ...form, content: e.target.value })} rows={3} className="w-full rounded-lg border border-input bg-card px-3 py-2 text-sm focus:border-primary focus:outline-none" placeholder="Clinical notes…" /></Field>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={() => setShowForm(false)} className="rounded-xl border border-border px-4 py-2 text-sm font-medium hover:bg-muted">Cancel</button>
            <button type="submit" className="rounded-xl bg-primary px-4 py-2 text-sm font-semibold text-primary-foreground hover:bg-primary/90">Save record</button>
          </div>
        </form>
      )}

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
        <div className="space-y-3">{Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-24 rounded-xl" />)}</div>
      ) : filtered.length === 0 ? (
        <EmptyState icon={FileText} title="No records" description="No medical records match your search." />
      ) : (
        <div className="space-y-3">
          {filtered.map((r) => (
            <div key={r.id} className="rounded-2xl border border-border bg-card p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary"><FileText className="h-5 w-5" /></span>
                  <div>
                    <p className="text-sm font-semibold text-foreground">{r.title}</p>
                    <p className="text-xs text-muted-foreground">{r.patientName} · {r.doctorName}</p>
                  </div>
                </div>
                <StatusBadge status={r.type} />
              </div>
              {r.content && <p className="mt-3 text-sm text-muted-foreground">{r.content}</p>}
              {r.prescription && <p className="mt-2 rounded-lg bg-muted px-3 py-2 text-xs font-medium text-foreground">💊 {r.prescription}</p>}
              <div className="mt-3 flex items-center justify-between text-xs text-muted-foreground">
                <span>{fmt(r.createdAt)}</span>
                <Link to={`/doctor/patients/${r.patientId}`} className="font-semibold text-primary hover:underline">View patient →</Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function Field({ label, children }) {
  return <div><label className="mb-1.5 block text-xs font-medium text-muted-foreground">{label}</label>{children}</div>;
}