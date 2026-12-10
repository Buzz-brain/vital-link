import React, { useState, useEffect } from "react";
import { CalendarDays, Clock, Video } from "lucide-react";
import PageHeader from "@/components/app/PageHeader";
import StatusBadge from "@/components/app/StatusBadge";
import EmptyState, { Skeleton } from "@/components/app/EmptyState";
import { patientService } from "@/api/services";

const PID = "PT-10001";
const fmt = (iso) => new Date(iso).toLocaleString([], { weekday: "long", month: "long", day: "numeric", hour: "2-digit", minute: "2-digit" });

export default function PatientAppointments() {
  const [appts, setAppts] = useState(null);
  useEffect(() => { patientService.getPatientAppointments(PID).then(setAppts); }, []);

  const sorted = [...(appts || [])].sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div className="space-y-6">
      <PageHeader title="My Appointments" subtitle="Your scheduled and past consultations." />
      {!appts ? (
        <div className="space-y-3">{Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-24 rounded-xl" />)}</div>
      ) : sorted.length === 0 ? (
        <EmptyState icon={CalendarDays} title="No appointments" description="You have no appointments scheduled." />
      ) : (
        <div className="space-y-3">
          {sorted.map((a) => (
            <div key={a.id} className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 flex-col items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <span className="text-lg font-bold leading-none">{new Date(a.date).getDate()}</span>
                  <span className="text-[10px] uppercase">{new Date(a.date).toLocaleString([], { month: "short" })}</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{a.type}</p>
                  <p className="text-xs text-muted-foreground">{a.reason}</p>
                  <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" /> {fmt(a.date)}</span>
                    {a.type === "Video consultation" && <span className="inline-flex items-center gap-1 text-primary"><Video className="h-3 w-3" /> Video</span>}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <span className="text-xs text-muted-foreground">{a.doctorName}</span>
                <StatusBadge status={a.status} />
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}