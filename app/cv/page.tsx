"use client";

import Link from "next/link";

const skills = [
  ["Core web development", "React, Next.js, JavaScript, TypeScript, HTML and CSS"],
  ["Mobile development", "React Native and Expo; introductory exposure to Flutter"],
  ["Additional frameworks", "Vue.js and Nuxt"],
  ["Data and backend", "Supabase and MongoDB"],
  ["Workflow", "Git/GitHub, Vite, API integration and responsive interface development"],
];

const projects = [
  ["VaultAvenix", "Fintech platform concept and application development using a Next.js, React and Supabase-based stack."],
  ["Movara", "Web and mobile product development using React/Vite and React Native/Expo technologies, with Supabase integration."],
  ["Valoria", "Mobility, property, logistics and technology super-app concept using React Native, Expo and Supabase."],
  ["PADREASE", "Early-stage product and brand development. Technical implementation and release status are not asserted here."],
];

export default function CVPage() {
  return (
    <main className="cv-page">
      <div className="cv-actions">
        <Link href="/">← Back to portfolio</Link>
        <button onClick={() => window.print()}>Download / Save as PDF ↗</button>
      </div>
      <article className="cv-sheet">
        <header className="cv-header">
          <p className="cv-brand">CODESICARIO</p>
          <h1>Odo Martins Chiemerie</h1>
          <p className="cv-role">Full-Stack Developer · Software Engineer · Independent Product Builder</p>
          <p className="cv-contact">Remote / Global · +234 702 582 6581 (Call &amp; WhatsApp) · codezsicario@gmail.com</p>
        </header>
        <section><h2>Professional Profile</h2><p>Independent software developer and product builder focused on turning ideas into practical digital products. Confident working independently with React and Next.js, with hands-on experience across web and mobile application development, database and backend integration, and collaborative product work. Brings an analytical, problem-solving approach to product development and continues to grow through building, testing and refining real applications.</p></section>
        <section><h2>Technical Skills</h2><div className="cv-skills">{skills.map(([label, value]) => <div key={label}><strong>{label}</strong><span>{value}</span></div>)}</div></section>
        <section><h2>Professional Experience</h2><h3>Freelance Software Developer &amp; Independent Product Builder <span>2023/2024 – Present</span></h3><ul>
          <li>Develop independent software projects, taking ideas from early definition through implementation and iterative refinement.</li>
          <li>Build web application interfaces and product experiences using React and Next.js.</li>
          <li>Contribute to mobile application development using React Native and Expo.</li>
          <li>Integrate application data and backend services using Supabase and MongoDB.</li>
          <li>Work independently and collaboratively, adapting to project requirements and learning through hands-on delivery.</li>
          <li>Apply product thinking, analytical problem-solving and attention to usability throughout development.</li>
        </ul></section>
        <section><h2>Selected Independent Product Work</h2>{projects.map(([name, description]) => <div className="cv-project" key={name}><h3>{name}</h3><p>{description}</p></div>)}</section>
        <section><h2>Education</h2><p><strong>University of Nigeria, Nsukka (UNN)</strong> — Faculty of Social Sciences | 2019</p></section>
        <footer>CodeSicario · Open to remote opportunities and global collaboration.</footer>
      </article>
      <style jsx>{`
        .cv-page{min-height:100vh;background:#080b10;color:#edf2fa;padding:30px 20px 70px;font-family:Arial,sans-serif}
        .cv-actions{max-width:850px;margin:0 auto 18px;display:flex;justify-content:space-between;align-items:center;font-size:13px}
        .cv-actions a{color:#a9c9e9;text-decoration:none}.cv-actions button{background:#dcecff;color:#101b2b;border:0;padding:12px 16px;font-weight:700;cursor:pointer}
        .cv-sheet{max-width:850px;margin:auto;background:#fff;color:#172334;padding:52px 60px;box-shadow:0 20px 80px #0006;line-height:1.55}
        .cv-brand{font-size:10px;letter-spacing:.22em;color:#2878b8;font-weight:bold}.cv-header{border-bottom:2px solid #2878b8;padding-bottom:18px;margin-bottom:24px}
        h1{font-size:34px;line-height:1.1;margin:12px 0 7px;text-transform:uppercase;letter-spacing:-.04em}.cv-role{color:#2878b8;font-size:12px;font-weight:bold;text-transform:uppercase}
        .cv-contact{font-size:11px;color:#586779}.cv-sheet section{margin:22px 0}.cv-sheet h2{font-size:13px;letter-spacing:.1em;color:#2878b8;border-bottom:1px solid #dce5ed;padding-bottom:6px;margin-bottom:10px}
        .cv-sheet p,.cv-sheet li{font-size:12px}.cv-sheet h3{font-size:13px;margin:9px 0 5px}.cv-sheet h3 span{font-size:11px;color:#687789;font-weight:normal}
        .cv-skills{display:grid;grid-template-columns:1fr 1fr;gap:10px 20px}.cv-skills div{display:flex;flex-direction:column;font-size:11px;gap:3px}.cv-skills strong{color:#243b53}.cv-skills span{color:#536477}
        ul{padding-left:18px}li{margin:5px 0}.cv-project{margin:10px 0}.cv-project h3{margin-bottom:2px}.cv-project p{margin:0;color:#536477}
        .cv-sheet footer{border-top:1px solid #dce5ed;padding-top:12px;color:#687789;font-size:10px;margin-top:25px}
        @media(max-width:650px){.cv-sheet{padding:30px 24px}.cv-actions{gap:12px}.cv-skills{grid-template-columns:1fr}h1{font-size:27px}}
        @media print{.cv-page{background:white;padding:0}.cv-actions{display:none}.cv-sheet{box-shadow:none;max-width:none;padding:12mm 15mm}.cv-sheet section{break-inside:avoid}body{background:white}}
      `}</style>
    </main>
  );
}
