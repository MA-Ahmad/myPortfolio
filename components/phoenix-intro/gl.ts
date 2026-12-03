import { GRID_B64, GRID_FRAMES, GRID_H, GRID_W } from './grid-data';

/** Heat (0-255) to colour, measured from the reference recording. */
const RAMP: number[][] = [
  [0, 0, 0, 0],
  [5, 26, 0, 0],
  [15, 38, 3, 0],
  [25, 53, 10, 3],
  [35, 71, 16, 4],
  [45, 92, 21, 6],
  [55, 112, 25, 10],
  [65, 133, 30, 9],
  [75, 154, 35, 11],
  [85, 174, 39, 12],
  [95, 193, 45, 12],
  [105, 207, 53, 14],
  [115, 219, 62, 16],
  [125, 230, 72, 18],
  [135, 239, 82, 20],
  [145, 248, 95, 20],
  [155, 253, 105, 24],
  [165, 252, 122, 33],
  [175, 251, 138, 42],
  [185, 249, 153, 51],
  [195, 247, 170, 63],
  [205, 249, 184, 87],
  [215, 246, 200, 130],
  [225, 247, 212, 168],
  [240, 245, 238, 225],
  [255, 253, 252, 250]
];

const VS = `attribute vec2 aPos; varying vec2 vUv; void main(){ vUv=aPos*0.5+0.5; gl_Position=vec4(aPos,0.0,1.0); }`;

const FS = `
precision highp float;
varying vec2 vUv;
uniform sampler2D uRamp;
uniform vec2 uRes; uniform float uProf[9]; uniform float uC2,uPh;
uniform vec3 uShadow; uniform vec2 uShadowS;
uniform sampler2D uGrid; uniform float uF0,uF1,uFm,uGain;
uniform sampler2D uFire; uniform vec4 uFireRect; uniform float uFireGain;
float prof(float d){
  float c0=.005,c1=.015,c2=.0275,c3=.045,c4=.0675,c5=.095,c6=.13,c7=.175,c8=.3;
  if(d<c0) return uProf[0];
  if(d<c1) return mix(uProf[0],uProf[1],(d-c0)/(c1-c0));
  if(d<c2) return mix(uProf[1],uProf[2],(d-c1)/(c2-c1));
  if(d<c3) return mix(uProf[2],uProf[3],(d-c2)/(c3-c2));
  if(d<c4) return mix(uProf[3],uProf[4],(d-c3)/(c4-c3));
  if(d<c5) return mix(uProf[4],uProf[5],(d-c4)/(c5-c4));
  if(d<c6) return mix(uProf[5],uProf[6],(d-c5)/(c6-c5));
  if(d<c7) return mix(uProf[6],uProf[7],(d-c6)/(c7-c6));
  if(d<c8) return mix(uProf[7],uProf[8],(d-c7)/(c8-c7));
  return uProf[8];
}
void main(){
  vec2 px=vec2(vUv.x, 1.0-vUv.y)*uRes; // css px, y down
  float W=uRes.x, H=uRes.y, m=min(W,H);
  float dx=min(px.x,W-px.x), dy=min(px.y,H-px.y);
  // rounded (smooth-min) distance so the corners don't show a mitre seam
  float k=0.09*m; float hh=max(k-abs(dx-dy),0.0)/k;
  float d=max(0.0,(min(dx,dy)-hh*hh*k*0.25))/m;
  float P=2.0*(W+H);
  float pTB=(px.y<H*0.5 ? px.x : W+H+(W-px.x))/P;
  float pLR=(px.x>=W*0.5 ? W+px.y : 2.0*W+H+(H-px.y))/P;
  float lTB=max(0.0,1.0+uC2*cos(12.566371*pTB+uPh));
  float lLR=max(0.0,1.0+uC2*cos(12.566371*pLR+uPh));
  float wTB=smoothstep(-0.07*m,0.07*m,dx-dy);
  // measured light field (20x14 cells, two frames blended, 5-tap blur)
  vec2 g=vec2(px.x/W, clamp(px.y/H*${GRID_H}.0,0.5,${GRID_H}.0-0.5));
  float f0=0.0, f1=0.0;
  for(int k=0;k<5;k++){
    vec2 o = k==0 ? vec2(0.0) : (k==1 ? vec2(0.6,0.0) : (k==2 ? vec2(-0.6,0.0) : (k==3 ? vec2(0.0,0.6) : vec2(0.0,-0.6))));
    vec2 gg=vec2(g.x+o.x/${GRID_W}.0, clamp(g.y+o.y,0.5,${GRID_H}.0-0.5));
    float wk = k==0 ? 0.4 : 0.15;
    f0+=wk*texture2D(uGrid,vec2(gg.x,(uF0*${GRID_H}.0+gg.y)/${GRID_H * GRID_FRAMES}.0)).r;
    f1+=wk*texture2D(uGrid,vec2(gg.x,(uF1*${GRID_H}.0+gg.y)/${GRID_H * GRID_FRAMES}.0)).r;
  }
  float field=mix(f0,f1,uFm)*255.0*uGain;
  // thin bright rim the coarse grid can't hold
  float rim=max(0.0,prof(d)-prof(0.05))*mix(lLR,lTB,wTB);
  float glow=field+rim;
  // dark head/body silhouette behind the bird
  vec2 sd=(px-uShadow.xy)/uShadowS;
  glow*=1.0-uShadow.z*0.6*exp(-dot(sd,sd));
  // the bird: heat lifted from the reference recording, placed by the avatar
  vec2 fu=(px-uFireRect.xy)/uFireRect.zw;
  float fire=0.0;
  if(uFireGain>0.0 && fu.x>0.0 && fu.x<1.0 && fu.y>0.0 && fu.y<1.0)
    fire=texture2D(uFire,fu).r*255.0*uFireGain;
  float heat=glow+fire;
  vec3 col=texture2D(uRamp,vec2(clamp(heat/256.0,0.0,1.0),0.5)).rgb;
  float a=clamp(heat/10.0,0.0,0.97);
  gl_FragColor=vec4(col*a,a);
}`;

export type GlFrame = {
  W: number;
  H: number;
  prof: number[];
  c2: number;
  ph: number;
  gridF: number;
  gain: number;
  shadow: number;
  cx: number;
  cy: number;
  sx: number;
  sy: number;
  /** css px: left, top, width, height of the fire frame */
  fireRect: [number, number, number, number];
  fireGain: number;
};

export type GlRenderer = {
  resize(pxW: number, pxH: number): void;
  /** Upload the fire video's current frame. */
  uploadFire(src: TexImageSource): void;
  draw(f: GlFrame): void;
};

function compile(gl: WebGLRenderingContext, type: number, src: string) {
  const s = gl.createShader(type)!;
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s) || 'shader');
  return s;
}

function tex(gl: WebGLRenderingContext) {
  const t = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, t);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  return t;
}

export function createGLRenderer(canvas: HTMLCanvasElement): GlRenderer | null {
  let gl: WebGLRenderingContext | null = null;
  try {
    gl = canvas.getContext('webgl', {
      premultipliedAlpha: true,
      alpha: true,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'high-performance'
    });
  } catch {
    gl = null;
  }
  if (!gl) return null;
  const g = gl;
  let prog: WebGLProgram;
  try {
    prog = g.createProgram()!;
    g.attachShader(prog, compile(g, g.VERTEX_SHADER, VS));
    g.attachShader(prog, compile(g, g.FRAGMENT_SHADER, FS));
    g.linkProgram(prog);
    if (!g.getProgramParameter(prog, g.LINK_STATUS)) throw new Error('link');
  } catch {
    return null;
  }
  let lost = false;
  canvas.addEventListener('webglcontextlost', (e) => {
    e.preventDefault();
    lost = true;
  });

  const quad = g.createBuffer();
  g.bindBuffer(g.ARRAY_BUFFER, quad);
  g.bufferData(g.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), g.STATIC_DRAW);

  const lut = new Uint8Array(256 * 4);
  for (let x = 0; x < 256; x++) {
    let k = 1;
    while (k < RAMP.length - 1 && RAMP[k][0] < x) k++;
    const a = RAMP[k - 1];
    const b = RAMP[k];
    const u = Math.max(0, Math.min(1, (x - a[0]) / Math.max(1, b[0] - a[0])));
    for (let c = 0; c < 3; c++) lut[x * 4 + c] = Math.round(a[c + 1] + (b[c + 1] - a[c + 1]) * u);
    lut[x * 4 + 3] = 255;
  }
  const rampTex = tex(g);
  g.texImage2D(g.TEXTURE_2D, 0, g.RGBA, 256, 1, 0, g.RGBA, g.UNSIGNED_BYTE, lut);

  const raw = atob(GRID_B64);
  const cells = new Uint8Array(raw.length);
  for (let k = 0; k < raw.length; k++) cells[k] = raw.charCodeAt(k);
  const gridTex = tex(g);
  g.pixelStorei(g.UNPACK_ALIGNMENT, 1);
  g.texImage2D(g.TEXTURE_2D, 0, g.LUMINANCE, GRID_W, GRID_H * GRID_FRAMES, 0, g.LUMINANCE, g.UNSIGNED_BYTE, cells);

  const fireTex = tex(g);
  g.texImage2D(g.TEXTURE_2D, 0, g.RGB, 1, 1, 0, g.RGB, g.UNSIGNED_BYTE, new Uint8Array(3));

  const U = (n: string) => g.getUniformLocation(prog, n);
  const u = {
    ramp: U('uRamp'),
    grid: U('uGrid'),
    fire: U('uFire'),
    res: U('uRes'),
    prof: U('uProf'),
    c2: U('uC2'),
    ph: U('uPh'),
    shadow: U('uShadow'),
    shadowS: U('uShadowS'),
    f0: U('uF0'),
    f1: U('uF1'),
    fm: U('uFm'),
    gain: U('uGain'),
    fireRect: U('uFireRect'),
    fireGain: U('uFireGain')
  };
  const aPos = g.getAttribLocation(prog, 'aPos');
  let fw = 1;
  let fh = 1;

  return {
    resize(pxW, pxH) {
      fw = Math.max(1, Math.round(pxW));
      fh = Math.max(1, Math.round(pxH));
      canvas.width = fw;
      canvas.height = fh;
    },
    uploadFire(src) {
      if (lost) return;
      g.bindTexture(g.TEXTURE_2D, fireTex);
      g.pixelStorei(g.UNPACK_FLIP_Y_WEBGL, false);
      try {
        g.texImage2D(g.TEXTURE_2D, 0, g.RGB, g.RGB, g.UNSIGNED_BYTE, src);
      } catch {
        /* a frame that isn't decoded yet */
      }
    },
    draw(f) {
      if (lost) return;
      g.bindFramebuffer(g.FRAMEBUFFER, null);
      g.viewport(0, 0, fw, fh);
      g.clearColor(0, 0, 0, 0);
      g.clear(g.COLOR_BUFFER_BIT);
      g.useProgram(prog);
      g.activeTexture(g.TEXTURE0);
      g.bindTexture(g.TEXTURE_2D, rampTex);
      g.uniform1i(u.ramp, 0);
      g.activeTexture(g.TEXTURE1);
      g.bindTexture(g.TEXTURE_2D, gridTex);
      g.uniform1i(u.grid, 1);
      g.activeTexture(g.TEXTURE2);
      g.bindTexture(g.TEXTURE_2D, fireTex);
      g.uniform1i(u.fire, 2);
      const gf = Math.max(0, Math.min(GRID_FRAMES - 1, f.gridF));
      const g0 = Math.floor(gf);
      g.uniform1f(u.f0, g0);
      g.uniform1f(u.f1, Math.min(GRID_FRAMES - 1, g0 + 1));
      g.uniform1f(u.fm, gf - g0);
      g.uniform1f(u.gain, f.gain);
      g.uniform2f(u.res, f.W, f.H);
      g.uniform1fv(u.prof, f.prof);
      g.uniform1f(u.c2, f.c2);
      g.uniform1f(u.ph, f.ph);
      g.uniform3f(u.shadow, f.cx, f.cy, f.shadow);
      g.uniform2f(u.shadowS, f.sx, f.sy);
      g.uniform4f(u.fireRect, f.fireRect[0], f.fireRect[1], f.fireRect[2], f.fireRect[3]);
      g.uniform1f(u.fireGain, f.fireGain);
      g.bindBuffer(g.ARRAY_BUFFER, quad);
      g.enableVertexAttribArray(aPos);
      g.vertexAttribPointer(aPos, 2, g.FLOAT, false, 0, 0);
      g.drawArrays(g.TRIANGLE_STRIP, 0, 4);
    }
  };
}
