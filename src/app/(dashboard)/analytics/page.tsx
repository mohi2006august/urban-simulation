"use client";
import { useState, useEffect } from "react";

import {
  PieChart, Pie, Cell, ResponsiveContainer,
  BarChart, Bar, XAxis, YAxis, Tooltip, CartesianGrid,
  AreaChart, Area, LineChart, Line, Legend
} from "recharts";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Download, FileText, MapPin, TrendingUp, TrendingDown } from "lucide-react";
import { toast } from "sonner";

const CHART_TOOLTIP_STYLE = {
  contentStyle: { backgroundColor: "#0f172a", borderColor: "#334155", borderRadius: 8, fontSize: 12 },
  labelStyle: { color: "#94a3b8" },
};

const trafficData = [
  { time: "06:00", baseline: 1200, scenario: 900 },
  { time: "08:00", baseline: 5400, scenario: 3800 },
  { time: "10:00", baseline: 4200, scenario: 2600 },
  { time: "12:00", baseline: 3800, scenario: 3200 },
  { time: "14:00", baseline: 3600, scenario: 2900 },
  { time: "16:00", baseline: 5200, scenario: 3400 },
  { time: "18:00", baseline: 6100, scenario: 4200 },
  { time: "20:00", baseline: 2800, scenario: 2100 },
];

const modeShiftData = [
  { name: "Transit", before: 28, after: 42 },
  { name: "Bike", before: 4, after: 14 },
  { name: "Walk", before: 12, after: 22 },
  { name: "Car", before: 56, after: 22 },
];

const pieData = [
  { name: "Metro", value: 380 },
  { name: "TSRTC Bus", value: 290 },
  { name: "Walk", value: 230 },
  { name: "Bike", value: 140 },
  { name: "Car", value: 220 },
];
const PIE_COLORS = ["#3b82f6", "#10b981", "#8b5cf6", "#22d3ee", "#f59e0b"];

const aqiData = [
  { time: "06:00", pm25: 62, no2: 45 },
  { time: "08:00", pm25: 88, no2: 72 },
  { time: "10:00", pm25: 75, no2: 58 },
  { time: "12:00", pm25: 55, no2: 42 },
  { time: "14:00", pm25: 48, no2: 38 },
  { time: "16:00", pm25: 68, no2: 52 },
  { time: "18:00", pm25: 82, no2: 65 },
  { time: "20:00", pm25: 45, no2: 34 },
];

const economicData = [
  { zone: "HITEC City", baseline: 100, scenario: 108 },
  { zone: "Banjara Hills", baseline: 100, scenario: 112 },
  { zone: "Old City", baseline: 100, scenario: 124 },
  { zone: "Gachibowli", baseline: 100, scenario: 96 },
  { zone: "Secunderabad", baseline: 100, scenario: 102 },
  { zone: "Ameerpet", baseline: 100, scenario: 105 },
];

export default function AnalyticsPage() {
  const [metrics, setMetrics] = useState<any>(null);

  useEffect(() => {
    fetch("/api/analytics")
      .then(res => res.json())
      .then(data => setMetrics(data?.length ? data[0] : data))
      .catch(console.error);
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <MapPin className="h-4 w-4 text-emerald-400" />
            <span className="text-xs text-emerald-400 font-medium">GHMC · Impact Analysis Report</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight">Impact Analytics</h1>
          <p className="text-muted-foreground text-sm">Scenario: Tank Bund Pedestrian Promenade vs Baseline</p>
        </div>
        <div className="flex gap-2 flex-wrap">
          <Button variant="outline" size="sm" className="gap-1.5 border-slate-700/60" onClick={() => toast.success("CSV Downloaded", {description: "Mock analytics data exported as CSV."})}>
            <Download className="h-3.5 w-3.5" /> Download CSV
          </Button>
          <Button variant="outline" size="sm" className="gap-1.5 border-slate-700/60" onClick={() => toast.success("PDF Downloaded", {description: "Mock report exported as PDF."})}>
            <FileText className="h-3.5 w-3.5" /> Export PDF Report
          </Button>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Traffic Volume", value: metrics ? `${metrics.averageTravelTime} min` : "-31%", sub: "Average peak flow time", icon: TrendingDown, color: "text-emerald-400" },
          { label: "Pedestrian Shift", value: metrics ? `+${metrics.modeShift?.walk || 5}%` : "+186%", sub: "Tank Bund footfall", icon: TrendingUp, color: "text-cyan-400" },
          { label: "AQI Measurement", value: metrics ? `${metrics.airQualityIndex}` : "78", sub: "PM2.5 avg reduction", icon: TrendingDown, color: "text-emerald-400" },
          { label: "Revenue Impact", value: metrics ? `+${metrics.economicImpact}%` : "+₹8.2 Cr", sub: "Estimated impact", icon: TrendingUp, color: "text-amber-400" },
        ].map((c) => (
          <Card key={c.label} className="border-border/40 bg-slate-900/60">
            <CardContent className="pt-5 pb-4">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs text-muted-foreground">{c.label}</p>
                  <p className={`text-2xl font-bold mt-1 ${c.color}`}>{c.value}</p>
                  <p className="text-xs text-muted-foreground mt-1">{c.sub}</p>
                </div>
                <c.icon className={`h-5 w-5 ${c.color}`} />
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Tabs defaultValue="traffic">
        <TabsList className="bg-slate-800/60 border border-slate-700/40">
          <TabsTrigger value="traffic">Traffic</TabsTrigger>
          <TabsTrigger value="mode">Mode Shift</TabsTrigger>
          <TabsTrigger value="aqi">Air Quality</TabsTrigger>
          <TabsTrigger value="economic">Economic</TabsTrigger>
        </TabsList>

        <TabsContent value="traffic" className="mt-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
            <Card className="border-border/40 bg-slate-900/60">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Hourly Traffic Volume — Hyderabad Roads</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="w-full h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={trafficData}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                      <XAxis dataKey="time" stroke="#475569" tick={{ fontSize: 11 }} />
                      <YAxis stroke="#475569" tick={{ fontSize: 11 }} />
                      <Tooltip {...CHART_TOOLTIP_STYLE} />
                      <Legend wrapperStyle={{ fontSize: 11 }} />
                      <Bar dataKey="baseline" fill="#334155" name="Baseline" radius={[3, 3, 0, 0]} />
                      <Bar dataKey="scenario" fill="#10b981" name="After Scenario" radius={[3, 3, 0, 0]} />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>
            <Card className="border-border/40 bg-slate-900/60">
              <CardHeader className="pb-2">
                <CardTitle className="text-sm">Transport Mode Distribution — GHMC Area</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="w-full h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie data={pieData} cx="50%" cy="50%" innerRadius={70} outerRadius={110} paddingAngle={3} dataKey="value">
                        {pieData.map((_, i) => <Cell key={i} fill={PIE_COLORS[i % PIE_COLORS.length]} />)}
                      </Pie>
                      <Tooltip {...CHART_TOOLTIP_STYLE} />
                    </PieChart>
                  </ResponsiveContainer>
                </div>
                <div className="flex flex-wrap justify-center gap-3 mt-1">
                  {pieData.map((d, i) => (
                    <div key={d.name} className="flex items-center gap-1.5 text-xs text-muted-foreground">
                      <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: PIE_COLORS[i] }} />
                      {d.name}
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="mode" className="mt-4">
          <Card className="border-border/40 bg-slate-900/60">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Mode Shift: Before vs After — 1,25,042 Agents</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="w-full h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={modeShiftData} layout="vertical">
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis type="number" stroke="#475569" tick={{ fontSize: 11 }} unit="%" />
                    <YAxis dataKey="name" type="category" stroke="#475569" tick={{ fontSize: 11 }} />
                    <Tooltip {...CHART_TOOLTIP_STYLE} formatter={(v: any) => `${v}%`} />
                    <Legend wrapperStyle={{ fontSize: 11 }} />
                    <Bar dataKey="before" fill="#334155" name="Before" radius={[0, 3, 3, 0]} />
                    <Bar dataKey="after" fill="#10b981" name="After" radius={[0, 3, 3, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="aqi" className="mt-4">
          <Card className="border-border/40 bg-slate-900/60">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Air Quality Index — TSPCB Hyderabad Sensor Network</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="w-full h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart data={aqiData}>
                    <defs>
                      <linearGradient id="pm25" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#ef4444" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#ef4444" stopOpacity={0} />
                      </linearGradient>
                      <linearGradient id="no2" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.3} />
                        <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                      </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="time" stroke="#475569" tick={{ fontSize: 11 }} />
                    <YAxis stroke="#475569" tick={{ fontSize: 11 }} />
                    <Tooltip {...CHART_TOOLTIP_STYLE} />
                    <Legend wrapperStyle={{ fontSize: 11 }} />
                    <Area type="monotone" dataKey="pm25" stroke="#ef4444" fill="url(#pm25)" name="PM2.5 (μg/m³)" strokeWidth={2} />
                    <Area type="monotone" dataKey="no2" stroke="#f59e0b" fill="url(#no2)" name="NO₂ (μg/m³)" strokeWidth={2} />
                  </AreaChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="economic" className="mt-4">
          <Card className="border-border/40 bg-slate-900/60">
            <CardHeader className="pb-2">
              <CardTitle className="text-sm">Economic Impact by Zone — Revenue Index (Baseline = 100)</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="w-full h-80">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={economicData}>
                    <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                    <XAxis dataKey="zone" stroke="#475569" tick={{ fontSize: 10 }} />
                    <YAxis stroke="#475569" tick={{ fontSize: 11 }} domain={[90, 130]} />
                    <Tooltip {...CHART_TOOLTIP_STYLE} />
                    <Legend wrapperStyle={{ fontSize: 11 }} />
                    <Bar dataKey="baseline" fill="#334155" name="Baseline" radius={[3, 3, 0, 0]} />
                    <Bar dataKey="scenario" fill="#22d3ee" name="Scenario Projection" radius={[3, 3, 0, 0]} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
