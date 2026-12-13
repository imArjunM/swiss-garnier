import { useId, type ComponentType } from 'react';
import { Backdrop, Defs, THEMES, ThemeCtx, type Tone } from './iso';
import { Campus, Capsules, Community, Dossier, Hall, Lab, Liquids, Molecule, Network, Packaging, Partnership, Press, QC, Sustainability, Warehouse } from './scenes';

const SCENES = {
  hall: [Hall, 'Illustration of a pharmaceutical production hall with process vessels, a tablet conveyor and a tablet press'],
  press: [Press, 'Illustration of a rotary tablet press with control panel and finished tablets'],
  lab: [Lab, 'Illustration of an analytical laboratory bench with chromatography instruments and glassware'],
  molecule: [Molecule, 'Illustration of a molecular structure'],
  dossier: [Dossier, 'Illustration of regulatory dossiers, approved documents and a magnifying glass'],
  qc: [QC, 'Illustration of quality control testing with a microscope, sample vials and a checklist'],
  packaging: [Packaging, 'Illustration of a blister packaging line and finished cartons'],
  warehouse: [Warehouse, 'Illustration of a finished goods warehouse and dispatch truck'],
  campus: [Campus, 'Illustration of a pharmaceutical manufacturing campus seen from above'],
  network: [Network, 'Illustration of a globe with supply routes from India to international markets'],
  sustainability: [Sustainability, 'Illustration of a facility with rooftop solar panels, a wind turbine and water storage'],
  capsules: [Capsules, 'Illustration of capsules, tablets and a supplement bottle on a pedestal'],
  liquids: [Liquids, 'Illustration of oral liquid bottles and a measuring cup'],
  partnership: [Partnership, 'Illustration of a manufacturing partnership connecting a facility and global markets'],
  community: [Community, 'Illustration of a community clinic and school with people around them'],
} as const satisfies Record<string, [ComponentType, string]>;

export type IllustrationKind = keyof typeof SCENES;

export function Illustration({ kind, tone = 'light', className, label }: { kind: IllustrationKind; tone?: Tone; className?: string; label?: string }) {
  const id = 'i' + useId().replace(/[^a-zA-Z0-9]/g, '');
  const [Scene, alt] = SCENES[kind];
  return (
    <ThemeCtx.Provider value={{ ...THEMES[tone], id }}>
      <svg className={'illus ' + (className ?? '')} viewBox="0 0 800 600" preserveAspectRatio="xMidYMid slice" role="img" aria-label={label ?? alt}>
        <Defs />
        <Backdrop />
        <Scene />
      </svg>
    </ThemeCtx.Provider>
  );
}
export const ILLUSTRATION_KINDS = Object.keys(SCENES) as IllustrationKind[];
