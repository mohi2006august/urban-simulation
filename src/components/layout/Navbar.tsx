"use client";

import { Bell, Search, Download, FileText, ChevronDown, Upload, X } from "lucide-react";
import { Input } from "@/components/ui/input";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { useState, useRef, useEffect } from "react";
import { downloadHTMLReport, downloadCSVReport } from "@/lib/reportGenerator";

const notifications = [
  { id: 1, text: "Simulation HYD-SC-002 completed", time: "2m ago", type: "success" },
  { id: 2, text: "4 agents re-routed via Ameerpet", time: "8m ago", type: "info" },
  { id: 3, text: "Tank Bund closure alert triggered", time: "15m ago", type: "warn" },
];

function useClickOutside(ref: React.RefObject<HTMLDivElement | null>, cb: () => void) {
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) cb();
    };
    document.addEventListener("mousedown", handler);
    return () => document.removeEventListener("mousedown", handler);
  }, [ref, cb]);
}

export function Navbar() {
  const [exportOpen, setExportOpen] = useState(false);
  const [notifOpen, setNotifOpen] = useState(false);
  const [userOpen, setUserOpen] = useState(false);

  const exportRef = useRef<HTMLDivElement>(null);
  const notifRef = useRef<HTMLDivElement>(null);
  const userRef = useRef<HTMLDivElement>(null);

  useClickOutside(exportRef, () => setExportOpen(false));
  useClickOutside(notifRef, () => setNotifOpen(false));
  useClickOutside(userRef, () => setUserOpen(false));

  const menuCls = "absolute right-0 top-[calc(100%+8px)] z-50 min-w-[240px] rounded-xl border border-white/10 bg-[#0c1929]/95 backdrop-blur-xl shadow-2xl py-1.5 animate-in fade-in zoom-in-95 duration-150";
  const itemCls = "flex items-center gap-2.5 px-3 py-2.5 text-sm text-slate-300 hover:text-white hover:bg-white/5 cursor-pointer transition-colors rounded-lg mx-1";
  const sepCls = "my-1 border-t border-white/8";

  return (
    <header className="sticky top-0 z-30 flex h-16 w-full items-center justify-between border-b border-border/40 glass-panel px-4 md:px-6 gap-4">
      {/* Search */}
      <div className="flex flex-1 items-center gap-4 max-w-xl">
        <form className="flex flex-1 relative items-center">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input
            type="search"
            placeholder="Search roads, agents, scenarios... (Hyderabad)"
            className="w-full bg-slate-800/50 pl-9 border-slate-700/50 focus-visible:ring-emerald-400/50 text-sm"
          />
        </form>
      </div>

      {/* Right actions */}
      <div className="flex items-center gap-2">

        {/* ── Export dropdown ── */}
        <div className="relative hidden md:block" ref={exportRef}>
          <button
            onClick={() => { setExportOpen(v => !v); setNotifOpen(false); setUserOpen(false); }}
            className="flex items-center gap-1.5 border border-slate-700/60 text-slate-300 hover:text-white hover:bg-slate-800/60 rounded-md px-3 py-1.5 text-sm cursor-pointer transition-colors select-none"
          >
            <Download className="h-3.5 w-3.5" />
            Export
            <ChevronDown className={`h-3 w-3 opacity-60 transition-transform ${exportOpen ? "rotate-180" : ""}`} />
          </button>
          {exportOpen && (
            <div className={menuCls} style={{ minWidth: 260 }}>
              <p className="px-3 py-1.5 text-[10px] font-semibold text-slate-500 uppercase tracking-widest">Export Data</p>
              <div className={sepCls} />
              <div className={itemCls} onClick={() => { downloadHTMLReport(); setExportOpen(false); }}>
                <FileText className="h-4 w-4 text-emerald-400 shrink-0" />
                <div>
                  <div className="font-medium text-slate-200">Download Impact Report</div>
                  <div className="text-[10px] text-slate-500">Construction · Toll · AQI · Agents</div>
                </div>
              </div>
              <div className={itemCls} onClick={() => { downloadCSVReport(); setExportOpen(false); }}>
                <Download className="h-4 w-4 text-cyan-400 shrink-0" />
                <div>
                  <div className="font-medium text-slate-200">Download CSV Data</div>
                  <div className="text-[10px] text-slate-500">Raw simulation metrics</div>
                </div>
              </div>
              <div className={sepCls} />
              <div className={itemCls} onClick={() => setExportOpen(false)}>
                <Upload className="h-4 w-4 text-purple-400 shrink-0" />
                <span>Import Scenario File</span>
              </div>
            </div>
          )}
        </div>

        {/* ── Notifications ── */}
        <div className="relative" ref={notifRef}>
          <button
            onClick={() => { setNotifOpen(v => !v); setExportOpen(false); setUserOpen(false); }}
            className="relative p-2 text-slate-400 hover:text-white hover:bg-slate-800/60 rounded-md transition-colors"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute -top-0.5 -right-0.5 h-4 w-4 bg-red-500 rounded-full text-[9px] flex items-center justify-center font-bold text-white">
              {notifications.length}
            </span>
          </button>
          {notifOpen && (
            <div className={menuCls} style={{ minWidth: 300 }}>
              <div className="flex items-center justify-between px-3 py-2">
                <p className="text-sm font-semibold text-slate-200">Notifications</p>
                <span className="text-[10px] px-2 py-0.5 rounded-full border border-white/10 text-slate-400">3 new</span>
              </div>
              <div className={sepCls} />
              {notifications.map(n => (
                <div key={n.id} className={itemCls + " flex-col items-start gap-0.5"}>
                  <span className="text-sm text-slate-200">{n.text}</span>
                  <span className="text-[10px] text-slate-500">{n.time}</span>
                </div>
              ))}
              <div className={sepCls} />
              <div className={itemCls + " justify-center text-emerald-400 hover:text-emerald-300 text-xs"}>
                View all notifications
              </div>
            </div>
          )}
        </div>

        {/* ── User menu ── */}
        <div className="relative" ref={userRef}>
          <button
            onClick={() => { setUserOpen(v => !v); setExportOpen(false); setNotifOpen(false); }}
            className="flex items-center gap-2 px-2 h-9 rounded-lg hover:bg-slate-800/60 transition-colors"
          >
            <Avatar className="h-7 w-7 border border-emerald-500/30">
              <AvatarFallback className="bg-emerald-500/10 text-emerald-400 text-xs font-bold">JD</AvatarFallback>
            </Avatar>
            <div className="hidden md:block text-left">
              <p className="text-xs font-medium text-slate-200 leading-none">Jane Doe</p>
              <p className="text-[10px] text-slate-500 leading-none mt-0.5">Sr. Urban Planner</p>
            </div>
            <ChevronDown className={`h-3 w-3 text-slate-500 hidden md:block transition-transform ${userOpen ? "rotate-180" : ""}`} />
          </button>
          {userOpen && (
            <div className={menuCls} style={{ minWidth: 220 }}>
              <div className="px-3 py-2.5 border-b border-white/8">
                <p className="font-semibold text-slate-200">Jane Doe</p>
                <p className="text-xs text-slate-500">jane.doe@ghmc.gov.in</p>
                <span className="inline-block mt-1 text-[10px] px-2 py-0.5 rounded-full border border-emerald-500/40 text-emerald-400">GHMC Level 4 Access</span>
              </div>
              <div className={itemCls}>Profile Settings</div>
              <div className={itemCls}>API Keys</div>
              <div className={itemCls}>Documentation</div>
              <div className={sepCls} />
              <Link href="/login">
                <div className={itemCls + " text-red-400 hover:text-red-300"}>Sign Out</div>
              </Link>
            </div>
          )}
        </div>

      </div>
    </header>
  );
}
