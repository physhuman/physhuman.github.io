// Hero figure: a 70 kg body lifting a box, solved as a quasi-static sagittal model.
// The trunk lean is found so that the combined centre of mass stays over the foot.
const G = 9.81, BODY = 70;
const footX = p => mix(0.12, 0.06, Math.pow(p, 0.45)); // target for the combined centre of mass, inside the foot
const LEN = { shank: 0.43, thigh: 0.42, trunk: 0.50, upper: 0.30, fore: 0.30 };
const rad = d => d * Math.PI / 180, mix = (a, b, t) => a + (b - a) * t;
const lerp = (a, b, t) => [mix(a[0], b[0], t), mix(a[1], b[1], t)];

function build(p, load, lean) {
  const ts = rad(mix(34, 3, p)), tt = rad(mix(96, 3, p));
  const ankle = [0, 0.08];
  const knee = [LEN.shank * Math.sin(ts), ankle[1] + LEN.shank * Math.cos(ts)];
  const hip = [knee[0] - LEN.thigh * Math.sin(tt), knee[1] + LEN.thigh * Math.cos(tt)];
  const sh = [hip[0] + LEN.trunk * Math.sin(lean), hip[1] + LEN.trunk * Math.cos(lean)];
  const head = [sh[0] + 0.21 * Math.sin(lean * 0.55), sh[1] + 0.21 * Math.cos(lean * 0.55)];
  let hand = [mix(0.42 - load * 0.003, 0.33, p), mix(0.31, 1.0, p)];
  let dx = hand[0] - sh[0], dy = hand[1] - sh[1], d = Math.hypot(dx, dy);
  const max = LEN.upper + LEN.fore - 0.005, short = Math.max(0, d - max);
  if (d > max) { hand = [sh[0] + dx / d * max, sh[1] + dy / d * max]; d = max; }
  const a = Math.acos(Math.min(1, d / 2 / LEN.upper)), dir = Math.atan2(hand[1] - sh[1], hand[0] - sh[0]) - a;
  const elbow = [sh[0] + LEN.upper * Math.cos(dir), sh[1] + LEN.upper * Math.sin(dir)];
  const parts = [[0.029, [0.05, 0.03]], [0.093, lerp(knee, ankle, 0.44)], [0.2, lerp(hip, knee, 0.42)],
    [0.5, lerp(hip, sh, 0.52)], [0.08, head], [0.054, lerp(sh, elbow, 0.5)], [0.044, lerp(elbow, hand, 0.6)]];
  let mx = load * hand[0], my = load * hand[1], hipM = load * (hand[0] - hip[0]);
  parts.forEach(([f, c], i) => { mx += f * BODY * c[0]; my += f * BODY * c[1]; if (i > 2) hipM += f * BODY * (c[0] - hip[0]); });
  const M = BODY + load;
  return { ankle, knee, hip, sh, head, elbow, hand, lean, short, com: [mx / M, my / M], force: M * G, hipM: hipM * G };
}
function solve(p, load) {
  let lo = rad(-25), hi = rad(88);
  for (let i = 0; i < 26; i++) { const m = (lo + hi) / 2; build(p, load, m).com[0] > footX(p) ? hi = m : lo = m; }
  return build(p, load, (lo + hi) / 2);
}

if (typeof document !== "undefined") {
  const svg = document.getElementById("lift"), S = 330, X = x => 215 + x * S, Y = y => 640 - y * S;
  const pt = q => X(q[0]).toFixed(1) + " " + Y(q[1]).toFixed(1);
  const limb = (a, b, ra, rb, c) => { // tapered capsule
    const x1 = X(a[0]), y1 = Y(a[1]), x2 = X(b[0]), y2 = Y(b[1]), t = Math.atan2(y2 - y1, x2 - x1), o = Math.acos(Math.max(-1, Math.min(1, (ra - rb) / Math.hypot(x2 - x1, y2 - y1))));
    const f = (x, y, r, s) => (x + r * Math.cos(t + s * o)).toFixed(1) + " " + (y + r * Math.sin(t + s * o)).toFixed(1);
    return `<path class="${c}" d="M${f(x1, y1, ra, 1)}L${f(x2, y2, rb, 1)}A${rb} ${rb} 0 0 0 ${f(x2, y2, rb, -1)}L${f(x1, y1, ra, -1)}A${ra} ${ra} 0 0 0 ${f(x1, y1, ra, 1)}Z"/>`;
  };
  const arrow = (x, y1, y2, c) => { const s = Math.sign(y2 - y1); return `<path class="${c}" d="M${x} ${y1}V${y2 - s * 14}"/><path class="${c} tip" d="M${x - 9} ${y2 - s * 16}L${x} ${y2}L${x + 9} ${y2 - s * 16}Z"/>`; };
  const out = id => document.getElementById(id);
  let load = 15, p = 0.45;
  const draw = () => {
    const k = solve(p, load), b = 44 + load * 1.3, hx = X(k.hand[0]), hy = Y(k.hand[1]);
    const bx = hx - b * 0.42, by = Math.min(hy - b * 0.35, 640 - b), cx = X(k.com[0]), cy = Y(k.com[1]);
    let ghosts = "", path = "";
    for (let i = 0; i <= 6; i++) { const g = solve(i / 6, load); ghosts += `<path class="ghost" d="M${pt(g.ankle)}L${pt(g.knee)}L${pt(g.hip)}L${pt(g.sh)}"/><circle class="gdot" cx="${X(g.head[0])}" cy="${Y(g.head[1])}" r="27"/>`; path += (i ? "L" : "M") + pt(g.com); }
    const foot = `<path class="near" d="M${X(-0.075)} 640q-4-30 18-38l24-2q26 22 58 26q14 3 13 14z"/>`;
    svg.innerHTML = ghosts +
      limb(k.sh, k.elbow, 16, 12, "far") + limb(k.elbow, k.hand, 12, 8, "far") +
      foot + limb(k.knee, k.ankle, 21, 12, "near") + limb(k.hip, k.knee, 33, 21, "near") +
      limb(k.hip, k.sh, 31, 38, "trunk") + limb(k.sh, k.head, 15, 15, "trunk") +
      `<ellipse class="near" cx="${X(k.head[0])}" cy="${Y(k.head[1])}" rx="28" ry="35" transform="rotate(${(k.lean * 0.55 * 57.3).toFixed(1)} ${X(k.head[0])} ${Y(k.head[1])})"/>` +
      `<rect class="box" x="${bx}" y="${by}" width="${b}" height="${b}" rx="3"/><path class="tape" d="M${bx + b * 0.42} ${by}h${b * 0.16}v${b}h${-b * 0.16}z"/>` +
      limb(k.sh, k.elbow, 17, 13, "arm") + limb(k.elbow, k.hand, 13, 9, "arm") +
      [k.ankle, k.knee, k.hip, k.sh, k.elbow].map(q => `<circle class="joint" cx="${X(q[0])}" cy="${Y(q[1])}" r="5"/>`).join("") +
      `<path class="compath" d="${path}"/><path class="plumb" d="M${cx} ${cy}V640"/>` +
      arrow(cx, 640, 640 - k.force * 0.2, "force") + arrow(bx + b / 2, by + b / 2, by + b / 2 + 22 + load * G * 0.2, "weight") +
      `<circle class="com" cx="${cx}" cy="${cy}" r="10"/><path class="comq" d="M${cx} ${cy}v-10a10 10 0 0 1 10 10zM${cx} ${cy}v10a10 10 0 0 1-10-10z"/>`;
    out("f-force").textContent = Math.round(k.force) + " N";
    out("f-hip").textContent = Math.round(k.hipM) + " N·m";
    out("f-lean").textContent = Math.round(k.lean * 57.3) + "°";
  };
  const slider = out("phase"), still = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let play = !still, seen = true, t0 = 0, last = 0;
  const btn = out("play"), label = () => btn.textContent = play ? "Pause" : "Play";
  const setP = v => { p = v; slider.value = Math.round(v * 100); draw(); };
  const tick = t => {
    if (play && seen && t - last > 32) { t0 += Math.min(60, t - last); last = t; setP((1 - Math.cos(t0 / 1500 + 1.47)) / 2); }
    requestAnimationFrame(tick);
  };
  slider.addEventListener("input", () => { play = false; label(); p = slider.value / 100; draw(); });
  btn.addEventListener("click", () => { play = !play; t0 = (Math.acos(1 - 2 * p) - 1.47) * 1500; label(); });
  document.querySelectorAll("[name=load]").forEach(r => r.addEventListener("change", () => { load = +r.value; draw(); }));
  new IntersectionObserver(e => seen = e[0].isIntersecting).observe(svg);
  setP(0.45); label(); requestAnimationFrame(tick);
} else for (const m of [5, 15, 25]) for (const q of [0, .25, .5, .75, 1]) { const k = solve(q, m); console.log(m, q, 'lean', (k.lean * 57.3).toFixed(1), 'comx', k.com[0].toFixed(3), 'short', k.short.toFixed(3), 'hand', k.hand.map(v => v.toFixed(2)).join(), 'hipM', k.hipM.toFixed(0)); }
