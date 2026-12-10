import React, { useState, useEffect } from "react";
import { MessageSquare, Send } from "lucide-react";
import PageHeader from "@/components/app/PageHeader";
import EmptyState, { Skeleton } from "@/components/app/EmptyState";
import { messageService } from "@/api/services";
import { cn } from "@/lib/utils";

const PID = "PT-10001";

export default function PatientMessages() {
  const [conv, setConv] = useState(null);
  const [draft, setDraft] = useState("");

  useEffect(() => { messageService.getConversation(PID).then(setConv); }, []);

  const send = () => {
    if (!draft.trim() || !conv) return;
    const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setConv({ ...conv, thread: [...conv.thread, { from: "patient", text: draft, time }] });
    setDraft("");
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Messages" subtitle="Secure messaging with your care team." />
      <div className="flex h-[calc(100vh-220px)] min-h-[480px] flex-col rounded-2xl border border-border bg-card">
        {!conv ? (
          <div className="flex flex-1 items-center justify-center"><Skeleton className="h-64 w-full" /></div>
        ) : (
          <>
            <div className="flex items-center gap-3 border-b border-border p-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">Dr</div>
              <div><p className="text-sm font-semibold text-foreground">{conv.patientName ? "Your Care Team" : "Doctor"}</p><p className="text-xs text-healthy">Online</p></div>
            </div>
            <div className="flex-1 space-y-3 overflow-y-auto scrollbar-thin p-4">
              {conv.thread.map((m, i) => (
                <div key={i} className={cn("flex", m.from === "patient" ? "justify-end" : "justify-start")}>
                  <div className={cn("max-w-[75%] rounded-2xl px-4 py-2 text-sm", m.from === "patient" ? "bg-primary text-primary-foreground" : "bg-muted text-foreground")}>
                    <p>{m.text}</p>
                    <p className={cn("mt-1 text-[10px]", m.from === "patient" ? "text-primary-foreground/70" : "text-muted-foreground")}>{m.time}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="flex items-center gap-2 border-t border-border p-3">
              <input value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} placeholder="Type a message…" className="h-10 flex-1 rounded-xl border border-input bg-muted/30 px-4 text-sm focus:border-primary focus:outline-none" />
              <button onClick={send} className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground hover:bg-primary/90"><Send className="h-4 w-4" /></button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}