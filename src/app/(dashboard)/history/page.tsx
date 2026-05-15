import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Copy, Eye, RotateCcw, Trash2, Download, FileText, MapPin } from "lucide-react";
import { mockScenarios } from "@/lib/mock-data/scenarios";
import Link from "next/link";

const statusConfig: Record<string, { className: string; label: string }> = {
  active: { className: "bg-emerald-500/10 text-emerald-400 border-emerald-500/30", label: "Active" },
  simulating: { className: "bg-amber-500/10 text-amber-400 border-amber-500/30 animate-pulse", label: "Simulating" },
  draft: { className: "bg-slate-500/10 text-slate-400 border-slate-500/30", label: "Draft" },
  archived: { className: "bg-blue-500/10 text-blue-400 border-blue-500/30", label: "Archived" },
};

export default function HistoryPage() {
  return (
    <div className="space-y-6">
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <MapPin className="h-4 w-4 text-emerald-400" />
            <span className="text-xs text-emerald-400 font-medium">GHMC Hyderabad · Scenario Audit Trail</span>
          </div>
          <h1 className="text-3xl font-bold tracking-tight">Scenario History</h1>
          <p className="text-muted-foreground text-sm">Review, restore and manage all past Hyderabad simulations.</p>
        </div>
        <div className="flex gap-2">
          <Button variant="outline" size="sm" className="gap-1.5 border-slate-700/60">
            <Download className="h-3.5 w-3.5" /> Export History CSV
          </Button>
          <Button variant="outline" size="sm" className="gap-1.5 border-slate-700/60">
            <FileText className="h-3.5 w-3.5" /> Full Audit Report
          </Button>
        </div>
      </div>

      {/* Summary row */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: "Total Scenarios", value: mockScenarios.length.toString() },
          { label: "Active / Running", value: "2" },
          { label: "Total Agent Decisions", value: "3,42,180" },
          { label: "Avg Simulation Time", value: "52 sec" },
        ].map((s) => (
          <Card key={s.label} className="border-border/40 bg-slate-900/60 p-4">
            <p className="text-xs text-muted-foreground">{s.label}</p>
            <p className="text-2xl font-bold mt-1">{s.value}</p>
          </Card>
        ))}
      </div>

      <Card className="border-border/40 bg-slate-900/60 overflow-hidden">
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow className="border-border/40 hover:bg-transparent">
                <TableHead className="text-slate-400">Scenario ID</TableHead>
                <TableHead className="text-slate-400">Name</TableHead>
                <TableHead className="text-slate-400">Policy Area</TableHead>
                <TableHead className="text-slate-400">Run Date</TableHead>
                <TableHead className="text-slate-400">Status</TableHead>
                <TableHead className="text-slate-400">Satisfaction</TableHead>
                <TableHead className="text-slate-400">Creator</TableHead>
                <TableHead className="text-right text-slate-400">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {mockScenarios.map((sc) => {
                const statusCfg = statusConfig[sc.status] || statusConfig.draft;
                const area = sc.modifications?.[0]?.details?.road || sc.modifications?.[0]?.details?.operator || "GHMC Zone";
                return (
                  <TableRow key={sc.id} className="border-border/40 hover:bg-slate-800/30">
                    <TableCell className="font-mono text-xs text-slate-500">{sc.id}</TableCell>
                    <TableCell className="font-medium text-sm">{sc.name}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">{area}</TableCell>
                    <TableCell className="text-xs text-muted-foreground">
                      {new Date(sc.createdAt).toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })}
                    </TableCell>
                    <TableCell>
                      <Badge variant="outline" className={`capitalize text-[10px] ${statusCfg.className}`}>
                        {statusCfg.label}
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm font-semibold text-emerald-400">{sc.metrics.citizenSatisfaction}%</span>
                    </TableCell>
                    <TableCell className="text-xs text-muted-foreground">GHMC Planning Dept.</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-1">
                        <Link href="/simulation">
                          <Button variant="ghost" size="icon" className="h-7 w-7" title="View">
                            <Eye className="w-3.5 h-3.5 text-muted-foreground hover:text-cyan-400" />
                          </Button>
                        </Link>
                        <Button variant="ghost" size="icon" className="h-7 w-7" title="Clone">
                          <Copy className="w-3.5 h-3.5 text-muted-foreground hover:text-emerald-400" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-7 w-7" title="Download">
                          <Download className="w-3.5 h-3.5 text-muted-foreground hover:text-amber-400" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-7 w-7" title="Restore">
                          <RotateCcw className="w-3.5 h-3.5 text-muted-foreground" />
                        </Button>
                        <Button variant="ghost" size="icon" className="h-7 w-7" title="Delete">
                          <Trash2 className="w-3.5 h-3.5 text-muted-foreground hover:text-red-400" />
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                );
              })}
            </TableBody>
          </Table>
        </div>
      </Card>
    </div>
  );
}
