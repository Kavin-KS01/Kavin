import { useState, useRef, useEffect } from "react";
import hero from "./assets/hero.jpg";
import trophy from "./assets/trophy.jpg";
import travel from "./assets/travel.jpg";
import jersey from "./assets/jersey.jpg";

// Put your Instagram link here, for example "https://instagram.com/your_handle"
const INSTAGRAM_URL = "";

const reduce =
  typeof window !== "undefined" &&
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const SYMBOLS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<symbol id="ball" viewBox="0 0 64 64"><circle cx="32" cy="32" r="30" fill="#ff2e4d" stroke="#1a1033" stroke-width="4"/><path d="M10 14Q32 32 10 50M54 14Q32 32 54 50" fill="none" stroke="#fff" stroke-width="3" stroke-dasharray="5 4"/></symbol>
<symbol id="bat" viewBox="0 0 64 64"><g transform="rotate(40 32 32)"><rect x="26" y="2" width="12" height="18" rx="4" fill="#1a1033"/><rect x="20" y="18" width="24" height="44" rx="8" fill="#ffd60a" stroke="#1a1033" stroke-width="4"/><path d="M32 24V54" stroke="#ff8a00" stroke-width="3"/></g></symbol>
<symbol id="stumps" viewBox="0 0 64 64"><g fill="#ffd60a" stroke="#1a1033" stroke-width="3"><rect x="12" y="14" width="8" height="46" rx="3"/><rect x="28" y="14" width="8" height="46" rx="3"/><rect x="44" y="14" width="8" height="46" rx="3"/></g><rect x="14" y="8" width="16" height="6" rx="3" fill="#ff2e4d" stroke="#1a1033" stroke-width="3"/><rect x="34" y="8" width="16" height="6" rx="3" fill="#00c389" stroke="#1a1033" stroke-width="3"/></symbol>
<symbol id="star" viewBox="0 0 64 64"><path d="M32 4l8 18 20 2-15 13 5 19-18-10-18 10 5-19L4 24l20-2z" fill="#ffd60a" stroke="#1a1033" stroke-width="4" stroke-linejoin="round"/></symbol>
</defs></svg>`;

const EXCUSES = [
  "Sun was in my eyes. It was a night match.",
  "The bat was too heavy. Bat’s fault, not mine.",
  "Umpire blinked at the wrong time.",
  "I was thinking about biryani.",
  "The ball was too fast. Or I was too classic.",
  "Somebody in the crowd shouted my name.",
  "My shoelace was emotionally untied.",
  "Amma called in the middle of the over.",
  "The pitch had a personal grudge.",
  "I got out on purpose to give others a chance.",
  "Wind changed direction just for me.",
  "Jaalakaari started playing in my head.",
];
// [text, runs (-1 = out), ball dx, ball dy]
const SHOTS = [
  ["Cover drive. Pure classic. Four runs!", 4, -150, -30],
  ["Forward defence. Straight bat. Dot ball.", 0, 0, -20],
  ["SIX! The ball has been sent to Pollachi!", 6, 70, -160],
  ["Single taken. Calls for yes, runs for no.", 1, 50, -50],
  ["Bowled! Looked at the bat, looked at the stumps, looked at life.", -1, 0, -110],
  ["Two runs. Dive, run, groan, repeat.", 2, -90, -60],
  ["Edge! Past slips for four. Classic with a hint of luck.", 4, 170, -20],
  ["Left it. The bowler cried inside. Dot ball.", 0, 0, -5],
];
const STATS = [
  ["🏏", "Role", "Right-hand bat. Classic, not slow.", "var(--yel)"],
  ["☁️", "Day job", "Cloud SRE. Yes, I do work sometimes.", "var(--pnk)"],
  ["🎓", "College", "NGM College, Pollachi. Bunked responsibly.", "var(--grn)"],
  ["🥥", "Native", "Pollachi. Coconut trees and good water.", "var(--org)"],
  ["🌆", "Now at", "Chennai. Surviving heat and traffic.", "var(--red)", "#fff"],
  ["❤️", "Fav colour", "Red, like the ball.", "#fff"],
];
const PICS = [
  [jersey, "Kavin in a KJP Kings cricket jersey", "Match-day face. Looks calm, heart at 180 bpm."],
  [trophy, "Kavin holding the KPL Season 1 runners-up trophy and two medals", "KPL Season 1 runners-up. Second place, first in the group chat."],
  [travel, "Kavin in a green t-shirt and sunglasses", "Green shirt, green trees. Kerala tourism ad?"],
  [hero, "Kavin on a wall with a helmet and tea hills behind him", "Helmet on, ride mode. Safety first, reels second."],
];
const RULES = [
  ["Never trust the pitch. Never trust the pitch report either.", "var(--yel)"],
  ["One biryani can solve three problems.", "#fff"],
  ["If the shot is classic, the result is optional.", "var(--pnk)"],
  ["Plan the trip first. Think about leave later.", "var(--teal)"],
  ["Red is not a colour. It’s an attitude.", "var(--red)", "#fff"],
];
const SKILLS = [
  ["Cover drive", 92, "var(--yel)"],
  ["Eating biryani", 99, "var(--grn)"],
  ["Singing Jaalakaari in the bathroom", 95, "var(--teal)"],
  ["Waking up early on Monday", 7, "var(--pnk)"],
  ["Travel plans that actually happen", 60, "var(--org)"],
];
const DAY = [
  ["7:00 AM", "Alarm rings. Kavin presses snooze like a pro.", "var(--yel)"],
  ["8:30 AM", "Wakes up. Blames the alarm.", "var(--grn)"],
  ["11:00 AM", "Serious face on. Work mode loading.", "var(--teal)"],
  ["1:30 PM", "Biryani time. Not negotiable.", "var(--org)"],
  ["6:30 PM", "Practises cover drive in the room. Fan is in danger.", "var(--pnk)"],
  ["10:00 PM", "Jaalakaari on repeat. Next trip planned in 5 tabs.", "var(--blu)"],
];
const FAVS = [
  ["🎵", "Music", "Mostly AR Rahman. Jaalakaari is the favourite on repeat.", "var(--teal)"],
  ["🎬", "Actor", "Thalapathy Vijay. Anna, I don’t need a reason.", "#fff"],
  ["🏆", "Movie", "Jersey. A cricket film that makes grown men cry.", "var(--pnk)"],
  ["🏍️", "Travel", "Hills, beaches, backwaters. Leave approved only in my head.", "var(--grn)"],
  ["😂", "Character", "Funny. Everyone says it, so it must be true.", "var(--org)"],
];
const DICT = [
  ["“Five minutes”", "Half an hour"],
  ["“On the way”", "Still at home"],
  ["“Classic shot”", "Missed, but looked great"],
  ["“No plan bro”", "Full itinerary ready"],
];

function Band({ bg, nx, cls = "", pad, children }) {
  return (
    <section className={`band ${cls}`} style={{ background: bg, "--nx": nx, paddingTop: pad }}>
      <div className="in">{children}</div>
    </section>
  );
}

export default function App() {
  const [dark, setDark] = useState(null);
  const [excuse, setExcuse] = useState("Press the button. I’ll give you my honest reason.");
  const [runs, setRuns] = useState(0);
  const [balls, setBalls] = useState(0);
  const [shotText, setShotText] = useState("Tap to face the first ball.");
  const [fx, setFx] = useState([]);
  const ball = useRef(null);
  const lastE = useRef(-1);
  const lastS = useRef(-1);

  useEffect(() => {
    if (dark !== null) document.documentElement.setAttribute("data-theme", dark ? "dark" : "light");
  }, [dark]);

  const pick = (n, last) => {
    let i;
    do i = Math.floor(Math.random() * n);
    while (i === last.current && n > 1);
    last.current = i;
    return i;
  };

  const burst = (list) => {
    if (reduce) return;
    const items = Array.from({ length: 22 }, (_, k) => ({
      id: Math.random(),
      e: list[k % list.length],
      l: 10 + Math.random() * 80,
      dx: (Math.random() - 0.5) * 160,
      dy: -250 - Math.random() * 250,
      r: Math.random() * 720,
      t: 1.4 + Math.random() * 0.7,
    }));
    setFx((f) => [...f, ...items]);
    setTimeout(() => setFx((f) => f.filter((x) => !items.includes(x))), 2300);
  };

  const askExcuse = () => {
    setExcuse("😂 " + EXCUSES[pick(EXCUSES.length, lastE)]);
    burst(["😂", "🏏", "🔴"]);
  };

  const playShot = () => {
    const [text, r, dx, dy] = SHOTS[pick(SHOTS.length, lastS)];
    setBalls((b) => b + 1);
    if (ball.current?.animate && !reduce) {
      ball.current.getAnimations().forEach((a) => a.cancel());
      ball.current.animate(
        [
          { transform: "translate(0,0) scale(1)" },
          { transform: `translate(${dx}px,${dy}px) scale(${r === 6 ? 2 : 1})` },
        ],
        { duration: 900, easing: "ease-out" }
      );
    }
    if (r < 0) {
      setShotText(`💥 ${text} Innings over on ${runs}. New innings!`);
      setRuns(0);
      setBalls(0);
    } else {
      setRuns((x) => x + r);
      setShotText(text);
      if (r >= 4) burst(r === 6 ? ["🎉", "🏏", "⭐", "🔴"] : ["✨", "🔴", "⭐"]);
    }
  };

  const toggleTheme = () => {
    const now = dark ?? window.matchMedia("(prefers-color-scheme: dark)").matches;
    setDark(!now);
  };

  return (
    <>
      <div dangerouslySetInnerHTML={{ __html: SYMBOLS }} />
      <button className="btn sw" type="button" aria-label="Switch dark or light" onClick={toggleTheme}>🌓</button>

      <header className="band hero dots" style={{ "--nx": "var(--ink)" }}>
        <svg className="fl a"><use href="#ball" /></svg>
        <svg className="fl b"><use href="#bat" /></svg>
        <svg className="fl c"><use href="#stumps" /></svg>
        <svg className="fl d"><use href="#star" /></svg>
        <div className="in">
          <div className="pic">
            <img src={hero} alt="Kavin sitting on a wall in front of tea hills, holding a helmet" />
            <span className="stk s1">🏏 Classic bat</span>
            <span className="stk s2">😎 Mass</span>
            <span className="stk s3">🥥 Pollachi</span>
            <span className="stk s4">🌆 Chennai</span>
          </div>
          <h1>KAVIN</h1>
          <p className="tag">Classic batsman. Full-time funny guy. Part-time traveller.</p>
          <button className="btn" type="button" onClick={askExcuse}>😂 Why did Kavin get out?</button>
          <div className="out" aria-live="polite">{excuse}</div>
          {INSTAGRAM_URL && (
            <p style={{ marginTop: 16 }}>
              <a className="btn" href={INSTAGRAM_URL} target="_blank" rel="noreferrer" style={{ textDecoration: "none", display: "inline-block" }}>📷 Follow on Instagram</a>
            </p>
          )}
        </div>
      </header>

      <div className="tick" aria-hidden="true">
        <span>🏏 FULL-TIME FUNNY &nbsp;★&nbsp; RIGHT-HAND CLASSIC BAT &nbsp;★&nbsp; POLLACHI TO CHENNAI &nbsp;★&nbsp; JAALAKAARI ON REPEAT &nbsp;★&nbsp; THALAPATHY FAN &nbsp;★&nbsp; JERSEY FOREVER &nbsp;★&nbsp; RED IS THE COLOUR 🔴</span>
      </div>

      <Band bg="linear-gradient(135deg,var(--teal),var(--blu))" nx="var(--pur)">
        <h2>Match report 📋</h2>
        <div className="stats">
          {STATS.map(([e, t, d, bg, c]) => (
            <div className="st" key={t} style={{ background: bg, color: c }}>
              <em>{e}</em><b>{t}</b>{d}
            </div>
          ))}
        </div>
      </Band>

      <Band bg="linear-gradient(160deg,var(--pur),var(--blu))" nx="var(--pnk)">
        <h2>Face the bowler 🎯</h2>
        <div className="game">
          <svg className="field" viewBox="0 0 400 250" role="img" aria-label="Cricket field where the ball flies after each shot">
            <rect width="400" height="250" fill="#2bd67b" />
            <ellipse cx="200" cy="125" rx="185" ry="115" fill="#1fb866" stroke="#fff" strokeWidth="4" strokeDasharray="10 8" />
            <ellipse cx="200" cy="125" rx="95" ry="62" fill="none" stroke="#fff" strokeWidth="2" opacity=".7" />
            <rect x="184" y="48" width="32" height="154" rx="6" fill="#e9c27a" stroke="#1a1033" strokeWidth="3" />
            <g fill="#ffd60a" stroke="#1a1033" strokeWidth="2">
              {[194, 200, 206].map((x) => [52, 182].map((y) => <rect key={`${x}-${y}`} x={x} y={y} width="4" height="16" />))}
            </g>
            <text x="200" y="224" textAnchor="middle" fontSize="22">🧑‍🦱</text>
            <circle ref={ball} cx="200" cy="170" r="7" fill="#ff2e4d" stroke="#1a1033" strokeWidth="2.5" />
          </svg>
          <div className="big">{runs}</div>
          <p style={{ fontWeight: 700 }}>runs &nbsp;|&nbsp; shots: {balls}</p>
          <button className="btn" type="button" onClick={playShot}>🏏 Play a shot</button>
          <div className="out" aria-live="polite">{shotText}</div>
        </div>
      </Band>

      <Band bg="linear-gradient(160deg,var(--pnk),var(--org))" nx="var(--grn)">
        <h2>Photo dump 📸</h2>
        <div className="pol">
          {PICS.map(([src, alt, cap]) => (
            <figure key={cap}><img src={src} alt={alt} loading="lazy" /><figcaption>{cap}</figcaption></figure>
          ))}
        </div>
      </Band>

      <Band bg="var(--grn)" nx="var(--ink)">
        <h2>Kavin’s rules of life 📜</h2>
        {RULES.map(([t, bg, c], k) => (
          <div className="rule" key={t} style={{ background: bg, color: c, marginBottom: k === RULES.length - 1 ? 0 : undefined }}>
            <i>{k + 1}</i>{t}
          </div>
        ))}
      </Band>

      <Band bg="var(--ink)" nx="var(--red)">
        <h2>Skill meter ⚡</h2>
        {SKILLS.map(([n, w, c]) => (
          <div className="sk" key={n}>{n}<div className="bar"><i style={{ width: `${w}%`, background: c }} /></div></div>
        ))}
      </Band>

      <Band bg="linear-gradient(160deg,var(--red),var(--pur))" nx="var(--yel)" cls="dots">
        <h2>A day in my life ⏰</h2>
        <div className="tl">
          {DAY.map(([time, text, c]) => (
            <div key={time} style={{ "--c": c }}><b>{time}</b>{text}</div>
          ))}
        </div>
      </Band>

      <Band bg="var(--yel)" nx="var(--teal)">
        <h2 style={{ color: "var(--ink)", textShadow: "none" }}>Favourites 💖</h2>
        {FAVS.map(([e, t, d, bg], k) => (
          <div className="fav" key={t} style={{ background: bg, marginBottom: k === FAVS.length - 1 ? 0 : undefined }}>
            <em>{e}</em><span><b>{t}</b>{d}</span>
          </div>
        ))}
      </Band>

      <Band bg="var(--teal)" nx="var(--bg)">
        <h2>Kavin to English 🗣️</h2>
        <div className="dict">
          {DICT.map(([a, b]) => (
            <div key={a}><q>{a}</q><span>➡️</span><b>{b}</b></div>
          ))}
        </div>
      </Band>

      <Band bg="var(--bg)" nx="var(--red)" pad={20}>
        <h2 style={{ color: "var(--ink)", textShadow: "none" }}>The journey 🗺️</h2>
        <svg className="route" viewBox="0 0 400 190" role="img" aria-label="Route from Pollachi to Chennai">
          <rect width="400" height="190" fill="#e6fff6" />
          <path id="rt" d="M50 140 C130 40 200 170 270 80 S340 50 350 40" fill="none" stroke="#ff2e4d" strokeWidth="6" strokeDasharray="4 12" strokeLinecap="round" />
          <circle cx="50" cy="140" r="14" fill="#00c389" stroke="#1a1033" strokeWidth="4" />
          <circle cx="350" cy="40" r="14" fill="#ff2e4d" stroke="#1a1033" strokeWidth="4" />
          <text x="20" y="176" fontWeight="700" fontSize="16" fill="#1a1033">Pollachi 🥥</text>
          <text x="250" y="24" fontWeight="700" fontSize="16" fill="#1a1033">Chennai 🌆</text>
          <text fontSize="30" textAnchor="middle">
            <animateMotion dur="5s" repeatCount="indefinite" rotate="0"><mpath href="#rt" /></animateMotion>
            🏍️
          </text>
        </svg>
      </Band>

      <footer className="foot dots">
        <div className="in">
          <p className="big" style={{ fontSize: 30 }}>100% FUNNY</p>
          <p>Zero seriousness. Full masala.</p>
          <p>DM me on Instagram. I reply faster than Vijay fans share a trailer. 🏏</p>
        </div>
      </footer>

      {fx.map((f) => (
        <span key={f.id} className="cf" style={{ left: `${f.l}vw`, "--dx": `${f.dx}px`, "--dy": `${f.dy}px`, "--r": `${f.r}deg`, "--t": `${f.t}s` }}>{f.e}</span>
      ))}
    </>
  );
}
