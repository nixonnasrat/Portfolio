import React, { useState } from "react";
import { createRoot } from "react-dom/client";
import {
  ArrowDown,
  ArrowUpRight,
  ArrowUp,
  Download,
  Check,
  Copy,
  Menu,
  X,
  Plus,
  Minus,
  Cpu,
  Globe,
  CircuitBoard,
  Code2,
  Mail,
} from "lucide-react";
import Board from "./Board";
import "@fontsource-variable/manrope";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "./site.css";
const github = "https://github.com/nixonnasrat",
  email = "nixonnasrat@gmail.com",
  resume = "/Nixon-Nasrat-Resume.pdf";
const projects = [
  [
    Globe,
    "Rental browsing app",
    "React · JavaScript · REST APIs",
    "I built a rental search interface from reusable React components. Client-side routing handles navigation, and component state keeps the listings in sync with the API response. I checked the interface against the assignment requirements.",
  ],
  [
    Cpu,
    "QUTy microcontroller",
    "ATtiny1626 · PlatformIO",
    "I programmed the QUTy development board, testing one change at a time against the expected hardware behaviour. The first three assessed exercises earned a combined 29 out of 30.",
  ],
  [
    CircuitBoard,
    "Circuit modelling",
    "Falstad · Mesh analysis",
    "I used mesh analysis and superposition to calculate currents and voltages, then simulated the circuit in Falstad to investigate where the results differed.",
  ],
];
function Project({ item: [Icon, title, tools, detail] }) {
  const [expanded, set] = useState(false);
  return (
    <div className="row">
      <button onClick={() => set(!expanded)} aria-expanded={expanded}>
        <Icon />
        <strong>{title}</strong>
        <span>{tools}</span>
        {expanded ? <Minus /> : <Plus />}
      </button>
      {expanded && <p>{detail}</p>}
    </div>
  );
}
function App() {
  const [menu, toggle] = useState(false),
    [tracking, select] = useState(false),
    [copied, copy] = useState("");
  async function clipboard() {
    try {
      await navigator.clipboard.writeText(email);
      copy("Copied");
    } catch {
      copy("Select the email address to copy it");
    }
    setTimeout(() => copy(""), 3500);
  }
  return (
    <>
      <header id="top">
        <div className="wrap bar">
          <a className="brand" href="#top">
            <img
              src="/nixon.jpg"
              style={{ borderRadius: "50%", objectFit: "cover" }}
              width="37"
              height="37"
              alt=""
            />
            Nixon Nasrat
          </a>
          <nav className={menu ? "open" : ""} onClick={() => toggle(false)}>
            {["Projects", "About", "Experience", "Contact"].map((x) => (
              <a key={x} href={"#" + x.toLowerCase()}>
                {x}
              </a>
            ))}
          </nav>
          <a className="btn outline" href={resume} download>
            Résumé <Download size={16} />
          </a>
          <button
            className="hamburger"
            aria-label="Navigation"
            aria-expanded={menu}
            onClick={() => toggle(!menu)}
          >
            {menu ? <X /> : <Menu />}
          </button>
        </div>
      </header>
      <main>
        <section className="wrap intro">
          <div className="bio">
            <div className="mono status">
              <i /> Open to internships
            </div>
            <h1>
              Nixon Nasrat<span>.</span>
            </h1>
            <h2>Software &amp; embedded systems</h2>
            <p>
              I’m a computer and software systems engineering student at QUT in
              Brisbane. I build web apps and program microcontrollers.
            </p>
            <div className="buttons">
              <a className="btn" href="#projects">
                View projects <ArrowDown size={17} />
              </a>
              <a className="textlink" href={github}>
                GitHub <ArrowUpRight size={17} />
              </a>
            </div>
          </div>
          <Board />
        </section>
        <section className="band" id="projects">
          <div className="wrap">
            <div className="mono caption">01 / Projects</div>
            <h2>Selected work</h2>
            <article>
              <div>
                <div className="mono badge">Personal project</div>
                <h3>ParcelFlow</h3>
                <p>
                  At StarTrack, I check freight before dispatch. That work
                  inspired ParcelFlow, a warehouse app that assigns sorting
                  lanes, records handovers and flags missing parcels.
                </p>
                <p>
                  Choose <b>Explore as recruiter</b> to try it with fictional
                  records. The free server can take a minute to wake up.
                </p>
                <div className="tags">
                  {[
                    "React",
                    "TypeScript",
                    "FastAPI",
                    "PostgreSQL",
                    "Docker",
                  ].map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <div className="buttons">
                  <a
                    className="btn"
                    href="https://parcelflow-hk8l.onrender.com"
                  >
                    Open app <ArrowUpRight size={16} />
                  </a>
                  <a href={github + "/ParcelFlow"} className="textlink">
                    <Code2 size={18} /> Source code
                  </a>
                </div>
              </div>
              <div className="screen">
                <a href={tracking ? "/tracking.png" : "/overview.png"}>
                  <img
                    src={tracking ? "/tracking.png" : "/overview.png"}
                    alt={
                      tracking
                        ? "Tracking history for parcel PF-8042"
                        : "ParcelFlow warehouse dashboard"
                    }
                    width="1400"
                    height="980"
                  />
                </a>
                <div>
                  {["Dashboard", "Parcel history"].map((label, i) => (
                    <button
                      key={label}
                      aria-pressed={tracking === !!i}
                      onClick={() => select(!!i)}
                    >
                      {label}
                    </button>
                  ))}
                </div>
              </div>
            </article>
            <article>
              <div>
                <div className="mono badge">Personal project</div>
                <h3>EnviroTrack</h3>
                <p>
                  What happens when a water sensor stops reporting? I built
                  EnviroTrack to explore that question using six simulated
                  stations along a fictional creek.
                </p>
                <p>
                  Open <b>Fern Gully</b> and look for gaps in the chart. After
                  15 minutes without a reading, the dashboard hides the old
                  water level and logs the outage.
                </p>
                <div className="tags">
                  {[
                    "React",
                    "TypeScript",
                    "Node.js",
                    "PostgreSQL",
                    "MQTT",
                    "Python",
                  ].map((t) => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
                <div className="buttons">
                  <a
                    className="btn"
                    href="https://envirotrack-nixon.onrender.com"
                    aria-label="Open EnviroTrack live app"
                  >
                    Open app <ArrowUpRight size={16} />
                  </a>
                  <a
                    href={github + "/EnviroTrack"}
                    className="textlink"
                    aria-label="EnviroTrack source code on GitHub"
                  >
                    <Code2 size={18} /> Source code
                  </a>
                </div>
              </div>
              <div className="screen">
                <a href="/envirotrack.png">
                  <img
                    loading="lazy"
                    src="/envirotrack.png"
                    alt="EnviroTrack map of six simulated stations and the water level history at Cedar Crossing"
                    width="1400"
                    height="1048"
                  />
                </a>
              </div>
            </article>
            <h3 className="course">QUT coursework</h3>
            {projects.map((p) => (
              <Project key={p[1]} item={p} />
            ))}
          </div>
        </section>
        <section className="wrap splitgrid" id="about">
          <div>
            <div className="mono caption">02 / About</div>
            <h2>Engineering at QUT</h2>
          </div>
          <div>
            <p>
              I’m studying a Bachelor of Engineering (Honours) in Computer and
              Software Systems at Queensland University of Technology. I started
              in July 2025 after completing the Certificate IV in Adult Tertiary
              Preparation at TAFE Queensland.
            </p>
            <p>
              I enjoy tracing problems across hardware and software, from
              working out why a circuit behaves differently in simulation to
              testing how a web app handles two people updating the same record.
            </p>
            <a className="textlink" href={resume}>
              Read my résumé <ArrowUpRight size={18} />
            </a>
          </div>
        </section>
        <section className="wrap splitgrid" id="experience">
          <div>
            <div className="mono caption">03 / Experience</div>
            <h2>Work &amp; volunteering</h2>
          </div>
          <div>
            {[
              [
                "StarTrack / Australia Post",
                "Parcel processing assistant",
                "Apr 2024",
                "I check outgoing freight and work with the team to resolve sorting issues before dispatch.",
              ],
              [
                "The Star Brisbane",
                "Sports Bar bartender",
                "Oct 2025",
                "I train new team members and coordinate orders during busy shifts.",
              ],
              [
                "Church media team",
                "Audio and streaming volunteer",
                "Jan 2026",
                "I troubleshoot live audio and video in OBS Studio and vMix and review broadcast issues with the team.",
              ],
            ].map(([title, role, date, info]) => (
              <div className="job" key={title}>
                <small>Since {date}</small>
                <h3>{title}</h3>
                <b>{role}</b>
                <p>{info}</p>
              </div>
            ))}
          </div>
        </section>
      </main>
      <footer id="contact">
        <div className="wrap">
          <div className="mono">04 / Contact</div>
          <h2>
            Get in touch<span>.</span>
          </h2>
          <p>Have an internship opportunity in software or embedded systems?</p>
          <div className="email">
            <a className="textlink" href={"mailto:" + email}>
              <Mail />
              {email}
            </a>
            <button onClick={clipboard} aria-label="Copy email">
              {copied === "Copied" ? <Check /> : <Copy />}
            </button>
            <small aria-live="polite">{copied}</small>
          </div>
          <div className="bottom">
            <span>© {new Date().getFullYear()} Nixon Nasrat</span>
            <a className="textlink" href={github}>
              GitHub <ArrowUpRight size={16} />
            </a>
            <a className="textlink" href="#top">
              Back to top <ArrowUp size={16} />
            </a>
          </div>
        </div>
      </footer>
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
