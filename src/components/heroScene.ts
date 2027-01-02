import { isStill, onStill } from "@/lib/still";

/*
  Brings the opening photograph to life. The photograph is drawn again on a
  canvas laid exactly over it, where the leaves breathe and steam leaves the
  cup. hero-leaves.webp says which parts of the picture are leaf, so the cup,
  the table and the pot never move. It starts after the page has loaded, stops
  off screen, and the plain photograph stays underneath if WebGL 2 is missing.
*/
const VERT = "attribute vec2 p;varying vec2 v;void main(){v=p*.5+.5;gl_Position=vec4(p,0.,1.);}";
const FRAG = `precision highp float;
varying vec2 v;uniform sampler2D photo,leaf;uniform float t,on;
float h(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
  return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fbm(vec2 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*n(p);p=p*2.03+17.;a*=.5;}return s;}
void main(){
  vec2 u=vec2(v.x,1.-v.y);
  float m=texture2D(leaf,u).r*on;
  float gust=.55+.45*sin(t*.31)*sin(t*.17+1.);
  vec2 d=vec2(sin(t*.9+u.x*5.+u.y*3.),.6*sin(t*.7+u.x*7.))*.0042*gust*smoothstep(.02,.62,u.y);
  vec3 c=texture2D(photo,u-d*m).rgb;
  /* Steam, measured up from the coffee. */
  float y=(.765-u.y)/.5;
  if(y>0.&&y<1.){
    float drift=(fbm(vec2(y*2.2-t*.28,t*.07))-.47)*.34*y+(fbm(vec2(y*6.-t*.6,9.))-.47)*.06*smoothstep(0.,.3,y);
    float x=u.x-.465-drift;
    float w=.085+.10*y;
    float body=exp(-x*x/(w*w));
    vec2 q=vec2(x*9.,y*3.2-t*.34);
    q+=1.5*vec2(fbm(q+t*.06),fbm(q+5.2));
    float s=fbm(q*1.15);
    float wisps=smoothstep(.36,.68,s)+.22*smoothstep(.03,0.,abs(s-.5));
    float a=body*wisps*smoothstep(0.,.10,y)*pow(1.-y,1.25)*1.2*on;
    c=mix(c,vec3(1.,.965,.9),clamp(a,0.,.68));
  }
  gl_FragColor=vec4(c,1.);
}`;

const loadImage = (src: string) =>
  new Promise<HTMLImageElement>((ok, no) => {
    const i = new Image();
    i.onload = () => ok(i);
    i.onerror = no;
    i.src = src;
  });

async function run(canvas: HTMLCanvasElement, img: HTMLImageElement, leafSrc: string, signal: AbortSignal) {
  const [leaf] = await Promise.all([loadImage(leafSrc), img.decode()]);
  if (signal.aborted) return;
  const gl = canvas.getContext("webgl2", { alpha: false, antialias: false, powerPreference: "low-power" });
  if (!gl) return;

  const prog = gl.createProgram();
  for (const [type, src] of [[gl.VERTEX_SHADER, VERT], [gl.FRAGMENT_SHADER, FRAG]] as const) {
    const s = gl.createShader(type)!;
    gl.shaderSource(s, src);
    gl.compileShader(s);
    gl.attachShader(prog, s);
  }
  gl.linkProgram(prog);
  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return;
  gl.useProgram(prog);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0);
  gl.bindAttribLocation(prog, 0, "p");
  gl.vertexAttribPointer(gl.getAttribLocation(prog, "p"), 2, gl.FLOAT, false, 0, 0);
  [img, leaf].forEach((source, unit) => {
    gl.activeTexture(gl.TEXTURE0 + unit);
    gl.bindTexture(gl.TEXTURE_2D, gl.createTexture());
    gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGB, gl.RGB, gl.UNSIGNED_BYTE, source);
    for (const side of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, side, gl.CLAMP_TO_EDGE);
    gl.generateMipmap(gl.TEXTURE_2D);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
  });
  gl.uniform1i(gl.getUniformLocation(prog, "photo"), 0);
  gl.uniform1i(gl.getUniformLocation(prog, "leaf"), 1);
  const T = gl.getUniformLocation(prog, "t");
  const ON = gl.getUniformLocation(prog, "on");

  const size = () => {
    const w = Math.round(Math.min(canvas.clientWidth * Math.min(devicePixelRatio, 2), img.naturalWidth));
    canvas.width = w;
    canvas.height = Math.round(w * 1.5);
    gl.viewport(0, 0, w, canvas.height);
  };
  size();

  let clock = 20;
  let on = 0;
  let last = 0;
  let raf = 0;
  let seen = true;
  const frame = (now: number) => {
    raf = requestAnimationFrame(frame);
    if (now - last < 32) return;
    const dt = Math.min((now - last) / 1000, 0.1);
    last = now;
    clock += dt;
    on = Math.min(1, on + dt / 2.5);
    gl.uniform1f(T, clock);
    gl.uniform1f(ON, on);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    canvas.dataset.on = "";
  };
  const check = () => {
    const go = seen && !isStill() && !document.hidden;
    if (go && !raf) raf = requestAnimationFrame(frame);
    if (!go && raf) {
      cancelAnimationFrame(raf);
      raf = 0;
    }
  };
  const io = new IntersectionObserver(([e]) => {
    seen = e.isIntersecting;
    check();
  });
  io.observe(canvas);
  const ro = new ResizeObserver(size);
  ro.observe(canvas);
  const off = onStill(check);
  document.addEventListener("visibilitychange", check);
  canvas.addEventListener("webglcontextlost", () => delete canvas.dataset.on);
  check();
  signal.addEventListener("abort", () => {
    cancelAnimationFrame(raf);
    io.disconnect();
    ro.disconnect();
    off();
    document.removeEventListener("visibilitychange", check);
  });
}

export function startHero(canvas: HTMLCanvasElement, img: HTMLImageElement, leafSrc: string) {
  const stop = new AbortController();
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};
  let wait = 0;
  const begin = () => {
    wait = window.setTimeout(() => run(canvas, img, leafSrc, stop.signal).catch(() => {}), 2400);
  };
  if (document.readyState === "complete") begin();
  else window.addEventListener("load", begin, { once: true, signal: stop.signal });
  return () => {
    clearTimeout(wait);
    stop.abort();
  };
}
