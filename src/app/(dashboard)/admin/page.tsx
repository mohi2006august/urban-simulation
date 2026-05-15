import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import {
  UploadCloud, Database, RefreshCw, Settings2,
  Download, MapPin, CheckCircle, AlertTriangle, Cpu
} from "lucide-react";

export default function AdminPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <MapPin className="h-4 w-4 text-emerald-400" />
            <span className="text-xs text-emerald-400 font-medium">GHMC Hyderabad · System Administration</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight">Admin Panel</h1>
          <p className="text-muted-foreground text-sm">Manage maps, agents, SUMO engine and system settings.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-1.5 border-slate-700/60">
            <Download className="h-3.5 w-3.5" /> Export Config
          </Button>
        </div>
      </div>

      {/* System status */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "SUMO Engine", status: "Online", color: "text-emerald-400", icon: CheckCircle },
          { label: "Redis Cache", status: "Online", color: "text-emerald-400", icon: CheckCircle },
          { label: "PostGIS DB", status: "Online", color: "text-emerald-400", icon: CheckCircle },
          { label: "WebSocket", status: "4 alerts", color: "text-amber-400", icon: AlertTriangle },
        ].map((s) => (
          <Card key={s.label} className="border-border/40 bg-slate-900/60">
            <CardContent className="pt-4 pb-3 flex items-center gap-3">
              <s.icon className={`h-5 w-5 shrink-0 ${s.color}`} />
              <div>
                <p className="text-xs text-muted-foreground">{s.label}</p>
                <p className={`text-sm font-semibold ${s.color}`}>{s.status}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-6 grid-cols-1 lg:grid-cols-2">
        {/* Map Import */}
        <Card className="border-border/40 bg-slate-900/60">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <div className="p-1.5 bg-emerald-500/10 rounded-lg"><UploadCloud className="w-5 h-5 text-emerald-400" /></div>
              Hyderabad Urban Area Map Data
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-xs text-muted-foreground">Import OSMnx extracts or GHMC GeoJSON zoning files. Supports .osm, .geojson, .shp.</p>
            <div className="border-2 border-dashed border-slate-700/60 rounded-xl h-28 flex flex-col items-center justify-center gap-2 bg-slate-800/20 hover:bg-slate-800/40 transition-colors cursor-pointer">
              <UploadCloud className="h-6 w-6 text-slate-500" />
              <p className="text-xs font-medium text-slate-400">Drop Hyderabad .osm or .geojson files here</p>
              <p className="text-[10px] text-slate-600">or click to browse</p>
            </div>
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between text-muted-foreground">
                <span>Current map coverage</span>
                <span className="text-emerald-400 font-medium">625 km² GHMC area</span>
              </div>
              <Progress value={78} className="h-1.5" />
              <p className="text-[10px] text-slate-600">Last imported: GHMC 2026-Q1 zoning data · 16 Apr 2026</p>
            </div>
            <div className="flex gap-2">
              <Button size="sm" className="flex-1 bg-emerald-500/80 hover:bg-emerald-500 text-black">Process Map</Button>
              <Button variant="outline" size="sm" className="gap-1.5 border-slate-700/60">
                <Download className="h-3.5 w-3.5" /> Download Current
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Agent Generation */}
        <Card className="border-border/40 bg-slate-900/60">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <div className="p-1.5 bg-cyan-500/10 rounded-lg"><Database className="w-5 h-5 text-cyan-400" /></div>
              Hyderabad Citizen Agent Database
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <p className="text-xs text-muted-foreground">Synthesize demographic-accurate citizens using GHMC Census 2026 data and Telangana household survey.</p>
            <div className="space-y-2 text-xs">
              {[
                { label: "Total Synthesized Agents", value: "1,25,042", color: "text-white" },
                { label: "HITEC City Commuters", value: "18,421", color: "text-cyan-400" },
                { label: "Old City Residents", value: "24,880", color: "text-amber-400" },
                { label: "TSRTC Bus Users", value: "48,220", color: "text-blue-400" },
                { label: "Last population refresh", value: "16 Apr 2026", color: "text-slate-400" },
              ].map((r) => (
                <div key={r.label} className="flex justify-between border-b border-slate-800/60 pb-1.5">
                  <span className="text-muted-foreground">{r.label}</span>
                  <span className={`font-mono font-semibold ${r.color}`}>{r.value}</span>
                </div>
              ))}
            </div>
            <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
              <div className="h-full bg-gradient-to-r from-cyan-500 to-emerald-500 w-4/5 rounded-full" />
            </div>
            <div className="flex gap-2">
              <Button variant="secondary" size="sm" className="flex-1 gap-1.5">
                <RefreshCw className="w-3.5 h-3.5" /> Regenerate Population
              </Button>
              <Button variant="outline" size="sm" className="gap-1.5 border-slate-700/60">
                <Download className="h-3.5 w-3.5" /> Export CSV
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* SUMO Config */}
        <Card className="border-border/40 bg-slate-900/60 lg:col-span-2">
          <CardHeader className="pb-3">
            <CardTitle className="text-base flex items-center gap-2">
              <div className="p-1.5 bg-purple-500/10 rounded-lg"><Cpu className="w-5 h-5 text-purple-400" /></div>
              SUMO Traffic Simulation Engine
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[
                { label: "Service Status", value: "Online ✓", color: "text-emerald-400" },
                { label: "Active Jobs", value: "2 running", color: "text-amber-400" },
                { label: "Queue Length", value: "0 pending", color: "text-slate-300" },
                { label: "Avg Processing", value: "52 sec", color: "text-slate-300" },
                { label: "SUMO Version", value: "v1.16.0", color: "text-slate-300" },
                { label: "Road Segments", value: "4,21,830", color: "text-cyan-400" },
                { label: "Junctions", value: "38,420", color: "text-cyan-400" },
                { label: "Coverage Area", value: "625 km²", color: "text-emerald-400" },
              ].map((m) => (
                <div key={m.label} className="p-3 bg-slate-800/50 rounded-xl border border-slate-700/40">
                  <p className="text-[10px] text-muted-foreground mb-0.5">{m.label}</p>
                  <p className={`text-sm font-bold font-mono ${m.color}`}>{m.value}</p>
                </div>
              ))}
            </div>
            <div className="flex gap-2 mt-4">
              <Button variant="outline" size="sm" className="gap-1.5 border-slate-700/60">
                <Settings2 className="h-3.5 w-3.5" /> Engine Settings
              </Button>
              <Button variant="outline" size="sm" className="gap-1.5 border-slate-700/60">
                <Download className="h-3.5 w-3.5" /> Download Logs
              </Button>
              <Button variant="destructive" size="sm" className="gap-1.5 ml-auto">
                Flush Queue
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
