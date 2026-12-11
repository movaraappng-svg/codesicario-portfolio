"use client";

import { useMemo, useState } from "react";
import s from "./page.module.css";

const isHex = (value: string) => /^#[0-9a-fA-F]{6}$/.test(value);

function luminance(hex: string) {
  const value = hex.slice(1);
  const channels = [0, 2, 4].map((index) => {
    const channel = parseInt(value.slice(index, index + 2), 16) / 255;
    return channel <= 0.04045
      ? channel / 12.92
      : Math.pow((channel + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

function contrastRatio(first: string, second: string) {
  const a = luminance(first);
  const b = luminance(second);
  return (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
}

export default function ContrastIQ() {
  const [foreground, setForeground] = useState("#eaf1fb");
  const [background, setBackground] = useState("#111a27");
  const result = useMemo(
    () =>
      isHex(foreground) && isHex(background)
        ? contrastRatio(foreground, background)
        : null,
    [foreground, background],
  );
  const passes = (threshold: number) => result !== null && result >= threshold;

  return (
    <main className={s.page}>
      <header>
        <a href="/">C<span>/</span> CODESICARIO</a>
        <b>CONTRASTIQ <small>ACCESSIBILITY TOOLKIT</small></b>
        <a href="/">BACK TO PORTFOLIO ↗</a>
      </header>
      <section className={s.wrap}>
        <div className={s.kicker}>INTERFACE ENGINEERING / 004</div>
        <h1>Make every<br/><span>detail readable.</span></h1>
        <p className={s.intro}>Test foreground and background colour combinations against WCAG contrast thresholds. Adjust the palette and see the result instantly.</p>
        <div className={s.grid}>
          <section className={s.panel}>
            <small>01 / COLOUR PAIR</small>
            <h2>Choose your colours</h2>
            <label>FOREGROUND / TEXT
              <div>
                <input aria-label="Foreground colour picker" type="color" value={isHex(foreground) ? foreground : "#eaf1fb"} onChange={(event) => setForeground(event.target.value)}/>
                <input aria-label="Foreground hex value" value={foreground} onChange={(event) => setForeground(event.target.value)} maxLength={7} aria-invalid={!isHex(foreground)}/>
              </div>
            </label>
            <label>BACKGROUND
              <div>
                <input aria-label="Background colour picker" type="color" value={isHex(background) ? background : "#111a27"} onChange={(event) => setBackground(event.target.value)}/>
                <input aria-label="Background hex value" value={background} onChange={(event) => setBackground(event.target.value)} maxLength={7} aria-invalid={!isHex(background)}/>
              </div>
            </label>
            {result === null && <p role="alert">Enter a valid six-digit hex colour, such as #1A2B3C.</p>}
            <div className={s.presets}>
              <button onClick={() => {setForeground("#ffffff");setBackground("#111827");}}>Midnight</button>
              <button onClick={() => {setForeground("#182230");setBackground("#f4f7fb");}}>Paper</button>
              <button onClick={() => {setForeground("#b8ffe9");setBackground("#123b35");}}>Mint</button>
              <button onClick={() => {setForeground("#fce7f3");setBackground("#4a1942");}}>Berry</button>
            </div>
          </section>
          <section className={s.preview} style={{background: isHex(background) ? background : "#111a27", color: isHex(foreground) ? foreground : "#eaf1fb"}}>
            <small>LIVE PREVIEW</small>
            <h2>Thoughtful design<br/>includes everyone.</h2>
            <p>Readable interfaces help more people use the products we build. Check your colours before they ship.</p>
            <button style={{background: isHex(foreground) ? foreground : "#eaf1fb",color: isHex(background) ? background : "#111a27"}}>Example action</button>
            <span>{foreground.toUpperCase()} ON {background.toUpperCase()}</span>
          </section>
        </div>
        <section className={s.results} aria-live="polite">
          <div>
            <small>CONTRAST RATIO</small>
            <strong>{result === null ? "—" : result.toFixed(2)}<em>{result === null ? "" : ":1"}</em></strong>
            <p>{result === null ? "Correct the colour values to calculate contrast." : passes(7) ? "Excellent contrast for normal text." : passes(4.5) ? "Passes AA for normal text." : passes(3) ? "Suitable for large text only." : "Does not meet WCAG AA thresholds."}</p>
          </div>
          <div className={s.checks}>
            <article className={passes(4.5)?s.pass:s.fail}><span>{passes(4.5)?"✓":"×"}</span><div><b>AA · Normal text</b><small>Requires 4.5:1</small></div><strong>{passes(4.5)?"PASS":result===null?"CHECK":"FAIL"}</strong></article>
            <article className={passes(3)?s.pass:s.fail}><span>{passes(3)?"✓":"×"}</span><div><b>AA · Large text</b><small>Requires 3:1</small></div><strong>{passes(3)?"PASS":result===null?"CHECK":"FAIL"}</strong></article>
            <article className={passes(7)?s.pass:s.fail}><span>{passes(7)?"✓":"×"}</span><div><b>AAA · Normal text</b><small>Requires 7:1</small></div><strong>{passes(7)?"PASS":result===null?"CHECK":"FAIL"}</strong></article>
          </div>
        </section>
        <footer>CONTRASTIQ · WCAG CONTRAST RATIO CHECKER · CLIENT-SIDE CALCULATION</footer>
      </section>
    </main>
  );
}
