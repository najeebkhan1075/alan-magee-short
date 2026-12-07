// Alan Magee, Saint-Nazaire, 3 Jan 1943. Timed to words.json (208 words, 57.528 s).
export const FPS = 30;
export const TOTAL = 1726;
export const D0 = 0.0;
export const PARK: V3 = [150, D0, -150];
export const POND_AT: V3 = [150, D0, -150];
export type V3 = [number, number, number];
export const clamp01 = (x: number) => Math.max(0, Math.min(1, x));
export const smooth = (x: number) => { const u = clamp01(x); return u * u * (3 - 2 * u); };
export const easeOut = (u: number) => 1 - (1 - clamp01(u)) ** 4;
export const EXPLODE = 31.501; // glass shattered (kick)
export const HIT = 18.121; // wing hit (kick)
export const FLAK = 14.387; // turret wrecked
export const PATCH = 25.635; // Luckily
export const KETTLE = 34.361; // snow analogy
export type Light = "day" | "golden";
export type Crowd = "none";
export type ShotDef = { id: number; a: number; b: number; light: Light; crowd: Crowd; tau: (t: number) => number; towns?: boolean };
export const SHOTS: ShotDef[] = [
  { id: 1, a: 0, b: 126, light: "golden", crowd: "none", tau: (t) => t },
  { id: 2, a: 126, b: 295, light: "day", crowd: "none", tau: (t) => t },
  { id: 3, a: 295, b: 405, light: "day", crowd: "none", tau: (t) => t },
  { id: 4, a: 405, b: 527, light: "day", crowd: "none", tau: (t) => t },
  { id: 5, a: 527, b: 667, light: "day", crowd: "none", tau: (t) => t },
  { id: 6, a: 667, b: 769, light: "day", crowd: "none", tau: (t) => t },
  { id: 7, a: 769, b: 930, light: "day", crowd: "none", tau: (t) => t },
  { id: 8, a: 930, b: 1031, light: "day", crowd: "none", tau: (t) => t },
  { id: 9, a: 1031, b: 1230, light: "day", crowd: "none", tau: (t) => t },
  { id: 10, a: 1230, b: 1369, light: "golden", crowd: "none", tau: (t) => t },
  { id: 11, a: 1369, b: 1493, light: "golden", crowd: "none", tau: (t) => t },
  { id: 12, a: 1493, b: 1596, light: "day", crowd: "none", tau: (t) => t },
  { id: 13, a: 1596, b: 1726, light: "golden", crowd: "none", tau: (t) => t },
];
export const XFADE: Record<number, number> = { 9: 8, 11: 8, 12: 8, 13: 8 };
export const FLASH_AT = 126;
export const shotAt = (f: number) => SHOTS.find((s) => f >= s.a && f < s.b) ?? SHOTS[SHOTS.length - 1];
export const layersAt = (f: number): { id: number; alpha: number }[] => {
  for (const s of SHOTS) {
    const x = XFADE[s.id];
    if (x && f >= s.a - x / 2 && f < s.a + x / 2) return [{ id: s.id - 1, alpha: 1 }, { id: s.id, alpha: (f - (s.a - x / 2) + 1) / (x + 1) }];
  }
  return [{ id: shotAt(f).id, alpha: 1 }];
};

// ---------------- camera (bridge grammar: glides 18-40 f, creeping holds, rolls) ----------------
export type Cam = { pos: V3; look: V3; fov: number; roll: number };
type Shot = Partial<Cam> & { pos: V3; look: V3 };
type Key = { f: number; dur?: number; cut?: boolean; s: (f: number) => Shot };
export const glide = (u: number) => { const x = clamp01(u); return x * x * x * (x * (6 * x - 15) + 10); };
const mix = (a: Cam, b: Cam, k: number): Cam => ({
  pos: a.pos.map((v, i) => v + (b.pos[i] - v) * k) as V3, look: a.look.map((v, i) => v + (b.look[i] - v) * k) as V3,
  fov: a.fov + (b.fov - a.fov) * k, roll: a.roll + (b.roll - a.roll) * k,
});
const full = (c: Shot): Cam => ({ fov: 40, roll: 0, ...c });
const run = (keys: Key[], f: number) => {
  let cur = full(keys[0].s(f));
  for (let i = 1; i < keys.length; i++) {
    const k = keys[i];
    if (f < k.f) break;
    cur = k.cut ? full(k.s(f)) : mix(cur, full(k.s(f)), glide((f - k.f) / (k.dur ?? 24)));
  }
  return cur;
};
const T = (f: number) => f / FPS;
const pushK = (f: number, f0: number, rate: number, punch = 0, n = 35) => {
  const x = Math.max(0, f - f0);
  let s = rate * x;
  if (punch > rate) for (let i = 0; i < Math.min(x, n); i++) s += (punch - rate) * Math.max(0, Math.min(1, (i + 0.5) / 8, (n - i - 0.5) / 8));
  return Math.exp(-s);
};
const dolly = (pos: V3, look: V3, k: number, rest: Partial<Cam> = {}): Shot =>
  ({ pos: [look[0] + (pos[0] - look[0]) * k, look[1] + (pos[1] - look[1]) * k, look[2] + (pos[2] - look[2]) * k], look, ...rest });
const zoom = (pos: V3, look: V3, fov: number, k: number, rest: Partial<Cam> = {}): Shot =>
  ({ pos, look, fov: (360 / Math.PI) * Math.atan(Math.tan((fov * Math.PI) / 360) * k), ...rest });


const S1a=(f:number)=>dolly([15,19,29],[0,11.5,0],pushK(f,0,0.0018),{fov:47});
const S1b=(f:number)=>dolly([10,16,24],[0,10.5,0],pushK(f,64,0.0018),{fov:44,roll:0.035});
const S2a=(f:number)=>dolly([-14,23,40],[0,16,-4],pushK(f,126,0.0018),{fov:46});
const S2b=(f:number)=>dolly([13,20,35],[1,16,-2],pushK(f,215,0.0018),{fov:44,roll:0.035});
const S3a=(f:number)=>dolly([19,10.5,27],[0,15,0],pushK(f,295,0.0018),{fov:45});
const S3b=(f:number)=>dolly([12,11,22],[0,14.8,0],pushK(f,355,0.0018),{fov:43,roll:0.035});
const S4a=(f:number)=>dolly([-20,12.5,31],[0,15.5,0],pushK(f,405,0.0018),{fov:45});
const S4b=(f:number)=>dolly([-12,11.5,25],[0,15,0],pushK(f,470,0.0018),{fov:43,roll:-0.035});
const S5a=(f:number)=>dolly([27,27,46],[0,15,0],pushK(f,527,0.0018),{fov:46});
const S5b=(f:number)=>dolly([19,23,38],[0,14,0],pushK(f,600,0.0018),{fov:44,roll:0.04});
const S6a=(f:number)=>dolly([8,19,21],[0,15.5,0],pushK(f,667,0.0016),{fov:44});
const S6b=(f:number)=>dolly([-7,17.5,19],[0,15.2,0],pushK(f,720,0.0016),{fov:43,roll:-0.04});
const S7a=(f:number)=>dolly([23,19,37],[0,9,0],pushK(f,769,0.0018),{fov:46});
const S7b=(f:number)=>dolly([13,15,29],[0,9.5,0],pushK(f,855,0.0018),{fov:44,roll:0.035});
const S8a=(f:number)=>dolly([9,5.5,17],[0,2.8,0],pushK(f,930,0.0016),{fov:44});
const S8b=(f:number)=>dolly([5,4.6,14],[0,2.4,0],pushK(f,982,0.0016),{fov:42,roll:-0.03});
const S9a=(f:number)=>dolly([POND_AT[0]-7.5,5.5,POND_AT[2]-11.5],[POND_AT[0],1.9,POND_AT[2]+4],pushK(f,1031,0.0016),{fov:44});
const S9b=(f:number)=>dolly([POND_AT[0]+7.5,5.5,POND_AT[2]-11.5],[POND_AT[0],1.9,POND_AT[2]+4],pushK(f,1135,0.0016),{fov:44,roll:0.035});
const S10a=(f:number)=>dolly([11,8,20],[0,7.6,0],pushK(f,1230,0.0016),{fov:45});
const S10b=(f:number)=>dolly([-10,7.5,21],[0,7.4,0],pushK(f,1302,0.0016),{fov:43,roll:-0.035});
const S11a=(f:number)=>dolly([7,4.5,14],[0,2.4,0],pushK(f,1369,0.0016),{fov:44});
const S11b=(f:number)=>dolly([-6,4,12.5],[0,2.3,0],pushK(f,1435,0.0016),{fov:42,roll:0.03});
const S12a=(f:number)=>dolly([-17,7.5,28],[1,3.6,0],pushK(f,1493,0.0018),{fov:46});
const S12b=(f:number)=>dolly([15,7,27],[1,3.8,0],pushK(f,1548,0.0018),{fov:44,roll:0.035});
const S13a=(f:number)=>zoom([12,6.5,22],[0,3.6,1],46,pushK(f,1596,0.0016));
const S13b=(f:number)=>dolly([8,5.4,18],[0,3.2,1.5],pushK(f,1665,0.0016),{fov:43,roll:-0.035});
const CAMS: Record<number, Key[]> = {
 1:[{f:0,s:S1a},{f:64,dur:26,s:S1b}],
 2:[{f:126,s:S2a},{f:215,dur:26,s:S2b}],
 3:[{f:295,s:S3a},{f:355,dur:26,s:S3b}],
 4:[{f:405,s:S4a},{f:470,dur:26,s:S4b}],
 5:[{f:527,s:S5a},{f:600,dur:26,s:S5b}],
 6:[{f:667,s:S6a},{f:720,dur:26,s:S6b}],
 7:[{f:769,s:S7a},{f:855,dur:26,s:S7b}],
 8:[{f:930,s:S8a},{f:982,dur:26,s:S8b}],
 9:[{f:1031,s:S9a},{f:1135,dur:26,s:S9b}],
 10:[{f:1230,s:S10a},{f:1302,dur:26,s:S10b}],
 11:[{f:1369,s:S11a},{f:1435,dur:26,s:S11b}],
 12:[{f:1493,s:S12a},{f:1548,dur:26,s:S12b}],
 13:[{f:1596,s:S13a},{f:1665,dur:26,s:S13b}],
};

const KICKS: [number, number][] = [[FLAK, 0.7], [HIT, 1.0], [EXPLODE, 1.0]];
export const kickAt = (t: number) => {
  let a = 0;
  for (const [t0, g] of KICKS) {
    const n = Math.floor((t - t0) * FPS + 1e-6);
    if (n >= 0 && n < 7) a += g * (n % 2 ? -1 : 1) * (1 - n / 7) ** 1.5;
  }
  return a;
};
export const camAt = (id: number, f: number): Cam => {
  const c = run(CAMS[id], f), a = kickAt(SHOTS[id - 1].tau(T(f)));
  if (!a) return c;
  const d: V3 = [c.look[0] - c.pos[0], c.look[1] - c.pos[1], c.look[2] - c.pos[2]];
  const L = Math.hypot(...d), h = Math.hypot(d[0], d[2]) || 1;
  const m = (3 / 640) * Math.tan((c.fov * Math.PI) / 360) * L * a;
  return { ...c, look: [c.look[0] - (d[2] / h) * m, c.look[1] + 0.6 * m, c.look[2] + (d[0] / h) * m], roll: c.roll + a * 0.004 };
};
export const keyEnd = (id: number, f: number) => {
  let e = 0;
  for (const k of CAMS[id]) if (f >= k.f) e = k.f + (k.cut ? 0 : k.dur ?? 24);
  return Math.max(f, e);
};

// ---------------- lens ----------------
export type Dof = { f: number; dur?: number; cInf: number; focus?: (f: number) => V3 };
export const DOF: Dof[] = [
 {f:0,cInf:0},{f:126,cInf:0},{f:295,cInf:6,focus:()=>[1,15.5,0]},{f:405,cInf:5,focus:()=>[0,15.5,0]},
 {f:527,cInf:0},{f:667,cInf:9,focus:()=>[0,15.5,0]},{f:769,cInf:0},
 {f:930,cInf:8,focus:()=>[0,2.6,0]},{f:1031,cInf:10,focus:()=>[POND_AT[0],1.8,POND_AT[2]+4]},
 {f:1230,cInf:5,focus:()=>[0,8,0]},{f:1369,cInf:9,focus:()=>[0,2.5,0]},{f:1493,cInf:0},{f:1596,cInf:6,focus:()=>[0,3,-1]},
];
export const dofAt = (f: number) => {
  let i = 0; while (i + 1 < DOF.length && f >= DOF[i + 1].f) i++;
  const d = DOF[i], p = DOF[Math.max(0, i - 1)];
  const k = d.dur ? Math.min(1, (f - d.f) / d.dur) : 1;
  return { cInf: p.cInf + (d.cInf - p.cInf) * k, focus: d.focus };
};
export const focusAt = (id: number, f: number): V3 => {
  const d = dofAt(f);
  return d.focus ? d.focus(f) : camAt(id, f).look;
};

export type Fg = { a: number; b: number; kit: string; pos: V3; s?: number; yaw?: number };
export const FOREGROUND: Fg[] = [];
