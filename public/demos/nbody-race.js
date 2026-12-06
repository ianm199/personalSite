// Two-galaxy n-body race: the same simulation on the GPU (WebGPU) and on every CPU core (Web Workers).
// Mounts into any element with a data-nbody-race attribute.

const THREADS = Math.max(1, navigator.hardwareConcurrency || 4);
const NB = { dt: 0.002, eps2: 0.0016, view: 2.5 };
const W = 640, H = 480;

const CSS = `
.nbody-race { display: grid; gap: 12px; margin: 32px 0; font-family: var(--font-mono); }
.nbody-race .controls { display: flex; flex-wrap: wrap; align-items: center; gap: 8px 12px; }
.nbody-race label { font-size: 13px; color: var(--text-muted); }
.nbody-race select, .nbody-race button {
  font: inherit; font-size: 13px; color: var(--text-primary); background: var(--bg);
  border: 1px solid var(--border); padding: 4px 12px; border-radius: 0;
}
.nbody-race button { cursor: pointer; }
.nbody-race button.primary { background: var(--text-primary); color: var(--bg); border-color: var(--text-primary); }
.nbody-race button:hover:not(:disabled) { background: var(--bg-elevated); color: var(--text-primary); }
.nbody-race button:disabled { opacity: 0.45; cursor: default; }
.nbody-race select:focus-visible, .nbody-race button:focus-visible { outline: 2px solid var(--text-primary); outline-offset: 2px; }
.nbody-race .pair { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
@media (max-width: 560px) { .nbody-race .pair { grid-template-columns: 1fr; } }
.nbody-race .side { display: grid; gap: 4px; min-width: 0; }
.nbody-race .cap { display: flex; justify-content: space-between; gap: 8px; font-size: 12px; color: var(--text-secondary); }
.nbody-race .cap .t { color: var(--text-primary); font-variant-numeric: tabular-nums; }
.nbody-race .screen { position: relative; border: 1px solid var(--border); background: var(--bg); }
.nbody-race canvas { display: block; width: 100%; height: auto; }
.nbody-race .nogpu {
  position: absolute; inset: 0; display: grid; place-items: center; padding: 12px;
  text-align: center; font-size: 12px; color: var(--text-muted); background: var(--bg);
}
.nbody-race .result { font-size: 13px; min-height: 1.7em; color: var(--text-primary); font-variant-numeric: tabular-nums; }
.nbody-race .env { font-size: 12px; color: var(--text-muted); }
`;

const MARKUP = `
<div class="controls">
  <label>Stars
    <select data-role="count">
      <option value="4096">4,096</option>
      <option value="8192">8,192</option>
      <option value="16384" selected>16,384</option>
      <option value="32768">32,768</option>
    </select>
  </label>
  <button type="button" class="primary" data-role="run" disabled>Start</button>
  <button type="button" data-role="reset" disabled>Reset</button>
</div>
<div class="pair">
  <div class="side">
    <div class="cap"><span>GPU</span><span class="t" data-role="gpu-t">–</span></div>
    <div class="screen"><canvas data-role="gpu" width="${W}" height="${H}"></canvas></div>
  </div>
  <div class="side">
    <div class="cap"><span>CPU · ${THREADS} threads</span><span class="t" data-role="cpu-t">–</span></div>
    <div class="screen"><canvas data-role="cpu" width="${W}" height="${H}"></canvas></div>
  </div>
</div>
<p class="result" data-role="result"></p>
<p class="env" data-role="env">Checking for WebGPU…</p>
`;

const NBODY_WGSL = /* wgsl */`
struct Params { n: u32, dt: f32, eps2: f32, mass: f32 }
@group(0) @binding(0) var<uniform> P: Params;
@group(0) @binding(1) var<storage, read> src: array<vec4f>;
@group(0) @binding(2) var<storage, read_write> dst: array<vec4f>;
var<workgroup> tile: array<vec2f, 256>;

@compute @workgroup_size(256)
fn main(@builtin(global_invocation_id) gid: vec3u, @builtin(local_invocation_index) li: u32) {
  let i = gid.x;
  let me = src[i];
  var acc = vec2f(0.0);
  let tiles = P.n / 256u;
  for (var t = 0u; t < tiles; t++) {
    tile[li] = src[t * 256u + li].xy;
    workgroupBarrier();
    for (var k = 0u; k < 256u; k++) {
      let d = tile[k] - me.xy;
      let inv = inverseSqrt(dot(d, d) + P.eps2);
      acc += d * (inv * inv * inv);
    }
    workgroupBarrier();
  }
  let v = me.zw + acc * P.mass * P.dt;
  dst[i] = vec4f(me.xy + v * P.dt, v);
}`;

const STARS_WGSL = /* wgsl */`
struct R { scale: vec2f, size: vec2f }
@group(0) @binding(0) var<uniform> r: R;
@group(0) @binding(1) var<storage, read> bodies: array<vec4f>;
struct VO { @builtin(position) pos: vec4f, @location(0) uv: vec2f }
@vertex fn vs(@builtin(vertex_index) vi: u32, @builtin(instance_index) ii: u32) -> VO {
  var corners = array<vec2f, 6>(vec2f(-1, -1), vec2f(1, -1), vec2f(-1, 1), vec2f(-1, 1), vec2f(1, -1), vec2f(1, 1));
  let c = corners[vi];
  var o: VO;
  o.pos = vec4f(bodies[ii].xy * r.scale + c * r.size, 0.0, 1.0);
  o.uv = c;
  return o;
}
@fragment fn fs(i: VO) -> @location(0) vec4f {
  let d = 1.0 - dot(i.uv, i.uv);
  if (d <= 0.0) { discard; }
  let a = d * d * 0.3;
  return vec4f(a, a, a, 0.0);
}`;

const WORKER_SRC = `
onmessage = (e) => {
  const { pos, start, end, n, eps2 } = e.data;
  const acc = new Float32Array((end - start) * 2);
  for (let i = start; i < end; i++) {
    const xi = pos[2 * i], yi = pos[2 * i + 1];
    let ax = 0, ay = 0;
    for (let j = 0; j < n; j++) {
      const dx = pos[2 * j] - xi, dy = pos[2 * j + 1] - yi;
      const inv = 1 / Math.sqrt(dx * dx + dy * dy + eps2);
      const inv3 = inv * inv * inv;
      ax += dx * inv3; ay += dy * inv3;
    }
    acc[2 * (i - start)] = ax; acc[2 * (i - start) + 1] = ay;
  }
  postMessage({ start, acc }, [acc.buffer]);
};`;

const fmtInt = (n) => Math.round(n).toLocaleString('en-US');
const fmtRatio = (r) => r >= 10 ? fmtInt(r) : r.toFixed(1);

function mulberry32(a) {
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Two rotating disks on a collision course. Each star orbits at the circular speed of the mass inside its radius.
function galaxies(N) {
  const rng = mulberry32(7);
  const s = new Float32Array(N * 4);
  const half = N / 2;
  const disks = [
    { x: -1.15, y: -0.4, vx: 0.17, vy: 0.04, spin: 1 },
    { x: 1.15, y: 0.4, vx: -0.17, vy: -0.04, spin: -1 },
  ];
  disks.forEach((d, gi) => {
    const radii = Array.from({ length: half }, () => 0.03 + Math.min(0.75, -0.22 * Math.log(1 - 0.995 * rng())));
    radii.sort((a, b) => a - b);
    radii.forEach((r, k) => {
      const i = gi * half + k;
      const a = rng() * Math.PI * 2;
      const menc = 0.5 * (k + 1) / half;
      const v = Math.sqrt(menc * r * r / Math.pow(r * r + NB.eps2, 1.5));
      s[i * 4] = d.x + r * Math.cos(a);
      s[i * 4 + 1] = d.y + r * Math.sin(a);
      s[i * 4 + 2] = d.vx - d.spin * v * Math.sin(a) + (rng() - 0.5) * 0.04;
      s[i * 4 + 3] = d.vy + d.spin * v * Math.cos(a) + (rng() - 0.5) * 0.04;
    });
  });
  return s;
}

async function initGPU() {
  if (!navigator.gpu) return null;
  try {
    const adapter = await navigator.gpu.requestAdapter({ powerPreference: 'high-performance' });
    if (!adapter) return null;
    const device = await adapter.requestDevice();
    // The adapter stays referenced: Chromium can lose the device once the adapter is garbage collected.
    return { adapter, device, info: adapter.info || {}, format: navigator.gpu.getPreferredCanvasFormat() };
  } catch {
    return null;
  }
}

async function mount(root) {
  if (!document.getElementById('nbody-race-css')) {
    const style = document.createElement('style');
    style.id = 'nbody-race-css';
    style.textContent = CSS;
    document.head.append(style);
  }
  root.classList.add('nbody-race');
  root.innerHTML = MARKUP;
  const el = (role) => root.querySelector(`[data-role="${role}"]`);

  const sim = {
    running: false, autoPaused: false, N: 0, gen: 0,
    cpu: { state: null, steps: 0, elapsed: 0, workers: [] },
    gpu: { steps: 0, elapsed: 0, S: 1, cur: 0, inFlight: false },
  };
  let gpu = await initGPU();

  async function setupGPU() {
    const { device, format } = gpu;
    const g = sim.gpu;
    g.ctx = el('gpu').getContext('webgpu');
    g.ctx.configure({ device, format, alphaMode: 'opaque' });
    g.params = device.createBuffer({ size: 16, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST });
    g.view = device.createBuffer({ size: 16, usage: GPUBufferUsage.UNIFORM | GPUBufferUsage.COPY_DST });
    device.queue.writeBuffer(g.view, 0, new Float32Array([1 / NB.view, W / H / NB.view, 2.6 / W, 2.6 / H]));
    g.compute = await device.createComputePipelineAsync({
      layout: 'auto', compute: { module: device.createShaderModule({ code: NBODY_WGSL }), entryPoint: 'main' },
    });
    const starModule = device.createShaderModule({ code: STARS_WGSL });
    const add = { srcFactor: 'one', dstFactor: 'one', operation: 'add' };
    g.render = await device.createRenderPipelineAsync({
      layout: 'auto',
      vertex: { module: starModule, entryPoint: 'vs' },
      fragment: { module: starModule, entryPoint: 'fs', targets: [{ format, blend: { color: add, alpha: add } }] },
    });
  }

  function resetGPU(initial) {
    const { device } = gpu;
    const g = sim.gpu;
    const N = sim.N;
    g.bufs?.forEach((b) => b.destroy());
    g.bufs = [0, 1].map(() => device.createBuffer({ size: N * 16, usage: GPUBufferUsage.STORAGE | GPUBufferUsage.COPY_DST }));
    device.queue.writeBuffer(g.bufs[0], 0, initial);
    device.queue.writeBuffer(g.params, 0, new Float32Array([0, NB.dt, NB.eps2, 1 / N]));
    device.queue.writeBuffer(g.params, 0, new Uint32Array([N]));
    const cl = g.compute.getBindGroupLayout(0);
    g.computeBG = [0, 1].map((k) => device.createBindGroup({
      layout: cl,
      entries: [
        { binding: 0, resource: { buffer: g.params } },
        { binding: 1, resource: { buffer: g.bufs[k] } },
        { binding: 2, resource: { buffer: g.bufs[1 - k] } },
      ],
    }));
    const rl = g.render.getBindGroupLayout(0);
    g.renderBG = [0, 1].map((k) => device.createBindGroup({
      layout: rl,
      entries: [{ binding: 0, resource: { buffer: g.view } }, { binding: 1, resource: { buffer: g.bufs[k] } }],
    }));
    g.cur = 0; g.steps = 0; g.elapsed = 0; g.S = 1;
    submitGPU(0);
  }

  // Runs `steps` simulation steps, then draws the newest positions. bufs[cur] always holds the newest state.
  function submitGPU(steps) {
    const { device } = gpu;
    const g = sim.gpu;
    const enc = device.createCommandEncoder();
    if (steps > 0) {
      const cp = enc.beginComputePass();
      cp.setPipeline(g.compute);
      for (let s = 0; s < steps; s++) {
        cp.setBindGroup(0, g.computeBG[g.cur]);
        cp.dispatchWorkgroups(sim.N / 256);
        g.cur ^= 1;
      }
      cp.end();
    }
    const rp = enc.beginRenderPass({
      colorAttachments: [{ view: g.ctx.getCurrentTexture().createView(), loadOp: 'clear', storeOp: 'store', clearValue: [24 / 255, 24 / 255, 27 / 255, 1] }],
    });
    rp.setPipeline(g.render);
    rp.setBindGroup(0, g.renderBG[g.cur]);
    rp.draw(6, sim.N);
    rp.end();
    device.queue.submit([enc.finish()]);
    return device.queue.onSubmittedWorkDone();
  }

  // Each frame runs as many steps as fit in about 12 ms of GPU time, and only after the previous batch finished.
  function gpuFrame() {
    const g = sim.gpu;
    if (!sim.running || g.inFlight) return;
    g.inFlight = true;
    const gen = sim.gen;
    const S = g.S;
    const t0 = performance.now();
    submitGPU(S).then(() => {
      g.inFlight = false;
      if (gen !== sim.gen) return;
      const dt = performance.now() - t0;
      g.steps += S;
      g.elapsed += dt;
      g.S = dt < 12 ? Math.min(2048, Math.ceil(S * 1.3)) : dt > 20 ? Math.max(1, Math.floor(S * 0.75)) : S;
    }, () => { g.inFlight = false; });
  }

  function drawCPU() {
    const ctx = el('cpu').getContext('2d');
    const img = ctx.createImageData(W, H);
    const d = img.data;
    for (let i = 0; i < d.length; i += 4) { d[i] = 24; d[i + 1] = 24; d[i + 2] = 27; d[i + 3] = 255; }
    const s = sim.cpu.state;
    const k = W / 2 / NB.view;
    for (let i = 0; i < sim.N; i++) {
      const px = (W / 2 + s[i * 4] * k) | 0, py = (H / 2 - s[i * 4 + 1] * k) | 0;
      if (px < 0 || py < 0 || px >= W || py >= H) continue;
      const o = (py * W + px) * 4;
      d[o] += 90; d[o + 1] += 90; d[o + 2] += 90;
    }
    ctx.putImageData(img, 0, 0);
  }

  async function cpuLoop(gen) {
    const cpu = sim.cpu;
    if (!cpu.workers.length) {
      const url = URL.createObjectURL(new Blob([WORKER_SRC], { type: 'text/javascript' }));
      for (let i = 0; i < THREADS; i++) cpu.workers.push(new Worker(url));
    }
    const N = sim.N;
    const chunk = Math.ceil(N / THREADS);
    const mass = 1 / N;
    cpu.looping = true;
    while (sim.running && gen === sim.gen) {
      const t0 = performance.now();
      const pos = new Float32Array(N * 2);
      for (let i = 0; i < N; i++) { pos[2 * i] = cpu.state[i * 4]; pos[2 * i + 1] = cpu.state[i * 4 + 1]; }
      const parts = await Promise.all(cpu.workers.map((w, k) => new Promise((resolve) => {
        const start = k * chunk, end = Math.min(N, start + chunk);
        w.onmessage = (e) => resolve(e.data);
        w.postMessage({ pos, start, end, n: N, eps2: NB.eps2 });
      })));
      if (gen !== sim.gen) break;
      const s = cpu.state;
      for (const { start, acc } of parts) {
        for (let k = 0; k < acc.length / 2; k++) {
          const i = start + k;
          s[i * 4 + 2] += acc[2 * k] * mass * NB.dt;
          s[i * 4 + 3] += acc[2 * k + 1] * mass * NB.dt;
          s[i * 4] += s[i * 4 + 2] * NB.dt;
          s[i * 4 + 1] += s[i * 4 + 3] * NB.dt;
        }
      }
      cpu.steps++;
      cpu.elapsed += performance.now() - t0;
    }
    cpu.looping = false;
    if (sim.running && gen !== sim.gen) cpuLoop(sim.gen);
  }

  const rate = (side) => side.elapsed > 0 ? side.steps / (side.elapsed / 1000) : 0;

  function frame() {
    if (!sim.running) return;
    requestAnimationFrame(frame);
    if (gpu) gpuFrame();
    drawCPU();
    const c = sim.cpu, g = sim.gpu;
    el('cpu-t').textContent = `step ${fmtInt(c.steps)} · ${rate(c).toFixed(1)}/s`;
    if (gpu) el('gpu-t').textContent = `step ${fmtInt(g.steps)} · ${fmtInt(rate(g))}/s`;
    const pairs = sim.N * sim.N;
    if (c.steps > 0 && gpu && g.steps > 0) {
      const r = rate(g) / rate(c);
      const verdict = r >= 1 ? `The GPU is ${fmtRatio(r)}× faster.` : `The CPU is ${fmtRatio(1 / r)}× faster here.`;
      el('result').textContent = `GPU: ${(rate(g) * pairs / 1e9).toFixed(1)} billion interactions/s. CPU: ${(rate(c) * pairs / 1e9).toFixed(2)} billion/s. ${verdict}`;
    } else if (c.steps > 0 && !gpu) {
      el('result').textContent = `CPU: ${(rate(c) * pairs / 1e9).toFixed(2)} billion interactions/s.`;
    }
  }

  function setRunning(on) {
    sim.running = on;
    el('run').textContent = on ? 'Pause' : 'Start';
    if (on) {
      // A loop still finishing its step picks up again by itself; starting a second one would share the workers.
      if (!sim.cpu.looping) cpuLoop(sim.gen);
      requestAnimationFrame(frame);
    }
  }

  function reset() {
    sim.gen++;
    setRunning(false);
    sim.autoPaused = false;
    sim.N = Number(el('count').value);
    const initial = galaxies(sim.N);
    sim.cpu.state = initial.slice();
    sim.cpu.steps = 0; sim.cpu.elapsed = 0;
    if (gpu) resetGPU(initial);
    drawCPU();
    el('gpu-t').textContent = gpu ? 'step 0' : 'n/a';
    el('cpu-t').textContent = 'step 0';
    el('result').textContent = '';
  }

  const cpuText = `${THREADS} CPU threads`;
  if (gpu) {
    const name = [gpu.info.vendor, gpu.info.architecture, gpu.info.description].filter(Boolean).join(' ');
    el('env').textContent = `Running on your machine. GPU: ${name || 'unnamed adapter'}. ${cpuText}.`;
    gpu.device.lost.then((info) => {
      if (info.reason !== 'destroyed') el('env').textContent = `The GPU stopped responding (${info.message}). Reload the page to try again.`;
    });
    try {
      await setupGPU();
    } catch (e) {
      el('env').textContent = `WebGPU failed to start (${e.message}). Only the CPU side will run. ${cpuText}.`;
      gpu = null;
    }
  } else {
    el('env').textContent = `WebGPU is not available in this browser, so only the CPU side runs. Chrome, Edge and Safari support it. ${cpuText}.`;
  }
  if (!gpu) {
    const msg = document.createElement('div');
    msg.className = 'nogpu';
    msg.textContent = 'WebGPU is not available here.';
    el('gpu').parentElement.append(msg);
  }

  reset();
  el('run').disabled = false;
  el('reset').disabled = false;
  el('run').addEventListener('click', () => { sim.autoPaused = false; setRunning(!sim.running); });
  el('reset').addEventListener('click', reset);
  el('count').addEventListener('change', reset);

  // Pause while scrolled out of view so the race never burns a reader's battery in the background.
  new IntersectionObserver(([entry]) => {
    if (!entry.isIntersecting && sim.running) { sim.autoPaused = true; setRunning(false); }
    else if (entry.isIntersecting && sim.autoPaused) { sim.autoPaused = false; setRunning(true); }
  }).observe(root);
}

document.querySelectorAll('[data-nbody-race]').forEach(mount);
