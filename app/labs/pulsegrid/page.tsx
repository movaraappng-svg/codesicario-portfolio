"use client";

import { useMemo, useState } from "react";
import styles from "./page.module.css";

type Service = { name: string; region: string; uptime: string; latency: number; errors: number; state: "Operational" | "Degraded" | "Maintenance" };
type EventItem = { id: number; service: string; message: string; time: string; severity: "info" | "warning" | "critical" };

const initialServices: Service[] = [
  { name: "Edge Gateway", region: "US East · iad", uptime: "99.99%", latency: 42, errors: 0.02, state: "Operational" },
  { name: "Identity API", region: "US West · sfo", uptime: "99.97%", latency: 86, errors: 0.08, state: "Operational" },
  { name: "Data Pipeline", region: "EU West · dub", uptime: "99.91%", latency: 124, errors: 0.31, state: "Degraded" },
  { name: "Billing Engine", region: "US East · iad", uptime: "100%", latency: 38, errors: 0.01, state: "Operational" },
];

const baseTraffic = [38, 42, 36, 51, 47, 58, 53, 62, 55, 67, 61, 72, 65, 76, 70, 82, 74, 88, 79, 91, 84, 96, 89, 102];

const initialEvents: EventItem[] = [
  { id: 1, service: "Data Pipeline", message: "Elevated processing latency detected in EU West", time: "2 min ago", severity: "warning" },
  { id: 2, service: "Identity API", message: "Health check completed successfully", time: "8 min ago", severity: "info" },
  { id: 3, service: "Edge Gateway", message: "Traffic routing policy updated", time: "19 min ago", severity: "info" },
  { id: 4, service: "Billing Engine", message: "Scheduled verification passed", time: "34 min ago", severity: "info" },
];

const pathFor = (values: number[]) => values.map((v, i) => `${i === 0 ? "M" : "L"} ${(i / (values.length - 1)) * 720} ${150 - v * 1.25}`).join(" ");

export default function PulseGridPage() {
  const [services, setServices] = useState(initialServices);
  const [range, setRange] = useState("24H");
  const [filter, setFilter] = useState("All events");
  const [events, setEvents] = useState(initialEvents);
  const [paused, setPaused] = useState(false);
  const [incidentOpen, setIncidentOpen] = useState(false);
  const traffic = useMemo(() => baseTraffic.map((v, i) => Math.max(12, v + (range === "1H" ? 18 : range === "7D" ? -8 : 0) + (i % 4) * 3)), [range]);
  const visibleEvents = events.filter((event) => filter === "All events" || event.severity === filter.toLowerCase());

  function simulateIncident() {
    setServices((current) => current.map((service) => service.name === "Edge Gateway" ? { ...service, state: "Degraded", latency: 318, errors: 4.8 } : service));
    setEvents((current) => [{ id: Date.now(), service: "Edge Gateway", message: "Simulated latency spike detected. Automatic failover is being evaluated.", time: "just now", severity: "critical" as const }, ...current].slice(0, 8));
    setIncidentOpen(true);
  }

  function addSampleEvent() {
    if (paused) return;
    const samples = [
      { service: "Identity API", message: "Health check completed successfully", severity: "info" as const },
      { service: "Billing Engine", message: "Scheduled verification passed", severity: "info" as const },
      { service: "Edge Gateway", message: "Traffic routing policy refreshed", severity: "info" as const },
    ];
    const sample = samples[Math.floor(Math.random() * samples.length)];
    setEvents((current) => [
      { id: Date.now(), ...sample, time: "just now" },
      ...current,
    ].slice(0, 8));
  }

  function resolveIncident() {
    setServices(initialServices);
    setEvents((current) => [{ id: Date.now(), service: "Edge Gateway", message: "Simulated incident resolved. Service metrics returned to baseline.", time: "just now", severity: "info" as const }, ...current].slice(0, 8));
    setIncidentOpen(false);
  }

  return (
    <main className={styles.page}>
      <aside className={styles.sidebar}>
        <a className={styles.brand} href="/"><span className={styles.brandIcon}>P<span>/</span></span><span>PULSE<span className={styles.brandMuted}>GRID</span><small>OBSERVABILITY LAB</small></span></a>
        <div className={styles.workspace}><span className={styles.workspaceDot} /> DEMO WORKSPACE <span className={styles.chevron}>⌄</span></div>
        <div className={styles.navLabel}>MONITOR</div>
        <a className={styles.navItemActive} href="#overview">◫ <span>Overview</span><b>⌘1</b></a>
        <a className={styles.navItem} href="#services">▦ <span>Services</span></a>
        <a className={styles.navItem} href="#events">◷ <span>Event stream</span><i>4</i></a>
        <div className={styles.navLabel}>CONFIGURATION</div>
        <a className={styles.navItem} href="#regions">◎ <span>Regions</span></a>
        <a className={styles.navItem} href="#settings">⚙ <span>Settings</span></a>
        <div className={styles.sidebarBottom}><div className={styles.avatar}>CS</div><div><strong>CodeSicario Lab</strong><small>Local simulation</small></div><span className={styles.more}>···</span></div>
      </aside>

      <section className={styles.main} id="overview">
        <header className={styles.topbar}><div className={styles.breadcrumb}>Workspace <span>/</span> <strong>Overview</strong></div><div className={styles.topActions}><span className={styles.liveBadge}><i /> SIMULATED LIVE DATA</span><button className={styles.iconButton} aria-label="Notifications">♧</button><div className={styles.userAvatar}>OM</div></div></header>
        <div className={styles.content}>
          <div className={styles.headingRow}><div><div className={styles.kicker}>THURSDAY, DECEMBER 11, 2026 <span>·</span> SYSTEM OVERVIEW</div><h1>Good morning, builder<span>.</span></h1><p className={styles.subheading}>Here’s the current pulse of your services.</p></div><div className={styles.headingActions}><button className={styles.secondaryButton} onClick={() => setPaused(!paused)}>{paused ? "▶ Resume feed" : "Ⅱ Pause feed"}</button><button className={styles.primaryButton} onClick={incidentOpen ? resolveIncident : simulateIncident}>{incidentOpen ? "Resolve demo incident" : "＋ Simulate incident"}</button></div></div>
          {incidentOpen && <div className={styles.incidentBanner}><span className={styles.incidentIcon}>!</span><div><strong>Simulated incident in progress</strong><p>Edge Gateway is experiencing elevated latency. Resolve the demo incident to restore baseline metrics.</p></div><button onClick={resolveIncident}>Resolve incident ↗</button></div>}
          <div className={styles.metricGrid}>
            <article className={styles.metricCard}><div className={styles.metricLabel}>SERVICE AVAILABILITY <span>ⓘ</span></div><div className={styles.metricValue}>99.96<span>%</span></div><div className={styles.metricFoot}><span className={styles.positive}>↗ 0.04%</span> vs previous period</div><div className={styles.miniBars}>{[25,35,28,45,40,54,48,62,55,72,65,80].map((v,i)=><i key={i} style={{height:v+"%"}} />)}</div></article>
            <article className={styles.metricCard}><div className={styles.metricLabel}>AVG. RESPONSE TIME <span>ⓘ</span></div><div className={styles.metricValue}>{incidentOpen ? "121" : "73"}<span> ms</span></div><div className={styles.metricFoot}><span className={incidentOpen ? styles.negative : styles.positive}>{incidentOpen ? "↗ 48 ms" : "↘ 12 ms"}</span> vs previous period</div><div className={styles.metricSpark}><svg viewBox="0 0 160 42" preserveAspectRatio="none"><path d="M0 31 C15 28 19 10 33 18 S52 32 65 22 S83 8 98 17 S120 30 135 13 S148 14 160 5" /></svg></div></article>
            <article className={styles.metricCard}><div className={styles.metricLabel}>REQUESTS / MIN <span>ⓘ</span></div><div className={styles.metricValue}>24.8<span>k</span></div><div className={styles.metricFoot}><span className={styles.positive}>↗ 8.2%</span> vs previous period</div><div className={styles.metricSpark}><svg viewBox="0 0 160 42" preserveAspectRatio="none"><path d="M0 35 C18 30 18 18 34 25 S51 8 66 19 S84 25 99 11 S120 22 135 8 S148 12 160 3" /></svg></div></article>
            <article className={styles.metricCard}><div className={styles.metricLabel}>ACTIVE INCIDENTS <span>ⓘ</span></div><div className={styles.metricValue}>{incidentOpen ? "1" : "0"}<span className={styles.metricSmall}> / 3</span></div><div className={styles.metricFoot}><span className={incidentOpen ? styles.negative : styles.positive}>{incidentOpen ? "1 requires attention" : "All clear"}</span></div><div className={styles.incidentIndicator}><i className={incidentOpen ? styles.indicatorWarn : ""}/><i/><i/></div></article>
          </div>
          <div className={styles.chartGrid}>
            <article className={styles.panel} id="traffic"><div className={styles.panelHeader}><div><h2>Traffic overview</h2><p>Incoming requests across all services</p></div><div className={styles.rangeTabs}>{["1H","24H","7D"].map(item=><button key={item} className={range===item?styles.rangeActive:""} onClick={()=>setRange(item)}>{item}</button>)}</div></div><div className={styles.chartLegend}><span><i className={styles.legendBlue}/> Requests <b>24.8k/min</b></span><span><i className={styles.legendTeal}/> Baseline</span></div><div className={styles.chart}><div className={styles.yLabels}><span>100k</span><span>75k</span><span>50k</span><span>25k</span><span>0</span></div><svg viewBox="0 0 720 160" preserveAspectRatio="none" role="img" aria-label="Simulated request traffic chart"><defs><linearGradient id="trafficFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#69aaff" stopOpacity=".24"/><stop offset="100%" stopColor="#69aaff" stopOpacity="0"/></linearGradient></defs>{[25,55,85,115,145].map(y=><line key={y} x1="0" x2="720" y1={y} y2={y} stroke="rgba(155,177,205,.12)" strokeDasharray="4 5"/>)}<path d={pathFor(traffic)+" L 720 160 L 0 160 Z"} fill="url(#trafficFill)"/><path d={pathFor(traffic)} fill="none" stroke="#76b7ff" strokeWidth="2.5" vectorEffect="non-scaling-stroke"/><path d="M0 117 C120 111 190 122 300 108 S510 104 720 91" fill="none" stroke="#63d7c2" strokeDasharray="5 5" strokeWidth="1.5" vectorEffect="non-scaling-stroke"/></svg></div><div className={styles.xLabels}><span>{range==="1H"?"-60m":range==="7D"?"Mon":"00:00"}</span><span>{range==="1H"?"-45m":range==="7D"?"Tue":"06:00"}</span><span>{range==="1H"?"-30m":range==="7D"?"Wed":"12:00"}</span><span>{range==="1H"?"-15m":range==="7D"?"Thu":"18:00"}</span><span>Now</span></div></article>
            <article className={styles.panel} id="regions"><div className={styles.panelHeader}><div><h2>Regional latency</h2><p>Median response time by region</p></div><button className={styles.moreButton}>···</button></div><div className={styles.regionList}><div><span className={styles.regionFlag}>🇺🇸</span><span className={styles.regionName}>US East <small>Virginia</small></span><strong>42 <small>ms</small></strong><i className={styles.latencyTrack}><b style={{width:"28%"}}/></i></div><div><span className={styles.regionFlag}>🇺🇸</span><span className={styles.regionName}>US West <small>California</small></span><strong>86 <small>ms</small></strong><i className={styles.latencyTrack}><b style={{width:"54%"}}/></i></div><div><span className={styles.regionFlag}>🇮🇪</span><span className={styles.regionName}>EU West <small>Dublin</small></span><strong>124 <small>ms</small></strong><i className={styles.latencyTrack}><b className={styles.latencyWarn} style={{width:"78%"}}/></i></div><div><span className={styles.regionFlag}>🇸🇬</span><span className={styles.regionName}>AP Southeast <small>Singapore</small></span><strong>98 <small>ms</small></strong><i className={styles.latencyTrack}><b style={{width:"62%"}}/></i></div></div><div className={styles.regionFoot}>All regions operational <span>↗ View regions</span></div></article>
          </div>
          <div className={styles.lowerGrid}>
            <article className={styles.panel} id="services"><div className={styles.panelHeader}><div><h2>Service health</h2><p>Health checks from your connected services</p></div><button className={styles.textButton} onClick={addSampleEvent} disabled={paused}>＋ Add sample event</button></div><div className={styles.serviceTable}><div className={styles.tableHead}><span>SERVICE</span><span>STATUS</span><span>UPTIME</span><span>LATENCY</span></div>{services.map(service=><div className={styles.tableRow} key={service.name}><div className={styles.serviceName}><span className={styles.serviceGlyph}>{service.name.slice(0,1)}</span><span>{service.name}<small>{service.region}</small></span></div><span className={service.state==="Operational"?styles.statusGood:styles.statusWarn}><i/>{service.state}</span><strong>{service.uptime}</strong><strong>{service.latency} ms</strong></div>)}</div></article>
            <article className={styles.panel} id="events"><div className={styles.panelHeader}><div><h2>Event stream</h2><p>Recent system activity</p></div><select className={styles.filterSelect} value={filter} onChange={e=>setFilter(e.target.value)}><option>All events</option><option>Info</option><option>Warning</option><option>Critical</option></select></div><div className={styles.eventList}>{visibleEvents.map(event=><div className={styles.event} key={event.id}><i className={event.severity==="critical"?styles.eventCritical:event.severity==="warning"?styles.eventWarning:styles.eventInfo}/><div><strong>{event.service}</strong><p>{event.message}</p><small>{event.time}</small></div></div>)}{visibleEvents.length===0&&<p className={styles.emptyState}>No events in this category.</p>}</div><div className={styles.eventFoot}>{paused?"Feed paused":"Listening for new events"} <span className={paused?styles.pausedDot:styles.pulseDot}/></div></article>
          </div>
          <footer className={styles.footer}><span>◈ PULSEGRID <b>·</b> A CODESICARIO ENGINEERING DEMO</span><span>All metrics are simulated for demonstration purposes.</span><a href="/">← Back to CodeSicario</a></footer>
        </div>
      </section>
    </main>
  );
}
