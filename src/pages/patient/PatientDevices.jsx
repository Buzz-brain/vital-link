import React, { useState, useEffect } from "react";
import { Cpu, Battery, Wifi, Activity, Clock } from "lucide-react";
import PageHeader from "@/components/app/PageHeader";
import StatusBadge from "@/components/app/StatusBadge";
import EmptyState, { Skeleton } from "@/components/app/EmptyState";
import { patientService } from "@/api/services";

const PID = "PT-10001";

export default function PatientDevices() {
  const [device, setDevice] = useState(null);
  useEffect(() => { patientService.getPatientDevice(PID).then(setDevice); }, []);

  return (
    <div className="space-y-6">
      <PageHeader title="My Device" subtitle="Your connected health monitoring device." />
      {!device ? (
        <Skeleton className="h-64 rounded-2xl" />
      ) : !device.id ? (
        <EmptyState icon={Cpu} title="No device assigned" description="Your care team has not assigned a device yet." />
      ) : (
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-2xl border border-border bg-card p-6">
            <div className="flex items-center gap-4">
              <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary/10 text-primary"><Cpu className="h-8 w-8" /></span>
              <div>
                <h2 className="text-xl font-bold">{device.type}</h2>
                <p className="text-sm text-muted-foreground">{device.id} · {device.model}</p>
                <div className="mt-2"><StatusBadge status={device.connection === "Connected" ? "Connected" : "Disconnected"} /></div>
              </div>
            </div>
            <div className="mt-6 grid grid-cols-2 gap-4 sm:grid-cols-4">
              <Info icon={Wifi} label="Connection" value={device.connection} />
              <Info icon={Battery} label="Battery" value={`${device.battery}%`} />
              <Info icon={Clock} label="Last Sync" value={device.lastSync} />
              <Info icon={Activity} label="Status" value={device.status} />
            </div>
            <div className="mt-6 border-t border-border pt-4">
              <p className="text-xs font-medium text-muted-foreground">Firmware</p>
              <p className="mt-1 text-sm">{device.firmware}</p>
            </div>
          </div>
          <div className="rounded-2xl border border-border bg-card p-6">
            <h3 className="text-sm font-semibold">Active Sensors</h3>
            <div className="mt-3 space-y-2">
              {device.sensors.map((s) => (
                <div key={s} className="flex items-center gap-2 rounded-xl bg-muted/30 px-3 py-2.5">
                  <span className="h-2 w-2 rounded-full bg-healthy" /><span className="text-sm">{s}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function Info({ icon: Icon, label, value }) {
  return (
    <div className="rounded-xl border border-border bg-muted/30 p-3">
      <div className="flex items-center gap-1.5 text-xs text-muted-foreground"><Icon className="h-3 w-3" /> {label}</div>
      <p className="mt-1 text-sm font-semibold">{value}</p>
    </div>
  );
}