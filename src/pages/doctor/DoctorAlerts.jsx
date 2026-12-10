import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import { Bell, CheckCheck, Filter } from "lucide-react";
import PageHeader from "@/components/app/PageHeader";
import AlertCard from "@/components/app/AlertCard";
import StatusBadge from "@/components/app/StatusBadge";
import EmptyState, { Skeleton } from "@/components/app/EmptyState";
import { alertService } from "@/api/services";

export default function DoctorAlerts() {
  const [alerts, setAlerts] = useState(null);
  const [type, setType] = useState("all");
  const [status, setStatus] = useState("all");

  useEffect(() => { alertService.getAlerts().then(setAlerts); }, []);

  const filtered = (alerts || [])
    .filter((a) => (type === "all" ? true : a.type === type))
    .filter((a) => (status === "all" ? true : a.status === status));

  const counts = {
    active: (alerts || []).filter((a) => a.status === "active").length,
    acknowledged: (alerts || []).filter((a) => a.status === "acknowledged").length,
    resolved: (alerts || []).filter((a) => a.status === "resolved").length,
  };

  const acknowledge = (id) => {
    setAlerts((prev) => (prev || []).map((a) => (a.id === id ? { ...a, status: "acknowledged" } : a)));
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Alerts" subtitle="Real-time alerts from patient monitoring devices." />

      <div className="grid grid-cols-3 gap-4">
        <SummaryCard label="Active" value={counts.active} tone="critical" />
        <SummaryCard label="Acknowledged" value={counts.acknowledged} tone="warning" />
        <SummaryCard label="Resolved" value={counts.resolved} tone="healthy" />
      </div>

      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="flex items-center gap-2 text-sm text-muted-foreground"><Filter className="h-4 w-4" /> Filters</div>
        <select value={type} onChange={(e) => setType(e.target.value)} className="h-10 rounded-xl border border-input bg-card px-3 text-sm focus:border-primary focus:outline-none">
          <option value="all">All severities</option>
          <option value="critical">Critical</option>
          <option value="warning">Warning</option>
          <option value="info">Info</option>
        </select>
        <select value={status} onChange={(e) => setStatus(e.target.value)} className="h-10 rounded-xl border border-input bg-card px-3 text-sm focus:border-primary focus:outline-none">
          <option value="all">All statuses</option>
          <option value="active">Active</option>
          <option value="acknowledged">Acknowledged</option>
          <option value="resolved">Resolved</option>
        </select>
      </div>

      {!alerts ? (
        <div className="grid gap-4 md:grid-cols-2">{Array.from({ length: 4 }).map((_, i) => <Skeleton key={i} className="h-28 rounded-xl" />)}</div>
      ) : filtered.length === 0 ? (
        <EmptyState icon={Bell} title="No alerts" description="No alerts match your current filters." />
      ) : (
        <div className="grid gap-4 md:grid-cols-2">
          {filtered.map((a) => (
            <div key={a.id} className="space-y-2">
              <AlertCard alert={a} />
              {a.status === "active" && (
                <button onClick={() => acknowledge(a.id)} className="inline-flex items-center gap-1.5 rounded-lg border border-border bg-card px-3 py-1.5 text-xs font-medium text-foreground hover:bg-muted">
                  <CheckCheck className="h-3.5 w-3.5" /> Acknowledge
                </button>
              )}
              {a.status !== "active" && <div className="px-1"><StatusBadge status={a.status} /></div>}
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function SummaryCard({ label, value, tone }) {
  const cls = { critical: "text-critical", warning: "text-warning", healthy: "text-healthy" }[tone];
  return (
    <div className="rounded-2xl border border-border bg-card p-4">
      <p className="text-xs font-medium text-muted-foreground">{label}</p>
      <p className={`mt-1 text-2xl font-bold tabular-nums ${cls}`}>{value}</p>
    </div>
  );
}