"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Separator } from "@/components/ui/separator";
import { Badge } from "@/components/ui/badge";
import {
  LayoutDashboard, Map, PlaySquare, BarChart3, Users,
  History, GitCompare, Settings, Building2, ChevronRight,
  Zap, AlertTriangle, BrainCircuit, FileText
} from "lucide-react";

const navGroups = [
  {
    label: "OVERVIEW",
    items: [
      { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard, badge: null },
    ]
  },
  {
    label: "PLANNING",
    items: [
      { name: "Scenario Builder", href: "/scenario-builder", icon: Map, badge: "NEW" },
      { name: "Live Simulation", href: "/simulation", icon: PlaySquare, badge: "LIVE" },
    ]
  },
  {
    label: "ANALYSIS",
    items: [
      { name: "Impact Analytics", href: "/analytics", icon: BarChart3, badge: null },
      { name: "Agent Insights", href: "/agents", icon: BrainCircuit, badge: "125K" },
      { name: "Compare Scenarios", href: "/compare", icon: GitCompare, badge: null },
    ]
  },
  {
    label: "RECORDS",
    items: [
      { name: "Scenario History", href: "/history", icon: History, badge: null },
      { name: "Reports", href: "/analytics", icon: FileText, badge: null },
    ]
  },
  {
    label: "SYSTEM",
    items: [
      { name: "Admin Panel", href: "/admin", icon: Settings, badge: null },
    ]
  },
];

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="fixed left-0 top-0 z-40 h-screen w-16 md:w-64 border-r border-border/40 glass-panel flex flex-col transition-all duration-300">
      {/* Logo */}
      <div className="flex h-16 shrink-0 items-center justify-center md:justify-start md:px-5 border-b border-border/40">
        <div className="flex items-center gap-2.5">
          <div className="p-1.5 bg-emerald-500/10 rounded-lg border border-emerald-500/20">
            <Building2 className="h-5 w-5 text-emerald-400" />
          </div>
          <div className="hidden md:block">
            <span className="font-bold text-sm text-white tracking-tight">Urban Sim</span>
            <p className="text-[10px] text-emerald-400/80 leading-none mt-0.5">Hyderabad Digital Twin</p>
          </div>
        </div>
      </div>

      {/* Scrollable nav */}
      <ScrollArea className="flex-1 py-3">
        <div className="px-2 md:px-3 space-y-5">
          {navGroups.map((group) => (
            <div key={group.label}>
              <p className="hidden md:block px-2 mb-1.5 text-[10px] font-bold text-slate-600 tracking-widest">
                {group.label}
              </p>
              <div className="space-y-0.5">
                {group.items.map((item) => {
                  const isActive = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      title={item.name}
                      className={cn(
                        "group flex items-center gap-3 rounded-lg px-2.5 py-2.5 text-sm font-medium transition-all duration-150 relative",
                        isActive
                          ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                          : "text-slate-400 hover:bg-slate-800/60 hover:text-slate-200"
                      )}
                    >
                      {/* Active indicator bar */}
                      {isActive && (
                        <div className="absolute left-0 top-1/2 -translate-y-1/2 w-0.5 h-5 bg-emerald-400 rounded-r-full" />
                      )}
                      <item.icon className={cn(
                        "h-4 w-4 shrink-0",
                        isActive ? "text-emerald-400" : "text-slate-500 group-hover:text-slate-300"
                      )} />
                      <span className="hidden md:flex flex-1 items-center justify-between">
                        {item.name}
                        {item.badge && (
                          <Badge
                            variant="outline"
                            className={cn(
                              "text-[9px] h-4 px-1.5 font-bold",
                              item.badge === "LIVE" && "border-red-500/50 text-red-400 animate-pulse",
                              item.badge === "NEW" && "border-cyan-500/50 text-cyan-400",
                              !["LIVE","NEW"].includes(item.badge) && "border-slate-600 text-slate-500"
                            )}
                          >
                            {item.badge}
                          </Badge>
                        )}
                      </span>
                    </Link>
                  );
                })}
              </div>
              <div className="hidden md:block mt-4">
                <Separator className="bg-slate-800/60" />
              </div>
            </div>
          ))}
        </div>
      </ScrollArea>

      {/* Bottom status panel */}
      <div className="shrink-0 p-3 border-t border-border/40 hidden md:block">
        <div className="rounded-xl bg-slate-800/50 border border-slate-700/40 p-3 space-y-2">
          <div className="flex items-center gap-2 text-xs">
            <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-emerald-400 font-semibold">SUMO Online</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <Zap className="h-3 w-3 text-amber-400" />
            <span className="text-slate-400">2 simulations queued</span>
          </div>
          <div className="flex items-center gap-2 text-xs">
            <AlertTriangle className="h-3 w-3 text-orange-400" />
            <span className="text-slate-400">4 agent alerts</span>
          </div>
          <Separator className="bg-slate-700/40" />
          <div className="flex items-center gap-2">
            <div className="h-6 w-6 rounded-full bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-[10px] font-bold text-emerald-400">
              JD
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-xs font-medium text-slate-300 truncate">Jane D.</p>
              <p className="text-[10px] text-slate-500 truncate">GHMC Planner</p>
            </div>
            <ChevronRight className="h-3 w-3 text-slate-600" />
          </div>
        </div>
      </div>
    </aside>
  );
}
