import React from "react";
import { AlertTriangle, AlertCircle, Info, Clock } from "lucide-react";
import { cn } from "@/lib/utils";
import { Link } from "react-router-dom";
import StatusBadge from "./StatusBadge";

const cfg = {
  critical: { icon: AlertCircle, ring: "border-critical", bg: "bg-critical-soft", text: "text-critical" },
  warning: { icon: AlertTriangle, ring: "border-warning", bg: "bg-warning-soft", text: "text-warning" },
  info: { icon: Info, ring: "border-info", bg: "bg-info-soft", text: "text-info" },
};

export default function AlertCard({ alert, compact }) {
  const c = cfg[alert.type] || cfg.info;
  const Icon = c.icon;
  return (
    <div className={cn("rounded-xl border bg-card p-4 transition-shadow hover:shadow-sm", c.ring)}>
      <div className="flex items-start gap-3">
        <span className={cn("flex h-9 w-9 shrink-0 items-center justify-center rounded-lg", c.bg, c.text)}>
          <Icon className="h-4.5 w-4.5" />
        </span>
        <div className="min-w-0 flex-1">
          <div className="flex items-center justify-between gap-2">
            <p className="truncate text-sm font-semibold text-foreground">{alert.category}</p>
            <StatusBadge status={alert.type} />
          </div>
          <p className="mt-0.5 text-sm text-muted-foreground">{alert.message}</p>
          <div className="mt-2 flex items-center justify-between">
            <span className="text-xs font-medium text-foreground">{alert.patientName}</span>
            <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
              <Clock className="h-3 w-3" />
              {timeAgo(alert.createdAt)}
            </span>
          </div>
          {!compact && (
            <Link to={`/doctor/patients/${alert.patientId}`} className="mt-3 inline-flex text-xs font-semibold text-primary hover:underline">
              View patient →
            </Link>
          )}
        </div>
      </div>
    </div>
  );
}

export function timeAgo(iso) {
  const diff = (Date.now() - new Date(iso).getTime()) / 1000;
  if (diff < 60) return "just now";
  if (diff < 3600) return `${Math.floor(diff / 60)} min ago`;
  if (diff < 86400) return `${Math.floor(diff / 3600)} hr ago`;
  return `${Math.floor(diff / 86400)} days ago`;
}