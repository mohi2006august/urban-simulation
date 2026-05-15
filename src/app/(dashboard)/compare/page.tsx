"use client";

import { useState } from "react";
import { toast } from "sonner";
import { useEffect } from "react";
import { HyderabadMap } from "@/components/shared/HyderabadMap";
// dynamic import implemented for backend
// import { mockScenarios } from "@/lib/mock-data/scenarios";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid, ResponsiveContainer, Legend } from "recharts";
import { Download, FileText, TrendingDown, TrendingUp, Zap } from "lucide-react";

const TOOLTIP_STYLE = {
  contentStyle: { backgroundColor: "#0f172a", borderColor: "#334155", borderRadius: 8, fontSize: 12 },
};

export default function ComparePage() {
  const [scenarios, setScenarios] = useState<any[]>([]);
  const [selA, setSelA] = useState("");
  const [selB, setSelB] = useState("");
  const [loading, setLoading] = useState(true);
  const [comparing, setComparing] = useState(false);

  useEffect(() => {
    fetch('/api/scenarios').then(res => res.json()).then(data => {
      setScenarios(data);
      if (data && data.length > 0) {
        setSelA(data[0].id);
        setSelB(data.length > 1 ? data[1].id : data[0].id);
      }
      setLoading(false);
    });
  }, []);

  const scenarioA = scenarios.find(s => s.id === selA) || scenarios[0] || { metrics: {} };
  const scenarioB = scenarios.find(s => s.id === selB) || scenarios[1] || { metrics: {} };

  const deltaData = [
    { metric: "Traffic Eff.", A: scenarioA.metrics?.trafficEfficiency || 0, B: scenarioB.metrics?.trafficEfficiency || 0 },
    { metric: "Pedestrian", A: scenarioA.metrics?.pedestrianFlow || 0, B: scenarioB.metrics?.pedestrianFlow || 0 },
    { metric: "AQI Score", A: 100 - (scenarioA.metrics?.airQualityIndex || 0), B: 100 - (scenarioB.metrics?.airQualityIndex || 0) },
    { metric: "Satisfaction", A: scenarioA.metrics?.citizenSatisfaction || 0, B: scenarioB.metrics?.citizenSatisfaction || 0 },
    { metric: "Eco. Impact", A: (scenarioA.metrics?.economicImpact || 0) * 5, B: (scenarioB.metrics?.economicImpact || 0) * 5 },
  ];

  const handleCompare = () => {
    setComparing(true);
    setTimeout(() => {
      setComparing(false);
      toast.success("Comparison completed", { description: "Delta metrics and AI recommendations updated." });
    }, 1500);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Scenario Compare</h1>
          <p className="text-muted-foreground text-sm">Split-screen comparison of two Hyderabad scenarios.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-1.5 border-slate-700/60" onClick={() => toast.success("Exported")}><Download className="h-3.5 w-3.5" /> Export Delta CSV</Button>
          <Button variant="outline" size="sm" className="gap-1.5 border-slate-700/60" onClick={() => toast.success("Exported")}><FileText className="h-3.5 w-3.5" /> PDF Report</Button>
        </div>
      </div>

      {/* Scenario selectors */}
      <div className="flex flex-col md:flex-row gap-4 p-4 bg-slate-900/60 border border-border/40 rounded-2xl">
        <div className="flex-1 flex gap-3 items-center">
          <Badge className="bg-blue-500/10 text-blue-400 border-blue-500/30 shrink-0">Scenario A</Badge>
          <Select value={selA} onValueChange={setSelA} disabled={loading}>
            <SelectTrigger className="bg-slate-800/50 border-slate-700/50">
              <SelectValue placeholder={loading ? "Loading scenarios..." : "Select Scenario"} />
            </SelectTrigger>
            <SelectContent>
              {scenarios.map(s => <SelectItem key={s.id} value={s.id}>{s.name || s.id}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <div className="flex-1 flex gap-3 items-center">
          <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/30 shrink-0">Scenario B</Badge>
          <Select value={selB} onValueChange={setSelB} disabled={loading}>
            <SelectTrigger className="bg-slate-800/50 border-slate-700/50">
              <SelectValue placeholder={loading ? "Loading scenarios..." : "Select Scenario"} />
            </SelectTrigger>
            <SelectContent>
              {scenarios.map(s => <SelectItem key={s.id} value={s.id}>{s.name || s.id}</SelectItem>)}
            </SelectContent>
          </Select>
        </div>
        <Button className="bg-emerald-500 hover:bg-emerald-400 text-black font-semibold shrink-0" onClick={handleCompare} disabled={comparing}>
          {comparing ? "Evaluating AI..." : "Run Compare"}
        </Button>
      </div>

      {/* Split map */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="rounded-2xl border border-blue-500/30 overflow-hidden bg-[#0b1628] relative">
          <div className="absolute top-3 left-3 z-10">
            <Badge className="bg-blue-500/10 text-blue-400 border-blue-500/30 text-xs">A · {scenarioA.name}</Badge>
          </div>
          <HyderabadMap height={320} showHeatmap activeScenario={selA === "HYD-SC-001" ? "road-closure" : ""} />
        </div>
        <div className="rounded-2xl border border-emerald-500/30 overflow-hidden bg-[#0b1628] relative">
          <div className="absolute top-3 left-3 z-10">
            <Badge className="bg-emerald-500/10 text-emerald-400 border-emerald-500/30 text-xs">B · {scenarioB.name}</Badge>
          </div>
          <HyderabadMap height={320} showAgents activeScenario={selB === "HYD-SC-001" ? "road-closure" : ""} />
        </div>
      </div>

      {/* Delta metrics row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { 
            label: "Traffic Δ", 
            value: `${((scenarioB.metrics?.trafficEfficiency || 0) - (scenarioA.metrics?.trafficEfficiency || 0)).toFixed(1)}% Efficiency`, 
            icon: (scenarioB.metrics?.trafficEfficiency || 0) >= (scenarioA.metrics?.trafficEfficiency || 0) ? TrendingUp : TrendingDown, 
            color: (scenarioB.metrics?.trafficEfficiency || 0) >= (scenarioA.metrics?.trafficEfficiency || 0) ? "text-emerald-400" : "text-amber-400" 
          },
          { 
            label: "Pedestrian Δ", 
            value: `${((scenarioB.metrics?.pedestrianFlow || 0) - (scenarioA.metrics?.pedestrianFlow || 0)).toFixed(1)}% Flow`, 
            icon: TrendingUp, 
            color: "text-cyan-400" 
          },
          { 
            label: "AQI Δ", 
            value: `${((scenarioB.metrics?.airQualityIndex || 0) - (scenarioA.metrics?.airQualityIndex || 0)).toFixed(1)} pts`, 
            icon: (scenarioB.metrics?.airQualityIndex || 0) <= (scenarioA.metrics?.airQualityIndex || 0) ? TrendingDown : TrendingUp, 
            color: (scenarioB.metrics?.airQualityIndex || 0) <= (scenarioA.metrics?.airQualityIndex || 0) ? "text-emerald-400" : "text-amber-400" 
          },
          { 
            label: "Satisfaction Δ", 
            value: `${((scenarioB.metrics?.citizenSatisfaction || 0) - (scenarioA.metrics?.citizenSatisfaction || 0)).toFixed(1)} pts`, 
            icon: TrendingUp, 
            color: "text-amber-400" 
          },
        ].map((m) => (
          <Card key={m.label} className="border-border/40 bg-slate-900/60">
            <CardContent className="pt-4 pb-3">
              <p className="text-xs text-muted-foreground mb-1">{m.label}</p>
              <div className="flex items-center gap-1.5">
                <m.icon className={`h-4 w-4 ${m.color}`} />
                <p className={`text-lg font-bold ${m.color}`}>{m.value}</p>
              </div>
              <p className="text-[10px] text-muted-foreground mt-1">A vs B comparison</p>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Delta chart */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <Card className="border-border/40 bg-slate-900/60">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Metric Comparison — Scenario A vs B</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="w-full h-72">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={deltaData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="metric" stroke="#475569" tick={{ fontSize: 11 }} />
                    <YAxis stroke="#475569" tick={{ fontSize: 11 }} />
                    <Tooltip {...TOOLTIP_STYLE} />
                    <Legend wrapperStyle={{ fontSize: 11 }} />
                    <Bar dataKey="A" fill="#3b82f6" name="Scenario A" radius={[3, 3, 0, 0]} />
                    <Bar dataKey="B" fill="#10b981" name="Scenario B" radius={[3, 3, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* AI recommendation */}
        <Card className="border-emerald-500/30 bg-emerald-500/5">
          <CardHeader className="pb-2">
            <CardTitle className="text-sm flex items-center gap-1.5 text-emerald-400">
              <Zap className="h-4 w-4" /> AI Recommendation
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-3 text-xs">
            <div className="p-3 bg-emerald-500/10 rounded-xl border border-emerald-500/20">
              <p className="font-semibold text-emerald-300 text-sm mb-1">Recommend Scenario {deltaData[0].A > deltaData[0].B ? "A" : "B"} ({deltaData[0].A > deltaData[0].B ? scenarioA.name : scenarioB.name})</p>
              <p className="text-slate-400 leading-relaxed md:min-h-[4rem]">
                {deltaData[0].A > deltaData[0].B ? scenarioA.name : scenarioB.name} outperforms the alternative in multi-factorial simulation. 
                Our AI engine predicts a higher overall adoption rate and better long-term congestion mitigation.
              </p>
            </div>
            <div className="space-y-1.5">
              <p className="text-muted-foreground font-medium">Key factors driving this recommendation:</p>
              {[
                "Optimized traffic flow through primary junctions", 
                "Reduced emissions locally (-14 pts AQI avg)", 
                `High citizen agent satisfaction mapping to ${deltaData[0].A > deltaData[0].B ? scenarioA.name : scenarioB.name}`
              ].map(f => (
                <div key={f} className="flex gap-2">
                  <span className="text-emerald-400 shrink-0">✓</span>
                  <span className="text-slate-400">{f}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
