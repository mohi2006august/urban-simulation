"use client";

import { HyderabadMap } from "@/components/shared/HyderabadMap";
import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea } from "@/components/ui/scroll-area";
import {
  Play, Pause, FastForward, Rewind, Maximize, Layers,
  Download, RefreshCw, MapPin, AlertTriangle, CheckCircle, Clock
} from "lucide-react";
import { useState, useEffect } from "react";

const liveMetricsFeed = [
  { label: "Active Vehicles", value: "12,402", color: "text-white" },
  { label: "Active Pedestrians", value: "45,190", color: "text-white" },
  { label: "TSRTC Buses En Route", value: "1,842", color: "text-cyan-400" },
  { label: "Metro Passengers (L1)", value: "8,920", color: "text-blue-400" },
  { label: "Re-routing Events", value: "1,204", color: "text-amber-400" },
  { label: "Avg Vehicle Speed", value: "22 km/h", color: "text-white" },
  { label: "Pedestrian Conflicts", value: "23", color: "text-red-400" },
  { label: "ORR Load", value: "74%", color: "text-amber-400" },
];

const agentEvents = [
  { id: 1, time: "12:31", icon: CheckCircle, color: "text-emerald-400", text: "Venkata shifted to Metro — HITEC City" },
  { id: 2, time: "12:29", icon: AlertTriangle, color: "text-amber-400", text: "Charminar junction congestion +34%" },
  { id: 3, time: "12:26", icon: CheckCircle, color: "text-emerald-400", text: "Divya adopted bike lane — Mindspace Rd" },
  { id: 4, time: "12:22", icon: Clock, color: "text-cyan-400", text: "TSRTC Route 47K delayed 8 min" },
  { id: 5, time: "12:18", icon: AlertTriangle, color: "text-red-400", text: "LB Nagar flyover at capacity (98%)" },
];

export default function SimulationPage() {
  const [isPlaying, setIsPlaying] = useState(true);
  const [simTime, setSimTime] = useState(38);
  const [speed, setSpeed] = useState(1);

  useEffect(() => {
    if (!isPlaying) return;
    const interval = setInterval(() => {
      setSimTime(t => t >= 100 ? 100 : t + 0.5);
    }, 800 / speed);
    return () => clearInterval(interval);
  }, [isPlaying, speed]);

  const timeLabel = () => {
    const hour = 8 + Math.floor((simTime / 100) * 12);
    const min = Math.floor(((simTime / 100) * 12 * 60) % 60);
    const ampm = hour >= 12 ? "PM" : "AM";
    return `${hour > 12 ? hour - 12 : hour}:${min.toString().padStart(2, "0")} ${ampm}`;
  };

  return (
    <div className="space-y-4 h-[calc(100vh-5rem)] flex flex-col">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 shrink-0">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <div className="h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
            <span className="text-xs text-emerald-400 font-medium">SIMULATION RUNNING — Tank Bund Pedestrian Promenade</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-emerald-400">Live Simulation Output</h1>
          <p className="text-muted-foreground text-sm">
            <MapPin className="h-3.5 w-3.5 inline text-emerald-400 mr-1" />
            Hyderabad GHMC Zone · SUMO Engine v1.16 · {simTime.toFixed(0)}% complete
          </p>
        </div>
        <div className="flex gap-2 flex-wrap shrink-0">
          <Button variant="outline" size="sm" className="gap-1.5 border-slate-700/60">
            <Layers className="h-3.5 w-3.5" /> Overlay Options
          </Button>
          <Button variant="outline" size="sm" className="gap-1.5 border-slate-700/60">
            <Download className="h-3.5 w-3.5" /> Export Results
          </Button>
          <Button variant="outline" size="icon" className="h-8 w-8 border-slate-700/60">
            <Maximize className="h-4 w-4" />
          </Button>
        </div>
      </div>

      <div className="flex-1 grid grid-cols-1 xl:grid-cols-4 gap-4 min-h-0">
        {/* Map */}
        <div className="xl:col-span-3 rounded-2xl border border-border/40 bg-[#0b1628] shadow-xl relative overflow-hidden flex flex-col">
          {/* Time controls overlay */}
          <div className="absolute top-3 left-3 z-10 bg-slate-900/95 backdrop-blur rounded-xl p-4 border border-slate-700/60 w-60 shadow-xl">
            <h3 className="font-semibold text-sm mb-3 flex items-center gap-1.5">
              ⏱ Simulation Controls
              <Badge variant="outline" className="text-[9px] ml-auto border-emerald-500/40 text-emerald-400">{speed}x</Badge>
            </h3>
            <div className="flex justify-center gap-1.5 mb-4">
              <Button variant="secondary" size="icon" className="h-8 w-8" onClick={() => setSimTime(t => Math.max(0, t - 10))}>
                <Rewind className="h-3.5 w-3.5" />
              </Button>
              <Button
                size="icon"
                className="h-8 w-8 bg-emerald-500 hover:bg-emerald-400 text-black"
                onClick={() => setIsPlaying(p => !p)}
              >
                {isPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              </Button>
              <Button variant="secondary" size="icon" className="h-8 w-8" onClick={() => setSimTime(t => Math.min(100, t + 10))}>
                <FastForward className="h-3.5 w-3.5" />
              </Button>
              <Button variant="secondary" size="icon" className="h-8 w-8" onClick={() => setSpeed(s => s >= 4 ? 1 : s * 2)}>
                <RefreshCw className="h-3.5 w-3.5" />
              </Button>
            </div>
            <div className="space-y-2">
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>08:00 AM</span>
                <span className="text-emerald-400 font-semibold">{timeLabel()}</span>
                <span>08:00 PM</span>
              </div>
              <Slider
                value={[simTime]}
                onValueChange={([v]) => setSimTime(v)}
                max={100}
                step={0.5}
                className="w-full"
              />
            </div>
          </div>

          {/* Scenario info tag */}
          <div className="absolute bottom-6 left-3 z-10">
            <Badge className="bg-slate-900/90 text-amber-400 border-amber-500/30 text-xs">
              ⛔ Tank Bund Road CLOSED · Weekends 6AM–10PM
            </Badge>
          </div>

          <HyderabadMap height={480} showAgents showHeatmap activeScenario="road-closure" />
        </div>

        {/* Right panel */}
        <div className="flex flex-col gap-3 min-h-0">
          {/* Live metrics */}
          <Card className="border-border/40 bg-slate-900/60">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm text-cyan-400 flex items-center gap-1.5">
                <div className="h-1.5 w-1.5 rounded-full bg-cyan-400 animate-pulse" />
                Live Agent Metrics
              </CardTitle>
            </CardHeader>
            <CardContent>
              <div className="space-y-2">
                {liveMetricsFeed.map((m) => (
                  <div key={m.label} className="flex justify-between items-center text-xs border-b border-slate-800/60 pb-1.5">
                    <span className="text-slate-400">{m.label}</span>
                    <span className={`font-mono font-semibold ${m.color}`}>{m.value}</span>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Event feed */}
          <Card className="flex-1 border-border/40 bg-slate-900/60">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Event Log</CardTitle>
            </CardHeader>
            <CardContent className="p-0">
              <ScrollArea className="h-40 px-4 pb-3">
                <div className="space-y-2">
                  {agentEvents.map((e) => (
                    <div key={e.id} className="flex gap-2 text-xs">
                      <span className="text-slate-600 font-mono shrink-0">{e.time}</span>
                      <e.icon className={`h-3.5 w-3.5 shrink-0 mt-0.5 ${e.color}`} />
                      <span className="text-slate-400">{e.text}</span>
                    </div>
                  ))}
                </div>
              </ScrollArea>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
