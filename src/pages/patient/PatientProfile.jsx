import React, { useState, useEffect } from "react";
import { User, Mail, Phone, MapPin, Calendar, Heart, Save } from "lucide-react";
import PageHeader from "@/components/app/PageHeader";
import StatusBadge from "@/components/app/StatusBadge";
import { Skeleton } from "@/components/app/EmptyState";
import { patientService } from "@/api/services";
import { useRoleAuth } from "@/lib/RoleAuthContext";

const PID = "PT-10001";

export default function PatientProfile() {
  const { session } = useRoleAuth();
  const [patient, setPatient] = useState(null);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({});

  useEffect(() => { patientService.getPatient(PID).then((p) => { setPatient(p); setForm({ phone: p?.phone || "", email: p?.email || "", city: p?.city || "", address: p?.address || "" }); }); }, []);

  if (!patient) return <Skeleton className="h-96 rounded-2xl" />;

  return (
    <div className="space-y-6">
      <PageHeader title="My Profile" subtitle="Your personal and medical information." action={
        <button onClick={() => setEditing((e) => !e)} className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90">
          {editing ? <><Save className="h-4 w-4" /> Save</> : "Edit Profile"}
        </button>
      } />

      <div className="grid gap-6 lg:grid-cols-3">
        <div className="rounded-2xl border border-border bg-card p-6 text-center">
          <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-primary/10 text-2xl font-semibold text-primary">{patient.fullName.charAt(0)}</div>
          <h2 className="mt-4 text-lg font-bold">{patient.fullName}</h2>
          <p className="text-sm text-muted-foreground">{patient.id}</p>
          <div className="mt-3 flex justify-center"><StatusBadge status={patient.status} /></div>
          <div className="mt-4 border-t border-border pt-4 text-left text-sm">
            <Row icon={Calendar} label="Date of Birth" value={patient.dateOfBirth} />
            <Row icon={User} label="Gender" value={patient.gender === "F" ? "Female" : "Male"} />
            <Row icon={Heart} label="Age" value={`${patient.age} years`} />
          </div>
        </div>

        <div className="lg:col-span-2 rounded-2xl border border-border bg-card p-6">
          <h3 className="text-base font-semibold">Contact Information</h3>
          <div className="mt-4 grid gap-4 sm:grid-cols-2">
            <Field icon={Phone} label="Phone" value={form.phone} editing={editing} onChange={(v) => setForm({ ...form, phone: v })} />
            <Field icon={Mail} label="Email" value={form.email} editing={editing} onChange={(v) => setForm({ ...form, email: v })} />
            <Field icon={MapPin} label="City" value={form.city} editing={editing} onChange={(v) => setForm({ ...form, city: v })} />
            <Field icon={MapPin} label="Address" value={form.address} editing={editing} onChange={(v) => setForm({ ...form, address: v })} />
          </div>
          <div className="mt-6 border-t border-border pt-4">
            <h3 className="text-base font-semibold">Medical Information</h3>
            <div className="mt-3">
              <p className="text-xs font-medium text-muted-foreground">Assigned Doctor</p>
              <p className="mt-1 text-sm font-medium">{patient.doctorName}</p>
            </div>
            <div className="mt-3">
              <p className="text-xs font-medium text-muted-foreground">Conditions</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {patient.conditions?.map((c) => <span key={c} className="rounded-lg bg-muted px-2.5 py-1 text-xs font-medium text-muted-foreground">{c}</span>)}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Row({ icon: Icon, label, value }) {
  return <div className="flex items-center justify-between py-1.5"><span className="inline-flex items-center gap-2 text-xs text-muted-foreground"><Icon className="h-3.5 w-3.5" /> {label}</span><span className="text-sm font-medium">{value}</span></div>;
}

function Field({ icon: Icon, label, value, editing, onChange }) {
  return (
    <div>
      <label className="mb-1.5 flex items-center gap-1.5 text-xs font-medium text-muted-foreground"><Icon className="h-3.5 w-3.5" /> {label}</label>
      {editing ? <input value={value} onChange={(e) => onChange(e.target.value)} className="h-10 w-full rounded-lg border border-input bg-card px-3 text-sm focus:border-primary focus:outline-none" /> : <p className="text-sm font-medium">{value}</p>}
    </div>
  );
}