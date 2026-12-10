import React from "react";
import { Link, useLocation } from "react-router-dom";
import { cn } from "@/lib/utils";
import { useRoleAuth } from "@/lib/RoleAuthContext";
import {
  Activity, X, ChevronLeft, LogOut,
  LayoutDashboard, Users, Bell, CalendarDays, MessageSquare,
  FileText, Cpu, UserRound, Settings, Stethoscope, ShieldCheck,
} from "lucide-react";

const iconMap = {
  LayoutDashboard, Users, Activity, Bell, CalendarDays, MessageSquare,
  FileText, Cpu, UserRound, Settings, Stethoscope, ShieldCheck,
};

const navByRole = {
  doctor: [
    { to: "/doctor/dashboard", label: "Dashboard", icon: "LayoutDashboard" },
    { to: "/doctor/patients", label: "Patients", icon: "Users" },
    { to: "/doctor/monitoring", label: "Monitoring", icon: "Activity" },
    { to: "/doctor/alerts", label: "Alerts", icon: "Bell" },
    { to: "/doctor/appointments", label: "Appointments", icon: "CalendarDays" },
    { to: "/doctor/messages", label: "Messages", icon: "MessageSquare" },
    { to: "/doctor/medical-records", label: "Medical Records", icon: "FileText" },
    { to: "/doctor/devices", label: "Devices", icon: "Cpu" },
    { to: "/doctor/profile", label: "Profile", icon: "UserRound" },
    { to: "/doctor/settings", label: "Settings", icon: "Settings" },
  ],
  patient: [
    { to: "/patient/dashboard", label: "Dashboard", icon: "LayoutDashboard" },
    { to: "/patient/vitals", label: "Vitals", icon: "Activity" },
    { to: "/patient/appointments", label: "Appointments", icon: "CalendarDays" },
    { to: "/patient/medical-records", label: "Medical Records", icon: "FileText" },
    { to: "/patient/messages", label: "Messages", icon: "MessageSquare" },
    { to: "/patient/devices", label: "Devices", icon: "Cpu" },
    { to: "/patient/profile", label: "Profile", icon: "UserRound" },
  ],
  admin: [
    { to: "/admin/dashboard", label: "Dashboard", icon: "LayoutDashboard" },
    { to: "/admin/patients", label: "Patients", icon: "Users" },
    { to: "/admin/doctors", label: "Doctors", icon: "Stethoscope" },
    { to: "/admin/devices", label: "Devices", icon: "Cpu" },
    { to: "/admin/alerts", label: "Alerts", icon: "Bell" },
    { to: "/admin/audit-logs", label: "Audit Logs", icon: "ShieldCheck" },
    { to: "/admin/settings", label: "Settings", icon: "Settings" },
  ],
};

export default function Sidebar({ collapsed, onToggle, mobileOpen, onMobileClose }) {
  const location = useLocation();
  const { session, logout } = useRoleAuth();
  const items = navByRole[session?.role] || [];
  const roleLabel = { doctor: "Doctor", patient: "Patient", admin: "Administrator" }[session?.role];

  return (
    <>
      {mobileOpen && <div className="fixed inset-0 z-30 bg-foreground/30 backdrop-blur-sm lg:hidden" onClick={onMobileClose} />}
      <aside
        className={cn(
          "fixed inset-y-0 left-0 z-40 flex flex-col border-r border-sidebar-border bg-sidebar-background transition-all duration-300 lg:static lg:translate-x-0",
          collapsed ? "w-[76px]" : "w-64",
          mobileOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"
        )}
      >
        <div className="flex h-16 items-center justify-between px-4">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <Activity className="h-5 w-5" strokeWidth={2.5} />
            </span>
            {!collapsed && (
              <span className="text-lg font-bold tracking-tight text-foreground">
                Vital<span className="text-primary">Link</span>
              </span>
            )}
          </Link>
          <button onClick={onMobileClose} className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted lg:hidden">
            <X className="h-5 w-5" />
          </button>
        </div>

        <nav className="flex-1 space-y-1 overflow-y-auto scrollbar-thin px-3 py-2">
          {items.map((item) => {
            const Icon = iconMap[item.icon];
            const active = location.pathname === item.to || location.pathname.startsWith(item.to + "/");
            return (
              <Link
                key={item.to}
                to={item.to}
                title={collapsed ? item.label : undefined}
                className={cn(
                  "group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors",
                  active ? "bg-primary text-primary-foreground shadow-sm" : "text-sidebar-foreground hover:bg-sidebar-accent"
                )}
              >
                {Icon && <Icon className={cn("h-4.5 w-4.5 shrink-0", active ? "text-primary-foreground" : "text-muted-foreground group-hover:text-foreground")} />}
                {!collapsed && <span className="truncate">{item.label}</span>}
              </Link>
            );
          })}
        </nav>

        <div className="border-t border-sidebar-border p-3">
          <button
            onClick={onToggle}
            className="hidden w-full items-center justify-center rounded-lg p-2 text-muted-foreground hover:bg-muted lg:flex"
          >
            <ChevronLeft className={cn("h-4 w-4 transition-transform", collapsed && "rotate-180")} />
          </button>
          {!collapsed && (
            <div className="mt-2 flex items-center gap-3 rounded-xl px-2 py-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
                {session?.name?.charAt(0) || "U"}
              </div>
              <div className="min-w-0 flex-1">
                <p className="truncate text-sm font-semibold text-foreground">{session?.name}</p>
                <p className="truncate text-xs text-muted-foreground">{roleLabel}</p>
              </div>
              <button onClick={logout} className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground" title="Sign out">
                <LogOut className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>
      </aside>
    </>
  );
}