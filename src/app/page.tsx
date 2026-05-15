import Link from "next/link";
import { ArrowRight, Activity, Map, PlayCircle, BarChart3, Database } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-transparent flex flex-col relative overflow-hidden">
      {/* Decorative top glows */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-3xl h-[400px] bg-emerald-500/20 blur-[120px] rounded-full pointer-events-none -z-10 animate-pulse delay-500" />
      
      {/* Navigation */}
      <nav className="w-full flex items-center justify-between p-6 px-4 md:px-10 z-20 animate-in fade-in slide-in-from-top-4 duration-700">
        <div className="flex items-center gap-3">
          <div className="p-2 bg-emerald-500/10 rounded-xl border border-emerald-500/20 backdrop-blur-md">
            <Activity className="h-6 w-6 text-emerald-400" />
          </div>
          <span className="text-xl font-bold tracking-tight text-white">Urban Sim</span>
        </div>
        <div className="flex gap-4">
          <Link href="/login" className="hidden sm:block">
            <Button variant="ghost" className="text-slate-300 hover:text-white glass-panel border-0">Sign In</Button>
          </Link>
          <Link href="/login">
            <Button className="bg-emerald-500 hover:bg-emerald-400 text-black font-semibold rounded-xl px-6 shadow-[0_0_20px_rgba(16,185,129,0.3)] transition-all mr-4 sm:mr-0">
              Launch Platform
            </Button>
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="flex-1 flex flex-col items-center justify-center text-center px-4 z-10 pb-20">
        <div className="animate-in fade-in zoom-in-95 slide-in-from-bottom-12 duration-1000 fill-mode-forwards">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full glass-panel mb-8 border border-emerald-500/30 text-xs font-medium text-emerald-400 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
            </span>
            Targeting Hyderabad Scenario Models V2.1
          </div>
          
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-extrabold text-transparent bg-clip-text bg-gradient-to-br from-white via-slate-200 to-slate-500 max-w-5xl tracking-tight mb-6 leading-tight pb-2">
            The Digital Twin for <br/> <span className="text-transparent bg-clip-text bg-gradient-to-r from-emerald-400 to-cyan-400">Next-Gen Planning.</span>
          </h1>
          
          <p className="text-lg md:text-xl text-slate-400 max-w-2xl mx-auto mb-10 leading-relaxed font-light">
            Harness agentic AI to simulate traffic flows, ecological impact, and economic outcomes prior to groundbreaking. Build the cities of tomorrow, safely.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/login">
              <Button className="h-14 px-8 text-base bg-emerald-500 hover:bg-emerald-400 text-black font-bold rounded-2xl shadow-[0_0_30px_rgba(16,185,129,0.4)] transition-all hover:scale-105 hover:-translate-y-1">
                Go to Dashboard <ArrowRight className="ml-2 h-5 w-5" />
              </Button>
            </Link>
            <Button variant="outline" className="h-14 px-8 text-base glass-panel text-white hover:bg-white/10 hover:text-emerald-300 rounded-2xl border-white/10 transition-all hover:scale-105">
              <PlayCircle className="mr-2 h-5 w-5 text-emerald-400" /> Watch Trailer
            </Button>
          </div>
        </div>

        {/* Feature Grid Animation */}
        <div className="mt-28 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl w-full text-left animate-in fade-in slide-in-from-bottom-24 duration-1000 delay-500 fill-mode-forwards opacity-0">
          <div className="glass-panel p-8 rounded-3xl hover:bg-white/10 hover:-translate-y-2 transition-all duration-300 cursor-default shadow-xl border-white/5">
             <div className="p-3 bg-blue-500/10 w-fit rounded-xl mb-5 border border-blue-500/20"><Map className="h-6 w-6 text-blue-400"/></div>
             <h3 className="text-white font-semibold text-lg mb-2">Live Geocoding</h3>
             <p className="text-slate-400 text-sm leading-relaxed">Visualize traffic loads instantly atop dynamic map architectures utilizing Google Maps integration.</p>
          </div>
          <div className="glass-panel p-8 rounded-3xl hover:bg-white/10 hover:-translate-y-2 transition-all duration-300 cursor-default shadow-xl border-white/5 relative overflow-hidden">
             <div className="absolute top-0 right-0 w-32 h-32 bg-amber-500/10 rounded-full blur-3xl -z-10" />
             <div className="p-3 bg-amber-500/10 w-fit rounded-xl mb-5 border border-amber-500/20"><BarChart3 className="h-6 w-6 text-amber-400"/></div>
             <h3 className="text-white font-semibold text-lg mb-2">Predictive Analytics</h3>
             <p className="text-slate-400 text-sm leading-relaxed">Review air-quality and commute-time heuristic shifts across multiple parameters before policies are enacted.</p>
          </div>
          <div className="glass-panel p-8 rounded-3xl hover:bg-white/10 hover:-translate-y-2 transition-all duration-300 cursor-default shadow-xl border-white/5">
             <div className="p-3 bg-purple-500/10 w-fit rounded-xl mb-5 border border-purple-500/20"><Database className="h-6 w-6 text-purple-400"/></div>
             <h3 className="text-white font-semibold text-lg mb-2">Native ADK Engine</h3>
             <p className="text-slate-400 text-sm leading-relaxed">Populate your virtual city with tens of thousands of responsive micro-agents driven by behavior algorithms.</p>
          </div>
        </div>
      </main>
    </div>
  );
}
