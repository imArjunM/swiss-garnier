/* Isometric drawing primitives shared by every illustration. */
import { createContext, useContext, type ReactNode } from 'react';

export type Tone = 'light' | 'dark';
export type Theme = {
  tone: Tone; id: string;
  bg1: string; bg2: string; floor: string; floorLine: string;
  top: string; left: string; right: string; edge: string;
  ink: string; soft: string; muted: string;
  magenta: string; magentaL: string; blue: string; blueL: string; glass: string;
};
export const THEMES: Record<Tone, Omit<Theme, 'id'>> = {
  light: { tone: 'light', bg1: '#F7F6FB', bg2: '#E9E7F6', floor: '#E4E2F2', floorLine: '#D3D0EA', top: '#FFFFFF', left: '#E6E4F4', right: '#CFCCE8', edge: '#B4B1D6', ink: '#0C0B22', soft: '#8A8CB4', muted: '#C9C7E2', magenta: '#D91182', magentaL: '#F06BB0', blue: '#1B1899', blueL: '#5A56E6', glass: 'rgba(90,86,230,.14)' },
  dark: { tone: 'dark', bg1: '#1A1946', bg2: '#0F0E2C', floor: '#1F1E4D', floorLine: '#2D2C63', top: '#3A3977', left: '#2B2A63', right: '#211F52', edge: '#4A4990', ink: '#F7F6FB', soft: '#8A8CB4', muted: '#3A3974', magenta: '#E0258F', magentaL: '#F06BB0', blue: '#3532C4', blueL: '#6B67F0', glass: 'rgba(107,103,240,.18)' },
};
export const ThemeCtx = createContext<Theme>({ ...THEMES.light, id: 'x' });
export const useT = () => useContext(ThemeCtx);

const C = 0.8660254, S = 0.5;
export const P = (x: number, y: number, z = 0): [number, number] => [(x - y) * C, (x + y) * S - z];
const pts = (a: [number, number][]) => a.map(p => `${p[0].toFixed(1)},${p[1].toFixed(1)}`).join(' ');

type BoxProps = { x: number; y: number; z?: number; w: number; d: number; h: number; top?: string; left?: string; right?: string; stroke?: string; children?: ReactNode; className?: string };
export function Box({ x, y, z = 0, w, d, h, top, left, right, stroke, className }: BoxProps) {
  const t = useT();
  const s = stroke ?? t.edge;
  return (
    <g className={className} strokeLinejoin="round">
      <polygon points={pts([P(x, y + d, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x, y + d, z + h)])} fill={left ?? t.left} stroke={s} strokeWidth={0.8} />
      <polygon points={pts([P(x + w, y, z), P(x + w, y + d, z), P(x + w, y + d, z + h), P(x + w, y, z + h)])} fill={right ?? t.right} stroke={s} strokeWidth={0.8} />
      <polygon points={pts([P(x, y, z + h), P(x + w, y, z + h), P(x + w, y + d, z + h), P(x, y + d, z + h)])} fill={top ?? t.top} stroke={s} strokeWidth={0.8} />
    </g>
  );
}
/** A rectangle lying on the +y-facing (left) face of a box, e.g. windows or panels. */
export function FaceL({ x, y, z, w, h, fill, stroke, opacity }: { x: number; y: number; z: number; w: number; h: number; fill: string; stroke?: string; opacity?: number }) {
  return <polygon points={pts([P(x, y, z), P(x + w, y, z), P(x + w, y, z + h), P(x, y, z + h)])} fill={fill} stroke={stroke} strokeWidth={stroke ? 0.8 : 0} opacity={opacity} />;
}
/** A rectangle lying on the +x-facing (right) face of a box. */
export function FaceR({ x, y, z, d, h, fill, stroke, opacity }: { x: number; y: number; z: number; d: number; h: number; fill: string; stroke?: string; opacity?: number }) {
  return <polygon points={pts([P(x, y, z), P(x, y + d, z), P(x, y + d, z + h), P(x, y, z + h)])} fill={fill} stroke={stroke} strokeWidth={stroke ? 0.8 : 0} opacity={opacity} />;
}
/** A rectangle on the top plane. */
export function Flat({ x, y, z = 0, w, d, fill, stroke, opacity }: { x: number; y: number; z?: number; w: number; d: number; fill: string; stroke?: string; opacity?: number }) {
  return <polygon points={pts([P(x, y, z), P(x + w, y, z), P(x + w, y + d, z), P(x, y + d, z)])} fill={fill} stroke={stroke} strokeWidth={stroke ? 0.8 : 0} opacity={opacity} />;
}

export function Cyl({ x, y, z = 0, r, h, fill, cap, dome = 0, stroke }: { x: number; y: number; z?: number; r: number; h: number; fill?: string; cap?: string; dome?: number; stroke?: string }) {
  const t = useT();
  const [cx, by] = P(x, y, z); const ty = by - h;
  const rx = Math.SQRT2 * r * C, ry = Math.SQRT2 * r * S;
  const f = fill ?? `url(#${t.id}-metal)`;
  return (
    <g>
      <path d={`M${cx - rx},${ty} L${cx - rx},${by} A${rx},${ry} 0 0 0 ${cx + rx},${by} L${cx + rx},${ty} Z`} fill={f} stroke={stroke ?? t.edge} strokeWidth={0.8} />
      {dome > 0
        ? <path d={`M${cx - rx},${ty} A${rx},${ry + dome} 0 0 1 ${cx + rx},${ty} A${rx},${ry} 0 0 1 ${cx - rx},${ty}Z`} fill={cap ?? f} stroke={stroke ?? t.edge} strokeWidth={0.8} />
        : <ellipse cx={cx} cy={ty} rx={rx} ry={ry} fill={cap ?? `url(#${t.id}-metalTop)`} stroke={stroke ?? t.edge} strokeWidth={0.8} />}
    </g>
  );
}

export function Floor({ x, y, w, d, step = 20, fill, line }: { x: number; y: number; w: number; d: number; step?: number; fill?: string; line?: string }) {
  const t = useT();
  const lines: ReactNode[] = [];
  for (let i = step; i < w; i += step) lines.push(<line key={'a' + i} x1={P(x + i, y)[0]} y1={P(x + i, y)[1]} x2={P(x + i, y + d)[0]} y2={P(x + i, y + d)[1]} />);
  for (let j = step; j < d; j += step) lines.push(<line key={'b' + j} x1={P(x, y + j)[0]} y1={P(x, y + j)[1]} x2={P(x + w, y + j)[0]} y2={P(x + w, y + j)[1]} />);
  return (
    <g>
      <Flat x={x} y={y} w={w} d={d} fill={fill ?? t.floor} />
      <g stroke={line ?? t.floorLine} strokeWidth={0.7}>{lines}</g>
    </g>
  );
}

export function Shadow({ cx, cy, rx, ry, o = 0.18 }: { cx: number; cy: number; rx: number; ry: number; o?: number }) {
  const t = useT();
  return <ellipse cx={cx} cy={cy} rx={rx} ry={ry} fill={`url(#${t.id}-shadow)`} opacity={o / 0.18} />;
}

/** Shared gradient defs; each illustration renders this once. */
export function Defs() {
  const t = useT();
  const dark = t.tone === 'dark';
  return (
    <defs>
      <linearGradient id={`${t.id}-bg`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={t.bg1} /><stop offset="1" stopColor={t.bg2} /></linearGradient>
      <radialGradient id={`${t.id}-glow`} cx=".5" cy=".45" r=".6"><stop offset="0" stopColor={t.blueL} stopOpacity={dark ? 0.35 : 0.16} /><stop offset="1" stopColor={t.blueL} stopOpacity="0" /></radialGradient>
      <radialGradient id={`${t.id}-glowM`} cx=".5" cy=".5" r=".5"><stop offset="0" stopColor={t.magenta} stopOpacity={dark ? 0.4 : 0.18} /><stop offset="1" stopColor={t.magenta} stopOpacity="0" /></radialGradient>
      <linearGradient id={`${t.id}-metal`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor={dark ? '#6E6DA6' : '#C9C8DF'} /><stop offset=".28" stopColor={dark ? '#B7B6DC' : '#FFFFFF'} /><stop offset=".55" stopColor={dark ? '#5D5C93' : '#C4C3DA'} /><stop offset="1" stopColor={dark ? '#34336B' : '#9C9ABF'} />
      </linearGradient>
      <linearGradient id={`${t.id}-metalTop`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={dark ? '#C9C8EC' : '#FFFFFF'} /><stop offset="1" stopColor={dark ? '#6D6CA5' : '#D8D7EA'} /></linearGradient>
      <linearGradient id={`${t.id}-mag`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={t.magentaL} /><stop offset="1" stopColor={t.magenta} /></linearGradient>
      <linearGradient id={`${t.id}-blue`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={t.blueL} /><stop offset="1" stopColor={t.blue} /></linearGradient>
      <linearGradient id={`${t.id}-screen`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#24218F" /><stop offset="1" stopColor="#100E52" /></linearGradient>
      <radialGradient id={`${t.id}-shadow`} cx=".5" cy=".5" r=".5"><stop offset="0" stopColor="#0C0B22" stopOpacity={dark ? 0.5 : 0.18} /><stop offset="1" stopColor="#0C0B22" stopOpacity="0" /></radialGradient>
      <radialGradient id={`${t.id}-sphereM`} cx=".35" cy=".3" r=".75"><stop offset="0" stopColor="#FFD3EA" /><stop offset=".35" stopColor={t.magentaL} /><stop offset="1" stopColor="#8E0A55" /></radialGradient>
      <radialGradient id={`${t.id}-sphereB`} cx=".35" cy=".3" r=".75"><stop offset="0" stopColor="#D9D8FF" /><stop offset=".35" stopColor={t.blueL} /><stop offset="1" stopColor="#120F6E" /></radialGradient>
      <radialGradient id={`${t.id}-sphereW`} cx=".35" cy=".3" r=".75"><stop offset="0" stopColor="#FFFFFF" /><stop offset=".5" stopColor="#E9E8F5" /><stop offset="1" stopColor="#A3A1C8" /></radialGradient>
      <radialGradient id={`${t.id}-sphereS`} cx=".35" cy=".3" r=".75"><stop offset="0" stopColor="#F4F4FF" /><stop offset=".45" stopColor="#A9A8CF" /><stop offset="1" stopColor="#4A4980" /></radialGradient>
      <pattern id={`${t.id}-dots`} width="16" height="16" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill={t.soft} opacity={dark ? 0.25 : 0.3} /></pattern>
    </defs>
  );
}

export function Backdrop({ glow = true }: { glow?: boolean }) {
  const t = useT();
  return (
    <g>
      <rect width="800" height="600" fill={`url(#${t.id}-bg)`} />
      <rect width="800" height="600" fill={`url(#${t.id}-dots)`} />
      {glow && <ellipse cx="400" cy="300" rx="420" ry="300" fill={`url(#${t.id}-glow)`} />}
    </g>
  );
}
