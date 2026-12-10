import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { CalendarDays, Video, Clock, ArrowRight } from "lucide-react";
import PageHeader from "@/components/app/PageHeader";
import StatusBadge from "@/components/app/StatusBadge";
import EmptyState, { Skeleton } from "@/components/app/EmptyState";
import { appointmentService } from "@/api/services";

const fmt = (iso) => new Date(iso).toLocaleString([], { weekday: "short", month: "short", day: "numeric", hour: "2-digit", minute: "2-digit" });

export default function DoctorAppointments() {
  const [appts, setAppts] = useState(null);
  const [status, setStatus] = useState("all");

  useEffect(() => { appointmentService.getAppointments().then(setAppts); }, []);

  const filtered = (appts || [])
    .filter((a) => (status === "all" ? true : a.status === status))
    .sort((a, b) => new Date(b.date) - new Date(a.date));

  return (
    <div className="space-y-6">
      <PageHeader title="Appointments" subtitle="Upcoming and past consultations with your patients." />

      <div className="flex items-center gap-3">
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="h-10 rounded-xl border border-input bg-card px-3 text-sm focus:border-primary focus:outline-none">
          <option value="all">All appointments</option>
          <option value="today">Today</option>
          <option value="upcoming">Upcoming</option>
          <option value="completed">Completed</option>
          <option value="cancelled">Cancelled</option>
        </select>
      </div>

      {!appts ? (
        <div className="space-y-3">{Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-20 rounded-xl" />)}</div>
      ) : filtered.length === 0 ? (
        <EmptyState icon={CalendarDays} title="No appointments" description="There are no appointments matching this filter." />
      ) : (
        <div className="space-y-3">
          {filtered.map((a) => (
            <div key={a.id} className="flex flex-col gap-3 rounded-2xl border border-border bg-card p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 flex-col items-center justify-center rounded-xl bg-primary/10 text-primary">
                  <span className="text-lg font-bold leading-none">{new Date(a.date).getDate()}</span>
                  <span className="text-[10px] uppercase">{new Date(a.date).toLocaleString([], { month: "short" })}</span>
                </div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{a.patientName}</p>
                  <p className="text-xs text-muted-foreground">{a.type}</p>
                  <div className="mt-1 flex items-center gap-3 text-xs text-muted-foreground">
                    <span className="inline-flex items-center gap-1"><Clock className="h-3 w-3" /> {fmt(a.date)}</span>
                    {a.type === "Video consultation" && <span className="inline-flex items-center gap-1 text-primary"><Video className="h-3 w-3" /> Video</span>}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <StatusBadge status={a.status} />
                <Link to={`/doctor/patients/${a.patientId}`} className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline">
                  View <ArrowRight className="h-3 w-3" />
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}