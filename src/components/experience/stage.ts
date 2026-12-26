/**
 * Motor de la pieza de Qubelia.
 *
 * 125 vóxeles dibujados en un <canvas> 2D con proyección isométrica real
 * (rotación 3D, sombreado por cara y orden de pintor). La escultura cambia
 * de forma según el scroll: cada ancla `data-stage="…"` de la página fija
 * una escena y el motor interpola entre ellas, vóxel a vóxel.
 *
 * La forma base es el logo: un cubo de 5×5×5 al que le falta la esquina
 * que mira al espectador (98 vóxeles) y la pieza que la completa (27).
 * Sin dependencias: ni three.js ni WebGL.
 *
 * Además: se puede arrastrar para girarla, cambia de paleta al cambiar
 * de tema (día/noche) y, cuando la pieza encaja, una onda recorre el cubo.
 */

export type Tone3 = readonly [string, string, string]; // sombra, medio, luz

export type StageTheme = {
  /** Fondo de la página: hacia él se atenúa la pieza cuando pasa a segundo plano. */
  bg: string;
  /** Fondo del panel de contacto. */
  bgAlt: string;
  body: Tone3;
  accent: Tone3;
  /** Paletas sobre el panel de contacto (tono = 1). */
  bodyAlt: Tone3;
  accentAlt: Tone3;
  shadow: number;
  /** Atenuado extra de la pieza cuando hace de fondo (0 = ninguno). Sobre claro se nota más y pide más. */
  haze: number;
};

export type SceneKey =
  | "hero"
  | "cloud"
  | "layers"
  | "flow"
  | "columns"
  | "window"
  | "floor"
  | "cta"
  | "gap"
  | "under"
  | "plank"
  | "name"
  | "piece"
  | "seal"
  | "alminar"
  | "giralda"
  | "torre"
  | "mark"
  | "whole"
  | "open"
  | "out";

/**
 * Canal mínimo entre la interfaz y el motor.
 * - slot: el botón de contacto encaja la pieza (0 suelta, 1 encajada).
 * - dragYaw / dragPitch: giro añadido al arrastrar la pieza, en radianes.
 * - dragging / velYaw: mientras se arrastra manda la mano; al soltar queda la inercia.
 * - letters: qué cubos de la pieza están puestos, un bit por letra del abecedario (27, como la pieza).
 * - glyphs: la letra que lleva impresa cada cubo.
 * - fromX / fromY: punto de la ventana del que sale volando el siguiente, en píxeles.
 */
export const stageBus = {
  slot: 0,
  dragYaw: 0,
  dragPitch: 0,
  velYaw: 0,
  dragging: false,
  letters: 0,
  glyphs: [] as string[],
  fromX: 0,
  fromY: 0,
};

const N_BASE = 98;
const N_ACC = 27;
const N = N_BASE + N_ACC;
const STRIDE = 5; // x, y, z, escala, giro propio

type Cell = [number, number, number, number];
type Rgb = [number, number, number];
/** cap: tope del tamaño, en proporción al ancho (al alto en móvil). En pantallas raras cede la pieza, no el texto. */
type Place = { x: number; y: number; size: number; cap?: number };
type Live = { slot: number };

type SceneDef = {
  key: SceneKey;
  pts: Float32Array;
  /** Entre dos escenas macizas los cubos no giran sobre sí mismos: solo se mueve lo que cambia de sitio. */
  solid?: true;
  dyn?: (j: number, t: number, o: Float32Array, k: number, live: Live) => void;
  /** La pieza son 27 puntos, y cada letra escrita convierte el suyo en un cubo. */
  letters?: true;
  desk: Place;
  mob: Place;
  /** Lo que ocupa por encima y por debajo de su centro (en tamaños). En móvil, si la figura abre la página, se ajusta al hueco sobre el titular. */
  fit?: [number, number];
  alpha: number;
  /** Cuánto se funde la pieza con el fondo (0 = color pleno). Opaco: no deja ver lo de detrás. */
  dim: number;
  mobDim: number;
  yaw: number;
  pitch: number;
  tone: number;
  shadow: number;
  /** A qué distancia cae la sombra bajo el centro, en radios de escena. */
  drop: number;
};

/* ── utilidades ─────────────────────────────────────────────────── */

function mulberry32(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v);
const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
const smooth = (a: number, b: number, v: number) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOut = (t: number) => 1 - Math.pow(1 - t, 4);

const hex = (h: string): Rgb => {
  const v = parseInt(h.slice(1), 16);
  return [(v >> 16) & 255, (v >> 8) & 255, v & 255];
};
const mix = (a: Rgb, b: Rgb, t: number): Rgb => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
const css = (c: Rgb) => `rgb(${c[0] | 0},${c[1] | 0},${c[2] | 0})`;

/* ── escenas ────────────────────────────────────────────────────── */

/** Ordena de abajo arriba y de izquierda a derecha, y rellena con vóxeles ocultos. */
function pack(base: Cell[], acc: Cell[], radius: number): Float32Array {
  const out = new Float32Array(N * 4);
  const key = (c: Cell) => c[1] * 1000 + (c[0] - c[2]) * 10 + (c[0] + c[2]) * 0.1;
  const fill = (cells: Cell[], n: number, off: number) => {
    const vis = [...cells].sort((a, b) => key(a) - key(b));
    for (let i = 0; i < n; i++) {
      const visible = i < vis.length;
      const src: Cell = visible ? vis[i] : vis.length ? vis[(i * 7) % vis.length] : [0, 0, 0, 0];
      const o = (off + i) * 4;
      out[o] = src[0] / radius;
      out[o + 1] = src[1] / radius;
      out[o + 2] = src[2] / radius;
      out[o + 3] = visible ? src[3] / radius : 0;
    }
  };
  fill(base, N_BASE, 0);
  fill(acc, N_ACC, N_BASE);
  return out;
}

function buildScenes(): SceneDef[] {
  const rnd = mulberry32(11);

  /* 1 · Cubo con muesca y la pieza que falta */
  const cubeBase: Cell[] = [];
  const cubeAcc: Cell[] = [];
  for (let x = -2; x <= 2; x++)
    for (let y = -2; y <= 2; y++)
      for (let z = -2; z <= 2; z++) (x >= 0 && y >= 0 && z >= 0 ? cubeAcc : cubeBase).push([x, y, z, 1]);
  const RC = 5.5;
  const cubePts = pack(cubeBase, cubeAcc, RC);
  const lifted =
    (amount: number): SceneDef["dyn"] =>
    (j, t, o, k, live) => {
      if (j < N_BASE) return;
      const free = 1 - live.slot;
      o[k + 1] += ((amount + Math.sin(t * 1.25) * 0.16) * free) / RC;
      o[k + 4] = Math.sin(t * 0.5) * 0.1 * free;
    };

  /* 2 · Nube: las piezas sueltas */
  const cloud: Cell[] = [];
  for (let i = 0; i < N; i++) {
    const u = rnd() * 2 - 1;
    const th = rnd() * Math.PI * 2;
    const r = Math.cbrt(rnd());
    const q = Math.sqrt(1 - u * u);
    cloud.push([q * Math.cos(th) * r * 12, u * r * 7, q * Math.sin(th) * r * 12, 0.5 + rnd() * 0.45]);
  }
  const RCL = 13;
  const cloudPts = pack(cloud.slice(0, N_BASE), cloud.slice(N_BASE), RCL);
  const spins = Array.from({ length: N }, () => (rnd() - 0.5) * 0.9);
  const drift: SceneDef["dyn"] = (j, t, o, k) => {
    o[k] += Math.sin(t * 0.23 + j) * 0.014;
    o[k + 1] += Math.cos(t * 0.19 + j * 1.7) * 0.018;
    o[k + 4] = t * spins[j];
  };

  /* 3 · Capas: interfaz, reglas y datos */
  const layBase: Cell[] = [];
  const layAcc: Cell[] = [];
  for (let x = -3; x <= 3; x++)
    for (let z = -3; z <= 3; z++) {
      layBase.push([x, 0, z, 1]);
      layBase.push([x, -4.5, z, 1]);
    }
  for (let x = -2; x <= 2; x++) for (let z = -2; z <= 2; z++) layAcc.push([x, 4.5, z, 1]);
  const RL = 7.4;
  const layPts = pack(layBase, layAcc, RL);
  const breathe: SceneDef["dyn"] = (j, t, o, k) => {
    o[k + 1] *= 1 + Math.sin(t * 0.9) * 0.035;
    if (j >= N_BASE) o[k + 1] += (Math.sin(t * 0.9) * 0.22) / RL;
  };

  /* 4 · Flujo: tres sistemas y el dato que viaja entre ellos */
  const flowBase: Cell[] = [];
  const stations = [-1, 0, 1].map((s) => [s * 5, 0, -s * 5] as const);
  for (const c of stations)
    for (let x = -1; x <= 1; x++)
      for (let y = -1; y <= 1; y++) for (let z = -1; z <= 1; z++) flowBase.push([c[0] + x, c[1] + y, c[2] + z, 1]);
  const RF = 9.6;
  const packet = (j: number, t: number): Cell => {
    const u = ((j - N_BASE) / N_ACC + t * 0.06) % 1;
    const leg = u < 0.5 ? 0 : 1;
    const v = (u * 2) % 1;
    const a = stations[leg];
    const b = stations[leg + 1];
    const arc = Math.sin(Math.PI * v);
    return [lerp(a[0], b[0], v), 1.9 + arc * 2.7, lerp(a[2], b[2], v), 0.46 * Math.pow(arc, 0.4)];
  };
  const flowAcc: Cell[] = Array.from({ length: N_ACC }, (_, i) => packet(N_BASE + i, 0));
  const flowPts = pack(flowBase, flowAcc, RF);
  const stream: SceneDef["dyn"] = (j, t, o, k) => {
    if (j < N_BASE) return;
    const c = packet(j, t);
    o[k] = c[0] / RF;
    o[k + 1] = c[1] / RF;
    o[k + 2] = c[2] / RF;
    o[k + 3] = c[3] / RF;
    o[k + 4] = t * 1.4 + j;
  };

  /* 5 · Columnas: tareas apiladas y la que está en curso */
  const colBase: Cell[] = [];
  const colAcc: Cell[] = [];
  const card = (col: number, level: number, into: Cell[]) => {
    for (let x = 0; x < 4; x++)
      for (let z = 0; z < 3; z++) into.push([col * 4.4 + x - 1.5, level * 1.5 - 2.3, -col * 4.4 + z - 1, 1]);
  };
  [3, 2, 3].forEach((h, i) => {
    for (let l = 0; l < h; l++) card(i - 1, l, colBase);
  });
  card(-1, 3, colAcc);
  card(0, 2, colAcc);
  const RCO = 9.2;
  const colPts = pack(colBase, colAcc, RCO);
  const hover: SceneDef["dyn"] = (j, t, o, k) => {
    if (j < N_BASE) return;
    o[k + 1] += (0.55 + Math.sin(t * 1.3 + o[k] * 9) * 0.28) / RCO;
  };

  /* 6 · Ventana: una web y su versión de móvil */
  const winBase: Cell[] = [];
  const winAcc: Cell[] = [];
  for (let x = -6; x <= 2; x++) for (let y = -3; y <= 2; y++) winBase.push([x, y, 0, 1]);
  for (let x = 4; x <= 6; x++) for (let y = -3; y <= 1; y++) winBase.push([x, y, 1.6, 1]);
  for (let x = -6; x <= 2; x++) winAcc.push([x, 3, 0, 1]);
  for (let x = -5; x <= -2; x++) for (let y = 0; y <= 1; y++) winAcc.push([x, y, 1, 1]);
  winAcc.push([-5, -2, 1, 1], [-4, -2, 1, 1]);
  for (let x = 4; x <= 6; x++) winAcc.push([x, 2, 1.6, 1]);
  const RW = 7.9;
  const winPts = pack(winBase, winAcc, RW);
  const pop: SceneDef["dyn"] = (j, t, o, k) => {
    if (j < N_BASE || Math.abs(o[k + 2] * RW - 1) > 0.01) return;
    o[k + 2] += (Math.sin(t * 1.1) * 0.22) / RW;
  };

  /* 7 · Suelo: retícula en calma detrás de las cifras */
  const floorCells: Cell[] = [];
  for (let i = -5; i <= 5; i++) for (let j = -5; j <= 5; j++) floorCells.push([i * 2.1, -2.5, j * 2.1, 0.6]);
  const RFL = 15.5;
  const floorPts = pack(floorCells.slice(0, N_BASE), floorCells.slice(N_BASE), RFL);
  const wave: SceneDef["dyn"] = (_j, t, o, k) => {
    o[k + 1] += Math.sin(t * 0.8 + (o[k] + o[k + 2]) * 9) * 0.022;
  };

  /* 9 · Tablón: los mismos 27 cubos con otra forma. Baja, topa con el borde, da un cuarto de vuelta y vuelve a probar */
  const plank: Cell[] = [];
  for (let x = -3; x <= 5; x++) for (let z = 0; z <= 2; z++) plank.push([x, 5.6, z, 1]);
  const plankPts = pack(cubeBase, plank, RC);
  const height = (h: number) => {
    if (h < 0.3) return 1 - Math.pow(h / 0.3, 2);
    if (h < 0.42) return Math.sin(((h - 0.3) / 0.12) * Math.PI) * 0.2;
    if (h < 0.5) return Math.sin(((h - 0.42) / 0.08) * Math.PI) * 0.07;
    return smooth(0.62, 0.86, h);
  };
  const bump: SceneDef["dyn"] = (j, t, o, k) => {
    if (j < N_BASE) return;
    const tries = t / 3.5;
    const h = tries % 1;
    const turn = (Math.floor(tries) + smooth(0.66, 0.96, h)) * (Math.PI / 2);
    const c = 1 / RC; // gira alrededor del centro de la muesca
    const x = o[k] - c;
    const z = o[k + 2] - c;
    o[k] = c + x * Math.cos(turn) + z * Math.sin(turn);
    o[k + 1] = (3 + height(h) * 2) / RC;
    o[k + 2] = c - x * Math.sin(turn) + z * Math.cos(turn);
    o[k + 4] = turn;
  };

  /* 10 · Giralda: el alminar (12 pisos de 8 cubos, el centro del primero y la azotea) y, encima, el campanario con los 27 de la pieza */
  const RG = 9.5;
  const towerBase: Cell[] = [[0, 2.8, 0, 1], [0, -8.2, 0, 1]];
  const towerAcc: Cell[] = [];
  for (let l = 0; l < 12; l++)
    for (let x = -1; x <= 1; x++)
      for (let z = -1; z <= 1; z++) {
        if (x === 0 && z === 0) continue;
        const inset = (x === 0 || z === 0) && l % 3 === 1 ? 0.66 : 1; // los balcones, hundidos en la calle central
        towerBase.push([x * inset, l - 8.2, z * inset, 1]);
      }
  for (const x of [-1, 1])
    for (const z of [-1, 1]) {
      towerAcc.push([x, 3.72, z, 0.8], [x, 4.52, z, 0.8]); // pilares del cuerpo de campanas
      towerAcc.push([x, 6.2, z, 0.36]); // azucenas
      towerAcc.push([x * 0.42, 6.35, z * 0.42, 0.84]); // segundo cuerpo
    }
  for (let x = -1; x <= 1; x++) for (let z = -1; z <= 1; z++) if (x || z) towerAcc.push([x, 5.45, z, 1]); // cornisa
  towerAcc.push([0, 4.35, 0, 0.72], [0, 7.2, 0, 0.8], [0, 7.95, 0, 0.4]); // campana, linterna y Giraldillo
  const towerPts = pack(towerBase, towerAcc, RG);
  const crown: SceneDef["dyn"] = (j, t, o, k, live) => {
    if (j >= N_BASE) o[k + 1] += ((2.6 + Math.sin(t * 1.1) * 0.18) * (1 - live.slot)) / RG;
  };

  /* 11 · Logo: la pieza, fuera y abajo a la derecha, hace de cola de la Q */
  const tail = cubeAcc.map(([x, y, z, s]): Cell => [x + 3.3, y - 1.7, z, s]);
  const markPts = pack(cubeBase, tail, RC);
  const slide: SceneDef["dyn"] = (j, t, o, k, { slot }) => {
    if (j < N_BASE) return;
    o[k] += (Math.sin(t * 1.1) * 0.16 * (1 - slot) - 3.3 * slot) / RC;
    o[k + 1] += (1.7 * slot + Math.sin(Math.PI * slot) * 0.9) / RC; // entra por arriba para no cruzar el cubo
  };

  /* 12 · Salida: todo se dispersa y desaparece */
  const outPts = new Float32Array(cloudPts);
  for (let i = 0; i < N; i++) {
    outPts[i * 4] *= 1.9;
    outPts[i * 4 + 1] *= 1.9;
    outPts[i * 4 + 2] *= 1.9;
    outPts[i * 4 + 3] = 0;
  }

  const side: Place = { x: 0.745, y: 0.5, size: 0.345 };
  const sideMob: Place = { x: 0.5, y: 0.31, size: 0.4 };
  const besideForm: Place = { x: 0.77, y: 0.5, size: 0.38, cap: 0.3 };
  const common = { alpha: 1, dim: 0, mobDim: 0, yaw: 0, pitch: 0, tone: 0, shadow: 1, drop: 0.86 };

  return [
    { ...common, key: "hero", pts: cubePts, dyn: lifted(3.3), desk: { x: 0.745, y: 0.5, size: 0.37 }, mob: { x: 0.5, y: 0.31, size: 0.46 }, fit: [0.87, 0.78] },
    { ...common, key: "cloud", pts: cloudPts, dyn: drift, desk: { x: 0.68, y: 0.5, size: 0.7 }, mob: { x: 0.5, y: 0.5, size: 1.1 }, dim: 0.6, mobDim: 0.8, shadow: 0 },
    { ...common, key: "layers", pts: layPts, dyn: breathe, desk: side, mob: sideMob, fit: [0.9, 1] },
    { ...common, key: "flow", pts: flowPts, dyn: stream, desk: { x: 0.735, y: 0.5, size: 0.3, cap: 0.225 }, mob: { ...sideMob, size: 0.5 }, fit: [0.5, 0.36], shadow: 0.7, drop: 0.5 },
    { ...common, key: "columns", pts: colPts, dyn: hover, desk: { x: 0.735, y: 0.5, size: 0.3, cap: 0.225 }, mob: { ...sideMob, size: 0.46 }, fit: [0.48, 0.5], shadow: 0.8, drop: 0.66 },
    { ...common, key: "window", pts: winPts, dyn: pop, desk: side, mob: sideMob, fit: [0.6, 0.72], yaw: 0.42, shadow: 0.6, drop: 0.72 },
    { ...common, key: "floor", pts: floorPts, dyn: wave, desk: { x: 0.7, y: 0.6, size: 0.92 }, mob: { x: 0.5, y: 0.6, size: 1.3 }, dim: 0.8, mobDim: 0.9, pitch: 0.1, shadow: 0 },
    { ...common, key: "cta", pts: cubePts, dyn: lifted(3.6), desk: { x: 0.5, y: 0.29, size: 0.2 }, mob: { x: 0.5, y: 0.2, size: 0.28 }, tone: 1, shadow: 0.5 },
    { ...common, key: "gap", pts: cubePts, letters: true, desk: { x: 0.75, y: 0.48, size: 0.4, cap: 0.32 }, mob: { x: 0.5, y: 0.25, size: 0.46 }, fit: [0.74, 0.8], yaw: 0.2, pitch: -0.06 },
    { ...common, key: "under", pts: cubePts, letters: true, desk: { x: 0.25, y: 0.5, size: 0.4, cap: 0.32 }, mob: { x: 0.5, y: 0.23, size: 0.4, cap: 0.2 }, yaw: Math.PI + 0.2, pitch: -1.16, shadow: 0 },
    { ...common, key: "plank", pts: plankPts, dyn: bump, desk: { x: 0.75, y: 0.6, size: 0.33, cap: 0.27 }, mob: { x: 0.5, y: 0.29, size: 0.38, cap: 0.18 }, yaw: 0.12 },
    { ...common, key: "name", pts: cubePts, letters: true, desk: { x: 0.76, y: 0.5, size: 0.6, cap: 0.47 }, mob: { x: 0.5, y: 0.185, size: 0.54, cap: 0.28 }, yaw: 0.24, pitch: -0.1, tone: 1, shadow: 0.5 },
    { ...common, key: "piece", pts: cubePts, letters: true, desk: besideForm, mob: { x: 0.5, y: 0.3, size: 0.9 }, mobDim: 0.95, yaw: 0.24, pitch: -0.1, tone: 1, shadow: 0.5 },
    { ...common, key: "seal", pts: cubePts, letters: true, desk: besideForm, mob: { x: 0.5, y: 0.305, size: 0.52, cap: 0.24 }, yaw: 0.24, pitch: -0.1, tone: 1, shadow: 0.5 },
    { ...common, key: "alminar", pts: towerPts, solid: true, dyn: crown, desk: { x: 0.76, y: 0.7, size: 0.45 }, mob: { x: 0.83, y: 0.36, size: 0.53 }, fit: [1.03, 1.02], pitch: -0.36, drop: 0.95 },
    { ...common, key: "giralda", pts: towerPts, solid: true, desk: { x: 0.77, y: 0.95, size: 0.9 }, mob: { x: 0.5, y: 0.5, size: 0.9 }, yaw: 0.34, pitch: -0.5, shadow: 0 },
    { ...common, key: "torre", pts: towerPts, solid: true, desk: { x: 0.22, y: 0.5, size: 0.42 }, mob: { x: 0.5, y: 0.5, size: 0.9 }, mobDim: 0.86, yaw: Math.PI / 2 + 0.2, pitch: -0.36, drop: 0.95 },
    { ...common, key: "mark", pts: markPts, solid: true, dyn: slide, desk: { x: 0.72, y: 0.48, size: 0.37, cap: 0.285 }, mob: { x: 0.46, y: 0.31, size: 0.46 }, fit: [0.75, 0.96] },
    { ...common, key: "whole", pts: cubePts, solid: true, desk: { x: 0.26, y: 0.5, size: 0.4, cap: 0.32 }, mob: { x: 0.5, y: 0.23, size: 0.4, cap: 0.2 } },
    { ...common, key: "open", pts: cubePts, solid: true, dyn: lifted(3.3), desk: { x: 0.76, y: 0.55, size: 0.35, cap: 0.28 }, mob: { x: 0.5, y: 0.265, size: 0.34, cap: 0.17 } },
    { ...common, key: "out", pts: outPts, desk: { x: 0.5, y: 0.29, size: 0.5 }, mob: { x: 0.5, y: 0.2, size: 0.6 }, alpha: 0, tone: 1, shadow: 0 },
  ];
}

/* ── motor ──────────────────────────────────────────────────────── */

export type StageHandle = { destroy: () => void; setTheme: (theme: StageTheme) => void };

export function createStage(
  canvas: HTMLCanvasElement,
  theme: StageTheme,
  hooks: { onScene?: (key: SceneKey) => void; onAngles?: (yaw: number, pitch: number) => void } = {},
): StageHandle {
  const maybeCtx = canvas.getContext("2d");
  if (!maybeCtx) return { destroy: () => {}, setTheme: () => {} };
  const ctx: CanvasRenderingContext2D = maybeCtx;

  stageBus.slot = 0;
  stageBus.dragYaw = 0;
  stageBus.dragPitch = 0;
  stageBus.velYaw = 0;
  stageBus.dragging = false;
  stageBus.letters = 0;
  stageBus.glyphs = [];
  const scenes = buildScenes();
  const sceneIndex = new Map(scenes.map((s, i) => [s.key, i]));
  const rnd = mulberry32(5);
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  // Retardo de cada vóxel dentro de una transición: ola de abajo arriba con algo de azar.
  const delay = new Float32Array(N);
  const turns = new Float32Array(N);
  const introDelay = new Float32Array(N);
  for (let j = 0; j < N; j++) {
    const g = j < N_BASE ? j / N_BASE : (j - N_BASE) / N_ACC;
    delay[j] = g * 0.68 + rnd() * 0.32;
    turns[j] = (Math.floor(rnd() * 4) - 2 || 1) * (Math.PI / 2);
    introDelay[j] = rnd();
  }

  // Distancia de cada vóxel a la esquina de la muesca: marca el orden de la onda al encajar.
  const ring = new Float32Array(N);
  {
    const cube = scenes[0].pts;
    const corner = 2.5 / 5.5;
    let far = 0;
    for (let j = 0; j < N; j++) {
      ring[j] = Math.hypot(cube[j * 4] - corner, cube[j * 4 + 1] - corner, cube[j * 4 + 2] - corner);
      if (ring[j] > far) far = ring[j];
    }
    for (let j = 0; j < N; j++) ring[j] /= far;
  }

  type Palette = {
    body: Rgb[];
    accent: Rgb[];
    bodyAlt: Rgb[];
    accentAlt: Rgb[];
    bg: Rgb;
    bgAlt: Rgb;
    shadow: number;
    haze: number;
  };
  const parse = (th: StageTheme): Palette => ({
    body: th.body.map(hex),
    accent: th.accent.map(hex),
    bodyAlt: th.bodyAlt.map(hex),
    accentAlt: th.accentAlt.map(hex),
    bg: hex(th.bg),
    bgAlt: hex(th.bgAlt),
    shadow: th.shadow,
    haze: th.haze,
  });
  const blend = (a: Palette, b: Palette, k: number): Palette => ({
    body: a.body.map((c, i) => mix(c, b.body[i], k)),
    accent: a.accent.map((c, i) => mix(c, b.accent[i], k)),
    bodyAlt: a.bodyAlt.map((c, i) => mix(c, b.bodyAlt[i], k)),
    accentAlt: a.accentAlt.map((c, i) => mix(c, b.accentAlt[i], k)),
    bg: mix(a.bg, b.bg, k),
    bgAlt: mix(a.bgAlt, b.bgAlt, k),
    shadow: lerp(a.shadow, b.shadow, k),
    haze: lerp(a.haze, b.haze, k),
  });
  // Paleta en uso; al cambiar de tema se funde de la anterior a la nueva.
  let palettes = parse(theme);
  let paletteFrom = palettes;
  let paletteTo = palettes;
  let themeMix = 1;

  const LEVELS = 24;
  const lut = {
    body: [] as string[],
    accent: [] as string[],
    bodyEdge: [] as string[],
    accentEdge: [] as string[],
    tone: -1,
    dim: -1,
  };
  const ramp = (p: Rgb[], i: number): Rgb => (i < 0.5 ? mix(p[0], p[1], i * 2) : mix(p[1], p[2], (i - 0.5) * 2));
  function buildLut(tone: number, dim: number) {
    if (Math.abs(tone - lut.tone) < 0.004 && Math.abs(dim - lut.dim) < 0.004) return;
    lut.tone = tone;
    lut.dim = dim;
    const back = mix(palettes.bg, palettes.bgAlt, tone);
    for (let l = 0; l <= LEVELS; l++) {
      const i = l / LEVELS;
      const b = mix(mix(ramp(palettes.body, i), ramp(palettes.bodyAlt, i), tone), back, dim);
      const a = mix(mix(ramp(palettes.accent, i), ramp(palettes.accentAlt, i), tone), back, dim);
      lut.body[l] = css(b);
      lut.accent[l] = css(a);
      lut.bodyEdge[l] = css(mix(b, mix(mix(palettes.body[0], palettes.bodyAlt[0], tone), back, dim), 0.42));
      lut.accentEdge[l] = css(mix(a, mix(mix(palettes.accent[0], palettes.accentAlt[0], tone), back, dim), 0.42));
    }
  }

  let width = 0;
  let height = 0;
  let dpr = 1;
  let mobile = false;
  let anchors: Array<{ y: number; scene: number }> = [];
  let room = { top: 0, bottom: 0 }; // hueco entre la cabecera y el titular de la portada

  // El mismo corte que el CSS (51.25rem), para que maquetación y pieza cambien a la vez.
  const mobileQuery = window.matchMedia("(max-width: 51.25rem)");

  function resize() {
    const w = window.innerWidth;
    // El alto sale del lienzo (100lvh): no cambia cuando el móvil esconde la barra de direcciones.
    const h = canvas.clientHeight || window.innerHeight;
    const d = Math.min(window.devicePixelRatio || 1, 2);
    mobile = mobileQuery.matches;
    if (w !== width || h !== height || d !== dpr) {
      width = w;
      height = h;
      dpr = d;
      canvas.width = Math.round(width * dpr);
      canvas.height = Math.round(height * dpr);
      // Cambiar el tamaño vacía el lienzo: se repinta en el acto para que no parpadee.
      if (started) draw(performance.now());
    }
    readAnchors();
  }

  function readAnchors() {
    anchors = Array.from(document.querySelectorAll<HTMLElement>("[data-stage]"))
      .map((el) => {
        const r = el.getBoundingClientRect();
        return { y: r.top + window.scrollY + r.height / 2, scene: sceneIndex.get(el.dataset.stage as SceneKey) ?? 0 };
      })
      .sort((a, b) => a.y - b.y);
    // offsetTop y no el rectángulo: el titular se desplaza con el scroll y aquí cuenta dónde está en reposo.
    // El hueco acaba donde empieza el titular, o en el elemento marcado con data-room si la figura cabe a su lado.
    const title = document.querySelector<HTMLElement>(".xp-hero__main");
    const edge = title?.querySelector<HTMLElement>("[data-room]");
    if (title) room = { top: 80, bottom: title.offsetTop + (edge?.offsetTop ?? 0) - 14 };
  }

  /** Sitio y tamaño (en píxeles) de la pieza en una escena. */
  function place(scene: SceneDef, unit: number) {
    const p = mobile ? scene.mob : scene.desk;
    const size = Math.min(p.size * unit, (p.cap ?? Infinity) * (mobile ? height : width));
    if (!mobile || !scene.fit || scene !== scenes[anchors[0]?.scene]) return { x: p.x * width, y: p.y * height, size };
    const [up, down] = scene.fit;
    const free = Math.max(0, room.bottom - room.top); // con el texto muy ampliado, el titular llega arriba
    const fitted = Math.min(size, free / (up + down));
    return { x: p.x * width, y: room.top + (free + (up - down) * fitted) / 2, size: fitted };
  }

  const pointer = { x: 0, y: 0, sx: 0, sy: 0 };
  const onPointer = (e: PointerEvent) => {
    pointer.x = (e.clientX / width) * 2 - 1;
    pointer.y = (e.clientY / height) * 2 - 1;
  };

  const bufA = new Float32Array(N * STRIDE);
  const bufB = new Float32Array(N * STRIDE);
  const VIEW = 6;
  const view = new Float32Array(N * VIEW); // x, y, profundidad, escala, giro, brillo añadido
  let pulseAt = -10; // instante en que encajó la pieza
  let wasSlotted = false;
  const order = Array.from({ length: N }, (_, i) => i);
  const live: Live = { slot: 0 };
  const L = [-0.34, 0.66, 0.67]; // luz fija respecto a la cámara
  const BASE_YAW = -Math.PI / 4;
  const BASE_PITCH = Math.atan(1 / Math.SQRT2);

  // Letras: cada una sale de donde se escribe, vuela y cae en su celda.
  const set = new Uint8Array(N_ACC);
  const grown = new Float32Array(N_ACC); // 0: punto · 1: cubo en su sitio
  const landed = new Float32Array(N_ACC).fill(9); // segundos desde que cayó
  const fromX = new Float32Array(N_ACC);
  const fromY = new Float32Array(N_ACC);
  let push = 1;
  const mono = getComputedStyle(document.documentElement).getPropertyValue("--font-geist-mono") || "monospace";

  let sigma = -1; // sin fijar: el primer fotograma arranca en la escena que toque por scroll
  let started = 0;
  let last = 0;
  let raf = 0;
  let frame = 0;
  let currentScene = -1;

  function sample(scene: SceneDef, t: number, out: Float32Array) {
    const p = scene.pts;
    for (let j = 0; j < N; j++) {
      const k = j * STRIDE;
      const s = j * 4;
      out[k] = p[s];
      out[k + 1] = p[s + 1];
      out[k + 2] = p[s + 2];
      out[k + 3] = p[s + 3];
      out[k + 4] = 0;
      if (scene.dyn && !reduce) scene.dyn(j, t, out, k, live);
    }
  }

  function tick(now: number) {
    raf = requestAnimationFrame(tick);
    draw(now);
  }

  function draw(now: number) {
    if (!started) started = now;
    const t = (now - started) / 1000;
    const dt = Math.min(0.05, Math.max(0, now - last) / 1000 || 0.016); // al cambiar de tamaño se dibuja fuera de hora
    last = now;
    frame++;

    /* escena actual según el scroll */
    let target = 0;
    if (anchors.length > 1) {
      const focus = window.scrollY + height * 0.5;
      if (focus >= anchors[anchors.length - 1].y) target = anchors.length - 1;
      else if (focus > anchors[0].y) {
        let i = 0;
        while (i < anchors.length - 2 && focus > anchors[i + 1].y) i++;
        target = i + (focus - anchors[i].y) / Math.max(1, anchors[i + 1].y - anchors[i].y);
      }
    }
    if (sigma < 0) sigma = target;
    sigma = reduce ? target : sigma + (target - sigma) * (1 - Math.exp(-dt * 7));
    const iA = Math.min(Math.max(0, Math.floor(sigma)), Math.max(0, anchors.length - 2));
    const frac = clamp01(sigma - iA);
    const T = reduce ? Math.round(frac) : smooth(0.2, 0.8, frac);
    const A = scenes[anchors[iA]?.scene ?? 0];
    const B = scenes[anchors[Math.min(iA + 1, anchors.length - 1)]?.scene ?? 0];
    const nearest = anchors[Math.min(Math.round(sigma), anchors.length - 1)]?.scene ?? 0;
    if (nearest !== currentScene) {
      currentScene = nearest;
      hooks.onScene?.(scenes[nearest].key);
    }

    live.slot += (stageBus.slot - live.slot) * (1 - Math.exp(-dt * 9));
    // La pieza acaba de encajar: sale una onda desde la esquina.
    const slotted = live.slot > 0.9;
    if (slotted && !wasSlotted) pulseAt = t;
    wasSlotted = slotted;

    for (let i = 0; i < N_ACC; i++) {
      const isSet = (stageBus.letters >>> i) & 1;
      if (isSet && !set[i]) {
        fromX[i] = stageBus.fromX;
        fromY[i] = stageBus.fromY;
        push = -push; // alterna el lado: sumados, los empujones girarían el cubo un cuarto de vuelta
        if (!reduce) stageBus.velYaw += push * 0.22;
      }
      if (set[i] !== isSet && grown[i] < 1) grown[i] = 0; // a medio camino no hay vuelta: desaparece o vuelve a salir
      set[i] = isSet;
      const before = grown[i];
      grown[i] = reduce ? isSet : clamp01(before + (isSet ? dt / 0.75 : -dt / 0.25));
      landed[i] = before < 1 && grown[i] === 1 ? 0 : landed[i] + dt;
    }

    if (themeMix < 1) {
      themeMix = Math.min(1, themeMix + dt / 0.75);
      palettes = blend(paletteFrom, paletteTo, easeInOut(themeMix));
      lut.tone = -1;
    }

    // Giro a mano: al soltar queda la inercia y después vuelve despacio a su sitio.
    if (!stageBus.dragging) {
      stageBus.dragYaw += stageBus.velYaw * dt;
      stageBus.velYaw *= Math.exp(-dt * 2.4);
      if (Math.abs(stageBus.velYaw) < 0.25) {
        const turn = Math.PI * 2; // el hueco mira al frente: se vuelve siempre a esa cara
        const rest = Math.round(stageBus.dragYaw / turn) * turn;
        stageBus.dragYaw += (rest - stageBus.dragYaw) * (1 - Math.exp(-dt * 1.6));
        stageBus.dragPitch += (0 - stageBus.dragPitch) * (1 - Math.exp(-dt * 1.6));
      }
    }

    /* posición de cada vóxel */
    sample(A, t, bufA);
    // La misma forma en el mismo sitio no se desmonta para volver a montarse.
    const same = T === 0 || (A.pts === B.pts && (mobile ? A.mob === B.mob : A.desk === B.desk));
    if (!same) sample(B, t, bufB);
    const E = easeInOut(T);
    // En tableta vertical la pieza no debe crecer con el ancho: se limita a 600 px.
    const unit = mobile ? Math.min(width, height * 0.95, 600) : Math.min(width, height * 1.25);
    const pa = place(A, unit);
    const pb = place(B, unit);
    const sizePx = lerp(pa.size, pb.size, E);
    const cx = lerp(pa.x, pb.x, E);
    const cy = lerp(pa.y, pb.y, E);
    const alpha = lerp(A.alpha, B.alpha, E);
    const dimBase = lerp(mobile ? A.mobDim : A.dim, mobile ? B.mobDim : B.dim, E);
    const dim = Math.min(0.95, dimBase * (1 + palettes.haze));
    const tone = lerp(A.tone, B.tone, E);
    const shadow = lerp(A.shadow, B.shadow, E) * palettes.shadow * (1 - dim); // lo atenuado no da sombra
    const drop = lerp(A.drop, B.drop, E);
    const lettered = lerp(A.letters ? 1 : 0, B.letters ? 1 : 0, E);
    const tumble = A.solid && B.solid ? 0 : 1;

    pointer.sx += (pointer.x - pointer.sx) * (1 - Math.exp(-dt * 4));
    pointer.sy += (pointer.y - pointer.sy) * (1 - Math.exp(-dt * 4));
    const idle = reduce ? 0 : Math.sin(t * 0.33) * 0.055;
    const parallax = finePointer && !reduce;
    const yaw = BASE_YAW + lerp(A.yaw, B.yaw, E) + idle + (parallax ? pointer.sx * 0.2 : 0) + stageBus.dragYaw;
    const pitch = BASE_PITCH + lerp(A.pitch, B.pitch, E) + (parallax ? pointer.sy * -0.09 : 0) + stageBus.dragPitch;
    const cyw = Math.cos(yaw);
    const syw = Math.sin(yaw);
    const cp = Math.cos(pitch);
    const sp = Math.sin(pitch);
    // R = Rx(pitch) · Ry(yaw)
    const r00 = cyw, r02 = syw;
    const r10 = sp * syw, r11 = cp, r12 = -sp * cyw;
    const r20 = -cp * syw, r21 = sp, r22 = cp * cyw;

    const intro = reduce ? 1 : clamp01((t - 0.1) / 2);
    const out = scenes[scenes.length - 1].pts;

    // Onda al encajar y barrido de luz cada ocho segundos (solo a pleno color).
    const pulse = reduce ? 9 : (t - pulseAt) / 0.85;
    const cycle = (t % 8) / 8;
    const sweep = reduce || dim > 0.05 || cycle > 0.24 ? 99 : -1.6 + (cycle / 0.24) * 3.2;

    for (let j = 0; j < N; j++) {
      const k = j * STRIDE;
      let x = bufA[k], y = bufA[k + 1], z = bufA[k + 2], s = bufA[k + 3], spin = bufA[k + 4];
      if (!same) {
        const e = easeInOut(clamp01(T * 1.55 - delay[j] * 0.55));
        const bx = bufB[k], by = bufB[k + 1], bz = bufB[k + 2];
        const dist = Math.hypot(bx - x, by - y, bz - z);
        x = lerp(x, bx, e);
        y = lerp(y, by, e) + Math.sin(Math.PI * e) * 0.17 * Math.min(1, dist * 1.3);
        z = lerp(z, bz, e);
        s = lerp(s, bufB[k + 3], e);
        spin = lerp(spin, bufB[k + 4], e) + turns[j] * e * tumble;
      }
      if (intro < 1) {
        const e = easeOut(clamp01(intro * 1.6 - introDelay[j] * 0.6));
        x = lerp(out[j * 4] * 1.4, x, e);
        y = lerp(out[j * 4 + 1] * 1.4 + 0.4, y, e);
        z = lerp(out[j * 4 + 2] * 1.4, z, e);
        s *= e;
        spin += (1 - e) * Math.PI;
      }
      let boost = 0;
      if (pulse < 2.2) {
        const w = pulse * 1.7 - ring[j] * 0.85;
        if (w > 0 && w < 1) {
          const bump = Math.sin(Math.PI * w);
          s *= 1 + bump * 0.085;
          boost += bump * 0.3;
        }
      }
      let fly = 1; // 0: donde se escribió la letra · 1: en su celda
      if (j >= N_BASE && lettered > 0) {
        const i = j - N_BASE;
        const sealed = reduce ? stageBus.slot : easeOut(clamp01(live.slot * 1.8 - (i / N_ACC) * 0.8));
        const dot = 0.15 + (reduce ? 0 : Math.sin(t * 1.7 - i * 0.55) * 0.035);
        s *= lerp(1, lerp(dot, 1, Math.max(easeOut(grown[i]), sealed)), lettered);
        if (set[i]) fly = easeInOut(grown[i]);
        if (landed[i] < 0.6) boost += Math.sin((landed[i] / 0.6) * Math.PI) * 0.5;
      }
      const v = j * VIEW;
      view[v] = r00 * x + r02 * z;
      view[v + 1] = r10 * x + r11 * y + r12 * z;
      view[v + 2] = r20 * x + r21 * y + r22 * z;
      view[v + 3] = s;
      view[v + 4] = spin;
      if (sweep < 9) boost += Math.max(0, 1 - Math.abs(view[v] * 0.9 + view[v + 1] * 0.6 - sweep) / 0.32) * 0.2;
      view[v + 5] = boost;
      if (fly < 1) {
        const i = j - N_BASE;
        view[v] = lerp((fromX[i] - cx) / sizePx, view[v], fly);
        view[v + 1] = lerp((cy - fromY[i]) / sizePx, view[v + 1], fly) + Math.sin(Math.PI * fly) * 0.16;
        view[v + 2] += (1 - fly) * 9; // en vuelo pasa por delante de todo
        view[v + 4] += (1 - fly) * Math.PI;
      }
    }
    order.sort((a, b) => view[a * VIEW + 2] - view[b * VIEW + 2]);

    /* dibujo */
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.clearRect(0, 0, width, height);
    if (alpha < 0.004) return;

    if (shadow > 0.01) {
      const sy0 = cy + sizePx * drop;
      ctx.save();
      ctx.translate(cx, sy0);
      ctx.scale(1, 0.2);
      const g = ctx.createRadialGradient(0, 0, 0, 0, 0, sizePx * 0.85);
      g.addColorStop(0, `rgba(0,0,0,${0.55 * shadow * alpha})`);
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, sizePx * 0.85, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    buildLut(tone, dim);
    ctx.lineJoin = "round";
    ctx.lineWidth = 1;
    ctx.globalAlpha = alpha;

    const face = (
      ox: number, oy: number,
      ux: number, uy: number, wx: number, wy: number,
      nx: number, ny: number, nz: number,
      accent: boolean,
      boost: number,
    ) => {
      ctx.beginPath();
      ctx.moveTo(ox + ux + wx, oy + uy + wy);
      ctx.lineTo(ox - ux + wx, oy - uy + wy);
      ctx.lineTo(ox - ux - wx, oy - uy - wy);
      ctx.lineTo(ox + ux - wx, oy + uy - wy);
      ctx.closePath();
      const i = clamp01((nx * L[0] + ny * L[1] + nz * L[2]) / 0.93 + boost);
      const l = Math.round(i * LEVELS);
      ctx.fillStyle = accent ? lut.accent[l] : lut.body[l];
      ctx.strokeStyle = accent ? lut.accentEdge[l] : lut.bodyEdge[l];
      ctx.fill();
      ctx.stroke();
    };

    const inked = lettered > 0.5 && dim < 0.7;
    if (inked) {
      ctx.font = `600 128px ${mono}`;
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
    }
    const ink = tone > 0.5 ? "#fff" : css(palettes.bg);

    for (let n = 0; n < N; n++) {
      const j = order[n];
      const v = j * VIEW;
      const boost = view[v + 5];
      const h = view[v + 3] * sizePx * 0.5;
      if (h < 0.35) continue;
      const px = cx + view[v] * sizePx;
      const py = cy - view[v + 1] * sizePx;
      const spin = view[v + 4];
      const c = Math.cos(spin);
      const sn = Math.sin(spin);
      // ejes locales del vóxel (giro propio sobre Y) llevados a la vista
      const ax = r00 * c - r02 * sn, ay = r10 * c - r12 * sn, az = r20 * c - r22 * sn;
      const bx = 0, by = r11, bz = r21;
      const gx = r00 * sn + r02 * c, gy = r10 * sn + r12 * c, gz = r20 * sn + r22 * c;
      const accent = j >= N_BASE;
      const sa = az >= 0 ? 1 : -1;
      const sb = bz >= 0 ? 1 : -1;
      const sg = gz >= 0 ? 1 : -1;
      // cara ±X, cara ±Y, cara ±Z: solo las que miran a la cámara
      face(px + sa * ax * h, py - sa * ay * h, bx * h, -by * h, gx * h, -gy * h, sa * ax, sa * ay, sa * az, accent, boost);
      face(px + sg * gx * h, py - sg * gy * h, ax * h, -ay * h, bx * h, -by * h, sg * gx, sg * gy, sg * gz, accent, boost);
      face(px + sb * bx * h, py - sb * by * h, ax * h, -ay * h, gx * h, -gy * h, sb * bx, sb * by, sb * bz, accent, boost);
      if (!accent || !inked || !set[j - N_BASE] || grown[j - N_BASE] < 0.25) continue;
      // La letra, impresa en las dos caras verticales que se ven.
      const print = (ox: number, oy: number, ux: number, uy: number) => {
        const k = dpr / 100;
        ctx.setTransform(ux * h * k, uy * h * k, 0, by * h * k, ox * dpr, oy * dpr);
        ctx.fillText(stageBus.glyphs[j - N_BASE] ?? "", 0, 8);
      };
      ctx.globalAlpha = alpha * clamp01(1 - dim * 1.4);
      ctx.fillStyle = ink;
      print(px + sg * gx * h, py - sg * gy * h, sg * ax, -sg * ay);
      print(px + sa * ax * h, py - sa * ay * h, -sa * gx, sa * gy);
      ctx.globalAlpha = alpha;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
    ctx.globalAlpha = 1;

    if (hooks.onAngles && frame % 5 === 0) hooks.onAngles((-yaw * 180) / Math.PI, (pitch * 180) / Math.PI);
  }

  const onVisibility = () => {
    cancelAnimationFrame(raf);
    if (!document.hidden) {
      last = performance.now();
      raf = requestAnimationFrame(tick);
    }
  };

  resize();
  const ro = new ResizeObserver(() => readAnchors());
  ro.observe(document.body);
  window.addEventListener("resize", resize);
  if (finePointer) window.addEventListener("pointermove", onPointer, { passive: true });
  document.addEventListener("visibilitychange", onVisibility);
  raf = requestAnimationFrame(tick);

  return {
    setTheme(next: StageTheme) {
      paletteFrom = palettes;
      paletteTo = parse(next);
      themeMix = reduce ? 1 : 0;
      if (reduce) {
        palettes = paletteTo;
        lut.tone = -1;
      }
    },
    destroy() {
      cancelAnimationFrame(raf);
      ro.disconnect();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", onVisibility);
    },
  };
}
