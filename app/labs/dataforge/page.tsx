"use client";

import { useMemo, useState } from "react";
import s from "./page.module.css";

const starter = "order_id,customer,amount,currency,status\nORD-1001,Ada,129.00,USD,paid\nORD-1002,Noah,84.50,USD,pending\nORD-1003,Mina,210.00,USD,paid\nORD-1004,Leo,,USD,failed\nORD-1005,Ada,56.25,USD,paid\nORD-1006,Ivy,92.00,USD,pending";

type Dataset = {
  headers: string[];
  rows: string[][];
};

function parseCsv(source: string): Dataset {
  const records: string[][] = [];
  let row: string[] = [];
  let field = "";
  let quoted = false;

  for (let index = 0; index < source.length; index += 1) {
    const character = source[index];
    const next = source[index + 1];

    if (character === '"') {
      if (quoted && next === '"') {
        field += '"';
        index += 1;
      } else if (!quoted && field.length === 0) {
        quoted = true;
      } else if (quoted) {
        quoted = false;
      } else {
        field += character;
      }
      continue;
    }

    if (character === "," && !quoted) {
      row.push(field);
      field = "";
      continue;
    }

    if ((character === "\n" || character === "\r") && !quoted) {
      if (character === "\r" && next === "\n") index += 1;
      row.push(field);
      if (row.some((value) => value.length > 0)) records.push(row);
      row = [];
      field = "";
      continue;
    }

    field += character;
  }

  if (quoted) throw new Error("A quoted field was not closed.");
  if (field.length > 0 || row.length > 0) {
    row.push(field);
    if (row.some((value) => value.length > 0)) records.push(row);
  }

  if (records.length === 0) return { headers: [], rows: [] };
  const headers = records[0].map((header) => header.trim());
  return {
    headers,
    rows: records.slice(1).map((record) => headers.map((_, index) => record[index]?.trim() ?? "")),
  };
}

export default function DataForge() {
  const [csv, setCsv] = useState(starter);
  const [query, setQuery] = useState("");
  const [fileMessage, setFileMessage] = useState("");

  const parsed = useMemo(() => {
    try {
      return { ...parseCsv(csv), error: "" };
    } catch (error) {
      return {
        headers: [],
        rows: [],
        error: error instanceof Error ? error.message : "Unable to parse this CSV file.",
      };
    }
  }, [csv]);

  const missing = parsed.rows.reduce(
    (total, record) =>
      total + parsed.headers.filter((_, index) => !record[index]?.trim()).length,
    0,
  );
  const totalCells = parsed.rows.length * parsed.headers.length;
  const completeness = totalCells ? Math.round((1 - missing / totalCells) * 100) : 0;
  const filtered = parsed.rows.filter((record) =>
    record.join(" ").toLowerCase().includes(query.toLowerCase()),
  );

  async function importFile(file?: File) {
    if (!file) return;
    if (file.size > 2 * 1024 * 1024) {
      setFileMessage("Choose a CSV file smaller than 2 MB.");
      return;
    }
    setCsv(await file.text());
    setQuery("");
    setFileMessage(`Loaded ${file.name} in this browser.`);
  }

  return (
    <main className={s.page}>
      <header>
        <a href="/">C<span>/</span> CODESICARIO</a>
        <b>DATAFORGE <small>DATA EXPLORATION WORKSPACE</small></b>
        <a href="/">BACK TO PORTFOLIO ↗</a>
      </header>
      <section className={s.wrap}>
        <div className={s.kicker}>DATA TOOLS / 002</div>
        <h1>Make data<br/><span>make sense.</span></h1>
        <p className={s.intro}>A lightweight CSV profiling workspace. Import a CSV or paste a dataset, inspect its shape, find missing values and explore records. Processing happens in this browser.</p>
        <div className={s.toolbar}>
          <span>✳ DATASET · {parsed.headers.length ? "CSV READY" : "NO COLUMNS DETECTED"}</span>
          <label className={s.upload}>Import CSV<input type="file" accept=".csv,text/csv" onChange={(event) => importFile(event.target.files?.[0])}/></label>
          <button onClick={() => {setCsv(starter);setQuery("");setFileMessage("");}}>Reset sample</button>
        </div>
        {fileMessage && <p className={s.note} role="status">{fileMessage}</p>}
        <textarea aria-label="CSV source editor" className={s.editor} spellCheck={false} value={csv} onChange={(event) => setCsv(event.target.value)}/>
        {parsed.error && <p className={s.error} role="alert">{parsed.error} Fix the quoted field before exploring the dataset.</p>}
        <div className={s.stats}>
          <article><small>RECORDS</small><strong>{parsed.rows.length}</strong></article>
          <article><small>COLUMNS</small><strong>{parsed.headers.length}</strong></article>
          <article><small>MISSING CELLS</small><strong className={missing ? s.warn : ""}>{missing}</strong></article>
          <article><small>COMPLETENESS</small><strong>{completeness}%</strong></article>
        </div>
        <section className={s.tablePanel}>
          <div className={s.tableHead}>
            <div><small>DATA PREVIEW</small><h2>Explore records</h2></div>
            <input aria-label="Filter CSV rows" placeholder="Filter rows..." value={query} onChange={(event) => setQuery(event.target.value)}/>
          </div>
          <div className={s.tableScroll}>
            <table>
              <thead><tr>{parsed.headers.map((header, index) => <th key={index}>{header || `column_${index + 1}`}</th>)}</tr></thead>
              <tbody>
                {filtered.map((record, index) => (
                  <tr key={index}>
                    {parsed.headers.map((_, column) => (
                      <td key={column} className={!record[column] ? s.missing : ""}>{record[column] || "NULL"}</td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            {parsed.headers.length > 0 && filtered.length === 0 && <p className={s.note}>No rows match this filter.</p>}
          </div>
          <p className={s.note}>Showing {filtered.length} of {parsed.rows.length} rows · Quoted commas, escaped quotes and multiline fields are supported.</p>
        </section>
        <footer>DATAFORGE · LOCAL BROWSER PROCESSING · FILES ARE NOT UPLOADED</footer>
      </section>
    </main>
  );
}
