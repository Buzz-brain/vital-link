import React, { useState } from "react";
import { Search, Bell, Menu, ChevronDown, ShieldCheck } from "lucide-react";
import { useRoleAuth } from "@/lib/RoleAuthContext";
import { alerts as allAlerts } from "@/api/mockData";

export default function Topbar({ onMobileMenu }) {
  const { session } = useRoleAuth();
  const [notifOpen, setNotifOpen] = useState(false);
  const active = allAlerts.filter((a) => a.status === "active").slice(0, 5);

  return (
    <header className="sticky top-0 z-20 flex h-16 items-center gap-3 border-b border-border bg-background/80 px-4 backdrop-blur-md lg:px-6">
      <button onClick={onMobileMenu} className="rounded-lg p-2 text-muted-foreground hover:bg-muted lg:hidden">
        <Menu className="h-5 w-5" />
      </button>

      <div className="relative hidden flex-1 max-w-md sm:block">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
        <input
          placeholder="Search patients, devices, alerts…"
          className="h-10 w-full rounded-xl border border-input bg-muted/40 pl-10 pr-4 text-sm text-foreground placeholder:text-muted-foreground focus:border-primary focus:bg-background focus:outline-none focus:ring-1 focus:ring-primary"
        />
      </div>

      <div className="ml-auto flex items-center gap-2">
        <span className="hidden items-center gap-1.5 rounded-full border border-healthy bg-healthy-soft px-2.5 py-1 text-xs font-medium text-healthy sm:inline-flex">
          <ShieldCheck className="h-3.5 w-3.5" />
          Secure connection
        </span>

        <div className="relative">
          <button
            onClick={() => setNotifOpen((v) => !v)}
            className="relative rounded-lg p-2 text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <Bell className="h-5 w-5" />
            {active.length > 0 && (
              <span className="absolute right-1.5 top-1.5 flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-critical opacity-75" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-critical" />
              </span>
            )}
          </button>
          {notifOpen && (
            <>
              <div className="fixed inset-0 z-30" onClick={() => setNotifOpen(false)} />
              <div className="absolute right-0 top-12 z-40 w-80 rounded-2xl border border-border bg-popover p-2 shadow-lg">
                <p className="px-3 py-2 text-sm font-semibold text-foreground">Active alerts</p>
                <div className="max-h-72 space-y-1 overflow-y-auto scrollbar-thin">
                  {active.map((a) => (
                    <div key={a.id} className="rounded-lg p-2.5 hover:bg-muted">
                      <p className="text-sm font-medium text-foreground">{a.category}</p>
                      <p className="text-xs text-muted-foreground">{a.patientName} · {a.message}</p>
                    </div>
                  ))}
                </div>
              </div>
            </>
          )}
        </div>

        <div className="flex items-center gap-2 rounded-xl border border-border bg-card px-2 py-1.5">
          <div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary/10 text-xs font-semibold text-primary">
            {session?.name?.charAt(0) || "U"}
          </div>
          <span className="hidden text-sm font-medium text-foreground sm:block">{session?.name?.split(" ").slice(0, 2).join(" ")}</span>
          <ChevronDown className="hidden h-4 w-4 text-muted-foreground sm:block" />
        </div>
      </div>
    </header>
  );
}