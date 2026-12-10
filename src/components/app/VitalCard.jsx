import React from "react";
import { TrendingUp, TrendingDown, Minus } from "lucide-react";
import { cn } from "@/lib/utils";

export default function VitalCard({ label, value, unit, status = "stable", trend, updated, icon: Icon, accent }) {
  const tone = {
    stable: "text-healthy",
    attention: "text-warning",
    critical: "text-critical",
  }[status] || "text-healthy";
  const TrendIcon = trend > 0 ? TrendingUp : trend < 0 ? TrendingDown : Minus;
  return (
    <div className="group rounded-2xl border border-border bg-card p-5 transition-shadow hover:shadow-sm">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-2 text-muted-foreground">
          {Icon && <Icon className={cn("h-4 w-4", accent && tone)} />}
          <span className="text-sm font-medium">{label}</span>
        </div>
        {typeof trend === "number" && (
          <span className={cn("inline-flex items-center gap-1 text-xs font-medium", trend > 0 ? "text-critical" : trend < 0 ? "text-healthy" : "text-muted-foreground")}>
            <TrendIcon className="h-3 w-3" />
            {Math.abs(trend).toFixed(1)}%
          </span>
        )}
      </div>
      <div className="mt-3 flex items-baseline gap-1.5">
        <span className="text-3xl font-semibold tracking-tight text-foreground tabular-nums">{value}</span>
        <span className="text-sm font-medium text-muted-foreground">{unit}</span>
      </div>
      <div className="mt-2 flex items-center justify-between">
        <StatusPill status={status} />
        {updated && <span className="text-xs text-muted-foreground">{updated}</span>}
      </div>
    </div>
  );
}

function StatusPill({ status }) {
  const cfg = {
    stable: { label: "Normal", cls: "bg-healthy-soft text-healthy" },
    attention: { label: "Attention", cls: "bg-warning-soft text-warning" },
    critical: { label: "Critical", cls: "bg-critical-soft text-critical" },
  }[status] || { label: "Normal", cls: "bg-healthy-soft text-healthy" };
  return <span className={cn("rounded-full px-2 py-0.5 text-xs font-medium", cfg.cls)}>{cfg.label}</span>;
}