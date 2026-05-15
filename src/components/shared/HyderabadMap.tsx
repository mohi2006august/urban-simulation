"use client";

import React, { useState, useEffect } from "react";
import { Maximize2, Minimize2, Search, Navigation, MapPin, Car, Bus, Bike, Route } from "lucide-react";

export function HyderabadMap({
  className = "",
  height = 400,
  showAgents = false,
  showHeatmap = false,
  activeScenario = "",
  allowFullscreen = true,
}: {
  className?: string;
  height?: number | string;
  showAgents?: boolean;
  showHeatmap?: boolean;
  activeScenario?: string;
  allowFullscreen?: boolean;
}) {
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeLayer, setActiveLayer] = useState<"standard" | "traffic" | "transit" | "bicycling">("standard");

  const generateMapUrl = (query: string, layer: string) => {
    let url = "https://maps.google.com/maps?width=100%25&height=100%25&hl=en&ie=UTF8&iwloc=B&output=embed";
    
    if (query.toLowerCase().includes(" to ")) {
      const parts = query.toLowerCase().split(" to ");
      const from = encodeURIComponent(parts[0].trim() + ", Hyderabad");
      const to = encodeURIComponent(parts[1].trim() + ", Hyderabad");
      url += `&saddr=${from}&daddr=${to}`;
      if (layer === "transit") url += "&dirflg=r";
      if (layer === "bicycling") url += "&dirflg=b";
      if (layer === "traffic" || layer === "standard") url += "&dirflg=d";
    } else if (query.trim() !== "") {
      url += `&q=${encodeURIComponent(query.trim() + ", Hyderabad")}&z=14`;
    } else {
      url += `&q=${encodeURIComponent("Hyderabad, Telangana")}&z=12`;
    }

    if (layer === "traffic") url += `&layer=t`;
    else if (layer === "transit") url += `&layer=c`; 
    else if (layer === "bicycling") url += `&layer=b`;

    return url;
  };

  const [mapUrl, setMapUrl] = useState(generateMapUrl("", "standard"));

  useEffect(() => {
    // Only automatically re-render url when layer changes if we already ran a search or for default.
    setMapUrl(generateMapUrl(searchQuery, activeLayer));
  }, [activeLayer]);

  const handleSearch = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") {
       setMapUrl(generateMapUrl(searchQuery, activeLayer));
    }
  };

  const containerClasses = isFullscreen
    ? "fixed inset-0 z-[100] bg-[#0b1628] flex flex-col p-4"
    : `relative w-full overflow-hidden ${className}`;

  const mapStyle = isFullscreen ? { flexGrow: 1, width: "100%", position: "relative" as const } : { height, width: "100%" };

  return (
    <div className={containerClasses} style={isFullscreen ? {} : mapStyle}>
      {allowFullscreen && (
        <button
          onClick={() => setIsFullscreen(!isFullscreen)}
          className="absolute top-4 right-4 z-30 p-2 bg-slate-900/90 hover:bg-slate-800 text-white rounded-md border border-slate-600 transition-colors shadow-lg flex items-center gap-2 backdrop-blur-sm"
        >
          {isFullscreen ? <><Minimize2 size={16} /> Close</> : <><Maximize2 size={16} /> Expand</>}
        </button>
      )}

      {/* Floating Search Bar like Google Maps */}
      <div className="absolute top-4 left-1/2 -translate-x-1/2 z-30 w-[90%] max-w-md">
        <div className="flex flex-col gap-2">
          <div className="flex items-center bg-slate-900/90 backdrop-blur border border-slate-600 rounded-full shadow-lg px-4 py-2 hover:bg-slate-800/90 transition-colors focus-within:bg-slate-800/90 group">
            <Search size={16} className="text-slate-400 mr-2 group-focus-within:text-emerald-400" />
            <input 
              type="text" 
              placeholder="Search or route (e.g. 'Charminar to HITEC City')" 
              className="bg-transparent border-none text-xs text-white placeholder-slate-400 focus:outline-none w-full"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              onKeyDown={handleSearch}
            />
            <div className="w-[1px] h-4 bg-slate-600 mx-2"></div>
            <Route size={16} className="text-emerald-400 cursor-pointer hover:text-emerald-300" onClick={() => setMapUrl(generateMapUrl(searchQuery, activeLayer))} />
          </div>
          
          <div className="flex justify-center gap-2">
            <button 
              onClick={() => setActiveLayer(activeLayer === "traffic" ? "standard" : "traffic")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-medium transition-colors border shadow-md backdrop-blur-sm ${activeLayer === "traffic" ? "bg-amber-500/20 text-amber-300 border-amber-500/50" : "bg-slate-900/80 text-slate-300 border-slate-700/60 hover:bg-slate-800"}`}
            >
              <Car size={12} /> Live Traffic
            </button>
            <button 
              onClick={() => setActiveLayer(activeLayer === "transit" ? "standard" : "transit")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-medium transition-colors border shadow-md backdrop-blur-sm ${activeLayer === "transit" ? "bg-blue-500/20 text-blue-300 border-blue-500/50" : "bg-slate-900/80 text-slate-300 border-slate-700/60 hover:bg-slate-800"}`}
            >
              <Bus size={12} /> Public Transit
            </button>
            <button 
              onClick={() => setActiveLayer(activeLayer === "bicycling" ? "standard" : "bicycling")}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[10px] font-medium transition-colors border shadow-md backdrop-blur-sm ${activeLayer === "bicycling" ? "bg-emerald-500/20 text-emerald-300 border-emerald-500/50" : "bg-slate-900/80 text-slate-300 border-slate-700/60 hover:bg-slate-800"}`}
            >
              <Bike size={12} /> Bicycling
            </button>
          </div>
        </div>
      </div>

      {/* Locate Me button */}
      <div className="absolute bottom-16 right-4 z-20">
        <button className="p-2.5 bg-slate-900/90 hover:bg-slate-800 text-slate-200 hover:text-emerald-400 rounded-full border border-slate-600 transition-colors shadow-lg backdrop-blur-sm">
          <Navigation size={18} className="fill-current" />
        </button>
      </div>

      {/* Real Map Iframe (Styled to be dark mode) */}
      <div className={isFullscreen ? "relative w-full h-full rounded-xl overflow-hidden shadow-2xl border border-slate-700" : "absolute inset-0 w-full h-full"}>
        <iframe
          src={mapUrl}
          className="w-full h-full pointer-events-auto"
          style={{ border: 0, filter: 'invert(90%) hue-rotate(180deg) contrast(85%) opacity(85%)' }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        />

        {/* Mock Overlays (Pointer-events-none so we can interact with map) */}
        <div className="absolute inset-0 pointer-events-none z-10 w-full h-full overflow-hidden opacity-90 drop-shadow-lg mix-blend-screen">
          <svg viewBox="0 0 900 600" preserveAspectRatio="xMidYMid slice" className="w-full h-full">
              <defs>
                {/* Custom pattern for pedestrian zone */}
                <pattern id="pedestrian-pattern" width="8" height="8" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
                  <line x1="0" y1="0" x2="0" y2="8" stroke="#d8b4fe" strokeWidth="3" opacity="0.4" />
                </pattern>
                {/* Glow filter for realistic neon lines */}
                <filter id="glow" x="-20%" y="-20%" width="140%" height="140%">
                  <feGaussianBlur stdDeviation="3" result="blur" />
                  <feMerge>
                    <feMergeNode in="blur" />
                    <feMergeNode in="SourceGraphic" />
                  </feMerge>
                </filter>
              </defs>

              {/* Heatmap blobs */}
              {showHeatmap && (
                <g style={{ mixBlendMode: 'screen' }}>
                  <ellipse cx="450" cy="300" rx="140" ry="90" fill="#ef4444" opacity="0.3" filter="blur(25px)" />
                  <ellipse cx="320" cy="260" rx="90" ry="65" fill="#f97316" opacity="0.3" filter="blur(20px)" />
                  <ellipse cx="530" cy="350" rx="80" ry="55" fill="#eab308" opacity="0.3" filter="blur(20px)" />
                </g>
              )}

              {/* Live agents dots */}
              {showAgents && (
                <>
                  {[
                    {cx:320,cy:258,c:"#10b981"},{cx:405,cy:273,c:"#22d3ee"},{cx:480,cy:305,c:"#10b981"},
                    {cx:530,cy:248,c:"#f59e0b"},{cx:390,cy:330,c:"#22d3ee"},{cx:447,cy:390,c:"#a78bfa"},
                    {cx:280,cy:310,c:"#10b981"},{cx:620,cy:300,c:"#f59e0b"},{cx:560,cy:380,c:"#22d3ee"},
                    {cx:350,cy:195,c:"#10b981"},{cx:430,cy:230,c:"#a78bfa"},{cx:490,cy:180,c:"#f59e0b"},
                  ].map((a, i) => (
                    <circle key={i} cx={a.cx} cy={a.cy} r="6" fill={a.c} opacity="0.9">
                      <animate attributeName="r" values="4;8;4" dur={`${1.2+i*0.2}s`} repeatCount="indefinite" />
                    </circle>
                  ))}
                </>
              )}
          </svg>
        </div>

        {/* Global UI details for maps */}
        <div className="absolute bottom-4 left-4 flex items-center gap-2 z-10 pointer-events-none px-3 py-1.5 bg-slate-900/80 rounded border border-slate-700/50 backdrop-blur-sm">
          <div className="w-16 h-1.5 bg-emerald-400/80 rounded-full" />
          <span className="text-emerald-400 text-xs font-bold font-mono">5 km</span>
        </div>
      </div>
    </div>
  );
}
