/* Brand illustrations. Each scene is drawn in an 800×600 box. */
import { Fragment, type ReactNode } from 'react';
import { Box, Cyl, Floor, Flat, FaceL, FaceR, P, Shadow, useT } from './iso';

const range = (n: number) => Array.from({ length: n }, (_, i) => i);
const G = ({ x = 400, y = 150, s = 1, children }: { x?: number; y?: number; s?: number; children: ReactNode }) => <g transform={`translate(${x} ${y}) scale(${s})`}>{children}</g>;
const poly = (a: [number, number][]) => a.map(p => p.join(',')).join(' ');

function Tablet({ cx, cy, r = 7, c = '#fff' }: { cx: number; cy: number; r?: number; c?: string }) {
  const t = useT();
  return <g><ellipse cx={cx} cy={cy + 2} rx={r} ry={r * 0.55} fill={t.right} /><ellipse cx={cx} cy={cy} rx={r} ry={r * 0.55} fill={c} stroke={t.edge} strokeWidth={0.6} /></g>;
}
function Capsule({ cx, cy, len = 70, r = 16, rot = -30, a, b }: { cx: number; cy: number; len?: number; r?: number; rot?: number; a?: string; b?: string }) {
  const t = useT();
  return (
    <g transform={`translate(${cx} ${cy}) rotate(${rot})`}>
      <rect x={-len / 2} y={-r} width={len / 2 + r * 0.2} height={r * 2} rx={r} fill={a ?? `url(#${t.id}-mag)`} />
      <rect x={-r * 0.2} y={-r} width={len / 2 + r * 0.2} height={r * 2} rx={r} fill={b ?? `url(#${t.id}-blue)`} />
      <rect x={-len / 2 + r * 0.6} y={-r * 0.62} width={len - r * 1.4} height={r * 0.32} rx={r * 0.16} fill="#fff" opacity={0.45} />
    </g>
  );
}
function Screen({ x, y, z, w, h, side = 'L', chart = true }: { x: number; y: number; z: number; w: number; h: number; side?: 'L' | 'R'; chart?: boolean }) {
  const t = useT();
  const at = (u: number, v: number) => side === 'L' ? P(x + u * w, y, z + v * h) : P(x, y + u * w, z + v * h);
  const line = [0.08, 0.2, 0.3, 0.42, 0.5, 0.6, 0.72, 0.85, 0.92].map((u, i) => at(u, [0.25, 0.3, 0.75, 0.28, 0.32, 0.86, 0.3, 0.5, 0.35][i]));
  return (
    <g>
      {side === 'L' ? <FaceL x={x} y={y} z={z} w={w} h={h} fill={`url(#${t.id}-screen)`} /> : <FaceR x={x} y={y} z={z} d={w} h={h} fill={`url(#${t.id}-screen)`} />}
      {chart && <polyline points={poly(line)} fill="none" stroke={t.magentaL} strokeWidth={1.6} className="ill-dash" />}
    </g>
  );
}
function Tree({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  const t = useT();
  const [cx, cy] = P(x, y);
  return (
    <g>
      <ellipse cx={cx + 4} cy={cy + 2} rx={14 * s} ry={6 * s} fill={`url(#${t.id}-shadow)`} />
      <rect x={cx - 1.5} y={cy - 14 * s} width={3} height={14 * s} fill={t.soft} />
      <circle cx={cx} cy={cy - 22 * s} r={13 * s} fill={t.tone === 'dark' ? '#3E5C55' : '#9CC7B4'} />
      <circle cx={cx - 4 * s} cy={cy - 26 * s} r={7 * s} fill="#fff" opacity={0.25} />
    </g>
  );
}
function Person({ x, y, c, s = 1 }: { x: number; y: number; c: string; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx={0} cy={2} rx={14} ry={5} fill="#0C0B22" opacity={0.12} />
      <path d="M-11 0 C-11 -22 -8 -34 0 -34 C8 -34 11 -22 11 0 Z" fill={c} />
      <circle cx={0} cy={-42} r={8} fill="#F3D2BE" />
      <path d="M-8 -45 C-7 -53 7 -53 8 -45 C4 -49 -4 -49 -8 -45Z" fill="#2B2552" />
    </g>
  );
}

/* ---------------------------------------------------------------------- */
export function Hall() {
  const t = useT();
  return (
    <G x={400} y={215} s={0.92}>
      <Floor x={0} y={0} w={340} d={280} />
      <Flat x={0} y={128} w={340} d={6} fill={t.magenta} opacity={0.7} />
      <Flat x={0} y={226} w={340} d={6} fill={t.blueL} opacity={0.5} />
      {[40, 100, 160, 220, 280].map(x => <Fragment key={x}><Cyl x={x} y={40} r={22} h={120} dome={10} /><Box x={x - 3} y={60} z={0} w={6} d={6} h={30} /></Fragment>)}
      <line x1={P(20, 40, 178)[0]} y1={P(20, 40, 178)[1]} x2={P(320, 40, 178)[0]} y2={P(320, 40, 178)[1]} stroke={`url(#${t.id}-metal)`} strokeWidth={7} strokeLinecap="round" />
      <line x1={P(20, 40, 192)[0]} y1={P(20, 40, 192)[1]} x2={P(320, 40, 192)[0]} y2={P(320, 40, 192)[1]} stroke={t.magenta} strokeWidth={3} strokeLinecap="round" opacity={0.8} />
      {[40, 100, 160, 220, 280].map(x => <line key={x} x1={P(x, 40, 158)[0]} y1={P(x, 40, 158)[1]} x2={P(x, 40, 178)[0]} y2={P(x, 40, 178)[1]} stroke={t.soft} strokeWidth={3} />)}
      <Box x={20} y={150} w={210} d={30} h={26} top={t.tone === 'dark' ? '#16153A' : '#3B3A6E'} />
      {[0, 1, 2, 3, 4, 5, 6].map(i => <Box key={i} x={30 + i * 30} y={182} w={4} d={4} h={0.1} />)}
      <g className="ill-belt">{range(12).map(i => { const [cx, cy] = P(30 + i * 17, 165, 27); return <Tablet key={i} cx={cx} cy={cy} r={6} c={i % 3 === 0 ? t.magentaL : '#fff'} />; })}</g>
      <Box x={235} y={140} w={70} d={60} h={96} />
      <FaceL x={245} y={200} z={30} w={50} h={44} fill={t.glass} stroke={t.edge} />
      <Cyl x={270} y={170} z={96} r={18} h={16} />
      <path d={`M${P(270, 170, 150)[0] - 22},${P(270, 170, 150)[1]} L${P(270, 170, 150)[0] + 22},${P(270, 170, 150)[1]} L${P(270, 170, 112)[0] + 8},${P(270, 170, 112)[1]} L${P(270, 170, 112)[0] - 8},${P(270, 170, 112)[1]} Z`} fill={`url(#${t.id}-metal)`} stroke={t.edge} strokeWidth={0.8} />
      <Screen x={305} y={150} z={50} w={36} h={28} side="R" />
      <Box x={30} y={215} w={46} d={34} h={78} />
      <Screen x={36} y={249} z={40} w={32} h={24} />
      <Box x={268} y={232} w={28} d={28} h={22} top="#fff" />
      <FaceL x={268} y={260} z={8} w={28} h={6} fill={t.magenta} />
      <Box x={268} y={232} z={22} w={28} d={28} h={22} top="#fff" />
      <FaceL x={268} y={260} z={30} w={28} h={6} fill={t.blue} />
    </G>
  );
}

export function Press() {
  const t = useT();
  const hop = (z: number) => P(130, 120, z);
  return (
    <G x={400} y={185} s={1.05}>
      <Floor x={0} y={0} w={280} d={260} />
      <Shadow cx={P(130, 130)[0]} cy={P(130, 130)[1]} rx={190} ry={70} />
      <Box x={50} y={60} w={160} d={140} h={36} />
      <FaceL x={60} y={200} z={8} w={140} h={4} fill={t.magenta} />
      <Box x={75} y={80} w={110} d={90} h={110} z={36} />
      <FaceL x={85} y={170} z={58} w={90} h={70} fill={t.glass} stroke={t.edge} />
      <g className="ill-spin-slow" style={{ transformOrigin: `${P(130, 125, 100)[0]}px ${P(130, 125, 100)[1]}px` }}>
        <ellipse cx={P(130, 125, 100)[0]} cy={P(130, 125, 100)[1]} rx={46} ry={22} fill="none" stroke={t.magentaL} strokeWidth={2} strokeDasharray="6 7" />
      </g>
      <Cyl x={130} y={125} z={146} r={42} h={26} />
      <Cyl x={130} y={125} z={172} r={18} h={20} cap={t.magenta} fill={`url(#${t.id}-mag)`} />
      <path d={`M${hop(250)[0] - 46},${hop(250)[1]} L${hop(250)[0] + 46},${hop(250)[1]} L${hop(198)[0] + 12},${hop(198)[1]} L${hop(198)[0] - 12},${hop(198)[1]} Z`} fill={`url(#${t.id}-metal)`} stroke={t.edge} strokeWidth={0.8} />
      <ellipse cx={hop(250)[0]} cy={hop(250)[1]} rx={46} ry={14} fill={`url(#${t.id}-metalTop)`} stroke={t.edge} strokeWidth={0.8} />
      <ellipse cx={hop(250)[0]} cy={hop(250)[1] + 2} rx={34} ry={9} fill={t.muted} />
      <Box x={215} y={50} w={22} d={56} h={140} />
      <Screen x={237} y={56} z={78} w={44} h={46} side="R" />
      {range(3).map(i => <circle key={i} cx={P(237, 66 + i * 12, 62)[0]} cy={P(237, 66 + i * 12, 62)[1]} r={3.5} fill={i === 0 ? t.magenta : t.blueL} />)}
      <Box x={150} y={200} w={30} d={14} h={30} />
      <Flat x={110} y={220} w={80} d={36} fill={t.top} stroke={t.edge} />
      {range(5).map(i => range(3).map(j => { const [cx, cy] = P(120 + i * 15, 228 + j * 10, 1); return <Tablet key={i + '-' + j} cx={cx} cy={cy} r={6} c={(i + j) % 4 === 0 ? t.magentaL : '#fff'} />; }))}
    </G>
  );
}

export function Lab() {
  const t = useT();
  const flask = (x: number, y: number, z: number, c: string, s = 1) => { const [cx, cy] = P(x, y, z); return (
    <g transform={`translate(${cx} ${cy}) scale(${s})`}>
      <path d="M-6 -62 L-6 -40 L-26 -4 Q-28 2 -22 2 L22 2 Q28 2 26 -4 L6 -40 L6 -62 Z" fill={t.glass} stroke={t.edge} strokeWidth={1.2} />
      <path d="M-17 -18 L17 -18 L26 -4 Q28 2 22 2 L-22 2 Q-28 2 -26 -4 Z" fill={c} opacity={0.85} />
      <rect x={-8} y={-66} width={16} height={5} rx={2} fill={t.edge} />
    </g>); };
  return (
    <G x={400} y={180} s={0.9}>
      <Floor x={0} y={0} w={320} d={300} />
      <Box x={0} y={0} w={320} d={10} h={230} />
      <Box x={20} y={10} w={280} d={22} h={6} z={150} />
      {range(7).map(i => <Cyl key={i} x={40 + i * 38} y={22} z={156} r={7} h={24 + (i % 3) * 6} fill={i % 3 === 0 ? `url(#${t.id}-mag)` : i % 3 === 1 ? `url(#${t.id}-blue)` : `url(#${t.id}-metal)`} />)}
      <Box x={20} y={10} w={280} d={22} h={6} z={95} />
      {range(5).map(i => <Box key={i} x={36 + i * 52} y={14} z={101} w={30} d={16} h={28} top="#fff" />)}
      <Box x={10} y={120} w={300} d={84} h={62} />
      <FaceL x={20} y={204} z={8} w={280} h={4} fill={t.blueL} opacity={0.7} />
      <Box x={30} y={128} z={62} w={70} d={60} h={40} />
      <Box x={30} y={128} z={102} w={70} d={60} h={40} />
      <Box x={30} y={128} z={142} w={70} d={60} h={26} />
      {[70, 110, 150].map(z => <FaceL key={z} x={38} y={188} z={z - 2} w={54} h={6} fill={t.muted} />)}
      <circle cx={P(85, 188, 120)[0]} cy={P(85, 188, 120)[1]} r={4} fill={t.magenta} className="ill-blink" />
      <Box x={118} y={150} z={62} w={82} d={8} h={62} />
      <Screen x={122} y={158} z={70} w={74} h={50} />
      <Box x={150} y={152} z={62} w={18} d={10} h={4} />
      {flask(232, 168, 62, t.magenta)}
      {flask(268, 150, 62, t.blueL, 0.8)}
      <Cyl x={220} y={140} z={62} r={10} h={30} fill={t.glass} cap={t.glass} />
      <Cyl x={220} y={140} z={62} r={9} h={16} fill={`url(#${t.id}-blue)`} cap={t.blueL} />
      <Box x={236} y={182} z={62} w={50} d={16} h={8} />
      {range(5).map(i => <Cyl key={i} x={242 + i * 9} y={190} z={70} r={3} h={18} fill={i % 2 ? `url(#${t.id}-mag)` : t.glass} cap="#fff" />)}
    </G>
  );
}

export function Molecule() {
  const t = useT();
  const ring = range(6).map(i => { const a = (i / 6) * Math.PI * 2 + Math.PI / 2; return [400 + Math.cos(a) * 92, 300 - Math.sin(a) * 92] as [number, number]; });
  const subs: [number, number, number, string][] = [[0, 0, 74, 'M'], [3, 0, 74, 'B']];
  const ext = subs.map(([i, , l, k]) => { const p = ring[i]; const dx = p[0] - 400, dy = p[1] - 300, m = Math.hypot(dx, dy); return { p: [p[0] + dx / m * l, p[1] + dy / m * l] as [number, number], k }; });
  const hs = [1, 2, 4, 5].map(i => { const p = ring[i]; const dx = p[0] - 400, dy = p[1] - 300, m = Math.hypot(dx, dy); return [p[0] + dx / m * 56, p[1] + dy / m * 56] as [number, number]; });
  const tail = [[ext[1].p[0] + 60, ext[1].p[1] + 34], [ext[1].p[0] + 60, ext[1].p[1] + 104], [ext[1].p[0] + 122, ext[1].p[1] + 4]] as [number, number][];
  return (
    <g transform="translate(40 -10) scale(0.9)">
      <ellipse cx={400} cy={300} rx={300} ry={240} fill={`url(#${t.id}-glowM)`} />
      <g className="ill-spin-slow" style={{ transformOrigin: '400px 300px' }}>
        <ellipse cx={400} cy={300} rx={270} ry={92} fill="none" stroke={t.soft} strokeOpacity={0.35} transform="rotate(-24 400 300)" />
        <circle cx={400 + 270 * Math.cos(-0.4)} cy={300 + 92 * Math.sin(-0.4)} r={6} fill={t.magenta} transform="rotate(-24 400 300)" />
      </g>
      <ellipse cx={400} cy={300} rx={240} ry={70} fill="none" stroke={t.blueL} strokeOpacity={0.35} strokeDasharray="4 8" transform="rotate(32 400 300)" />
      <g stroke={t.tone === 'dark' ? '#8E8DC4' : '#A9A8CF'} strokeWidth={9} strokeLinecap="round">
        {ring.map((p, i) => { const q = ring[(i + 1) % 6]; return <line key={i} x1={p[0]} y1={p[1]} x2={q[0]} y2={q[1]} />; })}
        {ext.map((e, i) => <line key={'e' + i} x1={ring[i * 3][0]} y1={ring[i * 3][1]} x2={e.p[0]} y2={e.p[1]} />)}
        {hs.map((h, i) => <line key={'h' + i} x1={ring[[1, 2, 4, 5][i]][0]} y1={ring[[1, 2, 4, 5][i]][1]} x2={h[0]} y2={h[1]} strokeWidth={6} />)}
        {tail.map((p, i) => <line key={'t' + i} x1={i === 1 ? tail[0][0] : ext[1].p[0]} y1={i === 1 ? tail[0][1] : ext[1].p[1]} x2={p[0]} y2={p[1]} />)}
      </g>
      <g stroke={t.magentaL} strokeWidth={4} strokeLinecap="round" opacity={0.7}>
        {[[0, 1], [2, 3], [4, 5]].map(([a, b]) => { const p = ring[a], q = ring[b]; const k = 0.2; return <line key={a} x1={p[0] + (400 - p[0]) * k} y1={p[1] + (300 - p[1]) * k} x2={q[0] + (400 - q[0]) * k} y2={q[1] + (300 - q[1]) * k} />; })}
      </g>
      {hs.map((h, i) => <circle key={i} cx={h[0]} cy={h[1]} r={15} fill={`url(#${t.id}-sphereW)`} />)}
      {ring.map((p, i) => <circle key={i} cx={p[0]} cy={p[1]} r={25} fill={`url(#${t.id}-sphereS)`} />)}
      <circle cx={ext[0].p[0]} cy={ext[0].p[1]} r={30} fill={`url(#${t.id}-sphereM)`} />
      <circle cx={ext[1].p[0]} cy={ext[1].p[1]} r={28} fill={`url(#${t.id}-sphereB)`} />
      <circle cx={tail[0][0]} cy={tail[0][1]} r={25} fill={`url(#${t.id}-sphereS)`} />
      <circle cx={tail[1][0]} cy={tail[1][1]} r={25} fill={`url(#${t.id}-sphereS)`} />
      <circle cx={tail[2][0]} cy={tail[2][1]} r={30} fill={`url(#${t.id}-sphereM)`} />
      <circle cx={ext[0].p[0] + 46} cy={ext[0].p[1] - 22} r={15} fill={`url(#${t.id}-sphereW)`} />
    </g>
  );
}

export function Dossier() {
  const t = useT();
  const spines = [t.blue, t.magenta, '#fff', t.blueL, t.blue, '#fff', t.magenta];
  return (
    <G x={380} y={140}>
      <Floor x={0} y={0} w={300} d={280} />
      <Box x={20} y={30} w={270} d={70} h={8} />
      {spines.map((c, i) => <Fragment key={i}><Box x={30 + i * 26} y={40} z={8} w={22} d={56} h={110 + (i % 3) * 14} left={c === '#fff' ? t.top : c} top={t.top} />
        <FaceL x={34 + i * 26} y={96} z={30} w={14} h={18} fill="#fff" opacity={c === '#fff' ? 0 : 0.9} /></Fragment>)}
      <Box x={60} y={140} w={210} d={110} h={56} />
      {[0, 1, 2].map(i => <Flat key={i} x={88 + i * 8} y={156 - i * 6} z={56 + i * 1.2} w={120} d={84} fill="#fff" stroke={t.edge} />)}
      {range(7).map(i => <Flat key={i} x={110} y={150 + i * 9} z={60} w={i % 3 === 2 ? 50 : 86} d={2.5} fill={t.muted} />)}
      <Flat x={110} y={216} z={60} w={34} d={12} fill={t.blue} />
      <g transform={`translate(${P(196, 214, 60)[0]} ${P(196, 214, 60)[1]})`}>
        <ellipse rx={22} ry={12} fill="none" stroke={t.magenta} strokeWidth={2.5} />
        <ellipse rx={15} ry={8} fill={t.magenta} opacity={0.2} />
        <path d="M-7 0 L-2 4 L8 -4" fill="none" stroke={t.magenta} strokeWidth={2.5} strokeLinecap="round" />
      </g>
      <g transform={`translate(${P(240, 160, 140)[0]} ${P(240, 160, 140)[1]})`} className="ill-float">
        <circle r={40} fill={t.glass} stroke={t.ink} strokeOpacity={0.6} strokeWidth={6} />
        <circle r={40} fill="none" stroke="#fff" strokeOpacity={0.5} strokeWidth={2} strokeDasharray="30 200" transform="rotate(200)" />
        <line x1={28} y1={28} x2={64} y2={64} stroke={t.ink} strokeOpacity={0.75} strokeWidth={11} strokeLinecap="round" />
      </g>
    </G>
  );
}

export function QC() {
  const t = useT();
  const [mx, my] = P(110, 170, 60);
  return (
    <G x={400} y={150} s={1.1}>
      <Floor x={0} y={0} w={300} d={260} />
      <Box x={10} y={110} w={290} d={110} h={60} />
      <g transform={`translate(${mx} ${my})`}>
        <ellipse cx={0} cy={0} rx={46} ry={16} fill={t.right} stroke={t.edge} />
        <path d="M-14 -6 L-14 -100 Q-14 -126 12 -134 L40 -142 L48 -122 L22 -112 Q12 -108 12 -96 L12 -6 Z" fill={t.top} stroke={t.edge} strokeWidth={1} />
        <rect x={-30} y={-62} width={70} height={10} rx={3} fill={t.left} stroke={t.edge} />
        <rect x={30} y={-150} width={18} height={56} rx={4} transform="rotate(-24 39 -122)" fill={`url(#${t.id}-blue)`} />
        <rect x={42} y={-176} width={12} height={20} rx={3} transform="rotate(-24 48 -166)" fill={t.ink} opacity={0.75} />
        <circle cx={6} cy={-48} r={5} fill={t.magenta} />
      </g>
      <Box x={170} y={130} z={60} w={100} d={40} h={16} />
      {range(6).map(i => <Fragment key={i}><Cyl x={180 + i * 15} y={150} z={76} r={4.5} h={34} fill={t.glass} cap="#fff" /><Cyl x={180 + i * 15} y={150} z={76} r={4.2} h={12 + (i % 3) * 7} fill={i % 2 ? `url(#${t.id}-mag)` : `url(#${t.id}-blue)`} cap={i % 2 ? t.magentaL : t.blueL} /></Fragment>)}
      <Flat x={180} y={180} z={60} w={90} d={34} fill="#fff" stroke={t.edge} />
      {range(3).map(i => <Fragment key={i}><Flat x={196} y={185 + i * 9} z={61} w={60} d={3} fill={t.muted} /><g transform={`translate(${P(188, 187 + i * 9, 61)[0]} ${P(188, 187 + i * 9, 61)[1]})`}><path d="M-4 0 L-1 3 L5 -3" fill="none" stroke={i === 2 ? t.soft : t.magenta} strokeWidth={2} strokeLinecap="round" /></g></Fragment>)}
      <g className="ill-float" transform={`translate(${P(270, 60, 190)[0]} ${P(270, 60, 190)[1]})`}>
        <rect x={-46} y={-30} width={92} height={60} rx={12} fill={t.top} stroke={t.edge} />
        <circle cx={-20} cy={0} r={14} fill={t.magenta} /><path d="M-26 0 L-21 5 L-13 -5" fill="none" stroke="#fff" strokeWidth={3} strokeLinecap="round" />
        <rect x={2} y={-8} width={32} height={5} rx={2} fill={t.muted} /><rect x={2} y={3} width={22} height={5} rx={2} fill={t.muted} />
      </g>
    </G>
  );
}

export function Packaging() {
  const t = useT();
  return (
    <G x={400} y={130} s={1.18}>
      <Floor x={0} y={0} w={320} d={270} />
      <Box x={0} y={110} w={300} d={50} h={34} top={t.tone === 'dark' ? '#16153A' : '#3B3A6E'} />
      <g className="ill-belt">{range(5).map(i => <Fragment key={i}><Flat x={16 + i * 52} y={118} z={34.5} w={38} d={34} fill={`url(#${t.id}-metalTop)`} stroke={t.edge} />
        {range(3).map(a => range(2).map(b => { const [cx, cy] = P(24 + i * 52 + a * 11, 126 + b * 16, 35); return <ellipse key={a + '' + b} cx={cx} cy={cy} rx={5} ry={3} fill={(a + b + i) % 3 ? '#fff' : t.magentaL} stroke={t.edge} strokeWidth={0.5} />; }))}</Fragment>)}</g>
      <Box x={110} y={100} z={34} w={70} d={8} h={70} />
      <Box x={110} y={160} z={34} w={70} d={8} h={70} />
      <Box x={110} y={100} z={104} w={70} d={68} h={22} top={t.top} />
      <FaceL x={118} y={168} z={108} w={54} h={12} fill={`url(#${t.id}-screen)`} />
      <circle cx={P(126, 168, 114)[0]} cy={P(126, 168, 114)[1]} r={3} fill={t.magentaL} className="ill-blink" />
      {[[200, 190, 0], [236, 190, 0], [200, 190, 36], [236, 226, 0], [200, 226, 0]].map(([x, y, z], i) => <Fragment key={i}>
        <Box x={x} y={y} z={z} w={34} d={34} h={36} top="#fff" />
        <FaceL x={x} y={y + 34} z={z + 12} w={34} h={8} fill={i % 2 ? t.blue : t.magenta} />
        <FaceR x={x + 34} y={y + 6} z={z + 10} d={10} h={14} fill={i % 2 ? t.magenta : t.blue} opacity={0.85} />
      </Fragment>)}
      <Box x={30} y={190} w={70} d={50} h={6} />
      {[[36, 196], [66, 196], [36, 214], [66, 214]].map(([x, y], i) => <Box key={i} x={x} y={y} z={6} w={26} d={16} h={14} top="#fff" />)}
    </G>
  );
}

export function Warehouse() {
  const t = useT();
  const rack = (y: number) => <g>{[0, 70, 140, 210].map(x => <Box key={x} x={x + 20} y={y} w={5} d={40} h={190} />)}
    {[0, 62, 124].map(z => <Box key={z} x={20} y={y} z={z + 4} w={200} d={40} h={4} />)}
    {[0, 62, 124].map(z => range(6).map(i => <Fragment key={z + '-' + i}><Box x={28 + i * 32} y={y + 6} z={z + 8} w={26} d={28} h={34 + ((i + z) % 3) * 6} top="#fff" />{(i + z / 62) % 3 === 0 && <FaceL x={28 + i * 32} y={y + 34} z={z + 18} w={26} h={6} fill={i % 2 ? t.blue : t.magenta} />}</Fragment>))}</g>;
  return (
    <G x={410} y={185} s={0.86}>
      <Floor x={0} y={0} w={320} d={320} />
      {rack(20)}{rack(110)}
      <Box x={150} y={210} w={110} d={56} h={64} left={t.blue} right={t.blue} top={t.blueL} />
      <FaceL x={160} y={266} z={20} w={60} h={24} fill="#fff" opacity={0.95} />
      <Box x={260} y={214} w={36} d={50} h={48} left={t.magenta} right={t.magenta} top={t.magentaL} />
      <FaceR x={296} y={222} z={22} d={30} h={20} fill={t.glass} stroke={t.edge} />
      {[175, 235, 280].map(x => <ellipse key={x} cx={P(x, 266)[0]} cy={P(x, 266)[1]} rx={10} ry={6} fill={t.ink} opacity={0.8} />)}
      <Box x={40} y={210} w={60} d={50} h={6} />
      <Box x={46} y={214} z={6} w={48} d={40} h={40} top="#fff" />
      <FaceL x={46} y={254} z={22} w={48} h={8} fill={t.magenta} />
    </G>
  );
}

export function Campus() {
  const t = useT();
  const bldg = (x: number, y: number, w: number, d: number, h: number, acc?: string) => <g>
    <Box x={x} y={y} w={w} d={d} h={h} />
    {range(Math.floor(h / 22)).map(k => <Fragment key={k}><FaceL x={x + 6} y={y + d} z={10 + k * 22} w={w - 12} h={8} fill={t.glass} stroke={t.edge} /><FaceR x={x + w} y={y + 6} z={10 + k * 22} d={d - 12} h={8} fill={t.glass} stroke={t.edge} /></Fragment>)}
    {acc && <FaceL x={x} y={y + d} z={h - 6} w={w} h={6} fill={acc} />}
  </g>;
  return (
    <G x={400} y={110} s={0.96}>
      <Floor x={0} y={0} w={360} d={340} step={30} fill={t.tone === 'dark' ? '#1C1B4A' : '#E1E4EF'} />
      <Flat x={0} y={160} w={360} d={22} fill={t.tone === 'dark' ? '#12112F' : '#C7C5DE'} />
      <Flat x={170} y={0} w={22} d={340} fill={t.tone === 'dark' ? '#12112F' : '#C7C5DE'} />
      {range(8).map(i => <Flat key={i} x={10 + i * 44} y={170} w={22} d={2} fill="#fff" opacity={0.7} />)}
      {bldg(20, 20, 130, 110, 88, t.magenta)}
      <Flat x={30} y={30} z={88} w={110} d={90} fill={t.blue} opacity={0.85} />
      {range(5).map(i => <Flat key={i} x={34 + i * 22} y={34} z={88.5} w={18} d={82} fill={t.blueL} opacity={0.55} />)}
      {bldg(210, 20, 120, 70, 66, t.blue)}
      <Cyl x={300} y={110} r={14} h={62} />
      <Cyl x={330} y={110} r={14} h={62} />
      <Cyl x={250} y={120} r={6} h={120} cap={t.magenta} />
      {bldg(20, 200, 120, 100, 54)}
      {bldg(210, 210, 90, 90, 110, t.magenta)}
      <Box x={330} y={250} w={4} d={4} h={70} />
      <polygon points={poly([P(334, 252, 70), P(334, 272, 64), P(334, 252, 58)])} fill={t.magenta} />
      {[[160, 60], [160, 100], [200, 140], [10, 150], [60, 150], [110, 150], [340, 190], [340, 210], [160, 260], [160, 300], [200, 320]].map(([x, y], i) => <Tree key={i} x={x} y={y} s={0.85} />)}
    </G>
  );
}

export function Network() {
  const t = useT();
  const arcs = [[200, 360, 'M'], [320, 170, 'B'], [600, 200, 'M'], [640, 380, 'B'], [470, 470, 'M']] as const;
  return (
    <g>
      <circle cx={420} cy={300} r={210} fill={`url(#${t.id}-glow)`} />
      <circle cx={420} cy={300} r={170} fill={t.tone === 'dark' ? '#16153F' : '#FFFFFF'} stroke={t.edge} />
      {[0.25, 0.5, 0.75].map(k => <ellipse key={k} cx={420} cy={300} rx={170 * k} ry={170} fill="none" stroke={t.muted} />)}
      {[-0.5, 0, 0.5].map(k => <ellipse key={k} cx={420} cy={300 + k * 170 * 0.8} rx={170 * Math.sqrt(1 - (k * 0.8) ** 2)} ry={18} fill="none" stroke={t.muted} />)}
      <path d="M420 300 m-60 -60 q30 -40 80 -10 q30 30 10 70 q-20 50 -40 60 q-20 -40 -50 -50 q-40 -30 0 -70z" fill={t.magenta} opacity={0.14} />
      {arcs.map(([x, y, k], i) => <Fragment key={i}>
        <path d={`M445 285 Q ${(445 + x) / 2} ${Math.min(285, y) - 110} ${x} ${y}`} fill="none" stroke={k === 'M' ? t.magenta : t.blueL} strokeWidth={2.5} strokeDasharray="5 7" className="ill-dash" />
        <circle cx={x} cy={y} r={9} fill="#fff" stroke={k === 'M' ? t.magenta : t.blueL} strokeWidth={3} />
      </Fragment>)}
      <circle cx={445} cy={285} r={16} fill={t.magenta} /><circle cx={445} cy={285} r={28} fill="none" stroke={t.magenta} strokeWidth={2} className="ill-ping" style={{ transformOrigin: '445px 285px' }} />
      <g transform="translate(600 90) rotate(18)" className="ill-float"><path d="M0 0 L46 -8 L58 -2 L46 4 Z" fill={t.blue} /><path d="M22 -3 L10 -24 L18 -24 L34 -4 Z M22 1 L12 20 L20 20 L34 2Z" fill={t.blueL} /></g>
    </g>
  );
}

export function Sustainability() {
  const t = useT();
  return (
    <G x={400} y={150}>
      <Floor x={0} y={0} w={320} d={260} fill={t.tone === 'dark' ? '#1C2A3A' : '#E3EFEA'} />
      <Box x={40} y={40} w={150} d={110} h={70} />
      {range(5).map(i => <Fragment key={i}><Flat x={48 + i * 28} y={48} z={70.5} w={24} d={94} fill={`url(#${t.id}-blue)`} stroke={t.edge} />{range(4).map(j => <Flat key={j} x={48 + i * 28} y={48 + j * 23.5} z={71} w={24} d={1} fill="#fff" opacity={0.5} />)}</Fragment>)}
      {range(4).map(k => <FaceL key={k} x={52 + k * 34} y={150} z={16} w={22} h={30} fill={t.glass} stroke={t.edge} />)}
      <Cyl x={240} y={70} r={26} h={70} fill={`url(#${t.id}-blue)`} cap={t.blueL} />
      <path d={`M${P(240, 70, 100)[0]} ${P(240, 70, 100)[1] - 16} q12 16 0 26 q-12 -10 0 -26z`} fill="#fff" />
      <g transform={`translate(${P(270, 190)[0]} ${P(270, 190)[1]})`}>
        <rect x={-3} y={-170} width={6} height={170} fill={t.top} stroke={t.edge} />
        <g className="ill-spin" style={{ transformOrigin: '0px -170px' }}>{[0, 120, 240].map(a => <path key={a} d="M0 -170 L-6 -240 Q0 -250 6 -240 Z" fill="#fff" stroke={t.edge} transform={`rotate(${a} 0 -170)`} />)}</g>
        <circle cx={0} cy={-170} r={6} fill={t.magenta} />
      </g>
      {[[20, 200], [60, 220], [110, 210], [160, 225], [210, 230], [300, 140], [300, 40]].map(([x, y], i) => <Tree key={i} x={x} y={y} />)}
      <g transform={`translate(${P(-20, 40, 200)[0]} ${P(-20, 40, 200)[1]})`} className="ill-float">
        <path d="M0 40 C-50 10 -40 -50 30 -60 C40 0 30 30 0 40 Z" fill={t.magenta} opacity={0.9} /><path d="M0 40 C10 10 18 -20 30 -60" stroke="#fff" strokeWidth={2.5} fill="none" />
      </g>
    </G>
  );
}

export function Capsules() {
  const t = useT();
  const [px, py] = P(150, 150);
  return (
    <G x={400} y={150} s={1.08}>
      <Shadow cx={px} cy={py + 64} rx={220} ry={60} o={0.25} />
      <Cyl x={150} y={150} r={130} h={60} fill={`url(#${t.id}-metal)`} cap={t.top} />
      <g transform={`translate(${px} ${py - 60})`}>
        <Capsule cx={-70} cy={-40} rot={-28} len={110} r={24} />
        <g className="ill-float"><Capsule cx={70} cy={-90} rot={24} len={96} r={21} a="#fff" b={`url(#${t.id}-mag)`} /></g>
        <Capsule cx={30} cy={10} rot={-6} len={90} r={20} a={`url(#${t.id}-blue)`} b="#fff" />
        {[[-130, 20], [-100, 44], [110, 20], [140, -14], [-10, 52], [80, 52]].map(([x, y], i) => <Tablet key={i} cx={x} cy={y} r={16} c={i % 3 === 1 ? t.magentaL : '#fff'} />)}
        <g transform="translate(-10 -120)"><rect x={-26} y={-60} width={52} height={92} rx={10} fill={`url(#${t.id}-blue)`} /><rect x={-16} y={-78} width={32} height={22} rx={4} fill="#fff" stroke={t.edge} /><rect x={-26} y={-30} width={52} height={36} fill="#fff" /><circle cx={0} cy={-12} r={9} fill={t.magenta} /></g>
      </g>
    </G>
  );
}

export function Liquids() {
  const t = useT();
  const [px, py] = P(150, 150);
  return (
    <G x={400} y={160} s={1.08}>
      <Shadow cx={px} cy={py + 60} rx={220} ry={60} o={0.25} />
      <Cyl x={150} y={150} r={130} h={56} fill={`url(#${t.id}-metal)`} cap={t.top} />
      <g transform={`translate(${px} ${py - 56})`}>
        <g transform="translate(-70 0)"><path d="M-36 0 L-36 -120 Q-36 -150 -14 -160 L-14 -186 L14 -186 L14 -160 Q36 -150 36 -120 L36 0 Q36 8 28 8 L-28 8 Q-36 8 -36 0Z" fill={`url(#${t.id}-blue)`} /><rect x={-18} y={-210} width={36} height={26} rx={4} fill="#fff" stroke={t.edge} /><rect x={-36} y={-100} width={72} height={58} fill="#fff" /><rect x={-36} y={-84} width={72} height={10} fill={t.magenta} /><rect x={-26} y={-132} width={8} height={100} rx={4} fill="#fff" opacity={0.25} /></g>
        <g transform="translate(40 10)"><path d="M-30 0 L-34 -70 L34 -70 L30 0 Q30 6 24 6 L-24 6 Q-30 6 -30 0Z" fill={t.glass} stroke={t.edge} strokeWidth={1.5} /><path d="M-31 -38 L31 -38 L30 0 Q30 6 24 6 L-24 6 Q-30 6 -30 0Z" fill={`url(#${t.id}-mag)`} opacity={0.9} />{[-58, -48, -28].map(y => <line key={y} x1={18} x2={30} y1={y} y2={y} stroke={t.edge} />)}</g>
        <g transform="translate(110 -20)"><path d="M-18 0 L-18 -60 Q-18 -72 -8 -74 L-8 -86 L8 -86 L8 -74 Q18 -72 18 -60 L18 0 Q18 4 14 4 L-14 4 Q-18 4 -18 0Z" fill="#fff" stroke={t.edge} /><rect x={-6} y={-120} width={12} height={36} rx={6} fill={t.ink} opacity={0.85} /><rect x={-18} y={-50} width={36} height={22} fill={t.blue} /></g>
        <g className="ill-drop"><path d="M40 -150 q10 14 0 22 q-10 -8 0 -22z" fill={t.magenta} /></g>
      </g>
    </G>
  );
}

export function Partnership() {
  const t = useT();
  return (
    <G x={345} y={100} s={1.45}>
      <Box x={10} y={70} w={110} d={100} h={26} top={t.top} />
      <Box x={30} y={90} z={26} w={60} d={50} h={54} />
      <Cyl x={100} y={100} z={26} r={8} h={80} cap={t.magenta} />
      <FaceL x={36} y={140} z={36} w={48} h={20} fill={t.glass} stroke={t.edge} />
      <FaceL x={30} y={140} z={74} w={60} h={6} fill={t.magenta} />
      <Box x={210} y={70} w={110} d={100} h={26} top={t.top} />
      <g transform={`translate(${P(265, 120, 90)[0]} ${P(265, 120, 90)[1]})`}>
        <circle r={44} fill={`url(#${t.id}-blue)`} /><ellipse rx={18} ry={44} fill="none" stroke="#fff" strokeOpacity={0.6} /><line x1={-44} x2={44} stroke="#fff" strokeOpacity={0.6} /><ellipse ry={14} rx={44} cy={-18} fill="none" stroke="#fff" strokeOpacity={0.35} />
      </g>
      <path d={`M${P(120, 120, 40)[0]} ${P(120, 120, 40)[1]} Q ${P(165, 120, 160)[0]} ${P(165, 120, 160)[1]} ${P(210, 120, 40)[0]} ${P(210, 120, 40)[1]}`} fill="none" stroke={t.magenta} strokeWidth={3} strokeDasharray="6 8" className="ill-dash" />
      <path d={`M${P(120, 150, 30)[0]} ${P(120, 150, 30)[1]} Q ${P(165, 150, 110)[0]} ${P(165, 150, 110)[1]} ${P(210, 150, 30)[0]} ${P(210, 150, 30)[1]}`} fill="none" stroke={t.blueL} strokeWidth={3} strokeDasharray="6 8" className="ill-dash" />
      <g transform={`translate(${P(165, 135, 150)[0]} ${P(165, 135, 150)[1]})`} className="ill-float">
        <circle r={34} fill={t.top} stroke={t.edge} />
        <path d="M0 -24 A24 24 0 0 1 0 24 A12 12 0 0 1 0 0 A12 12 0 0 0 0 -24Z" fill={t.blue} />
        <path d="M0 -24 A24 24 0 0 0 0 24 A12 12 0 0 0 0 0 A12 12 0 0 1 0 -24Z" fill={t.magenta} />
      </g>
    </G>
  );
}

export function Community() {
  const t = useT();
  return (
    <G x={400} y={170}>
      <Floor x={0} y={0} w={300} d={250} fill={t.tone === 'dark' ? '#1C2A3A' : '#E8EEF0'} />
      <Box x={40} y={30} w={130} d={80} h={80} />
      <FaceL x={90} y={110} z={0} w={30} h={40} fill={t.blue} />
      {[50, 130].map(x => <FaceL key={x} x={x} y={110} z={40} w={26} h={22} fill={t.glass} stroke={t.edge} />)}
      <g transform={`translate(${P(105, 110, 64)[0]} ${P(105, 110, 64)[1]})`}><rect x={-12} y={-4} width={24} height={8} fill={t.magenta} /><rect x={-4} y={-12} width={8} height={24} fill={t.magenta} /></g>
      <Box x={200} y={40} w={80} d={70} h={52} />
      <polygon points={poly([P(200, 40, 52), P(280, 40, 52), P(280, 75, 80), P(200, 75, 80)])} fill={t.magenta} stroke={t.edge} strokeWidth={0.8} />
      <polygon points={poly([P(200, 75, 80), P(280, 75, 80), P(280, 110, 52), P(200, 110, 52)])} fill={t.magentaL} stroke={t.edge} strokeWidth={0.8} />
      {[[10, 140], [270, 150], [20, 230], [290, 240]].map(([x, y], i) => <Tree key={i} x={x} y={y} />)}
      {[[90, 180, t.magenta], [130, 190, t.blue], [170, 175, t.blueL], [120, 225, t.magentaL], [200, 215, t.blue], [60, 215, t.blueL]].map(([x, y, c], i) => { const [sx, sy] = P(x as number, y as number); return <Person key={i} x={sx} y={sy} c={c as string} s={0.9} />; })}
    </G>
  );
}
