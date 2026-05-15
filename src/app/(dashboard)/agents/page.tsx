"use client";

import { useState } from "react";
import { toast } from "sonner";
import { useEffect } from "react";
// mock data replaced by live backend API
// import { mockAgents } from "@/lib/mock-data/agents";
// import { mockDecisions } from "@/lib/mock-data/scenarios";
import { Card, CardContent, CardHeader } from "@/components/ui/card";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Progress } from "@/components/ui/progress";
import {
  Search, BrainCircuit, MapPin, Download,
  ChevronRight, Car, Bike, Bus, FootprintsIcon
} from "lucide-react";

const modeIcons: Record<string, any> = {
  car: Car, bike: Bike, transit: Bus, walk: FootprintsIcon
};
const modeColors: Record<string, string> = {
  car: "text-amber-400", bike: "text-emerald-400", transit: "text-blue-400", walk: "text-purple-400"
};

export default function AgentsPage() {
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<string | null>(null);
  const [agents, setAgents] = useState<any[]>([]);
  const [decisions, setDecisions] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Connect to newly created backend API
    Promise.all([
      fetch("/api/agents").then(res => res.json()),
      // Fallback scenarios/decisions can be fetched or mocked locally for UI purpose if not seeded
      Promise.resolve([]) // Replace with /api/scenarios/decisions when ready
    ]).then(([agentsData, decisionsData]) => {
      setAgents(agentsData);
      setDecisions(decisionsData);
      setLoading(false);
    }).catch(err => {
      console.error(err);
      setLoading(false);
    });
  }, []);

  const filtered = agents.filter(a =>
    a.name.toLowerCase().includes(search.toLowerCase()) ||
    a.id.toLowerCase().includes(search.toLowerCase())
  );

  const selectedAgent = agents.find(a => a.id === selected);
  const agentDecisions = decisions.filter(d => d.agentId === selected);

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <MapPin className="h-4 w-4 text-emerald-400" />
            <span className="text-xs text-emerald-400 font-medium">GHMC · 1,25,042 Synthetic Citizens</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight">Agent Insights</h1>
          <p className="text-muted-foreground text-sm">Cognitive profiles of Hyderabad citizen agents.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-1.5 border-slate-700/60" onClick={() => toast.success("Export successful", {description: "Agent profiles downloaded as CSV."})}>
            <Download className="h-3.5 w-3.5" /> Export Profiles CSV
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6">
        {/* Agent list */}
        <div className="xl:col-span-2 space-y-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              className="pl-9 bg-slate-900/50 border-slate-700/50 focus-visible:ring-emerald-400/50"
              placeholder="Search by name, ID, or area (e.g. Banjara Hills, HITEC City)..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {/* Grid */}
          <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
            {filtered.map((agent: any) => {
              const primaryMode = agent.modePreference || "car";
              const ModeIcon = modeIcons[primaryMode] || Car;
              const isSelected = selected === agent.id;
              return (
                <Card
                  key={agent.id}
                  className={`cursor-pointer transition-all group ${
                    isSelected
                      ? "border-emerald-500/50 bg-emerald-500/5"
                      : "border-border/40 bg-slate-900/60 hover:border-slate-600/60"
                  }`}
                  onClick={() => setSelected(isSelected ? null : agent.id)}
                >
                  <CardHeader className="pb-2">
                    <div className="flex items-center gap-3">
                      <Avatar className="border border-slate-700/50">
                        <AvatarFallback className="bg-slate-800 text-emerald-400 text-xs font-bold">
                          {agent.name?.split(" ").map((n: string) => n[0]).join("").slice(0, 2) || "??"}
                        </AvatarFallback>
                      </Avatar>
                      <div className="min-w-0">
                        <h3 className="font-semibold text-sm truncate">{agent.name}</h3>
                        <p className="text-[10px] text-muted-foreground">{agent.id}</p>
                      </div>
                    </div>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <div className="flex gap-1.5 flex-wrap">
                      <Badge variant="outline" className="text-[10px] px-1.5">{agent.age} yrs</Badge>
                      <Badge variant="secondary" className="text-[10px] px-1.5 flex items-center gap-1">
                        <ModeIcon className={`h-2.5 w-2.5 ${modeColors[primaryMode]}`} />
                        {primaryMode}
                      </Badge>
                    </div>

                    <div className="space-y-1.5 text-xs">
                      {["cost", "time", "airQuality"].map((key) => (
                        <div key={key} className="space-y-0.5">
                          <div className="flex justify-between text-[10px] text-muted-foreground">
                            <span className="capitalize">{key === 'airQuality' ? 'environment' : key} sensitivity</span>
                            <span className={key === "airQuality" ? "text-emerald-400" : ""}>
                              {agent.sensitivity?.[key] * 100 || 50}/100
                            </span>
                          </div>
                          <Progress
                            value={agent.sensitivity?.[key] * 100 || 50}
                            className="h-1"
                          />
                        </div>
                      ))}
                    </div>

                    <div className="pt-1.5 border-t border-border/40 flex items-center justify-between">
                      <p className="text-[10px] text-muted-foreground flex items-center gap-1">
                        <BrainCircuit className="h-2.5 w-2.5" /> View AI reasoning
                      </p>
                      <ChevronRight className={`h-3.5 w-3.5 transition-colors ${isSelected ? "text-emerald-400" : "text-slate-600 group-hover:text-slate-400"}`} />
                    </div>
                  </CardContent>
                </Card>
              );
            })}
          </div>
        </div>

        {/* Detail panel */}
        <div className="space-y-4">
          {selectedAgent ? (
            <>
              <Card className="border-emerald-500/30 bg-emerald-500/5">
                <CardHeader className="pb-3">
                  <div className="flex items-center gap-3">
                    <Avatar className="h-12 w-12 border-2 border-emerald-500/30">
                      <AvatarFallback className="bg-slate-800 text-emerald-400 font-bold">
                        {selectedAgent.name.split(" ").map(n => n[0]).join("").slice(0, 2)}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <h3 className="font-bold text-base">{selectedAgent.name}</h3>
                      <p className="text-xs text-muted-foreground">{selectedAgent.id}</p>
                      <Badge variant="outline" className="text-[10px] mt-1 border-emerald-500/40 text-emerald-400">
                        HYDERABAD CITIZEN AGENT
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4 text-sm">
                  <div className="grid grid-cols-2 md:grid-cols-3 gap-2 text-xs">
                    <div className="bg-slate-800/50 rounded-lg p-2">
                      <p className="text-muted-foreground">Age</p>
                      <p className="font-semibold">{selectedAgent.age} years</p>
                    </div>
                    <div className="bg-slate-800/50 rounded-lg p-2">
                      <p className="text-muted-foreground">Primary Mode</p>
                      <p className="font-semibold capitalize">{selectedAgent.modePreference || "car"}</p>
                    </div>
                    <div className="bg-slate-800/50 rounded-lg p-2">
                      <p className="text-muted-foreground">Env. Sensitivity</p>
                      <p className="font-semibold text-emerald-400">{selectedAgent.sensitivity?.airQuality * 100 || 50}/100</p>
                    </div>
                  </div>
                  <div className="space-y-1.5 text-xs">
                    <p className="text-muted-foreground">Locations</p>
                    <p className="text-slate-300 text-xs">
                      <span className="font-semibold text-emerald-400">Home:</span> {selectedAgent.homeLocation}<br />
                      <span className="font-semibold text-emerald-400">Work:</span> {selectedAgent.workLocation}
                    </p>
                  </div>
                </CardContent>
              </Card>

              {/* Decision log */}
              <Card className="border-border/40 bg-slate-900/60">
                <CardHeader className="pb-2">
                  <h3 className="text-sm font-semibold flex items-center gap-1.5">
                    <BrainCircuit className="h-4 w-4 text-cyan-400" />
                    AI Decision Log
                  </h3>
                </CardHeader>
                <CardContent>
                  {agentDecisions.length > 0 ? (
                    <ScrollArea className="h-64">
                      <div className="space-y-3">
                        {agentDecisions.map((d) => (
                          <div key={d.id} className="p-3 bg-slate-800/50 rounded-lg border border-slate-700/40 space-y-1.5 text-xs">
                            <div className="flex items-center justify-between">
                              <Badge variant="outline" className="text-[9px] border-emerald-500/40 text-emerald-400">{d.action}</Badge>
                              <span className="text-muted-foreground text-[10px]">{new Date(d.timestamp).toLocaleTimeString()}</span>
                            </div>
                            <p className="text-slate-400 leading-relaxed">{d.reasoning}</p>
                            {d.previousMode && d.newMode && (
                              <div className="flex items-center gap-2 text-[10px]">
                                <Badge variant="secondary" className="capitalize">{d.previousMode}</Badge>
                                <ChevronRight className="h-3 w-3 text-slate-500" />
                                <Badge variant="secondary" className="capitalize text-emerald-400">{d.newMode}</Badge>
                              </div>
                            )}
                          </div>
                        ))}
                      </div>
                    </ScrollArea>
                  ) : (
                    <div className="text-center py-8 text-muted-foreground text-xs">
                      <BrainCircuit className="h-8 w-8 mx-auto mb-2 opacity-30" />
                      No decisions recorded for this agent in the active scenario.
                    </div>
                  )}
                </CardContent>
              </Card>
            </>
          ) : (
            <div className="flex flex-col items-center justify-center h-64 text-center text-muted-foreground border border-border/40 rounded-2xl bg-slate-900/40">
              <BrainCircuit className="h-10 w-10 mb-3 opacity-20" />
              <p className="text-sm font-medium">Select an agent card</p>
              <p className="text-xs mt-1">to view their cognitive profile and AI decision log.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
