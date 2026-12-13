export interface StageHandle { dispose(): void; render(): void }
export interface DosageHandle extends StageHandle { show(i: number): void }
export interface SelectHandle extends StageHandle { select(i: number): void }
export function hero(host: HTMLElement, o: { getProgress: () => number; huds?: (HTMLElement | null)[] }): StageHandle;
export function dosage(host: HTMLElement): DosageHandle;
export function molecule(host: HTMLElement, o: { getProgress: () => number; pctEl?: HTMLElement | null }): StageHandle;
export function globe(host: HTMLElement, o: { regions: { lat: number; lon: number; key: string }[]; origins: [number, number][] }): SelectHandle;
export function campus(host: HTMLElement, o: { zones: { title: string; box: number[]; tanks?: boolean; stack?: boolean }[]; onSelect?: (i: number) => void }): SelectHandle;
export function pagebg(host: HTMLElement, o: { seed?: number; light?: boolean }): StageHandle;
export function regionMap(canvas: HTMLCanvasElement, pins: HTMLElement[], plants: { lat: number; lon: number }[]): { dispose(): void };
export function webglOK(): boolean;
