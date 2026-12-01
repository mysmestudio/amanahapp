// @ts-nocheck
// Original SeedLine illustrations, drawn in code. Flat, geometric, brand colours only.
import { useEffect, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";

const C = { navy: "#13306B", deep: "#0A1A3F", blue: "#2A4FA8", gold: "#D9A93A", green: "#1E7A4E", rust: "#B4472A", skin: "#7A4B2E", skin2: "#9A6340" };
const still = { transformBox: "fill-box", transformOrigin: "center" };

/* plant glyphs on a 24 grid, one per stage */
export function Glyph({ i }) {
  const p = { fill: "none", stroke: "currentColor", strokeWidth: 1.7, strokeLinecap: "round", strokeLinejoin: "round" };
  if (i === 0) return <g {...p}><ellipse cx="12" cy="15" rx="4.2" ry="5.2" fill="currentColor" /><path d="M12 9.8c0-2 1.1-3.5 2.8-4.2" /></g>;
  if (i === 1) return <g {...p}><path d="M12 21V11.5" /><path d="M12 14c-4 0-6-2.5-6-6 3.5 0 6 2 6 6z" /><path d="M12 12c0-3.5 2.5-6 6-6 0 3.5-2.5 6-6 6z" /></g>;
  if (i === 2) return <g {...p}><path d="M12 22V4" /><path d="M12 9c-3 0-5-2-5-5 3 0 5 2 5 5z" /><path d="M12 13c3 0 5-2 5-5-3 0-5 2-5 5z" /><path d="M12 18c-3 0-5-2-5-5 3 0 5 2 5 5z" /></g>;
  return <g {...p}><path d="M12 22V7" /><ellipse cx="12" cy="4.5" rx="1.6" ry="2.5" fill="currentColor" /><ellipse cx="9.3" cy="9" rx="1.8" ry="3" transform="rotate(-28 9.3 9)" fill="currentColor" /><ellipse cx="14.7" cy="9" rx="1.8" ry="3" transform="rotate(28 14.7 9)" fill="currentColor" /><ellipse cx="9.3" cy="14" rx="1.8" ry="3" transform="rotate(-28 9.3 14)" fill="currentColor" /><ellipse cx="14.7" cy="14" rx="1.8" ry="3" transform="rotate(28 14.7 14)" fill="currentColor" /></g>;
}

/* a family of four, faceless and modest, built from pills and circles */
function Family({ x, y, s = 1 }) {
  const reduce = useReducedMotion();
  const bob = d => reduce ? {} : { animate: { y: [0, -2.5, 0] }, transition: { duration: 3.4, repeat: Infinity, ease: "easeInOut", delay: d } };
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="22" cy="2" rx="86" ry="7" fill="#0A1A3F" opacity=".35" />
      {/* boy */}
      <g transform="translate(-34 0)"><motion.g {...bob(.2)}>
        <rect x="-12" y="-62" width="24" height="62" rx="12" fill={C.blue} />
        <circle cy="-74" r="11" fill={C.skin2} />
        <path d="M-11 -74a11 11 0 0 1 22 0z" fill="#2B1A10" />
      </motion.g></g>
      {/* father */}
      <motion.g {...bob(0)}>
        <rect x="-17" y="-98" width="34" height="98" rx="17" fill="#FFFFFF" />
        <circle cy="-114" r="15" fill={C.skin} />
        <path d="M-15 -114a15 15 0 0 1 30 0z" fill={C.gold} />
      </motion.g>
      {/* mother */}
      <g transform="translate(44 0)"><motion.g {...bob(.4)}>
        <rect x="-16" y="-90" width="32" height="90" rx="16" fill={C.rust} />
        <ellipse cy="-86" rx="21" ry="11" fill={C.gold} />
        <circle cy="-104" r="19" fill={C.gold} />
        <circle cx="1" cy="-102" r="11" fill={C.skin2} />
      </motion.g></g>
      {/* girl */}
      <g transform="translate(84 0)"><motion.g {...bob(.6)}>
        <rect x="-11" y="-54" width="22" height="54" rx="11" fill={C.green} />
        <circle cy="-66" r="13" fill="#FFFFFF" />
        <circle cx=".5" cy="-65" r="8" fill={C.skin2} />
      </motion.g></g>
      {/* hands joined */}
      <path d="M-24 -34 L-10 -40 M18 -44 L34 -48 M58 -38 L74 -30" stroke={C.skin} strokeWidth="5" strokeLinecap="round" />
    </g>
  );
}

/* the hero: a field rising to a sun, with the SeedLine drawn across it */
export function HeroScene() {
  const reduce = useReducedMotion();
  const [narrow, setNarrow] = useState(false);
  useEffect(() => { const f = () => setNarrow(window.innerWidth < 700); f(); window.addEventListener("resize", f); return () => window.removeEventListener("resize", f); }, []);
  const draw = (delay, dur = 2.6) => reduce ? {} : { initial: { pathLength: 0 }, animate: { pathLength: 1 }, transition: { duration: dur, delay, ease: [.45, 0, .2, 1] } };
  const pop = delay => reduce ? { style: still } : { style: still, initial: { scale: 0, opacity: 0 }, animate: { scale: 1, opacity: 1 }, transition: { delay, type: "spring", stiffness: 240, damping: 15 } };
  const marks = [[70, 548, 0, C.rust, "SEED", "0 to 34", 1.0], [306, 502, 1, C.green, "SPROUT", "35 to 59", 1.0 + 0.6], [745, 365, 2, C.blue, "STALK", "60 to 79", 1.0 + 1.3], [1140, 200, 3, C.gold, "HARVEST", "80 to 100", 1.0 + 2.1]];
  const stalks = [1030, 1052, 1074, 1096, 1118, 1140, 1162, 1184].map((x, k) => [x, 322 + (k % 3) * 4]);
  return (
    <svg className="art-hero" style={{ overflow: "visible" }} viewBox="0 0 1200 600" preserveAspectRatio={narrow ? "xMaxYMax slice" : "xMidYMax meet"} role="img" aria-label="A family stands on a green hillside, looking up at a rising line that grows from a seed to a harvest under a golden sun.">
      {/* sun */}
      <g>
        {[170, 118].map((r, k) => <circle key={r} cx="930" cy="168" r={r} fill="none" stroke={C.gold} strokeOpacity={k ? .24 : .12} strokeDasharray={k ? "2 10" : "none"} />)}
        <circle className="sun-core" cx="930" cy="168" r="72" fill={C.gold} />
      </g>
      {[[160, 90], [300, 150], [520, 70], [640, 130], [90, 200], [760, 60], [1100, 90], [440, 190]].map(([x, y], k) => <motion.circle key={k} cx={x} cy={y} r={k % 3 ? 2 : 3} fill="#FFFFFF" animate={reduce ? {} : { opacity: [.2, .8, .2] }} transition={{ duration: 3 + k * .4, repeat: Infinity, delay: k * .3 }} />)}
      {/* land */}
      <path d="M0 420C200 380 380 400 560 340S900 250 1200 210V600H0Z" fill="#102A60" />
      <path d="M0 470C220 440 420 470 640 410S960 330 1200 300V600H0Z" fill="#15357A" />
      <path d="M0 530C260 505 480 530 700 485S1000 430 1200 415V600H0Z" fill="#1B4391" />
      <path d="M0 578C300 562 600 584 900 556S1100 546 1200 550V600H0Z" fill={C.green} />
      {/* flat extensions so the land reaches the edges of any screen */}
      <g>
        <rect x="-1200" y="420" width="1200" height="200" fill="#102A60" /><rect x="1200" y="210" width="1200" height="400" fill="#102A60" />
        <rect x="-1200" y="470" width="1200" height="150" fill="#15357A" /><rect x="1200" y="300" width="1200" height="320" fill="#15357A" />
        <rect x="-1200" y="530" width="1200" height="90" fill="#1B4391" /><rect x="1200" y="415" width="1200" height="205" fill="#1B4391" />
        <rect x="-1200" y="578" width="1200" height="60" fill={C.green} /><rect x="1200" y="550" width="1200" height="80" fill={C.green} />
      </g>
      {[[0, 470, 640, 410, 1200, 300, .18], [0, 530, 700, 485, 1200, 415, .22]].map(([a, b, c, d, e, f, o], k) => <path key={k} d={`M${a} ${b - 14}C${a + 220} ${b - 44} ${c - 220} ${b - 14} ${c} ${d - 14}S${e - 240} ${f - 84} ${e} ${f - 14}`} fill="none" stroke={C.gold} strokeOpacity={o} strokeWidth="1.5" />)}
      {/* wheat on the far hill */}
      {stalks.map(([x, y], k) => (
        <g key={k} transform={`translate(${x} ${y})`}><motion.g style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }} animate={reduce ? {} : { rotate: [-3, 3, -3] }} transition={{ duration: 4, repeat: Infinity, ease: "easeInOut", delay: k * .25 }}>
          <path d="M0 0V-34" stroke={C.gold} strokeWidth="2" strokeLinecap="round" />
          <ellipse cx="0" cy="-40" rx="3" ry="7" fill={C.gold} /><ellipse cx="-4" cy="-30" rx="2.6" ry="6" transform="rotate(-24 -4 -30)" fill={C.gold} /><ellipse cx="4" cy="-30" rx="2.6" ry="6" transform="rotate(24 4 -30)" fill={C.gold} />
        </motion.g></g>
      ))}
      {/* the SeedLine */}
      <path d="M70 548C260 540 360 470 520 440S800 330 1000 260S1110 222 1140 200" fill="none" stroke={C.gold} strokeOpacity=".22" strokeWidth="14" strokeLinecap="round" />
      <motion.path d="M70 548C260 540 360 470 520 440S800 330 1000 260S1110 222 1140 200" fill="none" stroke={C.gold} strokeWidth="5" strokeLinecap="round" {...draw(.5)} />
      {marks.map(([x, y, i, col, label, range, d]) => (
        <g key={label} transform={`translate(${x} ${y})`}><motion.g {...pop(d)}>
          <circle r="34" fill={col} opacity=".28" />
          <circle r="25" fill={col} stroke="#FFFFFF" strokeWidth="3" />
          <g transform="translate(-14 -14) scale(1.17)" style={{ color: i === 3 ? C.deep : "#FFFFFF" }}><Glyph i={i} /></g>
          <text y={i === 3 ? 58 : -42} textAnchor="middle" fill="#FFFFFF" fontFamily="Geist Mono, monospace" fontWeight="600" fontSize="14" letterSpacing="2">{label}</text>
          <text y={i === 3 ? 76 : -26} textAnchor="middle" fill="#9FB0CC" fontFamily="Geist Mono, monospace" fontWeight="500" fontSize="12">{range}</text>
        </motion.g></g>
      ))}
      <Family x={888} y={470} s={1} />
    </svg>
  );
}

/* arc helper for the donut */
const arc = (cx, cy, r, a0, a1) => { const p = a => [cx + r * Math.cos(a * Math.PI / 180), cy + r * Math.sin(a * Math.PI / 180)]; const [x0, y0] = p(a0), [x1, y1] = p(a1); return `M${x0} ${y0}A${r} ${r} 0 ${a1 - a0 > 180 ? 1 : 0} 1 ${x1} ${y1}`; };

function useShown() { const ref = useRef(null); const on = useInView(ref, { once: true, margin: "-80px" }); return [ref, on]; }

/* 01 see the whole picture: a ring in four stage colours, under a magnifier */
export function IlloPicture() {
  const [ref, on] = useShown(); const reduce = useReducedMotion();
  const segs = [[-90, -2, C.rust], [0, 88, C.green], [90, 178, C.blue], [180, 268, C.gold]];
  return (
    <svg ref={ref} viewBox="0 0 200 200" className="illo" aria-hidden="true">
      <circle cx="90" cy="96" r="80" fill="#FFFFFF" opacity=".55" />
      {segs.map(([a, b, col], k) => <motion.path key={k} d={arc(88, 92, 52, a + 4, b - 4)} fill="none" stroke={col} strokeWidth="20" strokeLinecap="round" initial={reduce ? false : { pathLength: 0 }} animate={on || reduce ? { pathLength: 1 } : {}} transition={{ duration: .9, delay: .15 + k * .22, ease: [.16, 1, .3, 1] }} />)}
      <text x="88" y="100" textAnchor="middle" fontFamily="Geist, sans-serif" fontWeight="800" fontSize="30" fill={C.deep} letterSpacing="-1">54</text>
      <motion.g animate={reduce ? {} : { x: [0, -6, 0], y: [0, 4, 0] }} transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}>
        <circle cx="140" cy="140" r="30" fill="#FFFFFF" fillOpacity=".5" stroke={C.deep} strokeWidth="7" />
        <path d="M162 162L186 186" stroke={C.deep} strokeWidth="11" strokeLinecap="round" />
        <path d="M126 134a16 16 0 0 1 14-10" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round" fill="none" />
      </motion.g>
    </svg>
  );
}

/* 02 plan it together: two people either side of one shared plan */
export function IlloTogether() {
  const [ref, on] = useShown(); const reduce = useReducedMotion();
  return (
    <svg ref={ref} viewBox="0 0 200 200" className="illo" aria-hidden="true">
      <circle cx="100" cy="100" r="82" fill="#FFFFFF" opacity=".55" />
      <g transform="translate(34 164)"><rect x="-17" y="-86" width="34" height="86" rx="17" fill="#FFFFFF" stroke={C.deep} strokeWidth="3" /><circle cy="-102" r="14" fill={C.skin} /><path d="M-14 -102a14 14 0 0 1 28 0z" fill={C.gold} /></g>
      <g transform="translate(166 164)"><rect x="-16" y="-80" width="32" height="80" rx="16" fill={C.rust} /><ellipse cy="-78" rx="20" ry="10" fill={C.gold} /><circle cy="-94" r="17" fill={C.gold} /><circle cx="-1" cy="-92" r="10" fill={C.skin2} /></g>
      <rect x="64" y="44" width="72" height="96" rx="12" fill="#FFFFFF" stroke={C.deep} strokeWidth="4" />
      {[0, 1, 2].map(k => <g key={k}>
        <rect x="76" y={62 + k * 26} width="14" height="14" rx="4" fill="none" stroke={C.deep} strokeWidth="3" />
        <motion.path d={`M79 ${69 + k * 26}l4 4 7-9`} fill="none" stroke={C.gold} strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" initial={reduce ? false : { pathLength: 0 }} animate={on || reduce ? { pathLength: 1 } : {}} transition={{ delay: .4 + k * .35, duration: .4 }} />
        <rect x="98" y={66 + k * 26} width={k === 1 ? 26 : 32} height="6" rx="3" fill={C.deep} opacity=".25" />
      </g>)}
    </svg>
  );
}

/* 03 grow it, protect it, pass it on: a home, a seedling and coins stacking up */
export function IlloGrow() {
  const [ref, on] = useShown(); const reduce = useReducedMotion();
  return (
    <svg ref={ref} viewBox="0 0 200 200" className="illo" aria-hidden="true">
      <circle cx="100" cy="100" r="82" fill="#FFFFFF" opacity=".55" />
      <rect x="30" y="112" width="84" height="56" rx="6" fill={C.navy} />
      <path d="M22 114L72 66l50 48z" fill={C.gold} />
      <rect x="62" y="132" width="20" height="36" rx="4" fill="#FFFFFF" /><rect x="40" y="124" width="14" height="14" rx="3" fill="#FFFFFF" opacity=".85" /><rect x="90" y="124" width="14" height="14" rx="3" fill="#FFFFFF" opacity=".85" />
      <path d="M12 168h176" stroke={C.deep} strokeWidth="4" strokeLinecap="round" />
      <motion.g style={{ transformBox: "fill-box", transformOrigin: "50% 100%" }} initial={reduce ? false : { scale: 0 }} animate={on || reduce ? { scale: 1 } : {}} transition={{ delay: .3, type: "spring", stiffness: 160, damping: 12 }}>
        <path d="M150 168V108" stroke={C.green} strokeWidth="6" strokeLinecap="round" />
        <path d="M150 128c-22 0-34-14-34-34 20 0 34 12 34 34z" fill={C.green} />
        <path d="M150 116c0-20 14-34 34-34 0 20-14 34-34 34z" fill="#2FA06C" />
      </motion.g>
      {[0, 1, 2].map(k => <motion.ellipse key={k} cx="172" cy={160 - k * 9} rx="14" ry="5" fill={C.gold} stroke={C.deep} strokeWidth="2" initial={reduce ? false : { opacity: 0, y: -16 }} animate={on || reduce ? { opacity: 1, y: 0 } : {}} transition={{ delay: .9 + k * .18 }} />)}
    </svg>
  );
}
