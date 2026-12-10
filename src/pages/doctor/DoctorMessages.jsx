import React, { useState, useEffect } from "react";
import { MessageSquare, Send, Search } from "lucide-react";
import PageHeader from "@/components/app/PageHeader";
import EmptyState, { Skeleton } from "@/components/app/EmptyState";
import { messageService } from "@/api/services";
import { cn } from "@/lib/utils";

export default function DoctorMessages() {
  const [conversations, setConversations] = useState(null);
  const [activeId, setActiveId] = useState(null);
  const [draft, setDraft] = useState("");
  const [search, setSearch] = useState("");

  useEffect(() => { messageService.getConversations().then((c) => { setConversations(c); setActiveId(c[0]?.patientId); }); }, []);

  const active = (conversations || []).find((c) => c.patientId === activeId);
  const filtered = (conversations || []).filter((c) => !search || c.patientName.toLowerCase().includes(search.toLowerCase()));

  const send = () => {
    if (!draft.trim() || !active) return;
    const time = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    setConversations((prev) => prev.map((c) => c.patientId === activeId ? { ...c, thread: [...c.thread, { from: "doctor", text: draft, time }], lastMessage: draft, lastTime: "just now" } : c));
    setDraft("");
  };

  return (
    <div className="space-y-6">
      <PageHeader title="Messages" subtitle="Secure messaging with your patients." />

      <div className="grid h-[calc(100vh-220px)] min-h-[480px] grid-cols-1 gap-4 md:grid-cols-[320px_1fr]">
        {/* Conversation list */}
        <div className="flex flex-col rounded-2xl border border-border bg-card">
          <div className="border-b border-border p-3">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Search…" className="h-9 w-full rounded-lg border border-input bg-muted/30 pl-9 pr-3 text-sm focus:border-primary focus:outline-none" />
            </div>
          </div>
          <div className="flex-1 overflow-y-auto scrollbar-thin">
            {!conversations ? (
              <div className="space-y-2 p-3">{Array.from({ length: 5 }).map((_, i) => <Skeleton key={i} className="h-16 rounded-xl" />)}</div>
            ) : filtered.length === 0 ? (
              <div className="p-4"><EmptyState icon={MessageSquare} title="No conversations" /></div>
            ) : (
              filtered.map((c) => (
                <button key={c.patientId} onClick={() => setActiveId(c.patientId)} className={cn("flex w-full items-center gap-3 border-b border-border p-3 text-left hover:bg-muted/30", activeId === c.patientId && "bg-muted/40")}>
                  <div className="relative">
                    <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">{c.patientName.charAt(0)}</div>
                    {c.online && <span className="absolute -right-0.5 -bottom-0.5 h-3 w-3 rounded-full border-2 border-card bg-healthy" />}
                  </div>
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center justify-between">
                      <p className="truncate text-sm font-semibold text-foreground">{c.patientName}</p>
                      <span className="text-xs text-muted-foreground">{c.lastTime}</span>
                    </div>
                    <p className="truncate text-xs text-muted-foreground">{c.lastMessage}</p>
                  </div>
                  {c.unread > 0 && <span className="flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 text-xs font-semibold text-primary-foreground">{c.unread}</span>}
                </button>
              ))
            )}
          </div>
        </div>

        {/* Thread */}
        <div className="flex flex-col rounded-2xl border border-border bg-card">
          {!active ? (
            <div className="flex flex-1 items-center justify-center"><EmptyState icon={MessageSquare} title="Select a conversation" description="Choose a patient to view messages." /></div>
          ) : (
            <>
              <div className="flex items-center gap-3 border-b border-border p-4">
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">{active.patientName.charAt(0)}</div>
                <div>
                  <p className="text-sm font-semibold text-foreground">{active.patientName}</p>
                  <p className="text-xs text-muted-foreground">{active.online ? "Online" : "Offline"}</p>
                </div>
              </div>
              <div className="flex-1 space-y-3 overflow-y-auto scrollbar-thin p-4">
                {active.thread.map((m, i) => (
                  <div key={i} className={cn("flex", m.from === "doctor" ? "justify-end" : "justify-start")}>
                    <div className={cn("max-w-[75%] rounded-2xl px-4 py-2 text-sm", m.from === "doctor" ? "bg-primary text-primary-foreground" : "bg-muted text-foreground")}>
                      <p>{m.text}</p>
                      <p className={cn("mt-1 text-[10px]", m.from === "doctor" ? "text-primary-foreground/70" : "text-muted-foreground")}>{m.time}</p>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex items-center gap-2 border-t border-border p-3">
                <input value={draft} onChange={(e) => setDraft(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()} placeholder="Type a message…" className="h-10 flex-1 rounded-xl border border-input bg-muted/30 px-4 text-sm focus:border-primary focus:outline-none" />
                <button onClick={send} className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary text-primary-foreground hover:bg-primary/90">
                  <Send className="h-4 w-4" />
                </button>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}