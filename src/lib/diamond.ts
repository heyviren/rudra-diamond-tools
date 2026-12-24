/**
 * Real-time 3D round-brilliant diamond (plain WebGL2, no library).
 * The stone is the intersection of 73 facet planes; the shader follows each light
 * ray through the stone and splits red/green/blue on the way out for the "fire".
 */
type Plane = [number, number, number, number];

function brilliantCut(): Float32Array {
  const rad = Math.PI / 180;
  const table = 0.56; // table size relative to the girdle
  const girdle = 0.02;
  const top = girdle + (1 - table) * Math.tan(34.5 * rad);
  const planes: Plane[] = [[0, 1, 0, top]];
  /** `count` facets tilted by `tilt`, each touching radius r at height y (dir: 1 crown, -1 pavilion). */
  const ring = (count: number, offset: number, tilt: number, r: number, y: number, dir: 1 | -1) => {
    const s = Math.sin(tilt * rad);
    const c = Math.cos(tilt * rad);
    for (let k = 0; k < count; k++) {
      const a = (offset + (360 / count) * k) * rad;
      planes.push([s * Math.cos(a), dir * c, s * Math.sin(a), s * r + dir * c * y]);
    }
  };
  const half = Math.cos(11.25 * rad);
  ring(8, 0, 34.5, 1, girdle, 1); // crown mains
  ring(8, 22.5, 21, table * Math.cos(22.5 * rad), top, 1); // stars
  ring(16, 11.25, 39.5, half, girdle, 1); // upper girdle
  ring(16, 11.25, 90, half, 0, 1); // girdle
  ring(8, 0, 40.8, 1, -girdle, -1); // pavilion mains
  ring(16, 11.25, 42.2, half, -girdle, -1); // lower girdle
  return new Float32Array(planes.flat());
}

const VERT = `#version 300 es
void main(){ vec2 p = vec2((gl_VertexID<<1)&2, gl_VertexID&2); gl_Position = vec4(p*2.-1.,0.,1.); }`;

const FRAG = `#version 300 es
precision highp float;
#define N 73
uniform vec4 uP[N];
uniform vec2 uRes;
uniform mat3 uR;      // stone -> world
uniform vec2 uLight;  // follows the pointer
out vec4 o;

float panel(vec3 d, vec3 l, vec2 size, float soft){
  float k = dot(d,l); if(k <= 0.) return 0.;
  vec3 u = normalize(cross(vec3(0.,1.,.01), l)), v = cross(l,u);
  vec2 q = abs(vec2(dot(d,u), dot(d,v))/k) - size;
  return smoothstep(soft, -soft, max(q.x,q.y));
}
// jeweller's studio in the brand colours: white lamps, magenta and blue side lights
vec3 studio(vec3 d){
  vec3 c = mix(vec3(.02,.015,.10), vec3(.24,.26,.50), smoothstep(-.7,.9,d.y));
  c += vec3(4.2,4.2,4.4)*panel(d, normalize(vec3(uLight.x,uLight.y+.75,.75)), vec2(.34,.34), .06);
  c += vec3(2.4)*panel(d, normalize(vec3(-.55,.9,-.35)), vec2(.42,.2), .06);
  c += vec3(1.9)*panel(d, normalize(vec3(.35,.25,1.)), vec2(.16,.5), .05);
  c += vec3(2.7,.12,1.35)*panel(d, normalize(vec3(1.,.15,.15)), vec2(.34,.8), .12);
  c += vec3(.35,.55,2.9)*panel(d, normalize(vec3(-1.,.05,.3)), vec2(.30,.9), .12);
  c += vec3(1.5,1.4,1.9)*panel(d, normalize(vec3(.1,-1.,.3)), vec2(.5,.16), .08);
  return c;
}
float fresnel(float c){ return .172 + .828*pow(clamp(1.-c,0.,1.), 5.); }

vec4 trace(vec2 frag){
  vec2 uv = (frag*2.-uRes)/uRes.x*1.14;
  vec3 ro = vec3(0.,0.,6.), rd = normalize(vec3(uv,-6.));
  vec3 p = ro*uR + vec3(0.,-.27,0.), d = rd*uR;
  float a = -1e9, b = 1e9; vec3 n = vec3(0.,1.,0.);
  for(int i=0;i<N;i++){
    float k = dot(uP[i].xyz,d), t = (uP[i].w-dot(uP[i].xyz,p))/k;
    if(k < 0.){ if(t > a){ a = t; n = uP[i].xyz; } } else b = min(b,t);
  }
  if(b <= a) return vec4(0.);
  float edge = smoothstep(0., .09, b-a);
  float f = fresnel(-dot(d,n));
  vec3 col = f*studio(uR*reflect(d,n));
  float left = 1.-f;
  p += d*a; d = refract(d, n, 1./2.42);
  for(int j=0;j<6;j++){
    float t = 1e9;
    for(int i=0;i<N;i++){
      float k = dot(uP[i].xyz,d);
      if(k > 1e-4){ float s = max(0.,(uP[i].w-dot(uP[i].xyz,p))/k); if(s < t && (s > 1e-4 || k > .02)){ t = s; n = uP[i].xyz; } }
    }
    p += d*t;
    vec3 g = refract(d,-n,2.42);
    float r = 1.;
    if(dot(g,g) > .5){
      r = fresnel(dot(g,n));
      vec3 x = refract(d,-n,2.36), y = refract(d,-n,2.50);
      if(dot(y,y) < .5) y = g;
      col += left*(1.-r)*vec3(studio(uR*x).r, studio(uR*g).g, studio(uR*y).b);
    }
    left *= r;
    if(left < .03) break;
    d = reflect(d,n);
  }
  col += left*studio(uR*d)*.35;
  col = col/(1.+col*.42);
  return vec4(pow(col, vec3(1./1.9)), 1.)*edge;
}
void main(){
  o = min(trace(gl_FragCoord.xy), 1.);
}`;

/** Starts the diamond on a canvas. Returns a clean-up function, or null when WebGL2 is unavailable. */
export function startDiamond(canvas: HTMLCanvasElement, onReady: () => void, onLost: () => void): (() => void) | null {
  const gl = canvas.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: "low-power" });
  if (!gl) return null;
  const program = gl.createProgram();
  for (const [type, src] of [
    [gl.VERTEX_SHADER, VERT],
    [gl.FRAGMENT_SHADER, FRAG],
  ] as const) {
    const sh = gl.createShader(type)!;
    gl.shaderSource(sh, src);
    gl.compileShader(sh);
    gl.attachShader(program, sh);
  }
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) return null;
  gl.useProgram(program);
  const loc = (n: string) => gl.getUniformLocation(program, n);
  gl.uniform4fv(loc("uP"), brilliantCut());
  const uRes = loc("uRes");
  const uR = loc("uR");
  const uLight = loc("uLight");

  const calm = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const restPitch = 0.5;
  let yaw = 0.3;
  let pitch = restPitch;
  let vYaw = 0;
  let vPitch = 0;
  let light = [0.25, 0.2];
  const lightTo = [0.25, 0.2];
  let quality = Math.max(1.6, Math.min(window.devicePixelRatio || 1, 2));
  let drag: { id: number; x: number; y: number } | null = null;
  let visible = true;
  let raf = 0;
  let last = 0;
  let ready = false;
  let slow = 0;

  const draw = () => {
    const w = Math.max(1, Math.round(canvas.clientWidth * quality));
    const h = Math.max(1, Math.round(canvas.clientHeight * quality));
    if (canvas.width !== w || canvas.height !== h) {
      canvas.width = w;
      canvas.height = h;
    }
    gl.viewport(0, 0, w, h);
    const [cy, sy, cp, sp] = [Math.cos(yaw), Math.sin(yaw), Math.cos(pitch), Math.sin(pitch)];
    // column-major Rx(pitch) * Ry(yaw)
    gl.uniformMatrix3fv(uR, false, [cy, sp * sy, -cp * sy, 0, cp, sp, sy, -sp * cy, cp * cy]);
    gl.uniform2f(uRes, w, h);
    gl.uniform2f(uLight, light[0], light[1]);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    if (!ready) {
      ready = true;
      onReady();
    }
  };

  const frame = (now: number) => {
    raf = 0;
    const gap = now - last;
    const dt = Math.min(gap, 50) / 1000;
    last = now;
    // Weaker phones: lower the resolution step by step until it runs smoothly.
    slow = gap > 26 && gap < 500 ? slow + 1 : Math.max(0, slow - 1);
    if (slow > 20 && quality > 0.75) {
      quality = Math.max(0.75, quality * 0.8);
      slow = 0;
    }
    if (!drag) {
      yaw += (calm ? 0 : 0.28 * dt) + vYaw * dt;
      pitch += vPitch * dt + (restPitch - pitch) * Math.min(1, dt * 1.6);
      const keep = Math.exp(-dt * 2.2);
      vYaw *= keep;
      vPitch *= keep;
    }
    light = light.map((v, i) => v + (lightTo[i] - v) * Math.min(1, dt * 5));
    draw();
    const settled = calm && !drag && Math.abs(vYaw) < 0.01 && Math.abs(pitch - restPitch) < 0.002;
    if (!settled) wake();
  };
  const wake = () => {
    if (!raf && visible && !document.hidden) raf = requestAnimationFrame(frame);
  };

  const down = (e: PointerEvent) => {
    drag = { id: e.pointerId, x: e.clientX, y: e.clientY };
    vYaw = vPitch = 0;
    canvas.setPointerCapture(e.pointerId);
    wake();
  };
  const move = (e: PointerEvent) => {
    if (e.pointerType === "mouse" && !calm) {
      const r = canvas.getBoundingClientRect();
      lightTo[0] = Math.max(-1.2, Math.min(1.2, ((e.clientX - r.left) / r.width - 0.5) * 1.2));
      lightTo[1] = Math.max(-0.5, Math.min(0.9, (0.5 - (e.clientY - r.top) / r.height) * 1.2));
    }
    if (!drag || drag.id !== e.pointerId) return;
    const dx = (e.clientX - drag.x) * 0.011;
    const dy = (e.clientY - drag.y) * 0.011;
    drag.x = e.clientX;
    drag.y = e.clientY;
    yaw += dx;
    pitch = Math.max(-0.9, Math.min(1.5, pitch + dy));
    vYaw = Math.max(-9, Math.min(9, dx * 45));
    vPitch = Math.max(-5, Math.min(5, dy * 30));
  };
  const up = (e: PointerEvent) => {
    if (drag?.id === e.pointerId) drag = null;
    wake();
  };
  const lost = (e: Event) => {
    e.preventDefault();
    cancelAnimationFrame(raf);
    visible = false;
    onLost();
  };

  const io = new IntersectionObserver(([e]) => {
    visible = e.isIntersecting;
    last = performance.now();
    wake();
  });
  io.observe(canvas);
  const ro = new ResizeObserver(wake);
  ro.observe(canvas);
  const hero = canvas.closest("section") ?? canvas;
  canvas.addEventListener("pointerdown", down);
  hero.addEventListener("pointermove", move as EventListener, { passive: true });
  canvas.addEventListener("pointerup", up);
  canvas.addEventListener("pointercancel", up);
  canvas.addEventListener("webglcontextlost", lost);
  document.addEventListener("visibilitychange", wake);

  return () => {
    cancelAnimationFrame(raf);
    visible = false;
    io.disconnect();
    ro.disconnect();
    canvas.removeEventListener("pointerdown", down);
    hero.removeEventListener("pointermove", move as EventListener);
    canvas.removeEventListener("pointerup", up);
    canvas.removeEventListener("pointercancel", up);
    canvas.removeEventListener("webglcontextlost", lost);
    document.removeEventListener("visibilitychange", wake);
  };
}
