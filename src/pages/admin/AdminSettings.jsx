import React, { useState } from "react";
import { Settings, Shield, Bell, Database, Globe, Save } from "lucide-react";
import PageHeader from "@/components/app/PageHeader";
import { useToast } from "@/components/ui/use-toast";

export default function AdminSettings() {
  const { toast } = useToast();
  const [settings, setSettings] = useState({
    alertThresholds: { heartRateHigh: 110, spo2Low: 92, tempHigh: 37.8, systolicHigh: 140 },
    notifications: { emailAlerts: true, smsAlerts: false, pushAlerts: true, criticalOnly: false },
    system: { maintenanceMode: false, allowRegistration: true, dataRetentionDays: 365 },
  });

  const save = () => { toast({ title: "Settings saved", description: "System settings have been updated." }); };

  const updateThreshold = (k, v) => setSettings({ ...settings, alertThresholds: { ...settings.alertThresholds, [k]: Number(v) } });
  const toggleNotif = (k) => setSettings({ ...settings, notifications: { ...settings.notifications, [k]: !settings.notifications[k] } });
  const toggleSystem = (k) => setSettings({ ...settings, system: { ...settings.system, [k]: !settings.system[k] } });

  return (
    <div className="space-y-6">
      <PageHeader title="System Settings" subtitle="Configure platform-wide parameters." action={
        <button onClick={save} className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground hover:bg-primary/90"><Save className="h-4 w-4" /> Save Changes</button>
      } />

      <div className="rounded-2xl border border-border bg-card p-5">
        <div className="flex items-center gap-2"><Shield className="h-4 w-4 text-primary" /><h2 className="text-base font-semibold">Alert Thresholds</h2></div>
        <p className="mt-1 text-sm text-muted-foreground">Vital sign values that trigger alerts.</p>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <Threshold label="Heart Rate High" value={settings.alertThresholds.heartRateHigh} unit="BPM" onChange={(v) => updateThreshold("heartRateHigh", v)} />
          <Threshold label="SpO₂ Low" value={settings.alertThresholds.spo2Low} unit="%" onChange={(v) => updateThreshold("spo2Low", v)} />
          <Threshold label="Temperature High" value={settings.alertThresholds.tempHigh} unit="°C" onChange={(v) => updateThreshold("tempHigh", v)} />
          <Threshold label="Systolic High" value={settings.alertThresholds.systolicHigh} unit="mmHg" onChange={(v) => updateThreshold("systolicHigh", v)} />
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-card p-5">
        <div className="flex items-center gap-2"><Bell className="h-4 w-4 text-primary" /><h2 className="text-base font-semibold">Notifications</h2></div>
        <div className="mt-4 space-y-3">
          <Toggle label="Email Alerts" desc="Send alerts via email to assigned doctors" on={settings.notifications.emailAlerts} onToggle={() => toggleNotif("emailAlerts")} />
          <Toggle label="SMS Alerts" desc="Send critical alerts via SMS" on={settings.notifications.smsAlerts} onToggle={() => toggleNotif("smsAlerts")} />
          <Toggle label="Push Notifications" desc="In-app and mobile push alerts" on={settings.notifications.pushAlerts} onToggle={() => toggleNotif("pushAlerts")} />
          <Toggle label="Critical Only" desc="Only notify for critical severity alerts" on={settings.notifications.criticalOnly} onToggle={() => toggleNotif("criticalOnly")} />
        </div>
      </div>

      <div className="rounded-2xl border border-border bg-card p-5">
        <div className="flex items-center gap-2"><Settings className="h-4 w-4 text-primary" /><h2 className="text-base font-semibold">System</h2></div>
        <div className="mt-4 space-y-3">
          <Toggle label="Maintenance Mode" desc="Temporarily restrict access to the platform" on={settings.system.maintenanceMode} onToggle={() => toggleSystem("maintenanceMode")} />
          <Toggle label="Allow Registration" desc="Allow new patient self-registration" on={settings.system.allowRegistration} onToggle={() => toggleSystem("allowRegistration")} />
          <div className="flex items-center justify-between rounded-xl bg-muted/30 px-4 py-3">
            <div className="flex items-center gap-2"><Database className="h-4 w-4 text-muted-foreground" /><div><p className="text-sm font-medium">Data Retention</p><p className="text-xs text-muted-foreground">Days to retain patient records</p></div></div>
            <input type="number" value={settings.system.dataRetentionDays} onChange={(e) => setSettings({ ...settings, system: { ...settings.system, dataRetentionDays: Number(e.target.value) } })} className="h-9 w-24 rounded-lg border border-input bg-card px-3 text-sm focus:border-primary focus:outline-none" />
          </div>
        </div>
      </div>
    </div>
  );
}

function Threshold({ label, value, unit, onChange }) {
  return (
    <div className="rounded-xl border border-border bg-muted/30 p-3">
      <p className="text-xs font-medium text-muted-foreground">{label}</p>
      <div className="mt-2 flex items-center gap-2">
        <input type="number" value={value} onChange={(e) => onChange(e.target.value)} className="h-9 w-full rounded-lg border border-input bg-card px-3 text-sm focus:border-primary focus:outline-none" />
        <span className="text-xs text-muted-foreground">{unit}</span>
      </div>
    </div>
  );
}

function Toggle({ label, desc, on, onToggle }) {
  return (
    <div className="flex items-center justify-between rounded-xl bg-muted/30 px-4 py-3">
      <div><p className="text-sm font-medium">{label}</p><p className="text-xs text-muted-foreground">{desc}</p></div>
      <button onClick={onToggle} className={`relative h-6 w-11 rounded-full transition-colors ${on ? "bg-primary" : "bg-border"}`}>
        <span className={`absolute top-0.5 h-5 w-5 rounded-full bg-white transition-transform ${on ? "translate-x-5" : "translate-x-0.5"}`} />
      </button>
    </div>
  );
}