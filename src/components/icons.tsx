const S = { fill: 'none', stroke: 'currentColor', strokeWidth: 1.3, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };

const CSR_PATHS = {
  people: <><circle cx="14" cy="14" r="5" /><circle cx="27" cy="14" r="5" /><path d="M4 34c1-7 5-11 10-11s9 4 10 11M18 34c1-7 4-11 9-11s8 4 9 11" /></>,
  leaf: <><path d="M8 32C8 16 20 8 34 8c0 14-8 26-24 24z" /><path d="M8 32L24 16" /></>,
  growth: <><path d="M6 30l10-10 6 6 12-14" /><path d="M26 12h8v8" /></>,
  shield: <><path d="M20 4l13 5v9c0 9-6 15-13 18C13 33 7 27 7 18V9z" /><path d="M14 19l4 4 8-8" /></>,
  home: <><path d="M4 34V18L20 6l16 12v16" /><path d="M15 34V24h10v10" /></>,
  target: <><circle cx="20" cy="20" r="14" /><circle cx="20" cy="20" r="7" /><circle cx="20" cy="20" r="1.5" /></>,
};
export function CsrIcon({ kind }: { kind: keyof typeof CSR_PATHS }) {
  return <svg className="ic" viewBox="0 0 40 40" aria-hidden="true" {...S}>{CSR_PATHS[kind]}</svg>;
}

const Q = {
  qms: <><rect x="14" y="12" width="20" height="26" rx="2" /><path d="M19 20h10M19 25h10M19 30h6" /></>,
  gmp: <><path d="M24 10v8l-8 14a3 3 0 0 0 3 4h10a3 3 0 0 0 3-4l-8-14v-8" /><path d="M20 10h8M18 28h12" /></>,
  reg: <><circle cx="24" cy="22" r="9" /><path d="M20 22l3 3 5-6M18 30l-3 8 5-2 4 3 4-3 5 2-3-8" /></>,
  qc: <><circle cx="21" cy="21" r="8" /><path d="M27 27l8 8M17 21h8M21 17v8" /></>,
  cty: <><circle cx="24" cy="24" r="12" /><path d="M12 24h24M24 12c4 4 4 20 0 24M24 12c-4 4-4 20 0 24" /></>,
  aud: <><path d="M16 14h16v24H16z" /><path d="M20 10h8v6h-8zM20 24l3 3 6-6" /></>,
};
export function QualityIcon({ kind }: { kind: keyof typeof Q }) {
  return (
    <svg className="seal" viewBox="0 0 48 48" aria-hidden="true">
      <circle cx="24" cy="24" r="23" fill="#F0EFF8" />
      <g {...S} stroke="#1B1899" strokeWidth={1.6}>{Q[kind]}</g>
      <circle cx="38" cy="10" r="4" fill="#D91182" />
    </svg>
  );
}
