"use client";

import { useMemo, useState } from "react";
import s from "./page.module.css";

type Range = "7D" | "30D" | "90D";
type Segment = "All users" | "Web" | "Mobile";
type MetricKey = "active" | "revenue" | "conversion" | "sessions";
type Tab = "Overview" | "Funnels" | "Retention";

const metrics: Record<MetricKey, { label: string; format: (n: number) => string; series: Record<Range, number[]>; change: string }> = {
  active: { label: "Active users", format: n => Math.round(n).toLocaleString(), series: { "7D": [28,34,31,42,39,48,53], "30D": [22,29,25,35,31,42,39,48,45,53,49,61], "90D": [16,22,20,29,26,34,31,42,39,48,45,57] }, change: "+12.8%" },
  revenue: { label: "Gross revenue", format: n => "$" + (n / 1000).toFixed(1) + "k", series: { "7D": [18,25,22,31,28,39,44], "30D": [15,20,19,27,24,32,30,38,36,45,42,51], "90D": [12,17,16,23,21,28,26,35,32,41,39,48] }, change: "+8.4%" },
  conversion: { label: "Conversion rate", format: n => n.toFixed(1) + "%", series: { "7D": [3.1,3.4,3.2,3.8,3.6,4.1,4.4], "30D": [2.8,3.0,2.9,3.3,3.1,3.5,3.4,3.8,3.7,4.0,3.9,4.3], "90D": [2.2,2.5,2.4,2.8,2.7,3.0,2.9,3.3,3.2,3.7,3.6,4.1] }, change: "+0.6 pts" },
  sessions: { label: "Total sessions", format: n => Math.round(n).toLocaleString(), series: { "7D": [42,51,48,63,58,71,79], "30D": [34,42,39,51,47,59,55,67,64,76,72,88], "90D": [27,34,32,43,40,51,48,61,57,70,66,81] }, change: "+16.2%" },
};
const totals: Record<MetricKey, number> = { active: 24892, revenue: 84200, conversion: 4.3, sessions: 68421 };
const rangeFactor: Record<Range, number> = { "7D": .24, "30D": 1, "90D": 2.78 };
const segmentFactor: Record<Segment, number> = { "All users": 1, Web: .68, Mobile: .32 };
const funnel = [
  { label: "Visited landing page", count: 24892, rate: "100%", width: 100 },
  { label: "Created an account", count: 14935, rate: "60.0%", width: 72 },
  { label: "Started a trial", count: 8961, rate: "36.0%", width: 51 },
  { label: "Became a customer", count: 5327, rate: "21.4%", width: 33 },
];
const channels = [
  { name: "Organic search", share: 42, users: "10,455", color: "blue" },
  { name: "Direct", share: 28, users: "6,970", color: "violet" },
  { name: "Referral", share: 18, users: "4,480", color: "cyan" },
  { name: "Social", share: 12, users: "2,987", color: "amber" },
];
const cohorts = [
  { name: "Sep 02", values: [100,62,48,41,36,32] },
  { name: "Sep 09", values: [100,59,46,39,34,0] },
  { name: "Sep 16", values: [100,64,50,43,0,0] },
  { name: "Sep 23", values: [100,61,47,0,0,0] },
  { name: "Sep 30", values: [100,57,0,0,0,0] },
];

export default function SignalScope() {
  const [range, setRange] = useState<Range>("30D");
  const [segment, setSegment] = useState<Segment>("All users");
  const [metric, setMetric] = useState<MetricKey>("active");
  const [tab, setTab] = useState<Tab>("Overview");
  const [notice, setNotice] = useState("");
  const multiplier = rangeFactor[range] * segmentFactor[segment];
  const current = metrics[metric];
  const series = useMemo(() => current.series[range].map(value => value * segmentFactor[segment]), [current, range, segment]);
  const chart = useMemo(() => {
    const max = Math.max(...series) * 1.18;
    const points = series.map((value, index) => ({ x: 42 + index * 620 / (series.length - 1), y: 190 - value / max * 160 }));
    const line = points.map((point, index) => (index === 0 ? "M" : "L") + " " + point.x + " " + point.y).join(" ");
    return { line, area: line + " L 662 202 L 42 202 Z" };
  }, [series]);
  function valueFor(key: MetricKey) { const factor = key === "conversion" ? (segment === "Web" ? 1.08 : segment === "Mobile" ? .91 : 1) : multiplier; return metrics[key].format(totals[key] * factor); }
  function exportCsv() {
    const rows = [["Metric","Value","Range","Segment"], ...Object.entries(metrics).map(([key,item]) => [item.label,valueFor(key as MetricKey),range,segment]), [], ["Channel","Share","Users"], ...channels.map(item => [item.name,item.share + "%",item.users])];
    const csv = rows.map(row => row.map(cell => { const value = String(cell ?? ""); return /[",\n]/.test(value) ? '"' + value.replace(/"/g,'""') + '"' : value; }).join(",")).join("\n");
    const url = URL.createObjectURL(new Blob([csv], { type: "text/csv;charset=utf-8" }));
    const anchor = document.createElement("a"); anchor.href = url; anchor.download = "signalscope-analytics.csv"; anchor.click(); URL.revokeObjectURL(url);
    setNotice("Your filtered analytics snapshot has been exported.");
  }

  return <main className={s.page}>
    <aside className={s.sidebar}>
      <a className={s.brand} href="/"><span className={s.brandIcon}>S</span><span>SIGNAL<span>SCOPE</span><small>PRODUCT INTELLIGENCE</small></span></a>
      <div className={s.workspace}><span className={s.workspaceAvatar}>N</span><span><b>Northstar Studio</b><small>Free workspace</small></span><span className={s.chevron}>⌄</span></div>
      <small className={s.navLabel}>WORKSPACE</small>
      <nav className={s.sideNav} aria-label="Dashboard sections">
        <button className={tab === "Overview" ? s.navActive : ""} onClick={() => setTab("Overview")}><span>▦</span> Overview</button>
        <button className={tab === "Funnels" ? s.navActive : ""} onClick={() => setTab("Funnels")}><span>⌁</span> Conversion funnels</button>
        <button className={tab === "Retention" ? s.navActive : ""} onClick={() => setTab("Retention")}><span>◷</span> Cohort retention</button>
      </nav>
      <small className={s.navLabel}>INSIGHTS</small>
      <div className={s.sideHint}><span className={s.liveDot}/> All systems operational</div>
      <div className={s.sidebarBottom}><span className={s.helpIcon}>?</span><span><b>Analytics guide</b><small>Learn how to read your data</small></span><span>↗</span></div>
    </aside>
    <section className={s.main}>
      <header className={s.topbar}><div className={s.breadcrumb}>Workspace <span>/</span> <b>{tab}</b></div><div className={s.topActions}><span className={s.demoTag}>● DEMO DATA</span><button className={s.avatar} aria-label="Demo workspace profile">AM</button></div></header>
      <div className={s.content}>
        <div className={s.pageTitle}><div><div className={s.eyebrow}>SAMPLE WORKSPACE <span>·</span> PRODUCT ANALYTICS</div><h1>{tab === "Overview" ? "Good morning, Alex" : tab}</h1><p>{tab === "Overview" ? "Here’s what’s happening across your product." : tab === "Funnels" ? "See where people move forward and where they drop off." : "Understand how users return and engage over time."}</p></div><button className={s.export} onClick={exportCsv}>↓ <span>Export report</span></button></div>
        <div className={s.filters}><div className={s.rangeGroup} aria-label="Date range">{(["7D","30D","90D"] as Range[]).map(item => <button key={item} className={range === item ? s.filterActive : ""} onClick={() => {setRange(item);setNotice("");}}>{item}</button>)}</div><label className={s.segmentLabel}>SEGMENT <select value={segment} onChange={event => setSegment(event.target.value as Segment)}><option>All users</option><option>Web</option><option>Mobile</option></select></label><span className={s.updated}>↻ Updated just now</span></div>
        {notice && <p className={s.notice} role="status">{notice}</p>}
        {tab === "Overview" && <>
          <div className={s.metricGrid}>{(["active","revenue","conversion","sessions"] as MetricKey[]).map(key => <button key={key} className={metric === key ? s.metricSelected : s.metricCard} onClick={() => setMetric(key)}><span className={s.metricLabel}>{metrics[key].label}<i>↗</i></span><strong>{valueFor(key)}</strong><span className={s.metricChange}>↑ {metrics[key].change} <small>vs previous period</small></span></button>)}</div>
          <div className={s.dashboardGrid}>
            <section className={s.panel + " " + s.chartPanel}><div className={s.panelHead}><div><span className={s.panelKicker}>PERFORMANCE OVER TIME</span><h2>{current.label}</h2></div><span className={s.chartLegend}><i/> This period</span></div><div className={s.chartValue}>{valueFor(metric)} <span>↑ {current.change}</span></div>
              <div className={s.chartWrap}><div className={s.yLabels}><span>100</span><span>75</span><span>50</span><span>25</span><span>0</span></div><svg viewBox="0 0 700 220" role="img" aria-label={current.label + " trend for the last " + range} className={s.chartSvg} preserveAspectRatio="none"><defs><linearGradient id="scopeFill" x1="0" x2="0" y1="0" y2="1"><stop offset="0%" stopColor="#4d9df5" stopOpacity=".28"/><stop offset="100%" stopColor="#4d9df5" stopOpacity="0"/></linearGradient></defs>{[30,70,110,150,190].map(y => <line key={y} x1="42" x2="662" y1={y} y2={y} stroke="#e7edf5" strokeOpacity=".08" strokeDasharray="3 5"/>)}<path d={chart.area} fill="url(#scopeFill)"/><path d={chart.line} fill="none" stroke="#65aaf7" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round"/>{series.map((value,index) => {const max=Math.max(...series)*1.18;const x=42+index*620/(series.length-1);const y=190-value/max*160;return <circle key={index} cx={x} cy={y} r={index===series.length-1?5:3} fill="#101a29" stroke="#8bc3ff" strokeWidth="2"/>;})}</svg></div>
              <div className={s.xLabels}>{(range === "7D" ? ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"] : range === "30D" ? ["Nov 10","Nov 13","Nov 16","Nov 19","Nov 22","Nov 25","Nov 28","Dec 01","Dec 04","Dec 07","Dec 08","Today"] : ["Sep 10","Sep 18","Sep 26","Oct 04","Oct 12","Oct 20","Oct 28","Nov 05","Nov 13","Nov 21","Nov 29","Today"]).map(label => <span key={label}>{label}</span>)}</div>
            </section>
            <section className={s.panel + " " + s.channelPanel}><div className={s.panelHead}><div><span className={s.panelKicker}>ACQUISITION</span><h2>Where users come from</h2></div><span className={s.moreButton}>···</span></div><div className={s.donutArea}><div className={s.donut}><div><strong>24.9k</strong><small>VISITORS</small></div></div></div><div className={s.channelList}>{channels.map(channel => <div className={s.channelRow} key={channel.name}><span className={s.channelName}><i className={s[channel.color]}/>{channel.name}</span><b>{channel.users}</b><span>{channel.share}%</span></div>)}</div></section>
          </div>
          <div className={s.lowerGrid}>
            <section className={s.panel}><div className={s.panelHead}><div><span className={s.panelKicker}>CONVERSION</span><h2>Journey snapshot</h2></div><button className={s.inlineLink} onClick={() => setTab("Funnels")}>Explore funnel ↗</button></div><div className={s.funnel}>{funnel.map(item => <div className={s.funnelRow} key={item.label}><span>{item.label}</span><div><i style={{width:item.width + "%"}}/></div><b>{Math.round(item.count*segmentFactor[segment]).toLocaleString()}</b><small>{item.rate}</small></div>)}</div></section>
            <section className={s.panel}><div className={s.panelHead}><div><span className={s.panelKicker}>LIVE ACTIVITY</span><h2>Recent events</h2></div><span className={s.eventLive}>● LIVE</span></div><div className={s.eventList}><div><i className={s.eventBlue}/><span><b>checkout.completed</b><small>Web · 2 minutes ago</small></span><strong>+ $129.00</strong></div><div><i className={s.eventViolet}/><span><b>trial.started</b><small>Mobile · 8 minutes ago</small></span><strong>New trial</strong></div><div><i className={s.eventCyan}/><span><b>account.created</b><small>Web · 14 minutes ago</small></span><strong>New user</strong></div><div><i className={s.eventAmber}/><span><b>subscription.renewed</b><small>Web · 21 minutes ago</small></span><strong>+ $49.00</strong></div></div></section>
          </div>
        </>}
        {tab === "Funnels" && <section className={s.panel + " " + s.fullPanel}><div className={s.panelHead}><div><span className={s.panelKicker}>ACQUISITION TO ACTIVATION</span><h2>Signup conversion funnel</h2></div><span className={s.demoTag}>SAMPLE FUNNEL</span></div><p className={s.panelDescription}>Track the journey from first visit to becoming a paying customer. Counts respond to the selected segment.</p><div className={s.funnelLarge}>{funnel.map((item,index) => <div className={s.funnelLargeRow} key={item.label}><div><span className={s.stepNumber}>0{index+1}</span><b>{item.label}</b><strong>{Math.round(item.count*segmentFactor[segment]).toLocaleString()}</strong></div><div className={s.funnelTrack}><i style={{width:item.width + "%"}}/></div><small>{item.rate} of visitors</small></div>)}</div><div className={s.funnelInsight}><span>✳</span><div><b>Biggest opportunity</b><p>Visitors who have not created an account are the largest drop-off point. Improving the signup experience may have the greatest impact.</p></div></div></section>}
        {tab === "Retention" && <section className={s.panel + " " + s.fullPanel}><div className={s.panelHead}><div><span className={s.panelKicker}>USER ENGAGEMENT</span><h2>Weekly cohort retention</h2></div><span className={s.demoTag}>SAMPLE COHORTS</span></div><p className={s.panelDescription}>The percentage of each signup cohort that returned in the weeks following their first visit.</p><div className={s.cohortTable}><div className={s.cohortHead}><span>COHORT</span>{["WEEK 0","WEEK 1","WEEK 2","WEEK 3","WEEK 4","WEEK 5"].map(label => <span key={label}>{label}</span>)}</div>{cohorts.map(cohort => <div className={s.cohortRow} key={cohort.name}><b>{cohort.name}</b>{cohort.values.map((value,index) => <span key={index} style={{background:value ? "rgba(77,157,245," + (.08+value/140) + ")" : "transparent",color:value>55?"#c4e1ff":"#8ea3ba"}}>{value ? value + "%" : "—"}</span>)}</div>)}</div><div className={s.funnelInsight}><span>↗</span><div><b>Retention takeaway</b><p>Early retention is strongest in the first week. Focus on onboarding moments that help new users experience value quickly.</p></div></div></section>}
        <footer className={s.footer}><span>SIGNAL<span>SCOPE</span> / PRODUCT ANALYTICS</span><span>ALL DATA IS SYNTHETIC · BUILT FOR DEMONSTRATION</span><a href="/">← BACK TO CODESICARIO</a></footer>
      </div>
    </section>
  </main>;
}
