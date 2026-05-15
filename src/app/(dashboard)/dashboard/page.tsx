"use client";

import { useState, useEffect } from "react";
import { HyderabadMap } from "@/components/shared/HyderabadMap";
import { KPICard } from "@/components/dashboard/KPICard";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Activity, Car, Users, Wind, DollarSign, Heart,
  Plus, Download, RefreshCw, MapPin, AlertTriangle,
  CheckCircle, Clock, ArrowRight
} from "lucide-react";
import Link from "next/link";

const activityFeed = [
  { id: 1, time: "09:14", agent: "Venkata Ramaiah", action: "Shifted to Metro L1", area: "Kukatpally → HITEC", type: "mode_shift" },
  { id: 2, time: "09:11", agent: "Lakshmi Priya", action: "Rerouted via Jubilee Hills Rd", area: "Banjara Hills bypass", type: "reroute" },
  { id: 3, time: "09:08", agent: "Mohammed Ibrahim", action: "Delayed 12 min — congestion", area: "Charminar junction", type: "alert" },
  { id: 4, time: "09:04", agent: "Divya Meenakshi", action: "Adopted new bike lane", area: "HITEC City–Gachibowli", type: "mode_shift" },
  { id: 5, time: "08:58", agent: "Srinivas Goud", action: "Park & Ride at Begumpet", area: "Secunderabad corridor", type: "reroute" },
  { id: 6, time: "08:51", agent: "Kiran Kumar Yadav", action: "Walking route updated", area: "Dilsukhnagar–LB Nagar", type: "mode_shift" },
];

export default function DashboardPage() {
  const [scenarios, setScenarios] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/scenarios')
      .then(res => res.json())
      .then(data => {
        setScenarios(data);
        setLoading(false);
      })
      .catch(err => {
        console.error(err);
        setLoading(false);
      });
  }, []);

  if (loading) {
    return <div className="p-8 text-center text-slate-400">Loading live simulation data...</div>;
  }

  const activeScenario = scenarios.length > 0 ? scenarios[0] : null;
  // Providing fallback mock metrics to align with the visual KPIs mapped below for the demo if none are stored initially.
  const metrics = activeScenario?.metrics || { trafficEfficiency: 85, pedestrianFlow: 75, airQualityIndex: 65, economicImpact: 2.1, citizenSatisfaction: 80 };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-700 fill-mode-forwards ease-out">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <MapPin className="h-4 w-4 text-emerald-400" />
            <span className="text-xs text-emerald-400 font-medium">Greater Hyderabad Municipal Corporation (GHMC)</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight">City Overview</h1>
          <p className="text-muted-foreground text-sm">Active scenario: <span className="text-emerald-400 font-medium">{activeScenario?.name || 'Standard Conditions'}</span></p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <Button variant="outline" size="sm" className="gap-1.5 border-slate-700/60">
            <RefreshCw className="h-3.5 w-3.5" /> Refresh
          </Button>
          <Button variant="outline" size="sm" className="gap-1.5 border-slate-700/60">
            <Download className="h-3.5 w-3.5" /> Export Report
          </Button>
          <Link href="/scenario-builder">
            <Button size="sm" className="gap-1.5 bg-emerald-500 hover:bg-emerald-400 text-black font-semibold">
              <Plus className="h-3.5 w-3.5" /> New Scenario
            </Button>
          </Link>
        </div>
      </div>

      {/* Active scenario banner */}
      <div className="flex items-center justify-between bg-emerald-500/5 border border-emerald-500/20 rounded-xl px-5 py-3">
        <div className="flex items-center gap-3">
          <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
          <span className="text-sm font-medium text-emerald-300">LIVE SIMULATION RUNNING</span>
          <Badge variant="outline" className="border-emerald-500/40 text-emerald-400 text-xs">{activeScenario?.id || 'sim-01'}</Badge>
        </div>
        <Link href="/simulation">
          <Button variant="ghost" size="sm" className="text-emerald-400 hover:text-emerald-300 gap-1.5">
            View Live <ArrowRight className="h-3.5 w-3.5" />
          </Button>
        </Link>
      </div>

      {/* Main grid */}
      <div className="grid grid-cols-1 xl:grid-cols-4 gap-6">
        {/* Map — spans 3 cols */}
        <div className="xl:col-span-3 rounded-2xl border border-border/40 overflow-hidden bg-[#0b1628] relative shadow-xl">
          <div className="absolute top-3 left-3 z-10 flex items-center gap-2">
            <Badge className="bg-slate-900/90 text-emerald-400 border-emerald-500/30 gap-1.5">
              <div className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-pulse" />
              Hyderabad Urban Digital Twin
            </Badge>
          </div>
          <div className="absolute top-3 right-3 z-10 flex gap-2">
            {/* The layer toggles are now integrated directly into the HyderabadMap component */}
          </div>
          <HyderabadMap height={420} showAgents showHeatmap />
        </div>

        {/* Activity feed — spans 1 col */}
        <div className="flex flex-col gap-4">
          <Card className="flex-1 border-border/40 bg-slate-900/50">
            <CardHeader className="pb-3">
              <CardTitle className="text-sm flex items-center justify-between">
                <span className="flex items-center gap-1.5">
                  <Activity className="h-4 w-4 text-emerald-400" />
                  Live Agent Activity
                </span>
                <Badge variant="outline" className="text-[10px] border-slate-600">Real-time</Badge>
              </CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <ScrollArea className="h-72 px-4 pb-4">
                <div className="space-y-3">
                  {activityFeed.map((item) => (
                    <div key={item.id} className="flex gap-2.5 text-xs group">
                      <span className="text-slate-600 font-mono shrink-0 pt-0.5">{item.time}</span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-1 mb-0.5">
                          {item.type === "alert" ? (
                            <AlertTriangle className="h-3 w-3 text-amber-400 shrink-0" />
                          ) : item.type === "mode_shift" ? (
                            <CheckCircle className="h-3 w-3 text-emerald-400 shrink-0" />
                          ) : (
                            <Clock className="h-3 w-3 text-cyan-400 shrink-0" />
                          )}
                          <p className="font-medium text-slate-300 truncate">{item.agent}</p>
                        </div>
                        <p className="text-slate-500 truncate">{item.action}</p>
                        <p className="text-slate-600 truncate text-[10px]">{item.area}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>

          {/* Quick scenario cards */}
          <Card className="border-border/40 bg-slate-900/50">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Active Scenarios</CardTitle>
            </CardHeader>
            <CardContent className="space-y-2">
              {scenarios.filter(s => s.status === "active" || s.status === "simulating").slice(0, 3).map((sc) => (
                <Link key={sc.id} href="/simulation">
                  <div className="flex items-center gap-2.5 p-2 rounded-lg bg-slate-800/40 hover:bg-slate-800/70 transition-colors cursor-pointer group">
                    <div className={`h-2 w-2 rounded-full shrink-0 ${sc.status === "active" ? "bg-emerald-400 animate-pulse" : "bg-amber-400 animate-pulse"}`} />
                    <div className="flex-1 min-w-0">
                      <p className="text-xs font-medium text-slate-300 truncate">{sc.name}</p>
                      <p className="text-[10px] text-slate-500">{sc.id}</p>
                    </div>
                    <ArrowRight className="h-3 w-3 text-slate-600 group-hover:text-emerald-400 transition-colors shrink-0" />
                  </div>
                </Link>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>

      {/* KPI Grid */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
        <KPICard title="Traffic Efficiency" value={`${metrics.trafficEfficiency}/100`} description="ORR + inner roads" trend={{ value: 2.1, isPositive: true }} icon={Car} />
        <KPICard title="Pedestrian Flow" value={`${metrics.pedestrianFlow}/100`} description="Footpath density" trend={{ value: 5.4, isPositive: true }} icon={Users} colorClass="text-cyan-400" />
        <KPICard title="AQI — Hyderabad" value={metrics.airQualityIndex} description="TSPCB sensor avg" trend={{ value: 12.0, isPositive: false }} icon={Wind} colorClass="text-amber-400" />
        <KPICard title="Economic Impact" value={`${metrics.economicImpact > 0 ? "+" : ""}${metrics.economicImpact}%`} description="Local revenue shift" trend={{ value: 0.8, isPositive: true }} icon={DollarSign} />
        <KPICard title="Citizen Satisfaction" value={`${metrics.citizenSatisfaction}%`} description="Hyderabad residents" trend={{ value: 3.2, isPositive: true }} icon={Heart} colorClass="text-red-400" />
        <KPICard title="Active Agents" value="1,25,042" description="GHMC simulation tick" trend={{ value: 1.1, isPositive: true }} icon={Activity} colorClass="text-purple-400" />
      </div>
    </div>
  );
}
