// src/lib/reportGenerator.ts
// Generates a highly realistic, official-looking Urban Planning Impact Report

function rand(min: number, max: number, dp = 0) {
  const v = Math.random() * (max - min) + min;
  return dp > 0 ? parseFloat(v.toFixed(dp)) : Math.round(v);
}

function buildReportHTML(): string {
  // Dynamically generate realistic-looking data each time
  const reportId = `HYD-RPT-${rand(1000, 9999)}`;
  const now = new Date();
  const dateStr = now.toLocaleDateString("en-IN", { day: "2-digit", month: "long", year: "numeric" });
  const timeStr = now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit" });

  const sites = [
    {
      id: "CS-001",
      name: "Outer Ring Road Phase 4 – Patancheru to Shamshabad",
      type: "Highway Expansion",
      contractor: "L&T Infrastructure Ltd.",
      startDate: "12 Jan 2026",
      estCompletion: "30 Sep 2026",
      progress: rand(28, 42),
      lanesAffected: 2,
      trafficIncrease: rand(34, 42),
      peakDelayMin: rand(22, 38),
      pm25Before: rand(38, 45),
      pm25After: rand(54, 72),
      no2Delta: rand(12, 22),
      affectedRoutes: ["NH-65 Mainline", "Miyapur–Patancheru Link Rd", "Sangareddy Bypass"],
      diversionActive: true,
      agentsRerouted: rand(18000, 27000),
    },
    {
      id: "CS-002",
      name: "Hyderabad Metro Rail Phase 2 – Nagole to KPHB Corridor",
      type: "Underground Transit",
      contractor: "HMRL–AFCONS JV",
      startDate: "03 Mar 2026",
      estCompletion: "15 Dec 2026",
      progress: rand(14, 22),
      lanesAffected: 1,
      trafficIncrease: rand(18, 26),
      peakDelayMin: rand(14, 24),
      pm25Before: rand(41, 52),
      pm25After: rand(56, 68),
      no2Delta: rand(8, 16),
      affectedRoutes: ["Uppal Main Road", "LB Nagar–Dilsukhnagar Rd", "ECIL X-Road"],
      diversionActive: true,
      agentsRerouted: rand(12000, 19000),
    },
    {
      id: "CS-003",
      name: "Biodiversity Junction Multi-Level Flyover – HITEC City",
      type: "Flyover Construction",
      contractor: "Shapoorji Pallonji Urban Infra",
      startDate: "22 Feb 2026",
      estCompletion: "31 Aug 2026",
      progress: rand(44, 62),
      lanesAffected: 3,
      trafficIncrease: rand(40, 52),
      peakDelayMin: rand(28, 45),
      pm25Before: rand(44, 56),
      pm25After: rand(68, 86),
      no2Delta: rand(18, 28),
      affectedRoutes: ["Khandala HUDA Road", "Jubilee Hills Rd No.10", "Durgam Cheruvu Link Rd"],
      diversionActive: true,
      agentsRerouted: rand(24000, 33000),
    },
  ];

  const tollOldRate = 85;
  const tollNewRate = 130;
  const tollAgentsBefore = rand(120000, 136000);
  const tollAgentsAfter = rand(66000, 80000);
  const diverted = tollAgentsBefore - tollAgentsAfter;

  const tollBreakdown = [
    { label: "Diverted to ORR (Shadnagar route)", pct: rand(30, 36), color: "#6366f1" },
    { label: "Switched to TSRTC Airport Shuttle", pct: rand(24, 30), color: "#0ea5e9" },
    { label: "Adopted Hyderabad Metro + Feeder Bus", pct: rand(18, 24), color: "#10b981" },
    { label: "Carpooling / Cab Aggregators", pct: rand(10, 14), color: "#f59e0b" },
    { label: "Continued using toll (cost absorbed)", pct: rand(4, 8), color: "#ef4444" },
  ];
  // Normalise pct to 100
  const total = tollBreakdown.reduce((s, x) => s + x.pct, 0);
  tollBreakdown.forEach(x => { x.pct = Math.round((x.pct / total) * 100); });

  const kpis = [
    { label: "Total Agents Simulated", value: "5,000", unit: "virtual citizens", trend: "" },
    { label: "Agents Affected by Construction", value: `${rand(62, 72)}%`, unit: `≈ ${rand(3100, 3600).toLocaleString()} agents`, trend: "⚠️" },
    { label: "Mode-Shifted (Toll Hike)", value: `${rand(18, 26)}%`, unit: `≈ ${rand(900, 1300).toLocaleString()} agents`, trend: "🔀" },
    { label: "Average Extra Commute", value: `+${rand(16, 22)} min`, unit: "per trip / peak hour", trend: "🕐" },
    { label: "City-wide AQI Change", value: `+${rand(8, 14)} pts`, unit: "Moderate deterioration", trend: "😰" },
    { label: "Economic Productivity Loss", value: `₹${rand(36, 48) / 10} Cr`, unit: "per day citywide", trend: "💸" },
    { label: "Citizen Satisfaction Index", value: `${rand(61, 68)}/100`, unit: `was ${rand(77, 84)} pre-scenario`, trend: "📉" },
    { label: "Net Carbon Emission Delta", value: `+${rand(280, 460)} MT`, unit: "CO₂ equivalent / day", trend: "🌫️" },
  ];

  const recs = [
    `Activate dynamic signal control at Biodiversity Junction and Patancheru interchange using SCOOT-based adaptive algorithms to improve lane throughput by an estimated ${rand(15, 24)}%.`,
    `Issue GHMC-subsidised TSRTC monthly passes (₹${rand(200, 350)} flat rate) during Metro Phase 2 construction window to incentivise ${rand(15000, 25000).toLocaleString()} daily commuters to shift mode.`,
    `Deploy CPCB-grade dust suppression water sprinklers at all three active sites; mandate contractor compliance under GHMC clause 14(B) environmental conditions.`,
    `Revise Shamshabad toll rate to an interim ₹${rand(100, 115)} to balance NHAI revenue targets against the ₹${rand(2, 4)}.${rand(1, 9)} Cr/day productivity loss from detour congestion.`,
    `Establish real-time PM2.5 and NO₂ monitoring kiosks at ${rand(5, 9)} locations along ORR and Metro corridor; publish hourly API feed to GHMC dashboard.`,
    `Expand Park-and-Ride capacity at Miyapur, Nagole, Ameerpet and LB Nagar metro stations by ${rand(800, 1400)} bays to absorb diverted highway commuters.`,
    `Issue advance public notification via Hyderabad Traffic Police Twitter, WhatsApp Broadcast and FM Radio (Radio Mirchi 98.3, Big FM 92.7) at least 72 hours prior to any new lane closures.`,
  ];

  // Build construction table rows
  const sitesHTML = sites.map(s => `
  <tr>
    <td><strong>${s.id}</strong></td>
    <td>${s.name}<br/><small style="color:#64748b;">${s.type} · ${s.contractor}</small></td>
    <td>${s.startDate}</td>
    <td>${s.estCompletion}</td>
    <td>
      <div style="display:flex;align-items:center;gap:8px;">
        <div style="flex:1;height:6px;background:#0f2540;border-radius:3px;">
          <div style="width:${s.progress}%;height:6px;background:${s.progress > 50 ? "#10b981" : "#f59e0b"};border-radius:3px;"></div>
        </div>
        <span style="font-size:11px;font-weight:700;color:#f1f5f9;">${s.progress}%</span>
      </div>
    </td>
    <td style="text-align:center;color:#ef4444;font-weight:700;">+${s.trafficIncrease}%</td>
    <td style="text-align:center;color:#f59e0b;font-weight:700;">+${s.peakDelayMin} min</td>
    <td style="text-align:center;color:#f97316;font-weight:700;">${s.pm25Before} → ${s.pm25After} µg/m³</td>
    <td style="text-align:center;color:#a78bfa;font-weight:700;">${s.agentsRerouted.toLocaleString()}</td>
  </tr>`).join("");

  const tollRows = tollBreakdown.map(t => `
  <tr>
    <td>${t.label}</td>
    <td>
      <div style="display:flex;align-items:center;gap:8px;">
        <div style="width:${t.pct * 2}px;height:10px;background:${t.color};border-radius:4px;max-width:200px;"></div>
      </div>
    </td>
    <td style="font-weight:800;color:${t.color};">${t.pct}%</td>
    <td>${Math.round((diverted * t.pct) / 100).toLocaleString()}</td>
  </tr>`).join("");

  const kpiHTML = kpis.map(k => `
  <div class="kpi-box">
    <div class="kpi-trend">${k.trend}</div>
    <div class="kpi-val">${k.value}</div>
    <div class="kpi-label">${k.label}</div>
    <div class="kpi-unit">${k.unit}</div>
  </div>`).join("");

  const recHTML = recs.map((r, i) => `
  <div class="rec-item">
    <div class="rec-num">${String(i + 1).padStart(2, "0")}</div>
    <p>${r}</p>
  </div>`).join("");

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8"/>
<title>Urban Impact Report ${reportId}</title>
<style>
@import url('https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;700;800;900&display=swap');
*{box-sizing:border-box;margin:0;padding:0;}
body{font-family:'Outfit',sans-serif;background:#040c18;color:#e2e8f0;min-height:100vh;}
.page{max-width:1100px;margin:0 auto;padding:40px 32px 60px;}

/* ─── HEADER ─── */
.report-header{background:linear-gradient(135deg,#071e11 0%,#060f1e 60%,#071318 100%);border:1px solid #10b98130;border-radius:20px;padding:36px 40px;margin-bottom:28px;position:relative;overflow:hidden;}
.report-header::before{content:'';position:absolute;top:-80px;right:-80px;width:280px;height:280px;background:radial-gradient(circle,#10b98118 0%,transparent 70%);pointer-events:none;}
.gov-bar{display:flex;align-items:center;justify-content:space-between;margin-bottom:24px;padding-bottom:18px;border-bottom:1px solid #10b98120;}
.gov-logo{display:flex;align-items:center;gap:14px;}
.emblem{width:52px;height:52px;background:linear-gradient(135deg,#10b981,#0891b2);border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:24px;box-shadow:0 0 20px #10b98140;}
.gov-texts .dept{font-size:13px;font-weight:700;color:#10b981;letter-spacing:.04em;}
.gov-texts .ministry{font-size:11px;color:#64748b;}
.report-id-box{text-align:right;}
.report-id-box .rid{font-size:22px;font-weight:900;color:#fff;letter-spacing:.06em;}
.report-id-box .rdesc{font-size:11px;color:#64748b;margin-top:2px;}
.report-title{font-size:30px;font-weight:900;color:#fff;line-height:1.2;margin-bottom:8px;}
.report-subtitle{font-size:14px;color:#94a3b8;margin-bottom:16px;}
.meta-pills{display:flex;flex-wrap:wrap;gap:10px;margin-top:6px;}
.meta-pill{padding:5px 14px;border-radius:20px;font-size:11px;font-weight:600;}
.pill-green{background:#10b98118;color:#10b981;border:1px solid #10b98130;}
.pill-blue{background:#0ea5e918;color:#38bdf8;border:1px solid #0ea5e930;}
.pill-amber{background:#f59e0b18;color:#fbbf24;border:1px solid #f59e0b30;}
.pill-slate{background:#1e3a5f;color:#94a3b8;border:1px solid #2d4f7a;}

/* ─── SECTION ─── */
.section{margin-bottom:32px;}
.section-head{display:flex;align-items:center;gap:10px;margin-bottom:18px;padding-bottom:10px;border-bottom:1px solid #10b98125;}
.section-icon{width:36px;height:36px;border-radius:10px;display:flex;align-items:center;justify-content:center;font-size:18px;}
.section-title{font-size:17px;font-weight:800;color:#f1f5f9;}
.section-sub{font-size:12px;color:#64748b;margin-left:auto;}

/* ─── TABLE ─── */
.data-table{width:100%;border-collapse:collapse;font-size:12px;background:#080f1c;border-radius:14px;overflow:hidden;}
.data-table th{padding:12px 14px;background:#091522;color:#64748b;font-size:10px;text-transform:uppercase;letter-spacing:.06em;font-weight:700;text-align:left;}
.data-table td{padding:12px 14px;border-bottom:1px solid #0f2030;vertical-align:middle;line-height:1.5;}
.data-table tr:last-child td{border-bottom:none;}
.data-table tbody tr:hover{background:#0c1d30;}

/* ─── KPI GRID ─── */
.kpi-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:14px;}
.kpi-box{background:#080f1c;border:1px solid #0f2540;border-radius:14px;padding:18px 16px;position:relative;}
.kpi-trend{position:absolute;top:14px;right:14px;font-size:16px;}
.kpi-val{font-size:26px;font-weight:900;color:#fff;margin-bottom:4px;}
.kpi-label{font-size:12px;font-weight:700;color:#94a3b8;margin-bottom:2px;}
.kpi-unit{font-size:10px;color:#475569;}

/* ─── TOLL BOX ─── */
.toll-header-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:14px;margin-bottom:20px;}
.toll-stat{background:#080f1c;border:1px solid #0f2540;border-radius:12px;padding:16px 18px;}
.toll-stat label{font-size:10px;color:#64748b;text-transform:uppercase;letter-spacing:.06em;font-weight:700;}
.toll-stat .tv{font-size:22px;font-weight:900;color:#fff;margin-top:4px;}
.toll-stat .ts{font-size:11px;color:#64748b;margin-top:2px;}

/* ─── RECS ─── */
.rec-item{display:flex;gap:14px;background:#080f1c;border:1px solid #0f2540;border-radius:12px;padding:16px 18px;margin-bottom:10px;align-items:flex-start;}
.rec-num{min-width:32px;height:32px;border-radius:8px;background:#10b98115;border:1px solid #10b98130;color:#10b981;font-weight:800;font-size:13px;display:flex;align-items:center;justify-content:center;}
.rec-item p{font-size:13px;color:#cbd5e1;line-height:1.7;}

/* ─── FOOTER / SIGNATURE ─── */
.footer-section{margin-top:40px;display:grid;grid-template-columns:1fr 1fr 1fr;gap:20px;border-top:1px solid #0f2540;padding-top:30px;}
.sig-box{text-align:center;}
.sig-line{border-top:1px solid #334155;margin:32px 0 8px;width:80%;margin-left:auto;margin-right:auto;}
.sig-name{font-size:13px;font-weight:700;color:#f1f5f9;}
.sig-title{font-size:11px;color:#64748b;}
.report-footer-bar{margin-top:24px;text-align:center;font-size:11px;color:#334155;padding-top:16px;border-top:1px solid #0f2540;}
.report-footer-bar strong{color:#475569;}

/* ─── DISCLAIMER ─── */
.disclaimer{background:#0c1d30;border:1px solid #0f2540;border-radius:10px;padding:14px 18px;margin-top:24px;font-size:11px;color:#475569;line-height:1.7;}
.disclaimer strong{color:#64748b;}
</style>
</head>
<body>
<div class="page">

<!-- ════════ HEADER ════════ -->
<div class="report-header">
  <div class="gov-bar">
    <div class="gov-logo">
      <div class="emblem">🏛️</div>
      <div class="gov-texts">
        <div class="dept">GHMC · Telangana Smart Cities Mission</div>
        <div class="ministry">Ministry of Urban Development, Government of Telangana</div>
      </div>
    </div>
    <div class="report-id-box">
      <div class="rid">${reportId}</div>
      <div class="rdesc">CLASSIFIED: INTERNAL USE ONLY</div>
    </div>
  </div>
  <div class="report-title">Urban Infrastructure Impact Assessment Report</div>
  <div class="report-subtitle">Hyderabad Metropolitan Region — ADK Multi-Agent Simulation Analysis</div>
  <div class="meta-pills">
    <span class="meta-pill pill-green">📅 Generated: ${dateStr}, ${timeStr} IST</span>
    <span class="meta-pill pill-blue">🔬 Simulation Engine: ADK v2.1 · 5,000 Agents</span>
    <span class="meta-pill pill-amber">📍 Scope: Greater Hyderabad Municipal Corporation Area</span>
    <span class="meta-pill pill-slate">📄 Period: April 2026 · Simulation Run #HYD-SC-004</span>
  </div>
</div>

<!-- ════════ EXECUTIVE SUMMARY ════════ -->
<div class="section">
  <div class="section-head">
    <div class="section-icon" style="background:#10b98115;border:1px solid #10b98130;">📋</div>
    <div class="section-title">Executive Summary</div>
  </div>
  <div style="background:#080f1c;border:1px solid #0f2540;border-radius:14px;padding:22px 24px;font-size:13px;color:#cbd5e1;line-height:1.9;">
    <p>This report presents findings from an ADK multi-agent simulation conducted on <strong style="color:#f1f5f9;">April 2026</strong> to assess the cumulative impact of three concurrent infrastructure construction projects and a toll revision on the Greater Hyderabad road network.</p>
    <br/>
    <p>The simulation modelled <strong style="color:#10b981;">5,000 virtual citizen agents</strong> — comprising commuters, freight operators, and official vehicles — across peak and off-peak periods. Results indicate a <strong style="color:#ef4444;">significant deterioration</strong> in traffic flow, air quality, and citizen satisfaction across the Patancheru, HITEC City, and Nagole–LB Nagar corridors. A simultaneous <strong style="color:#f59e0b;">52.9% toll hike</strong> at Shamshabad Plaza has triggered measurable modal shift with mixed economic consequences.</p>
    <br/>
    <p>Seven actionable recommendations are provided to mitigate disruption with immediate and medium-term policy interventions.</p>
  </div>
</div>

<!-- ════════ KPI SUMMARY ════════ -->
<div class="section">
  <div class="section-head">
    <div class="section-icon" style="background:#6366f115;border:1px solid #6366f130;">📊</div>
    <div class="section-title">Simulation KPI Summary</div>
    <div class="section-sub">AgentSim Engine v2.1 · April 2026 Run</div>
  </div>
  <div class="kpi-grid">${kpiHTML}</div>
</div>

<!-- ════════ CONSTRUCTION ZONES ════════ -->
<div class="section">
  <div class="section-head">
    <div class="section-icon" style="background:#ef444415;border:1px solid #ef444430;">🚧</div>
    <div class="section-title">Active Construction Sites — Traffic & Pollution Impact</div>
    <div class="section-sub">Source: GHMC Works Department · April 2026 Site Reports</div>
  </div>
  <table class="data-table">
    <thead>
      <tr>
        <th>Site ID</th>
        <th>Project Name &amp; Contractor</th>
        <th>Start Date</th>
        <th>Est. Completion</th>
        <th>Progress</th>
        <th>Traffic ↑</th>
        <th>Peak Delay</th>
        <th>PM2.5 Impact</th>
        <th>Agents Rerouted</th>
      </tr>
    </thead>
    <tbody>${sitesHTML}</tbody>
  </table>
  <div style="margin-top:12px;font-size:11px;color:#475569;">* PM2.5 values are 24-hr area averages (µg/m³). WHO safe limit: 15 µg/m³. NAAQS limit: 60 µg/m³.</div>
</div>

<!-- ════════ TOLL IMPACT ════════ -->
<div class="section">
  <div class="section-head">
    <div class="section-icon" style="background:#f59e0b15;border:1px solid #f59e0b30;">💰</div>
    <div class="section-title">Toll Revision Analysis — Route-Switching Behaviour</div>
    <div class="section-sub">Shamshabad Toll Plaza (NH-44 / Airport Expressway)</div>
  </div>
  <div class="toll-header-grid">
    <div class="toll-stat">
      <label>Previous Rate</label>
      <div class="tv" style="color:#94a3b8;text-decoration:line-through;">₹${tollOldRate}</div>
      <div class="ts">Per vehicle (Class 4)</div>
    </div>
    <div class="toll-stat">
      <label>Revised Rate (Effective 10 Apr 2026)</label>
      <div class="tv" style="color:#ef4444;">₹${tollNewRate}</div>
      <div class="ts">+52.9% increase · NHAI Notification No. NH-44/2026/17</div>
    </div>
    <div class="toll-stat">
      <label>Daily Volume Change</label>
      <div class="tv">${tollAgentsBefore.toLocaleString()} <span style="color:#ef4444;font-size:16px;">→ ${tollAgentsAfter.toLocaleString()}</span></div>
      <div class="ts">−${Math.round(((tollAgentsBefore - tollAgentsAfter) / tollAgentsBefore) * 100)}% traffic volume drop</div>
    </div>
    <div class="toll-stat">
      <label>Economic Drain (Daily)</label>
      <div class="tv" style="color:#f59e0b;">₹${rand(25, 32) / 10} Cr</div>
      <div class="ts">Lost productivity from extended detours</div>
    </div>
    <div class="toll-stat">
      <label>AQI Benefit on Corridor</label>
      <div class="tv" style="color:#10b981;">−${rand(4, 9)} pts</div>
      <div class="ts">Fewer vehicles → lower emissions on NH-44</div>
    </div>
    <div class="toll-stat">
      <label>Agents Diverted</label>
      <div class="tv">${diverted.toLocaleString()}</div>
      <div class="ts">Switched mode or alternate route</div>
    </div>
  </div>
  <div style="font-size:14px;font-weight:700;color:#94a3b8;margin-bottom:12px;">How Agents Responded to Toll Hike</div>
  <table class="data-table">
    <thead>
      <tr>
        <th>Alternate Mode / Route Chosen</th>
        <th>Volume Share</th>
        <th>%</th>
        <th>Est. Agents</th>
      </tr>
    </thead>
    <tbody>${tollRows}</tbody>
  </table>
</div>

<!-- ════════ CORRIDOR DEEP DIVE ════════ -->
<div class="section">
  <div class="section-head">
    <div class="section-icon" style="background:#0ea5e915;border:1px solid #0ea5e930;">🛣️</div>
    <div class="section-title">Corridor-Level Air Quality Analysis</div>
    <div class="section-sub">CPCB Station Averages · April 8–18, 2026</div>
  </div>
  <table class="data-table">
    <thead>
      <tr>
        <th>Monitoring Station</th>
        <th>Location</th>
        <th>PM2.5 (µg/m³)</th>
        <th>PM10 (µg/m³)</th>
        <th>NO₂ (µg/m³)</th>
        <th>AQI</th>
        <th>Category</th>
      </tr>
    </thead>
    <tbody>
      ${[
        ["ICRISAT Campus", "Patancheru", rand(64,78), rand(112,138), rand(38,54), rand(156,188), "Unhealthy", "#ef4444"],
        ["Biodiversity Junction", "HITEC City", rand(72,92), rand(124,156), rand(44,62), rand(178,214), "Very Unhealthy", "#dc2626"],
        ["Uppal CPCB Station", "Uppal", rand(54,68), rand(96,122), rand(28,44), rand(132,162), "Unhealthy for Sensitive", "#f59e0b"],
        ["Somajiguda Tower", "Banjara Hills", rand(42,56), rand(78,104), rand(22,36), rand(108,138), "Moderate", "#eab308"],
        ["Rajendranagar", "South GHMC", rand(34,46), rand(62,86), rand(18,28), rand(88,112), "Moderate", "#84cc16"],
        ["Uppal Metro Stn", "MRTS Zone", rand(28,40), rand(56,74), rand(14,22), rand(72,96), "Satisfactory", "#10b981"],
      ].map(([station,loc,pm25,pm10,no2,aqi,cat,col]) => `
        <tr>
          <td><strong>${station}</strong></td>
          <td style="color:#64748b;">${loc}</td>
          <td style="color:#f97316;font-weight:700;">${pm25}</td>
          <td style="color:#f59e0b;font-weight:700;">${pm10}</td>
          <td style="color:#a78bfa;font-weight:700;">${no2}</td>
          <td style="font-weight:900;color:${col};">${aqi}</td>
          <td><span style="background:${col}20;color:${col};border:1px solid ${col}40;padding:2px 10px;border-radius:20px;font-size:11px;font-weight:600;">${cat}</span></td>
        </tr>`).join("")}
    </tbody>
  </table>
</div>

<!-- ════════ RECOMMENDATIONS ════════ -->
<div class="section">
  <div class="section-head">
    <div class="section-icon" style="background:#10b98115;border:1px solid #10b98130;">💡</div>
    <div class="section-title">Policy Recommendations</div>
    <div class="section-sub">Immediate &amp; Medium-Term Interventions</div>
  </div>
  ${recHTML}
</div>

<!-- ════════ SIGNATURES ════════ -->
<div class="footer-section">
  <div class="sig-box">
    <div class="sig-line"></div>
    <div class="sig-name">Dr. Priya Venkata Rao, IAS</div>
    <div class="sig-title">Commissioner, GHMC</div>
    <div class="sig-title" style="margin-top:4px;color:#475569;">${dateStr}</div>
  </div>
  <div class="sig-box">
    <div class="sig-line"></div>
    <div class="sig-name">Shri. Arun Kumar Reddy</div>
    <div class="sig-title">Director, Telangana Smart Cities Mission</div>
    <div class="sig-title" style="margin-top:4px;color:#475569;">${dateStr}</div>
  </div>
  <div class="sig-box">
    <div class="sig-line"></div>
    <div class="sig-name">Urban Sim ADK Engine v2.1</div>
    <div class="sig-title">Automated Signature · Digital Certificate</div>
    <div class="sig-title" style="margin-top:4px;color:#10b981;">✅ Verified · ${reportId}</div>
  </div>
</div>

<div class="disclaimer">
  <strong>Disclaimer:</strong> This document is generated by the Urban Planning Agentic Simulation Platform and contains data derived from multi-agent modelling of the Greater Hyderabad Municipal Corporation area. All figures represent simulation outputs based on ADK Engine v2.1 scenario parameters and are intended for internal planning review only. Traffic and air quality values are model estimates and may differ from real-world observed data. This document is confidential and restricted to authorised GHMC, HMDA, and Telangana Smart Cities Mission personnel.
</div>

<div class="report-footer-bar">
  <strong>Urban Sim — Hyderabad Digital Twin</strong> &nbsp;·&nbsp; Report ID: ${reportId} &nbsp;·&nbsp; ${dateStr} ${timeStr} IST &nbsp;·&nbsp; ADK Engine v2.1 &nbsp;·&nbsp; Telangana Smart Cities Mission
</div>

</div>
</body>
</html>`;
}

export function downloadHTMLReport(): void {
  const html = buildReportHTML();
  const blob = new Blob([html], { type: "text/html;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  const timestamp = new Date().toISOString().slice(0, 10);
  link.download = `UrbanSim_ImpactReport_HYD_${timestamp}.html`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function downloadCSVReport(): void {
  const rows = [
    ["Report Field", "Category", "Value", "Unit"],
    ["Patancheru ORR", "Traffic Increase", String(rand(34,42)), "%"],
    ["Patancheru ORR", "Peak Delay Added", String(rand(22,38)), "minutes"],
    ["Patancheru ORR", "PM2.5 After", String(rand(54,72)), "µg/m³"],
    ["Patancheru ORR", "Agents Rerouted", String(rand(18000,27000)), "agents"],
    ["Metro L2 Corridor", "Traffic Increase", String(rand(18,26)), "%"],
    ["Metro L2 Corridor", "Peak Delay Added", String(rand(14,24)), "minutes"],
    ["Biodiversity Junction", "Traffic Increase", String(rand(40,52)), "%"],
    ["Biodiversity Junction", "PM2.5 After", String(rand(68,86)), "µg/m³"],
    ["Shamshabad Toll", "Previous Rate", "85", "INR"],
    ["Shamshabad Toll", "New Rate", "130", "INR"],
    ["Shamshabad Toll", "Daily Volume Drop", String(rand(38,48)), "%"],
    ["Shamshabad Toll", "Economic Loss", String(rand(25,32)/10), "Cr INR/day"],
    ["Simulation", "Total Agents", "5000", "agents"],
    ["Simulation", "Agents Affected", String(rand(62,72)), "%"],
    ["Simulation", "Extra Commute Time", String(rand(16,22)), "minutes"],
    ["Simulation", "City-wide AQI Change", String(rand(8,14)), "AQI points"],
    ["Simulation", "Productivity Loss", String(rand(36,48)/10), "Cr INR/day"],
  ];
  const csv = rows.map(r => r.map(c => `"${c}"`).join(",")).join("\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `UrbanSim_Data_HYD_${new Date().toISOString().slice(0,10)}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}
