import * as THREE from 'three';
import type { Slab } from './engine';

/** What stands around the path. Everything is drawn on the site's own black, in its greys. */
export const WORLDS = [
  { name: 'commits', label: 'Commits' },
  { name: 'wire', label: 'Wire' },
  { name: 'rails', label: 'Rails' },
  { name: 'dunes', label: 'Dunes' }
] as const;
export type WorldName = (typeof WORLDS)[number]['name'];

type Setup = { slabs: Slab[]; path: THREE.Vector3[]; levels: number[]; narrow: boolean };
type Tick = { time: number; camera: THREE.Vector3; intro: number; stop: number };
export type World = { name: WorldName; group: THREE.Group; update: (tick: Tick) => void };

const hash = (x: number, y = 0) => {
  const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453;
  return s - Math.floor(s);
};

const uniforms = (slabs: Slab[]) => ({
  slabs: { value: slabs.map((s) => new THREE.Vector4(s.x + Math.sin(s.yaw) * 90, s.z + Math.cos(s.yaw) * 90, s.w, s.yaw)) },
  time: { value: 0 },
  eye: { value: new THREE.Vector3() },
  intro: { value: 0 }
});

/** Shared by every shader: fade into the black with distance, and a grain that hides banding. */
const common = (count: number) => /* glsl */ `
  uniform vec4 slabs[${count}];
  // The light a section throws on the ground before it.
  float pool(vec2 p){float l=0.;for(int i=0;i<${count};i++){vec2 q=p-slabs[i].xy;float c=cos(slabs[i].w),s=sin(slabs[i].w);
    vec2 k=vec2(max(0.,abs(q.x*c-q.y*s)-slabs[i].z*.4)/260.,(q.x*s+q.y*c)/330.);l+=exp(-dot(k,k));}return l;}
  uniform float time; uniform vec3 eye; uniform float intro;
  float rnd(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
  float vnoise(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(rnd(i),rnd(i+vec2(1,0)),f.x),mix(rnd(i+vec2(0,1)),rnd(i+vec2(1,1)),f.x),f.y);}
`;

export function createWorld(name: WorldName, setup: Setup): World {
  const build = { commits, wire, rails, dunes }[name];
  const group = new THREE.Group();
  const shared = uniforms(setup.slabs);
  const extra = build(group, setup, shared);
  dust(group, setup, shared);
  return {
    name,
    group,
    update: (tick) => {
      shared.time.value = tick.time;
      shared.eye.value.copy(tick.camera);
      shared.intro.value = tick.intro;
      if (typeof extra === 'function') extra(tick);
    }
  };
}

type Shared = ReturnType<typeof uniforms>;
type Build = (group: THREE.Group, setup: Setup, shared: Shared) => ((tick: Tick) => void) | void;

/** How far a floor point is from the path and the sections, so tall things keep clear of both. */
function clearance({ slabs, path }: Setup) {
  return (x: number, z: number) => {
    let near = 1e9;
    for (let i = 0; i < path.length; i += 2) near = Math.min(near, Math.hypot(path[i].x - x, path[i].z - z));
    for (const s of slabs) {
      const dx = x - s.x;
      const dz = z - s.z;
      const along = Math.abs(dx * Math.cos(s.yaw) - dz * Math.sin(s.yaw));
      const out = dx * Math.sin(s.yaw) + dz * Math.cos(s.yaw);
      // Behind a section is free ground; in front of it nothing may stand in the way.
      const front = out > -60 ? Math.hypot(Math.max(0, along - s.w / 2), Math.max(0, out - 1000)) : 1e9;
      near = Math.min(near, front);
    }
    return near;
  };
}

const bounds = ({ slabs }: Setup) => ({ start: 2200, end: slabs[slabs.length - 1].z - 3600 });

/** A city of the last year's GitHub days: each block is a day, as tall as it was busy. */
const commits: Build = (group, setup, shared) => {
  const pitch = 78;
  const size = 64;
  const { start, end } = bounds(setup);
  const clear = clearance(setup);
  const cols = setup.narrow ? 30 : 46;
  const rows = Math.ceil((start - end) / pitch);
  const levels = setup.levels.length ? setup.levels : [0];
  const box = new THREE.BoxGeometry(size, 1, size);
  box.translate(0, 0.5, 0);
  const mesh = new THREE.InstancedMesh(
    box,
    new THREE.ShaderMaterial({
      uniforms: shared,
      vertexShader: `${common(setup.slabs.length)}
        attribute float level; attribute float tall; varying float vLevel; varying vec3 vPos; varying vec3 vN; varying vec2 vUv2; varying float vH; varying float vP;
        void main(){
          vec4 w=instanceMatrix*vec4(0.,0.,0.,1.);
          float d=eye.z-w.z;
          float grow=smoothstep(3600.,1500.,d+rnd(w.xz)*700.)*intro;
          float h=6.+tall*grow;
          vec3 p=vec3(position.x+w.x,position.y*h+w.y,position.z+w.z);
          vPos=p;vP=pool(w.xz);vN=normal;vLevel=level;vH=h;vUv2=uv;
          gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
        }`,
      fragmentShader: `${common(setup.slabs.length)}
        varying float vLevel; varying vec3 vPos; varying vec3 vN; varying vec2 vUv2; varying float vH; varying float vP;
        void main(){
          float d=distance(vPos,eye);
          float top=step(.5,vN.y);
          vec3 base=vec3(.043,.043,.05);
          float lit=vLevel*vLevel*.8;
          // A slow band of light runs up the street ahead of the walker.
          float run=mod(eye.z-vPos.z-time*620.,5200.)/5200.;
          float band=smoothstep(.0,.03,run)*smoothstep(.16,.03,run);
          vec3 col=base+top*vec3(.93,.94,1.)*(.034+lit*.78+vP*(.10+lit*.4)+band*(.07+vLevel*.4));
          float up=vPos.y/max(vH,1.);
          col+=(1.-top)*vec3(.9,.92,1.)*(abs(vN.x)*.022+lit*.16*pow(up,3.));
          vec2 e=min(vUv2,1.-vUv2);vec2 w=fwidth(vUv2)*1.2;
          float edge=1.-min(smoothstep(0.,w.x+.0001,e.x),smoothstep(0.,w.y+.0001,e.y));
          col+=edge*vec3(.5,.51,.56)*(.13+vP*.3+lit*.5)*smoothstep(3200.,300.,d);
          float fog=smoothstep(5200.,700.,d);
          col=mix(vec3(.0353,.0353,.0431),col,fog*fog*intro);
          gl_FragColor=vec4(col+(rnd(gl_FragCoord.xy)-.5)/255.,1.);
        }`
    }),
    cols * rows
  );
  const level = new Float32Array(cols * rows);
  const tall = new Float32Array(cols * rows);
  const m = new THREE.Matrix4();
  let n = 0;
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      const x = (c - (cols - 1) / 2) * pitch;
      const z = start - r * pitch;
      // A week is a row across; the year repeats down the street.
      const l = levels[(r * 7 + (c % 7) + Math.floor(c / 7) * 91) % levels.length];
      const free = clear(x, z);
      const k = Math.min(1, Math.max(0, (free - 230) / 520));
      level[n] = l / 4;
      tall[n] = k * k * (l * 95 + hash(r, c) * 46) + (l ? 6 + l * 3 : 0);
      mesh.setMatrixAt(n, m.makeTranslation(x, -8, z));
      n++;
    }
  }
  box.setAttribute('level', new THREE.InstancedBufferAttribute(level, 1));
  box.setAttribute('tall', new THREE.InstancedBufferAttribute(tall, 1));
  mesh.frustumCulled = false;
  group.add(mesh);
};

/** The walker's path on the ground, with the corners at the stops rounded off. */
function groundLine({ path, slabs }: Setup) {
  const flat = path.map((p) => new THREE.Vector3(p.x, 0, p.z));
  let line = new THREE.CatmullRomCurve3(flat, false, 'centripetal').getSpacedPoints(slabs.length * 24);
  for (let pass = 0; pass < 14; pass++) {
    line = line.map((p, i) =>
      i === 0 || i === line.length - 1 ? p : p.clone().multiplyScalar(2).add(line[i - 1]).add(line[i + 1]).divideScalar(4)
    );
  }
  return line;
}

/** The Theme Studio bundle, laid along the path: it leads from one section into the next. */
const wire: Build = (group, setup, shared) => {
  const strands = setup.narrow ? 26 : 44;
  const lane = groundLine(setup);
  // Carry on past both ends, so the bundle has no visible tip.
  lane.unshift(new THREE.Vector3(lane[0].x, 0, lane[0].z + 1600));
  lane.push(new THREE.Vector3(lane[lane.length - 1].x * 0.3, 0, lane[lane.length - 1].z - 4200));
  const curve = new THREE.CatmullRomCurve3(lane, false, 'centripetal');
  const steps = setup.slabs.length * 90;
  const points = curve.getSpacedPoints(steps);
  const total = curve.getLength();
  const position: number[] = [];
  const data: number[] = [];
  const index: number[] = [];
  for (let s = 0; s < strands; s++) {
    const a = hash(s, 1) * Math.PI * 2;
    const r = 20 + hash(s, 2) * 150;
    const freq = 0.0012 + hash(s, 3) * 0.0016;
    for (let i = 0; i <= steps; i++) {
      const p = points[i];
      const q = points[Math.min(i + 1, steps)];
      const o = points[Math.max(i - 1, 0)];
      const len = Math.hypot(q.x - o.x, q.z - o.z) || 1;
      const nx = -(q.z - o.z) / len;
      const nz = (q.x - o.x) / len;
      const l = (i / steps) * total;
      const pinch = 0.45 + 0.55 * Math.sin(l * 0.0016 + 1) ** 2;
      const side = Math.cos(a + l * freq) * r * pinch;
      const up = 26 + (Math.sin(a + l * freq) * 0.5 + 0.5) * r * 0.42 * pinch;
      const base = position.length / 3;
      for (const e of [-1, 1]) {
        position.push(p.x + nx * side, up, p.z + nz * side);
        data.push(l, s / strands, e, hash(s, 9));
      }
      if (i < steps) index.push(base, base + 1, base + 2, base + 1, base + 3, base + 2);
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(position, 3));
  g.setAttribute('data', new THREE.Float32BufferAttribute(data, 4));
  g.setIndex(index);
  const strand = new THREE.Mesh(
    g,
    new THREE.ShaderMaterial({
      uniforms: shared,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      vertexShader: `attribute vec4 data;varying vec4 vD;varying float vDepth;varying float vWide;
        void main(){vD=data;vec4 mv=modelViewMatrix*vec4(position,1.);vDepth=-mv.z;
          // A hairline on screen however far away it is.
          vWide=max(1.5,vDepth/900.);mv.y+=data.z*vWide*.5;mv.x+=data.z*vWide*.5;gl_Position=projectionMatrix*mv;}`,
      fragmentShader: `${common(setup.slabs.length)}varying vec4 vD;varying float vDepth;
        vec3 hue(float t){return mix(mix(vec3(.36,.52,1.),vec3(.72,.45,1.),smoothstep(0.,.5,t)),vec3(1.,.55,.38),smoothstep(.5,1.,t));}
        void main(){
          float flow=vD.x*.00042-time*(.16+vD.w*.05)+vD.w*.3;
          float f=fract(flow);
          float band=smoothstep(.55,.97,f)*smoothstep(1.,.985,f);
          float edge=smoothstep(1.,.35,abs(vD.z));
          float fog=smoothstep(5200.,300.,vDepth)*smoothstep(40.,260.,vDepth);
          vec3 col=vec3(.55,.56,.66)*.62+hue(fract(vD.y+vD.x*.00006))*band*1.5+vec3(1.)*smoothstep(.93,.98,f)*band*.8;
          gl_FragColor=vec4(col*edge*fog*intro,1.);
        }`
    })
  );
  strand.frustumCulled = false;
  group.add(strand);
  // The floor only shows where the bundle's light falls on it.
  floor(group, setup, shared, `
    vec2 g=abs(fract(p/64.)-.5);vec2 w=fwidth(p/64.);
    float line=max(smoothstep(.5-w.x*1.2,.5,g.x),smoothstep(.5-w.y*1.2,.5,g.y))*smoothstep(.4,.05,max(w.x,w.y));
    float x=lane(p.y);float near=exp(-abs(p.x-x)/210.);
    float f=fract(-(p.y)*.00042-time*.18);float band=smoothstep(.4,.97,f)*smoothstep(1.,.9,f);
    col+=vec3(.5,.52,.6)*line*(.07+near*.3+pool(p)*.22)+vec3(.7,.72,.8)*pool(p)*.05+vec3(.45,.48,.9)*near*(.03+band*.10);
  `, lane);
};

/** A flat floor drawn in the shader: `body` adds light to `col` at floor point `p`. */
function floor(group: THREE.Group, setup: Setup, shared: Shared, body: string, lane?: THREE.Vector3[]) {
  const { start, end } = bounds(setup);
  const deep = start - end + 3000;
  // The path's x for every depth, so a floor can light up along it.
  const size = 256;
  const row = new Float32Array(size * 4);
  if (lane) {
    for (let i = 0; i < size; i++) {
      const z = start - (i / (size - 1)) * (start - end);
      let k = 0;
      while (k < lane.length - 2 && lane[k + 1].z > z) k++;
      const a = lane[k];
      const b = lane[k + 1];
      const f = Math.min(1, Math.max(0, (a.z - z) / Math.max(1, a.z - b.z)));
      row[i * 4] = a.x + (b.x - a.x) * f;
    }
  }
  const map = new THREE.DataTexture(row, size, 1, THREE.RGBAFormat, THREE.FloatType);
  map.needsUpdate = true;
  const mesh = new THREE.Mesh(
    new THREE.PlaneGeometry(9000, deep),
    new THREE.ShaderMaterial({
      uniforms: { ...shared, map: { value: map } },
      vertexShader: `varying vec3 vPos;void main(){vec4 w=modelMatrix*vec4(position,1.);vPos=w.xyz;gl_Position=projectionMatrix*viewMatrix*w;}`,
      fragmentShader: `${common(setup.slabs.length)}varying vec3 vPos;uniform sampler2D map;
        float lane(float z){float u=clamp((${start.toFixed(1)}-z)/${(start - end).toFixed(1)},0.,1.)*${size - 1}.;
          float i=floor(u);return mix(texelFetch(map,ivec2(int(i),0),0).r,texelFetch(map,ivec2(min(int(i)+1,${size - 1}),0),0).r,u-i);}
        void main(){vec2 p=vPos.xz;vec3 col=vec3(0.);${body}
          float d=distance(vPos,eye);float fog=smoothstep(4600.,200.,d);
          col=vec3(.0353,.0353,.0431)+col*fog*fog*intro;
          gl_FragColor=vec4(col+(rnd(gl_FragCoord.xy)-.5)/255.,1.);}`
    })
  );
  mesh.rotation.x = -Math.PI / 2;
  mesh.position.set(0, -4, (start + end) / 2);
  mesh.renderOrder = -1;
  group.add(mesh);
}

/** The site's own frame lines and hatching, folded into a hall. */
const rails: Build = (group, setup, shared) => {
  const { start, end } = bounds(setup);
  const step = 620;
  const w = setup.narrow ? 1500 : 2700;
  const h = 1500;
  const t = 3;
  const count = Math.ceil((start - end) / step);
  const bar = new THREE.BoxGeometry(1, 1, 1);
  const parts = 6;
  const mesh = new THREE.InstancedMesh(
    bar,
    new THREE.ShaderMaterial({
      uniforms: shared,
      vertexShader: `varying vec3 vPos;varying float vZ;void main(){vec4 p=instanceMatrix*vec4(position,1.);vPos=p.xyz;vZ=(instanceMatrix*vec4(0.,0.,0.,1.)).z;gl_Position=projectionMatrix*viewMatrix*p;}`,
      fragmentShader: `${common(setup.slabs.length)}varying vec3 vPos;varying float vZ;void main(){
        float d=distance(vPos,eye);float fog=smoothstep(5600.,300.,d);
        float run=mod(eye.z-vPos.z-time*760.,6200.);float band=smoothstep(900.,0.,run)*smoothstep(0.,60.,run);
        vec3 col=mix(vec3(.0353,.0353,.0431),vec3(.62,.63,.68),fog*fog*(.42+band*.58)*intro);
        gl_FragColor=vec4(col,1.);}`
    }),
    count * parts + 6
  );
  const m = new THREE.Matrix4();
  let n = 0;
  const put = (x: number, y: number, z: number, sx: number, sy: number, sz: number) => {
    m.makeScale(sx, sy, sz).setPosition(x, y, z);
    mesh.setMatrixAt(n++, m);
  };
  for (let i = 0; i < count; i++) {
    const z = start - i * step;
    put(-w / 2, h / 2, z, t, h, t);
    put(w / 2, h / 2, z, t, h, t);
    put(0, h, z, w, t, t);
    put(0, 0, z, w, t, t);
    put(-w / 2 + 90, h / 2, z, t, h, t);
    put(w / 2 - 90, h / 2, z, t, h, t);
  }
  const mid = (start + end) / 2;
  const long = start - end;
  for (const [x, y] of [[-w / 2, 0], [w / 2, 0], [-w / 2, h], [w / 2, h], [-w / 2 + 90, 0], [w / 2 - 90, 0]]) put(x, y, mid, t, t, long);
  mesh.frustumCulled = false;
  group.add(mesh);

  // Hatched panels fill every other bay of the walls, and a runner marks the way on the floor.
  const hatch = (vertical: boolean) =>
    new THREE.ShaderMaterial({
      uniforms: shared,
      transparent: true,
      depthWrite: false,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      vertexShader: `varying vec3 vPos;void main(){vec4 p=modelMatrix*vec4(position,1.);vPos=p.xyz;gl_Position=projectionMatrix*viewMatrix*p;}`,
      fragmentShader: `${common(setup.slabs.length)}varying vec3 vPos;void main(){
        float bay=mod(floor((${start.toFixed(1)}-vPos.z)/${step}.),2.);
        float s=(vPos.z+${vertical ? 'vPos.y' : 'vPos.x'})/26.;float fw=fwidth(s);
        float line=(1.-smoothstep(0.,fw*1.3,abs(fract(s)-.5)-.02))*smoothstep(.7,.12,fw)+.06*smoothstep(.12,.7,fw);
        float d=distance(vPos,eye);float fog=smoothstep(4600.,300.,d);
        float run=mod(eye.z-vPos.z-time*760.,6200.);float band=smoothstep(1100.,0.,run)*smoothstep(0.,60.,run);
        gl_FragColor=vec4(vec3(.6,.61,.66)*line*bay*fog*fog*(.28+band*.45)*intro,1.);}`
    });
  for (const x of [-w / 2, w / 2]) {
    const wall = new THREE.Mesh(new THREE.PlaneGeometry(long, h), hatch(true));
    wall.rotation.y = Math.PI / 2;
    wall.position.set(x, h / 2, mid);
    group.add(wall);
  }
  const lane = groundLine(setup);
  floor(group, setup, shared, `
    float x=lane(p.y);float a=abs(p.x-x);
    float fw=fwidth(p.x)+fwidth(p.y)*.2;
    float rail=1.-smoothstep(0.,fw*1.3,abs(a-150.)-1.);
    float s=(p.x-x+p.y)/20.;float w2=fwidth(s);
    float hat=(1.-smoothstep(0.,w2*1.3,abs(fract(s)-.5)-.03))*smoothstep(.8,.15,w2)+.08*smoothstep(.15,.8,w2);
    float run=mod(eye.z-p.y-time*760.,6200.);float band=smoothstep(1300.,0.,run)*smoothstep(0.,60.,run);
    col+=vec3(.62,.63,.68)*(rail*(.5+band*.5)+hat*step(a,150.)*(.24+band*.4)+pool(p)*.07);
  `, lane);
};

/** Low hills drawn in square dots, under a few stars. */
const dunes: Build = (group, setup, shared) => {
  const cols = setup.narrow ? 170 : 260;
  const rows = 210;
  const pitch = 30;
  const position = new Float32Array(cols * rows * 3);
  for (let r = 0, n = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++, n += 3) {
      position[n] = (c - cols / 2) * pitch;
      position[n + 2] = -r * pitch;
    }
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.BufferAttribute(position, 3));
  const near = { value: new THREE.Vector2() };
  const lane = setup.path;
  const mesh = new THREE.Points(
    g,
    new THREE.ShaderMaterial({
      uniforms: { ...shared, near, ratio: { value: Math.min(window.devicePixelRatio, 2) } },
      transparent: true,
      depthWrite: false,
      vertexShader: `${common(setup.slabs.length)}uniform vec2 near;uniform float ratio;varying float vA;
        void main(){
          vec3 p=position;p.z+=floor((eye.z+500.)/${pitch}.)*${pitch}.;
          float wide=smoothstep(420.,2100.,abs(p.x-near.x));
          float n=vnoise(p.xz*.0011+3.)*.65+vnoise(p.xz*.0031+vec2(time*.015,0.))*.35;
          float ripple=sin(p.x*.004+p.z*.006-time*.9)*9.;
          p.y=wide*n*820.+ripple*(.4+wide)-6.;
          float light=pool(p.xz);
          float crest=smoothstep(.45,.85,n)*wide;
          float spark=step(.986,rnd(p.xz+floor(time*.35+rnd(p.zx)*3.)));
          vec4 mv=viewMatrix*vec4(p,1.);
          float d=-mv.z;
          vA=(.14+crest*.7+light*.5+spark*.7*(.3+wide))*smoothstep(5600.,900.,d)*smoothstep(60.,420.,d)*intro;
          gl_PointSize=clamp(4.6*900./d,1.,9.)*ratio;
          gl_Position=projectionMatrix*mv;
        }`,
      fragmentShader: `varying float vA;void main(){gl_FragColor=vec4(vec3(.93,.94,.98),vA);}`
    })
  );
  mesh.frustumCulled = false;
  group.add(mesh);
  const stars = new Float32Array(900);
  for (let i = 0; i < 300; i++) {
    stars[i * 3] = (hash(i, 1) - 0.5) * 11000;
    stars[i * 3 + 1] = 900 + hash(i, 2) * 3800;
    stars[i * 3 + 2] = -5600 - hash(i, 3) * 1200;
  }
  const sky = new THREE.Points(
    new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(stars, 3)),
    new THREE.PointsMaterial({ color: '#a1a1aa', size: 1.3 * Math.min(window.devicePixelRatio, 2), sizeAttenuation: false })
  );
  sky.frustumCulled = false;
  group.add(sky);
  return ({ camera }) => {
    // The hills part around the walker: the low ground follows the path.
    let best = lane[0];
    for (const p of lane) if (Math.abs(p.z - camera.z) < Math.abs(best.z - camera.z)) best = p;
    near.value.x += (best.x * 0.4 - near.value.x) * 0.04;
    sky.position.z = camera.z;
  };
};

/** A few drifting specks, so there is something close by to feel the movement against. */
function dust(group: THREE.Group, setup: Setup, shared: Shared) {
  const count = setup.narrow ? 260 : 520;
  const p = new Float32Array(count * 3);
  for (let i = 0; i < count; i++) {
    p[i * 3] = (hash(i, 11) - 0.5) * 3600;
    p[i * 3 + 1] = 40 + hash(i, 12) * 1300;
    p[i * 3 + 2] = hash(i, 13) * 4000;
  }
  const mesh = new THREE.Points(
    new THREE.BufferGeometry().setAttribute('position', new THREE.BufferAttribute(p, 3)),
    new THREE.ShaderMaterial({
      uniforms: { ...shared, ratio: { value: Math.min(window.devicePixelRatio, 2) } },
      transparent: true,
      depthWrite: false,
      vertexShader: `${common(setup.slabs.length)}uniform float ratio;varying float vA;void main(){vec3 q=position;
        q.y+=sin(time*.3+q.x)*22.;q.x+=sin(time*.21+q.y*.01)*26.;
        q.z=eye.z+300.-mod(eye.z-q.z,4000.);
        vec4 mv=viewMatrix*vec4(q,1.);float d=-mv.z;
        vA=.5*smoothstep(3600.,1200.,d)*smoothstep(80.,500.,d)*intro*(.4+.6*rnd(position.xy));
        gl_PointSize=clamp(2.6*900./d,1.,5.)*ratio;gl_Position=projectionMatrix*mv;}`,
      fragmentShader: `varying float vA;void main(){gl_FragColor=vec4(.85,.86,.92,vA);}`
    })
  );
  mesh.frustumCulled = false;
  group.add(mesh);
}
