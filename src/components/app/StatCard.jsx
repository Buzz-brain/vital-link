import React from "react";
import { cn } from "@/lib/utils";

export default function StatCard({ label, value, sublabel, icon: Icon, tone = "primary", trend }) {
  const tones = {
    primary: "bg-primary/10 text-primary",
    healthy: "bg-healthy-soft text-healthy",
    warning: "bg-warning-soft text-warning",
    critical: "bg-critical-soft text-critical",
    info: "bg-info-soft text-info",
  };
  return (
    <div className="rounded-2xl border border-border bg-card p-5">
      <div className="flex items-center justify-between">
        <span className="text-sm font-medium text-muted-foreground">{label}</span>
        {Icon && (
          <span className={cn("flex h-9 w-9 items-center justify-center rounded-xl", tones[tone])}>
            <Icon className="h-4.5 w-4.5" />
          </span>
        )}
      </div>
      <div className="mt-3 flex items-baseline gap-2">
        <span className="text-3xl font-semibold tracking-tight tabular-nums">{value}</span>
        {trend && <span className="text-xs font-medium text-muted-foreground">{trend}</span>}
      </div>
      {sublabel && <p className="mt-1 text-xs text-muted-foreground">{sublabel}</p>}
    </div>
  );
}