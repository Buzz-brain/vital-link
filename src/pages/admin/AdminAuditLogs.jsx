import React, { useState, useEffect } from "react";
import { ShieldCheck, Search } from "lucide-react";
import PageHeader from "@/components/app/PageHeader";
import EmptyState, { Skeleton } from "@/components/app/EmptyState";
import { auditService } from "@/api/services";

const fmt = (iso) => new Date(iso).toLocaleString([], { dateStyle: "medium", timeStyle: "short" });

export default function AdminAuditLogs() {
  const [logs, setLogs] = useState(null);
  const [search, setSearch] = useState("");
  useEffect(() => { auditService.getLogs().then(setLogs); }, []);

  const filtered = (logs || []).filter((l) => !search || l.actor.toLowerCase().includes(search.toLowerCase()) || l.action.toLowerCase().includes(search.toLowerCase()) || l.target.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="space-y-6">
      <PageHeader title="Audit Logs" subtitle="Security and activity audit trail." />
      <div className="relative">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search by actor, action, or target…" className="h-10 w-full rounded-xl border border-input bg-card pl-10 pr-4 text-sm focus:border-primary focus:outline-none" />
      </div>
      <div className="rounded-2xl border border-border bg-card overflow-x-auto scrollbar-thin">
        <table className="w-full text-sm">
          <thead><tr className="border-b border-border bg-muted/30 text-left text-xs text-muted-foreground">
            <th className="px-5 py-3 font-medium">Time</th><th className="px-5 py-3 font-medium">Actor</th><th className="px-5 py-3 font-medium">Action</th><th className="px-5 py-3 font-medium">Target</th><th className="px-5 py-3 font-medium">IP Address</th>
          </tr></thead>
          <tbody>
            {!logs ? Array.from({ length: 8 }).map((_, i) => <tr key={i}><td colSpan={5} className="px-5 py-4"><Skeleton className="h-8 w-full" /></td></tr>) :
              filtered.length === 0 ? <tr><td colSpan={5} className="p-0"><div className="m-4"><EmptyState icon={ShieldCheck} title="No logs found" /></div></td></tr> :
              filtered.map((l) => (
                <tr key={l.id} className="border-b border-border last:border-0 hover:bg-muted/30">
                  <td className="px-5 py-3 text-xs text-muted-foreground">{fmt(l.createdAt)}</td>
                  <td className="px-5 py-3 font-medium">{l.actor}</td>
                  <td className="px-5 py-3"><span className="rounded-lg bg-primary/10 px-2 py-0.5 text-xs font-medium text-primary">{l.action}</span></td>
                  <td className="px-5 py-3 text-xs text-muted-foreground">{l.target}</td>
                  <td className="px-5 py-3 font-mono text-xs text-muted-foreground">{l.ip}</td>
                </tr>
              ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}