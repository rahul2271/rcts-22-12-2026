import React from "react";

/* ---------- tiny flat-illustration toolkit ---------- */
const SKIN = ["#F1C9A5", "#D9A27B", "#B87850", "#8A5A3C"];
const HAIR = ["#1F2430", "#3B2A20", "#5A3825", "#111827"];
type PersonProps = { x: number; y: number; s?: number; skin?: number; hair?: number; hairStyle?: "short" | "long" | "bun" | "cap"; top?: string; bottom?: string; pose?: "stand" | "desk"; armL?: [number, number]; armR?: [number, number]; flip?: boolean };

function Limb({ sx, sy, hx, hy, w, color, bend = 8, hand }: { sx: number; sy: number; hx: number; hy: number; w: number; color: string; bend?: number; hand?: string }) {
  const mx = (sx + hx) / 2, my = (sy + hy) / 2, dx = hx - sx, dy = hy - sy, l = Math.hypot(dx, dy) || 1;
  const ex = mx + (-dy / l) * bend, ey = my + (dx / l) * bend;
  return <g><path d={`M${sx} ${sy} Q${ex} ${ey} ${hx} ${hy}`} stroke={color} strokeWidth={w} strokeLinecap="round" fill="none" />{hand && <circle cx={hx} cy={hy} r={w * 0.55} fill={hand} />}</g>;
}
/** (x,y) = pelvis centre for standing, or desk-top line centre for seated-behind-desk. */
export function Person({ x, y, s = 1, skin = 0, hair = 0, hairStyle = "short", top = "#4F46E5", bottom = "#1F2937", pose = "stand", armL, armR, flip }: PersonProps) {
  const sk = SKIN[skin], hr = HAIR[hair];
  const sh = pose === "stand" ? y - 62 : y - 18; // shoulder y
  const headY = sh - 26;
  const aL = armL || [-28, 34], aR = armR || [28, 34];
  return (
    <g transform={`translate(${x} ${y}) scale(${flip ? -s : s} ${s}) translate(${-x} ${-y})`}>
      {pose === "stand" && (<>
        <path d={`M${x - 9} ${y} L${x - 13} ${y + 78}`} stroke={bottom} strokeWidth="16" strokeLinecap="round" />
        <path d={`M${x + 9} ${y} L${x + 13} ${y + 78}`} stroke={bottom} strokeWidth="16" strokeLinecap="round" />
        <rect x={x - 25} y={y + 76} width="24" height="9" rx="4.500" fill="#111827" /><rect x={x + 1} y={y + 76} width="24" height="9" rx="4.500" fill="#111827" />
      </>)}
      <rect x={x - 5} y={sh - 12} width="10" height="14" rx="4" fill={sk} />
      <path d={`M${x - 23} ${sh + 4} Q${x} ${sh - 10} ${x + 23} ${sh + 4} L${x + 19} ${pose === "stand" ? y + 4 : y + 60} L${x - 19} ${pose === "stand" ? y + 4 : y + 60} Z`} fill={top} />
      <Limb sx={x - 20} sy={sh + 8} hx={x + aL[0]} hy={sh + aL[1]} w={11} color={top} hand={sk} bend={flip ? -8 : 8} />
      <Limb sx={x + 20} sy={sh + 8} hx={x + aR[0]} hy={sh + aR[1]} w={11} color={top} hand={sk} bend={flip ? 8 : -8} />
      <circle cx={x} cy={headY} r="17" fill={sk} />
      {hairStyle === "short" && <path d={`M${x - 18} ${headY - 2} Q${x - 18} ${headY - 21} ${x} ${headY - 20} Q${x + 18} ${headY - 21} ${x + 18} ${headY - 2} Q${x + 8} ${headY - 11} ${x - 18} ${headY - 2} Z`} fill={hr} />}
      {hairStyle === "long" && <path d={`M${x - 19} ${headY + 16} Q${x - 22} ${headY - 22} ${x} ${headY - 21} Q${x + 22} ${headY - 22} ${x + 19} ${headY + 16} Q${x + 15} ${headY - 8} ${x} ${headY - 10} Q${x - 15} ${headY - 8} ${x - 19} ${headY + 16} Z`} fill={hr} />}
      {hairStyle === "bun" && <><circle cx={x} cy={headY - 22} r="8" fill={hr} /><path d={`M${x - 18} ${headY} Q${x - 18} ${headY - 20} ${x} ${headY - 19} Q${x + 18} ${headY - 20} ${x + 18} ${headY} Q${x + 6} ${headY - 10} ${x - 18} ${headY} Z`} fill={hr} /></>}
      {hairStyle === "cap" && <><path d={`M${x - 18} ${headY - 3} Q${x - 18} ${headY - 24} ${x} ${headY - 23} Q${x + 18} ${headY - 24} ${x + 18} ${headY - 3} Z`} fill="#111827" /><rect x={x - 3} y={headY - 5} width="26" height="5" rx="2.500" fill="#111827" /></>}
      <circle cx={x - 6} cy={headY + 1} r="1.600" fill="#111827" /><circle cx={x + 6} cy={headY + 1} r="1.600" fill="#111827" />
      <path d={`M${x - 4} ${headY + 8} Q${x} ${headY + 11} ${x + 4} ${headY + 8}`} stroke="#7C4A3A" strokeWidth="1.400" fill="none" strokeLinecap="round" />
    </g>
  );
}
const Pop = ({ x, y, w, h, children, r = 10 }: { x: number | string; y: number | string; w: number | string; h: number | string; children?: React.ReactNode; r?: number }) => (
  <g><rect x={Number(x) + 2} y={Number(y) + 5} width={w} height={h} rx={r} fill="#0B1020" opacity=".08" /><rect x={x} y={y} width={w} height={h} rx={r} fill="#fff" stroke="#E3E7F3" />{children}</g>
);
const Bar = ({ x, y, w, c = "#E3E7F3", h = 5 }: { x: number; y: number; w: number; c?: string; h?: number }) => <rect x={x} y={y} width={w} height={h} rx={h / 2} fill={c} />;
const A = "rgb(var(--accent))", A2 = "rgb(var(--accent2))";
const Desk = ({ x, w, y }: { x: number; w: number; y: number }) => (<g><rect x={x} y={y} width={w} height="10" rx="5" fill="#CBD5E1" /><rect x={x + 14} y={y + 10} width="8" height="70" fill="#CBD5E1" /><rect x={x + w - 22} y={y + 10} width="8" height="70" fill="#CBD5E1" /></g>);
const Laptop = ({ x, y, c = "#94A3B8" }: { x: number; y: number; c?: string }) => (<g><rect x={x} y={y} width="86" height="56" rx="6" fill={c} /><circle cx={x + 43} cy={y + 28} r="5" fill="#fff" opacity=".7" /><rect x={x - 8} y={y + 56} width="102" height="6" rx="3" fill="#64748B" /></g>);

function Frame({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <svg viewBox="0 0 640 460" role="img" aria-label={label} className="h-auto w-full">
      <rect width="640" height="460" rx="28" style={{ fill: "rgb(var(--accent) / .07)" }} />
      <circle cx="320" cy="250" r="190" style={{ fill: "rgb(var(--accent) / .10)" }} />
      <path d={Array.from({ length: 6 }, (_, i) => Array.from({ length: 8 }, (__, j) => `M${32 + j * 82} ${34 + i * 78}h.01`).join("")).join("")} strokeWidth="3.2" strokeLinecap="round" style={{ stroke: "rgb(var(--accent) / .25)" }} />
      <rect x="30" y="400" width="580" height="8" rx="4" fill="#CBD5E1" opacity=".6" />
      {children}
    </svg>
  );
}

/* ---------- scenes ---------- */
function Dev() {
  return (<Frame label="Developer building a website at a desk">
    <Pop x="40" y="60" w="170" h="110"><rect x="40" y="60" width="170" height="20" rx="10" fill="#0B1020" /><circle cx="54" cy="70" r="3" fill="#FF5F57" /><circle cx="65" cy="70" r="3" fill="#FEBC2E" /><circle cx="76" cy="70" r="3" fill="#28C840" />
      <Bar x={54} y={94} w={60} c={A} /><Bar x={66} y={108} w={90} c="#94A3B8" /><Bar x={66} y={122} w={70} c={A2} /><Bar x={54} y={136} w={44} c="#94A3B8" /><Bar x={54} y={150} w={80} c="#CBD5E1" /></Pop>
    <Pop x="440" y="46" w="150" h="96"><rect x="452" y="60" width="126" height="30" rx="6" style={{ fill: "rgb(var(--accent) / .15)" }} /><Bar x={452} y={102} w={70} c="#94A3B8" /><Bar x={452} y={116} w={100} c="#E3E7F3" /><rect x="534" y="100" width="44" height="22" rx="11" fill={A} /></Pop>
    <Pop x="470" y="168" w="110" h="52"><text x="486" y="203" fontFamily="monospace" fontSize="22" fontWeight="700" fill={A}>{"</>"}</text><circle cx="556" cy="194" r="9" fill="#28C840" /><path d="M551 194l4 4 7-8" stroke="#fff" strokeWidth="2" fill="none" /></Pop>
    <Pop x="64" y="196" w="96" h="46"><circle cx="86" cy="219" r="7" fill={A} /><circle cx="124" cy="206" r="5" fill={A2} /><circle cx="124" cy="232" r="5" fill="#94A3B8" /><path d="M86 219 L124 206 M86 219 L124 232" stroke="#94A3B8" strokeWidth="1.500" /></Pop>
    <Desk x={150} w={340} y={330} />
    <Person x={320} y={330} s={1} skin={1} hair={0} hairStyle="short" top={A} armL={[-34, 14]} armR={[34, 14]} />
    <Laptop x={277} y={278} /><rect x="190" y="304" width="30" height="26" rx="4" fill="#E2E8F0" /><path d="M200 304 q5 -20 10 0" stroke="#22C55E" strokeWidth="3" fill="none" />
    <circle cx="430" cy="318" r="8" fill="#fff" stroke="#CBD5E1" /><rect x="425" y="320" width="10" height="10" rx="2" fill="#fff" stroke="#CBD5E1" />
  </Frame>);
}
function Crm() {
  return (<Frame label="Analyst presenting a CRM dashboard">
    <Pop x="40" y="46" w="330" h="240" r={14}>
      <rect x="40" y="46" width="64" height="240" rx="14" fill="#0B1020" /><Bar x={54} y={66} w={36} c={A} h={8} /><Bar x={54} y={92} w={30} c="#475569" /><Bar x={54} y={110} w={34} c="#475569" /><Bar x={54} y={128} w={26} c="#475569" /><Bar x={54} y={146} w={32} c="#475569" />
      {[0, 1, 2].map((i) => <g key={i}><rect x={118 + i * 82} y="62" width="74" height="44" rx="8" style={{ fill: "rgb(var(--accent) / .10)" }} /><Bar x={126 + i * 82} y={72} w={28} c="#94A3B8" /><rect x={126 + i * 82} y={86} width={36 + i * 6} height="9" rx="4" fill={A} /></g>)}
      {[0, 1, 2].map((c) => <g key={c}><rect x={118 + c * 82} y="120" width="74" height="152" rx="8" fill="#F4F6FE" />{[0, 1, 2].slice(0, 3 - c).map((r) => <g key={r}><rect x={124 + c * 82} y={130 + r * 44} width="62" height="36" rx="6" fill="#fff" stroke="#E3E7F3" /><Bar x={130 + c * 82} y={139 + r * 44} w={38} c="#CBD5E1" /><Bar x={130 + c * 82} y={152 + r * 44} w={24} c={c === 2 ? "#22C55E" : A} /></g>)}</g>)}
    </Pop>
    <Pop x="410" y="64" w="150" h="90"><circle cx="446" cy="108" r="22" fill="none" stroke="#E3E7F3" strokeWidth="9" /><path d="M446 86 a22 22 0 0 1 22 22" stroke={A} strokeWidth="9" fill="none" strokeLinecap="round" /><Bar x={484} y={96} w={56} c="#94A3B8" /><Bar x={484} y={112} w={40} c="#E3E7F3" /></Pop>
    <Pop x="440" y="176" w="140" h="56"><ellipse cx="478" cy="192" rx="18" ry="6" fill={A} /><rect x="460" y="192" width="36" height="24" fill={A} opacity=".7" /><ellipse cx="478" cy="216" rx="18" ry="6" fill={A} opacity=".9" /><Bar x={510} y={198} w={50} c="#94A3B8" /><Bar x={510} y={212} w={34} c="#E3E7F3" /></Pop>
    <Person x={440} y={326} s={1.05} skin={2} hair={1} hairStyle="long" top={A2} bottom="#1F2937" armL={[-30, 30]} armR={[-70, -30]} flip />
  </Frame>);
}
function Ui() {
  return (<Frame label="Designer working on app screens with a tablet">
    <Pop x="40" y="48" w="120" h="150" r={16}><rect x="52" y="62" width="96" height="60" rx="8" style={{ fill: "rgb(var(--accent) / .18)" }} /><Bar x={52} y={134} w={70} c="#94A3B8" /><Bar x={52} y={148} w={90} c="#E3E7F3" /><rect x="52" y="166" width="96" height="20" rx="10" fill={A} /></Pop>
    <Pop x="176" y="30" w="96" h="60"><circle cx="198" cy="60" r="12" fill={A} /><circle cx="226" cy="60" r="12" fill={A2} /><circle cx="254" cy="60" r="12" fill="#F59E0B" /></Pop>
    <Pop x="470" y="50" w="130" h="110"><path d="M486 140 C510 70, 560 70, 584 140" stroke={A} strokeWidth="3" fill="none" /><rect x="480" y="134" width="12" height="12" fill={A2} /><rect x="578" y="134" width="12" height="12" fill={A2} /><circle cx="510" cy="84" r="5" fill="#fff" stroke={A} strokeWidth="2" /><circle cx="560" cy="84" r="5" fill="#fff" stroke={A} strokeWidth="2" /></Pop>
    <path d="M520 190 l0 30 l9 -8 l7 15 l6 -3 l-7 -15 l12 -1 z" fill="#0B1020" /><rect x="534" y="226" width="64" height="20" rx="10" fill={A} /><text x="546" y="240" fontSize="11" fill="#fff" fontFamily="sans-serif">Designer</text>
    <Desk x={140} w={360} y={330} />
    <Person x={320} y={330} s={1} skin={3} hair={3} hairStyle="bun" top="#F472B6" armL={[-36, 10]} armR={[36, 10]} />
    <rect x="262" y="286" width="116" height="46" rx="8" fill="#334155" /><rect x="268" y="292" width="104" height="34" rx="5" fill="#0B1020" /><rect x="290" y="298" width="22" height="22" rx="4" fill={A} /><circle cx="334" cy="308" r="9" fill={A2} />
    <rect x="390" y="300" width="4" height="34" rx="2" fill="#0B1020" transform="rotate(20 392 316)" />
  </Frame>);
}
function Seo() {
  return (<Frame label="SEO specialist analysing search rankings with a magnifier">
    <Pop x="40" y="50" w="200" h="40" r={20}><circle cx="64" cy="70" r="7" fill="none" stroke="#94A3B8" strokeWidth="2" /><path d="M69 75 l6 6" stroke="#94A3B8" strokeWidth="2" /><Bar x={86} y={67} w={110} c="#E3E7F3" h={7} /></Pop>
    <Pop x="40" y="108" w="200" h="150"><Bar x={56} y={124} w={34} c={A} /><Bar x={56} y={140} w={150} c="#0B1020" h={7} /><Bar x={56} y={156} w={170} c="#CBD5E1" /><Bar x={56} y={168} w={120} c="#E3E7F3" /><rect x="56" y="184" width="168" height="22" rx="6" style={{ fill: "rgb(var(--accent) / .12)" }} /><Bar x={64} y={192} w={70} c={A} /><rect x="56" y="214" width="168" height="22" rx="6" style={{ fill: "rgb(var(--accent) / .08)" }} /><Bar x={64} y={222} w={90} c="#94A3B8" /></Pop>
    <Pop x="410" y="50" w="190" h="140"><path d="M426 168 L462 138 L492 150 L528 112 L560 90 L588 70" stroke={A} strokeWidth="3.500" fill="none" strokeLinecap="round" strokeLinejoin="round" /><path d="M426 172 H588" stroke="#E3E7F3" /><path d="M582 62 l12 4 l-6 11" stroke={A} strokeWidth="3" fill="none" strokeLinecap="round" /></Pop>
    <Pop x="470" y="212" w="130" h="50"><rect x="482" y="224" width="36" height="14" rx="7" fill={A} /><rect x="524" y="224" width="56" height="14" rx="7" fill="#E3E7F3" /><rect x="482" y="244" width="50" height="10" rx="5" fill="#E3E7F3" /></Pop>
    <Person x={320} y={310} s={1.05} skin={0} hair={2} hairStyle="short" top={A} bottom="#1F2937" armL={[-24, 30]} armR={[56, -14]} />
    <circle cx="396" cy="262" r="34" fill="#fff" fillOpacity=".55" stroke="#0B1020" strokeWidth="6" /><path d="M420 288 l22 24" stroke="#0B1020" strokeWidth="9" strokeLinecap="round" /><path d="M382 262 l9 9 l15 -17" stroke={A} strokeWidth="4" fill="none" strokeLinecap="round" />
  </Frame>);
}
function Social() {
  return (<Frame label="Social media manager scheduling content with a phone">
    <Pop x="40" y="50" w="150" h="170"><rect x="52" y="62" width="126" height="86" rx="8" style={{ fill: "rgb(var(--accent) / .22)" }} /><path d="M52 130 l36 -28 l30 22 l24 -16 l36 30 v10 h-126z" style={{ fill: "rgb(var(--accent) / .45)" }} /><path d="M62 166 c-6 -8 4 -14 8 -7 c4 -7 14 -1 8 7 l-8 8z" fill="#E11D48" /><circle cx="100" cy="166" r="5" fill="none" stroke="#94A3B8" /><Bar x={52} y={188} w={96} c="#94A3B8" /><Bar x={52} y={200} w={64} c="#E3E7F3" /></Pop>
    <Pop x="450" y="50" w="150" h="96"><circle cx="472" cy="76" r="12" fill={A2} /><Bar x={492} y={68} w={64} c="#94A3B8" /><Bar x={492} y={80} w={40} c="#E3E7F3" /><Bar x={464} y={102} w={124} c="#CBD5E1" /><Bar x={464} y={114} w={96} c="#E3E7F3" /><Bar x={464} y={126} w={60} c={A} /></Pop>
    <Pop x="430" y="168" w="170" h="104"><Bar x={444} y={182} w={60} c="#94A3B8" />{Array.from({ length: 14 }).map((_, i) => <rect key={i} x={444 + (i % 7) * 22} y={200 + Math.floor(i / 7) * 28} width="18" height="22" rx="4" style={{ fill: [0, 3, 6, 9, 12].includes(i) ? "rgb(var(--accent))" : i % 4 === 1 ? "rgb(var(--accent2) / .5)" : "#EEF1FA" }} />)}</Pop>
    {[[222, 78, 1.1], [240, 150, 0.8], [190, 215, 0.9]].map(([x, y, sc], i) => <g key={i} transform={`translate(${x} ${y}) scale(${sc})`}><path d="M0 8 c-10 -12 6 -22 12 -10 c6 -12 22 -2 12 10 l-12 14z" fill={i === 1 ? A2 : "#E11D48"} opacity=".9" /></g>)}
    <Pop x="236" y="40" w="64" h="36" r={18}><Bar x={248} y={54} w={38} c={A} /></Pop>
    <Person x={320} y={312} s={1.05} skin={1} hair={3} hairStyle="long" top={A2} bottom="#1F2937" armL={[-26, 32]} armR={[28, -6]} />
    <rect x="337" y="244" width="32" height="56" rx="7" fill="#0B1020" /><rect x="341" y="250" width="24" height="42" rx="4" style={{ fill: "rgb(var(--accent) / .35)" }} /><circle cx="353" cy="276" r="7" fill="#fff" opacity=".85" />
  </Frame>);
}
function Video() {
  return (<Frame label="Video editor cutting footage on a timeline">
    <Pop x="40" y="52" w="160" h="96" r={12}><rect x="40" y="52" width="160" height="96" rx="12" fill="#0B1020" /><path d="M104 82 L104 118 L136 100 Z" fill="#fff" /><rect x="52" y="132" width="136" height="4" rx="2" fill="#334155" /><rect x="52" y="132" width="60" height="4" rx="2" fill={A} /></Pop>
    <Pop x="440" y="56" w="160" h="80">{Array.from({ length: 22 }).map((_, i) => <rect key={i} x={452 + i * 6.600} y={96 - ((i * 7) % 24) / 2} width="3.500" height={8 + ((i * 7) % 24)} rx="1.700" fill={i < 12 ? A : "#CBD5E1"} />)}</Pop>
    <Pop x="450" y="162" w="64" h="64" r={8}><rect x="462" y="176" width="40" height="12" rx="2" fill="#0B1020" /><rect x="462" y="190" width="40" height="26" rx="2" fill="none" stroke="#0B1020" strokeWidth="2.500" /><path d="M462 190 l10 -2 l-10 -2 M476 190 l10 -2 l-10 -2" stroke="#fff" strokeWidth="1" /></Pop>
    <Desk x={120} w={400} y={332} />
    <rect x="236" y="256" width="168" height="76" rx="8" fill="#0B1020" /><rect x="244" y="264" width="152" height="58" rx="4" fill="#111B35" />
    {[[250, 270, 56, A], [310, 270, 44, A2], [358, 270, 30, "#F59E0B"], [250, 288, 40, "#22C55E"], [294, 288, 70, A], [250, 306, 80, A2]].map(([x, y, w, c], i) => <rect key={i} x={x as number} y={y as number} width={w as number} height="12" rx="3" fill={c as string} />)}
    <rect x="306" y="262" width="2" height="60" fill="#fff" />
    <Person x={320} y={332} s={1} skin={2} hair={0} hairStyle="cap" top="#334155" armL={[-40, 12]} armR={[40, 12]} />
    <rect x="236" y="340" width="168" height="4" rx="2" fill="#94A3B8" />
  </Frame>);
}
function Marketing() {
  return (<Frame label="Marketers presenting a campaign funnel and results">
    <Pop x="40" y="44" w="300" h="200" r={14}>
      <Bar x={60} y={60} w={90} c="#94A3B8" h={6} />
      <path d="M62 84 H220 L196 124 H86 Z" fill={A} /><path d="M88 130 H194 L180 164 H102 Z" fill={A2} /><path d="M106 170 H176 L168 198 H114 Z" fill="#22C55E" />
      {[0, 1, 2, 3].map((i) => <rect key={i} x={244 + i * 20} y={200 - (i + 1) * 28} width="14" height={(i + 1) * 28} rx="3" style={{ fill: i === 3 ? "rgb(var(--accent))" : "rgb(var(--accent) / .35)" }} />)}
    </Pop>
    <g transform="translate(470 70)"><path d="M0 40 L70 6 V94 L0 60 Z" fill={A} /><rect x="-18" y="36" width="22" height="28" rx="6" fill={A2} /><path d="M80 24 q16 26 0 52" stroke={A2} strokeWidth="4" fill="none" strokeLinecap="round" /><path d="M92 14 q26 36 0 72" stroke={A} strokeWidth="3" fill="none" strokeLinecap="round" opacity=".6" /></g>
    <Pop x="470" y="186" w="130" h="70"><circle cx="505" cy="221" r="20" fill="none" stroke="#E3E7F3" strokeWidth="6" /><circle cx="505" cy="221" r="11" fill="none" stroke={A} strokeWidth="6" /><circle cx="505" cy="221" r="3" fill={A} /><Bar x={536} y={210} w={50} c="#94A3B8" /><Bar x={536} y={226} w={34} c="#E3E7F3" /></Pop>
    <Person x={140} y={316} s={1.05} skin={1} hair={0} hairStyle="short" top={A} bottom="#1F2937" armL={[-24, 34]} armR={[62, -52]} />
    <Desk x={330} w={200} y={338} /><Laptop x={390} y={284} c="#CBD5E1" />
    <Person x={420} y={338} s={0.95} skin={3} hair={3} hairStyle="long" top={A2} armL={[-30, 12]} armR={[30, 12]} />
    <Laptop x={376} y={286} c="#94A3B8" />
  </Frame>);
}
const MAP: Record<string, () => React.ReactElement> = { "web-development": Dev, "crm-erp-development": Crm, "ui-ux-design": Ui, seo: Seo, "social-media-marketing": Social, "video-production": Video, "digital-marketing": Marketing };
export default function Scene({ kind, className = "" }: { kind: string; className?: string }) {
  const C = MAP[kind] || Dev; return <div className={className}><C /></div>;
}
