"use client";

import { useMemo, useState } from "react";
import s from "./page.module.css";

const sample = {
  id: "evt_01JQ8K2",
  type: "payment.completed",
  created: "2026-12-11T10:42:18Z",
  data: {
    payment_id: "pay_demo_4821",
    amount: 12900,
    currency: "USD",
    status: "succeeded",
  },
};

type Delivery = {
  id: number;
  type: string;
  status: number;
  time: string;
  duration: number;
};

const initialEvents: Delivery[] = [
  { id: 1, type: "customer.created", status: 200, time: "10:38:02", duration: 84 },
  { id: 2, type: "payment.completed", status: 200, time: "10:39:41", duration: 112 },
  { id: 3, type: "invoice.failed", status: 500, time: "10:41:06", duration: 246 },
];

export default function HookLab() {
  const [payload, setPayload] = useState(JSON.stringify(sample, null, 2));
  const [events, setEvents] = useState(initialEvents);
  const [selected, setSelected] = useState(2);
  const [notice, setNotice] = useState("");

  const parsed = useMemo(() => {
    try {
      return { valid: true as const, value: JSON.parse(payload) as unknown };
    } catch {
      return { valid: false as const, value: null };
    }
  }, [payload]);

  const selectedEvent = events.find((event) => event.id === selected);

  function send() {
    if (!parsed.valid) return;
    const value = parsed.value;
    const eventType =
      value !== null &&
      typeof value === "object" &&
      "type" in value &&
      typeof value.type === "string"
        ? value.type
        : "custom.event";
    const id = Date.now();
    const delivery: Delivery = {
      id,
      type: eventType,
      status: 200,
      time: new Date().toLocaleTimeString(),
      duration: Math.floor(65 + Math.random() * 120),
    };
    setEvents((current) => [delivery, ...current]);
    setSelected(id);
    setNotice("Event accepted by the local simulator. No external endpoint was contacted.");
  }

  function replay() {
    if (!selectedEvent) return;
    const replayed: Delivery = {
      ...selectedEvent,
      id: Date.now(),
      time: new Date().toLocaleTimeString(),
      duration: Math.floor(65 + Math.random() * 120),
    };
    setEvents((current) => [replayed, ...current]);
    setSelected(replayed.id);
    setNotice("A new simulated delivery attempt has been recorded.");
  }

  return (
    <main className={s.page}>
      <header>
        <a href="/">C<span>/</span> CODESICARIO</a>
        <b>HOOKLAB <small>WEBHOOK WORKBENCH</small></b>
        <a href="/">BACK TO PORTFOLIO ↗</a>
      </header>
      <section className={s.wrap}>
        <div className={s.kicker}>DEVELOPER TOOLING / 001</div>
        <h1>Events in.<br/><span>Clarity out.</span></h1>
        <p className={s.intro}>A safe workspace to compose, inspect and replay webhook events. Everything here runs locally with sample payloads.</p>
        <div className={s.grid}>
          <section className={s.panel}>
            <div className={s.panelHead}>
              <div><small>01 / EVENT COMPOSER</small><h2>Request payload</h2></div>
              <button onClick={() => {setPayload(JSON.stringify(sample, null, 2));setNotice("");}}>Reset sample</button>
            </div>
            <div className={s.endpoint}><span>POST</span> https://sandbox.example.dev/hooks/demo <b>● LOCAL</b></div>
            <label htmlFor="hook-payload">JSON BODY</label>
            <textarea id="hook-payload" spellCheck={false} value={payload} onChange={(event) => {setPayload(event.target.value);setNotice("");}}/>
            <div className={s.validation}>
              {parsed.valid ? "✓ Valid JSON payload" : "! JSON needs attention"}
              <span>{new Blob([payload]).size} bytes</span>
            </div>
            <div className={s.endpoint}>SIGNATURE CHECKS DISABLED · NO EXTERNAL REQUESTS</div>
            <button className={s.primary} disabled={!parsed.valid} onClick={send}>↗ Send test event</button>
            {notice && <p className={s.success} role="status">{notice}</p>}
          </section>
          <section className={s.panel}>
            <div className={s.panelHead}>
              <div><small>02 / DELIVERY HISTORY</small><h2>Recent deliveries</h2></div>
              <span className={s.count}>{events.length} EVENTS</span>
            </div>
            <div className={s.events}>
              {events.map((event) => (
                <button key={event.id} className={selected === event.id ? s.selected : s.event} onClick={() => setSelected(event.id)}>
                  <span className={s.ok}>●</span>
                  <span><b>{event.type}</b><small>{event.time} · {event.duration} ms</small></span>
                  <strong>{event.status}</strong>
                </button>
              ))}
            </div>
            <div className={s.detail}>
              <small>DELIVERY INSPECTOR</small>
              <h3>{selectedEvent?.type || "Select an event"}</h3>
              <div><span>HTTP STATUS</span><b>{selectedEvent ? `${selectedEvent.status} ${selectedEvent.status >= 200 && selectedEvent.status < 300 ? "OK" : "ERROR"}` : "—"}</b></div>
              <div><span>ATTEMPT</span><b>{selectedEvent ? "Recorded simulation" : "—"}</b></div>
              <div><span>RESPONSE TIME</span><b>{selectedEvent ? `${selectedEvent.duration} ms` : "—"}</b></div>
              <button disabled={!selectedEvent} onClick={replay}>↻ Replay selected event</button>
            </div>
          </section>
        </div>
        <footer>HOOKLAB · SIMULATED WEBHOOK DELIVERY · NO LIVE ENDPOINTS CONNECTED</footer>
      </section>
    </main>
  );
}
