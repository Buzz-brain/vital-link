import React from "react";
import { cn } from "@/lib/utils";

const map = {
  stable: { label: "Normal", tone: "healthy", dot: "bg-healthy" },
  healthy: { label: "Healthy", tone: "healthy", dot: "bg-healthy" },
  online: { label: "Online", tone: "healthy", dot: "bg-healthy" },
  Connected: { label: "Connected", tone: "healthy", dot: "bg-healthy" },
  attention: { label: "Needs Attention", tone: "warning", dot: "bg-warning" },
  warning: { label: "Warning", tone: "warning", dot: "bg-warning" },
  medium: { label: "Medium Risk", tone: "warning", dot: "bg-warning" },
  critical: { label: "Critical", tone: "critical", dot: "bg-critical" },
  high: { label: "High Risk", tone: "critical", dot: "bg-critical" },
  low: { label: "Low Risk", tone: "healthy", dot: "bg-healthy" },
  info: { label: "Informational", tone: "info", dot: "bg-info" },
  Disconnected: { label: "Disconnected", tone: "critical", dot: "bg-critical" },
  Offline: { label: "Offline", tone: "critical", dot: "bg-critical" },
};

export default function StatusBadge({ status, label, className }) {
  const cfg = map[status] || { label: status, tone: "muted", dot: "bg-muted-foreground" };
  const tones = {
    healthy: "bg-healthy-soft text-healthy border-healthy",
    warning: "bg-warning-soft text-warning border-warning",
    critical: "bg-critical-soft text-critical border-critical",
    info: "bg-info-soft text-info border-info",
    muted: "bg-muted text-muted-foreground border-border",
  };
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-medium", tones[cfg.tone], className)}>
      <span className={cn("h-1.5 w-1.5 rounded-full", cfg.dot)} />
      {label || cfg.label}
    </span>
  );
}