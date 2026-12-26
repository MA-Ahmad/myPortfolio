/*! curved-3d 0.1.0 | MIT | includes three.js, MIT, (c) three.js authors */
/* eslint-disable */
const Ir=(r,e=0,t=1)=>Math.min(t,Math.max(e,r)),Bt=(r,e,t)=>{const i=Ir((r-e)/(t-e));return i*i*(3-2*i)},Ph=([r,e,t])=>r+e+t>1.5,Wo=(r,e)=>{const t=r.x+(e.x-r.x)*.5;return{a:{x:t,y:r.y},b:{x:t,y:e.y}}},Dh=(r,e,t)=>{const{a:i,b:n}=Wo(r,e),a=(s,o,c,l)=>(1-t)**3*s+3*(1-t)**2*t*o+3*(1-t)*t*t*c+t**3*l;return{x:a(r.x,i.x,n.x,e.x),y:a(r.y,i.y,n.y,e.y)}};class Uh{constructor(e,t){this.canvas=e,this.parts=t,this.g=e.getContext("2d");const i=getComputedStyle(e);this.sans=i.fontFamily,this.mono=i.getPropertyValue("--curve-mono").trim()||"monospace"}canvas;parts;dots=[];active=0;picked=-1;onActive=()=>{};g;strength=[];areas=[];passed=[];room=new Map;head=0;readout=1;inset=0;sans="sans-serif";mono="monospace";noteAt(e){return this.areas.find(t=>e.x>=t.x&&e.x<=t.x+t.w&&e.y>=t.y&&e.y<=t.y+t.h)?.note??null}draw(e){const{canvas:t,g:i}=this,{view:n,open:a}=e,s=Math.min(2,window.devicePixelRatio||1),[o,c]=[Math.round(n.width*s),Math.round(n.height*s)];(t.width!==o||t.height!==c)&&(t.width=o,t.height=c),i.setTransform(s,0,0,s,0,0),i.clearRect(0,0,n.width,n.height);const l=Bt(a,.55,1);l<=0||(this.measures(e,l),this.passed=[],this.wires(e,l),this.areas=[],n.width>=1024&&this.notes(e,l),this.parts.progress&&this.progress(e,l),this.parts.rulers&&this.rulers(e,l))}fade(e,t){return Bt(e,-10,t*.08)*(1-Bt(e,t*.84,t*.97))}progress({scan:e,path:t,scroll:i,view:n,track:a},s){const{g:o}=this,c=e.width/2+e.gutter,l=t.project(c+25,a.y-i);this.head=l.y;const d=!this.areas.some(g=>g.note.side>0&&l.y>g.y-14&&l.y<g.y+g.h+14),h=l.x<n.width-44;this.readout+=((d&&h?1:0)-this.readout)*.16,this.inset+=((h?0:1)-this.inset)*.16,o.font=`500 ${Ir(12.5*l.scale,10,16)}px ${this.mono}`,o.textBaseline="middle";const u=.95*s*Bt(l.y,-10,24)*(1-Bt(l.y,n.height*.95,n.height)),p=`${Math.round(a.done*100)}%`;for(const[g,v,f]of[[this.readout,"left",l.x],[this.inset,"right",t.project(c-22,a.y-i).x]]){if(g<.01)continue;o.textAlign=v;const m=v==="right"&&Ph(e.ground)?"20,20,24":"255,255,255";o.fillStyle=`rgba(${m},${u*g})`,o.fillText(p,f,l.y)}}rulers({scan:e,path:t,scroll:i,view:n},a){const{g:s}=this,o=e.width/2+e.gutter;s.textBaseline="middle";const c=Math.max(0,Math.ceil((i+t.top)/500)*500);for(let l=c;l<=Math.min(e.height,i+t.bottom);l+=500)for(const d of[-1,1]){const h=t.project(d*(o+25),l-i);if(this.areas.some(v=>v.note.side===d&&h.y>v.y-12&&h.y<v.y+v.h+12)||d>0&&Math.abs(h.y-this.head)<20)continue;s.font=`${Ir(11.5*h.scale,8,15)}px ${this.mono}`;const u=s.measureText(String(l)).width+4;if(d<0?h.x<u:h.x>n.width-u)continue;const p=this.dots,g=d<0?this.free(`${l}`,h.x-u,h.y-7,u,14)*(p.length&&h.x-u<p[0].x+12&&h.y>p[0].y-16&&h.y<p[p.length-1].y+16?0:1):1;s.textAlign=d<0?"right":"left",s.fillStyle=`rgba(255,255,255,${.5*g*a*this.fade(h.y,n.height)})`,s.fillText(String(l),h.x,h.y)}}measures({labels:e,path:t,scroll:i,view:n,things:a},s){const{g:o}=this;o.textBaseline="middle";for(const c of e){const l=a.shown[c.thing]??1,d=c.y-i;if(d<t.top-100||d>t.bottom+100)continue;const h=t.project(c.x,d,c.h),u=this.fade(h.y,n.height)*(1-Bt(d,t.bottom*.45,t.bottom*.8));u<=.01||h.x<56||h.x>n.width-56||(o.font=`${Ir(12*h.scale,8.5,14)}px ${this.mono}`,o.textAlign=c.align<0?"right":c.align>0?"left":"center",o.fillStyle=`rgba(255,255,255,${.62*s*u*l*l})`,o.fillText(c.text,h.x,h.y))}}wires({scan:e,path:t,scroll:i,ahead:n,view:a,track:s,things:o},c){const{g:l,dots:d}=this,h=e.sections[0]?.y??0,u=h+(i-n+t.current-h)*Bt(s.done,0,.07),p=u+Math.max(0,e.height-u)*Bt(s.done,.8,1);let g=0;if(e.sections.forEach((M,w)=>{M.y<=p&&(g=w)}),e.sections[this.picked]&&(g=this.picked),g!==this.active&&(this.active=g,this.onActive(g)),o.wire=[],!d.length)return;e.sections.forEach((M,w)=>{this.strength[w]=(this.strength[w]??0)+((w===g?1:0)-(this.strength[w]??0))*.12});const v=-(e.width/2+e.gutter),f=e.sections.flatMap(({targets:M},w)=>M.map(x=>({target:x,i:w}))).flatMap(({target:M,i:w})=>{const x=d[w],S=this.strength[w];if(!x||S<.01)return[];const E=M.y-i;if(E<t.top||E>t.bottom)return[];const A=t.project(M.x,E,M.h),_=M.x-v>170?t.project(v,E,M.h):A,R=S*c*Bt(A.y,-10,50)*(1-Bt(A.y,a.height*.8,a.height*.95))*Bt(_.x-x.x,16,60);return R<=.01?[]:[{dot:x,rim:_,p:A,alpha:R,lit:S,pale:M.pale}]});for(const{dot:M,rim:w,alpha:x,lit:S}of f){if(x<.05)continue;const E=Array.from({length:33},(A,_)=>Dh(M,w,_/32));this.passed.push(...E),S>.4&&o.wire.push(...E)}const m=[{ink:"255,255,255"}];if(f.some(M=>M.pale)){const M=new Path2D,[w,x]=[t.top,t.bottom];for(let E=0;E<=40;E++){const A=t.project(v,w+(x-w)*E/40);M.lineTo(A.x,A.y)}M.lineTo(a.width,a.height*2),M.lineTo(a.width,-a.height);const S=new Path2D(M);S.rect(-a.width,-a.height*4,a.width*4,a.height*12),m[0].area=S,m.push({ink:"20,20,24",area:M,pale:!0},{ink:"255,255,255",area:M,pale:!1})}for(const{ink:M,area:w,pale:x}of m){l.save(),w&&l.clip(w,"evenodd"),l.lineWidth=1;for(const{dot:S,rim:E,p:A,alpha:_,lit:R,pale:T}of f){if(x!==void 0&&x!==T)continue;const{a:C,b:P}=Wo(S,E);l.strokeStyle=`rgba(${M},${.55*_})`;const N=Math.hypot(A.x-S.x,A.y-S.y)*1.3;l.setLineDash(R>.985?[]:[N*R,N*2]),l.beginPath(),l.moveTo(S.x,S.y),l.bezierCurveTo(C.x,C.y,P.x,P.y,E.x,E.y),l.lineTo(A.x,A.y),l.stroke(),l.setLineDash([]),l.fillStyle=`rgba(${M},${_})`,l.beginPath(),l.arc(A.x,A.y,2.2*R,0,6.2832),l.fill()}l.restore()}}free(e,t,i,n,a){const s=this.passed.some(l=>l.x>t-8&&l.x<t+n+8&&l.y>i-6&&l.y<i+a+6),o=this.room.get(e)??(s?0:1),c=o+((s?0:1)-o)*.16;return this.room.set(e,c),c}notes({scan:e,path:t,scroll:i,view:n,hit:a},s){const{g:o}=this,c=e.width/2+e.gutter;o.textBaseline="alphabetic";for(const l of e.notes){const d=l.y-i;if(d<t.top||d>t.bottom)continue;const h=t.project(l.x,d,l.h),{side:u}=l,p=Ir(17*h.scale,11,21),g=20*h.scale,v=h.y-g,f=t.project(u*c,d).x+u*22*h.scale;o.font=`500 ${p}px ${this.sans}`;const m=o.measureText(l.text).width,M=u<0?f-m-200:n.width-24-f-m,w=s*this.fade(h.y,n.height)*Bt(M,-6,14)*(u<0?this.free(`${l.text} ${l.y}`,f-m,v-p*1.7,m,p*1.7+4):1);if(w<=.01)continue;const x=a.link===l.link?1:0,S=o.createLinearGradient(f,0,f+u*(m+40),0);S.addColorStop(0,`rgba(3,3,4,${.92*w})`),S.addColorStop(.75,`rgba(3,3,4,${.92*w})`),S.addColorStop(1,"rgba(3,3,4,0)"),o.fillStyle=S,o.fillRect(u<0?f-m-40:f,v-p*1.7,m+40,p*1.7),o.strokeStyle=`rgba(255,255,255,${(.42+.4*x)*w})`,o.lineWidth=1,o.beginPath(),o.moveTo(h.x,h.y),o.lineTo(h.x+u*g,v),o.lineTo(f+u*(m+6),v),o.stroke(),o.fillStyle=`rgba(255,255,255,${w})`,o.beginPath(),o.arc(h.x,h.y,2,0,6.2832),o.fill(),o.textAlign=u<0?"right":"left",o.fillText(l.text,f,v-p*.45),this.areas.push({note:l,x:u<0?f-m:f,y:v-p*1.7,w:m,h:p*2.1})}}}const Xo=14,Ih=r=>r.ownerDocument.defaultView;function Sa(r){const{transform:e,translate:t}=Ih(r).getComputedStyle(r),i={x:0,y:0};if(e&&e!=="none"){const n=/matrix(3d)?\(([^)]+)\)/.exec(e);if(!n)return null;const a=n[2].split(",").map(Number),[s,o,c,l,d,h]=n[1]?[a[0],a[1],a[4],a[5],a[12],a[13]]:a;if(Math.abs(s-1)>.001||Math.abs(l-1)>.001||Math.abs(o)>.001||Math.abs(c)>.001)return null;[i.x,i.y]=[d,h]}if(t&&t!=="none"){const{offsetWidth:n=0,offsetHeight:a=0}=r,[s,o="0"]=t.split(" "),c=(l,d)=>(parseFloat(l)||0)*(l.endsWith("%")?d/100:1);i.x+=c(s,n),i.y+=c(o,a)}return i}const Gi=new Map,wa=new WeakMap,jo=500;function Nh(r){const{transform:e,translate:t,opacity:i,filter:n,scale:a}=r.style??{},s=`${e} ${t}`,o=`${i} ${n} ${a}`,c=performance.now(),l=wa.get(r);if(l?.at===s&&l.look===o)return!1;if(!l||c-l.since>jo||l.look!==o)return Gi.delete(r),wa.set(r,{at:s,look:o,since:c,times:1,looked:l&&l.look!==o?c:l?.looked??0}),!1;if(Object.assign(l,{at:s,since:c,times:l.times+1}),l.times<4||c-l.looked<600)return!1;const d=!Gi.has(r);return Gi.set(r,c),d}const Lh=r=>Gi.has(r)||(wa.get(r)?.times??0)>1;function Fh(){let r=!1;for(const[e,t]of Gi)performance.now()-t<jo&&e.isConnected||(Gi.delete(e),r=!0);return r}const ba=({playState:r,timeline:e})=>r==="running"&&!(e&&"source"in e)&&!(e&&"subject"in e);function Oh(r){const e=new Set,t=new Set;for(const i of r.getAnimations?.()??[]){const n=i.effect;if(!ba(i)||!n?.target||n.pseudoElement)continue;const a=n.getKeyframes(),s=a.some(l=>"transform"in l||"translate"in l),o=!a.some(l=>"scale"in l||"rotate"in l||/scale|rotate|skew/.test(String(l.transform??""))),c=n.getComputedTiming().iterations===1/0;s&&o&&(c||"transitionProperty"in i)?e.add(n.target):c&&t.add(n.target)}for(const i of Gi.keys())i.ownerDocument===r&&e.add(i);return{slides:e,idle:t}}const ar=r=>r.some(e=>e.mover)?r.flatMap(e=>e.mover?[e,...e.mover.ops]:[e]):r;function qo(r){if(!r.mover)return r;const e=Sa(r.mover.element)??{x:0,y:0},{box:t}=r.mover,[i,n]=[Math.max(t.x,r.x+e.x),Math.max(t.y,r.y+e.y)];return{x:i,y:n,w:Math.max(0,Math.min(t.x+t.w,r.x+e.x+r.w)-i),h:Math.max(0,Math.min(t.y+t.h,r.y+e.y+r.h)-n)}}const Ta=new WeakMap,Nr=new WeakSet,Yo=new WeakSet,kh=r=>[r,...r.children].some(e=>Nr.has(e)),Bh=r=>Ta.get(r)??r,zh=420,Hh=6e3,Gh=[90,700,1600,3200];let un=null;function $o(r){un??=Object.assign(document.createElement("canvas"),{width:24,height:24}).getContext("2d",{willReadFrequently:!0}),un.clearRect(0,0,24,24);try{return un.drawImage(r,0,0,24,24),un.getImageData(0,0,24,24).data.every((e,t)=>t%4!==3||e===0)}catch{return!1}}function Vh(r,e){return Promise.all([...new Set(r)].map(t=>{if(t?.tagName!=="CANVAS"||Ta.has(t)||Nr.has(t)||Yo.has(t))return;Nr.add(t);const i=t;return!i.width||!i.height||!$o(i)?void Nr.delete(t):new Promise(n=>{const a=i.ownerDocument.defaultView;let s=!1;const o=[i,i.parentElement].filter(f=>f!==null),c=o.map(f=>f.getAttribute("style")),l=()=>o.forEach((f,m)=>c[m]===null?f.removeAttribute("style"):f.setAttribute("style",c[m])),d=()=>{s||(s=!0,Nr.delete(i),p.disconnect(),l(),n())};let h=!0;const u=()=>{if(s||$o(i))return;const f=document.createElement("canvas");[f.width,f.height]=[i.width,i.height],f.getContext("2d").drawImage(i,0,0),Ta.set(i,f),h||e(i),d()},p=new a.ResizeObserver(()=>{u(),a.requestAnimationFrame(u)});o.forEach(f=>p.observe(f));const g=()=>{s||a.requestAnimationFrame(()=>{u(),setTimeout(g)})};g();const v=()=>{if(!s){a.dispatchEvent(new a.Event("resize"));for(const f of o)f!==i&&(f.style.width=`${f.getBoundingClientRect().width-1}px`);setTimeout(()=>!s&&l(),90)}};for(const f of Gh)setTimeout(v,f);setTimeout(()=>{h=!1,n()},zh),setTimeout(()=>{s||Yo.add(i),d()},Hh)})}))}const dn=new WeakMap,Zo=(r,e)=>{const[t,i]=[r.x+r.w/2,r.y+r.h/2];return t>e.x&&t<e.x+e.w&&i>e.y&&i<e.y+e.h},pn=(r,e)=>Math.abs(r.w-e.w)<8&&Math.abs(r.h-e.h)<8,Wh=(r,e)=>Zo(r,e)&&!pn(r,e)&&r.clips.every(t=>t.x<r.x+r.w&&t.x+t.w>r.x&&t.y<Math.min(r.y+r.h,e.y+e.h)&&t.y+t.h>Math.max(r.y,e.y));function Jo(r,e,t){if(!e&&!t)return r;const i=a=>({...a,x:a.x+e,y:a.y+t}),n={...i(r),clips:r.clips.map(i),masks:r.masks?.map(i)};return n.kind==="text"&&(n.over&&=i(n.over),n.baseline+=t,n.lines=n.lines.map(a=>({...a,y:a.y+t}))),n}function Xh(r){const e=r.solids.filter(t=>!t.on&&(t.kind==="card"||t.kind==="tile")&&t.w>80&&t.h>60);for(const t of e){const i=f=>{for(;f;f=f.on)if(f===t)return!0;return!1},n=r.ops.filter(f=>Wh(f,t)),a=r.solids.filter(f=>f!==t&&i(f)),s=r.cuts.filter(f=>i(f.on)),o=()=>({x:t.x,y:t.y,w:t.w,h:t.h,ops:n.flatMap(f=>f.mover?.again?f.mover.ops:f.mover?[]:[f]),solids:a,cuts:s,bare:0}),c=dn.get(t.element),l=performance.now(),d=n.reduce((f,m)=>f+(m.mover?m.mover.ops.length:1),0)+a.length+s.length;if(d&&(!c||!pn(c,t)||d>=(c.ops.length+c.solids.length+c.cuts.length)*.5)){dn.set(t.element,o());continue}if(!c||!pn(c,t))continue;const h=t.element.getBoundingClientRect();if(!(h.bottom>0&&h.top<(t.element.ownerDocument.defaultView?.innerHeight??0)))c.bare=0;else if(l-(c.bare||=l)>1200){d?dn.set(t.element,o()):dn.delete(t.element);continue}if(d){const[f,m,M]=[new Set(n),new Set(a),new Set(s)];r.ops=r.ops.filter(w=>!f.has(w)),r.solids=r.solids.filter(w=>!m.has(w)),r.cuts=r.cuts.filter(w=>!M.has(w))}const[u,p]=[t.x-c.x,t.y-c.y],g=new Map;for(const f of c.solids)g.set(f,{...f,x:f.x+u,y:f.y+p,cy:f.cy+p,link:t.link});for(const f of g.values())f&&(f.on=g.get(f.on)??t);let v=-1;r.ops.forEach((f,m)=>{Zo(f,t)&&pn(f,t)&&(v=m)}),r.ops.splice(v+1||r.ops.length,0,...c.ops.map(f=>Jo(f,u,p))),r.solids.push(...g.values()),r.cuts.push(...c.cuts.map(f=>({...f,op:Jo(f.op,u,p),cy:f.cy+p,link:t.link,on:g.get(f.on)??t})))}}const Ko=({ops:r,solids:e})=>r.flatMap(t=>{if(t.kind!=="fill"||!t.pane)return[];const i=e.filter(n=>t.x>=n.x-1&&t.y>=n.y-1&&t.x+t.w<=n.x+n.w+1&&t.y+t.h<=n.y+n.h+1);return[{frame:t.pane,box:t,h:Math.max(0,...i.map(n=>n.top))}]}),fn=new WeakMap,mn=new WeakSet,jh=r=>fn.get(r),qh=r=>mn.has(r),Yh=(r,{w:e,h:t})=>r.ownerDocument===document&&"showPopover"in r&&!r.hasAttribute("popover")&&window.innerWidth>=768&&e>=160&&t>=90,$h=r=>1-(1-r)**3,Qo=(r,e,t)=>{const i=Math.min(1,Math.max(0,(t-r)/(e-r)));return i*i*(3-2*i)},Zh=r=>1-Qo(-.05,.17,r)*(1+(.78-1)*Qo(.72,1.05,r)),Jh=`linear-gradient(to top, ${Array.from({length:21},(r,e)=>`rgb(0 0 0 / ${Zh(e/20).toFixed(3)}) ${e*5}%`).join(", ")})`;function Kh(r,e,t,[i,n,a,s]){const[o,c,l,d]=[n.x-a.x,s.x-a.x,n.y-a.y,s.y-a.y],[h,u]=[i.x-n.x+a.x-s.x,i.y-n.y+a.y-s.y],p=o*d-c*l||1e-9,g=(h*d-c*u)/p,v=(o*u-h*l)/p,[f,m,M]=[(n.x-i.x+g*n.x)/r,(n.y-i.y+g*n.y)/r,g/r],[w,x,S]=[(s.x-i.x+v*s.x)/t,(s.y-i.y+v*s.y)/t,v/t];return`matrix3d(${[f,m,0,M,w,x,0,S,0,0,1,0,i.x-w*e,i.y-x*e,0,1-S*e].map(E=>E.toFixed(9)).join(",")})`}class Qh{constructor(e,t){this.root=e,this.reduced=t,this.shade=this.layer("shade"),this.shade.innerHTML='<button type="button" class="done">Back to the page</button>',this.shade.addEventListener("click",()=>this.release()),this.shade.addEventListener("wheel",()=>this.release(),{passive:!0})}root;reduced;panes=new Map;front=null;near=0;last=0;shade;layer(e){const t=document.createElement("div");return t.className=e,t.setAttribute("popover","manual"),this.root.append(t),t}get inFront(){return!!this.front}own(e){if(mn.has(e.target)||fn.has(e.target))return!0;const t=[...e.addedNodes,...e.removedNodes];return t.length>0&&t.every(i=>fn.has(i))}set(e,t,i){const{style:n}=e.frame,a=e.ours.get(t);a?a.mine=i:e.ours.set(t,{value:n.getPropertyValue(t),priority:n.getPropertyPriority(t),mine:i}),n.setProperty(t,i,"important"),e.ours.get(t).mine=n.getPropertyValue(t)}lift(e,t){const i=getComputedStyle(e),[n,a]=[e.offsetWidth,e.offsetHeight],s=document.createElement("div");for(const d of["position","top","right","bottom","left","float","margin","flex","align-self","justify-self","order","grid-area","vertical-align","border-radius","transform","translate","scale","rotate","z-index","opacity"])s.style.setProperty(d,i.getPropertyValue(d));Object.assign(s.style,{display:i.display==="inline"?"inline-block":i.display,boxSizing:"border-box",width:`${n}px`,height:`${a}px`,maxWidth:"100%",pointerEvents:"none"}),s.setAttribute("aria-hidden","true");const o=["border-top","border-right","border-bottom","border-left","padding","background","border-radius","color","color-scheme","display"].map(d=>[d,i.getPropertyValue(d)]),c={frame:e,place:s,box:t,w:n,h:a,ours:new Map,quad:[],seen:0,veil:this.layer("veil"),watch:new ResizeObserver(()=>this.measure(c))};fn.set(s,e),mn.add(e);for(const[d,h]of o)h&&this.set(c,d,h);const l={position:"fixed",top:"0",left:"0",right:"auto",bottom:"auto",margin:"0","box-sizing":"border-box",width:`${n}px`,height:`${a}px`,"min-width":"0","max-width":"none","min-height":"0","max-height":"none","transform-origin":"0 0",translate:"none",scale:"none",rotate:"none",transition:"none",animation:"none","pointer-events":"none",opacity:"0"};for(const[d,h]of Object.entries(l))this.set(c,d,h);e.after(s),e.setAttribute("popover","manual");try{e.showPopover()}catch{return this.lower(c)}c.veil.showPopover(),c.watch.observe(e),this.panes.set(e,c)}measure(e){const{offsetWidth:t,offsetHeight:i}=e.frame;!t||!i||t===e.w&&i===e.h||([e.w,e.h]=[t,i],e.place.style.width=`${t}px`,e.place.style.height=`${i}px`)}lower(e){const{frame:t,place:i,veil:n,ours:a,watch:s}=e;s.disconnect(),n.remove(),t.matches(":popover-open")&&t.hidePopover(),t.removeAttribute("popover");for(const[o,{value:c,priority:l,mine:d}]of a)t.style.getPropertyValue(o)!==d||!t.style.getPropertyPriority(o)||(c?t.style.setProperty(o,c,l):t.style.removeProperty(o));i.remove(),mn.delete(t),this.panes.delete(t)}at({x:e,y:t}){for(const[i,{quad:n,seen:a}]of this.panes)if(!(a<.5||n.length<4)&&n.every((s,o)=>(n[(o+1)%4].x-s.x)*(t-s.y)-(n[(o+1)%4].y-s.y)*(e-s.x)>=0))return i;return null}bring(e){const t=this.panes.get(e);!t||this.front||(this.front=t,this.shade.showPopover(),this.shade.classList.add("on"),e.hidePopover(),e.showPopover(),this.set(t,"pointer-events","auto"))}release(){this.front&&(this.set(this.front,"pointer-events","none"),this.shade.classList.remove("on"),this.leaving=!0)}leaving=!1;draw({scan:e,path:t,scroll:i,open:n,view:a},s){const o=performance.now(),c=Math.min(50,o-this.last);if(this.last=o,!s.length&&!this.panes.size)return;const l=new Map(a.width<768?[]:s.map(d=>[d.frame,d]));for(const d of[...this.panes.values()])(!d.frame.isConnected||!d.place.isConnected||!l.has(d.frame))&&(this.front===d&&(this.front=null,this.leaving=!1,this.near=0,this.shade.classList.remove("on"),this.shade.hidePopover()),this.lower(d));this.front&&(this.near=this.reduced?this.leaving?0:1:Math.min(1,Math.max(0,this.near+(this.leaving?-c/260:c/380))),this.leaving&&this.near===0&&(this.front=null,this.leaving=!1,this.shade.hidePopover()));for(const[d,{box:h,h:u}]of l){n===1&&!this.panes.has(d)&&d.isConnected&&this.lift(d,h);const p=this.panes.get(d);if(!p)continue;p.box=h;const g=this.front===p,v=Math.max(h.y,i+t.top-60),f=Math.min(h.y+h.h,i+t.bottom+60),m=f-v>8,M=g||m&&n>.98?1:0;if(p.seen=this.reduced?M:M>p.seen?Math.min(1,p.seen+c/260):n<1?Math.max(0,p.seen-c/120):M,this.set(p,"opacity",p.seen.toFixed(3)),this.set(p,"visibility",p.seen>0?"visible":"hidden"),p.veil.style.visibility=p.seen>0&&!g?"visible":"hidden",!m&&!g)continue;const[w,x]=m?[v,f]:[h.y,h.y+h.h],S=(R,T)=>t.project(R-e.width/2,T-i,u);let E=[S(h.x,w),S(h.x+h.w,w),S(h.x+h.w,x),S(h.x,x)];const[A,_]=[(w-h.y)/h.h*p.h,(x-w)/h.h*p.h];if(g){const R=Math.min(1.15,(a.width-96)/p.w,(a.height-150)/p.h),[T,C]=[(a.width-p.w*R)/2,(a.height-p.h*R)/2+22],P=[[0,A],[p.w,A],[p.w,A+_],[0,A+_]],N=$h(this.near);E=E.map((U,L)=>({x:U.x+(T+P[L][0]*R-U.x)*N,y:U.y+(C+P[L][1]*R-U.y)*N}))}p.quad=E,this.set(p,"transform",Kh(p.w,A,_,E)),p.veil.style.clipPath=`polygon(${E.map(R=>`${R.x.toFixed(1)}px ${R.y.toFixed(1)}px`).join(",")})`,p.veil.style.opacity=p.seen.toFixed(3)}}dispose(){for(const e of[...this.panes.values()])this.lower(e);this.front=null,this.leaving=!1,this.near=0,this.shade.classList.remove("on"),this.shade.matches(":popover-open")&&this.shade.hidePopover()}}const gn=new Map,vn=new Set;function eu(r){if(!gn.has(r)){gn.set(r,null);const e=tu(r).then(t=>{gn.set(r,t)},()=>{});vn.add(e),e.finally(()=>vn.delete(e))}return gn.get(r)}async function el(r){return vn.size?(await Promise.race([Promise.all(vn),new Promise(e=>setTimeout(e,r))]),!0):!1}async function tu(r){const e=await fetch(r,{mode:"cors",credentials:"same-origin"});if(!e.ok)return null;const t=await e.blob();return new Promise((i,n)=>{const a=new FileReader;a.onload=()=>i(a.result),a.onerror=n,a.readAsDataURL(t)})}const Tt=new Map,tl=new WeakMap,Ea=new WeakSet,iu=8,il=260,rl=2e4;let Aa=0;const Ra=r=>Aa=Math.max(Aa,performance.now()+r),nl=(r,e)=>r.width>=4&&r.height>=4&&r.height<=420&&r.width*r.height<=Math.min(42e4,e.innerWidth*e.innerHeight*.35);function ru(r){const e=r.ownerDocument.defaultView;let t=(r.closest("svg")?.parentElement??r).parentElement;for(;t&&(t.matches("span,b,i,em,strong,small,a,button")||Ea.has(t)||!t.getClientRects().length);)t=t.parentElement;if(!t||t.matches("body,html,main"))return null;let i=t.getBoundingClientRect();if(!nl(i,e))return null;for(let n=t.parentElement;n&&!n.matches("body,html,main,header,nav,section,article,footer,li,a,button");n=n.parentElement){const a=n.getBoundingClientRect(),{backgroundColor:s,borderTopWidth:o,boxShadow:c}=e.getComputedStyle(n);if(!nl(a,e)||a.height>i.height*1.25+8||c!=="none"||o!=="0px"||!/transparent|, 0\)$/.test(s))break;[t,i]=[n,a]}return t}const Ca=r=>{for(let e=r;e&&Tt.size;e=e.parentElement)if(Tt.has(e))return e;return null},nu=r=>Tt.has(r);function au(r,e){if(!r?.isConnected)return null;const t=performance.now(),i=Ca(r);if(i){const c=Tt.get(i),{width:l,height:d}=i.getBoundingClientRect();return Math.abs(l-c.w)<1.5&&Math.abs(d-c.h)<1.5?(t-c.last>il&&c.bursts++,Object.assign(c,{dirty:!0,last:t}),"known"):(Tt.delete(i),Ea.add(i),"found")}if(t<Aa)return null;const n=ru(r);if(!n)return null;const{width:a,height:s}=n.getBoundingClientRect(),o=tl.get(n);if(!o)return tl.set(n,{since:t,last:t,bursts:1,w:a,h:s}),null;if(Math.abs(o.w-a)>1.5||Math.abs(o.h-s)>1.5)return o.bursts>1&&Ea.add(n),Object.assign(o,{w:a,h:s,last:t}),null;if(t-o.last>il&&Object.assign(o,{bursts:o.bursts+1,since:t}),o.last=t,o.bursts<2&&!(t-o.since>200&&e(n)))return null;if(Tt.size>=iu){const[c]=[...Tt].sort((l,d)=>l[1].last-d[1].last)[0];if(t-Tt.get(c).last<rl/2)return null;Tt.delete(c)}for(const c of Tt.keys())n.contains(c)&&Tt.delete(c);return Tt.set(n,{dirty:!0,w:a,h:s,last:t,bursts:o.bursts}),"found"}function su(){for(const[r,{last:e,bursts:t}]of Tt)(!r.isConnected||t<3&&performance.now()-e>rl)&&Tt.delete(r)}function ou(r){const e=Tt.get(r),t=!e||e.dirty;return e&&(e.dirty=!1),t||r.getAnimations({subtree:!0}).some(ba)}const al=r=>{const e=Tt.get(r);e&&(e.dirty=!0)},lu="html,body,main,table,thead,tbody,tr,td,th,option,optgroup,br,hr,path,code:not(pre code),mark,colgroup,iframe,li:has(>ul)";class cu{constructor(e,t,i){this.view=t,this.k=e.height??1;for(const{at:n,by:a}of e.raise??[])for(const s of i.querySelectorAll(n))this.raised.set(s,a);this.flat=e.flat?`${e.flat},[data-curved-3d-flat]`:"[data-curved-3d-flat]"}view;raised=new Map;flat;k;asked(e){return this.raised.has(e)}title(e,t){if(e.matches(this.flat))return 0;const i=parseFloat(t.fontSize),n=this.raised.has(e)&&/^(H\d|P|SPAN|STRONG|B|A|DIV)$/.test(e.tagName)&&t.backgroundColor==="rgba(0, 0, 0, 0)",a=/^H[12]$/.test(e.tagName)||/^H[3-6]$/.test(e.tagName)&&i>=22||e.getAttribute("role")==="heading",s=i>=34&&[...e.childNodes].some(o=>o.nodeType===3&&o.data.trim().length>1);return!n&&!(a&&i>=15||s)?0:(this.raised.get(e)??Math.min(8,Math.max(3,i*.13)))*this.k}link(e){return this.raised.has(e)||!e.closest(this.flat)?1.7*this.k:0}cell(e,t){return e<.05?0:(.15+e*.85)*Math.min(6,t*.5)*this.k}kind(e,t,i,n,a){if(e.matches(lu)||e.matches(this.flat)||e.closest(this.flat))return null;if(this.raised.has(e))return!n.filled&&!n.lined&&!n.shadow&&/^(H\d|P|SPAN|STRONG|B|A|DIV)$/.test(e.tagName)&&!e.querySelector("img,svg")?null:["set",(this.raised.get(e)??6)*this.k];const s=this.guess(e,t,i,n,a);if(!s||a&&Math.abs(a.w-i.w)<6&&Math.abs(a.h-i.h)<6)return null;let o=0;for(let c=a;c;c=c.on)o++;return o>2?null:[s[0],s[1]*this.k]}guess(e,t,i,{filled:n,lined:a,shadow:s},o){const{w:c,h:l}=i,d=n||a||s,h=!(this.view<600&&parseFloat(t.borderTopLeftRadius)>3&&c<this.view-10)&&c>this.view*.86;if(l>640||h||c<10||l<10)return null;const u=e.matches("a,button,[role=button],summary,input[type=submit],input[type=button],input[type=reset]");return e.matches("img,video,canvas,picture>img")?c<40||l<40?null:["image",parseFloat(t.borderTopLeftRadius)>=Math.min(c,l)*.4||t.borderTopLeftRadius==="50%"?7:o?4:6]:e.matches("input:not([type=checkbox],[type=radio],[type=range],[type=hidden]),textarea,select")?d?["field",3]:null:!d||t.display==="inline"?null:u&&l<=84&&c<=460?["button",l<26?3:5]:l<=34&&c<=260?e.childElementCount>6||[...e.parentElement?.childNodes??[]].some(p=>p.nodeType===3&&p.data.trim().length>2)?null:["tag",3]:c<=96&&l<=96?Math.abs(c-l)<16?["tile",4]:null:c>=90&&l>=40?c/l>24?null:["card",o?4:6]:null}stands(e,t,i,n){return this.raised.has(e)?(this.raised.get(e)??5)*this.k:e.matches(this.flat)||e.closest(this.flat)||i.w>this.view*.6||i.h>520||t.position==="absolute"||i.w<26||i.h<26?0:(n?3:4.5)*this.k}}const Pi=[0,0,0,0],hu="script,style,template,noscript,link,meta,title,head,object,embed,[data-curved-3d-ignore]",uu='input:not([type=button],[type=submit],[type=reset],[type=checkbox],[type=radio]),textarea,select,[contenteditable=""],[contenteditable=true]',Pa="a[href],button,summary,[role=button],[role=link],[role=tab],[onclick],input,textarea,select,label",st=r=>!r||r==="transparent"||/(?:\/|^\w+\((?:[^,]+,){3})\s*0(\.0+)?%?\s*\)$/.test(r);function ni(r){const e=[];let t=0,i=0;for(let n=0;n<r.length;n++){const a=r[n];a==="("?t++:a===")"?t--:a===","&&!t&&(e.push(r.slice(i,n).trim()),i=n+1)}return e.push(r.slice(i).trim()),e}const _n=/(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^)]*\)|#[0-9a-f]{3,8}\b/i,xn=r=>/^url\((["']?)(.*)\1\)$/s.exec(r)?.[2]??null;function sl(r,e){const t=r&&(r.on?ye.doc.querySelector(r.on):ye.doc.documentElement);if(!r||!t)return e();const i={cls:t.getAttribute("class"),attr:r.attribute&&t.getAttribute(r.attribute[0])},n=new CSSStyleSheet;n.replaceSync("*,*::before,*::after{transition:none!important}"),ye.doc.adoptedStyleSheets=[...ye.doc.adoptedStyleSheets,n],r.remove&&t.classList.remove(...r.remove.split(/\s+/)),r.add&&t.classList.add(...r.add.split(/\s+/)),r.attribute&&t.setAttribute(...r.attribute);try{return e()}finally{i.cls===null?t.removeAttribute("class"):t.setAttribute("class",i.cls),r.attribute&&(i.attr==null?t.removeAttribute(r.attribute[0]):t.setAttribute(r.attribute[0],i.attr)),ye.win.getComputedStyle(t).color,ye.doc.adoptedStyleSheets=ye.doc.adoptedStyleSheets.filter(a=>a!==n)}}function du(r,e,t){const i=Math.min(...r.map(l=>l.reach.from)),n=Math.max(...r.map(l=>l.reach.to)),a=r.some(l=>l.anchor()),s=Math.abs(i+n-e)/2,o=!a&&s<e*.12?e/2:(i+n)/2;if(t)return{left:Math.round(o-Math.min(e,t)/2),width:Math.min(e,t)};if(e<768)return{left:a?Math.round(o-e/2):0,width:e};const c=Math.min(e,Math.max(360,Math.ceil(Math.max(o-i,n-o)+40)*2));return{left:Math.round(a?o-c/2:Math.min(e-c,Math.max(0,o-c/2))),width:c}}function pu(r,e){const t=[];su();for(const u of r){Or(u.doc);const{dark:p}=u.settings,g=Oh(u.doc),v=sl(p,()=>{const f=fu(u.scroller);try{const m=new Io(u,e,g);return m.collect()?m:null}finally{f()}});if(v)t.push(v);else if(u.first)return null}const i=r[0].scroller.width,{left:n,width:a}=du(t,i,r[0].settings.width);let s=0;const o=t.map(u=>{Or(u.source.doc);const p=u.finish(a,n,s);return s=p.to,p}),c=u=>o.flatMap(p=>p[u]),l=[];for(const u of o){const p=l.length;l.push(...u.links);for(const g of[...u.solids,...u.cuts,...u.notes])g.link>=0&&(g.link+=p)}const d={ops:c("ops"),solids:c("solids"),cuts:c("cuts")};Xh(d);let h=c("sections");for(;h.length>16;)h=h.filter((u,p)=>p%3!==2);return{left:n+t[0].anchor(),width:a,height:s,gutter:i>=768?24:8,parts:o.map(({from:u,to:p,background:g,doc:v,shift:f})=>({from:u,to:p,background:g,doc:v,shift:f})),background:o[0].background,ground:o[0].ground,...d,links:l,sections:h,notes:c("notes"),find:u=>{for(const p of o){const g=p.find(u);if(g)return g}return null},remarks:c("remarks")}}function fu(r){const e=r.top<1,t=[];for(const i of r.root.querySelectorAll("*")){const n=ye.win.getComputedStyle(i);if(n.position!=="sticky"||e&&n.bottom==="auto")continue;const a=i.getAttribute("style");i.style.setProperty("position","relative","important"),i.style.setProperty("inset","auto","important"),t.push(()=>a===null?i.removeAttribute("style"):i.setAttribute("style",a))}return()=>t.forEach(i=>i())}class Di{constructor(e){this.z=e}z;own=[];flow=[];under=[];over=[];flat(e){e.push(...this.own);const t=i=>i.map((n,a)=>[n,a]).sort((n,a)=>n[0].z-a[0].z||n[1]-a[1]);for(const[i]of t(this.under))i.flat(e);e.push(...this.flow);for(const[i]of t(this.over))i.flat(e);return e}}const mu=6,yn={most:110,kept:84,titleMost:52,titleKept:36};class Io{constructor(e,t,i){this.source=e,this.pictures=t,this.moving=i,this.settings=e.settings,this.scroller=e.scroller,this.offset={x:0,y:this.scroller.top},this.pieces=new cu(this.settings,this.scroller.width,e.doc),this.scope=this.settings.content&&e.doc.querySelector(this.settings.content)||this.scroller.root}source;pictures;moving;left=0;links=[];solids=[];cuts=[];solidOf=new Map;remarks=[];pieces;offset;settings;scroller;scope;page=new Di(0);raw=[];background="";reach={from:0,to:0};boxOf(e){const t=e.top-this.slid.y+this.offset.y,i=this.folded(t);return{x:e.left-this.slid.x-this.left,y:i,w:e.width,h:this.folded(t+e.height)-i}}mover=null;slid={x:0,y:0};movers=0;slide(e,t,i){if(this.mover||i.turn||this.movers>=Xo||t.position==="fixed")return!1;const n=Sa(e),a=e.getBoundingClientRect();if(!n||a.width<24||a.height<8)return!1;const s=(t.position==="absolute"?i.held:i.clips).filter(f=>!f.turn),[o,c]=[Math.max(-1e4,...s.map(f=>f.x)),Math.max(-1e4,...s.map(f=>f.y))],l={x:o,y:c,w:Math.min(1e6,...s.map(f=>f.x+f.w))-o,h:Math.min(1e6,...s.map(f=>f.y+f.h))-c};if(l.w<8||l.h<8)return!1;const d={element:e,box:l,masks:i.masks,ops:[],on:i.solid},h=new Di(0);this.mover=d,this.slid=n,this.place(e,t,this.boxOf(a),{...i,clips:[],held:[],masks:void 0,context:h,layer:h},{...i,context:h,layer:h},t.position!=="static",!1),this.mover=null,this.slid={x:0,y:0},d.ops=h.flat([]).filter(f=>f.alpha>.02);const u=f=>Math.round(f*64)/64,p=new Set;for(const f of d.ops)for(const m of[f,...f.clips,...f.masks??[],...f.kind==="text"?[...f.lines,f.over]:[]])if(!(!m||p.has(m))){p.add(m);for(const M of["x","y","w","h","baseline"])typeof m[M]=="number"&&(m[M]=u(m[M]))}if(!d.ops.length)return!0;if(l.h>this.scroller.view*1.6){const[f,m]=[Math.min(...d.ops.map(w=>w.y)),Math.max(...d.ops.map(w=>w.y+w.h))],M=Math.max(l.y,f+n.y-160);[l.h,l.y]=[Math.min(l.y+l.h,m+n.y+160)-M,M]}this.movers++;const g=parseInt(t.zIndex),v=new Di(Number.isNaN(g)?0:g);return(v.z<0?i.context.under:i.context.over).push(v),v.flow.push({...this.common(l,{...i,clips:[],masks:void 0,alpha:1}),kind:"fill",paint:"rgba(0, 0, 0, 0)",r:Pi,mover:d}),!0}beats(e){if(this.mover||this.movers>=mu||!this.moving.idle.has(e)||e.querySelector("svg *,canvas,video")?.getAnimations?.().length)return!1;const{width:t,height:i}=e.getBoundingClientRect();return t*i>3&&t*i<4e4}patch(e,t,i){if(this.mover||i.turn||this.movers>=Xo||t.position==="fixed")return!1;const n=this.boxOf(e.getBoundingClientRect());if(n.w<2||n.h<2)return!1;const a=Math.min(40,10+n.h*.5),s=[...t.position==="absolute"?i.held:i.clips].filter(w=>!w.turn),[o,c]=[Math.max(n.x-a,...s.map(w=>w.x)),Math.max(n.y-a,...s.map(w=>w.y))],l={x:o,y:c,w:Math.min(n.x+n.w+a,...s.map(w=>w.x+w.w))-o,h:Math.min(n.y+n.h+a,...s.map(w=>w.y+w.h))-c};if(l.w<4||l.h<4)return!1;const{source:d,pictures:h,moving:u}=this,p={...i,clips:[],held:[],masks:void 0,link:-1,solid:null};let g=null;const v={element:e,box:l,at:{...n},masks:i.masks,ops:[],on:i.solid,again:()=>(Or(d.doc),g??=new Io(d,h,u),sl(d.settings.dark,()=>g.part(e,p)))},f=new Di(0);this.mover=v,this.place(e,t,{...n},{...i,clips:[],held:[],masks:void 0,context:f,layer:f},{...i,context:f,layer:f},t.position!=="static",!1),this.mover=null,v.ops=f.flat([]),this.movers++;const m=parseInt(t.zIndex),M=new Di(Number.isNaN(m)?0:m);return(M.z<0?i.context.under:i.context.over).push(M),M.flow.push({...this.common(l,{...i,clips:[],masks:void 0,alpha:1}),kind:"fill",paint:"rgba(0, 0, 0, 0)",r:Pi,mover:v}),!0}drawing(e,t){if(!this.drawn)return hl(e,t);const i=`${ye.win.getComputedStyle(e).color} ${Math.round(t.w)} ${Math.round(t.h)} ${e.outerHTML}`,n=this.drawn.get(e);if(n?.as===i)return n.src;const a=hl(e,t);return this.drawn.set(e,{as:i,src:a}),a}drawn=null;part(e,t){this.offset.y=this.scroller.top,this.links=[],this.drawn??=new WeakMap;const i=ye.win.getComputedStyle(e),n=this.boxOf(e.getBoundingClientRect()),a=new Di(0);return this.mover={element:e,box:n,ops:[],on:null,again:()=>({ops:[],x:0,y:0})},this.place(e,i,{...n},{...t,context:a,layer:a},{...t,context:a,layer:a},i.position!=="static",!1),{ops:a.flat([]).filter(s=>s.alpha>.004),x:n.x,y:n.y}}collect(){this.background=this.ground(this.scope);const e={clips:[],held:[],alpha:1,turn:null,filter:"",blend:"",context:this.page,layer:this.page,link:-1,solid:null,title:0,behind:this.background,deco:null,ink:null};this.walk(this.scope,e),this.scroller.inner&&this.scope===this.scroller.root&&this.source.first&&this.around(e),this.raw=this.page.flat([]),this.reach=this.across();const{width:t,height:i}=this.scroller;for(const n of this.raw)n.kind!=="fill"||n.paint.includes("gradient(")||n.masks||n.alpha<1||n.turn||n.w<t*.97||n.h<i*.92||n.clips.some(a=>a.h<i*.92)||(this.background=gi(n.paint,this.background));return this.raw.length>0}around(e){const t=this.offset.y;this.offset.y=0;for(let i=this.scope;i.parentElement&&i!==ye.doc.body;i=i.parentElement)for(const n of i.parentElement.children){const a=n.getBoundingClientRect();n!==i&&a.top<60&&a.height>8&&a.height<180&&a.width>200&&this.walk(n,e)}this.offset.y=t}banner=[];finish(e,t,i){const{settings:n,scroller:a,scope:s,source:o}=this,c=this.boxOf(s.getBoundingClientRect());let l=Math.round(s===a.root?a.height:c.y+c.h),d=o.first||s===a.root?0:c.y;const h=o.first&&!o.last&&a.most<4;if(!o.first||!o.last){const x=this.raw.filter(A=>A.alpha>.1&&(A.kind==="text"||A.kind==="ring"||A.kind==="image"&&A.h<a.view*.9)),[S,E]=[Math.min(...x.map(A=>A.y)),Math.max(...x.map(A=>A.y+A.h))];(!o.first||h)&&Number.isFinite(S)&&(d=Math.max(d,S-72)),Number.isFinite(E)&&(l=Math.min(l,Math.round(E+(o.last?48:72))))}const u=i-Math.round(d);this.shift(this.raw,Math.round(t+this.anchor()),u);const p=o.first&&!h?l+u:this.fold(i,l+u);for(const x of this.banner){if(x.w<=e)continue;const S=(e-24)/x.w;Object.assign(x,{x:12,w:x.w*S,h:x.h*S})}const[g,v]=[this.reach.from+this.anchor()-this.left,this.reach.to+this.anchor()-this.left],f=this.raw.filter(x=>a.width>=768&&x.kind!=="fill"&&x.w<220&&x.h<220&&(x.x+x.w<=g+1||x.x>=v-1)),m=new Set(f.filter(x=>x.x<-2||x.x+x.w>e+2)),M=[...m];for(const x of m)for(const S of f)Math.max(x.x-S.x-S.w,S.x-x.x-x.w)<30&&Math.max(x.y-S.y-S.h,S.y-x.y-x.h)<24&&m.add(S);if(m.size>M.length*2)for(const x of[...m])M.includes(x)||m.delete(x);const w=this.raw.filter(x=>x.x<e&&x.x+x.w>0&&x.y<p&&x.y+x.h>i&&!m.has(x));if(this.cuts=this.cuts.filter(x=>!m.has(x.op)),!o.first||!o.last){const x={x:-10,y:i,w:e+20,h:p-i,r:Pi,turn:null};for(const S of w)(S.y<i||S.y+S.h>p)&&(S.clips=[...S.clips,x])}return this.level(e,i,p),{from:i,to:p,shift:u,doc:o.doc,background:this.background,ground:ai(this.background),ops:w,solids:this.solids,cuts:this.cuts,links:this.links,sections:this.sections(s,e,i,p),notes:n.names===!1?[]:this.notes(s,e),find:x=>{const S=o.doc.querySelector(x),E=S&&this.boxOf(S.getBoundingClientRect());return E&&E.w>0?E:null},remarks:this.remarks}}ground(e){for(let i=e;i;i=i.parentElement){const n=ye.win.getComputedStyle(i).backgroundColor;if(!st(n))return n}const t=ye.win.getComputedStyle(ye.doc.body).backgroundColor;return st(t)?ye.win.getComputedStyle(ye.doc.documentElement).colorScheme.includes("dark")&&matchMedia("(prefers-color-scheme: dark)").matches?"rgb(18, 18, 18)":"rgb(255, 255, 255)":t}across(){const e=this.scroller.width;if(this.scroller.most<4&&this.onScreen)return{from:0,to:e};const t=[];for(const u of this.raw){if(u.alpha<.25||u.w>e*.9||u.y+u.h<=0||u.kind!=="text"&&u.kind!=="image"&&u.kind!=="ring"&&!u.mover)continue;let[p,g]=[u.x,u.x+u.w];for(const f of u.clips)[p,g]=[Math.max(p,f.x),Math.min(g,f.x+f.w)];if(g-p<2)continue;const v=u.kind==="ring"||u.clips.some(f=>this.frames.has(f))?0:Math.min(u.h,400)*(g-p);t.push({from:p,to:g,y:u.y,much:v,text:u.kind==="text"})}if(!t.length)return{from:0,to:e};const i=(u,p)=>{let g=0;const v=u.reduce((m,M)=>m+M.much,0),f=[...u].sort((m,M)=>p(m)-p(M));return p(f.find(m=>(g+=m.much)>v*.02)??f[0])},n=t.filter(u=>u.text),a=n.length?-i(n,u=>-u.to)-i(n,u=>u.from):e;this.banner=this.raw.filter(u=>u.kind==="image"&&u.y>this.scroller.height-this.scroller.view&&u.w>a*1.35&&Math.abs(u.x+u.w/2-e/2)<20);for(const u of this.banner){const p=t.findIndex(g=>!g.text&&g.y===u.y&&g.to-g.from>a);p>=0&&t.splice(p,1)}let[s,o]=[i(t,u=>u.from),-i(t,u=>-u.to)];for(let u=0;u<3;u++)for(const p of t)p.from<s&&p.to>s+20&&(s=p.from),p.to>o&&p.from<o-20&&(o=p.to);const[c,l]=[s,o],d=u=>u<160?e*.06:4;for(const u of t)u.from<s&&u.from>c-d(u.y)&&(s=u.from),u.to>o&&u.to<l+d(u.y)&&(o=u.to);for(const u of this.raw)u.kind!=="fill"||u.alpha<.5||u.w<160||u.h<160||u.w>e*.5||u.x>=s&&u.x+u.w<=o||u.paint.includes("gradient(")||gi(u.paint,this.background)===gi(this.background,this.background)||t.filter(p=>p.text&&p.from>=u.x&&p.to<=u.x+u.w&&p.y>=u.y&&p.y<=u.y+u.h).length>3&&([s,o]=[Math.min(s,u.x),Math.max(o,u.x+u.w)]);const h=this.anchor();return{from:Math.max(0,s)-h,to:Math.min(e,o)-h}}get onScreen(){return this.desk??=[...this.scope.querySelectorAll("*")].slice(0,60).some(e=>{const{width:t,height:i}=e.getBoundingClientRect();return t<this.scroller.width*.97||i<this.scroller.view*.9?!1:e.matches("img,video")||/url\(/.test(ye.win.getComputedStyle(e).backgroundImage)})}desk;anchor(){return this.settings.content?this.scope.getBoundingClientRect().left:0}shift(e,t,i){this.each(e,n=>{n.x-=t,n.y+=i},n=>n+i),this.left=t,this.offset.y+=i}each(e,t,i){const n=new Set,a=s=>{!s||n.has(s)||(n.add(s),t(s))};for(const s of e.flatMap(o=>o.mover?[o,...o.mover.ops]:[o]))if(a(s),s.mover&&(a(s.mover.box),a(s.mover.at??null),s.mover.masks?.forEach(a)),s.clips.forEach(a),s.masks?.forEach(a),s.kind==="text"){a(s.over),s.baseline=i(s.baseline);for(const o of s.lines)o.y=i(o.y)}this.solids.forEach(a),this.links.forEach(a);for(const s of this.cuts)a(s.op),s.cy=s.op.y+s.op.h/2}fold(e,t){const i=new Set(this.cuts.filter(c=>c.lift>=3).map(c=>c.op)),n=this.raw.filter(c=>c.alpha>.1&&c.y<t&&c.y+c.h>e&&(c.kind==="text"||c.h<this.scroller.view*.5||c.kind==="image"&&c.w<this.scroller.width*.9)).map(c=>({top:c.y,bottom:c.y+c.h,title:i.has(c)})).sort((c,l)=>c.top-l.top),a=[];let s=e,o=!1;for(const c of n){const[l,d]=o?[yn.titleMost,yn.titleKept]:[yn.most,yn.kept];c.top-s>l&&a.push({at:s+d/2,by:c.top-s-d}),c.bottom>s&&([s,o]=[c.bottom,c.title])}return a.length?(this.folded=c=>a.reduce((l,{at:d,by:h})=>l-Math.min(h,Math.max(0,c-d)),c),this.each(this.raw,c=>{const l=this.folded(c.y);c.h=this.folded(c.y+c.h)-l,c.y=l},this.folded),this.folded(t)):t}folded=e=>e;level(e,t,i){const n=h=>h.x>=-1&&h.x+h.w<=e+1&&h.y>=t-1&&h.y+h.h<=i+1;this.links=this.links.map(h=>h.y+h.h>t&&h.y<i?h:{...h,w:0,h:0});const a=Math.min(1.3,Math.max(1,e/820)),s=this.solids.filter(h=>h.kind==="cell"),[o,c]=[Math.min(...s.map(h=>h.lift)),Math.max(...s.map(h=>h.lift))];for(const h of this.solids)h.kind==="cell"&&(h.lift=c-o<.02?0:this.pieces.cell((h.lift-o)/(c-o),h.w)),h.lift*=a;for(const h of this.cuts)h.lift*=a;this.solids=this.solids.filter(h=>h.lift>.3&&n(h));const l=new Set(this.solids),d=h=>{for(;h&&!l.has(h);)h=h.on;return h};for(const h of this.solids){const u=h.on=d(h.on);h.base=u?.top??0,h.top=Math.round((h.base+h.lift)*4)/4,h.cy=u?.cy??h.y+h.h/2,h.delay=u?.delay??h.x/e*.8}this.cuts=this.cuts.filter(h=>n(h.op));for(const h of this.cuts)h.on=d(h.on),h.on?Object.assign(h,{cy:h.on.cy,delay:h.on.delay}):h.delay=h.op.x/e*1.1}walk(e,t){if(qh(e)||e.matches(hu)||this.settings.skip&&e.matches(this.settings.skip)||!(this.source.first&&this.source.last)&&this.furniture(e))return;const i=ye.win.getComputedStyle(e);if(i.display==="none")return;if(i.display==="contents")return this.inside(e,i,t);if(this.moving.slides.has(e)&&this.slide(e,i,t)||(nu(e)||this.beats(e))&&this.patch(e,i,t))return;const n={...t};(this.moving.idle.has(e)||La(e)&&[...this.moving.idle,...this.moving.slides].some(d=>e.contains(d)))&&(n.idle=!0);const a=e.getBoundingClientRect(),s=this.boxOf(a),{position:o}=i,c=o!=="static",l=o==="absolute"||o==="fixed";if(o==="fixed"&&!(this.source.first&&this.source.last&&this.scroller.most<4&&this.onScreen)){if(a.top>8||a.height>180||a.width<200||i.visibility==="hidden"||!this.source.first)return;s.y=a.top;const d=this.offset.y;this.offset.y=0,this.place(e,i,s,n,t,c,l),this.offset.y=d;return}this.place(e,i,s,n,t,c,l)}furniture(e){const{first:t,last:i}=this.source;if(e.tagName==="HEADER"&&e.querySelector("h1")&&e.getBoundingClientRect().height>140)return!1;if(!t&&/^(HEADER|NAV)$/.test(e.tagName)&&!e.closest("main,article"))return!0;if(i||e.tagName!=="FOOTER"||e.closest("article,blockquote"))return!1;for(let n=e;n.tagName!=="MAIN";n=n.parentElement){if(n.nextElementSibling&&n.closest("main"))return!1;if(!n.parentElement)break}return!0}place(e,t,i,n,a,s,o){let c=parseFloat(t.opacity);const l=c<.98&&this.arriving(e,t,c,o);if(l&&(c=1),c<.02||o&&i.w<=1&&i.h<=1||o&&/rect\((0(px)?[ ,]*){4}\)/.test(t.clip))return;n.alpha*=c;const d=ll(t);d&&(n.turn=n.turn?Mn(n.turn,d):d);const h=l?t.filter.replace(/blur\([^)]*\)/g,"").trim()||"none":t.filter;h!=="none"&&(n.filter=`${n.filter} ${h}`.trim()),t.mixBlendMode!=="normal"&&(n.blend=t.mixBlendMode),o&&(n.clips=n.held);const u=parseInt(t.zIndex),p=s||/flex|grid/.test(e.parentElement?ye.win.getComputedStyle(e.parentElement).display:""),g=p&&!Number.isNaN(u)||c<1||t.transform!=="none"||t.filter!=="none"||t.isolation==="isolate"||t.mixBlendMode!=="normal"||_u(t)||t.translate!=="none"||t.scale!=="none"||t.rotate!=="none";if(s||g){const E=new Di(p&&!Number.isNaN(u)?u:0);(E.z<0?a.context.under:a.context.over).push(E),n.layer=E,g&&(n.context=E)}t.textDecorationLine!=="none"&&t.textDecorationLine?n.deco=t:(o||/^inline-/.test(t.display)||t.float!=="none")&&(n.deco=null);const v=n.turn?this.sizeOf(e,t,i,n.turn):i,f=t.visibility==="visible",m=Da(t,v),M=this.linkOf(e,t,i,f);M>=0&&(n.link=M);const w=l||v.w<=0||v.h<=0?[]:this.masksOf(t,v,m,n.turn);w.length&&(n.masks=[...n.masks??[],...w]);const x=this.surface(t,n.behind);if(f&&i.w>2&&i.h>2&&!n.turn&&this.raise(e,t,i,m,n,x),st(t.backgroundColor)||(n.behind=gi(t.backgroundColor,n.behind)),t.clipPath!=="none"&&!t.clipPath.startsWith("url")&&t.display!=="inline"&&(n.clips=[...n.clips,{...v,r:Pi,turn:n.turn,path:t.clipPath}]),f&&v.w>0&&v.h>0&&e!==ye.doc.documentElement){const E=e===ye.doc.body&&!g?this.page.own:n.layer.own.length||!(s||g)?n.layer.flow:n.layer.own;this.paintBox(E,t,v,m,n,e)}const S=e===this.scroller.root?null:this.clipOf(t,v,m,n.turn);S&&(n.clips=[...n.clips,S]),(s||d)&&(n.held=n.clips),!(f&&this.replaced(e,t,v,m,n))&&this.inside(e,t,n)}arriving(e,t,i,n){if(this.settings.reveal&&e.matches(this.settings.reveal)||ct(e,"IMG")||ct(e,"PICTURE"))return!0;if(i>=.9||e.closest("[inert],[aria-hidden=true]"))return!1;const a=e.style?.opacity;if(n&&this.covers(e))return!1;if(a)return t.pointerEvents!=="none"||!n;if(n||this.doubled(e))return!1;const s=t.transform!=="none"||t.translate!=="none"||t.animationName!=="none"||/opacity|all/.test(t.transitionProperty)&&t.transitionDuration!=="0s";return i<.05&&s}covers(e){const t=e.getBoundingClientRect();return[...e.parentElement?.querySelectorAll("img,video,picture")??[]].some(i=>{if(e.contains(i))return!1;const n=i.getBoundingClientRect();return n.width>40&&t.left<n.left+8&&t.right>n.right-8&&t.bottom>n.bottom-8&&t.top<n.bottom})}doubled(e){const t=e.getBoundingClientRect();return[...e.parentElement?.children??[]].some(i=>{if(i===e)return!1;const n=ye.win.getComputedStyle(i);if(n.position!=="absolute"||parseFloat(n.opacity)<.3||n.visibility!=="visible"||i.textContent!==e.textContent)return!1;const a=i.getBoundingClientRect();return a.width>=t.width*.9&&a.height>=t.height*.9})}framed(e,t,i,n){let a=null;try{a=e.contentDocument}catch{}if(!a?.defaultView||!a.body?.childElementCount||this.framing||t.w<40||t.h<40)return!1;const[s,o,c]=[ye.doc,this.slid,n.layer.flow.length],l=e.getBoundingClientRect(),[d,h]=[l.left+e.clientLeft,l.top+e.clientTop];this.framing=!0,Or(a),this.slid={x:o.x-d,y:o.y-h};try{const u=ye.win.getComputedStyle(a.body),p={...t,r:i,turn:null};this.frames.add(p);const g=[...n.clips,p],v={...n,clips:g,held:g,title:0};for(const f of[ye.win.getComputedStyle(a.documentElement).backgroundColor,u.backgroundColor])st(f)||(n.layer.flow.push({...this.common(t,n),kind:"fill",paint:f,r:i}),v.behind=gi(f,v.behind));this.inside(a.body,u,v)}finally{this.slid=o,this.framing=!1,Or(s)}return n.layer.flow.length>c||n.layer.over.length>0}framing=!1;frames=new Set;inside(e,t,i){if(e.tagName==="IFRAME")return;const n=e.tagName==="DETAILS"&&!e.open,a=e.shadowRoot;this.pseudo(e,"::before",t,i),t.display==="list-item"&&this.marker(e,t,i);const s=ct(e,"SLOT")&&e.assignedNodes().length?e.assignedNodes({flatten:!0}):(a??e).childNodes;for(const o of s)n&&o.tagName!=="SUMMARY"||(o.nodeType===3?t.visibility==="visible"&&this.text(o,e,t,i):o.nodeType===1&&this.walk(o,i));this.pseudo(e,"::after",t,i)}common(e,t){return{x:e.x,y:e.y,w:e.w,h:e.h,clips:t.clips,masks:t.masks,alpha:t.alpha,turn:t.turn,filter:t.filter,blend:t.blend,idle:t.idle}}sizeOf(e,t,i,n){const a="offsetWidth"in e;let s=a?e.offsetWidth:parseFloat(t.width),o=a?e.offsetHeight:parseFloat(t.height);return(!s||!o)&&([s,o]=[i.w/(Math.hypot(n[0],n[1])||1),i.h/(Math.hypot(n[2],n[3])||1)]),{x:i.x+(i.w-s)/2,y:i.y+(i.h-o)/2,w:s,h:o}}linkOf(e,t,i,n){if(!e.matches(Pa)||t.pointerEvents==="none"||!n)return-1;let a=i;for(const s of e.querySelectorAll(":scope > span")){if(ye.win.getComputedStyle(s).position!=="absolute")continue;const o=this.boxOf(s.getBoundingClientRect());o.w*o.h>a.w*a.h&&(a=o)}for(const s of["::before","::after"]){const o=ye.win.getComputedStyle(e,s);if(o.content!=="none"&&o.position==="absolute"&&o.top==="0px"&&o.left==="0px"&&o.right==="0px"&&o.bottom==="0px"){const c=Ua(e),l=c&&this.boxOf(c.getBoundingClientRect());l&&l.w*l.h>a.w*a.h&&(a=l)}}return a.w<2||a.h<2?-1:this.links.push({x:a.x,y:a.y,w:a.w,h:a.h,element:e,field:e.matches(uu),mover:this.mover?.again?void 0:this.mover??void 0})-1}worded(e,t){const{element:i,field:n}=this.links[t.link];if(n||t.solid?.link===t.link)return 0;const[a,s]=[this.links[t.link],t.solid];return s&&a.w*a.h>s.w*s.h*.8?(s.link<0&&(s.link=t.link),0):(i.textContent?.trim().length??0)>70&&!e.closest("h1,h2,h3,h4,h5,h6,strong,b")?0:this.pieces.link(i)}surface(e,t){const i=!st(e.backgroundColor)&&gi(e.backgroundColor,t)!==gi(t,t)||e.backgroundImage!=="none"&&!e.backgroundClip.includes("text"),n=["Top","Right","Bottom","Left"].filter(s=>parseFloat(e[`border${s}Width`])>0&&e[`border${s}Style`]!=="none"&&!st(e[`border${s}Color`])).length,a=e.boxShadow!=="none"&&ni(e.boxShadow).some(s=>!st(_n.exec(s)?.[0]??"")&&gu(s));return{filled:i,lined:n===4,shadow:a}}raise(e,t,i,n,a,s){if(this.mover)return;const o=this.pieces.title(e,t);if(o&&(a.title=o),s.filled&&i.w<=22&&i.h<=22&&i.w>=5&&Math.abs(i.w-i.h)<3&&this.inGrid(e))return this.cell(e,i,t.backgroundColor,a.alpha,a);const c=this.pieces.kind(e,t,i,s,a.solid);if(!c||!this.whole(i,a)||/blur/.test(a.filter)||!this.pieces.asked(e)&&!e.childElementCount&&!e.textContent?.trim()&&!e.matches(Pa)&&!/^(IMG|VIDEO|CANVAS)$/.test(e.tagName)&&(a.layer.z<0||/absolute|fixed/.test(t.position)))return;const[l,d]=c,h=M=>!M.childElementCount&&!M.textContent?.trim()&&!M.matches(Pa);if(l==="tile"&&!this.pieces.asked(e)&&h(e)&&[...e.parentElement?.children??[]].filter(h).length>5||l==="image"&&this.seeThrough(e,s.filled)||l==="image"&&a.solid&&Math.abs(a.solid.y-i.y)<3&&Math.abs(a.solid.h-i.h)<5)return;const u=!s.lined&&!s.shadow&&st(t.backgroundColor),p=l!=="image"&&u?xn(ni(t.backgroundImage)[0]):null;if(p&&this.pictures.seeThrough(this.address(p)))return;const g=p?this.address(p):l==="image"&&ct(e,"IMG")&&!s.lined&&!s.shadow?this.address(this.sourceOf(e)):"",v=ct(e,"VIDEO")&&!s.lined&&!s.shadow?this.pictures.filmGround(e):g&&this.pictures.ground(g);if(v&&ai(a.behind).every((M,w)=>Math.abs(M-v[w])<.035)||l==="card"&&!s.shadow&&!this.pieces.asked(e)&&this.ruled(e,t)||l==="card"&&!s.filled&&!s.shadow&&Math.max(...n)<2&&i.w>560&&i.h>260&&!this.pieces.asked(e))return;const f=Math.min(Math.max(...n),i.w/2,i.h/2),m={...i,r:f,lift:d,top:d,base:0,cy:i.y+i.h/2,delay:0,kind:l,link:a.link,on:a.solid,element:e};this.solids.push(m),this.solidOf.set(e,m),a.solid=m}ruled(e,t){if(st(t.backgroundColor)||parseFloat(t.borderTopLeftRadius)>2||ai(t.backgroundColor,"#fff").some((n,a)=>Math.abs(n-ai(this.background,"#fff")[a])>.01))return!1;const i=e.getBoundingClientRect();return[e.previousElementSibling,e.nextElementSibling].some(n=>{const a=n?.getBoundingClientRect();if(!a?.width)return!1;const s=Math.max(a.left-i.right,i.left-a.right,a.top-i.bottom,i.top-a.bottom);return s>-1.5&&s<2.5})}whole(e,t){if(t.masks)return!1;let[i,n,a,s]=[e.x,e.y,e.x+e.w,e.y+e.h];for(const o of t.clips)o.turn||([i,n,a,s]=[Math.max(i,o.x),Math.max(n,o.y),Math.min(a,o.x+o.w),Math.min(s,o.y+o.h)]);return Math.max(0,a-i)*Math.max(0,s-n)>e.w*e.h*.9}inGrid(e){const t=e.parentElement;return t?t.childElementCount>=60||t.childElementCount>=5&&(t.parentElement?.childElementCount??0)>=7&&t.childElementCount*t.parentElement.childElementCount>=60:!1}seeThrough(e,t){return t?!1:La(e)?!0:ct(e,"IMG")?this.pictures.seeThrough(this.sourceOf(e)):ct(e,"CANVAS")}sourceOf(e){return(!e.currentSrc||/^data:image\/(gif|svg)/.test(e.currentSrc))&&(e.dataset.src||e.dataset.lazySrc)||e.currentSrc||e.src}clipOf(e,t,i,n){if(e.overflowX==="visible"&&e.overflowY==="visible"||e.display==="inline")return null;const a=h=>parseFloat(e[`border${h}Width`])||0,[s,o,c,l]=[a("Top"),a("Right"),a("Bottom"),a("Left")],d={x:t.x+l,y:t.y+s,w:t.w-l-o,h:t.h-s-c};return e.overflowX==="clip"&&e.overflowY==="visible"&&Object.assign(d,{y:d.y-1e4,h:d.h+2e4}),e.overflowY==="clip"&&e.overflowX==="visible"&&Object.assign(d,{x:d.x-1e4,w:d.w+2e4}),{...d,r:i.map(h=>Math.max(0,h-Math.max(s,l))),turn:n}}paintBox(e,t,i,n,a,s){const o=this.common(i,a),c=t.boxShadow==="none"?[]:ni(t.boxShadow).reverse(),l=(h,u)=>{if(h.includes("inset")!==u)return;const p=_n.exec(h)?.[0]??"",[g=0,v=0,f=0,m=0]=(h.replace(p,"").match(/-?[\d.]+(?=px)/g)??[]).map(Number);st(p)||!g&&!v&&!f&&!m||e.push({...o,kind:"shadow",color:p,r:n,dx:g,dy:v,blur:f,spread:m,inset:u})};if(c.forEach(h=>l(h,!1)),t.backgroundClip.includes("text")||t.webkitBackgroundClip==="text"){const h=ni(t.backgroundImage)[0];h.includes("gradient(")?a.ink={paint:h,box:{...i}}:st(t.backgroundColor)||(a.ink={paint:t.backgroundColor,box:{...i}})}else st(t.backgroundColor)||e.push({...o,kind:"fill",paint:t.backgroundColor,r:n}),t.backgroundImage!=="none"&&this.backgrounds(e,t,i,n,o,s);c.forEach(h=>l(h,!0)),this.borders(e,t,o,n);const d=parseFloat(t.outlineWidth);if(d&&t.outlineStyle!=="none"&&t.outlineStyle!=="auto"&&!st(t.outlineColor)){const h=d+(parseFloat(t.outlineOffset)||0);e.push({...o,...xu(i,h),kind:"ring",color:t.outlineColor,r:n.map(u=>u?u+h:0),width:d})}}masksOf(e,t,i,n){const a=e,s=ni(e.maskImage||a.webkitMaskImage||"none").filter(h=>h!=="none");if(!s.length)return[];const o={...t,r:i,turn:n},c=(h,u)=>{const p=ni(h);return p[u%p.length]},l=`${e.maskComposite} ${a.webkitMaskComposite}`;if(s.length>1&&/exclude|subtract|xor/.test(l)){const h=u=>(/content/.test(`${e.maskClip} ${e.maskOrigin}`)&&parseFloat(a[`padding${u}`])||0)+(parseFloat(a[`border${u}Width`])||0);return[{...o,fit:{size:"auto",position:"0% 0%",repeat:"repeat"},hole:{t:h("Top"),r:h("Right"),b:h("Bottom"),l:h("Left")}}]}const d=s.flatMap((h,u)=>{const p={size:c(e.maskSize||"auto",u),position:c(e.maskPosition||"0% 0%",u),repeat:c(e.maskRepeat||"repeat",u)},g=xn(h);return g?[{...o,src:this.address(g),fit:p}]:h.includes("gradient(")?[{...o,paint:h,fit:p}]:[]});return/intersect|source-in/.test(l)?d:d.slice(0,1)}address(e){try{const t=/^(data|blob):/.test(e)?e:new URL(e,ye.doc.baseURI).href;return this.settings.picture&&!/^(data|blob):/.test(t)?new URL(this.settings.picture(t),ye.doc.baseURI).href:t}catch{return e}}backgrounds(e,t,i,n,a,s){const o=ni(t.backgroundImage),c=(l,d)=>{const h=ni(l);return h[d%h.length]};for(let l=o.length-1;l>=0;l--){const d=o[l];if(d==="none")continue;const h={size:c(t.backgroundSize,l),position:c(t.backgroundPosition,l),repeat:c(t.backgroundRepeat,l)},u=c(t.backgroundBlendMode,l),p=u==="normal"?a:{...a,blend:u};c(t.backgroundAttachment,l)==="fixed"&&h.size==="auto"&&(h.size="cover");const g=xn(d);g?e.push({...p,kind:"image",src:this.address(g),fit:h,r:n}):d.includes("gradient(")?e.push({...p,kind:"fill",paint:d,r:n,fit:h}):s&&!this.remarks.includes(`background ${d.slice(0,24)}`)&&this.remarks.push(`background ${d.slice(0,24)}`)}}borders(e,t,i,n){const a=c=>{const[l,d]=[t[`border${c}Color`],t[`border${c}Style`]];return{width:d==="none"||d==="hidden"||st(l)?0:parseFloat(t[`border${c}Width`]),color:l,style:d}},s=[a("Top"),a("Right"),a("Bottom"),a("Left")],[o]=s;if(s.every(c=>c.width===o.width&&c.color===o.color&&c.style===o.style)&&o.width&&(o.style==="solid"||n.some(c=>c>0)))e.push({...i,kind:"ring",color:o.color,r:n,width:o.width});else if(s.some(c=>c.width)){const c=n.some(l=>l>0)?[...i.clips,{x:i.x,y:i.y,w:i.w,h:i.h,r:n,turn:i.turn}]:i.clips;e.push({...i,clips:c,kind:"sides",sides:s})}}replaced(e,t,i,n,a){const s=a.layer.flow,o=()=>{const h=f=>parseFloat(t.getPropertyValue(f))||0,[u,p,g,v]=["top","right","bottom","left"].map(f=>h(`border-${f}-width`)+h(`padding-${f}`));return{x:i.x+v,y:i.y+u,w:i.w-v-p,h:i.h-u-g}},c=h=>{s.push(h),this.pieces.stands(e,t,i,a.solid)&&a.alpha>.5&&!a.turn&&this.cut(h,this.pieces.stands(e,t,i,a.solid),a)},l={size:{cover:"cover",contain:"contain",none:"auto","scale-down":"contain",fill:"100% 100%"}[t.objectFit]??"100% 100%",position:t.objectPosition,repeat:"no-repeat"};if(ct(e,"IMG")){const h=this.sourceOf(e),u=o();if(!h||u.w<1||u.h<1)return!0;const p={...this.common(u,a),kind:"image",src:this.address(h),fit:l,r:n};return this.solidOf.has(e)||!this.pictures.seeThrough(p.src)?s.push(p):c(p),!0}if(La(e)){const h=this.cells(e,a),u=o();return u.w>0&&u.h>0&&(h?p=>s.push(p):c)({...this.common(u,a),kind:"image",src:this.drawing(e,u),fit:{size:"100% 100%",position:"0 0",repeat:"no-repeat"},r:Pi}),!0}if(ct(e,"CANVAS")||ct(e,"VIDEO")){const h=ct(e,"VIDEO")&&(e.readyState<2||e.currentTime===0&&e.poster)?e.poster:"",u={...this.common(o(),a),kind:"image",src:h?this.address(h):"",fit:l,r:n};return h||(u.live=e),s.push(u),!0}const d=jh(e);if(d||ct(e,"IFRAME")){if(!d&&this.framed(e,o(),n,a))return!0;const h=d??e,u=!!d||!a.turn&&a.alpha>.5&&Yh(h,i);return s.push({...this.common(u?i:o(),a),kind:"fill",paint:u?"transparent":"rgba(127, 127, 127, 0.18)",r:n,...u&&{pane:h}}),this.remarks.push(`iframe ${h.src.slice(0,80)}`),!0}return ct(e,"INPUT")||ct(e,"TEXTAREA")||ct(e,"SELECT")?(this.field(e,t,o(),a),!0):!1}cells(e,t){const i=e.querySelectorAll("rect");if(i.length<60||t.turn)return!1;const n=i[Math.floor(i.length/2)].getBoundingClientRect();if(n.width<3||n.width>26||Math.abs(n.width-n.height)>3)return!1;for(const a of i){const s=ye.win.getComputedStyle(a),o=this.boxOf(a.getBoundingClientRect());Math.abs(o.w-n.width)>1||Math.abs(o.h-n.height)>1||this.cell(a,o,s.fill,parseFloat(s.fillOpacity)*parseFloat(s.opacity),t)}return!0}cell(e,t,i,n,a){if(this.mover||a.clips.some(o=>t.x+t.w>o.x+o.w+1||t.x<o.x-1))return;const s=vu(i,a.behind)*n;this.solids.push({...t,r:0,lift:s,top:s,base:0,cy:t.y+t.h/2,delay:0,kind:"cell",link:-1,on:a.solid,element:e})}cut(e,t,i){this.mover||e.w*e.h>6e5||e.w<2||e.h<2||!this.whole(e,i)||/blur/.test(i.filter)||this.cuts.push({op:e,lift:t,on:i.solid,cy:e.y+e.h/2,delay:0,link:i.link})}field(e,t,i,n){if(ct(e,"INPUT")&&/^(checkbox|radio|range|color|file|hidden|image)$/.test(e.type)){if(t.appearance==="none"||e.type==="hidden")return;const S=e.type==="radio",E=S?[50,50,50,50]:[2,2,2,2],A=this.common(i,n);if(e.type==="range")n.layer.flow.push({...A,y:i.y+i.h/2-3,h:6,kind:"fill",paint:"rgb(170, 170, 170)",r:[3,3,3,3]});else{const _=(e.type==="checkbox"||S)&&e.checked;n.layer.flow.push({...A,kind:"fill",paint:_?"rgb(0, 117, 255)":"rgb(255, 255, 255)",r:E}),n.layer.flow.push({...A,kind:"ring",color:_?"rgb(0, 117, 255)":"rgb(118, 118, 118)",r:E,width:1})}return}const a=ct(e,"SELECT")?e.selectedOptions[0]?.text??"":e.value,s=!a&&!ct(e,"SELECT"),o=ct(e,"INPUT")&&e.type==="password",c=s?e.placeholder:o?"\u2022".repeat(a.length):a;if(!c)return;const l=Fr(c,s?ye.win.getComputedStyle(e,"::placeholder").textTransform:t.textTransform),d=s?ye.win.getComputedStyle(e,"::placeholder").letterSpacing:t.letterSpacing,h=s?ye.win.getComputedStyle(e,"::placeholder").color:t.color,u=s&&parseFloat(ye.win.getComputedStyle(e,"::placeholder").opacity)||1,p=Sn(t),g=wn(p),v=ct(e,"INPUT")&&/^(button|submit|reset)$/.test(e.type),f=Vi(l,p,d),m=parseFloat(t.lineHeight)||g.ascent+g.descent,M=ct(e,"TEXTAREA")?i.y+m/2:i.y+i.h/2,w=v||t.textAlign==="center"?i.x+(i.w-f)/2:i.x,x={...i,r:Pi,turn:n.turn};n.layer.flow.push({...this.common({x:w,y:M-m/2,w:f,h:m},n),alpha:n.alpha*u,clips:[...n.clips,x],kind:"text",text:l,font:p,paint:h,over:null,spacing:d==="normal"?"0px":d,baseline:M+(g.ascent-g.descent)/2,lines:[],rtl:t.direction==="rtl"})}marker(e,t,i){const n=t.listStyleType;if(n==="none"||t.visibility!=="visible")return;const a=/^disclosure-(open|closed)$/.exec(n)?.[1],s=ye.doc.createRange();s.selectNodeContents(e);const o=s.getClientRects()[0];if(!o)return;const c=t.listStylePosition==="inside",l=ye.win.getComputedStyle(e,"::marker"),d=Sn(l.fontSize?l:t),h=wn(d),u=this.boxOf(e.getBoundingClientRect()),p=[...e.parentElement?.children??[]].filter(_=>_.tagName==="LI").indexOf(e),g=e.parentElement?.start??1,v=e.value||g+p,f=String.fromCharCode(97+(v-1)%26),m=a?a==="open"?"\u25BE":"\u25B8":{disc:"\u2022",circle:"\u25E6",square:"\u25AA","lower-alpha":`${f}.`,"upper-alpha":`${f.toUpperCase()}.`}[n]??(/^["']/.test(n)?n.slice(1,-1):`${v}.`),M=parseFloat(t.fontSize),w=m==="\u2022"||m==="\u25E6"||m==="\u25AA",x=parseFloat(t.lineHeight)||h.ascent+h.descent,S=w?M*.36:Vi(m,d),E=this.boxOf(o).y,A=c?this.boxOf(o).x-S-M*(a?.12:.3):u.x-S-M*.3;if(w){const _=h.ascent*2/3,R=(_+1)/4,T=c?this.boxOf(o).x-R*2-8:u.x-_-8,[C,P]=[T+R,E+(o.height-h.ascent-h.descent)/2+(h.ascent-_)*1.5+R];i.layer.flow.push({...this.common({x:C-R,y:P-R,w:R*2,h:R*2},i),kind:"fill",paint:l.color||t.color,r:m==="\u25AA"?Pi:[R,R,R,R]});return}i.layer.flow.push({...this.common({x:A,y:E,w:S,h:o.height},i),kind:"text",text:m,font:d,paint:l.color||t.color,over:null,spacing:"0px",baseline:E+(Math.min(x,o.height)-h.ascent-h.descent)/2+h.ascent,lines:[],rtl:!1})}pseudo(e,t,i,n){const a=ye.win.getComputedStyle(e,t),{content:s}=a;if(s==="none"||s==="normal"||a.display==="none"||a.visibility!=="visible")return;let o=parseFloat(a.opacity);if(o<.02)return;const c=[...s.matchAll(/"((?:[^"\\]|\\.)*)"/g)].map(I=>I[1].replace(/\\(.)/g,"$1")).join(""),l=xn(s.split(" / ")[0]),d=Sn(a),h=wn(d),u=ll(a),p={...n,alpha:n.alpha*o};a.filter!=="none"&&(p.filter=`${p.filter} ${a.filter}`.trim()),a.mixBlendMode!=="normal"&&(p.blend=a.mixBlendMode);const g=I=>parseFloat(I)||0,v={t:g(a.paddingTop)+g(a.borderTopWidth),r:g(a.paddingRight)+g(a.borderRightWidth),b:g(a.paddingBottom)+g(a.borderBottomWidth),l:g(a.paddingLeft)+g(a.borderLeftWidth)},f=parseFloat(a.lineHeight)||h.ascent+h.descent,m=a.boxSizing==="border-box";let M=g(a.width)+(m?0:v.l+v.r),w=g(a.height)+(m?0:v.t+v.b);(a.width==="auto"||a.display==="inline")&&(M=(c?Vi(c,d,a.letterSpacing):0)+v.l+v.r),(a.height==="auto"||a.display==="inline")&&(w=(c?f:0)+v.t+v.b);let x,S;const E=a.position==="absolute"||a.position==="fixed";if(E){if(a.position==="fixed")return;const I=Ua(e)??ye.doc.documentElement,Z=this.boxOf(I.getBoundingClientRect()),H=ye.win.getComputedStyle(I),j={x:Z.x+g(H.borderLeftWidth),y:Z.y+g(H.borderTopWidth)};I===ye.doc.documentElement&&Object.assign(j,{x:-this.left,y:0}),x=j.x+g(a.left)+g(a.marginLeft),S=j.y+g(a.top)+g(a.marginTop)}else{const I=this.boxOf(e.getBoundingClientRect()),Z={x:I.x+g(i.borderLeftWidth)+g(i.paddingLeft),y:I.y+g(i.borderTopWidth)+g(i.paddingTop)},H={x:I.x+I.w-g(i.borderRightWidth)-g(i.paddingRight),y:I.y+I.h-g(i.borderBottomWidth)-g(i.paddingBottom)},j=i.display.includes("flex")||i.display.includes("grid"),Q=a.display.startsWith("inline")||j,Me=ye.doc.createRange();Me.selectNodeContents(e);const pe=[...Me.getClientRects()].filter(Ce=>Ce.width>0),Le=t==="::before"?pe[0]:pe.at(-1),ie=Le&&this.boxOf(Le),[oe,Y,K,me]=[g(a.marginLeft),g(a.marginRight),g(a.marginTop),g(a.marginBottom)];if(Q&&!(j&&i.flexDirection.startsWith("column"))){const Ce=j?g(i.columnGap):0;ie?x=t==="::before"?ie.x-M-Y-Ce:ie.x+ie.w+oe+Ce:x=i.textAlign==="center"||j&&i.justifyContent==="center"?Z.x+(H.x-Z.x-M)/2:Z.x+oe,S=(ie&&!j?ie.y+ie.h/2:(Z.y+H.y)/2)-w/2+(K-me)/2}else x=Z.x+oe,S=t==="::before"?Z.y+K:H.y-w-me}const A=/matrix(3d)?\(([^)]+)\)/.exec(a.transform);if(A){const I=A[2].split(",").map(Number),[Z,H]=A[1]?[I[12],I[13]]:[I[4],I[5]],[j,Q]=a.transformOrigin.split(" ").map(parseFloat),Me=u??[1,0,0,1],[pe,Le]=[M/2-j,w/2-Q];x+=Z+j+Me[0]*pe+Me[2]*Le-M/2,S+=H+Q+Me[1]*pe+Me[3]*Le-w/2}if(a.translate&&a.translate!=="none"){const[I,Z="0"]=a.translate.split(" "),H=(j,Q)=>g(j)*(j.endsWith("%")?Q/100:1);x+=H(I,M),S+=H(Z,w)}u&&(p.turn=p.turn?Mn(p.turn,u):u);const _={x,y:S,w:M,h:w};if(M<=0||w<=0)return;const R=parseInt(a.zIndex),T=E||a.position==="relative"?new Di(Number.isNaN(R)?0:R):null;T&&(T.z<0?n.context.under:n.context.over).push(T),E&&(p.clips=Ua(e)===e?n.clips:n.held);const C=T?T.flow:n.layer.flow,P=this.masksOf(a,_,Da(a,_),p.turn);if(P.length&&(p.masks=[...p.masks??[],...P]),this.paintBox(C,a,_,Da(a,_),p,null),l&&C.push({...this.common(_,p),kind:"image",src:this.address(l),fit:{size:"100% 100%",position:"0 0",repeat:"no-repeat"},r:Pi}),!c.trim())return;const N=S+v.t+(w-v.t-v.b)/2,U=Vi(c,d,a.letterSpacing),L=M-v.l-v.r,F=x+v.l+(a.textAlign==="center"||/flex|grid/.test(a.display)&&a.justifyContent==="center"?(L-U)/2:0);C.push({...this.common({x:F,y:N-f/2,w:U,h:f},p),kind:"text",text:Fr(c,a.textTransform),font:d,paint:Ia(a),over:null,spacing:a.letterSpacing==="normal"?"0px":a.letterSpacing,baseline:N+(h.ascent-h.descent)/2,lines:[],rtl:!1})}text(e,t,i,n){const{data:a}=e;if(!a.trim()||i.fontSize==="0px")return;const s=Sn(i),o=wn(s),c=ye.doc.createRange(),l=i.letterSpacing==="normal"?"0px":i.letterSpacing,d=n.ink&&st(Ia(i))?n.ink:null,h=d?.paint??Ia(i),{webkitTextStrokeWidth:u,webkitTextStrokeColor:p}=i,g=parseFloat(u)>0&&!st(p)?{color:p,width:parseFloat(u)}:void 0;if(st(h)&&!g)return;const v=parseFloat(i.fontSize),f=i.direction==="rtl",m=i.textOverflow==="ellipsis"&&i.overflowX!=="visible"&&t.scrollWidth>t.clientWidth+1?this.boxOf(t.getBoundingClientRect()).x+t.clientWidth-(parseFloat(i.paddingRight)||0):1/0,M=n.title||n.link<0||v<9?0:this.worded(t,n);let w=null;const x=(S,E)=>{const A=this.boxOf(E);let _=A;if(n.turn){const P=Vi(Fr(S,i.textTransform),s,l),N=o.ascent+o.descent;_={x:A.x+(A.w-P)/2,y:A.y+(A.h-N)/2,w:P,h:N}}const R=_.y+(_.h-o.ascent-o.descent)/2+o.ascent;if(_.x+_.w>m){const P=m-_.x;for(;S&&Vi(`${S}\u2026`,s,l)>P;)S=S.slice(0,-1);S+="\u2026",_={..._,w:Vi(S,s,l)}}const T={...this.common(_,n),kind:"text",text:Fr(S,i.textTransform),font:s,paint:h,over:d?.box??null,stroke:g,spacing:l,baseline:R,lines:yu(n.deco??i,R,v),rtl:f};if(w?.lines.length&&T.lines.length&&Math.abs(w.baseline-R)<1&&_.x>w.x)for(const P of w.lines)P.w=_.x-w.x;w=T,n.layer.flow.push(T);const C=n.title||M;return C&&!n.turn&&!st(h)&&n.alpha>.4&&this.cut(T,C,n),_.x+_.w<m};for(const S of a.matchAll(/\S+/gu)){c.setStart(e,S.index),c.setEnd(e,S.index+S[0].length);const E=c.getClientRects();if(!E.length)continue;if(E.length===1){if(E[0].width>0&&!x(S[0],E[0]))break;continue}let A="",_=null,R=S.index;for(const T of S[0]){c.setStart(e,R),c.setEnd(e,R+=T.length);const C=c.getClientRects()[0];if(!C)continue;_&&Math.abs(C.top-_.top)>2&&(x(A,_),A="",_=null),A+=T;const P=_??C;_=new DOMRect(Math.min(P.left,C.left),P.top,Math.max(P.right,C.right)-Math.min(P.left,C.left),P.height)}A&&_&&x(A,_)}}sections(e,t,i,n){const{settings:a}=this;let s=[];const o=T=>this.boxOf(T.getBoundingClientRect()).y,c=T=>{if(!/\p{L}/u.test(T))return"";const C=T.replace(/[\u200b#¶]/g,"").replace(/\s+/g," ").trim();if(C.length<=18)return C;const P=C.slice(0,18);return`${(P.lastIndexOf(" ")>7?P.slice(0,P.lastIndexOf(" ")):P).trim()}\u2026`};a.sections&&(s=a.sections.flatMap(({name:T,at:C})=>{const P=ye.doc.querySelector(C);return P||this.remarks.push(`section "${T}": nothing matches ${C}`),P?[{name:T,y:o(P),at:P}]:[]}));const l=T=>{const C=ye.win.getComputedStyle(T);return T.getClientRects().length&&C.visibility==="visible"&&T.getBoundingClientRect().height>8&&!T.closest("nav,footer,dialog,aside")},d=[...e.querySelectorAll("h1,h2")].filter(l),h=[...e.querySelectorAll("h3,h4,h5,h6")].filter(l);if(!a.sections){const T=new Set;for(const C of ye.doc.querySelectorAll('header a[href*="#"], nav a[href*="#"]')){if(C.pathname!==ye.doc.location.pathname||C.hash.length<2)continue;const P=ye.doc.getElementById(decodeURIComponent(C.hash.slice(1)));if(!P||T.has(P)||!e.contains(P)||!P.getClientRects().length)continue;T.add(P);const N=P.contains(e)||P.getBoundingClientRect().height>this.scroller.height*.8,U=N&&e.querySelector("h1"),L=N?U&&ol(U).trim().length<=18&&c(Lr(U))||"Top":c(Lr(C));L&&s.push({name:L,y:o(P),at:P})}if(s.length>=3){const C=new Set([...T].map(P=>(P.matches("h1,h2")?P:P.querySelector("h1,h2"))?.tagName));for(const P of d){const N=o(P)-24,U=c(Lr(P));U&&C.has(P.tagName)&&![...T].some(L=>L.contains(P)||P.contains(L))&&!s.some(L=>Math.abs(L.y-N)<90)&&s.push({name:U,y:N,at:P})}}else{s=d.map(U=>({name:c(Lr(U)),y:o(U)-24,at:U})).filter(U=>U.name);let C=[];const P=U=>U.length?U[U.length-1].y-U[0].y+1:0,N=[];for(const U of s.length>2?[]:["H3","H4","H5","H6"]){const L=h.filter(I=>I.tagName===U),F=[];for(const I of L.sort((Z,H)=>o(Z)-o(H))){const Z=c(Lr(I));Z&&(!F.length||o(I)-24-F[F.length-1].y>60)&&F.push({name:Z,y:o(I)-24,at:I})}!F.length||L.length/F.length>2||new Set(F.map(I=>I.name)).size<F.length||(s.length+N.length<3&&N.push(...F.filter(I=>parseFloat(ye.win.getComputedStyle(I.at).fontSize)>=19&&!N.some(Z=>Math.abs(Z.y-I.y)<90))),P(F)>P(C)*1.3&&(C=F))}s.push(...(N.length?N:C).filter(U=>!s.some(L=>Math.abs(L.y-U.y)<90)))}if(s.sort((C,P)=>C.y-P.y),s=s.filter((C,P)=>P===0||C.y-s[P-1].y>(s[P-1].at?.matches("h1")?90:60)),s=s.filter(C=>C.y>=i-40&&C.y<n),this.source.name&&!(this.source.first&&this.source.last)?s=[{name:this.source.name,y:i}]:(!s.length||s[0].y-i>500||s[0].y-i>100&&!s[0].at?.matches("h1")&&!s[0].at?.querySelector("h1"))&&s.unshift({name:this.source.name??"Top",y:i}),s.length>16){const C=(s.length-1)/15;s=Array.from({length:16},(P,N)=>s[Math.round(N*C)])}}s.sort((T,C)=>T.y-C.y);const u=T=>T.clips.every(C=>T.y+T.h/2>C.y&&T.y+T.h/2<C.y+C.h&&T.x+T.w>C.x&&T.x<C.x+C.w),p=[...this.raw,...this.cuts.map(T=>T.op)].filter(T=>T.kind==="text"&&T.alpha>.2&&u(T)),g=new Map(this.cuts.map(T=>[T.op,T.lift])),v=(T,C)=>T.x+T.w>C.x-2&&T.x<C.x+C.w+2&&T.y+T.h/2>C.y&&T.y+T.h/2<C.y+C.h,f=T=>T.reduce((C,P)=>!C||P.y+P.h/2<C.y||P.x<C.x&&P.y<C.y+C.h/2?P:C,null),m=[...p.map(T=>({x:T.x,y:T.y,w:T.w,h:T.h,top:g.get(T)??0,solid:!1})),...this.raw.filter(T=>T.kind!=="text"&&T.kind!=="shadow"&&T.alpha>.2&&u(T)&&T.w>3&&T.h>3&&Math.max(T.w,T.h)<(T.kind==="image"?240:48)).map(T=>({x:T.x,y:T.y,w:T.w,h:T.h,top:0,solid:!1})),...this.cuts.filter(T=>T.op.kind==="image"&&!T.on&&(T.op.w>=48||T.op.h>=48)).map(({op:T,lift:C})=>({x:T.x,y:T.y,w:T.w,h:T.h,top:C,solid:!0})),...this.solids.filter(T=>!T.on).map(T=>({x:T.x,y:T.y,w:T.w,h:T.h,top:T.top,solid:!0}))],M=(T,C)=>{const P=(F,I)=>ai(F,I).reduce((Z,H)=>Z+H,0)>1.5;let N=this.background,U=!1;for(const F of this.raw)F.kind!=="fill"&&F.kind!=="image"||F.alpha<.6||F.turn||F.w<60||F.h<30||F.x>T||F.x+F.w<T||F.y>C||F.y+F.h<C||F.clips.some(I=>T<I.x||T>I.x+I.w||C<I.y||C>I.y+I.h)||(F.kind==="image"?U=!0:F.paint.includes("gradient(")?[N,U]=[gi(_n.exec(F.paint)?.[0]??N,N),!1]:[N,U]=[gi(F.paint,N),U&&ai(F.paint,"#000").join()!==ai(F.paint,"#fff").join()]);if(!U)return P(N,"#fff");const L=p.reduce((F,I)=>Math.abs(I.y+I.h/2-C)<60&&I.x>T-20&&(!F||I.x<F.x)?I:F,null);return L?.kind==="text"&&!L.paint.includes("gradient(")?!P(L.paint,N):P(N,"#fff")},w=T=>{const C=T.y+Math.min(T.h/2,150);let P=T;for(const N of m)N.x<P.x-1&&N.y+2<C&&N.y+N.h-2>C&&(P=N);return{x:P.x-(P.solid?0:10)-t/2,y:C,h:P.top/(P.solid?1:2),pale:M(P.x-14,C)}},x=T=>T.reduce((C,P)=>!C||P.x<C.x?P:C,null),S=(T,C)=>T.x+T.w/2>C.x-4&&T.x+T.w/2<C.x+C.w+4&&T.y+T.h/2>C.y&&T.y+T.h/2<C.y+C.h,E=T=>{const C=m.filter(L=>S(L,T)),P=C.reduce((L,F)=>!L||F.y+F.h/2<L.y?F:L,null);if(!P)return null;const N=x(C.filter(L=>L.y<P.y+P.h&&L.y+L.h>P.y)),U=x(C.filter(L=>L.solid));return w(U&&U.x<N.x-6?U:N)},A=T=>this.boxOf(T.getBoundingClientRect()),_=(T,C,P)=>{const N=new Map;for(const F of T.children){if(F.matches("nav,footer,dialog,aside,p,br,script,style,svg,code,span")||T.matches("pre,code")||!F.getClientRects().length)continue;const I=A(F);if(I.h<12||I.w<60||I.y<C||I.y+I.h>P+30||!m.some(H=>S(H,I)))continue;const Z=`${F.tagName} ${T.matches("ul,ol,dl")?"":F.getAttribute("class")??""}`;N.set(Z,[...N.get(Z)??[],I])}const U=[...N].filter(([,F])=>F.length===1);for(const[F,[I]]of U){const Z=U.find(([H,[j]])=>H!==F&&N.has(H)&&H.split(" ")[0]===F.split(" ")[0]&&Math.abs(j.x-I.x)<6&&Math.abs(j.w-I.w)<6&&Math.abs(j.h-I.h)<I.h*.3);Z&&(N.get(Z[0]).push(I),N.delete(F))}const L=[];for(const F of N.values()){const I=[];for(const Z of F.sort((H,j)=>H.y-j.y||H.x-j.x)){const H=I[I.length-1];H&&Z.y<H.y+H.h-4?Z.x<H.x&&(I[I.length-1]=Z):I.push(Z)}I.length>1&&Math.max(...I.map(Z=>Z.x))-Math.min(...I.map(Z=>Z.x))<40&&L.push(I)}return L.length?L:[...T.children].flatMap(F=>{if(F.matches("nav,footer,dialog,aside,svg,pre"))return[];if(!F.getClientRects().length)return ye.win.getComputedStyle(F).display==="contents"?_(F,C,P):[];const I=A(F);return I.y+I.h<C||I.y>P?[]:_(F,C,P)})},R=(T,C,P,N)=>{const U=T&&(T.matches("h1,h2,h3,h4,h5,h6")?T:T.querySelector("h1,h2,h3,h4,h5,h6")),L=d.filter(ie=>o(ie)>C-30&&o(ie)<P).sort((ie,oe)=>o(ie)-o(oe)),F=U?[U]:[L.find(ie=>ie.matches("h1")),...L].filter(ie=>ie!==void 0);let I=null,Z=null;for(const ie of F)if(I=f(p.filter(oe=>v(oe,A(ie)))),I){Z=ie;break}if(N&&I&&Z?.matches("h1"))return[w({...I,top:g.get(I)??0,solid:!1})];const H=I?I.y+I.h:C,j=_(e,H-2,P),Q=Math.max(1,Math.max(...m.filter(ie=>ie.y>=H-2&&ie.y+ie.h<=P).map(ie=>ie.y+ie.h),H)-H),Me=ie=>ie[ie.length-1].y+ie[ie.length-1].h-ie[0].y,pe=Math.min(...m.filter(ie=>ie.y>=H-2&&ie.y+ie.h<=P).map(ie=>ie.x)),Le=j.filter(ie=>Me(ie)>Q*.2).flat().flatMap(ie=>E(ie)??[]).filter(ie=>ie.x+t/2<pe+t*.2);if(!Le.length){const ie=this.raw.find(oe=>oe.kind==="image"&&oe.w>t*.4&&oe.h>120&&oe.x<t*.2&&oe.y>=H-2&&oe.y+oe.h<=P+30);if(ie)return[{x:ie.x-4-t/2,y:ie.y+ie.h/2,h:0,pale:M(ie.x-14,ie.y+ie.h/2)}]}return(Le.length?Le:[E({x:0,y:H-2,w:t,h:P-H})].filter(ie=>ie!==null)).sort((ie,oe)=>ie.y-oe.y).filter((ie,oe,Y)=>oe===0||ie.y-Y[oe-1].y>8)};return s.map(({name:T,y:C,at:P},N)=>{const U=N===0?i:Math.max(i,C),L=s[N+1]?.y??n;return{name:T,x:0,y:U,w:t,h:L-U,targets:R(P,U,L,this.source.first&&N===0)}})}notes(e,t){const{names:i}=this.settings,n=[],a=(s,o,c,l)=>{const d=(o??"").replace(/\s+/g," ").trim();if(!d||d.length>28||n.length>=40)return;const h=s.x+s.w/2<t/2-20?-1:1,u=h<0?s.x:s.x+s.w;(h<0?u>t*.2:u<t*.8)||n.some(p=>p.side===h&&Math.abs(p.y-s.y)<40)||n.push({text:d,x:u-t/2,y:s.y,h:l,side:h,link:c})};if(i){for(const s of e.querySelectorAll(i.at)){const o=this.solidOf.get(s),c=o&&this.solids.includes(o)?o:null,l=this.links.findIndex(d=>s.contains(d.element)||d.element.contains(s));a(c??this.boxOf(s.getBoundingClientRect()),(s.querySelector(i.name)??s).textContent,l,c?.top??0)}return n}for(const s of this.solids){if(s.kind!=="image"||s.w<140||s.w>t*.62)continue;let o=s.element.parentElement;for(let l=0;l<5&&o&&!o.querySelector("h1,h2,h3,h4,h5,h6");l++)o=o.parentElement;const c=o?.querySelectorAll("h2,h3,h4,h5,h6");!o||c?.length!==1||a(s,c[0].textContent,s.link>=0?s.link:this.links.findIndex(l=>o.contains(l.element)),s.top)}return n}}const gi=(r,e)=>`rgb(${ai(r,e).map(t=>Math.round(t*255)).join(", ")})`;function ol(r){const e=ye.doc.createTreeWalker(r,4),t=ye.doc.createRange();let i="",n=null;for(;e.nextNode();){const a=e.currentNode;if(!a.data.trim()){i+=" ";continue}t.selectNodeContents(a);const s=t.getBoundingClientRect();n&&(s.left-n.right>2||s.top>=n.bottom-2)&&(i+=" "),i+=a.data,n=s}return i}const Lr=r=>Fr(ol(r),ye.win.getComputedStyle(r).textTransform==="capitalize"?"capitalize":"none");function gu(r){const[,,e=0,t=0]=r.replace(_n,"").match(/-?[\d.]+px/g)?.map(parseFloat)??[];return e>0||t>0}function vu(r,e){const[t,i]=[ai(r,e),ai(e)];return Math.abs(t[0]-i[0])*.35+Math.abs(t[1]-i[1])*.45+Math.abs(t[2]-i[2])*.2}const _u=r=>r.position==="fixed"||r.position==="sticky"||/transform|opacity/.test(r.willChange)||r.perspective!=="none",xu=(r,e)=>({x:r.x-e,y:r.y-e,w:r.w+e*2,h:r.h+e*2}),Mn=(r,e)=>[r[0]*e[0]+r[2]*e[1],r[1]*e[0]+r[3]*e[1],r[0]*e[2]+r[2]*e[3],r[1]*e[2]+r[3]*e[3]];function ll(r){let e=[1,0,0,1];if(r.rotate&&r.rotate!=="none"){const i=parseFloat(r.rotate.split(" ").at(-1))*Math.PI/180;e=[Math.cos(i),Math.sin(i),-Math.sin(i),Math.cos(i)]}if(r.scale&&r.scale!=="none"){const[i,n=i]=r.scale.split(" ").map(Number);e=Mn(e,[i,0,0,n])}const t=/matrix(3d)?\(([^)]+)\)/.exec(r.transform);if(t){const i=t[2].split(",").map(Number);e=Mn(e,t[1]?[i[0],i[1],i[4],i[5]]:[i[0],i[1],i[2],i[3]])}return Math.abs(e[0]-1)+Math.abs(e[1])+Math.abs(e[2])+Math.abs(e[3]-1)<.002?null:e}function Da(r,e){const t=["borderTopLeftRadius","borderTopRightRadius","borderBottomRightRadius","borderBottomLeftRadius"].map(c=>{const l=r[c],d=parseFloat(l)||0;return l.includes("%")?d/100*Math.min(e.w,e.h):d}),[i,n,a,s]=t,o=Math.min(1,e.w/(i+n||1),e.w/(a+s||1),e.h/(i+s||1),e.h/(n+a||1));return t.map(c=>c*o)}function Ua(r){for(let e=r;e;e=e.parentElement){const t=ye.win.getComputedStyle(e);if(t.position!=="static"||t.transform!=="none"||t.filter!=="none"||t.contain.includes("paint")||t.contain.includes("layout"))return e}return null}const Sn=r=>{const e={"75%":"condensed","87.5%":"semi-condensed","112.5%":"semi-expanded","125%":"expanded"}[r.fontStretch]??"",t=r.fontVariantCaps==="small-caps"?"small-caps ":"";return`${r.fontStyle} ${t}${r.fontWeight} ${e} ${r.fontSize} ${r.fontFamily}`},Ia=r=>r.webkitTextFillColor||r.color,Fr=(r,e)=>e==="uppercase"?r.toUpperCase():e==="lowercase"?r.toLowerCase():e==="capitalize"?r.replace(/(^|[\s\-–—(["'])(\p{L})/gu,(t,i,n)=>i+n.toUpperCase()):r;function yu(r,e,t){const i=r.textDecorationLine;if(i==="none"||!i)return[];const n=parseFloat(r.textDecorationThickness)||Math.max(1,t/16),a=parseFloat(r.textUnderlineOffset)||t*.12,s=[],o=r.textDecorationColor||r.color;return st(o)?[]:(i.includes("underline")&&s.push({y:e+a,h:n,color:o}),i.includes("line-through")&&s.push({y:e-t*.28,h:n,color:o}),s)}const Na=new WeakMap;let ye;function Or(r){let e=Na.get(r);if(!e){const t=r.createElement("canvas");t.width=t.height=1,e={doc:r,win:r.defaultView,g:t.getContext("2d",{willReadFrequently:!0}),metrics:new Map},Na.set(r,e)}ye=e}const Mu=r=>Na.get(r)?.metrics.clear(),ct=(r,e)=>r.tagName===e,La=r=>r.tagName==="svg";function wn(r){let e=ye.metrics.get(r);if(!e){ye.g.font=r;const t=ye.g.measureText("Hg");e={ascent:t.fontBoundingBoxAscent,descent:t.fontBoundingBoxDescent},ye.metrics.set(r,e)}return e}function Vi(r,e,t="0px"){const{g:i}=ye;i.font=e,"letterSpacing"in i&&(i.letterSpacing=t==="normal"?"0px":t);const{width:n}=i.measureText(r);return"letterSpacing"in i&&(i.letterSpacing="0px"),n}const cl=new Map;function ai(r,e="#fff"){const t=`${r} ${e}`,i=cl.get(t);if(i)return i;const{g:n}=ye;n.fillStyle=e,n.fillRect(0,0,1,1),n.fillStyle=r,n.fillRect(0,0,1,1);const{data:a}=n.getImageData(0,0,1,1),s=[a[0]/255,a[1]/255,a[2]/255];return cl.set(t,s),s}const Su=["fill","fill-opacity","fill-rule","stroke","stroke-width","stroke-opacity","stroke-linecap","stroke-linejoin","stroke-dasharray","stroke-dashoffset","opacity","visibility","display","stop-color","stop-opacity","font-family","font-size","font-weight","text-anchor","dominant-baseline","letter-spacing","transform","transform-origin","transform-box","mix-blend-mode","clip-path","filter"],wu={"fill-opacity":"1","fill-rule":"nonzero","stroke-width":"1px","stroke-opacity":"1","stroke-linecap":"butt","stroke-linejoin":"miter","stroke-dasharray":"none","stroke-dashoffset":"0px",opacity:"1",visibility:"visible",transform:"none","mix-blend-mode":"normal",stroke:"none","clip-path":"none",filter:"none","dominant-baseline":"auto","text-anchor":"start","letter-spacing":"normal"};function hl(r,e){const t=r.cloneNode(!0),i=[r,...r.querySelectorAll("*")],n=[t,...t.querySelectorAll("*")];i.forEach((l,d)=>{const h=ye.win.getComputedStyle(l),u=l.closest("defs,symbol")&&l.parentElement?ye.win.getComputedStyle(l.parentElement):null,p=d>0&&h.display==="none"?[]:Su;n[d].removeAttribute("class"),n[d].setAttribute("style",p.map(g=>[g,h.getPropertyValue(g)]).filter(([g,v])=>v&&!(u&&/^(fill|stroke)/.test(g)&&u.getPropertyValue(g)===v&&!l.hasAttribute(g))&&wu[g]!==v&&!(d===0&&/^(transform|opacity|display|visibility|mix|clip|filter)/.test(g))&&!(g.startsWith("transform-")&&h.transform==="none")&&!(/^(font|text|letter|dominant)/.test(g)&&!/^t(ext|span)$/i.test(l.tagName))&&!(g.startsWith("stop")&&l.tagName!=="stop")).map(([g,v])=>`${g}:${v.replace(/url\("[^"#]*#/g,'url("#')}`).join(";"))}),i.forEach((l,d)=>{if(!/^(animate|animateTransform|animateMotion|set)$/.test(l.tagName))return;const h=l.parentElement,u=l.getAttribute("attributeName")??"",p=h?.[u]?.animVal,g=n[i.indexOf(h)];p&&typeof p.value=="number"&&g?.setAttribute(u,String(p.value)),n[d].remove()});const a=document.createElementNS("http://www.w3.org/2000/svg","defs"),s=new Set,o=l=>{for(const d of l.querySelectorAll("use")){const h=(d.getAttribute("href")??d.getAttribute("xlink:href")??"").split("#")[1];if(!h||s.has(h)||t.querySelector(`[id="${CSS.escape(h)}"]`))continue;const u=ye.doc.getElementById(h);if(!u)continue;s.add(h);const p=u.cloneNode(!0);a.append(p),o(p)}};o(t);for(const l of t.querySelectorAll("image")){const d=l.getAttribute("href")??l.getAttribute("xlink:href")??"";if(!d||d.startsWith("data:"))continue;const h=eu(new URL(d,ye.doc.baseURI).href);h&&l.setAttribute("href",h)}a.childNodes.length&&t.prepend(a),t.hasAttribute("viewBox")||t.setAttribute("viewBox",`0 0 ${e.w} ${e.h}`);const c=Math.max(1,Math.min(4,1600/Math.max(e.w,e.h)));return t.setAttribute("width",String(e.w*c)),t.setAttribute("height",String(e.h*c)),t.setAttribute("xmlns","http://www.w3.org/2000/svg"),t.style.color=ye.win.getComputedStyle(r).color,`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(t))}`}class Fa{constructor(e,t){this.doc=e,this.win=e.defaultView,this.page=e.documentElement;const i=(t.scroller?e.querySelector(t.scroller):null)??this.find();this.inner=!!i&&i!==e.documentElement&&i!==e.body,this.root=this.inner?i:e.body}doc;root;inner;win;page;find(){const{page:e,doc:t,win:i}=this;if(e.scrollHeight>e.clientHeight+40)return null;let n=null;for(const a of t.body.querySelectorAll("*"))a.scrollHeight<a.clientHeight+200||a.clientHeight<i.innerHeight*.6||a.clientWidth<i.innerWidth*.5||/auto|scroll/.test(i.getComputedStyle(a).overflowY)&&(!n||a.scrollHeight>n.scrollHeight)&&(n=a);return n}get top(){return this.inner?this.root.scrollTop:this.win.scrollY}get width(){return this.page.clientWidth}get view(){return this.win.innerHeight}get height(){return this.inner?this.root.getBoundingClientRect().top+this.root.scrollHeight:Math.max(this.page.scrollHeight,200)}get most(){return Math.max(0,this.inner?this.root.scrollHeight-this.root.clientHeight:this.page.scrollHeight-this.win.innerHeight)}to(e){(this.inner?this.root:this.win).scrollTo({top:e,behavior:"instant"})}}async function ul(r,e){const t=[...r.images].filter(i=>i.loading==="lazy"&&!i.naturalWidth&&!(i.getAttribute("width")&&i.getAttribute("height"))&&i.getClientRects().length);if(t.length){for(const i of t)i.loading="eager";await Promise.race([Promise.all(t.map(i=>i.decode().catch(()=>{}))),sr(e)])}}const sr=r=>new Promise(e=>setTimeout(e,r));function bu(r,e){const{innerWidth:t,innerHeight:i}=r.defaultView;let n=0;for(const a of(e&&r.querySelector(e)||r.body).querySelectorAll("*")){const s=a.scrollHeight-a.clientHeight;s<=n||a.clientWidth<t*.4||a.clientHeight<i*.3||/auto|scroll/.test(r.defaultView.getComputedStyle(a).overflowY)&&(n=s)}return n}class Tu{constructor(e,t){this.settings=e,this.host=t}settings;host;missing=[];joined=[];ready=null;open(){return this.ready??=this.load()}async load(){const{pages:e=[],dark:t,width:i,picture:n}=this.settings,a=await Promise.all(e.map(async s=>{const{at:o,name:c,open:l,settings:d={}}=typeof s=="string"?{at:s}:s,h=document.createElement("iframe");h.setAttribute("scrolling","no"),h.setAttribute("aria-hidden","true"),h.tabIndex=-1,h.dataset.curved3dPage="",h.style.cssText=`position:fixed;left:0;top:0;border:0;visibility:hidden;pointer-events:none;z-index:-1;width:${document.documentElement.clientWidth}px;height:${window.innerHeight}px`;const u=new Promise(v=>h.addEventListener("load",v,{once:!0}));h.src=o,this.host.append(h),await Promise.race([u,sr(9e3)]);const p=h.contentDocument;if(!p?.body?.childElementCount)return this.missing.push(o),h.remove(),null;if(await Promise.race([p.fonts.ready,sr(1500)]),await Promise.all([sr(350),ul(p,2500)]),l){const v=p.querySelector(l);v?v.click():this.missing.push(`${o} ${l}`),await sr(1400)}let g=0;for(let v=0;v<3;v++){const f=bu(p,d.content);if(f<8||g>6e3)break;g+=f,h.style.height=`${window.innerHeight+g}px`,await sr(500)}return{frame:h,more:g,name:c??(p.querySelector("h1")?.textContent?.trim()||p.title),settings:{dark:t,width:i,picture:n,...d}}}));this.joined=a.filter(s=>s!==null)}resize(){for(const{frame:e,more:t}of this.joined)e.style.width=`${document.documentElement.clientWidth}px`,e.style.height=`${window.innerHeight+t}px`}read(e,t){const{settings:i,joined:n}=this,a=[{doc:document,scroller:e,settings:i,first:!0,last:!n.length,name:i.name}];return n.forEach(({frame:s,name:o,settings:c},l)=>{const d=s.contentDocument;a.push({doc:d,scroller:new Fa(d,c),settings:c,first:!1,last:l===n.length-1,name:o})}),pu(a,t)}close(){for(const{frame:e}of this.joined)e.remove();this.joined=[],this.ready=null}}async function Oa(r,e){const t=new Image;e&&(t.crossOrigin="anonymous"),t.src=r;try{await t.decode()}catch{if(!t.complete||!t.naturalWidth)return null}return t}async function Eu(r){try{const e=await fetch(r,{mode:"cors",credentials:"omit",cache:"reload"});return e.ok?await Oa(URL.createObjectURL(await e.blob()),!1):null}catch{return null}}async function Au(r){const{ImageDecoder:e}=window;if(!e)return null;try{const t=await fetch(r,{mode:"cors",credentials:"omit"});if(!t.ok)return null;const i=new e({data:await t.arrayBuffer(),type:t.headers.get("content-type")?.split(";")[0]??"image/gif"});await Promise.all([i.tracks.ready,i.completed]);const n=i.tracks.selectedTrack?.frameCount??1,{image:a}=await i.decode({frameIndex:Math.floor((n-1)*.6)}),s=Object.assign(document.createElement("canvas"),{width:a.displayWidth,height:a.displayHeight});s.getContext("2d").drawImage(a,0,0),a.close(),i.close();const o=await new Promise(c=>s.toBlob(c));return o&&await Oa(URL.createObjectURL(o),!1)}catch{return null}}class Ru{blocked=new Set;found=new Map;clear=new Map;coming=new Map;async load(e,t,i){const n=Vh(e.map(c=>c.kind==="image"?c.live:void 0),i),a=new Set;for(const c of e){c.kind==="image"&&c.src&&!this.found.has(c.src)&&a.add(c.src);for(const l of c.masks??[])l.src&&!this.found.has(l.src)&&a.add(l.src)}if(!a.size)return void await n;let s=!0;const o=Promise.all([...a].map(c=>{let l=this.coming.get(c);return l||this.coming.set(c,l=this.fetch(c)),l.then(()=>{s||i(c)})}));await Promise.race([o,new Promise(c=>setTimeout(c,t))]),s=!1,await n}async fetch(e){const t=/^https?:/.test(e)&&new URL(e).origin!==location.origin,i=(/\.gif($|[?#&])/i.test(e)?await Au(e):null)??await Oa(e,t)??(t?await Eu(e):null);this.found.set(e,i),i||this.blocked.add(e.slice(0,160))}known(e){return this.found.has(e)}get(e){return this.found.get(e)??null}has(e){return this.found.has(e)}ground(e){return this.seeThrough(e),this.grounds.get(e)??null}grounds=new Map;films=new WeakMap;filmGround(e){const t=this.films.get(e);if(t!==void 0)return t;if(e.readyState<2)return null;const i=Object.assign(document.createElement("canvas"),{width:24,height:24}).getContext("2d",{willReadFrequently:!0});let n=null;try{i.drawImage(e,0,0,24,24);const[a,...s]=[[1,1],[22,1],[1,22],[22,22]].map(([o,c])=>[...i.getImageData(o,c,1,1).data]);s.every(o=>o.every((c,l)=>Math.abs(c-a[l])<8))&&(n=[a[0]/255,a[1]/255,a[2]/255])}catch{}return this.films.set(e,n),n}seeThrough(e){const t=this.clear.get(e);if(t!==void 0)return t;const i=this.found.get(e);if(!i)return/\.svg([?#]|$)/.test(e);const n=24,a=document.createElement("canvas");a.width=a.height=n;const s=a.getContext("2d",{willReadFrequently:!0});let o=!1;try{s.drawImage(i,0,0,n,n);const{data:c}=s.getImageData(0,0,n,n),l=(h,u)=>c[(u*n+h)*4+3]<128,d=[0,n-1].flatMap(h=>[0,n-1].map(u=>[...c.slice((h*n+u)*4,(h*n+u)*4+4)]));d.every(h=>h[3]>250&&h.every((u,p)=>Math.abs(u-d[0][p])<5))&&this.grounds.set(e,[d[0][0]/255,d[0][1]/255,d[0][2]/255]),o=[l(1,1),l(n-2,1),l(1,n-2),l(n-2,n-2)].filter(Boolean).length>=2}catch{this.found.set(e,null),this.blocked.add(e.slice(0,160))}return this.clear.set(e,o),o}}const ka=r=>{const e=/blur\(([\d.]+)px\)/.exec(r.filter),t=e?Number(e[1])*3:0,i=r.turn?Math.max(r.w,r.h):0;return t+i+(r.kind==="shadow"?r.blur*1.5+Math.abs(r.spread)+Math.max(Math.abs(r.dx),Math.abs(r.dy)):0)},bn=(r,e)=>{const t=ka(r);return r.x-t>e.x+e.w||r.x+r.w+t<e.x||r.y-t>e.y+e.h||r.y+r.h+t<e.y?!1:!r.clips.some(i=>!i.turn&&(i.x>e.x+e.w||i.x+i.w<e.x||i.y>e.y+e.h||i.y+i.h<e.y||r.x-t>=i.x+i.w||r.x+r.w+t<=i.x||r.y-t>=i.y+i.h||r.y+r.h+t<=i.y))};function Ba(r,e,t,i,n,a){r.width=Math.round(e.w*t),r.height=Math.round(e.h*t);const s=r.getContext("2d",{alpha:!1});s.fillStyle=n,s.fillRect(0,0,r.width,r.height),s.setTransform(r.width/e.w,0,0,r.height/e.h,0,0),s.translate(-e.x,-e.y),kr(s);for(const o of i)bn(o,e)&&or(s,o,t,a)}function kr(r){r.imageSmoothingQuality="high",r.textBaseline="alphabetic"}function Cu(r,e,t,i){const n=r.getTransform(),a=ka(e)+1,[s,o]=[Math.max(0,Math.floor(n.a*(e.x-a)+n.e)),Math.max(0,Math.floor(n.d*(e.y-a)+n.f))],c=Math.min(r.canvas.width,Math.ceil(n.a*(e.x+e.w+a)+n.e))-s,l=Math.min(r.canvas.height,Math.ceil(n.d*(e.y+e.h+a)+n.f))-o;if(c<=0||l<=0)return;const d=()=>{const u=Object.assign(document.createElement("canvas"),{width:c,height:l}).getContext("2d");return kr(u),u.setTransform(n.a,0,0,n.d,n.e-s,n.f-o),u},h=d();or(h,{...e,masks:void 0,blend:""},t,i);for(const u of e.masks){const p=d();u.turn&&dl(p,u,u.turn),p.beginPath(),zt(p,u,u.r);const{hole:g}=u;if(g){const v={x:u.x+g.l,y:u.y+g.t,w:u.w-g.l-g.r,h:u.h-g.t-g.b};zt(p,v,u.r.map(f=>Math.max(0,f-g.t))),p.fill("evenodd")}else{p.clip();const v=u.src?i.get(u.src):null;if(u.src&&!v)return;try{za(p,u,v?ml(v,u):null,u.fit,t,(f,m)=>v?f.drawImage(v,m.x,m.y,m.w,m.h):fl(f,u.paint,m,m))}catch{continue}}h.setTransform(1,0,0,1,0,0),h.globalCompositeOperation="destination-in",h.drawImage(p.canvas,0,0)}r.save(),r.setTransform(1,0,0,1,0,0),e.blend&&(r.globalCompositeOperation=e.blend),r.drawImage(h.canvas,s,o),r.restore()}function or(r,e,t,i){if(e.masks?.length)return Cu(r,e,t,i);r.save();try{for(const n of e.clips){const a=ka(e);!n.path&&!n.turn&&n.r.every(s=>!s)&&e.x-a>=n.x-.5&&e.y-a>=n.y-.5&&e.x+e.w+a<=n.x+n.w+.5&&e.y+e.h+a<=n.y+n.h+.5||r.clip(Pu(n))}r.globalAlpha=e.alpha,e.blend&&(r.globalCompositeOperation=e.blend),e.filter&&"filter"in r&&(r.filter=e.filter.replace(/(-?[\d.]+)px/g,(n,a)=>`${Number(a)*t}px`)),e.turn&&dl(r,e,e.turn),Lu(r,e,t,i)}catch{}r.restore()}function dl(r,e,[t,i,n,a]){const[s,o]=[e.x+e.w/2,e.y+e.h/2];r.transform(t,i,n,a,s-t*s-n*o,o-i*s-a*o)}function zt(r,{x:e,y:t,w:i,h:n},a){a.every(s=>s<=0)?r.rect(e,t,i,n):r.roundRect(e,t,Math.max(0,i),Math.max(0,n),a.map(s=>Math.max(0,s)))}function Pu(r){const e=new Path2D;if(r.path?Du(e,r):zt(e,r,r.r),!r.turn)return e;const[t,i,n,a]=r.turn,[s,o]=[r.x+r.w/2,r.y+r.h/2],c=new Path2D;return c.addPath(e,new DOMMatrix([t,i,n,a,s-t*s-n*o,o-i*s-a*o])),c}const St=(r,e)=>{let t=0,i=!1;for(const[,n,a,s]of r.matchAll(/([+-]\s+|)(-?[\d.]+(?:e-?\d+)?)(px|%|)/g)){const o=s==="%"?Number(a)/100*e:Number(a);t+=n.startsWith("-")?-o:o,i=!0}return i?t:e/2};function Du(r,e){const[,t,i]=/^(\w+)\((.*)\)/s.exec(e.path)??[];if(t==="polygon")ni(i.replace(/^(nonzero|evenodd)\s*,/,"")).forEach((n,a)=>{const[s,o]=si(n),c=[e.x+St(s,e.w),e.y+St(o,e.h)];a?r.lineTo(...c):r.moveTo(...c)}),r.closePath();else if(t==="circle"||t==="ellipse"){const[n,a="50% 50%"]=i.split(/\s*at\s*/),[s,o="50%"]=si(a),[c,l]=[e.x+St(s,e.w),e.y+St(o,e.h)],[d,h=d]=si(n),u=Math.min(c-e.x,e.x+e.w-c,l-e.y,e.y+e.h-l),p=(v,f)=>!v||/closest|farthest/.test(v)?u:St(v,f),g=t==="circle"?Math.hypot(e.w,e.h)/Math.SQRT2:0;r.ellipse(c,l,p(d,g||e.w),p(h,g||e.h),0,0,Math.PI*2)}else if(t==="inset"){const[n,a]=i.split(/\s*round\s*/),[s,o=s,c=s,l=o]=si(n),d={x:e.x+St(l,e.w),y:e.y+St(s,e.h),w:0,h:0};d.w=e.x+e.w-St(o,e.w)-d.x,d.h=e.y+e.h-St(c,e.h)-d.y;const h=a?Math.min(St(si(a)[0],Math.min(e.w,e.h)),d.w/2,d.h/2):0;zt(r,d,[h,h,h,h])}else t==="path"?r.addPath(new Path2D(/["'](.*)["']/s.exec(i)?.[1]??""),new DOMMatrix([1,0,0,1,e.x,e.y])):r.rect(e.x,e.y,e.w,e.h)}function si(r){const e=[];let t=0,i="";for(const n of r.trim())n==="("&&t++,n===")"&&t--,/\s/.test(n)&&!t?(i&&e.push(i),i=""):i+=n;return i&&e.push(i),e}function Uu(r,e,t){let[i,n]=[r.w,r.h];const a=e&&e.h?e.w/e.h:0;if(t.size==="cover"||t.size==="contain"){if(a){const h=t.size==="cover"?Math.max(r.w/e.w,r.h/e.h):Math.min(r.w/e.w,r.h/e.h);[i,n]=[e.w*h,e.h*h]}}else{const[h,u="auto"]=si(t.size||"auto"),[p,g]=[h==="auto",u==="auto"];i=p?e?.w??r.w:St(h,r.w),n=g?e?.h??r.h:St(u,r.h),p&&!g&&a&&(i=n*a),g&&!p&&a&&(n=i/a)}const s=(h,u,p)=>{const g={left:"0%",top:"0%",center:"50%",right:"100%",bottom:"100%"}[h]??h;let v=0;for(const[,f,m,M]of g.matchAll(/([+-]\s+|)(-?[\d.]+(?:e-?\d+)?)(px|%|)/g)){const w=M==="%"?Number(m)/100*(u-p):Number(m);v+=f.startsWith("-")?-w:w}return v},[o,c="center"]=si(t.position||"0% 0%"),[l,d=l]=t.repeat==="repeat-x"?["repeat","no-repeat"]:t.repeat==="repeat-y"?["no-repeat","repeat"]:t.repeat.split(" ");return{x:r.x+s(o,r.w,i),y:r.y+s(c,r.h,n),w:i,h:n,rx:l!=="no-repeat",ry:d!=="no-repeat"}}function za(r,e,t,i,n,a){const s=Uu(e,t,i);if(s.w<.5||s.h<.5)return;if(s.x<=e.x+.5&&s.y<=e.y+.5&&s.x+s.w>=e.x+e.w-.5&&s.y+s.h>=e.y+e.h-.5||!s.rx&&!s.ry)return a(r,s);const o=document.createElement("canvas");o.width=Math.max(1,Math.min(4096,Math.round(s.w*n))),o.height=Math.max(1,Math.min(4096,Math.round(s.h*n)));const c=o.getContext("2d");kr(c),c.scale(o.width/s.w,o.height/s.h),a(c,{x:0,y:0,w:s.w,h:s.h});const l=r.createPattern(o,s.rx&&s.ry?"repeat":s.rx?"repeat-x":"repeat-y");l.setTransform(new DOMMatrix([s.w/o.width,0,0,s.h/o.height,s.x,s.y])),r.fillStyle=l,r.fillRect(e.x,e.y,e.w,e.h)}function pl(r,e,{x:t,y:i,w:n,h:a}){const[,s,o,c]=/^(repeating-)?(linear|radial|conic)-gradient\((.*)\)$/s.exec(e)??[];if(!o)return e;const l=ni(c),d=/^(rgba?|hsla?|hwb|lab|lch|oklab|oklch|color|color-mix)\(|^#|^transparent|^[a-z]+(\s|$)(?!at|in)/i;let h="";(/^(to |from |at |in |circle|ellipse|closest|farthest|[-\d.]+(deg|turn|rad|px|%))/.test(l[0])||!d.test(l[0]))&&(h=l.shift()),h=h.replace(/\s*\bin (srgb|srgb-linear|oklab|oklch|lab|lch|hsl|hwb|display-p3|xyz\S*)( (shorter|longer|increasing|decreasing) hue)?/,"").trim();let u,p;if(o==="linear"){let w=Math.PI;const x=/(-?[\d.]+)(deg|turn|rad)/.exec(h);if(x)w=Number(x[1])*{deg:Math.PI/180,turn:Math.PI*2,rad:1}[x[2]];else if(h.startsWith("to ")){const[R,T,C,P]=["right","left","top","bottom"].map(F=>h.includes(F)),N=R||T,U=C||P,L=N&&U?Math.atan2(a,n):0;N&&U?w=C?R?L:-L:R?Math.PI-L:Math.PI+L:w=R?Math.PI/2:T?-Math.PI/2:C?0:Math.PI}const[S,E]=[Math.sin(w),-Math.cos(w)];p=Math.abs(n*S)+Math.abs(a*E)||1;const[A,_]=[t+n/2,i+a/2];u=R=>r.createLinearGradient(A-S*p/2,_-E*p/2,A+S*p*(R-.5),_+E*p*(R-.5))}else{const[w,x="50% 50%"]=h.replace(/^from [^ ]+\s*/,"").split(/\s*\bat\s+/),S=T=>({left:"0%",top:"0%",center:"50%",right:"100%",bottom:"100%"})[T]??T,[E,A="50%"]=si(x).map(S),[_,R]=[t+St(E,n),i+St(A,a)];if(o==="conic"){const T=/from (-?[\d.]+)(deg|turn|rad)/.exec(h),C=T?Number(T[1])*{deg:Math.PI/180,turn:Math.PI*2,rad:1}[T[2]]:0;p=360,u=()=>r.createConicGradient(C-Math.PI/2,_,R)}else{const[T,C,P,N]=[_-t,t+n-_,R-i,i+a-R].map(Math.abs),U=/circle/.test(w)||/^[\d.]+px$/.test(w.trim())&&!/ellipse/.test(w);let[L,F]=[0,0];const I=w.includes("closest")?Math.min:Math.max;if(/side/.test(w))[L,F]=U?[I(T,C,P,N),I(T,C,P,N)]:[I(T,C),I(P,N)];else if(/\d/.test(w)){const[H,j=H]=si(w.replace(/circle|ellipse/,""));[L,F]=[St(H,n),St(j,U?n:a)]}else{const[H,j]=[I(T,C),I(P,N)];[L,F]=U?[Math.hypot(H,j),Math.hypot(H,j)]:[H*Math.SQRT2,j*Math.SQRT2]}p=L||1;const Z=F/(L||1);u=H=>Object.assign(r.createRadialGradient(_,R,0,_,R,Math.max(.01,p*H)),{squash:{cy:R,by:Z}})}}const g=[];for(const w of l){const x=si(w),S=x.filter(A=>/^(-?[\d.]+(px|%|deg|turn|rad)|calc\(.*\)|0)$/.test(A)).map(A=>{const _=/(-?[\d.]+)(turn|rad)/.exec(A);return _?Number(_[1])*(_[2]==="turn"?1:1/(Math.PI*2)):St(A.replace("deg","px"),p)/p}),E=x.find(A=>!/^(-?[\d.]+(px|%|deg|turn|rad)|calc\(.*\)|0)$/.test(A));if(E){S.length||g.push({color:E,at:null});for(const A of S)g.push({color:E,at:A})}}if(!g.length)return"transparent";g[0].at??=0,g[g.length-1].at??=1;let v=-1/0;for(const w of g)w.at!==null&&(v=w.at=Math.max(w.at,v));for(let w=1;w<g.length;w++){if(g[w].at!==null)continue;let x=w;for(;g[x].at===null;)x++;const[S,E]=[g[w-1].at,g[x].at];for(let A=w;A<x;A++)g[A].at=S+(E-S)*(A-w+1)/(x-w+1)}let f=g;if(s){const w=f[f.length-1].at-f[0].at;if(w>5e-4){const x=f;f=[];for(let S=Math.floor(-x[0].at/w)-1;S*w<=1+w&&f.length<3e3;S++)for(const E of x)f.push({color:E.color,at:E.at+S*w});f=f.filter((S,E)=>(f[E+1]?.at??1)>=0&&(f[E-1]?.at??0)<=1)}}const m=o==="conic"?1:Math.max(1,f[f.length-1].at),M=u(m);return f.forEach((w,x)=>{let{color:S}=w;if(st(S)){const E=f[x-1]&&!st(f[x-1].color)?f[x-1]:f.slice(x+1).find(A=>!st(A.color));S=E?Iu(E.color):"rgba(0,0,0,0)"}M.addColorStop(Math.min(1,Math.max(0,w.at/m)),S)}),M}const Iu=r=>{const e=/^rgba?\(([\d.]+)[, ]+([\d.]+)[, ]+([\d.]+)/.exec(r);return e?`rgba(${e[1]},${e[2]},${e[3]},0)`:`rgb(from ${r} r g b / 0)`};function fl(r,e,t,i){const n=pl(r,e,t),a=n.squash;if(r.fillStyle=n,!a||Math.abs(a.by-1)<.001)return r.fillRect(i.x,i.y,i.w,i.h);const{cy:s,by:o}=a;o<5e-4||(r.save(),r.beginPath(),r.rect(i.x,i.y,i.w,i.h),r.clip(),r.transform(1,0,0,o,0,s-o*s),r.fillRect(i.x,s+(i.y-s)/o,i.w,i.h/o),r.restore())}function Nu(r,e){if(r.turn||r.kind!=="fill"&&r.kind!=="image"||r.w<24||r.h<24||r.r.some(a=>a>0))return r;const t=a=>Math.round(a*e)/e,[i,n]=[t(r.x),t(r.y)];return{...r,x:i,y:n,w:t(r.x+r.w)-i,h:t(r.y+r.h)-n}}function Lu(r,e,t,i){const n=Nu(e,t),{x:a,y:s,w:o,h:c}=n;switch(n.kind){case"fill":return n.paint.includes("gradient(")?(r.beginPath(),zt(r,n,n.r),r.clip(),za(r,n,null,n.fit??{size:"auto",position:"0 0",repeat:"repeat"},t,(l,d)=>fl(l,n.paint,d,d))):(r.fillStyle=n.paint,r.beginPath(),zt(r,n,n.r),r.fill());case"shadow":{const{spread:l,inset:d}=n,h=n.blur*2+Math.abs(n.dx)+Math.abs(n.dy)+Math.abs(l)+40,u=Math.ceil(n.w+h*4);r.shadowColor=n.color,r.shadowBlur=n.blur*t;const p=r.getTransform();r.shadowOffsetX=p.a*(n.dx+u)+p.c*n.dy,r.shadowOffsetY=p.b*(n.dx+u)+p.d*n.dy,r.fillStyle="#000";const g=new Path2D,v=_=>n.blur?_:Math.round(_*t)/t,[f,m]=[v(n.x),v(n.y)],[M,w]=[v(n.x+n.w)-f,v(n.y+n.h)-m];zt(g,{x:f,y:m,w:M,h:w},n.r);const x=new Path2D,S=d?-l:l,E={x:f-S-u,y:m-S,w:M+S*2,h:w+S*2};if(E.w<=0||E.h<=0)return;const A=n.r.map(_=>_>0?Math.max(0,_+S):0);return d?(r.clip(g),x.rect(E.x-h,E.y-h,E.w+h*2,E.h+h*2),zt(x,E,A),r.fill(x,"evenodd")):(g.rect(f-h,m-h,M+h*2,w+h*2),r.clip(g,"evenodd"),zt(x,E,A),r.fill(x))}case"ring":{const l=new Path2D;zt(l,n,n.r);const d=n.width;return o>d*2&&c>d*2&&zt(l,{x:a+d,y:s+d,w:o-d*2,h:c-d*2},n.r.map(h=>Math.max(0,h-d))),r.fillStyle=n.color,r.fill(l,"evenodd")}case"sides":{const[l,d,h,u]=n.sides.map(f=>f.width),[p,g]=[a+o,s+c],v=[[[a,s],[p,s],[p-d,s+l],[a+u,s+l]],[[p,s],[p,g],[p-d,g-h],[p-d,s+l]],[[p,g],[a,g],[a+u,g-h],[p-d,g-h]],[[a,g],[a,s],[a+u,s+l],[a+u,g-h]]];n.sides.forEach((f,m)=>{if(f.width){if(f.style==="dashed"||f.style==="dotted"){const M=f.width/2,w=[[a,s+M,p,s+M],[p-M,s,p-M,g],[a,g-M,p,g-M],[a+M,s,a+M,g]][m];return r.strokeStyle=f.color,r.lineWidth=f.width,r.lineCap=f.style==="dotted"&&f.width>1.5?"round":"butt",r.setLineDash(f.style==="dotted"?f.width>1.5?[.01,f.width*2]:[f.width,f.width]:[Math.max(3,f.width*2),Math.max(3,f.width*2)]),r.beginPath(),r.moveTo(w[0],w[1]),r.lineTo(w[2],w[3]),r.stroke()}r.fillStyle=f.color,r.beginPath(),v[m].forEach(([M,w],x)=>x?r.lineTo(M,w):r.moveTo(M,w)),r.fill()}});return}case"image":{const l=n.live?Bh(n.live):i.get(n.src);if(!l||n.live&&!Fu(n.live))return;r.beginPath(),zt(r,n,n.r),r.clip();const d=n.live?{w:n.live.videoWidth||n.live.width,h:n.live.videoHeight||n.live.height}:ml(l,n);return za(r,n,d,n.fit,t,(h,u)=>h.drawImage(l,u.x,u.y,u.w,u.h))}case"text":{if(r.font=n.font,"letterSpacing"in r&&(r.letterSpacing=n.spacing),r.direction=n.rtl?"rtl":"ltr",r.textAlign="left",r.fillStyle=n.over?pl(r,n.paint,n.over):n.paint,n.stroke&&(r.strokeStyle=n.stroke.color,r.lineWidth=n.stroke.width,r.lineJoin="miter",r.miterLimit=4,r.strokeText(n.text,a,n.baseline)),"letterSpacing"in r||n.spacing==="0px")r.fillText(n.text,a,n.baseline);else{let l=a;for(const d of n.text)r.fillText(d,l,n.baseline),l+=r.measureText(d).width+parseFloat(n.spacing)}for(const l of n.lines)r.fillStyle=l.color,r.fillRect(a,l.y,l.w??o,l.h)}}}const ml=(r,e)=>r.naturalWidth?{w:r.naturalWidth,h:r.naturalHeight}:{w:e.w,h:e.h},gl=new WeakMap;function Fu(r){let e=gl.get(r);if(e===void 0){const t=document.createElement("canvas");t.width=t.height=1;const i=t.getContext("2d",{willReadFrequently:!0});try{i.drawImage(r,0,0,1,1),i.getImageData(0,0,1,1),e=!0}catch{e=!1}gl.set(r,e)}return e}const Ha="186",Ou=0,vl=1,ku=2,Tn=1,Bu=2,Br=3,Wi=0,It=1,qt=2,vi=0,zr=1,_l=2,xl=3,yl=4,Ga=5,Ui=100,zu=101,Hu=102,Gu=103,Vu=104,Wu=200,Hr=201,Xu=202,ju=203,Ml=204,lr=205,qu=206,Yu=207,$u=208,Zu=209,Ju=210,Ku=211,Qu=212,ed=213,td=214,Va=0,Wa=1,Xa=2,Gr=3,ja=4,qa=5,Ya=6,$a=7,Sl=0,id=1,rd=2,oi=0,wl=1,bl=2,Tl=3,El=4,Al=5,Rl=6,Cl=7,Pl=300,Xi=301,cr=302,Za=303,Ja=304,En=306,Ka=1e3,_i=1001,Qa=1002,wt=1003,nd=1004,An=1005,xt=1006,es=1007,xi=1008,Ht=1009,Dl=1010,Ul=1011,Vr=1012,ts=1013,li=1014,ci=1015,hi=1016,is=1017,rs=1018,Wr=1020,Il=35902,Nl=35899,Ll=1021,Fl=1022,Yt=1023,yi=1026,ji=1027,Ol=1028,ns=1029,qi=1030,as=1031,ss=1033,Rn=33776,Cn=33777,Pn=33778,Dn=33779,os=35840,ls=35841,cs=35842,hs=35843,us=36196,ds=37492,ps=37496,fs=37488,ms=37489,Un=37490,gs=37491,vs=37808,_s=37809,xs=37810,ys=37811,Ms=37812,Ss=37813,ws=37814,bs=37815,Ts=37816,Es=37817,As=37818,Rs=37819,Cs=37820,Ps=37821,Ds=36492,Us=36494,Is=36495,Ns=36283,Ls=36284,In=36285,Fs=36286,ad=3200,kl=0,sd=1,Ii="",Gt="srgb",Xr="srgb-linear",Nn="linear",$e="srgb",Os=7680,od=7682,ld=514,cd=519,hd=512,ud=513,dd=514,ks=515,pd=516,fd=517,Bs=518,md=519,gd=35044,Ln="300 es",ui=2e3,Fn=2001;function vd(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function On(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function _d(){const r=On("canvas");return r.style.display="block",r}const Bl={};function zl(...r){const e="THREE."+r.shift();console.log(e,...r)}function Hl(r){const e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function De(...r){r=Hl(r);const e="THREE."+r.shift();{const t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function Xe(...r){r=Hl(r);const e="THREE."+r.shift();{const t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function hr(...r){const e=r.join(" ");e in Bl||(Bl[e]=!0,De(...r))}function xd(r,e,t){return new Promise(function(i,n){function a(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}const yd={[Va]:Wa,[Xa]:Ya,[ja]:$a,[Gr]:qa,[Wa]:Va,[Ya]:Xa,[$a]:ja,[qa]:Gr};class Yi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const n=i[e];if(n!==void 0){const a=n.indexOf(t);a!==-1&&n.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const n=i.slice(0);for(let a=0,s=n.length;a<s;a++)n[a].call(this,e);e.target=null}}}const Et=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zs=Math.PI/180,Hs=180/Math.PI;function jr(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Et[r&255]+Et[r>>8&255]+Et[r>>16&255]+Et[r>>24&255]+"-"+Et[e&255]+Et[e>>8&255]+"-"+Et[e>>16&15|64]+Et[e>>24&255]+"-"+Et[t&63|128]+Et[t>>8&255]+"-"+Et[t>>16&255]+Et[t>>24&255]+Et[i&255]+Et[i>>8&255]+Et[i>>16&255]+Et[i>>24&255]).toLowerCase()}function ze(r,e,t){return Math.max(e,Math.min(t,r))}function Md(r,e){return(r%e+e)%e}function Gs(r,e,t){return(1-t)*r+t*e}function qr(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:case Uint8ClampedArray:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Nt(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}class Ge{static{Ge.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),n=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*n+e.x,this.y=a*n+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ur{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,a,s,o){let c=i[n+0],l=i[n+1],d=i[n+2],h=i[n+3],u=a[s+0],p=a[s+1],g=a[s+2],v=a[s+3];if(h!==v||c!==u||l!==p||d!==g){let f=c*u+l*p+d*g+h*v;f<0&&(u=-u,p=-p,g=-g,v=-v,f=-f);let m=1-o;if(f<.9995){const M=Math.acos(f),w=Math.sin(M);m=Math.sin(m*M)/w,o=Math.sin(o*M)/w,c=c*m+u*o,l=l*m+p*o,d=d*m+g*o,h=h*m+v*o}else{c=c*m+u*o,l=l*m+p*o,d=d*m+g*o,h=h*m+v*o;const M=1/Math.sqrt(c*c+l*l+d*d+h*h);c*=M,l*=M,d*=M,h*=M}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,n,a,s){const o=i[n],c=i[n+1],l=i[n+2],d=i[n+3],h=a[s],u=a[s+1],p=a[s+2],g=a[s+3];return e[t]=o*g+d*h+c*p-l*u,e[t+1]=c*g+d*u+l*h-o*p,e[t+2]=l*g+d*p+o*u-c*h,e[t+3]=d*g-o*h-c*u-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,n=e._y,a=e._z,s=e._order,o=Math.cos,c=Math.sin,l=o(i/2),d=o(n/2),h=o(a/2),u=c(i/2),p=c(n/2),g=c(a/2);switch(s){case"XYZ":this._x=u*d*h+l*p*g,this._y=l*p*h-u*d*g,this._z=l*d*g+u*p*h,this._w=l*d*h-u*p*g;break;case"YXZ":this._x=u*d*h+l*p*g,this._y=l*p*h-u*d*g,this._z=l*d*g-u*p*h,this._w=l*d*h+u*p*g;break;case"ZXY":this._x=u*d*h-l*p*g,this._y=l*p*h+u*d*g,this._z=l*d*g+u*p*h,this._w=l*d*h-u*p*g;break;case"ZYX":this._x=u*d*h-l*p*g,this._y=l*p*h+u*d*g,this._z=l*d*g-u*p*h,this._w=l*d*h+u*p*g;break;case"YZX":this._x=u*d*h+l*p*g,this._y=l*p*h+u*d*g,this._z=l*d*g-u*p*h,this._w=l*d*h-u*p*g;break;case"XZY":this._x=u*d*h-l*p*g,this._y=l*p*h-u*d*g,this._z=l*d*g+u*p*h,this._w=l*d*h+u*p*g;break;default:De("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],n=t[4],a=t[8],s=t[1],o=t[5],c=t[9],l=t[2],d=t[6],h=t[10],u=i+o+h;if(u>0){const p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(d-c)*p,this._y=(a-l)*p,this._z=(s-n)*p}else if(i>o&&i>h){const p=2*Math.sqrt(1+i-o-h);this._w=(d-c)/p,this._x=.25*p,this._y=(n+s)/p,this._z=(a+l)/p}else if(o>h){const p=2*Math.sqrt(1+o-i-h);this._w=(a-l)/p,this._x=(n+s)/p,this._y=.25*p,this._z=(c+d)/p}else{const p=2*Math.sqrt(1+h-i-o);this._w=(s-n)/p,this._x=(a+l)/p,this._y=(c+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ze(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,n=e._y,a=e._z,s=e._w,o=t._x,c=t._y,l=t._z,d=t._w;return this._x=i*d+s*o+n*l-a*c,this._y=n*d+s*c+a*o-i*l,this._z=a*d+s*l+i*c-n*o,this._w=s*d-i*o-n*c-a*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,a=e._z,s=e._w,o=this.dot(e);o<0&&(i=-i,n=-n,a=-a,s=-s,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),d=Math.sin(l);c=Math.sin(c*l)/d,t=Math.sin(t*l)/d,this._x=this._x*c+i*t,this._y=this._y*c+n*t,this._z=this._z*c+a*t,this._w=this._w*c+s*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+n*t,this._z=this._z*c+a*t,this._w=this._w*c+s*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class X{static{X.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,n=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*n,this.y=a[1]*t+a[4]*i+a[7]*n,this.z=a[2]*t+a[5]*i+a[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*n+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*n+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*n+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*n+a[14])*s,this}applyQuaternion(e){const t=this.x,i=this.y,n=this.z,a=e.x,s=e.y,o=e.z,c=e.w,l=2*(s*n-o*i),d=2*(o*t-a*n),h=2*(a*i-s*t);return this.x=t+c*l+s*h-o*d,this.y=i+c*d+o*l-a*h,this.z=n+c*h+a*d-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,n=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n,this.y=a[1]*t+a[5]*i+a[9]*n,this.z=a[2]*t+a[6]*i+a[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this.z=ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this.z=ze(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,n=e.y,a=e.z,s=t.x,o=t.y,c=t.z;return this.x=n*c-a*o,this.y=a*s-i*c,this.z=i*o-n*s,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Vs.copy(this).projectOnVector(e),this.sub(Vs)}reflect(e){return this.sub(Vs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Vs=new X,Gl=new ur;class Ne{static{Ne.prototype.isMatrix3=!0}constructor(e,t,i,n,a,s,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,a,s,o,c,l)}set(e,t,i,n,a,s,o,c,l){const d=this.elements;return d[0]=e,d[1]=n,d[2]=o,d[3]=t,d[4]=a,d[5]=c,d[6]=i,d[7]=s,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,a=this.elements,s=i[0],o=i[3],c=i[6],l=i[1],d=i[4],h=i[7],u=i[2],p=i[5],g=i[8],v=n[0],f=n[3],m=n[6],M=n[1],w=n[4],x=n[7],S=n[2],E=n[5],A=n[8];return a[0]=s*v+o*M+c*S,a[3]=s*f+o*w+c*E,a[6]=s*m+o*x+c*A,a[1]=l*v+d*M+h*S,a[4]=l*f+d*w+h*E,a[7]=l*m+d*x+h*A,a[2]=u*v+p*M+g*S,a[5]=u*f+p*w+g*E,a[8]=u*m+p*x+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],n=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],d=e[8];return t*s*d-t*o*l-i*a*d+i*o*c+n*a*l-n*s*c}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],d=e[8],h=d*s-o*l,u=o*c-d*a,p=l*a-s*c,g=t*h+i*u+n*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=h*v,e[1]=(n*l-d*i)*v,e[2]=(o*i-n*s)*v,e[3]=u*v,e[4]=(d*t-n*c)*v,e[5]=(n*a-o*t)*v,e[6]=p*v,e[7]=(i*c-l*t)*v,e[8]=(s*t-i*a)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,a,s,o){const c=Math.cos(a),l=Math.sin(a);return this.set(i*c,i*l,-i*(c*s+l*o)+s+e,-n*l,n*c,-n*(-l*s+c*o)+o+t,0,0,1),this}scale(e,t){return hr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Ws.makeScale(e,t)),this}rotate(e){return hr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Ws.makeRotation(-e)),this}translate(e,t){return hr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Ws.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Ws=new Ne,Vl=new Ne().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Wl=new Ne().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Sd(){const r={enabled:!0,workingColorSpace:Xr,spaces:{},convert:function(n,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===$e&&(n.r=Mi(n.r),n.g=Mi(n.g),n.b=Mi(n.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(n.applyMatrix3(this.spaces[a].toXYZ),n.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===$e&&(n.r=dr(n.r),n.g=dr(n.g),n.b=dr(n.b))),n},workingToColorSpace:function(n,a){return this.convert(n,this.workingColorSpace,a)},colorSpaceToWorking:function(n,a){return this.convert(n,a,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ii?Nn:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,a=this.workingColorSpace){return n.fromArray(this.spaces[a].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,a,s){return n.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,a){return hr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(n,a)},toWorkingColorSpace:function(n,a){return hr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(n,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[Xr]:{primaries:e,whitePoint:i,transfer:Nn,toXYZ:Vl,fromXYZ:Wl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:e,whitePoint:i,transfer:$e,toXYZ:Vl,fromXYZ:Wl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}}),r}const He=Sd();function Mi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function dr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let pr;class wd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{pr===void 0&&(pr=On("canvas")),pr.width=e.width,pr.height=e.height;const n=pr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=pr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=On("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const n=i.getImageData(0,0,e.width,e.height),a=n.data;for(let s=0;s<a.length;s++)a[s]=Mi(a[s]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Mi(t[i]/255)*255):t[i]=Mi(t[i]);return{data:t,width:e.width,height:e.height}}else return De("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let bd=0;class Xs{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:bd++}),this.uuid=jr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let a;if(Array.isArray(n)){a=[];for(let s=0,o=n.length;s<o;s++)n[s].isDataTexture?a.push(js(n[s].image)):a.push(js(n[s]))}else a=js(n);i.url=a}return t||(e.images[this.uuid]=i),i}}function js(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?wd.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(De("Texture: Unable to serialize Texture."),{})}let Td=0;const qs=new X;class Rt extends Yi{constructor(e=Rt.DEFAULT_IMAGE,t=Rt.DEFAULT_MAPPING,i=_i,n=_i,a=xt,s=xi,o=Yt,c=Ht,l=Rt.DEFAULT_ANISOTROPY,d=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=jr(),this.name="",this.source=new Xs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=a,this.minFilter=s,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ne,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(qs).x}get height(){return this.source.getSize(qs).y}get depth(){return this.source.getSize(qs).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){De(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const n=this[t];if(n===void 0){De(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Ka:e.x=e.x-Math.floor(e.x);break;case _i:e.x=e.x<0?0:1;break;case Qa:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Ka:e.y=e.y-Math.floor(e.y);break;case _i:e.y=e.y<0?0:1;break;case Qa:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Rt.DEFAULT_IMAGE=null,Rt.DEFAULT_MAPPING=Pl,Rt.DEFAULT_ANISOTROPY=1;class it{static{it.prototype.isVector4=!0}constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*n+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*n+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*n+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,a;const s=e.elements,o=s[0],c=s[4],l=s[8],d=s[1],h=s[5],u=s[9],p=s[2],g=s[6],v=s[10];if(Math.abs(c-d)<.01&&Math.abs(l-p)<.01&&Math.abs(u-g)<.01){if(Math.abs(c+d)<.1&&Math.abs(l+p)<.1&&Math.abs(u+g)<.1&&Math.abs(o+h+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const m=(o+1)/2,M=(h+1)/2,w=(v+1)/2,x=(c+d)/4,S=(l+p)/4,E=(u+g)/4;return m>M&&m>w?m<.01?(i=0,n=.707106781,a=.707106781):(i=Math.sqrt(m),n=x/i,a=S/i):M>w?M<.01?(i=.707106781,n=0,a=.707106781):(n=Math.sqrt(M),i=x/n,a=E/n):w<.01?(i=.707106781,n=.707106781,a=0):(a=Math.sqrt(w),i=S/a,n=E/a),this.set(i,n,a,t),this}let f=Math.sqrt((g-u)*(g-u)+(l-p)*(l-p)+(d-c)*(d-c));return Math.abs(f)<.001&&(f=1),this.x=(g-u)/f,this.y=(l-p)/f,this.z=(d-c)/f,this.w=Math.acos((o+h+v-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this.z=ze(this.z,e.z,t.z),this.w=ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this.z=ze(this.z,e,t),this.w=ze(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Ed extends Yi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t),this.textures=[];const n={width:e,height:t,depth:i.depth},a=new Rt(n),s=i.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,a=this.textures.length;n<a;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const n=Object.assign({},e.textures[t].image);this.textures[t].source=new Xs(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $t extends Ed{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Xl extends Rt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=wt,this.minFilter=wt,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Ad extends Rt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=wt,this.minFilter=wt,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class ot{static{ot.prototype.isMatrix4=!0}constructor(e,t,i,n,a,s,o,c,l,d,h,u,p,g,v,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,a,s,o,c,l,d,h,u,p,g,v,f)}set(e,t,i,n,a,s,o,c,l,d,h,u,p,g,v,f){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=n,m[1]=a,m[5]=s,m[9]=o,m[13]=c,m[2]=l,m[6]=d,m[10]=h,m[14]=u,m[3]=p,m[7]=g,m[11]=v,m[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ot().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,n=1/fr.setFromMatrixColumn(e,0).length(),a=1/fr.setFromMatrixColumn(e,1).length(),s=1/fr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,n=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),c=Math.cos(n),l=Math.sin(n),d=Math.cos(a),h=Math.sin(a);if(e.order==="XYZ"){const u=s*d,p=s*h,g=o*d,v=o*h;t[0]=c*d,t[4]=-c*h,t[8]=l,t[1]=p+g*l,t[5]=u-v*l,t[9]=-o*c,t[2]=v-u*l,t[6]=g+p*l,t[10]=s*c}else if(e.order==="YXZ"){const u=c*d,p=c*h,g=l*d,v=l*h;t[0]=u+v*o,t[4]=g*o-p,t[8]=s*l,t[1]=s*h,t[5]=s*d,t[9]=-o,t[2]=p*o-g,t[6]=v+u*o,t[10]=s*c}else if(e.order==="ZXY"){const u=c*d,p=c*h,g=l*d,v=l*h;t[0]=u-v*o,t[4]=-s*h,t[8]=g+p*o,t[1]=p+g*o,t[5]=s*d,t[9]=v-u*o,t[2]=-s*l,t[6]=o,t[10]=s*c}else if(e.order==="ZYX"){const u=s*d,p=s*h,g=o*d,v=o*h;t[0]=c*d,t[4]=g*l-p,t[8]=u*l+v,t[1]=c*h,t[5]=v*l+u,t[9]=p*l-g,t[2]=-l,t[6]=o*c,t[10]=s*c}else if(e.order==="YZX"){const u=s*c,p=s*l,g=o*c,v=o*l;t[0]=c*d,t[4]=v-u*h,t[8]=g*h+p,t[1]=h,t[5]=s*d,t[9]=-o*d,t[2]=-l*d,t[6]=p*h+g,t[10]=u-v*h}else if(e.order==="XZY"){const u=s*c,p=s*l,g=o*c,v=o*l;t[0]=c*d,t[4]=-h,t[8]=l*d,t[1]=u*h+v,t[5]=s*d,t[9]=p*h-g,t[2]=g*h-p,t[6]=o*d,t[10]=v*h+u}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Rd,e,Cd)}lookAt(e,t,i){const n=this.elements;return Ft.subVectors(e,t),Ft.lengthSq()===0&&(Ft.z=1),Ft.normalize(),Ni.crossVectors(i,Ft),Ni.lengthSq()===0&&(Math.abs(i.z)===1?Ft.x+=1e-4:Ft.z+=1e-4,Ft.normalize(),Ni.crossVectors(i,Ft)),Ni.normalize(),kn.crossVectors(Ft,Ni),n[0]=Ni.x,n[4]=kn.x,n[8]=Ft.x,n[1]=Ni.y,n[5]=kn.y,n[9]=Ft.y,n[2]=Ni.z,n[6]=kn.z,n[10]=Ft.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,a=this.elements,s=i[0],o=i[4],c=i[8],l=i[12],d=i[1],h=i[5],u=i[9],p=i[13],g=i[2],v=i[6],f=i[10],m=i[14],M=i[3],w=i[7],x=i[11],S=i[15],E=n[0],A=n[4],_=n[8],R=n[12],T=n[1],C=n[5],P=n[9],N=n[13],U=n[2],L=n[6],F=n[10],I=n[14],Z=n[3],H=n[7],j=n[11],Q=n[15];return a[0]=s*E+o*T+c*U+l*Z,a[4]=s*A+o*C+c*L+l*H,a[8]=s*_+o*P+c*F+l*j,a[12]=s*R+o*N+c*I+l*Q,a[1]=d*E+h*T+u*U+p*Z,a[5]=d*A+h*C+u*L+p*H,a[9]=d*_+h*P+u*F+p*j,a[13]=d*R+h*N+u*I+p*Q,a[2]=g*E+v*T+f*U+m*Z,a[6]=g*A+v*C+f*L+m*H,a[10]=g*_+v*P+f*F+m*j,a[14]=g*R+v*N+f*I+m*Q,a[3]=M*E+w*T+x*U+S*Z,a[7]=M*A+w*C+x*L+S*H,a[11]=M*_+w*P+x*F+S*j,a[15]=M*R+w*N+x*I+S*Q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],n=e[8],a=e[12],s=e[1],o=e[5],c=e[9],l=e[13],d=e[2],h=e[6],u=e[10],p=e[14],g=e[3],v=e[7],f=e[11],m=e[15],M=c*p-l*u,w=o*p-l*h,x=o*u-c*h,S=s*p-l*d,E=s*u-c*d,A=s*h-o*d;return t*(v*M-f*w+m*x)-i*(g*M-f*S+m*E)+n*(g*w-v*S+m*A)-a*(g*x-v*E+f*A)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],n=e[8],a=e[1],s=e[5],o=e[9],c=e[2],l=e[6],d=e[10];return t*(s*d-o*l)-i*(a*d-o*c)+n*(a*l-s*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],d=e[8],h=e[9],u=e[10],p=e[11],g=e[12],v=e[13],f=e[14],m=e[15],M=t*o-i*s,w=t*c-n*s,x=t*l-a*s,S=i*c-n*o,E=i*l-a*o,A=n*l-a*c,_=d*v-h*g,R=d*f-u*g,T=d*m-p*g,C=h*f-u*v,P=h*m-p*v,N=u*m-p*f,U=M*N-w*P+x*C+S*T-E*R+A*_;if(U===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const L=1/U;return e[0]=(o*N-c*P+l*C)*L,e[1]=(n*P-i*N-a*C)*L,e[2]=(v*A-f*E+m*S)*L,e[3]=(u*E-h*A-p*S)*L,e[4]=(c*T-s*N-l*R)*L,e[5]=(t*N-n*T+a*R)*L,e[6]=(f*x-g*A-m*w)*L,e[7]=(d*A-u*x+p*w)*L,e[8]=(s*P-o*T+l*_)*L,e[9]=(i*T-t*P-a*_)*L,e[10]=(g*E-v*x+m*M)*L,e[11]=(h*x-d*E-p*M)*L,e[12]=(o*R-s*C-c*_)*L,e[13]=(t*C-i*R+n*_)*L,e[14]=(v*w-g*S-f*M)*L,e[15]=(d*S-h*w+u*M)*L,this}scale(e){const t=this.elements,i=e.x,n=e.y,a=e.z;return t[0]*=i,t[4]*=n,t[8]*=a,t[1]*=i,t[5]*=n,t[9]*=a,t[2]*=i,t[6]*=n,t[10]*=a,t[3]*=i,t[7]*=n,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),n=Math.sin(t),a=1-i,s=e.x,o=e.y,c=e.z,l=a*s,d=a*o;return this.set(l*s+i,l*o-n*c,l*c+n*o,0,l*o+n*c,d*o+i,d*c-n*s,0,l*c-n*o,d*c+n*s,a*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,a,s){return this.set(1,i,a,0,e,1,s,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){const n=this.elements,a=t._x,s=t._y,o=t._z,c=t._w,l=a+a,d=s+s,h=o+o,u=a*l,p=a*d,g=a*h,v=s*d,f=s*h,m=o*h,M=c*l,w=c*d,x=c*h,S=i.x,E=i.y,A=i.z;return n[0]=(1-(v+m))*S,n[1]=(p+x)*S,n[2]=(g-w)*S,n[3]=0,n[4]=(p-x)*E,n[5]=(1-(u+m))*E,n[6]=(f+M)*E,n[7]=0,n[8]=(g+w)*A,n[9]=(f-M)*A,n[10]=(1-(u+v))*A,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){const n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];const a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let s=fr.set(n[0],n[1],n[2]).length();const o=fr.set(n[4],n[5],n[6]).length(),c=fr.set(n[8],n[9],n[10]).length();a<0&&(s=-s),Zt.copy(this);const l=1/s,d=1/o,h=1/c;return Zt.elements[0]*=l,Zt.elements[1]*=l,Zt.elements[2]*=l,Zt.elements[4]*=d,Zt.elements[5]*=d,Zt.elements[6]*=d,Zt.elements[8]*=h,Zt.elements[9]*=h,Zt.elements[10]*=h,t.setFromRotationMatrix(Zt),i.x=s,i.y=o,i.z=c,this}makePerspective(e,t,i,n,a,s,o=ui,c=!1){const l=this.elements,d=2*a/(t-e),h=2*a/(i-n),u=(t+e)/(t-e),p=(i+n)/(i-n);let g,v;if(c)g=a/(s-a),v=s*a/(s-a);else if(o===ui)g=-(s+a)/(s-a),v=-2*s*a/(s-a);else if(o===Fn)g=-s/(s-a),v=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,a,s,o=ui,c=!1){const l=this.elements,d=2/(t-e),h=2/(i-n),u=-(t+e)/(t-e),p=-(i+n)/(i-n);let g,v;if(c)g=1/(s-a),v=s/(s-a);else if(o===ui)g=-2/(s-a),v=-(s+a)/(s-a);else if(o===Fn)g=-1/(s-a),v=-a/(s-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=u,l[1]=0,l[5]=h,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const fr=new X,Zt=new ot,Rd=new X(0,0,0),Cd=new X(1,1,1),Ni=new X,kn=new X,Ft=new X,jl=new ot,ql=new ur;class ir{constructor(e=0,t=0,i=0,n=ir.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const n=e.elements,a=n[0],s=n[4],o=n[8],c=n[1],l=n[5],d=n[9],h=n[2],u=n[6],p=n[10];switch(t){case"XYZ":this._y=Math.asin(ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(u,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-h,a),this._z=0);break;case"ZXY":this._x=Math.asin(ze(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-ze(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-h,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ze(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(u,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-d,p),this._y=0);break;default:De("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return jl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(jl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return ql.setFromEuler(this),this.setFromQuaternion(ql,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ir.DEFAULT_ORDER="XYZ";class Yl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Pd=0;const $l=new X,mr=new ur,Si=new ot,Bn=new X,Yr=new X,Dd=new X,Ud=new ur,Zl=new X(1,0,0),Jl=new X(0,1,0),Kl=new X(0,0,1),Ql={type:"added"},Id={type:"removed"},gr={type:"childadded",child:null},Ys={type:"childremoved",child:null};class Lt extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pd++}),this.uuid=jr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Lt.DEFAULT_UP.clone();const e=new X,t=new ir,i=new ur,n=new X(1,1,1);function a(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ot},normalMatrix:{value:new Ne}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=Lt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Yl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.multiply(mr),this}rotateOnWorldAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.premultiply(mr),this}rotateX(e){return this.rotateOnAxis(Zl,e)}rotateY(e){return this.rotateOnAxis(Jl,e)}rotateZ(e){return this.rotateOnAxis(Kl,e)}translateOnAxis(e,t){return $l.copy(e).applyQuaternion(this.quaternion),this.position.add($l.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Zl,e)}translateY(e){return this.translateOnAxis(Jl,e)}translateZ(e){return this.translateOnAxis(Kl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Bn.copy(e):Bn.set(e,t,i);const n=this.parent;this.updateWorldMatrix(!0,!1),Yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(Yr,Bn,this.up):Si.lookAt(Bn,Yr,this.up),this.quaternion.setFromRotationMatrix(Si),n&&(Si.extractRotation(n.matrixWorld),mr.setFromRotationMatrix(Si),this.quaternion.premultiply(mr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Ql),gr.child=e,this.dispatchEvent(gr),gr.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Id),Ys.child=e,this.dispatchEvent(Ys),Ys.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Si.multiply(e.parent.matrixWorld)),e.applyMatrix4(Si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Ql),gr.child=e,this.dispatchEvent(gr),gr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const n=this.children;for(let a=0,s=n.length;a<s;a++)n[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,e,Dd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,Ud,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,n=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*n,a[13]+=i-a[1]*t-a[5]*i-a[9]*n,a[14]+=n-a[2]*t-a[6]*i-a[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const h=c[l];a(e.shapes,h)}else a(e.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(e.materials,this.material[c]));n.material=o}else n.material=a(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];n.animations.push(a(e.animations,c))}}if(t){const o=s(e.geometries),c=s(e.materials),l=s(e.textures),d=s(e.images),h=s(e.shapes),u=s(e.skeletons),p=s(e.animations),g=s(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),d.length>0&&(i.images=d),h.length>0&&(i.shapes=h),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=n,i;function s(o){const c=[];for(const l in o){const d=o[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const n=e.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Lt.DEFAULT_UP=new X(0,1,0),Lt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Lt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class $r extends Lt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Nd={type:"move"};class $s{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $r,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $r,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $r,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,a=null,s=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(const v of e.hand.values()){const f=t.getJointPose(v,i),m=this._getHandJoint(l,v);f!==null&&(m.matrix.fromArray(f.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=f.radius),m.visible=f!==null}const d=l.joints["index-finger-tip"],h=l.joints["thumb-tip"],u=d.position.distanceTo(h.position),p=.02,g=.005;l.inputState.pinching&&u>p+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&u<=p-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&a!==null&&(n=a),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Nd)))}return o!==null&&(o.visible=n!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new $r;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const ec={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},zn={h:0,s:0,l:0};function Zs(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class We{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,He.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=He.workingColorSpace){return this.r=e,this.g=t,this.b=i,He.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=He.workingColorSpace){if(e=Md(e,1),t=ze(t,0,1),i=ze(i,0,1),t===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=Zs(s,a,e+1/3),this.g=Zs(s,a,e),this.b=Zs(s,a,e-1/3)}return He.colorSpaceToWorking(this,n),this}setStyle(e,t=Gt){function i(a){a!==void 0&&parseFloat(a)<1&&De("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const s=n[1],o=n[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:De("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=n[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);De("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){const i=ec[e.toLowerCase()];return i!==void 0?this.setHex(i,t):De("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}copyLinearToSRGB(e){return this.r=dr(e.r),this.g=dr(e.g),this.b=dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return He.workingToColorSpace(At.copy(this),e),Math.round(ze(At.r*255,0,255))*65536+Math.round(ze(At.g*255,0,255))*256+Math.round(ze(At.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=He.workingColorSpace){He.workingToColorSpace(At.copy(this),t);const i=At.r,n=At.g,a=At.b,s=Math.max(i,n,a),o=Math.min(i,n,a);let c,l;const d=(o+s)/2;if(o===s)c=0,l=0;else{const h=s-o;switch(l=d<=.5?h/(s+o):h/(2-s-o),s){case i:c=(n-a)/h+(n<a?6:0);break;case n:c=(a-i)/h+2;break;case a:c=(i-n)/h+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=He.workingColorSpace){return He.workingToColorSpace(At.copy(this),t),e.r=At.r,e.g=At.g,e.b=At.b,e}getStyle(e=Gt){He.workingToColorSpace(At.copy(this),e);const t=At.r,i=At.g,n=At.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(Li),this.setHSL(Li.h+e,Li.s+t,Li.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Li),e.getHSL(zn);const i=Gs(Li.h,zn.h,t),n=Gs(Li.s,zn.s,t),a=Gs(Li.l,zn.l,t);return this.setHSL(i,n,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,n=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*n,this.g=a[1]*t+a[4]*i+a[7]*n,this.b=a[2]*t+a[5]*i+a[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const At=new We;We.NAMES=ec;class Ld extends Lt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ir,this.environmentIntensity=1,this.environmentRotation=new ir,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Jt=new X,wi=new X,Js=new X,bi=new X,vr=new X,_r=new X,tc=new X,Ks=new X,Qs=new X,eo=new X,to=new it,io=new it,ro=new it;class ti{constructor(e=new X,t=new X,i=new X){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),Jt.subVectors(e,t),n.cross(Jt);const a=n.lengthSq();return a>0?n.multiplyScalar(1/Math.sqrt(a)):n.set(0,0,0)}static getBarycoord(e,t,i,n,a){Jt.subVectors(n,t),wi.subVectors(i,t),Js.subVectors(e,t);const s=Jt.dot(Jt),o=Jt.dot(wi),c=Jt.dot(Js),l=wi.dot(wi),d=wi.dot(Js),h=s*l-o*o;if(h===0)return a.set(0,0,0),null;const u=1/h,p=(l*c-o*d)*u,g=(s*d-o*c)*u;return a.set(1-p-g,g,p)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,bi)===null?!1:bi.x>=0&&bi.y>=0&&bi.x+bi.y<=1}static getInterpolation(e,t,i,n,a,s,o,c){return this.getBarycoord(e,t,i,n,bi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,bi.x),c.addScaledVector(s,bi.y),c.addScaledVector(o,bi.z),c)}static getInterpolatedAttribute(e,t,i,n,a,s){return to.setScalar(0),io.setScalar(0),ro.setScalar(0),to.fromBufferAttribute(e,t),io.fromBufferAttribute(e,i),ro.fromBufferAttribute(e,n),s.setScalar(0),s.addScaledVector(to,a.x),s.addScaledVector(io,a.y),s.addScaledVector(ro,a.z),s}static isFrontFacing(e,t,i,n){return Jt.subVectors(i,t),wi.subVectors(e,t),Jt.cross(wi).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jt.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),Jt.cross(wi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ti.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ti.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,a){return ti.getInterpolation(e,this.a,this.b,this.c,t,i,n,a)}containsPoint(e){return ti.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ti.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,n=this.b,a=this.c;let s,o;vr.subVectors(n,i),_r.subVectors(a,i),Ks.subVectors(e,i);const c=vr.dot(Ks),l=_r.dot(Ks);if(c<=0&&l<=0)return t.copy(i);Qs.subVectors(e,n);const d=vr.dot(Qs),h=_r.dot(Qs);if(d>=0&&h<=d)return t.copy(n);const u=c*h-d*l;if(u<=0&&c>=0&&d<=0)return s=c/(c-d),t.copy(i).addScaledVector(vr,s);eo.subVectors(e,a);const p=vr.dot(eo),g=_r.dot(eo);if(g>=0&&p<=g)return t.copy(a);const v=p*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(i).addScaledVector(_r,o);const f=d*g-p*h;if(f<=0&&h-d>=0&&p-g>=0)return tc.subVectors(a,n),o=(h-d)/(h-d+(p-g)),t.copy(n).addScaledVector(tc,o);const m=1/(f+v+u);return s=v*m,o=u*m,t.copy(i).addScaledVector(vr,s).addScaledVector(_r,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Zr{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Kt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Kt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Kt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,Kt):Kt.fromBufferAttribute(a,s),Kt.applyMatrix4(e.matrixWorld),this.expandByPoint(Kt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Hn.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Hn.copy(i.boundingBox)),Hn.applyMatrix4(e.matrixWorld),this.union(Hn)}const n=e.children;for(let a=0,s=n.length;a<s;a++)this.expandByObject(n[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Kt),Kt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Jr),Gn.subVectors(this.max,Jr),xr.subVectors(e.a,Jr),yr.subVectors(e.b,Jr),Mr.subVectors(e.c,Jr),Fi.subVectors(yr,xr),Oi.subVectors(Mr,yr),$i.subVectors(xr,Mr);let t=[0,-Fi.z,Fi.y,0,-Oi.z,Oi.y,0,-$i.z,$i.y,Fi.z,0,-Fi.x,Oi.z,0,-Oi.x,$i.z,0,-$i.x,-Fi.y,Fi.x,0,-Oi.y,Oi.x,0,-$i.y,$i.x,0];return!no(t,xr,yr,Mr,Gn)||(t=[1,0,0,0,1,0,0,0,1],!no(t,xr,yr,Mr,Gn))?!1:(Vn.crossVectors(Fi,Oi),t=[Vn.x,Vn.y,Vn.z],no(t,xr,yr,Mr,Gn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ti=[new X,new X,new X,new X,new X,new X,new X,new X],Kt=new X,Hn=new Zr,xr=new X,yr=new X,Mr=new X,Fi=new X,Oi=new X,$i=new X,Jr=new X,Gn=new X,Vn=new X,Zi=new X;function no(r,e,t,i,n){for(let a=0,s=r.length-3;a<=s;a+=3){Zi.fromArray(r,a);const o=n.x*Math.abs(Zi.x)+n.y*Math.abs(Zi.y)+n.z*Math.abs(Zi.z),c=e.dot(Zi),l=t.dot(Zi),d=i.dot(Zi);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}const pt=new X,Wn=new Ge;let Fd=0;class nt extends Yi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Fd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=gd,this.updateRanges=[],this.gpuType=ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,a=this.itemSize;n<a;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Wn.fromBufferAttribute(this,t),Wn.applyMatrix3(e),this.setXY(t,Wn.x,Wn.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix3(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix4(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)pt.fromBufferAttribute(this,t),pt.applyNormalMatrix(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)pt.fromBufferAttribute(this,t),pt.transformDirection(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=qr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Nt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=qr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=qr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=qr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=qr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Nt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),i=Nt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),i=Nt(i,this.array),n=Nt(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,a){return e*=this.itemSize,this.normalized&&(t=Nt(t,this.array),i=Nt(i,this.array),n=Nt(n,this.array),a=Nt(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class ic extends nt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class rc extends nt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Qt extends nt{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Od=new Zr,Kr=new X,ao=new X;class Xn{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Od.setFromPoints(e).getCenter(i);let n=0;for(let a=0,s=e.length;a<s;a++)n=Math.max(n,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Kr.subVectors(e,this.center);const t=Kr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(Kr,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ao.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Kr.copy(e.center).add(ao)),this.expandByPoint(Kr.copy(e.center).sub(ao))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let kd=0;const Vt=new ot,so=new Lt,Sr=new X,Ot=new Zr,Qr=new Zr,yt=new X;class Dt extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:kd++}),this.uuid=jr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(vd(e)?rc:ic)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new Ne().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Vt.makeRotationFromQuaternion(e),this.applyMatrix4(Vt),this}rotateX(e){return Vt.makeRotationX(e),this.applyMatrix4(Vt),this}rotateY(e){return Vt.makeRotationY(e),this.applyMatrix4(Vt),this}rotateZ(e){return Vt.makeRotationZ(e),this.applyMatrix4(Vt),this}translate(e,t,i){return Vt.makeTranslation(e,t,i),this.applyMatrix4(Vt),this}scale(e,t,i){return Vt.makeScale(e,t,i),this.applyMatrix4(Vt),this}lookAt(e){return so.lookAt(e),so.updateMatrix(),this.applyMatrix4(so.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sr).negate(),this.translate(Sr.x,Sr.y,Sr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let n=0,a=e.length;n<a;n++){const s=e[n];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Qt(i,3))}else{const i=Math.min(e.length,t.count);for(let n=0;n<i;n++){const a=e[n];t.setXYZ(n,a.x,a.y,a.z||0)}e.length>t.count&&De("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){const a=t[i];Ot.setFromBufferAttribute(a),this.morphTargetsRelative?(yt.addVectors(this.boundingBox.min,Ot.min),this.boundingBox.expandByPoint(yt),yt.addVectors(this.boundingBox.max,Ot.max),this.boundingBox.expandByPoint(yt)):(this.boundingBox.expandByPoint(Ot.min),this.boundingBox.expandByPoint(Ot.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Xn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){const i=this.boundingSphere.center;if(Ot.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){const o=t[a];Qr.setFromBufferAttribute(o),this.morphTargetsRelative?(yt.addVectors(Ot.min,Qr.min),Ot.expandByPoint(yt),yt.addVectors(Ot.max,Qr.max),Ot.expandByPoint(yt)):(Ot.expandByPoint(Qr.min),Ot.expandByPoint(Qr.max))}Ot.getCenter(i);let n=0;for(let a=0,s=e.count;a<s;a++)yt.fromBufferAttribute(e,a),n=Math.max(n,i.distanceToSquared(yt));if(t)for(let a=0,s=t.length;a<s;a++){const o=t[a],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)yt.fromBufferAttribute(o,l),c&&(Sr.fromBufferAttribute(e,l),yt.add(Sr)),n=Math.max(n,i.distanceToSquared(yt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,n=t.normal,a=t.uv;let s=this.getAttribute("tangent");(s===void 0||s.count!==i.count)&&(s=new nt(new Float32Array(4*i.count),4),this.setAttribute("tangent",s));const o=[],c=[];for(let _=0;_<i.count;_++)o[_]=new X,c[_]=new X;const l=new X,d=new X,h=new X,u=new Ge,p=new Ge,g=new Ge,v=new X,f=new X;function m(_,R,T){l.fromBufferAttribute(i,_),d.fromBufferAttribute(i,R),h.fromBufferAttribute(i,T),u.fromBufferAttribute(a,_),p.fromBufferAttribute(a,R),g.fromBufferAttribute(a,T),d.sub(l),h.sub(l),p.sub(u),g.sub(u);const C=1/(p.x*g.y-g.x*p.y);isFinite(C)&&(v.copy(d).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(C),f.copy(h).multiplyScalar(p.x).addScaledVector(d,-g.x).multiplyScalar(C),o[_].add(v),o[R].add(v),o[T].add(v),c[_].add(f),c[R].add(f),c[T].add(f))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let _=0,R=M.length;_<R;++_){const T=M[_],C=T.start,P=T.count;for(let N=C,U=C+P;N<U;N+=3)m(e.getX(N+0),e.getX(N+1),e.getX(N+2))}const w=new X,x=new X,S=new X,E=new X;function A(_){S.fromBufferAttribute(n,_),E.copy(S);const R=o[_];w.copy(R),w.sub(S.multiplyScalar(S.dot(R))).normalize(),x.crossVectors(E,R);const T=x.dot(c[_])<0?-1:1;s.setXYZW(_,w.x,w.y,w.z,T)}for(let _=0,R=M.length;_<R;++_){const T=M[_],C=T.start,P=T.count;for(let N=C,U=C+P;N<U;N+=3)A(e.getX(N+0)),A(e.getX(N+1)),A(e.getX(N+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new nt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);const n=new X,a=new X,s=new X,o=new X,c=new X,l=new X,d=new X,h=new X;if(e)for(let u=0,p=e.count;u<p;u+=3){const g=e.getX(u+0),v=e.getX(u+1),f=e.getX(u+2);n.fromBufferAttribute(t,g),a.fromBufferAttribute(t,v),s.fromBufferAttribute(t,f),d.subVectors(s,a),h.subVectors(n,a),d.cross(h),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,f),o.add(d),c.add(d),l.add(d),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(f,l.x,l.y,l.z)}else for(let u=0,p=t.count;u<p;u+=3)n.fromBufferAttribute(t,u+0),a.fromBufferAttribute(t,u+1),s.fromBufferAttribute(t,u+2),d.subVectors(s,a),h.subVectors(n,a),d.cross(h),i.setXYZ(u+0,d.x,d.y,d.z),i.setXYZ(u+1,d.x,d.y,d.z),i.setXYZ(u+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)yt.fromBufferAttribute(e,t),yt.normalize(),e.setXYZ(t,yt.x,yt.y,yt.z)}toNonIndexed(){function e(o,c){const l=o.array,d=o.itemSize,h=o.normalized,u=new l.constructor(c.length*d);let p=0,g=0;for(let v=0,f=c.length;v<f;v++){o.isInterleavedBufferAttribute?p=c[v]*o.data.stride+o.offset:p=c[v]*d;for(let m=0;m<d;m++)u[g++]=l[p++]}return new nt(u,d,h)}if(this.index===null)return De("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Dt,i=this.index.array,n=this.attributes;for(const o in n){const c=n[o],l=e(c,i);t.setAttribute(o,l)}const a=this.morphAttributes;for(const o in a){const c=[],l=a[o];for(let d=0,h=l.length;d<h;d++){const u=l[d],p=e(u,i);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let o=0,c=s.length;o<c;o++){const l=s[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const n={};let a=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let h=0,u=l.length;h<u;h++){const p=l[h];d.push(p.toJSON(e.data))}d.length>0&&(n[c]=d,a=!0)}a&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const n=e.attributes;for(const l in n){const d=n[l];this.setAttribute(l,d.clone(t))}const a=e.morphAttributes;for(const l in a){const d=[],h=a[l];for(let u=0,p=h.length;u<p;u++)d.push(h[u].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;const s=e.groups;for(let l=0,d=s.length;l<d;l++){const h=s[l];this.addGroup(h.start,h.count,h.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const oo=new X,Bd=new X,zd=new Ne;class ki{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const n=oo.subVectors(i,t).cross(Bd.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const n=e.delta(oo),a=this.normal.dot(n);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||zd.getNormalMatrix(e),n=this.coplanarPoint(oo).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Hd=0;class en extends Yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Hd++}),this.uuid=jr(),this.name="",this.type="Material",this.blending=zr,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ml,this.blendDst=lr,this.blendEquation=Ui,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=Gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=cd,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Os,this.stencilZFail=Os,this.stencilZPass=Os,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){De(`Material: parameter '${t}' has value of undefined.`);continue}const n=this[t];if(n===void 0){De(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(a){const s=[];for(const o in a){const c=a[o];delete c.metadata,s.push(c)}return s}if(t){const a=n(e.textures),s=n(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new We().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ki().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ge().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ge().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const n=t.length;i=new Array(n);for(let a=0;a!==n;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Ei=new X,lo=new X,jn=new X,qn=new X;class nc{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ei.copy(this.origin).addScaledVector(this.direction,t),Ei.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){lo.copy(e).add(t).multiplyScalar(.5),jn.copy(t).sub(e).normalize(),qn.copy(this.origin).sub(lo);const a=e.distanceTo(t)*.5,s=-this.direction.dot(jn),o=qn.dot(this.direction),c=-qn.dot(jn),l=qn.lengthSq(),d=Math.abs(1-s*s);let h,u,p,g;if(d>0)if(h=s*c-o,u=s*o-c,g=a*d,h>=0)if(u>=-g)if(u<=g){const v=1/d;h*=v,u*=v,p=h*(h+s*u+2*o)+u*(s*h+u+2*c)+l}else u=a,h=Math.max(0,-(s*u+o)),p=-h*h+u*(u+2*c)+l;else u=-a,h=Math.max(0,-(s*u+o)),p=-h*h+u*(u+2*c)+l;else u<=-g?(h=Math.max(0,-(-s*a+o)),u=h>0?-a:Math.min(Math.max(-a,-c),a),p=-h*h+u*(u+2*c)+l):u<=g?(h=0,u=Math.min(Math.max(-a,-c),a),p=u*(u+2*c)+l):(h=Math.max(0,-(s*a+o)),u=h>0?a:Math.min(Math.max(-a,-c),a),p=-h*h+u*(u+2*c)+l);else u=s>0?-a:a,h=Math.max(0,-(s*u+o)),p=-h*h+u*(u+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,h),n&&n.copy(lo).addScaledVector(jn,u),p}intersectSphere(e,t){if(e.radius<0)return null;Ei.subVectors(e.center,this.origin);const i=Ei.dot(this.direction),n=Ei.dot(Ei)-i*i,a=e.radius*e.radius;if(n>a)return null;const s=Math.sqrt(a-n),o=i-s,c=i+s;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,a,s,o,c;const l=1/this.direction.x,d=1/this.direction.y,h=1/this.direction.z,u=this.origin;return l>=0?(i=(e.min.x-u.x)*l,n=(e.max.x-u.x)*l):(i=(e.max.x-u.x)*l,n=(e.min.x-u.x)*l),d>=0?(a=(e.min.y-u.y)*d,s=(e.max.y-u.y)*d):(a=(e.max.y-u.y)*d,s=(e.min.y-u.y)*d),i>s||a>n||((a>i||isNaN(i))&&(i=a),(s<n||isNaN(n))&&(n=s),h>=0?(o=(e.min.z-u.z)*h,c=(e.max.z-u.z)*h):(o=(e.max.z-u.z)*h,c=(e.min.z-u.z)*h),i>c||o>n)||((o>i||i!==i)&&(i=o),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,Ei)!==null}intersectTriangle(e,t,i,n,a){const s=this.origin,o=this.direction,c=o.x,l=o.y,d=o.z,h=e.x-s.x,u=e.y-s.y,p=e.z-s.z,g=t.x-s.x,v=t.y-s.y,f=t.z-s.z,m=i.x-s.x,M=i.y-s.y,w=i.z-s.z,x=Math.abs(c),S=Math.abs(l),E=Math.abs(d);let A,_,R,T,C,P,N,U,L,F,I,Z;if(x>=S&&x>=E?(R=c,P=h,L=g,Z=m,c>=0?(A=l,_=d,T=u,C=p,N=v,U=f,F=M,I=w):(A=d,_=l,T=p,C=u,N=f,U=v,F=w,I=M)):S>=E?(R=l,P=u,L=v,Z=M,l>=0?(A=d,_=c,T=p,C=h,N=f,U=g,F=w,I=m):(A=c,_=d,T=h,C=p,N=g,U=f,F=m,I=w)):(R=d,P=p,L=f,Z=w,d>=0?(A=c,_=l,T=h,C=u,N=g,U=v,F=m,I=M):(A=l,_=c,T=u,C=h,N=v,U=g,F=M,I=m)),R===0)return null;const H=A/R,j=_/R,Q=1/R,Me=T-H*P,pe=C-j*P,Le=N-H*L,ie=U-j*L,oe=F-H*Z,Y=I-j*Z,K=oe*ie-Y*Le,me=Me*Y-pe*oe,Ce=Le*pe-ie*Me;if(n){if(K<0||me<0||Ce<0)return null}else if((K<0||me<0||Ce<0)&&(K>0||me>0||Ce>0))return null;const ge=K+me+Ce;if(ge===0)return null;const Ee=Q*(K*P+me*L+Ce*Z);return(ge>0?Ee<0:Ee>0)?null:this.at(Ee/ge,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ac extends en{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ir,this.combine=Sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const sc=new ot,Ji=new nc,Yn=new Xn,oc=new X,$n=new X,Zn=new X,Jn=new X,co=new X,Kn=new X,lc=new X,Qn=new X;class ei extends Lt{constructor(e=new Dt,t=new ac){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){const i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,a=i.length;n<a;n++){const s=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=n}}}}getVertexPosition(e,t){const i=this.geometry,n=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(n,e);const o=this.morphTargetInfluences;if(a&&o){Kn.set(0,0,0);for(let c=0,l=a.length;c<l;c++){const d=o[c],h=a[c];d!==0&&(co.fromBufferAttribute(h,e),s?Kn.addScaledVector(co,d):Kn.addScaledVector(co.sub(t),d))}t.add(Kn)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,n=this.material,a=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Yn.copy(i.boundingSphere),Yn.applyMatrix4(a),Ji.copy(e.ray).recast(e.near),!(Yn.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(Yn,oc)===null||Ji.origin.distanceToSquared(oc)>(e.far-e.near)**2))&&(sc.copy(a).invert(),Ji.copy(e.ray).applyMatrix4(sc),!(i.boundingBox!==null&&Ji.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ji)))}_computeIntersections(e,t,i){let n;const a=this.geometry,s=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,d=a.attributes.uv1,h=a.attributes.normal,u=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(s))for(let g=0,v=u.length;g<v;g++){const f=u[g],m=s[f.materialIndex],M=Math.max(f.start,p.start),w=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let x=M,S=w;x<S;x+=3){const E=o.getX(x),A=o.getX(x+1),_=o.getX(x+2);n=ea(this,m,e,i,l,d,h,E,A,_),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=f.materialIndex,t.push(n))}}else{const g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let f=g,m=v;f<m;f+=3){const M=o.getX(f),w=o.getX(f+1),x=o.getX(f+2);n=ea(this,s,e,i,l,d,h,M,w,x),n&&(n.faceIndex=Math.floor(f/3),t.push(n))}}else if(c!==void 0)if(Array.isArray(s))for(let g=0,v=u.length;g<v;g++){const f=u[g],m=s[f.materialIndex],M=Math.max(f.start,p.start),w=Math.min(c.count,Math.min(f.start+f.count,p.start+p.count));for(let x=M,S=w;x<S;x+=3){const E=x,A=x+1,_=x+2;n=ea(this,m,e,i,l,d,h,E,A,_),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=f.materialIndex,t.push(n))}}else{const g=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let f=g,m=v;f<m;f+=3){const M=f,w=f+1,x=f+2;n=ea(this,s,e,i,l,d,h,M,w,x),n&&(n.faceIndex=Math.floor(f/3),t.push(n))}}}}function Gd(r,e,t,i,n,a,s,o){let c;if(e.side===It?c=i.intersectTriangle(s,a,n,!0,o):c=i.intersectTriangle(n,a,s,e.side===Wi,o),c===null)return null;Qn.copy(o),Qn.applyMatrix4(r.matrixWorld);const l=t.ray.origin.distanceTo(Qn);return l<t.near||l>t.far?null:{distance:l,point:Qn.clone(),object:r}}function ea(r,e,t,i,n,a,s,o,c,l){r.getVertexPosition(o,$n),r.getVertexPosition(c,Zn),r.getVertexPosition(l,Jn);const d=Gd(r,e,t,i,$n,Zn,Jn,lc);if(d){const h=new X;ti.getBarycoord(lc,$n,Zn,Jn,h),n&&(d.uv=ti.getInterpolatedAttribute(n,o,c,l,h,new Ge)),a&&(d.uv1=ti.getInterpolatedAttribute(a,o,c,l,h,new Ge)),s&&(d.normal=ti.getInterpolatedAttribute(s,o,c,l,h,new X),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const u={a:o,b:c,c:l,normal:new X,materialIndex:0};ti.getNormal($n,Zn,Jn,u.normal),d.face=u,d.barycoord=h}return d}class Vd extends Rt{constructor(e=null,t=1,i=1,n,a,s,o,c,l=wt,d=wt,h,u){super(null,s,o,c,l,d,n,a,h,u),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ki=new Xn,Wd=new Ge(.5,.5),ta=new X;class cc{constructor(e=new ki,t=new ki,i=new ki,n=new ki,a=new ki,s=new ki){this.planes=[e,t,i,n,a,s]}set(e,t,i,n,a,s){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(a),o[5].copy(s),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ui,i=!1){const n=this.planes,a=e.elements,s=a[0],o=a[1],c=a[2],l=a[3],d=a[4],h=a[5],u=a[6],p=a[7],g=a[8],v=a[9],f=a[10],m=a[11],M=a[12],w=a[13],x=a[14],S=a[15];if(n[0].setComponents(l-s,p-d,m-g,S-M).normalize(),n[1].setComponents(l+s,p+d,m+g,S+M).normalize(),n[2].setComponents(l+o,p+h,m+v,S+w).normalize(),n[3].setComponents(l-o,p-h,m-v,S-w).normalize(),i)n[4].setComponents(c,u,f,x).normalize(),n[5].setComponents(l-c,p-u,m-f,S-x).normalize();else if(n[4].setComponents(l-c,p-u,m-f,S-x).normalize(),t===ui)n[5].setComponents(l+c,p+u,m+f,S+x).normalize();else if(t===Fn)n[5].setComponents(c,u,f,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(e){Ki.center.set(0,0,0);const t=Wd.distanceTo(e.center);return Ki.radius=.7071067811865476+t,Ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(e){const t=this.planes,i=e.center,n=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const n=t[i];if(ta.x=n.normal.x>0?e.max.x:e.min.x,ta.y=n.normal.y>0?e.max.y:e.min.y,ta.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(ta)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Xd extends en{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new We(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ia=new X,ra=new X,hc=new ot,tn=new nc,na=new Xn,ho=new X,uc=new X;class jd extends Lt{constructor(e=new Dt,t=new Xd){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let n=1,a=t.count;n<a;n++)ia.fromBufferAttribute(t,n-1),ra.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=ia.distanceTo(ra);e.setAttribute("lineDistance",new Qt(i,1))}else De("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,n=this.matrixWorld,a=e.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),na.copy(i.boundingSphere),na.applyMatrix4(n),na.radius+=a,e.ray.intersectsSphere(na)===!1)return;hc.copy(n).invert(),tn.copy(e.ray).applyMatrix4(hc);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,d=i.index,h=i.attributes.position;if(d!==null){const u=Math.max(0,s.start),p=Math.min(d.count,s.start+s.count);for(let g=u,v=p-1;g<v;g+=l){const f=d.getX(g),m=d.getX(g+1),M=aa(this,e,tn,c,f,m,g);M&&t.push(M)}if(this.isLineLoop){const g=d.getX(p-1),v=d.getX(u),f=aa(this,e,tn,c,g,v,p-1);f&&t.push(f)}}else{const u=Math.max(0,s.start),p=Math.min(h.count,s.start+s.count);for(let g=u,v=p-1;g<v;g+=l){const f=aa(this,e,tn,c,g,g+1,g);f&&t.push(f)}if(this.isLineLoop){const g=aa(this,e,tn,c,p-1,u,p-1);g&&t.push(g)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){const i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,a=i.length;n<a;n++){const s=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=n}}}}}function aa(r,e,t,i,n,a,s){const o=r.geometry.attributes.position;if(ia.fromBufferAttribute(o,n),ra.fromBufferAttribute(o,a),t.distanceSqToSegment(ia,ra,ho,uc)>i)return;ho.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(ho);if(!(c<e.near||c>e.far))return{distance:c,point:uc.clone().applyMatrix4(r.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:r}}const dc=new X,pc=new X;class qd extends jd{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let n=0,a=t.count;n<a;n+=2)dc.fromBufferAttribute(t,n),pc.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+dc.distanceTo(pc);e.setAttribute("lineDistance",new Qt(i,1))}else De("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class fc extends Rt{constructor(e=[],t=Xi,i,n,a,s,o,c,l,d){super(e,t,i,n,a,s,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class mc extends Rt{constructor(e,t,i,n,a,s,o,c,l){super(e,t,i,n,a,s,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class rn extends Rt{constructor(e,t,i=li,n,a,s,o=wt,c=wt,l,d=yi,h=1){if(d!==yi&&d!==ji)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const u={width:e,height:t,depth:h};super(u,n,a,s,o,c,d,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Yd extends rn{constructor(e,t=li,i=Xi,n,a,s=wt,o=wt,c,l=yi){const d={width:e,height:e,depth:1},h=[d,d,d,d,d,d];super(e,e,t,i,n,a,s,o,c,l),this.image=h,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class gc extends Rt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ln extends Dt{constructor(e=1,t=1,i=1,n=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:a,depthSegments:s};const o=this;n=Math.floor(n),a=Math.floor(a),s=Math.floor(s);const c=[],l=[],d=[],h=[];let u=0,p=0;g("z","y","x",-1,-1,i,t,e,s,a,0),g("z","y","x",1,-1,i,t,-e,s,a,1),g("x","z","y",1,1,e,i,t,n,s,2),g("x","z","y",1,-1,e,i,-t,n,s,3),g("x","y","z",1,-1,e,t,i,n,a,4),g("x","y","z",-1,-1,e,t,-i,n,a,5),this.setIndex(c),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(d,3)),this.setAttribute("uv",new Qt(h,2));function g(v,f,m,M,w,x,S,E,A,_,R){const T=x/A,C=S/_,P=x/2,N=S/2,U=E/2,L=A+1,F=_+1;let I=0,Z=0;const H=new X;for(let j=0;j<F;j++){const Q=j*C-N;for(let Me=0;Me<L;Me++){const pe=Me*T-P;H[v]=pe*M,H[f]=Q*w,H[m]=U,l.push(H.x,H.y,H.z),H[v]=0,H[f]=0,H[m]=E>0?1:-1,d.push(H.x,H.y,H.z),h.push(Me/A),h.push(1-j/_),I+=1}}for(let j=0;j<_;j++)for(let Q=0;Q<A;Q++){const Me=u+Q+L*j,pe=u+Q+L*(j+1),Le=u+(Q+1)+L*(j+1),ie=u+(Q+1)+L*j;c.push(Me,pe,ie),c.push(pe,Le,ie),Z+=6}o.addGroup(p,Z,R),p+=Z,u+=I}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ln(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class xa extends Dt{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};const a=e/2,s=t/2,o=Math.floor(i),c=Math.floor(n),l=o+1,d=c+1,h=e/o,u=t/c,p=[],g=[],v=[],f=[];for(let m=0;m<d;m++){const M=m*u-s;for(let w=0;w<l;w++){const x=w*h-a;g.push(x,-M,0),v.push(0,0,1),f.push(w/o),f.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<o;M++){const w=M+l*m,x=M+l*(m+1),S=M+1+l*(m+1),E=M+1+l*m;p.push(w,x,E),p.push(x,S,E)}this.setIndex(p),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(v,3)),this.setAttribute("uv",new Qt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xa(e.width,e.height,e.widthSegments,e.heightSegments)}}function wr(r){const e={};for(const t in r){e[t]={};for(const i in r[t]){const n=r[t][i];if(vc(n))n.isRenderTargetTexture?(De("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone();else if(Array.isArray(n))if(vc(n[0])){const a=[];for(let s=0,o=n.length;s<o;s++)a[s]=n[s].clone();e[t][i]=a}else e[t][i]=n.slice();else e[t][i]=n}}return e}function Pt(r){const e={};for(let t=0;t<r.length;t++){const i=wr(r[t]);for(const n in i)e[n]=i[n]}return e}function vc(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function $d(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function _c(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:He.workingColorSpace}const Zd={clone:wr,merge:Pt};var Jd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class di extends en{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Jd,this.fragmentShader=Kd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=wr(e.uniforms),this.uniformsGroups=$d(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const n in this.uniforms){const a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new We().setHex(n.value);break;case"v2":this.uniforms[i].value=new Ge().fromArray(n.value);break;case"v3":this.uniforms[i].value=new X().fromArray(n.value);break;case"v4":this.uniforms[i].value=new it().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Ne().fromArray(n.value);break;case"m4":this.uniforms[i].value=new ot().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class uo extends di{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Qd extends en{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ad,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class ep extends en{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const sa=new X,oa=new ur,pi=new X;class xc extends Lt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(sa,oa,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sa,oa,pi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(sa,oa,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(sa,oa,pi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Bi=new X,yc=new Ge,Mc=new Ge;class Wt extends xc{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Hs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(zs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hs*2*Math.atan(Math.tan(zs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z)}getViewSize(e,t){return this.getViewBounds(e,yc,Mc),t.subVectors(Mc,yc)}setViewOffset(e,t,i,n,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(zs*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,a=-.5*n;const s=this.view;if(this.view!==null&&this.view.enabled){const c=s.fullWidth,l=s.fullHeight;a+=s.offsetX*n/c,t-=s.offsetY*i/l,n*=s.width/c,i*=s.height/l}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class Sc extends xc{constructor(e=-1,t=1,i=1,n=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let a=i-e,s=i+e,o=n+t,c=n-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,s=a+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const br=-90,Tr=1;class tp extends Lt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Wt(br,Tr,e,t);n.layers=this.layers,this.add(n);const a=new Wt(br,Tr,e,t);a.layers=this.layers,this.add(a);const s=new Wt(br,Tr,e,t);s.layers=this.layers,this.add(s);const o=new Wt(br,Tr,e,t);o.layers=this.layers,this.add(o);const c=new Wt(br,Tr,e,t);c.layers=this.layers,this.add(c);const l=new Wt(br,Tr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,n,a,s,o,c]=t;for(const l of t)this.remove(l);if(e===ui)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Fn)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,s,o,c,l,d]=this.children,h=e.getRenderTarget(),u=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(i,0,n),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,n),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,2,n),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,n),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,n),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,n),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(h,u,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class ip extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Sh{static{Sh.prototype.isMatrix2=!0}constructor(e,t,i,n){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,n){const a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=n,this}}function wc(r,e,t,i){const n=rp(i);switch(t){case Ll:return r*e;case Ol:return r*e/n.components*n.byteLength;case ns:return r*e/n.components*n.byteLength;case qi:return r*e*2/n.components*n.byteLength;case as:return r*e*2/n.components*n.byteLength;case Fl:return r*e*3/n.components*n.byteLength;case Yt:return r*e*4/n.components*n.byteLength;case ss:return r*e*4/n.components*n.byteLength;case Rn:case Cn:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Pn:case Dn:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case ls:case hs:return Math.max(r,16)*Math.max(e,8)/4;case os:case cs:return Math.max(r,8)*Math.max(e,8)/2;case us:case ds:case fs:case ms:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case ps:case Un:case gs:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case vs:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case _s:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case xs:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case ys:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Ms:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Ss:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case ws:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case bs:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Ts:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Es:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case As:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Rs:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case Cs:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Ps:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Ds:case Us:case Is:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Ns:case Ls:return Math.ceil(r/4)*Math.ceil(e/4)*8;case In:case Fs:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function rp(r){switch(r){case Ht:case Dl:return{byteLength:1,components:1};case Vr:case Ul:case hi:return{byteLength:2,components:1};case is:case rs:return{byteLength:2,components:4};case li:case ts:case ci:return{byteLength:4,components:1};case Il:case Nl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ha}})),typeof window<"u"&&(window.__THREE__?De("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ha);function bc(){let r=null,e=!1,t=null,i=null;function n(a,s){i=r.requestAnimationFrame(n),t(a,s)}return{start:function(){e!==!0&&t!==null&&r!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){r=a}}}function np(r){const e=new WeakMap;function t(o,c){const l=o.array,d=o.usage,h=l.byteLength,u=r.createBuffer();r.bindBuffer(c,u),r.bufferData(c,l,d),o.onUploadCallback();let p;if(l instanceof Float32Array)p=r.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=r.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=r.HALF_FLOAT:p=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=r.SHORT;else if(l instanceof Uint32Array)p=r.UNSIGNED_INT;else if(l instanceof Int32Array)p=r.INT;else if(l instanceof Int8Array)p=r.BYTE;else if(l instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:u,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:h}}function i(o,c,l){const d=c.array,h=c.updateRanges;if(r.bindBuffer(l,o),h.length===0)r.bufferSubData(l,0,d);else{h.sort((p,g)=>p.start-g.start);let u=0;for(let p=1;p<h.length;p++){const g=h[u],v=h[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++u,h[u]=v)}h.length=u+1;for(let p=0,g=h.length;p<g;p++){const v=h[p];r.bufferSubData(l,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(r.deleteBuffer(c.buffer),e.delete(o))}function s(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:n,remove:a,update:s}}var ap=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,op=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,lp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,cp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,hp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,up=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,dp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,fp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,mp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,gp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,vp=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,_p=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,xp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,bp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,Tp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Ep=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Ap=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,Rp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Cp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Pp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,Dp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Up=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Ip=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Np=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Lp="gl_FragColor = linearToOutputTexel( gl_FragColor );",Fp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Op=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,kp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Bp=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,zp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Hp=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Gp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Wp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Xp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,jp=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,qp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Yp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,$p=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Zp=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif
#include <lightprobes_pars_fragment>`,Jp=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureCubeUV( envMap, envMapRotation * retroVec, roughness );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_CUBE_UV
					vec3 bentNormal = cross( bitangent, viewDir );
					bentNormal = normalize( cross( bentNormal, bitangent ) );
					bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
					return getIBLRetroRadiance( viewDir, bentNormal, roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,Kp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Qp=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ef=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tf=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rf=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,nf=`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = texture2D( dfgLUT, vec2( roughness, dotNV ) ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = texture2D( ltc_1, uvClearcoat );
			vec4 t2Clearcoat = texture2D( ltc_2, uvClearcoat );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness ) * RECIPROCAL_PI;
 	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 totalScatteringDielectric = singleScatteringDielectric + multiScatteringDielectric;
	vec3 diffuse = material.diffuseContribution * ( 1.0 - totalScatteringDielectric );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	vec3 indirectSpecular = radiance * singleScattering;
	indirectSpecular += multiScattering * cosineWeightedIrradiance;
	vec3 indirectDiffuse = diffuse * cosineWeightedIrradiance;
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
		indirectDiffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
	reflectedLight.indirectDiffuse += indirectDiffuse;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,af=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = texture2D( dfgLUT, vec2( material.roughness, dotNVms ) ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#ifdef USE_LIGHT_PROBES_GRID
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		irradiance += getLightProbeGridIrradiance( probeWorldPos, probeWorldNormal );
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,sf=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_CUBE_UV )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			iblIrradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,of=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lf=`#ifdef USE_LIGHT_PROBES_GRID
uniform highp sampler3D probesSH;
uniform vec3 probesMin;
uniform vec3 probesMax;
uniform vec3 probesResolution;
vec3 getLightProbeGridIrradiance( vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 resMinusOne = res - 1.0;
	vec3 probeSpacing = gridRange / resMinusOne;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.0, 1.0 );
	uvw = uvw * resMinusOne / res + 0.5 / res;
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = texture( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ) );
	vec4 s1 = texture( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ) );
	vec4 s2 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s3 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s4 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s5 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ) );
	vec4 s6 = texture( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ) );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,cf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,uf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,df=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ff=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,gf=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_f=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,xf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,yf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Mf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sf=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,wf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Tf=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Ef=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Af=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Cf=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Pf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Df=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Uf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,If=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Nf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Lf=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,Ff=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Of=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,kf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Bf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,zf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gf=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			shadowCoord.z += shadowBias;
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				float radius = shadowRadius * texelSize.x;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = texture2D( shadowMap, shadowCoord.xy ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = texture2D( shadowMap, shadowCoord.xy ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float dp = ( shadowCameraNear * ( shadowCameraFar - viewSpaceZ ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp -= shadowBias;
			#else
				float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
				dp += shadowBias;
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			vec2 sample0 = vogelDiskSample( 0, 5, phi );
			vec2 sample1 = vogelDiskSample( 1, 5, phi );
			vec2 sample2 = vogelDiskSample( 2, 5, phi );
			vec2 sample3 = vogelDiskSample( 3, 5, phi );
			vec2 sample4 = vogelDiskSample( 4, 5, phi );
			shadow = (
				texture( shadowMap, vec4( bd3D + ( tangent * sample0.x + bitangent * sample0.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample1.x + bitangent * sample1.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample2.x + bitangent * sample2.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample3.x + bitangent * sample3.y ) * texelSize, dp ) ) +
				texture( shadowMap, vec4( bd3D + ( tangent * sample4.x + bitangent * sample4.y ) * texelSize, dp ) )
			) * 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureCube( shadowMap, bd3D ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,Vf=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Wf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,Xf=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,jf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qf=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Yf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$f=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Zf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Kf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qf=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,em=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,tm=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,nm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,am=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const sm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,om=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,lm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cm=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vWorldDirection );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,um=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,pm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,fm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,mm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,gm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_m=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,xm=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,ym=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Mm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Sm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bm=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Tm=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Em=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Am=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Rm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Cm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Pm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Dm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Um=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Im=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Nm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Lm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Fm=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Om=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,km=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Bm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,ke={alphahash_fragment:ap,alphahash_pars_fragment:sp,alphamap_fragment:op,alphamap_pars_fragment:lp,alphatest_fragment:cp,alphatest_pars_fragment:hp,aomap_fragment:up,aomap_pars_fragment:dp,batching_pars_vertex:pp,batching_vertex:fp,begin_vertex:mp,beginnormal_vertex:gp,bsdfs:vp,iridescence_fragment:_p,bumpmap_pars_fragment:xp,clipping_planes_fragment:yp,clipping_planes_pars_fragment:Mp,clipping_planes_pars_vertex:Sp,clipping_planes_vertex:wp,color_fragment:bp,color_pars_fragment:Tp,color_pars_vertex:Ep,color_vertex:Ap,common:Rp,cube_uv_reflection_fragment:Cp,defaultnormal_vertex:Pp,displacementmap_pars_vertex:Dp,displacementmap_vertex:Up,emissivemap_fragment:Ip,emissivemap_pars_fragment:Np,colorspace_fragment:Lp,colorspace_pars_fragment:Fp,envmap_fragment:Op,envmap_common_pars_fragment:kp,envmap_pars_fragment:Bp,envmap_pars_vertex:zp,envmap_physical_pars_fragment:Jp,envmap_vertex:Hp,fog_vertex:Gp,fog_pars_vertex:Vp,fog_fragment:Wp,fog_pars_fragment:Xp,gradientmap_pars_fragment:jp,lightmap_pars_fragment:qp,lights_lambert_fragment:Yp,lights_lambert_pars_fragment:$p,lights_pars_begin:Zp,lights_toon_fragment:Kp,lights_toon_pars_fragment:Qp,lights_phong_fragment:ef,lights_phong_pars_fragment:tf,lights_physical_fragment:rf,lights_physical_pars_fragment:nf,lights_fragment_begin:af,lights_fragment_maps:sf,lights_fragment_end:of,lightprobes_pars_fragment:lf,logdepthbuf_fragment:cf,logdepthbuf_pars_fragment:hf,logdepthbuf_pars_vertex:uf,logdepthbuf_vertex:df,map_fragment:pf,map_pars_fragment:ff,map_particle_fragment:mf,map_particle_pars_fragment:gf,metalnessmap_fragment:vf,metalnessmap_pars_fragment:_f,morphinstance_vertex:xf,morphcolor_vertex:yf,morphnormal_vertex:Mf,morphtarget_pars_vertex:Sf,morphtarget_vertex:wf,normal_fragment_begin:bf,normal_fragment_maps:Tf,normal_pars_fragment:Ef,normal_pars_vertex:Af,normal_vertex:Rf,normalmap_pars_fragment:Cf,clearcoat_normal_fragment_begin:Pf,clearcoat_normal_fragment_maps:Df,clearcoat_pars_fragment:Uf,iridescence_pars_fragment:If,opaque_fragment:Nf,packing:Lf,premultiplied_alpha_fragment:Ff,project_vertex:Of,dithering_fragment:kf,dithering_pars_fragment:Bf,roughnessmap_fragment:zf,roughnessmap_pars_fragment:Hf,shadowmap_pars_fragment:Gf,shadowmap_pars_vertex:Vf,shadowmap_vertex:Wf,shadowmask_pars_fragment:Xf,skinbase_vertex:jf,skinning_pars_vertex:qf,skinning_vertex:Yf,skinnormal_vertex:$f,specularmap_fragment:Zf,specularmap_pars_fragment:Jf,tonemapping_fragment:Kf,tonemapping_pars_fragment:Qf,transmission_fragment:em,transmission_pars_fragment:tm,uv_pars_fragment:im,uv_pars_vertex:rm,uv_vertex:nm,worldpos_vertex:am,background_vert:sm,background_frag:om,backgroundCube_vert:lm,backgroundCube_frag:cm,cube_vert:hm,cube_frag:um,depth_vert:dm,depth_frag:pm,distance_vert:fm,distance_frag:mm,equirect_vert:gm,equirect_frag:vm,linedashed_vert:_m,linedashed_frag:xm,meshbasic_vert:ym,meshbasic_frag:Mm,meshlambert_vert:Sm,meshlambert_frag:wm,meshmatcap_vert:bm,meshmatcap_frag:Tm,meshnormal_vert:Em,meshnormal_frag:Am,meshphong_vert:Rm,meshphong_frag:Cm,meshphysical_vert:Pm,meshphysical_frag:Dm,meshtoon_vert:Um,meshtoon_frag:Im,points_vert:Nm,points_frag:Lm,shadow_vert:Fm,shadow_frag:Om,sprite_vert:km,sprite_frag:Bm},ue={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ne}},envmap:{envMap:{value:null},envMapRotation:{value:new Ne},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ne}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ne}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ne},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ne},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ne},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ne}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ne}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ne}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new X},probesMax:{value:new X},probesResolution:{value:new X}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0},uvTransform:{value:new Ne}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ne},alphaMap:{value:null},alphaMapTransform:{value:new Ne},alphaTest:{value:0}}},fi={basic:{uniforms:Pt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:Pt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new We(0)},envMapIntensity:{value:1}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:Pt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:Pt([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:Pt([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new We(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:Pt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:Pt([ue.points,ue.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:Pt([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:Pt([ue.common,ue.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:Pt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:Pt([ue.sprite,ue.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ne},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ne}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distance:{uniforms:Pt([ue.common,ue.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distance_vert,fragmentShader:ke.distance_frag},shadow:{uniforms:Pt([ue.lights,ue.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};fi.physical={uniforms:Pt([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ne},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ne},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ne},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ne},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ne},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ne},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ne},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ne},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ne},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ne},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ne},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ne}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};const la={r:0,b:0,g:0},zm=new ot,Tc=new Ne;Tc.set(-1,0,0,0,1,0,0,0,1);function Hm(r,e,t,i,n,a){const s=new We(0);let o=n===!0?0:1,c,l,d=null,h=0,u=null;function p(M){let w=M.isScene===!0?M.background:null;if(w&&w.isTexture){const x=M.backgroundBlurriness>0;w=e.get(w,x)}return w}function g(M){let w=!1;const x=p(M);x===null?f(s,o):x&&x.isColor&&(f(x,1),w=!0);const S=r.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(r.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function v(M,w){const x=p(w);x&&(x.isCubeTexture||x.mapping===En)?(l===void 0&&(l=new ei(new ln(1,1,1),new di({name:"BackgroundCubeMaterial",uniforms:wr(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:It,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(zm.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Tc),l.material.toneMapped=He.getTransfer(x.colorSpace)!==$e,(d!==x||h!==x.version||u!==r.toneMapping)&&(l.material.needsUpdate=!0,d=x,h=x.version,u=r.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new ei(new xa(2,2),new di({name:"BackgroundMaterial",uniforms:wr(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=He.getTransfer(x.colorSpace)!==$e,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||h!==x.version||u!==r.toneMapping)&&(c.material.needsUpdate=!0,d=x,h=x.version,u=r.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function f(M,w){M.getRGB(la,_c(r)),t.buffers.color.setClear(la.r,la.g,la.b,w,a)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return s},setClearColor:function(M,w=1){s.set(M),o=w,f(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,f(s,o)},render:g,addToRenderList:v,dispose:m}}function Gm(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=u(null);let a=n,s=!1;function o(C,P,N,U,L){let F=!1;const I=h(C,U,N,P);a!==I&&(a=I,l(a.object)),F=p(C,U,N,L),F&&g(C,U,N,L),L!==null&&e.update(L,r.ELEMENT_ARRAY_BUFFER),(F||s)&&(s=!1,x(C,P,N,U),L!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(L).buffer))}function c(){return r.createVertexArray()}function l(C){return r.bindVertexArray(C)}function d(C){return r.deleteVertexArray(C)}function h(C,P,N,U){const L=U.wireframe===!0;let F=i[P.id];F===void 0&&(F={},i[P.id]=F);const I=C.isInstancedMesh===!0?C.id:0;let Z=F[I];Z===void 0&&(Z={},F[I]=Z);let H=Z[N.id];H===void 0&&(H={},Z[N.id]=H);let j=H[L];return j===void 0&&(j=u(c()),H[L]=j),j}function u(C){const P=[],N=[],U=[];for(let L=0;L<t;L++)P[L]=0,N[L]=0,U[L]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:N,attributeDivisors:U,object:C,attributes:{},index:null}}function p(C,P,N,U){const L=a.attributes,F=P.attributes;let I=0;const Z=N.getAttributes();for(const H in Z)if(Z[H].location>=0){const j=L[H];let Q=F[H];if(Q===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(Q=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(Q=C.instanceColor)),j===void 0||j.attribute!==Q||Q&&j.data!==Q.data)return!0;I++}return a.attributesNum!==I||a.index!==U}function g(C,P,N,U){const L={},F=P.attributes;let I=0;const Z=N.getAttributes();for(const H in Z)if(Z[H].location>=0){let j=F[H];j===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(j=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(j=C.instanceColor));const Q={};Q.attribute=j,j&&j.data&&(Q.data=j.data),L[H]=Q,I++}a.attributes=L,a.attributesNum=I,a.index=U}function v(){const C=a.newAttributes;for(let P=0,N=C.length;P<N;P++)C[P]=0}function f(C){m(C,0)}function m(C,P){const N=a.newAttributes,U=a.enabledAttributes,L=a.attributeDivisors;N[C]=1,U[C]===0&&(r.enableVertexAttribArray(C),U[C]=1),L[C]!==P&&(r.vertexAttribDivisor(C,P),L[C]=P)}function M(){const C=a.newAttributes,P=a.enabledAttributes;for(let N=0,U=P.length;N<U;N++)P[N]!==C[N]&&(r.disableVertexAttribArray(N),P[N]=0)}function w(C,P,N,U,L,F,I){I===!0?r.vertexAttribIPointer(C,P,N,L,F):r.vertexAttribPointer(C,P,N,U,L,F)}function x(C,P,N,U){v();const L=U.attributes,F=N.getAttributes(),I=P.defaultAttributeValues;for(const Z in F){const H=F[Z];if(H.location>=0){let j=L[Z];if(j===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&(j=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&(j=C.instanceColor)),j!==void 0){const Q=j.normalized,Me=j.itemSize,pe=e.get(j);if(pe===void 0)continue;const Le=pe.buffer,ie=pe.type,oe=pe.bytesPerElement,Y=ie===r.INT||ie===r.UNSIGNED_INT||j.gpuType===ts;if(j.isInterleavedBufferAttribute){const K=j.data,me=K.stride,Ce=j.offset;if(K.isInstancedInterleavedBuffer){for(let ge=0;ge<H.locationSize;ge++)m(H.location+ge,K.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ge=0;ge<H.locationSize;ge++)f(H.location+ge);r.bindBuffer(r.ARRAY_BUFFER,Le);for(let ge=0;ge<H.locationSize;ge++)w(H.location+ge,Me/H.locationSize,ie,Q,me*oe,(Ce+Me/H.locationSize*ge)*oe,Y)}else{if(j.isInstancedBufferAttribute){for(let K=0;K<H.locationSize;K++)m(H.location+K,j.meshPerAttribute);C.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=j.meshPerAttribute*j.count)}else for(let K=0;K<H.locationSize;K++)f(H.location+K);r.bindBuffer(r.ARRAY_BUFFER,Le);for(let K=0;K<H.locationSize;K++)w(H.location+K,Me/H.locationSize,ie,Q,Me*oe,Me/H.locationSize*K*oe,Y)}}else if(I!==void 0){const Q=I[Z];if(Q!==void 0)switch(Q.length){case 2:r.vertexAttrib2fv(H.location,Q);break;case 3:r.vertexAttrib3fv(H.location,Q);break;case 4:r.vertexAttrib4fv(H.location,Q);break;default:r.vertexAttrib1fv(H.location,Q)}}}}M()}function S(){R();for(const C in i){const P=i[C];for(const N in P){const U=P[N];for(const L in U){const F=U[L];for(const I in F)d(F[I].object),delete F[I];delete U[L]}}delete i[C]}}function E(C){if(i[C.id]===void 0)return;const P=i[C.id];for(const N in P){const U=P[N];for(const L in U){const F=U[L];for(const I in F)d(F[I].object),delete F[I];delete U[L]}}delete i[C.id]}function A(C){for(const P in i){const N=i[P];for(const U in N){const L=N[U];if(L[C.id]===void 0)continue;const F=L[C.id];for(const I in F)d(F[I].object),delete F[I];delete L[C.id]}}}function _(C){for(const P in i){const N=i[P],U=C.isInstancedMesh===!0?C.id:0,L=N[U];if(L!==void 0){for(const F in L){const I=L[F];for(const Z in I)d(I[Z].object),delete I[Z];delete L[F]}delete N[U],Object.keys(N).length===0&&delete i[P]}}}function R(){T(),s=!0,a!==n&&(a=n,l(a.object))}function T(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:R,resetDefaultState:T,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfObject:_,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:f,disableUnusedAttributes:M}}function Vm(r,e,t){let i;function n(c){i=c}function a(c,l){r.drawArrays(i,c,l),t.update(l,i,1)}function s(c,l,d){d!==0&&(r.drawArraysInstanced(i,c,l,d),t.update(l,i,d))}function o(c,l,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,d);let h=0;for(let u=0;u<d;u++)h+=l[u];t.update(h,i,1)}this.setMode=n,this.render=a,this.renderInstances=s,this.renderMultiDraw=o}function Wm(r,e,t,i){let n;function a(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(A){return!(A!==Yt&&i.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const _=A===hi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Ht&&A!==ci&&!_&&i.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function c(A){if(A==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const d=c(l);d!==l&&(De("WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const h=t.logarithmicDepthBuffer===!0,u=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&u===!1&&De("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const p=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_TEXTURE_SIZE),f=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),M=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),w=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),S=r.getParameter(r.MAX_SAMPLES),E=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:s,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:h,reversedDepthBuffer:u,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:f,maxAttributes:m,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:x,maxSamples:S,samples:E}}function Xm(r){const e=this;let t=null,i=0,n=!1,a=!1;const s=new ki,o=new Ne,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(h,u){const p=h.length!==0||u||i!==0||n;return n=u,i=h.length,p},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(h,u){t=d(h,u,0)},this.setState=function(h,u,p){const g=h.clippingPlanes,v=h.clipIntersection,f=h.clipShadows,m=r.get(h);if(!n||g===null||g.length===0||a&&!f)a?d(null):l();else{const M=a?0:i,w=M*4;let x=m.clippingState||null;c.value=x,x=d(g,u,w,p);for(let S=0;S!==w;++S)x[S]=t[S];m.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(h,u,p,g){const v=h!==null?h.length:0;let f=null;if(v!==0){if(f=c.value,g!==!0||f===null){const m=p+v*4,M=u.matrixWorldInverse;o.getNormalMatrix(M),(f===null||f.length<m)&&(f=new Float32Array(m));for(let w=0,x=p;w!==v;++w,x+=4)s.copy(h[w]).applyMatrix4(M,o),s.normal.toArray(f,x),f[x+3]=s.constant}c.value=f,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,f}}const Er=4,jm=6,qm=20,Ym=256,nn=new Sc,Ec=new We;let po=null,fo=0,mo=0,go=!1;const $m=new X,Qi=new X;class Ac{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,n=100,a={}){const{size:s=256,position:o=$m}=a;po=this._renderer.getRenderTarget(),fo=this._renderer.getActiveCubeFace(),mo=this._renderer.getActiveMipmapLevel(),go=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,n,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Cc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(po,fo,mo),this._renderer.xr.enabled=go,e.scissorTest=!1,Ar(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Xi||e.mapping===cr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),po=this._renderer.getRenderTarget(),fo=this._renderer.getActiveCubeFace(),mo=this._renderer.getActiveMipmapLevel(),go=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:xt,minFilter:xt,generateMipmaps:!1,type:hi,format:Yt,colorSpace:Xr,depthBuffer:!1},n=Rc(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Rc(e,t,i);const{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Zm(a)),this._blurMaterial=Km(a,e,t),this._ggxMaterial=Jm(a,e,t)}return n}_compileMaterial(e){const t=new ei(new Dt,e);this._renderer.compile(t,nn)}_sceneToCubeUV(e,t,i,n,a){const s=new Wt(90,1,t,i),o=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],l=this._renderer,d=l.autoClear,h=l.toneMapping;l.getClearColor(Ec),l.toneMapping=oi,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(n),l.clearDepth(),l.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ei(new ln,new ac({name:"PMREM.Background",side:It,depthWrite:!1,depthTest:!1})));const u=this._backgroundBox,p=u.material;let g=!1;const v=e.background;v?v.isColor&&(p.color.copy(v),e.background=null,g=!0):(p.color.copy(Ec),g=!0);for(let f=0;f<6;f++){const m=f%3;m===0?(s.up.set(0,o[f],0),s.position.set(a.x,a.y,a.z),s.lookAt(a.x+c[f],a.y,a.z)):m===1?(s.up.set(0,0,o[f]),s.position.set(a.x,a.y,a.z),s.lookAt(a.x,a.y+c[f],a.z)):(s.up.set(0,o[f],0),s.position.set(a.x,a.y,a.z),s.lookAt(a.x,a.y,a.z+c[f]));const M=this._cubeSize;Ar(n,m*M,f>2?M:0,M,M),l.setRenderTarget(n),g&&l.render(u,s),l.render(e,s)}l.toneMapping=h,l.autoClear=d,e.background=v}_textureToCubeUV(e,t){const i=this._renderer,n=e.mapping===Xi||e.mapping===cr;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Cc());const a=n?this._cubemapMaterial:this._equirectMaterial,s=this._lodMeshes[0];s.material=a;const o=a.uniforms;o.envMap.value=e;const c=this._cubeSize;Ar(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(s,nn)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const n=this._lodMeshes.length;for(let a=1;a<n;a++)this._applyGGXFilter(e,a-1,a);t.autoClear=i}_applyGGXFilter(e,t,i){const n=this._renderer,a=this._pingPongRenderTarget,s=this._ggxMaterial,o=this._lodMeshes[i];o.material=s;const c=s.uniforms,l=i/(this._lodMeshes.length-1),d=t/(this._lodMeshes.length-1),h=Math.sqrt(l*l-d*d),u=l*1.25,p=h*u,{_lodMax:g}=this,v=this._sizeLods[i],f=3*v*(i>g-Er?i-g+Er:0),m=4*(this._cubeSize-v);c.envMap.value=e.texture,c.roughness.value=p,c.mipInt.value=g-t,Ar(a,f,m,3*v,2*v),n.setRenderTarget(a),n.render(o,nn),c.envMap.value=a.texture,c.roughness.value=0,c.mipInt.value=g-i,Ar(e,f,m,3*v,2*v),n.setRenderTarget(e),n.render(o,nn)}_blur(e,t,i,n){const a=this._pingPongRenderTarget,s=Math.min(n,Math.PI)/Math.SQRT2;this._blurPass(e,a,t,i,s),this._blurPass(a,e,i,i,s)}_blurPass(e,t,i,n,a){const s=this._renderer,o=this._blurMaterial,c=this._lodMeshes[n];c.material=o;const l=o.uniforms;l.envMap.value=e.texture,l.sigma.value=a,l.mipInt.value=this._lodMax-i;const d=this._sizeLods[n],h=3*d*(n>this._lodMax-Er?n-this._lodMax+Er:0),u=4*(this._cubeSize-d);Ar(t,h,u,3*d,2*d),s.setRenderTarget(t),s.render(c,nn)}}function Zm(r){const e=[],t=[];let i=r;const n=r-Er+1+jm;for(let a=0;a<n;a++){const s=Math.pow(2,i);e.push(s);const o=1/(s-2),c=-o,l=1+o,d=[c,c,l,c,l,l,c,c,l,l,c,l],h=6,u=6,p=3,g=new Float32Array(p*u*h),v=new Float32Array(p*u*h);for(let m=0;m<h;m++){const M=m%3*2/3-1,w=m>2?0:-1,x=[M,w,0,M+2/3,w,0,M+2/3,w+1,0,M,w,0,M+2/3,w+1,0,M,w+1,0];g.set(x,p*u*m);for(let S=0;S<u;S++){const E=d[S*2]*2-1,A=d[S*2+1]*2-1;m===0?Qi.set(1,A,E):m===1?Qi.set(-E,1,-A):m===2?Qi.set(-E,A,1):m===3?Qi.set(-1,A,-E):m===4?Qi.set(-E,-1,A):Qi.set(E,A,-1),Qi.toArray(v,(m*u+S)*p)}}const f=new Dt;f.setAttribute("position",new nt(g,p)),f.setAttribute("outputDirection",new nt(v,p)),t.push(new ei(f,null)),i>Er&&i--}return{lodMeshes:t,sizeLods:e}}function Rc(r,e,t){const i=new $t(r,e,t);return i.texture.mapping=En,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ar(r,e,t,i,n){r.viewport.set(e,t,i,n),r.scissor.set(e,t,i,n)}function Jm(r,e,t){return new di({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Ym,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ca(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float roughness;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359

			// Van der Corput radical inverse
			float radicalInverse_VdC(uint bits) {
				bits = (bits << 16u) | (bits >> 16u);
				bits = ((bits & 0x55555555u) << 1u) | ((bits & 0xAAAAAAAAu) >> 1u);
				bits = ((bits & 0x33333333u) << 2u) | ((bits & 0xCCCCCCCCu) >> 2u);
				bits = ((bits & 0x0F0F0F0Fu) << 4u) | ((bits & 0xF0F0F0F0u) >> 4u);
				bits = ((bits & 0x00FF00FFu) << 8u) | ((bits & 0xFF00FF00u) >> 8u);
				return float(bits) * 2.3283064365386963e-10; // / 0x100000000
			}

			// Hammersley sequence
			vec2 hammersley(uint i, uint N) {
				return vec2(float(i) / float(N), radicalInverse_VdC(i));
			}

			// GGX VNDF importance sampling (Eric Heitz 2018)
			// "Sampling the GGX Distribution of Visible Normals"
			// https://jcgt.org/published/0007/04/01/
			vec3 importanceSampleGGX_VNDF(vec2 Xi, vec3 V, float roughness) {
				float alpha = roughness * roughness;

				// Section 4.1: Orthonormal basis
				vec3 T1 = vec3(1.0, 0.0, 0.0);
				vec3 T2 = cross(V, T1);

				// Section 4.2: Parameterization of projected area
				float r = sqrt(Xi.x);
				float phi = 2.0 * PI * Xi.y;
				float t1 = r * cos(phi);
				float t2 = r * sin(phi);
				float s = 0.5 * (1.0 + V.z);
				t2 = (1.0 - s) * sqrt(1.0 - t1 * t1) + s * t2;

				// Section 4.3: Reprojection onto hemisphere
				vec3 Nh = t1 * T1 + t2 * T2 + sqrt(max(0.0, 1.0 - t1 * t1 - t2 * t2)) * V;

				// Section 3.4: Transform back to ellipsoid configuration
				return normalize(vec3(alpha * Nh.x, alpha * Nh.y, max(0.0, Nh.z)));
			}

			void main() {
				vec3 N = normalize(vOutputDirection);
				vec3 V = N; // Assume view direction equals normal for pre-filtering

				vec3 prefilteredColor = vec3(0.0);
				float totalWeight = 0.0;

				// For very low roughness, just sample the environment directly
				if (roughness < 0.001) {
					gl_FragColor = vec4(bilinearCubeUV(envMap, N, mipInt), 1.0);
					return;
				}

				// Tangent space basis for VNDF sampling
				vec3 up = abs(N.z) < 0.999 ? vec3(0.0, 0.0, 1.0) : vec3(1.0, 0.0, 0.0);
				vec3 tangent = normalize(cross(up, N));
				vec3 bitangent = cross(N, tangent);

				for(uint i = 0u; i < uint(GGX_SAMPLES); i++) {
					vec2 Xi = hammersley(i, uint(GGX_SAMPLES));

					// For PMREM, V = N, so in tangent space V is always (0, 0, 1)
					vec3 H_tangent = importanceSampleGGX_VNDF(Xi, vec3(0.0, 0.0, 1.0), roughness);

					// Transform H back to world space
					vec3 H = normalize(tangent * H_tangent.x + bitangent * H_tangent.y + N * H_tangent.z);
					vec3 L = normalize(2.0 * dot(V, H) * H - V);

					float NdotL = max(dot(N, L), 0.0);

					if(NdotL > 0.0) {
						// Sample environment at fixed mip level
						// VNDF importance sampling handles the distribution filtering
						vec3 sampleColor = bilinearCubeUV(envMap, L, mipInt);

						// Weight by NdotL for the split-sum approximation
						// VNDF PDF naturally accounts for the visible microfacet distribution
						prefilteredColor += sampleColor * NdotL;
						totalWeight += NdotL;
					}
				}

				if (totalWeight > 0.0) {
					prefilteredColor = prefilteredColor / totalWeight;
				}

				gl_FragColor = vec4(prefilteredColor, 1.0);
			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Km(r,e,t){return new di({name:"SphericalGaussianBlur",defines:{SAMPLES:qm,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:ca(),fragmentShader:`

			precision highp float;
			precision highp int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform float sigma;
			uniform float mipInt;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			#define PI 3.14159265359
			#define GOLDEN_ANGLE 2.39996322973

			void main() {

				if ( sigma == 0.0 ) {

					gl_FragColor = vec4( bilinearCubeUV( envMap, vOutputDirection, mipInt ), 1.0 );
					return;

				}

				vec3 outputDirection = normalize( vOutputDirection );

				vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, outputDirection ) );
				vec3 bitangent = cross( outputDirection, tangent );

				// Truncate the kernel at three standard deviations or at the antipode.
				float thetaMax = min( 3.0 * sigma, PI );
				float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

				vec3 accumColor = vec3( 0.0 );
				float accumWeight = 0.0;

				for ( int i = 0; i < SAMPLES; i ++ ) {

					// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
					float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
					float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
					float phi = float( i ) * GOLDEN_ANGLE;

					vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
					vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

					// Correct the planar sample density to solid angle.
					float weight = sin( theta ) / theta;

					accumColor += weight * bilinearCubeUV( envMap, sampleDirection, mipInt );
					accumWeight += weight;

				}

				gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Cc(){return new di({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ca(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Pc(){return new di({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ca(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function ca(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class Dc extends $t{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new fc(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},n=new ln(5,5,5),a=new di({name:"CubemapFromEquirect",uniforms:wr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:It,blending:vi});a.uniforms.tEquirect.value=t;const s=new ei(n,a),o=t.minFilter;return t.minFilter===xi&&(t.minFilter=xt),new tp(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){const a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,n);e.setRenderTarget(a)}}function Qm(r){let e=new WeakMap,t=new WeakMap,i=null;function n(u,p=!1){return u==null?null:p?s(u):a(u)}function a(u){if(u&&u.isTexture){const p=u.mapping;if(p===Za||p===Ja)if(e.has(u)){const g=e.get(u).texture;return o(g,u.mapping)}else{const g=u.image;if(g&&g.height>0){const v=new Dc(g.height);return v.fromEquirectangularTexture(r,u),e.set(u,v),u.addEventListener("dispose",l),o(v.texture,u.mapping)}else return null}}return u}function s(u){if(u&&u.isTexture){const p=u.mapping,g=p===Za||p===Ja,v=p===Xi||p===cr;if(g||v){let f=t.get(u);const m=f!==void 0?f.texture.pmremVersion:0;if(u.isRenderTargetTexture&&u.pmremVersion!==m)return i===null&&(i=new Ac(r)),f=g?i.fromEquirectangular(u,f):i.fromCubemap(u,f),f.texture.pmremVersion=u.pmremVersion,t.set(u,f),f.texture;if(f!==void 0)return f.texture;{const M=u.image;return g&&M&&M.height>0||v&&M&&c(M)?(i===null&&(i=new Ac(r)),f=g?i.fromEquirectangular(u):i.fromCubemap(u),f.texture.pmremVersion=u.pmremVersion,t.set(u,f),u.addEventListener("dispose",d),f.texture):null}}}return u}function o(u,p){return p===Za?u.mapping=Xi:p===Ja&&(u.mapping=cr),u}function c(u){let p=0;const g=6;for(let v=0;v<g;v++)u[v]!==void 0&&p++;return p===g}function l(u){const p=u.target;p.removeEventListener("dispose",l);const g=e.get(p);g!==void 0&&(e.delete(p),g.dispose())}function d(u){const p=u.target;p.removeEventListener("dispose",d);const g=t.get(p);g!==void 0&&(t.delete(p),g.dispose())}function h(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:h}}function eg(r){const e={};function t(i){if(e[i]!==void 0)return e[i];const n=r.getExtension(i);return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const n=t(i);return n===null&&hr("WebGLRenderer: "+i+" extension not supported."),n}}}function tg(r,e,t,i){const n={},a=new WeakMap;function s(h){const u=h.target;u.index!==null&&e.remove(u.index);for(const g in u.attributes)e.remove(u.attributes[g]);u.removeEventListener("dispose",s),delete n[u.id];const p=a.get(u);p&&(e.remove(p),a.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,t.memory.geometries--}function o(h,u){return n[u.id]===!0||(u.addEventListener("dispose",s),n[u.id]=!0,t.memory.geometries++),u}function c(h){const u=h.attributes;for(const p in u)e.update(u[p],r.ARRAY_BUFFER)}function l(h){const u=[],p=h.index,g=h.attributes.position;let v=0;if(g===void 0)return;if(p!==null){const M=p.array;v=p.version;for(let w=0,x=M.length;w<x;w+=3){const S=M[w+0],E=M[w+1],A=M[w+2];u.push(S,E,E,A,A,S)}}else{const M=g.array;v=g.version;for(let w=0,x=M.length/3-1;w<x;w+=3){const S=w+0,E=w+1,A=w+2;u.push(S,E,E,A,A,S)}}const f=new(g.count>=65535?rc:ic)(u,1);f.version=v;const m=a.get(h);m&&e.remove(m),a.set(h,f)}function d(h){const u=a.get(h);if(u){const p=h.index;p!==null&&u.version<p.version&&l(h)}else l(h);return a.get(h)}return{get:o,update:c,getWireframeAttribute:d}}function ig(r,e,t){let i;function n(h){i=h}let a,s;function o(h){a=h.type,s=h.bytesPerElement}function c(h,u){r.drawElements(i,u,a,h*s),t.update(u,i,1)}function l(h,u,p){p!==0&&(r.drawElementsInstanced(i,u,a,h*s,p),t.update(u,i,p))}function d(h,u,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,u,0,a,h,0,p);let g=0;for(let v=0;v<p;v++)g+=u[v];t.update(g,i,1)}this.setMode=n,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d}function rg(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,s,o){switch(t.calls++,s){case r.TRIANGLES:t.triangles+=o*(a/3);break;case r.LINES:t.lines+=o*(a/2);break;case r.LINE_STRIP:t.lines+=o*(a-1);break;case r.LINE_LOOP:t.lines+=o*a;break;case r.POINTS:t.points+=o*a;break;default:Xe("WebGLInfo: Unknown draw mode:",s);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function ng(r,e,t){const i=new WeakMap,n=new it;function a(s,o,c){const l=s.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,h=d!==void 0?d.length:0;let u=i.get(o);if(u===void 0||u.count!==h){let p=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",p)};u!==void 0&&u.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,f=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],w=o.morphAttributes.color||[];let x=0;g===!0&&(x=1),v===!0&&(x=2),f===!0&&(x=3);let S=o.attributes.position.count*x,E=1;S>e.maxTextureSize&&(E=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const A=new Float32Array(S*E*4*h),_=new Xl(A,S,E,h);_.type=ci,_.needsUpdate=!0;const R=x*4;for(let T=0;T<h;T++){const C=m[T],P=M[T],N=w[T],U=S*E*4*T;for(let L=0;L<C.count;L++){const F=L*R;g===!0&&(n.fromBufferAttribute(C,L),A[U+F+0]=n.x,A[U+F+1]=n.y,A[U+F+2]=n.z,A[U+F+3]=0),v===!0&&(n.fromBufferAttribute(P,L),A[U+F+4]=n.x,A[U+F+5]=n.y,A[U+F+6]=n.z,A[U+F+7]=0),f===!0&&(n.fromBufferAttribute(N,L),A[U+F+8]=n.x,A[U+F+9]=n.y,A[U+F+10]=n.z,A[U+F+11]=N.itemSize===4?n.w:1)}}u={count:h,texture:_,size:new Ge(S,E)},i.set(o,u),o.addEventListener("dispose",p)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",s.morphTexture,t);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];const g=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(r,"morphTargetBaseInfluence",g),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",u.texture,t),c.getUniforms().setValue(r,"morphTargetsTextureSize",u.size)}return{update:a}}function ag(r,e,t,i,n){let a=new WeakMap;function s(l){const d=n.render.frame,h=l.geometry,u=e.get(l,h);if(a.get(u)!==d&&(e.update(u),a.set(u,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),a.get(l)!==d&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),a.set(l,d))),l.isSkinnedMesh){const p=l.skeleton;a.get(p)!==d&&(p.update(),a.set(p,d))}return u}function o(){a=new WeakMap}function c(l){const d=l.target;d.removeEventListener("dispose",c),i.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:s,dispose:o}}const sg={[wl]:"LINEAR_TONE_MAPPING",[bl]:"REINHARD_TONE_MAPPING",[Tl]:"CINEON_TONE_MAPPING",[El]:"ACES_FILMIC_TONE_MAPPING",[Rl]:"AGX_TONE_MAPPING",[Cl]:"NEUTRAL_TONE_MAPPING",[Al]:"CUSTOM_TONE_MAPPING"};function og(r,e,t,i,n,a){const s=new $t(e,t,{type:r,depthBuffer:n,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null;const l=new Dt;l.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new Qt([0,2,0,0,2,0],2));const d=new uo({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),h=new ei(l,d),u=new Sc(-1,1,1,-1,0,1);let p=null,g=null,v=!1,f,m=null,M=[],w=!1;this.setSize=function(x,S){s.setSize(x,S),o!==null&&o.setSize(x,S),c!==null&&c.setSize(x,S);for(let E=0;E<M.length;E++){const A=M[E];A.setSize&&A.setSize(x,S)}},this.setEffects=function(x){M=x,w=M.length>0&&M[0].isRenderPass===!0;const S=s.width,E=s.height;M.length>0&&o===null&&(o=new $t(S,E,{type:hi,depthBuffer:!1,stencilBuffer:!1}),c=new $t(S,E,{type:hi,depthBuffer:!1,stencilBuffer:!1}));for(let A=0;A<M.length;A++){const _=M[A];_.setSize&&_.setSize(S,E)}},this.begin=function(x,S){if(v||x.toneMapping===oi&&M.length===0)return!1;if(m=S,S!==null){const E=S.width,A=S.height;(s.width!==E||s.height!==A)&&this.setSize(E,A)}return w===!1&&x.setRenderTarget(s),f=x.toneMapping,x.toneMapping=oi,!0},this.hasRenderPass=function(){return w},this.end=function(x,S){x.toneMapping=f,v=!0;let E=s,A=o;for(let _=0;_<M.length;_++){const R=M[_];R.enabled!==!1&&(R.render(x,A,E,S),R.needsSwap!==!1&&(E=A,A=A===o?c:o))}if(p!==x.outputColorSpace||g!==x.toneMapping){p=x.outputColorSpace,g=x.toneMapping,d.defines={},He.getTransfer(p)===$e&&(d.defines.SRGB_TRANSFER="");const _=sg[g];_&&(d.defines[_]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=E.texture,x.setRenderTarget(m),x.render(h,u),m=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l.dispose(),d.dispose()}}const Uc=new Rt,vo=new rn(1,1),Ic=new Xl,Nc=new Ad,Lc=new fc,Fc=[],Oc=[],kc=new Float32Array(16),Bc=new Float32Array(9),zc=new Float32Array(4);function Rr(r,e,t){const i=r[0];if(i<=0||i>0)return r;const n=e*t;let a=Fc[n];if(a===void 0&&(a=new Float32Array(n),Fc[n]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,r[s].toArray(a,o)}return a}function mt(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function gt(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function ha(r,e){let t=Oc[e];t===void 0&&(t=new Int32Array(e),Oc[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function lg(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function cg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;r.uniform2fv(this.addr,e),gt(t,e)}}function hg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mt(t,e))return;r.uniform3fv(this.addr,e),gt(t,e)}}function ug(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;r.uniform4fv(this.addr,e),gt(t,e)}}function dg(r,e){const t=this.cache,i=e.elements;if(i===void 0){if(mt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,i))return;zc.set(i),r.uniformMatrix2fv(this.addr,!1,zc),gt(t,i)}}function pg(r,e){const t=this.cache,i=e.elements;if(i===void 0){if(mt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,i))return;Bc.set(i),r.uniformMatrix3fv(this.addr,!1,Bc),gt(t,i)}}function fg(r,e){const t=this.cache,i=e.elements;if(i===void 0){if(mt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,i))return;kc.set(i),r.uniformMatrix4fv(this.addr,!1,kc),gt(t,i)}}function mg(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function gg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;r.uniform2iv(this.addr,e),gt(t,e)}}function vg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mt(t,e))return;r.uniform3iv(this.addr,e),gt(t,e)}}function _g(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;r.uniform4iv(this.addr,e),gt(t,e)}}function xg(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function yg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;r.uniform2uiv(this.addr,e),gt(t,e)}}function Mg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mt(t,e))return;r.uniform3uiv(this.addr,e),gt(t,e)}}function Sg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;r.uniform4uiv(this.addr,e),gt(t,e)}}function wg(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let a;this.type===r.SAMPLER_2D_SHADOW?(vo.compareFunction=t.isReversedDepthBuffer()?Bs:ks,a=vo):a=Uc,t.setTexture2D(e||a,n)}function bg(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||Nc,n)}function Tg(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||Lc,n)}function Eg(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||Ic,n)}function Ag(r){switch(r){case 5126:return lg;case 35664:return cg;case 35665:return hg;case 35666:return ug;case 35674:return dg;case 35675:return pg;case 35676:return fg;case 5124:case 35670:return mg;case 35667:case 35671:return gg;case 35668:case 35672:return vg;case 35669:case 35673:return _g;case 5125:return xg;case 36294:return yg;case 36295:return Mg;case 36296:return Sg;case 35678:case 36198:case 36298:case 36306:case 35682:return wg;case 35679:case 36299:case 36307:return bg;case 35680:case 36300:case 36308:case 36293:return Tg;case 36289:case 36303:case 36311:case 36292:return Eg}}function Rg(r,e){r.uniform1fv(this.addr,e)}function Cg(r,e){const t=Rr(e,this.size,2);r.uniform2fv(this.addr,t)}function Pg(r,e){const t=Rr(e,this.size,3);r.uniform3fv(this.addr,t)}function Dg(r,e){const t=Rr(e,this.size,4);r.uniform4fv(this.addr,t)}function Ug(r,e){const t=Rr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Ig(r,e){const t=Rr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Ng(r,e){const t=Rr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Lg(r,e){r.uniform1iv(this.addr,e)}function Fg(r,e){r.uniform2iv(this.addr,e)}function Og(r,e){r.uniform3iv(this.addr,e)}function kg(r,e){r.uniform4iv(this.addr,e)}function Bg(r,e){r.uniform1uiv(this.addr,e)}function zg(r,e){r.uniform2uiv(this.addr,e)}function Hg(r,e){r.uniform3uiv(this.addr,e)}function Gg(r,e){r.uniform4uiv(this.addr,e)}function Vg(r,e,t){const i=this.cache,n=e.length,a=ha(t,n);mt(i,a)||(r.uniform1iv(this.addr,a),gt(i,a));let s;this.type===r.SAMPLER_2D_SHADOW?s=vo:s=Uc;for(let o=0;o!==n;++o)t.setTexture2D(e[o]||s,a[o])}function Wg(r,e,t){const i=this.cache,n=e.length,a=ha(t,n);mt(i,a)||(r.uniform1iv(this.addr,a),gt(i,a));for(let s=0;s!==n;++s)t.setTexture3D(e[s]||Nc,a[s])}function Xg(r,e,t){const i=this.cache,n=e.length,a=ha(t,n);mt(i,a)||(r.uniform1iv(this.addr,a),gt(i,a));for(let s=0;s!==n;++s)t.setTextureCube(e[s]||Lc,a[s])}function jg(r,e,t){const i=this.cache,n=e.length,a=ha(t,n);mt(i,a)||(r.uniform1iv(this.addr,a),gt(i,a));for(let s=0;s!==n;++s)t.setTexture2DArray(e[s]||Ic,a[s])}function qg(r){switch(r){case 5126:return Rg;case 35664:return Cg;case 35665:return Pg;case 35666:return Dg;case 35674:return Ug;case 35675:return Ig;case 35676:return Ng;case 5124:case 35670:return Lg;case 35667:case 35671:return Fg;case 35668:case 35672:return Og;case 35669:case 35673:return kg;case 5125:return Bg;case 36294:return zg;case 36295:return Hg;case 36296:return Gg;case 35678:case 36198:case 36298:case 36306:case 35682:return Vg;case 35679:case 36299:case 36307:return Wg;case 35680:case 36300:case 36308:case 36293:return Xg;case 36289:case 36303:case 36311:case 36292:return jg}}class Yg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Ag(t.type)}}class $g{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=qg(t.type)}}class Zg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const n=this.seq;for(let a=0,s=n.length;a!==s;++a){const o=n[a];o.setValue(e,t[o.id],i)}}}const _o=/(\w+)(\])?(\[|\.)?/g;function Hc(r,e){r.seq.push(e),r.map[e.id]=e}function Jg(r,e,t){const i=r.name,n=i.length;for(_o.lastIndex=0;;){const a=_o.exec(i),s=_o.lastIndex;let o=a[1];const c=a[2]==="]",l=a[3];if(c&&(o=o|0),l===void 0||l==="["&&s+2===n){Hc(t,l===void 0?new Yg(o,r,e):new $g(o,r,e));break}else{let d=t.map[o];d===void 0&&(d=new Zg(o),Hc(t,d)),t=d}}}class ua{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const o=e.getActiveUniform(t,s),c=e.getUniformLocation(t,o.name);Jg(o,c,this)}const n=[],a=[];for(const s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(s):a.push(s);n.length>0&&(this.seq=n.concat(a))}setValue(e,t,i,n){const a=this.map[t];a!==void 0&&a.setValue(e,i,n)}setOptional(e,t,i){const n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let a=0,s=t.length;a!==s;++a){const o=t[a],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,n)}}static seqWithValue(e,t){const i=[];for(let n=0,a=e.length;n!==a;++n){const s=e[n];s.id in t&&i.push(s)}return i}}function Gc(r,e,t){const i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}const Kg=37297;let Qg=0;function e0(r,e){const t=r.split(`
`),i=[],n=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=n;s<a;s++){const o=s+1;i.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return i.join(`
`)}const Vc=new Ne;function t0(r){He._getMatrix(Vc,He.workingColorSpace,r);const e=`mat3( ${Vc.elements.map(t=>t.toFixed(4))} )`;switch(He.getTransfer(r)){case Nn:return[e,"LinearTransferOETF"];case $e:return[e,"sRGBTransferOETF"];default:return De("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Wc(r,e,t){const i=r.getShaderParameter(e,r.COMPILE_STATUS),n=(r.getShaderInfoLog(e)||"").trim();if(i&&n==="")return"";const a=/ERROR: 0:(\d+)/.exec(n);if(a){const s=parseInt(a[1]);return t.toUpperCase()+`

`+n+`

`+e0(r.getShaderSource(e),s)}else return n}function i0(r,e){const t=t0(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const r0={[wl]:"Linear",[bl]:"Reinhard",[Tl]:"Cineon",[El]:"ACESFilmic",[Rl]:"AgX",[Cl]:"Neutral",[Al]:"Custom"};function n0(r,e){const t=r0[e];return t===void 0?(De("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const da=new X;function a0(){He.getLuminanceCoefficients(da);const r=da.x.toFixed(4),e=da.y.toFixed(4),t=da.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function s0(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(an).join(`
`)}function o0(r){const e=[];for(const t in r){const i=r[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function l0(r,e){const t={},i=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const a=r.getActiveAttrib(e,n),s=a.name;let o=1;a.type===r.FLOAT_MAT2&&(o=2),a.type===r.FLOAT_MAT3&&(o=3),a.type===r.FLOAT_MAT4&&(o=4),t[s]={type:a.type,location:r.getAttribLocation(e,s),locationSize:o}}return t}function an(r){return r!==""}function Xc(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function jc(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const c0=/^[ \t]*#include +<([\w\d./]+)>/gm;function xo(r){return r.replace(c0,u0)}const h0=new Map;function u0(r,e){let t=ke[e];if(t===void 0){const i=h0.get(e);if(i!==void 0)t=ke[i],De('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return xo(t)}const d0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function qc(r){return r.replace(d0,p0)}function p0(r,e,t,i){let n="";for(let a=parseInt(e);a<parseInt(t);a++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return n}function Yc(r){let e=`precision ${r.precision} float;
	precision ${r.precision} int;
	precision ${r.precision} sampler2D;
	precision ${r.precision} samplerCube;
	precision ${r.precision} sampler3D;
	precision ${r.precision} sampler2DArray;
	precision ${r.precision} sampler2DShadow;
	precision ${r.precision} samplerCubeShadow;
	precision ${r.precision} sampler2DArrayShadow;
	precision ${r.precision} isampler2D;
	precision ${r.precision} isampler3D;
	precision ${r.precision} isamplerCube;
	precision ${r.precision} isampler2DArray;
	precision ${r.precision} usampler2D;
	precision ${r.precision} usampler3D;
	precision ${r.precision} usamplerCube;
	precision ${r.precision} usampler2DArray;
	`;return r.precision==="highp"?e+=`
#define HIGH_PRECISION`:r.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:r.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const f0={[Tn]:"SHADOWMAP_TYPE_PCF",[Br]:"SHADOWMAP_TYPE_VSM"};function m0(r){return f0[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const g0={[Xi]:"ENVMAP_TYPE_CUBE",[cr]:"ENVMAP_TYPE_CUBE",[En]:"ENVMAP_TYPE_CUBE_UV"};function v0(r){return r.envMap===!1?"ENVMAP_TYPE_CUBE":g0[r.envMapMode]||"ENVMAP_TYPE_CUBE"}const _0={[cr]:"ENVMAP_MODE_REFRACTION"};function x0(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":_0[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}const y0={[Sl]:"ENVMAP_BLENDING_MULTIPLY",[id]:"ENVMAP_BLENDING_MIX",[rd]:"ENVMAP_BLENDING_ADD"};function M0(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":y0[r.combine]||"ENVMAP_BLENDING_NONE"}function S0(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function w0(r,e,t,i){const n=r.getContext(),a=t.defines;let s=t.vertexShader,o=t.fragmentShader;const c=m0(t),l=v0(t),d=x0(t),h=M0(t),u=S0(t),p=s0(t),g=o0(a),v=n.createProgram();let f,m,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(an).join(`
`),f.length>0&&(f+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(an).join(`
`),m.length>0&&(m+=`
`)):(f=[Yc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(an).join(`
`),m=[Yc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+h:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==oi?"#define TONE_MAPPING":"",t.toneMapping!==oi?ke.tonemapping_pars_fragment:"",t.toneMapping!==oi?n0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,i0("linearToOutputTexel",t.outputColorSpace),a0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(an).join(`
`)),s=xo(s),s=Xc(s,t),s=jc(s,t),o=xo(o),o=Xc(o,t),o=jc(o,t),s=qc(s),o=qc(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,m=["#define varying in",t.glslVersion===Ln?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ln?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const w=M+f+s,x=M+m+o,S=Gc(n,n.VERTEX_SHADER,w),E=Gc(n,n.FRAGMENT_SHADER,x);n.attachShader(v,S),n.attachShader(v,E),t.index0AttributeName!==void 0?n.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v);function A(C){if(r.debug.checkShaderErrors){const P=n.getProgramInfoLog(v)||"",N=n.getShaderInfoLog(S)||"",U=n.getShaderInfoLog(E)||"",L=P.trim(),F=N.trim(),I=U.trim();let Z=!0,H=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(Z=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,v,S,E);else{const j=Wc(n,S,"vertex"),Q=Wc(n,E,"fragment");Xe("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+L+`
`+j+`
`+Q)}else L!==""?De("WebGLProgram: Program Info Log:",L):(F===""||I==="")&&(H=!1);H&&(C.diagnostics={runnable:Z,programLog:L,vertexShader:{log:F,prefix:f},fragmentShader:{log:I,prefix:m}})}n.deleteShader(S),n.deleteShader(E),_=new ua(n,v),R=l0(n,v)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let R;this.getAttributes=function(){return R===void 0&&A(this),R};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=n.getProgramParameter(v,Kg)),T},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Qg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=E,this}let b0=0;class T0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new E0(e),t.set(e,i)),i}}class E0{constructor(e){this.id=b0++,this.code=e,this.usedTimes=0}}function A0(r){return r===qi||r===Un||r===In}function R0(r,e,t,i,n,a){const s=new Yl,o=new T0,c=new Set,l=[],d=new Map,h=i.logarithmicDepthBuffer;let u=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return c.add(_),_===0?"uv":`uv${_}`}function v(_,R,T,C,P,N){const U=C.fog,L=P.geometry,F=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,I=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,Z=e.get(_.envMap||F,I),H=Z&&Z.mapping===En?Z.image.height:null,j=p[_.type];_.precision!==null&&(u=i.getMaxPrecision(_.precision),u!==_.precision&&De("WebGLProgram.getParameters:",_.precision,"not supported, using",u,"instead."));const Q=L.morphAttributes.position||L.morphAttributes.normal||L.morphAttributes.color,Me=Q!==void 0?Q.length:0;let pe=0;L.morphAttributes.position!==void 0&&(pe=1),L.morphAttributes.normal!==void 0&&(pe=2),L.morphAttributes.color!==void 0&&(pe=3);let Le,ie,oe,Y;if(j){const ft=fi[j];Le=ft.vertexShader,ie=ft.fragmentShader}else{Le=_.vertexShader,ie=_.fragmentShader;const ft=o.getVertexShaderStage(_),qe=o.getFragmentShaderStage(_);o.update(_,ft,qe),oe=ft.id,Y=qe.id}const K=r.getRenderTarget(),me=r.state.buffers.depth.getReversed(),Ce=P.isInstancedMesh===!0,ge=P.isBatchedMesh===!0,Ee=!!_.map,Ze=!!_.matcap,je=!!Z,Fe=!!_.aoMap,vt=!!_.lightMap,Mt=!!_.bumpMap&&_.wireframe===!1,ht=!!_.normalMap,_t=!!_.displacementMap,Ut=!!_.emissiveMap,rt=!!_.metalnessMap,ut=!!_.roughnessMap,B=_.anisotropy>0,bt=_.clearcoat>0,Ye=_.dispersion>0,D=_.retroreflectivity>0,y=_.iridescence>0,G=_.sheen>0,q=_.transmission>0,J=B&&!!_.anisotropyMap,le=bt&&!!_.clearcoatMap,he=bt&&!!_.clearcoatNormalMap,z=bt&&!!_.clearcoatRoughnessMap,se=y&&!!_.iridescenceMap,ce=y&&!!_.iridescenceThicknessMap,we=G&&!!_.sheenColorMap,re=G&&!!_.sheenRoughnessMap,Ue=!!_.specularMap,Ae=!!_.specularColorMap,Ie=!!_.specularIntensityMap,Oe=q&&!!_.transmissionMap,k=q&&!!_.thicknessMap,ee=!!_.gradientMap,ne=!!_.alphaMap,fe=_.alphaTest>0,xe=!!_.alphaHash,te=!!_.extensions;let Re=oi;_.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Re=r.toneMapping);const ve={shaderID:j,shaderType:_.type,shaderName:_.name,vertexShader:Le,fragmentShader:ie,defines:_.defines,customVertexShaderID:oe,customFragmentShaderID:Y,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:u,batching:ge,batchingColor:ge&&P._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&P.instanceColor!==null,instancingMorph:Ce&&P.morphTexture!==null,outputColorSpace:K===null?r.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:He.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ee,matcap:Ze,envMap:je,envMapMode:je&&Z.mapping,envMapCubeUVHeight:H,aoMap:Fe,lightMap:vt,bumpMap:Mt,normalMap:ht,displacementMap:_t,emissiveMap:Ut,normalMapObjectSpace:ht&&_.normalMapType===sd,normalMapTangentSpace:ht&&_.normalMapType===kl,packedNormalMap:ht&&_.normalMapType===kl&&A0(_.normalMap.format),metalnessMap:rt,roughnessMap:ut,anisotropy:B,anisotropyMap:J,clearcoat:bt,clearcoatMap:le,clearcoatNormalMap:he,clearcoatRoughnessMap:z,dispersion:Ye,retroreflection:D,iridescence:y,iridescenceMap:se,iridescenceThicknessMap:ce,sheen:G,sheenColorMap:we,sheenRoughnessMap:re,specularMap:Ue,specularColorMap:Ae,specularIntensityMap:Ie,transmission:q,transmissionMap:Oe,thicknessMap:k,gradientMap:ee,opaque:_.transparent===!1&&_.blending===zr&&_.alphaToCoverage===!1,alphaMap:ne,alphaTest:fe,alphaHash:xe,combine:_.combine,mapUv:Ee&&g(_.map.channel),aoMapUv:Fe&&g(_.aoMap.channel),lightMapUv:vt&&g(_.lightMap.channel),bumpMapUv:Mt&&g(_.bumpMap.channel),normalMapUv:ht&&g(_.normalMap.channel),displacementMapUv:_t&&g(_.displacementMap.channel),emissiveMapUv:Ut&&g(_.emissiveMap.channel),metalnessMapUv:rt&&g(_.metalnessMap.channel),roughnessMapUv:ut&&g(_.roughnessMap.channel),anisotropyMapUv:J&&g(_.anisotropyMap.channel),clearcoatMapUv:le&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:he&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:se&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:we&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:re&&g(_.sheenRoughnessMap.channel),specularMapUv:Ue&&g(_.specularMap.channel),specularColorMapUv:Ae&&g(_.specularColorMap.channel),specularIntensityMapUv:Ie&&g(_.specularIntensityMap.channel),transmissionMapUv:Oe&&g(_.transmissionMap.channel),thicknessMapUv:k&&g(_.thicknessMap.channel),alphaMapUv:ne&&g(_.alphaMap.channel),vertexTangents:!!L.attributes.tangent&&(ht||B),vertexNormals:!!L.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!L.attributes.color&&L.attributes.color.itemSize===4,pointsUvs:P.isPoints===!0&&!!L.attributes.uv&&(Ee||ne),fog:!!U,useFog:_.fog===!0,fogExp2:!!U&&U.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||L.attributes.normal===void 0&&ht===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:me,skinning:P.isSkinnedMesh===!0,hasPositionAttribute:L.attributes.position!==void 0,morphTargets:L.morphAttributes.position!==void 0,morphNormals:L.morphAttributes.normal!==void 0,morphColors:L.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:pe,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numLightProbeGrids:N.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:r.shadowMap.enabled&&T.length>0,shadowMapType:r.shadowMap.type,toneMapping:Re,decodeVideoTexture:Ee&&_.map.isVideoTexture===!0&&He.getTransfer(_.map.colorSpace)===$e,decodeVideoTextureEmissive:Ut&&_.emissiveMap.isVideoTexture===!0&&He.getTransfer(_.emissiveMap.colorSpace)===$e,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===qt,flipSided:_.side===It,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:te&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&_.extensions.multiDraw===!0||ge)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ve.vertexUv1s=c.has(1),ve.vertexUv2s=c.has(2),ve.vertexUv3s=c.has(3),c.clear(),ve}function f(_){const R=[];if(_.shaderID?R.push(_.shaderID):(R.push(_.customVertexShaderID),R.push(_.customFragmentShaderID)),_.defines!==void 0)for(const T in _.defines)R.push(T),R.push(_.defines[T]);return _.isRawShaderMaterial===!1&&(m(R,_),M(R,_),R.push(r.outputColorSpace)),R.push(_.customProgramCacheKey),R.join()}function m(_,R){_.push(R.precision),_.push(R.outputColorSpace),_.push(R.envMapMode),_.push(R.envMapCubeUVHeight),_.push(R.mapUv),_.push(R.alphaMapUv),_.push(R.lightMapUv),_.push(R.aoMapUv),_.push(R.bumpMapUv),_.push(R.normalMapUv),_.push(R.displacementMapUv),_.push(R.emissiveMapUv),_.push(R.metalnessMapUv),_.push(R.roughnessMapUv),_.push(R.anisotropyMapUv),_.push(R.clearcoatMapUv),_.push(R.clearcoatNormalMapUv),_.push(R.clearcoatRoughnessMapUv),_.push(R.iridescenceMapUv),_.push(R.iridescenceThicknessMapUv),_.push(R.sheenColorMapUv),_.push(R.sheenRoughnessMapUv),_.push(R.specularMapUv),_.push(R.specularColorMapUv),_.push(R.specularIntensityMapUv),_.push(R.transmissionMapUv),_.push(R.thicknessMapUv),_.push(R.combine),_.push(R.fogExp2),_.push(R.sizeAttenuation),_.push(R.morphTargetsCount),_.push(R.morphAttributeCount),_.push(R.numSunLights),_.push(R.numDirLights),_.push(R.numPointLights),_.push(R.numSpotLights),_.push(R.numSpotLightMaps),_.push(R.numHemiLights),_.push(R.numRectAreaLights),_.push(R.numSunLightShadows),_.push(R.numDirLightShadows),_.push(R.numPointLightShadows),_.push(R.numSpotLightShadows),_.push(R.numSpotLightShadowsWithMaps),_.push(R.numLightProbes),_.push(R.shadowMapType),_.push(R.toneMapping),_.push(R.numClippingPlanes),_.push(R.numClipIntersection),_.push(R.depthPacking)}function M(_,R){s.disableAll(),R.instancing&&s.enable(0),R.instancingColor&&s.enable(1),R.instancingMorph&&s.enable(2),R.matcap&&s.enable(3),R.envMap&&s.enable(4),R.normalMapObjectSpace&&s.enable(5),R.normalMapTangentSpace&&s.enable(6),R.clearcoat&&s.enable(7),R.iridescence&&s.enable(8),R.alphaTest&&s.enable(9),R.vertexColors&&s.enable(10),R.vertexAlphas&&s.enable(11),R.vertexUv1s&&s.enable(12),R.vertexUv2s&&s.enable(13),R.vertexUv3s&&s.enable(14),R.vertexTangents&&s.enable(15),R.anisotropy&&s.enable(16),R.alphaHash&&s.enable(17),R.batching&&s.enable(18),R.dispersion&&s.enable(19),R.retroreflection&&s.enable(24),R.batchingColor&&s.enable(20),R.gradientMap&&s.enable(21),R.packedNormalMap&&s.enable(22),R.vertexNormals&&s.enable(23),_.push(s.mask),s.disableAll(),R.fog&&s.enable(0),R.useFog&&s.enable(1),R.flatShading&&s.enable(2),R.logarithmicDepthBuffer&&s.enable(3),R.reversedDepthBuffer&&s.enable(4),R.skinning&&s.enable(5),R.morphTargets&&s.enable(6),R.morphNormals&&s.enable(7),R.morphColors&&s.enable(8),R.premultipliedAlpha&&s.enable(9),R.shadowMapEnabled&&s.enable(10),R.doubleSided&&s.enable(11),R.flipSided&&s.enable(12),R.useDepthPacking&&s.enable(13),R.dithering&&s.enable(14),R.transmission&&s.enable(15),R.sheen&&s.enable(16),R.opaque&&s.enable(17),R.pointsUvs&&s.enable(18),R.decodeVideoTexture&&s.enable(19),R.decodeVideoTextureEmissive&&s.enable(20),R.alphaToCoverage&&s.enable(21),R.numLightProbeGrids>0&&s.enable(22),R.hasPositionAttribute&&s.enable(23),_.push(s.mask)}function w(_){const R=p[_.type];let T;if(R){const C=fi[R];T=Zd.clone(C.uniforms)}else T=_.uniforms;return T}function x(_,R){let T=d.get(R);return T!==void 0?++T.usedTimes:(T=new w0(r,R,_,n),l.push(T),d.set(R,T)),T}function S(_){if(--_.usedTimes===0){const R=l.indexOf(_);l[R]=l[l.length-1],l.pop(),d.delete(_.cacheKey),_.destroy()}}function E(_){o.remove(_)}function A(){o.dispose()}return{getParameters:v,getProgramCacheKey:f,getUniforms:w,acquireProgram:x,releaseProgram:S,releaseShaderCache:E,programs:l,dispose:A}}function C0(){let r=new WeakMap;function e(s){return r.has(s)}function t(s){let o=r.get(s);return o===void 0&&(o={},r.set(s,o)),o}function i(s){r.delete(s)}function n(s,o,c){r.get(s)[o]=c}function a(){r=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:a}}function P0(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function $c(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Zc(){const r=[];let e=0;const t=[],i=[],n=[];function a(){e=0,t.length=0,i.length=0,n.length=0}function s(u){let p=0;return u.isInstancedMesh&&(p+=2),u.isSkinnedMesh&&(p+=1),p}function o(u,p,g,v,f,m){let M=r[e];return M===void 0?(M={id:u.id,object:u,geometry:p,material:g,materialVariant:s(u),groupOrder:v,renderOrder:u.renderOrder,z:f,group:m},r[e]=M):(M.id=u.id,M.object=u,M.geometry=p,M.material=g,M.materialVariant=s(u),M.groupOrder=v,M.renderOrder=u.renderOrder,M.z=f,M.group=m),e++,M}function c(u,p,g,v,f,m,M){M.reversedDepth===!0&&(f=-f);const w=o(u,p,g,v,f,m);g.transmission>0?i.push(w):g.transparent===!0?n.push(w):t.push(w)}function l(u,p,g,v,f,m){const M=o(u,p,g,v,f,m);g.transmission>0?i.unshift(M):g.transparent===!0?n.unshift(M):t.unshift(M)}function d(u,p){t.length>1&&t.sort(u||P0),i.length>1&&i.sort(p||$c),n.length>1&&n.sort(p||$c)}function h(){for(let u=e,p=r.length;u<p;u++){const g=r[u];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:n,init:a,push:c,unshift:l,finish:h,sort:d}}function D0(){let r=new WeakMap;function e(i,n){const a=r.get(i);let s;return a===void 0?(s=new Zc,r.set(i,[s])):n>=a.length?(s=new Zc,a.push(s)):s=a[n],s}function t(){r=new WeakMap}return{get:e,dispose:t}}function U0(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new X,color:new We};break;case"SpotLight":t={position:new X,direction:new X,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new X,halfWidth:new X,halfHeight:new X};break}return r[e.id]=t,t}}}function I0(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let N0=0;function L0(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function F0(r){const e=new U0,t=I0(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new X);const n=new X,a=new ot,s=new ot;function o(l){let d=0,h=0,u=0;for(let P=0;P<9;P++)i.probe[P].set(0,0,0);let p=0,g=0,v=0,f=0,m=0,M=0,w=0,x=0,S=0,E=0,A=0,_=0,R=0,T=0;l.sort(L0);for(let P=0,N=l.length;P<N;P++){const U=l[P],L=U.color,F=U.intensity,I=U.distance;let Z=null;if(U.shadow&&U.shadow.map&&(U.shadow.map.texture.format===qi?Z=U.shadow.map.texture:Z=U.shadow.map.depthTexture||U.shadow.map.texture),U.isAmbientLight)d+=L.r*F,h+=L.g*F,u+=L.b*F;else if(U.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(U.sh.coefficients[H],F);T++}else if(U.isSunLight){const H=e.get(U);if(H.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const j=U.shadow,Q=t.get(U);Q.shadowIntensity=j.intensity,Q.shadowBias=j.bias,Q.shadowNormalBias=j.normalBias,Q.shadowRadius=j.radius,Q.shadowMapSize.copy(j.mapSize).multiply(j.getFrameExtents()),i.sunShadow[g]=Q,i.sunShadowMap[g]=Z;const Me=j.getViewportCount();for(let pe=0;pe<Me;pe++)i.sunShadowMatrix[v+pe]=j.getMatrix(pe),i.sunShadowCascade[v+pe]=j._cascadeData[pe];v+=Me,g++}i.sun[p]=H,p++}else if(U.isDirectionalLight){const H=e.get(U);if(H.color.copy(U.color).multiplyScalar(U.intensity),U.castShadow){const j=U.shadow,Q=t.get(U);Q.shadowIntensity=j.intensity,Q.shadowBias=j.bias,Q.shadowNormalBias=j.normalBias,Q.shadowRadius=j.radius,Q.shadowMapSize=j.mapSize,i.directionalShadow[f]=Q,i.directionalShadowMap[f]=Z,i.directionalShadowMatrix[f]=U.shadow.matrix,S++}i.directional[f]=H,f++}else if(U.isSpotLight){const H=e.get(U);H.position.setFromMatrixPosition(U.matrixWorld),H.color.copy(L).multiplyScalar(F),H.distance=I,H.coneCos=Math.cos(U.angle),H.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),H.decay=U.decay,i.spot[M]=H;const j=U.shadow;if(U.map&&(i.spotLightMap[_]=U.map,_++,j.updateMatrices(U),U.castShadow&&R++),i.spotLightMatrix[M]=j.matrix,U.castShadow){const Q=t.get(U);Q.shadowIntensity=j.intensity,Q.shadowBias=j.bias,Q.shadowNormalBias=j.normalBias,Q.shadowRadius=j.radius,Q.shadowMapSize=j.mapSize,i.spotShadow[M]=Q,i.spotShadowMap[M]=Z,A++}M++}else if(U.isRectAreaLight){const H=e.get(U);H.color.copy(L).multiplyScalar(F),H.halfWidth.set(U.width*.5,0,0),H.halfHeight.set(0,U.height*.5,0),i.rectArea[w]=H,w++}else if(U.isPointLight){const H=e.get(U);if(H.color.copy(U.color).multiplyScalar(U.intensity),H.distance=U.distance,H.decay=U.decay,U.castShadow){const j=U.shadow,Q=t.get(U);Q.shadowIntensity=j.intensity,Q.shadowBias=j.bias,Q.shadowNormalBias=j.normalBias,Q.shadowRadius=j.radius,Q.shadowMapSize=j.mapSize,Q.shadowCameraNear=j.camera.near,Q.shadowCameraFar=j.camera.far,i.pointShadow[m]=Q,i.pointShadowMap[m]=Z,i.pointShadowMatrix[m]=U.shadow.matrix,E++}i.point[m]=H,m++}else if(U.isHemisphereLight){const H=e.get(U);H.skyColor.copy(U.color).multiplyScalar(F),H.groundColor.copy(U.groundColor).multiplyScalar(F),i.hemi[x]=H,x++}}w>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ue.LTC_FLOAT_1,i.rectAreaLTC2=ue.LTC_FLOAT_2):(i.rectAreaLTC1=ue.LTC_HALF_1,i.rectAreaLTC2=ue.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=h,i.ambient[2]=u;const C=i.hash;(C.sunLength!==p||C.directionalLength!==f||C.pointLength!==m||C.spotLength!==M||C.rectAreaLength!==w||C.hemiLength!==x||C.numSunShadows!==g||C.numDirectionalShadows!==S||C.numPointShadows!==E||C.numSpotShadows!==A||C.numSpotMaps!==_||C.numLightProbes!==T)&&(i.sun.length=p,i.directional.length=f,i.spot.length=M,i.rectArea.length=w,i.point.length=m,i.hemi.length=x,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=A,i.spotShadowMap.length=A,i.spotLightMatrix.length=A+_-R,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=T,C.sunLength=p,C.directionalLength=f,C.pointLength=m,C.spotLength=M,C.rectAreaLength=w,C.hemiLength=x,C.numSunShadows=g,C.numDirectionalShadows=S,C.numPointShadows=E,C.numSpotShadows=A,C.numSpotMaps=_,C.numLightProbes=T,i.version=N0++)}function c(l,d){let h=0,u=0,p=0,g=0,v=0,f=0;const m=d.matrixWorldInverse;for(let M=0,w=l.length;M<w;M++){const x=l[M];if(x.isSunLight){const S=i.sun[h];S.direction.setFromMatrixPosition(x.matrixWorld),S.direction.transformDirection(m),h++}else if(x.isDirectionalLight){const S=i.directional[u];S.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(m),u++}else if(x.isSpotLight){const S=i.spot[g];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(m),g++}else if(x.isRectAreaLight){const S=i.rectArea[v];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(m),s.identity(),a.copy(x.matrixWorld),a.premultiply(m),s.extractRotation(a),S.halfWidth.set(x.width*.5,0,0),S.halfHeight.set(0,x.height*.5,0),S.halfWidth.applyMatrix4(s),S.halfHeight.applyMatrix4(s),v++}else if(x.isPointLight){const S=i.point[p];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(m),p++}else if(x.isHemisphereLight){const S=i.hemi[f];S.direction.setFromMatrixPosition(x.matrixWorld),S.direction.transformDirection(m),f++}}}return{setup:o,setupView:c,state:i}}function Jc(r){const e=new F0(r),t=[],i=[],n=[];function a(u){h.camera=u,t.length=0,i.length=0,n.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function c(u){n.push(u)}function l(){e.setup(t)}function d(u){e.setupView(t,u)}const h={lightsArray:t,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:h,setupLights:l,setupLightsView:d,pushLight:s,pushShadow:o,pushLightProbeGrid:c}}function O0(r){let e=new WeakMap;function t(n,a=0){const s=e.get(n);let o;return s===void 0?(o=new Jc(r),e.set(n,[o])):a>=s.length?(o=new Jc(r),s.push(o)):o=s[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const k0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,B0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,z0=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],H0=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],Kc=new ot,sn=new X,yo=new X;function G0(r,e,t){let i=new cc;const n=new Ge,a=new Ge,s=new it,o=new Qd,c=new ep,l={},d=t.maxTextureSize,h={[Wi]:It,[It]:Wi,[qt]:qt},u=new di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:k0,fragmentShader:B0}),p=u.clone();p.defines.HORIZONTAL_PASS=1;const g=new Dt;g.setAttribute("position",new nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ei(g,u),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Tn;let m=this.type;this.render=function(E,A,_){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||E.length===0)return;this.type===Bu&&(De("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Tn);const R=r.getRenderTarget(),T=r.getActiveCubeFace(),C=r.getActiveMipmapLevel(),P=r.state;P.setBlending(vi),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);const N=m!==this.type;N&&A.traverse(function(U){U.material&&(Array.isArray(U.material)?U.material.forEach(L=>L.needsUpdate=!0):U.material.needsUpdate=!0)});for(let U=0,L=E.length;U<L;U++){const F=E[U],I=F.shadow;if(I===void 0){De("WebGLShadowMap:",F,"has no shadow.");continue}if(I.autoUpdate===!1&&I.needsUpdate===!1)continue;n.copy(I.mapSize);const Z=I.getFrameExtents();n.multiply(Z),a.copy(I.mapSize),(n.x>d||n.y>d)&&(n.x>d&&(a.x=Math.floor(d/Z.x),n.x=a.x*Z.x,I.mapSize.x=a.x),n.y>d&&(a.y=Math.floor(d/Z.y),n.y=a.y*Z.y,I.mapSize.y=a.y));const H=r.state.buffers.depth.getReversed();if(I.camera._reversedDepth=H,I.map===null||N===!0){if(I.map!==null&&(I.map.depthTexture!==null&&(I.map.depthTexture.dispose(),I.map.depthTexture=null),I.map.dispose()),this.type===Br){if(F.isPointLight){De("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}I.map=new $t(n.x,n.y,{format:qi,type:hi,minFilter:xt,magFilter:xt,generateMipmaps:!1}),I.map.texture.name=F.name+".shadowMap",I.map.depthTexture=new rn(n.x,n.y,ci),I.map.depthTexture.name=F.name+".shadowMapDepth",I.map.depthTexture.format=yi,I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=wt,I.map.depthTexture.magFilter=wt}else F.isPointLight?(I.map=new Dc(n.x),I.map.depthTexture=new Yd(n.x,li)):(I.map=new $t(n.x,n.y),I.map.depthTexture=new rn(n.x,n.y,li)),I.map.depthTexture.name=F.name+".shadowMap",I.map.depthTexture.format=yi,this.type===Tn?(I.map.depthTexture.compareFunction=H?Bs:ks,I.map.depthTexture.minFilter=xt,I.map.depthTexture.magFilter=xt):(I.map.depthTexture.compareFunction=null,I.map.depthTexture.minFilter=wt,I.map.depthTexture.magFilter=wt);I.camera.updateProjectionMatrix()}I.map.isWebGLCubeRenderTarget!==!0&&(I.map.width!==n.x||I.map.height!==n.y)&&I.map.setSize(n.x,n.y);const j=I.map.isWebGLCubeRenderTarget?6:I.getViewportCount();F.isPointLight!==!0&&I.updateMatrices(F,_);for(let Q=0;Q<j;Q++){const Me=I.getCamera(Q);if(F.isPointLight){const pe=I.camera,Le=I.matrix,ie=F.distance||pe.far;ie!==pe.far&&(pe.far=ie,pe.updateProjectionMatrix()),sn.setFromMatrixPosition(F.matrixWorld),pe.position.copy(sn),yo.copy(pe.position),yo.add(z0[Q]),pe.up.copy(H0[Q]),pe.lookAt(yo),pe.updateMatrixWorld(),Le.makeTranslation(-sn.x,-sn.y,-sn.z),Kc.multiplyMatrices(pe.projectionMatrix,pe.matrixWorldInverse),I._frustum.setFromProjectionMatrix(Kc,pe.coordinateSystem,pe.reversedDepth)}if(I.map.isWebGLCubeRenderTarget)r.setRenderTarget(I.map,Q),r.clear();else{Q===0&&(r.setRenderTarget(I.map),r.clear());const pe=I.getViewport(Q);s.set(a.x*pe.x,a.y*pe.y,a.x*pe.z,a.y*pe.w),P.viewport(s)}i=I.getFrustum(Q),x(A,_,Me,F,this.type)}I.isPointLightShadow!==!0&&this.type===Br&&M(I,_),I.needsUpdate=!1}m=this.type,f.needsUpdate=!1,r.setRenderTarget(R,T,C)};function M(E,A){const _=e.update(v);u.defines.VSM_SAMPLES!==E.blurSamples&&(u.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new $t(n.x,n.y,{format:qi,type:hi}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),u.uniforms.shadow_pass.value=E.map.depthTexture,u.uniforms.resolution.value.set(E.map.width,E.map.height),u.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(A,null,_,u,v,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(A,null,_,p,v,null)}function w(E,A,_,R){let T=null;const C=_.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)T=C;else if(T=_.isPointLight===!0?c:o,r.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const P=T.uuid,N=A.uuid;let U=l[P];U===void 0&&(U={},l[P]=U);let L=U[N];L===void 0&&(L=T.clone(),U[N]=L,A.addEventListener("dispose",S)),T=L}if(T.visible=A.visible,T.wireframe=A.wireframe,R===Br?T.side=A.shadowSide!==null?A.shadowSide:A.side:T.side=A.shadowSide!==null?A.shadowSide:h[A.side],T.alphaMap=A.alphaMap,T.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,T.map=A.map,T.clipShadows=A.clipShadows,T.clippingPlanes=A.clippingPlanes,T.clipIntersection=A.clipIntersection,T.displacementMap=A.displacementMap,T.displacementScale=A.displacementScale,T.displacementBias=A.displacementBias,T.wireframeLinewidth=A.wireframeLinewidth,T.linewidth=A.linewidth,_.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const P=r.properties.get(T);P.light=_}return T}function x(E,A,_,R,T){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&T===Br)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,E.matrixWorld);const P=e.update(E),N=E.material;if(Array.isArray(N)){const U=P.groups;for(let L=0,F=U.length;L<F;L++){const I=U[L],Z=N[I.materialIndex];if(Z&&Z.visible){const H=w(E,Z,R,T);E.onBeforeShadow(r,E,A,_,P,H,I),r.renderBufferDirect(_,null,P,H,E,I),E.onAfterShadow(r,E,A,_,P,H,I)}}}else if(N.visible){const U=w(E,N,R,T);E.onBeforeShadow(r,E,A,_,P,U,null),r.renderBufferDirect(_,null,P,U,E,null),E.onAfterShadow(r,E,A,_,P,U,null)}}const C=E.children;for(let P=0,N=C.length;P<N;P++)x(C[P],A,_,R,T)}function S(E){E.target.removeEventListener("dispose",S);for(const A in l){const _=l[A],R=E.target.uuid;R in _&&(_[R].dispose(),delete _[R])}}}function V0(r,e){function t(){let k=!1;const ee=new it;let ne=null;const fe=new it(0,0,0,0);return{setMask:function(xe){ne!==xe&&!k&&(r.colorMask(xe,xe,xe,xe),ne=xe)},setLocked:function(xe){k=xe},setClear:function(xe,te,Re,ve,ft){ft===!0&&(xe*=ve,te*=ve,Re*=ve),ee.set(xe,te,Re,ve),fe.equals(ee)===!1&&(r.clearColor(xe,te,Re,ve),fe.copy(ee))},reset:function(){k=!1,ne=null,fe.set(-1,0,0,0)}}}function i(){let k=!1,ee=!1,ne=null,fe=null,xe=null;return{setReversed:function(te){if(ee!==te){const Re=e.get("EXT_clip_control");te?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),ee=te;const ve=xe;xe=null,this.setClear(ve)}},getReversed:function(){return ee},setTest:function(te){te?K(r.DEPTH_TEST):me(r.DEPTH_TEST)},setMask:function(te){ne!==te&&!k&&(r.depthMask(te),ne=te)},setFunc:function(te){if(ee&&(te=yd[te]),fe!==te){switch(te){case Va:r.depthFunc(r.NEVER);break;case Wa:r.depthFunc(r.ALWAYS);break;case Xa:r.depthFunc(r.LESS);break;case Gr:r.depthFunc(r.LEQUAL);break;case ja:r.depthFunc(r.EQUAL);break;case qa:r.depthFunc(r.GEQUAL);break;case Ya:r.depthFunc(r.GREATER);break;case $a:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}fe=te}},setLocked:function(te){k=te},setClear:function(te){xe!==te&&(xe=te,ee&&(te=1-te),r.clearDepth(te))},reset:function(){k=!1,ne=null,fe=null,xe=null,ee=!1}}}function n(){let k=!1,ee=null,ne=null,fe=null,xe=null,te=null,Re=null,ve=null,ft=null;return{setTest:function(qe){k||(qe?K(r.STENCIL_TEST):me(r.STENCIL_TEST))},setMask:function(qe){ee!==qe&&!k&&(r.stencilMask(qe),ee=qe)},setFunc:function(qe,jt,ii){(ne!==qe||fe!==jt||xe!==ii)&&(r.stencilFunc(qe,jt,ii),ne=qe,fe=jt,xe=ii)},setOp:function(qe,jt,ii){(te!==qe||Re!==jt||ve!==ii)&&(r.stencilOp(qe,jt,ii),te=qe,Re=jt,ve=ii)},setLocked:function(qe){k=qe},setClear:function(qe){ft!==qe&&(r.clearStencil(qe),ft=qe)},reset:function(){k=!1,ee=null,ne=null,fe=null,xe=null,te=null,Re=null,ve=null,ft=null}}}const a=new t,s=new i,o=new n,c=new WeakMap,l=new WeakMap;let d={},h={},u={},p=new WeakMap,g=[],v=null,f=!1,m=null,M=null,w=null,x=null,S=null,E=null,A=null,_=new We(0,0,0),R=0,T=!1,C=null,P=null,N=null,U=null,L=null;const F=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let I=!1,Z=0;const H=r.getParameter(r.VERSION);H.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(H)[1]),I=Z>=1):H.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),I=Z>=2);let j=null,Q={};const Me=r.getParameter(r.SCISSOR_BOX),pe=r.getParameter(r.VIEWPORT),Le=new it().fromArray(Me),ie=new it().fromArray(pe);function oe(k,ee,ne,fe){const xe=new Uint8Array(4),te=r.createTexture();r.bindTexture(k,te),r.texParameteri(k,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(k,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Re=0;Re<ne;Re++)k===r.TEXTURE_3D||k===r.TEXTURE_2D_ARRAY?r.texImage3D(ee,0,r.RGBA,1,1,fe,0,r.RGBA,r.UNSIGNED_BYTE,xe):r.texImage2D(ee+Re,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,xe);return te}const Y={};Y[r.TEXTURE_2D]=oe(r.TEXTURE_2D,r.TEXTURE_2D,1),Y[r.TEXTURE_CUBE_MAP]=oe(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[r.TEXTURE_2D_ARRAY]=oe(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Y[r.TEXTURE_3D]=oe(r.TEXTURE_3D,r.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),K(r.DEPTH_TEST),s.setFunc(Gr),Mt(!1),ht(vl),K(r.CULL_FACE),Fe(vi);function K(k){d[k]!==!0&&(r.enable(k),d[k]=!0)}function me(k){d[k]!==!1&&(r.disable(k),d[k]=!1)}function Ce(k,ee){return u[k]!==ee?(r.bindFramebuffer(k,ee),u[k]=ee,k===r.DRAW_FRAMEBUFFER&&(u[r.FRAMEBUFFER]=ee),k===r.FRAMEBUFFER&&(u[r.DRAW_FRAMEBUFFER]=ee),!0):!1}function ge(k,ee){let ne=g,fe=!1;if(k){ne=p.get(ee),ne===void 0&&(ne=[],p.set(ee,ne));const xe=k.textures;if(ne.length!==xe.length||ne[0]!==r.COLOR_ATTACHMENT0){for(let te=0,Re=xe.length;te<Re;te++)ne[te]=r.COLOR_ATTACHMENT0+te;ne.length=xe.length,fe=!0}}else ne[0]!==r.BACK&&(ne[0]=r.BACK,fe=!0);fe&&r.drawBuffers(ne)}function Ee(k){return v!==k?(r.useProgram(k),v=k,!0):!1}const Ze={[Ui]:r.FUNC_ADD,[zu]:r.FUNC_SUBTRACT,[Hu]:r.FUNC_REVERSE_SUBTRACT};Ze[Gu]=r.MIN,Ze[Vu]=r.MAX;const je={[Wu]:r.ZERO,[Hr]:r.ONE,[Xu]:r.SRC_COLOR,[Ml]:r.SRC_ALPHA,[Ju]:r.SRC_ALPHA_SATURATE,[$u]:r.DST_COLOR,[qu]:r.DST_ALPHA,[ju]:r.ONE_MINUS_SRC_COLOR,[lr]:r.ONE_MINUS_SRC_ALPHA,[Zu]:r.ONE_MINUS_DST_COLOR,[Yu]:r.ONE_MINUS_DST_ALPHA,[Ku]:r.CONSTANT_COLOR,[Qu]:r.ONE_MINUS_CONSTANT_COLOR,[ed]:r.CONSTANT_ALPHA,[td]:r.ONE_MINUS_CONSTANT_ALPHA};function Fe(k,ee,ne,fe,xe,te,Re,ve,ft,qe){if(k===vi){f===!0&&(me(r.BLEND),f=!1);return}if(f===!1&&(K(r.BLEND),f=!0),k!==Ga){if(k!==m||qe!==T){if((M!==Ui||S!==Ui)&&(r.blendEquation(r.FUNC_ADD),M=Ui,S=Ui),qe)switch(k){case zr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case _l:r.blendFunc(r.ONE,r.ONE);break;case xl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case yl:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Xe("WebGLState: Invalid blending: ",k);break}else switch(k){case zr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case _l:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case xl:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case yl:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",k);break}w=null,x=null,E=null,A=null,_.set(0,0,0),R=0,m=k,T=qe}return}xe=xe||ee,te=te||ne,Re=Re||fe,(ee!==M||xe!==S)&&(r.blendEquationSeparate(Ze[ee],Ze[xe]),M=ee,S=xe),(ne!==w||fe!==x||te!==E||Re!==A)&&(r.blendFuncSeparate(je[ne],je[fe],je[te],je[Re]),w=ne,x=fe,E=te,A=Re),(ve.equals(_)===!1||ft!==R)&&(r.blendColor(ve.r,ve.g,ve.b,ft),_.copy(ve),R=ft),m=k,T=!1}function vt(k,ee){k.side===qt?me(r.CULL_FACE):K(r.CULL_FACE);let ne=k.side===It;ee&&(ne=!ne),Mt(ne),k.blending===zr&&k.transparent===!1?Fe(vi):Fe(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),s.setFunc(k.depthFunc),s.setTest(k.depthTest),s.setMask(k.depthWrite),a.setMask(k.colorWrite);const fe=k.stencilWrite;o.setTest(fe),fe&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Ut(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?K(r.SAMPLE_ALPHA_TO_COVERAGE):me(r.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(k){C!==k&&(k?r.frontFace(r.CW):r.frontFace(r.CCW),C=k)}function ht(k){k!==Ou?(K(r.CULL_FACE),k!==P&&(k===vl?r.cullFace(r.BACK):k===ku?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):me(r.CULL_FACE),P=k}function _t(k){k!==N&&(I&&r.lineWidth(k),N=k)}function Ut(k,ee,ne){k?(K(r.POLYGON_OFFSET_FILL),(U!==ee||L!==ne)&&(U=ee,L=ne,s.getReversed()&&(ee=-ee),r.polygonOffset(ee,ne))):me(r.POLYGON_OFFSET_FILL)}function rt(k){k?K(r.SCISSOR_TEST):me(r.SCISSOR_TEST)}function ut(k){k===void 0&&(k=r.TEXTURE0+F-1),j!==k&&(r.activeTexture(k),j=k)}function B(k,ee,ne){ne===void 0&&(j===null?ne=r.TEXTURE0+F-1:ne=j);let fe=Q[ne];fe===void 0&&(fe={type:void 0,texture:void 0},Q[ne]=fe),(fe.type!==k||fe.texture!==ee)&&(j!==ne&&(r.activeTexture(ne),j=ne),r.bindTexture(k,ee||Y[k]),fe.type=k,fe.texture=ee)}function bt(){const k=Q[j];k!==void 0&&k.type!==void 0&&(r.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Ye(){try{r.compressedTexImage2D(...arguments)}catch(k){Xe("WebGLState:",k)}}function D(){try{r.compressedTexImage3D(...arguments)}catch(k){Xe("WebGLState:",k)}}function y(){try{r.texSubImage2D(...arguments)}catch(k){Xe("WebGLState:",k)}}function G(){try{r.texSubImage3D(...arguments)}catch(k){Xe("WebGLState:",k)}}function q(){try{r.compressedTexSubImage2D(...arguments)}catch(k){Xe("WebGLState:",k)}}function J(){try{r.compressedTexSubImage3D(...arguments)}catch(k){Xe("WebGLState:",k)}}function le(){try{r.texStorage2D(...arguments)}catch(k){Xe("WebGLState:",k)}}function he(){try{r.texStorage3D(...arguments)}catch(k){Xe("WebGLState:",k)}}function z(){try{r.texImage2D(...arguments)}catch(k){Xe("WebGLState:",k)}}function se(){try{r.texImage3D(...arguments)}catch(k){Xe("WebGLState:",k)}}function ce(k){return h[k]!==void 0?h[k]:r.getParameter(k)}function we(k,ee){h[k]!==ee&&(r.pixelStorei(k,ee),h[k]=ee)}function re(k){Le.equals(k)===!1&&(r.scissor(k.x,k.y,k.z,k.w),Le.copy(k))}function Ue(k){ie.equals(k)===!1&&(r.viewport(k.x,k.y,k.z,k.w),ie.copy(k))}function Ae(k,ee){let ne=l.get(ee);ne===void 0&&(ne=new WeakMap,l.set(ee,ne));let fe=ne.get(k);fe===void 0&&(fe=r.getUniformBlockIndex(ee,k.name),ne.set(k,fe))}function Ie(k,ee){const ne=l.get(ee).get(k);c.get(ee)!==ne&&(r.uniformBlockBinding(ee,ne,k.__bindingPointIndex),c.set(ee,ne))}function Oe(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),s.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),d={},h={},j=null,Q={},u={},p=new WeakMap,g=[],v=null,f=!1,m=null,M=null,w=null,x=null,S=null,E=null,A=null,_=new We(0,0,0),R=0,T=!1,C=null,P=null,N=null,U=null,L=null,Le.set(0,0,r.canvas.width,r.canvas.height),ie.set(0,0,r.canvas.width,r.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:K,disable:me,bindFramebuffer:Ce,drawBuffers:ge,useProgram:Ee,setBlending:Fe,setMaterial:vt,setFlipSided:Mt,setCullFace:ht,setLineWidth:_t,setPolygonOffset:Ut,setScissorTest:rt,activeTexture:ut,bindTexture:B,unbindTexture:bt,compressedTexImage2D:Ye,compressedTexImage3D:D,texImage2D:z,texImage3D:se,pixelStorei:we,getParameter:ce,updateUBOMapping:Ae,uniformBlockBinding:Ie,texStorage2D:le,texStorage3D:he,texSubImage2D:y,texSubImage3D:G,compressedTexSubImage2D:q,compressedTexSubImage3D:J,scissor:re,viewport:Ue,reset:Oe}}function W0(r,e,t,i,n,a,s){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ge,d=new WeakMap,h=new Set;let u;const p=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(D,y){return g?new OffscreenCanvas(D,y):On("canvas")}function f(D,y,G){let q=1;const J=Ye(D);if((J.width>G||J.height>G)&&(q=G/Math.max(J.width,J.height)),q<1)if(typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&D instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&D instanceof ImageBitmap||typeof VideoFrame<"u"&&D instanceof VideoFrame){const le=Math.floor(q*J.width),he=Math.floor(q*J.height);u===void 0&&(u=v(le,he));const z=y?v(le,he):u;return z.width=le,z.height=he,z.getContext("2d").drawImage(D,0,0,le,he),De("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+le+"x"+he+")."),z}else return"data"in D&&De("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),D;return D}function m(D){return D.generateMipmaps}function M(D){r.generateMipmap(D)}function w(D){return D.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:D.isWebGL3DRenderTarget?r.TEXTURE_3D:D.isWebGLArrayRenderTarget||D.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function x(D,y,G,q,J,le=!1){if(D!==null){if(r[D]!==void 0)return r[D];De("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+D+"'")}let he;q&&(he=e.get("EXT_texture_norm16"),he||De("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let z=y;if(y===r.RED&&(G===r.FLOAT&&(z=r.R32F),G===r.HALF_FLOAT&&(z=r.R16F),G===r.UNSIGNED_BYTE&&(z=r.R8),G===r.UNSIGNED_SHORT&&he&&(z=he.R16_EXT),G===r.SHORT&&he&&(z=he.R16_SNORM_EXT)),y===r.RED_INTEGER&&(G===r.UNSIGNED_BYTE&&(z=r.R8UI),G===r.UNSIGNED_SHORT&&(z=r.R16UI),G===r.UNSIGNED_INT&&(z=r.R32UI),G===r.BYTE&&(z=r.R8I),G===r.SHORT&&(z=r.R16I),G===r.INT&&(z=r.R32I)),y===r.RG&&(G===r.FLOAT&&(z=r.RG32F),G===r.HALF_FLOAT&&(z=r.RG16F),G===r.UNSIGNED_BYTE&&(z=r.RG8),G===r.UNSIGNED_SHORT&&he&&(z=he.RG16_EXT),G===r.SHORT&&he&&(z=he.RG16_SNORM_EXT)),y===r.RG_INTEGER&&(G===r.UNSIGNED_BYTE&&(z=r.RG8UI),G===r.UNSIGNED_SHORT&&(z=r.RG16UI),G===r.UNSIGNED_INT&&(z=r.RG32UI),G===r.BYTE&&(z=r.RG8I),G===r.SHORT&&(z=r.RG16I),G===r.INT&&(z=r.RG32I)),y===r.RGB_INTEGER&&(G===r.UNSIGNED_BYTE&&(z=r.RGB8UI),G===r.UNSIGNED_SHORT&&(z=r.RGB16UI),G===r.UNSIGNED_INT&&(z=r.RGB32UI),G===r.BYTE&&(z=r.RGB8I),G===r.SHORT&&(z=r.RGB16I),G===r.INT&&(z=r.RGB32I)),y===r.RGBA_INTEGER&&(G===r.UNSIGNED_BYTE&&(z=r.RGBA8UI),G===r.UNSIGNED_SHORT&&(z=r.RGBA16UI),G===r.UNSIGNED_INT&&(z=r.RGBA32UI),G===r.BYTE&&(z=r.RGBA8I),G===r.SHORT&&(z=r.RGBA16I),G===r.INT&&(z=r.RGBA32I)),y===r.RGB&&(G===r.UNSIGNED_SHORT&&he&&(z=he.RGB16_EXT),G===r.SHORT&&he&&(z=he.RGB16_SNORM_EXT),G===r.UNSIGNED_INT_5_9_9_9_REV&&(z=r.RGB9_E5),G===r.UNSIGNED_INT_10F_11F_11F_REV&&(z=r.R11F_G11F_B10F)),y===r.RGBA){const se=le?Nn:He.getTransfer(J);G===r.FLOAT&&(z=r.RGBA32F),G===r.HALF_FLOAT&&(z=r.RGBA16F),G===r.UNSIGNED_BYTE&&(z=se===$e?r.SRGB8_ALPHA8:r.RGBA8),G===r.UNSIGNED_SHORT&&he&&(z=he.RGBA16_EXT),G===r.SHORT&&he&&(z=he.RGBA16_SNORM_EXT),G===r.UNSIGNED_SHORT_4_4_4_4&&(z=r.RGBA4),G===r.UNSIGNED_SHORT_5_5_5_1&&(z=r.RGB5_A1)}return(z===r.R16F||z===r.R32F||z===r.RG16F||z===r.RG32F||z===r.RGBA16F||z===r.RGBA32F)&&e.get("EXT_color_buffer_float"),z}function S(D,y){let G;return D?y===null||y===li||y===Wr?G=r.DEPTH24_STENCIL8:y===ci?G=r.DEPTH32F_STENCIL8:y===Vr&&(G=r.DEPTH24_STENCIL8,De("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===li||y===Wr?G=r.DEPTH_COMPONENT24:y===ci?G=r.DEPTH_COMPONENT32F:y===Vr&&(G=r.DEPTH_COMPONENT16),G}function E(D,y){return m(D)===!0||D.isFramebufferTexture&&D.minFilter!==wt&&D.minFilter!==xt?Math.log2(Math.max(y.width,y.height))+1:D.mipmaps!==void 0&&D.mipmaps.length>0?D.mipmaps.length:D.isCompressedTexture&&Array.isArray(D.image)?y.mipmaps.length:1}function A(D){const y=D.target;y.removeEventListener("dispose",A),R(y),y.isVideoTexture&&d.delete(y),y.isHTMLTexture&&h.delete(y)}function _(D){const y=D.target;y.removeEventListener("dispose",_),C(y)}function R(D){const y=i.get(D);if(y.__webglInit===void 0)return;const G=D.source,q=p.get(G);if(q){const J=q[y.__cacheKey];J.usedTimes--,J.usedTimes===0&&T(D),Object.keys(q).length===0&&p.delete(G)}i.remove(D)}function T(D){const y=i.get(D);r.deleteTexture(y.__webglTexture);const G=D.source,q=p.get(G);delete q[y.__cacheKey],s.memory.textures--}function C(D){const y=i.get(D);if(D.depthTexture&&(D.depthTexture.dispose(),i.remove(D.depthTexture)),D.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(y.__webglFramebuffer[q]))for(let J=0;J<y.__webglFramebuffer[q].length;J++)r.deleteFramebuffer(y.__webglFramebuffer[q][J]);else r.deleteFramebuffer(y.__webglFramebuffer[q]);y.__webglDepthbuffer&&r.deleteRenderbuffer(y.__webglDepthbuffer[q])}else{if(Array.isArray(y.__webglFramebuffer))for(let q=0;q<y.__webglFramebuffer.length;q++)r.deleteFramebuffer(y.__webglFramebuffer[q]);else r.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&r.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&r.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let q=0;q<y.__webglColorRenderbuffer.length;q++)y.__webglColorRenderbuffer[q]&&r.deleteRenderbuffer(y.__webglColorRenderbuffer[q]);y.__webglDepthRenderbuffer&&r.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const G=D.textures;for(let q=0,J=G.length;q<J;q++){const le=i.get(G[q]);le.__webglTexture&&(r.deleteTexture(le.__webglTexture),s.memory.textures--),i.remove(G[q])}i.remove(D)}let P=0;function N(){P=0}function U(){return P}function L(D){P=D}function F(){const D=P;return D>=n.maxTextures&&De("WebGLTextures: Trying to use "+(D+1)+" texture units while this GPU supports only "+n.maxTextures),P+=1,D}function I(D){const y=[];return y.push(D.wrapS),y.push(D.wrapT),y.push(D.wrapR||0),y.push(D.magFilter),y.push(D.minFilter),y.push(D.anisotropy),y.push(D.internalFormat),y.push(D.format),y.push(D.type),y.push(D.generateMipmaps),y.push(D.premultiplyAlpha),y.push(D.flipY),y.push(D.unpackAlignment),y.push(D.colorSpace),y.join()}function Z(D,y){const G=i.get(D);if(D.isVideoTexture&&B(D),D.isRenderTargetTexture===!1&&D.isExternalTexture!==!0&&D.version>0&&G.__version!==D.version){const q=D.image;if(q===null)De("WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)De("WebGLRenderer: Texture marked for update but image is incomplete");else{me(G,D,y);return}}else D.isExternalTexture&&(G.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,G.__webglTexture,r.TEXTURE0+y)}function H(D,y){const G=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){me(G,D,y);return}else D.isExternalTexture&&(G.__webglTexture=D.sourceTexture?D.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,G.__webglTexture,r.TEXTURE0+y)}function j(D,y){const G=i.get(D);if(D.isRenderTargetTexture===!1&&D.version>0&&G.__version!==D.version){me(G,D,y);return}t.bindTexture(r.TEXTURE_3D,G.__webglTexture,r.TEXTURE0+y)}function Q(D,y){const G=i.get(D);if(D.isCubeDepthTexture!==!0&&D.version>0&&G.__version!==D.version){Ce(G,D,y);return}t.bindTexture(r.TEXTURE_CUBE_MAP,G.__webglTexture,r.TEXTURE0+y)}const Me={[Ka]:r.REPEAT,[_i]:r.CLAMP_TO_EDGE,[Qa]:r.MIRRORED_REPEAT},pe={[wt]:r.NEAREST,[nd]:r.NEAREST_MIPMAP_NEAREST,[An]:r.NEAREST_MIPMAP_LINEAR,[xt]:r.LINEAR,[es]:r.LINEAR_MIPMAP_NEAREST,[xi]:r.LINEAR_MIPMAP_LINEAR},Le={[hd]:r.NEVER,[md]:r.ALWAYS,[ud]:r.LESS,[ks]:r.LEQUAL,[dd]:r.EQUAL,[Bs]:r.GEQUAL,[pd]:r.GREATER,[fd]:r.NOTEQUAL};function ie(D,y){if(y.type===ci&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===xt||y.magFilter===es||y.magFilter===An||y.magFilter===xi||y.minFilter===xt||y.minFilter===es||y.minFilter===An||y.minFilter===xi)&&De("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(D,r.TEXTURE_WRAP_S,Me[y.wrapS]),r.texParameteri(D,r.TEXTURE_WRAP_T,Me[y.wrapT]),(D===r.TEXTURE_3D||D===r.TEXTURE_2D_ARRAY)&&r.texParameteri(D,r.TEXTURE_WRAP_R,Me[y.wrapR]),r.texParameteri(D,r.TEXTURE_MAG_FILTER,pe[y.magFilter]),r.texParameteri(D,r.TEXTURE_MIN_FILTER,pe[y.minFilter]),y.compareFunction&&(r.texParameteri(D,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(D,r.TEXTURE_COMPARE_FUNC,Le[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===wt||y.minFilter!==An&&y.minFilter!==xi||y.type===ci&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");r.texParameterf(D,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,n.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function oe(D,y){let G=!1;D.__webglInit===void 0&&(D.__webglInit=!0,y.addEventListener("dispose",A));const q=y.source;let J=p.get(q);J===void 0&&(J={},p.set(q,J));const le=I(y);if(le!==D.__cacheKey){J[le]===void 0&&(J[le]={texture:r.createTexture(),usedTimes:0},s.memory.textures++,G=!0),J[le].usedTimes++;const he=J[D.__cacheKey];he!==void 0&&(J[D.__cacheKey].usedTimes--,he.usedTimes===0&&T(y)),D.__cacheKey=le,D.__webglTexture=J[le].texture}return G}function Y(D,y,G){return Math.floor(Math.floor(D/G)/y)}function K(D,y,G,q){const J=D.updateRanges;if(J.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,y.width,y.height,G,q,y.data);else{J.sort((ce,we)=>ce.start-we.start);let le=0;for(let ce=1;ce<J.length;ce++){const we=J[le],re=J[ce],Ue=we.start+we.count,Ae=Y(re.start,y.width,4),Ie=Y(we.start,y.width,4);re.start<=Ue+1&&Ae===Ie&&Y(re.start+re.count-1,y.width,4)===Ae?we.count=Math.max(we.count,re.start+re.count-we.start):(++le,J[le]=re)}J.length=le+1;const he=t.getParameter(r.UNPACK_ROW_LENGTH),z=t.getParameter(r.UNPACK_SKIP_PIXELS),se=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,y.width);for(let ce=0,we=J.length;ce<we;ce++){const re=J[ce],Ue=Math.floor(re.start/4),Ae=Math.ceil(re.count/4),Ie=Ue%y.width,Oe=Math.floor(Ue/y.width),k=Ae;t.pixelStorei(r.UNPACK_SKIP_PIXELS,Ie),t.pixelStorei(r.UNPACK_SKIP_ROWS,Oe),t.texSubImage2D(r.TEXTURE_2D,0,Ie,Oe,k,1,G,q,y.data)}D.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,he),t.pixelStorei(r.UNPACK_SKIP_PIXELS,z),t.pixelStorei(r.UNPACK_SKIP_ROWS,se)}}function me(D,y,G){let q=r.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(q=r.TEXTURE_2D_ARRAY),y.isData3DTexture&&(q=r.TEXTURE_3D);const J=oe(D,y),le=y.source;t.bindTexture(q,D.__webglTexture,r.TEXTURE0+G);const he=i.get(le);if(le.version!==he.__version||J===!0){if(t.activeTexture(r.TEXTURE0+G),!(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)){const ee=He.getPrimaries(He.workingColorSpace),ne=y.colorSpace===Ii?null:He.getPrimaries(y.colorSpace),fe=y.colorSpace===Ii||ee===ne?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe)}t.pixelStorei(r.UNPACK_ALIGNMENT,y.unpackAlignment);let z=f(y.image,!1,n.maxTextureSize);z=bt(y,z);const se=a.convert(y.format,y.colorSpace),ce=a.convert(y.type);let we=x(y.internalFormat,se,ce,y.normalized,y.colorSpace,y.isVideoTexture);ie(q,y);let re;const Ue=y.mipmaps,Ae=y.isVideoTexture!==!0,Ie=he.__version===void 0||J===!0,Oe=le.dataReady,k=E(y,z);if(y.isDepthTexture)we=S(y.format===ji,y.type),Ie&&(Ae?t.texStorage2D(r.TEXTURE_2D,1,we,z.width,z.height):t.texImage2D(r.TEXTURE_2D,0,we,z.width,z.height,0,se,ce,null));else if(y.isDataTexture)if(Ue.length>0){Ae&&Ie&&t.texStorage2D(r.TEXTURE_2D,k,we,Ue[0].width,Ue[0].height);for(let ee=0,ne=Ue.length;ee<ne;ee++)re=Ue[ee],Ae?Oe&&t.texSubImage2D(r.TEXTURE_2D,ee,0,0,re.width,re.height,se,ce,re.data):t.texImage2D(r.TEXTURE_2D,ee,we,re.width,re.height,0,se,ce,re.data);y.generateMipmaps=!1}else Ae?(Ie&&t.texStorage2D(r.TEXTURE_2D,k,we,z.width,z.height),Oe&&K(y,z,se,ce)):t.texImage2D(r.TEXTURE_2D,0,we,z.width,z.height,0,se,ce,z.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Ae&&Ie&&t.texStorage3D(r.TEXTURE_2D_ARRAY,k,we,Ue[0].width,Ue[0].height,z.depth);for(let ee=0,ne=Ue.length;ee<ne;ee++)if(re=Ue[ee],y.format!==Yt)if(se!==null)if(Ae){if(Oe)if(y.layerUpdates.size>0){const fe=wc(re.width,re.height,y.format,y.type);for(const xe of y.layerUpdates){const te=re.data.subarray(xe*fe/re.data.BYTES_PER_ELEMENT,(xe+1)*fe/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ee,0,0,xe,re.width,re.height,1,se,te)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ee,0,0,0,re.width,re.height,z.depth,se,re.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ee,we,re.width,re.height,z.depth,0,re.data,0,0);else De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ae?Oe&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ee,0,0,0,re.width,re.height,z.depth,se,ce,re.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ee,we,re.width,re.height,z.depth,0,se,ce,re.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{Ae&&Ie&&t.texStorage2D(r.TEXTURE_2D,k,we,Ue[0].width,Ue[0].height);for(let ee=0,ne=Ue.length;ee<ne;ee++)re=Ue[ee],y.format!==Yt?se!==null?Ae?Oe&&t.compressedTexSubImage2D(r.TEXTURE_2D,ee,0,0,re.width,re.height,se,re.data):t.compressedTexImage2D(r.TEXTURE_2D,ee,we,re.width,re.height,0,re.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ae?Oe&&t.texSubImage2D(r.TEXTURE_2D,ee,0,0,re.width,re.height,se,ce,re.data):t.texImage2D(r.TEXTURE_2D,ee,we,re.width,re.height,0,se,ce,re.data)}else if(y.isDataArrayTexture)if(Ae){if(Ie&&t.texStorage3D(r.TEXTURE_2D_ARRAY,k,we,z.width,z.height,z.depth),Oe)if(y.layerUpdates.size>0){const ee=wc(z.width,z.height,y.format,y.type);for(const ne of y.layerUpdates){const fe=z.data.subarray(ne*ee/z.data.BYTES_PER_ELEMENT,(ne+1)*ee/z.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ne,z.width,z.height,1,se,ce,fe)}y.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,z.width,z.height,z.depth,se,ce,z.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,we,z.width,z.height,z.depth,0,se,ce,z.data);else if(y.isData3DTexture)Ae?(Ie&&t.texStorage3D(r.TEXTURE_3D,k,we,z.width,z.height,z.depth),Oe&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,z.width,z.height,z.depth,se,ce,z.data)):t.texImage3D(r.TEXTURE_3D,0,we,z.width,z.height,z.depth,0,se,ce,z.data);else if(y.isFramebufferTexture){if(Ie)if(Ae)t.texStorage2D(r.TEXTURE_2D,k,we,z.width,z.height);else{let ee=z.width,ne=z.height;for(let fe=0;fe<k;fe++)t.texImage2D(r.TEXTURE_2D,fe,we,ee,ne,0,se,ce,null),ee>>=1,ne>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in r){const ee=r.canvas;if(ee.hasAttribute("layoutsubtree")||ee.setAttribute("layoutsubtree","true"),z.parentNode!==ee){ee.appendChild(z),h.add(y),ee.onpaint=ne=>{const fe=ne.changedElements;for(const xe of h)fe.includes(xe.image)&&(xe.needsUpdate=!0)},ee.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,z);else{const ne=r.RGBA,fe=r.RGBA,xe=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,ne,fe,xe,z)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(Ue.length>0){if(Ae&&Ie){const ee=Ye(Ue[0]);t.texStorage2D(r.TEXTURE_2D,k,we,ee.width,ee.height)}for(let ee=0,ne=Ue.length;ee<ne;ee++)re=Ue[ee],Ae?Oe&&t.texSubImage2D(r.TEXTURE_2D,ee,0,0,se,ce,re):t.texImage2D(r.TEXTURE_2D,ee,we,se,ce,re);y.generateMipmaps=!1}else if(Ae){if(Ie){const ee=Ye(z);t.texStorage2D(r.TEXTURE_2D,k,we,ee.width,ee.height)}Oe&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,se,ce,z)}else t.texImage2D(r.TEXTURE_2D,0,we,se,ce,z);m(y)&&M(q),he.__version=le.version,y.onUpdate&&y.onUpdate(y)}D.__version=y.version}function Ce(D,y,G){if(y.image.length!==6)return;const q=oe(D,y),J=y.source;t.bindTexture(r.TEXTURE_CUBE_MAP,D.__webglTexture,r.TEXTURE0+G);const le=i.get(J);if(J.version!==le.__version||q===!0){t.activeTexture(r.TEXTURE0+G);const he=He.getPrimaries(He.workingColorSpace),z=y.colorSpace===Ii?null:He.getPrimaries(y.colorSpace),se=y.colorSpace===Ii||he===z?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);const ce=y.isCompressedTexture||y.image[0].isCompressedTexture,we=y.image[0]&&y.image[0].isDataTexture,re=[];for(let te=0;te<6;te++)!ce&&!we?re[te]=f(y.image[te],!0,n.maxCubemapSize):re[te]=we?y.image[te].image:y.image[te],re[te]=bt(y,re[te]);const Ue=re[0],Ae=a.convert(y.format,y.colorSpace),Ie=a.convert(y.type),Oe=x(y.internalFormat,Ae,Ie,y.normalized,y.colorSpace),k=y.isVideoTexture!==!0,ee=le.__version===void 0||q===!0,ne=J.dataReady;let fe=E(y,Ue);ie(r.TEXTURE_CUBE_MAP,y);let xe;if(ce){k&&ee&&t.texStorage2D(r.TEXTURE_CUBE_MAP,fe,Oe,Ue.width,Ue.height);for(let te=0;te<6;te++){xe=re[te].mipmaps;for(let Re=0;Re<xe.length;Re++){const ve=xe[Re];y.format!==Yt?Ae!==null?k?ne&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re,0,0,ve.width,ve.height,Ae,ve.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re,Oe,ve.width,ve.height,0,ve.data):De("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?ne&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re,0,0,ve.width,ve.height,Ae,Ie,ve.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re,Oe,ve.width,ve.height,0,Ae,Ie,ve.data)}}}else{if(xe=y.mipmaps,k&&ee){xe.length>0&&fe++;const te=Ye(re[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,fe,Oe,te.width,te.height)}for(let te=0;te<6;te++)if(we){k?ne&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,re[te].width,re[te].height,Ae,Ie,re[te].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Oe,re[te].width,re[te].height,0,Ae,Ie,re[te].data);for(let Re=0;Re<xe.length;Re++){const ve=xe[Re].image[te].image;k?ne&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re+1,0,0,ve.width,ve.height,Ae,Ie,ve.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re+1,Oe,ve.width,ve.height,0,Ae,Ie,ve.data)}}else{k?ne&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Ae,Ie,re[te]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Oe,Ae,Ie,re[te]);for(let Re=0;Re<xe.length;Re++){const ve=xe[Re];k?ne&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re+1,0,0,Ae,Ie,ve.image[te]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re+1,Oe,Ae,Ie,ve.image[te])}}}m(y)&&M(r.TEXTURE_CUBE_MAP),le.__version=J.version,y.onUpdate&&y.onUpdate(y)}D.__version=y.version}function ge(D,y,G,q,J,le){const he=a.convert(G.format,G.colorSpace),z=a.convert(G.type),se=x(G.internalFormat,he,z,G.normalized,G.colorSpace),ce=i.get(y),we=i.get(G);if(we.__renderTarget=y,!ce.__hasExternalTextures){const re=Math.max(1,y.width>>le),Ue=Math.max(1,y.height>>le);J===r.TEXTURE_3D||J===r.TEXTURE_2D_ARRAY?t.texImage3D(J,le,se,re,Ue,y.depth,0,he,z,null):t.texImage2D(J,le,se,re,Ue,0,he,z,null)}t.bindFramebuffer(r.FRAMEBUFFER,D),ut(y)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,q,J,we.__webglTexture,0,rt(y)):(J===r.TEXTURE_2D||J>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,q,J,we.__webglTexture,le),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ee(D,y,G){if(r.bindRenderbuffer(r.RENDERBUFFER,D),y.depthBuffer){const q=y.depthTexture,J=q&&q.isDepthTexture?q.type:null,le=S(y.stencilBuffer,J),he=y.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;ut(y)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,rt(y),le,y.width,y.height):G?r.renderbufferStorageMultisample(r.RENDERBUFFER,rt(y),le,y.width,y.height):r.renderbufferStorage(r.RENDERBUFFER,le,y.width,y.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,he,r.RENDERBUFFER,D)}else{const q=y.textures;for(let J=0;J<q.length;J++){const le=q[J],he=a.convert(le.format,le.colorSpace),z=a.convert(le.type),se=x(le.internalFormat,he,z,le.normalized,le.colorSpace);ut(y)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,rt(y),se,y.width,y.height):G?r.renderbufferStorageMultisample(r.RENDERBUFFER,rt(y),se,y.width,y.height):r.renderbufferStorage(r.RENDERBUFFER,se,y.width,y.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ze(D,y,G){const q=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,D),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const J=i.get(y.depthTexture);if(J.__renderTarget=y,(!J.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),q){if(J.__webglInit===void 0&&(J.__webglInit=!0,y.depthTexture.addEventListener("dispose",A)),J.__webglTexture===void 0){J.__webglTexture=r.createTexture(),t.bindTexture(r.TEXTURE_CUBE_MAP,J.__webglTexture),ie(r.TEXTURE_CUBE_MAP,y.depthTexture);const ce=a.convert(y.depthTexture.format),we=a.convert(y.depthTexture.type);let re;y.depthTexture.format===yi?re=r.DEPTH_COMPONENT24:y.depthTexture.format===ji&&(re=r.DEPTH24_STENCIL8);for(let Ue=0;Ue<6;Ue++)r.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Ue,0,re,y.width,y.height,0,ce,we,null)}}else Z(y.depthTexture,0);const le=J.__webglTexture,he=rt(y),z=q?r.TEXTURE_CUBE_MAP_POSITIVE_X+G:r.TEXTURE_2D,se=y.depthTexture.format===ji?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(y.depthTexture.format===yi)ut(y)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,se,z,le,0,he):r.framebufferTexture2D(r.FRAMEBUFFER,se,z,le,0);else if(y.depthTexture.format===ji)ut(y)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,se,z,le,0,he):r.framebufferTexture2D(r.FRAMEBUFFER,se,z,le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function je(D){const y=i.get(D),G=D.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==D.depthTexture){const q=D.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),q){const J=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,q.removeEventListener("dispose",J)};q.addEventListener("dispose",J),y.__depthDisposeCallback=J}y.__boundDepthTexture=q}if(D.depthTexture&&!y.__autoAllocateDepthBuffer)if(G)for(let q=0;q<6;q++)Ze(y.__webglFramebuffer[q],D,q);else{const q=D.texture.mipmaps;q&&q.length>0?Ze(y.__webglFramebuffer[0],D,0):Ze(y.__webglFramebuffer,D,0)}else if(G){y.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer[q]),y.__webglDepthbuffer[q]===void 0)y.__webglDepthbuffer[q]=r.createRenderbuffer(),Ee(y.__webglDepthbuffer[q],D,!1);else{const J=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,le=y.__webglDepthbuffer[q];r.bindRenderbuffer(r.RENDERBUFFER,le),r.framebufferRenderbuffer(r.FRAMEBUFFER,J,r.RENDERBUFFER,le)}}else{const q=D.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=r.createRenderbuffer(),Ee(y.__webglDepthbuffer,D,!1);else{const J=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,le=y.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,le),r.framebufferRenderbuffer(r.FRAMEBUFFER,J,r.RENDERBUFFER,le)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Fe(D,y,G){const q=i.get(D);y!==void 0&&ge(q.__webglFramebuffer,D,D.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),G!==void 0&&je(D)}function vt(D){const y=D.texture,G=i.get(D),q=i.get(y);D.addEventListener("dispose",_);const J=D.textures,le=D.isWebGLCubeRenderTarget===!0,he=J.length>1;if(he||(q.__webglTexture===void 0&&(q.__webglTexture=r.createTexture()),q.__version=y.version,s.memory.textures++),le){G.__webglFramebuffer=[];for(let z=0;z<6;z++)if(y.mipmaps&&y.mipmaps.length>0){G.__webglFramebuffer[z]=[];for(let se=0;se<y.mipmaps.length;se++)G.__webglFramebuffer[z][se]=r.createFramebuffer()}else G.__webglFramebuffer[z]=r.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){G.__webglFramebuffer=[];for(let z=0;z<y.mipmaps.length;z++)G.__webglFramebuffer[z]=r.createFramebuffer()}else G.__webglFramebuffer=r.createFramebuffer();if(he)for(let z=0,se=J.length;z<se;z++){const ce=i.get(J[z]);ce.__webglTexture===void 0&&(ce.__webglTexture=r.createTexture(),s.memory.textures++)}if(D.samples>0&&ut(D)===!1){G.__webglMultisampledFramebuffer=r.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let z=0;z<J.length;z++){const se=J[z];G.__webglColorRenderbuffer[z]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,G.__webglColorRenderbuffer[z]);const ce=a.convert(se.format,se.colorSpace),we=a.convert(se.type),re=x(se.internalFormat,ce,we,se.normalized,se.colorSpace,D.isXRRenderTarget===!0),Ue=rt(D);r.renderbufferStorageMultisample(r.RENDERBUFFER,Ue,re,D.width,D.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+z,r.RENDERBUFFER,G.__webglColorRenderbuffer[z])}r.bindRenderbuffer(r.RENDERBUFFER,null),D.depthBuffer&&(G.__webglDepthRenderbuffer=r.createRenderbuffer(),Ee(G.__webglDepthRenderbuffer,D,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(le){t.bindTexture(r.TEXTURE_CUBE_MAP,q.__webglTexture),ie(r.TEXTURE_CUBE_MAP,y);for(let z=0;z<6;z++)if(y.mipmaps&&y.mipmaps.length>0)for(let se=0;se<y.mipmaps.length;se++)ge(G.__webglFramebuffer[z][se],D,y,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+z,se);else ge(G.__webglFramebuffer[z],D,y,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+z,0);m(y)&&M(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(he){for(let z=0,se=J.length;z<se;z++){const ce=J[z],we=i.get(ce);let re=r.TEXTURE_2D;(D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(re=D.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(re,we.__webglTexture),ie(re,ce),ge(G.__webglFramebuffer,D,ce,r.COLOR_ATTACHMENT0+z,re,0),m(ce)&&M(re)}t.unbindTexture()}else{let z=r.TEXTURE_2D;if((D.isWebGL3DRenderTarget||D.isWebGLArrayRenderTarget)&&(z=D.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(z,q.__webglTexture),ie(z,y),y.mipmaps&&y.mipmaps.length>0)for(let se=0;se<y.mipmaps.length;se++)ge(G.__webglFramebuffer[se],D,y,r.COLOR_ATTACHMENT0,z,se);else ge(G.__webglFramebuffer,D,y,r.COLOR_ATTACHMENT0,z,0);m(y)&&M(z),t.unbindTexture()}D.depthBuffer&&je(D)}function Mt(D){const y=D.textures;for(let G=0,q=y.length;G<q;G++){const J=y[G];if(m(J)){const le=w(D),he=i.get(J).__webglTexture;t.bindTexture(le,he),M(le),t.unbindTexture()}}}const ht=[],_t=[];function Ut(D){if(D.samples>0){if(ut(D)===!1){const y=D.textures,G=D.width,q=D.height;let J=r.COLOR_BUFFER_BIT;const le=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,he=i.get(D),z=y.length>1;if(z)for(let ce=0;ce<y.length;ce++)t.bindFramebuffer(r.FRAMEBUFFER,he.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ce,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,he.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ce,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer);const se=D.texture.mipmaps;se&&se.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let ce=0;ce<y.length;ce++){if(D.resolveDepthBuffer&&(D.depthBuffer&&(J|=r.DEPTH_BUFFER_BIT),D.stencilBuffer&&D.resolveStencilBuffer&&(J|=r.STENCIL_BUFFER_BIT)),z){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,he.__webglColorRenderbuffer[ce]);const we=i.get(y[ce]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,we,0)}r.blitFramebuffer(0,0,G,q,0,0,G,q,J,r.NEAREST),c===!0&&(ht.length=0,_t.length=0,ht.push(r.COLOR_ATTACHMENT0+ce),D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&(ht.push(le),_t.push(le),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,_t)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ht))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),z)for(let ce=0;ce<y.length;ce++){t.bindFramebuffer(r.FRAMEBUFFER,he.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ce,r.RENDERBUFFER,he.__webglColorRenderbuffer[ce]);const we=i.get(y[ce]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,he.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ce,r.TEXTURE_2D,we,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(D.depthBuffer&&D.storeMultisampledDepthBuffer===!1&&c){const y=D.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[y])}}}function rt(D){return Math.min(n.maxSamples,D.samples)}function ut(D){const y=i.get(D);return D.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function B(D){const y=s.render.frame;d.get(D)!==y&&(d.set(D,y),D.update())}function bt(D,y){const G=D.colorSpace,q=D.format,J=D.type;return D.isCompressedTexture===!0||D.isVideoTexture===!0||G!==Xr&&G!==Ii&&(He.getTransfer(G)===$e?(q!==Yt||J!==Ht)&&De("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",G)),y}function Ye(D){return typeof HTMLImageElement<"u"&&D instanceof HTMLImageElement?(l.width=D.naturalWidth||D.width,l.height=D.naturalHeight||D.height):typeof VideoFrame<"u"&&D instanceof VideoFrame?(l.width=D.displayWidth,l.height=D.displayHeight):(l.width=D.width,l.height=D.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=N,this.getTextureUnits=U,this.setTextureUnits=L,this.setTexture2D=Z,this.setTexture2DArray=H,this.setTexture3D=j,this.setTextureCube=Q,this.rebindTextures=Fe,this.setupRenderTarget=vt,this.updateRenderTargetMipmap=Mt,this.updateMultisampleRenderTarget=Ut,this.setupDepthRenderbuffer=je,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=ut,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function X0(r,e){function t(i,n=Ii){let a;const s=He.getTransfer(n);if(i===Ht)return r.UNSIGNED_BYTE;if(i===is)return r.UNSIGNED_SHORT_4_4_4_4;if(i===rs)return r.UNSIGNED_SHORT_5_5_5_1;if(i===Il)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===Nl)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===Dl)return r.BYTE;if(i===Ul)return r.SHORT;if(i===Vr)return r.UNSIGNED_SHORT;if(i===ts)return r.INT;if(i===li)return r.UNSIGNED_INT;if(i===ci)return r.FLOAT;if(i===hi)return r.HALF_FLOAT;if(i===Ll)return r.ALPHA;if(i===Fl)return r.RGB;if(i===Yt)return r.RGBA;if(i===yi)return r.DEPTH_COMPONENT;if(i===ji)return r.DEPTH_STENCIL;if(i===Ol)return r.RED;if(i===ns)return r.RED_INTEGER;if(i===qi)return r.RG;if(i===as)return r.RG_INTEGER;if(i===ss)return r.RGBA_INTEGER;if(i===Rn||i===Cn||i===Pn||i===Dn)if(s===$e)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Rn)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Cn)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Pn)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Dn)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Rn)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Cn)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Pn)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Dn)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===os||i===ls||i===cs||i===hs)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===os)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ls)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===cs)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===hs)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===us||i===ds||i===ps||i===fs||i===ms||i===Un||i===gs)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===us||i===ds)return s===$e?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===ps)return s===$e?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===fs)return a.COMPRESSED_R11_EAC;if(i===ms)return a.COMPRESSED_SIGNED_R11_EAC;if(i===Un)return a.COMPRESSED_RG11_EAC;if(i===gs)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===vs||i===_s||i===xs||i===ys||i===Ms||i===Ss||i===ws||i===bs||i===Ts||i===Es||i===As||i===Rs||i===Cs||i===Ps)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===vs)return s===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===_s)return s===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===xs)return s===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===ys)return s===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ms)return s===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ss)return s===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===ws)return s===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===bs)return s===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ts)return s===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Es)return s===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===As)return s===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Rs)return s===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Cs)return s===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ps)return s===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ds||i===Us||i===Is)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===Ds)return s===$e?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Us)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Is)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ns||i===Ls||i===In||i===Fs)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===Ns)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Ls)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===In)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Fs)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Wr?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:t}}const j0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,q0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class Y0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new gc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new di({vertexShader:j0,fragmentShader:q0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ei(new xa(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class $0 extends Yi{constructor(e,t){super();const i=this;let n=null,a=1,s=null,o="local-floor",c=1,l=null,d=null,h=null,u=null,p=null,g=null;const v=typeof XRWebGLBinding<"u",f=new Y0,m={},M=t.getContextAttributes();let w=null,x=null;const S=[],E=[],A=new Ge;let _=null,R=null;const T=new Wt;T.viewport=new it;const C=new Wt;C.viewport=new it;const P=[T,C],N=new ip;let U=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let K=S[Y];return K===void 0&&(K=new $s,S[Y]=K),K.getTargetRaySpace()},this.getControllerGrip=function(Y){let K=S[Y];return K===void 0&&(K=new $s,S[Y]=K),K.getGripSpace()},this.getHand=function(Y){let K=S[Y];return K===void 0&&(K=new $s,S[Y]=K),K.getHandSpace()};function F(Y){const K=E.indexOf(Y.inputSource);if(K===-1)return;const me=S[K];me!==void 0&&(me.update(Y.inputSource,Y.frame,l||s),me.dispatchEvent({type:Y.type,data:Y.inputSource}))}function I(){n.removeEventListener("select",F),n.removeEventListener("selectstart",F),n.removeEventListener("selectend",F),n.removeEventListener("squeeze",F),n.removeEventListener("squeezestart",F),n.removeEventListener("squeezeend",F),n.removeEventListener("end",I),n.removeEventListener("inputsourceschange",Z);for(let Y=0;Y<S.length;Y++){const K=E[Y];K!==null&&(E[Y]=null,S[Y].disconnect(K))}U=null,L=null,f.reset();for(const Y in m)delete m[Y];if(e.setRenderTarget(w),p=null,u=null,h=null,n=null,x=null,oe.stop(),i.isPresenting=!1,e.setPixelRatio(_),e.setSize(A.width,A.height,!1),R!==null){const Y=R.camera;Y.fov=R.fov,Y.zoom=R.zoom,Y.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){a=Y,i.isPresenting===!0&&De("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&De("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return h===null&&v&&(h=new XRWebGLBinding(n,t)),h},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(Y){if(n=Y,n!==null){if(w=e.getRenderTarget(),n.addEventListener("select",F),n.addEventListener("selectstart",F),n.addEventListener("selectend",F),n.addEventListener("squeeze",F),n.addEventListener("squeezestart",F),n.addEventListener("squeezeend",F),n.addEventListener("end",I),n.addEventListener("inputsourceschange",Z),M.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let K=null,me=null,Ce=null;M.depth&&(Ce=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=M.stencil?ji:yi,me=M.stencil?Wr:li);const ge={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:a};h=this.getBinding(),u=h.createProjectionLayer(ge),n.updateRenderState({layers:[u]}),e.setPixelRatio(1),e.setSize(u.textureWidth,u.textureHeight,!1),x=new $t(u.textureWidth,u.textureHeight,{format:Yt,type:Ht,depthTexture:new rn(u.textureWidth,u.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1,resolveStencilBuffer:u.ignoreDepthValues===!1,storeMultisampledDepthBuffer:u.ignoreDepthValues===!1,storeMultisampledStencilBuffer:u.ignoreDepthValues===!1})}else{const K={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(n,t,K),n.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new $t(p.framebufferWidth,p.framebufferHeight,{format:Yt,type:Ht,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,s=await n.requestReferenceSpace(o),oe.setContext(n),oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function Z(Y){for(let K=0;K<Y.removed.length;K++){const me=Y.removed[K],Ce=E.indexOf(me);Ce>=0&&(E[Ce]=null,S[Ce].disconnect(me))}for(let K=0;K<Y.added.length;K++){const me=Y.added[K];let Ce=E.indexOf(me);if(Ce===-1){for(let Ee=0;Ee<S.length;Ee++)if(Ee>=E.length){E.push(me),Ce=Ee;break}else if(E[Ee]===null){E[Ee]=me,Ce=Ee;break}if(Ce===-1)break}const ge=S[Ce];ge&&ge.connect(me)}}const H=new X,j=new X;function Q(Y,K,me){H.setFromMatrixPosition(K.matrixWorld),j.setFromMatrixPosition(me.matrixWorld);const Ce=H.distanceTo(j),ge=K.projectionMatrix.elements,Ee=me.projectionMatrix.elements,Ze=ge[14]/(ge[10]-1),je=ge[14]/(ge[10]+1),Fe=(ge[9]+1)/ge[5],vt=(ge[9]-1)/ge[5],Mt=(ge[8]-1)/ge[0],ht=(Ee[8]+1)/Ee[0],_t=Ze*Mt,Ut=Ze*ht,rt=Ce/(-Mt+ht),ut=rt*-Mt;if(K.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(ut),Y.translateZ(rt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),ge[10]===-1)Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const B=Ze+rt,bt=je+rt,Ye=_t-ut,D=Ut+(Ce-ut),y=Fe*je/bt*B,G=vt*je/bt*B;Y.projectionMatrix.makePerspective(Ye,D,y,G,B,bt),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function Me(Y,K){K===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(K.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(n===null)return;let K=Y.near,me=Y.far;f.texture!==null&&(f.depthNear>0&&(K=f.depthNear),f.depthFar>0&&(me=f.depthFar)),N.near=C.near=T.near=K,N.far=C.far=T.far=me,(U!==N.near||L!==N.far)&&(n.updateRenderState({depthNear:N.near,depthFar:N.far}),U=N.near,L=N.far),N.layers.mask=Y.layers.mask|6,T.layers.mask=N.layers.mask&-5,C.layers.mask=N.layers.mask&-3;const Ce=Y.parent,ge=N.cameras;Me(N,Ce);for(let Ee=0;Ee<ge.length;Ee++)Me(ge[Ee],Ce);ge.length===2?Q(N,T,C):N.projectionMatrix.copy(T.projectionMatrix),R===null&&Y.isPerspectiveCamera&&(R={camera:Y,fov:Y.fov,zoom:Y.zoom}),pe(Y,N,Ce)};function pe(Y,K,me){me===null?Y.matrix.copy(K.matrixWorld):(Y.matrix.copy(me.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(K.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Hs*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return N},this.getFoveation=function(){if(!(u===null&&p===null))return c},this.setFoveation=function(Y){c=Y,u!==null&&(u.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(N)},this.getCameraTexture=function(Y){return m[Y]};let Le=null;function ie(Y,K){if(d=K.getViewerPose(l||s),g=K,d!==null){const me=d.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let Ce=!1;me.length!==N.cameras.length&&(N.cameras.length=0,Ce=!0);for(let Ee=0;Ee<me.length;Ee++){const Ze=me[Ee];let je=null;if(p!==null)je=p.getViewport(Ze);else{const vt=h.getViewSubImage(u,Ze);je=vt.viewport,Ee===0&&(e.setRenderTargetTextures(x,vt.colorTexture,vt.depthStencilTexture),e.setRenderTarget(x))}let Fe=P[Ee];Fe===void 0&&(Fe=new Wt,Fe.layers.enable(Ee),Fe.viewport=new it,P[Ee]=Fe),Fe.matrix.fromArray(Ze.transform.matrix),Fe.matrix.decompose(Fe.position,Fe.quaternion,Fe.scale),Fe.projectionMatrix.fromArray(Ze.projectionMatrix),Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert(),Fe.viewport.set(je.x,je.y,je.width,je.height),Ee===0&&(N.matrix.copy(Fe.matrix),N.matrix.decompose(N.position,N.quaternion,N.scale)),Ce===!0&&N.cameras.push(Fe)}const ge=n.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&v){h=i.getBinding();const Ee=h.getDepthInformation(me[0]);Ee&&Ee.isValid&&Ee.texture&&f.init(Ee,n.renderState)}if(ge&&ge.includes("camera-access")&&v){e.state.unbindTexture(),h=i.getBinding();for(let Ee=0;Ee<me.length;Ee++){const Ze=me[Ee].camera;if(Ze){let je=m[Ze];je||(je=new gc,m[Ze]=je);const Fe=h.getCameraImage(Ze);je.sourceTexture=Fe}}}}for(let me=0;me<S.length;me++){const Ce=E[me],ge=S[me];Ce!==null&&ge!==void 0&&ge.update(Ce,K,l||s)}Le&&Le(Y,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null}const oe=new bc;oe.setAnimationLoop(ie),this.setAnimationLoop=function(Y){Le=Y},this.dispose=function(){}}}const Z0=new ot,Qc=new Ne;Qc.set(-1,0,0,0,1,0,0,0,1);function J0(r,e){function t(f,m){f.matrixAutoUpdate===!0&&f.updateMatrix(),m.value.copy(f.matrix)}function i(f,m){m.color.getRGB(f.fogColor.value,_c(r)),m.isFog?(f.fogNear.value=m.near,f.fogFar.value=m.far):m.isFogExp2&&(f.fogDensity.value=m.density)}function n(f,m,M,w,x){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?a(f,m):m.isMeshLambertMaterial?(a(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(a(f,m),h(f,m)):m.isMeshPhongMaterial?(a(f,m),d(f,m),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(a(f,m),u(f,m),m.isMeshPhysicalMaterial&&p(f,m,x)):m.isMeshMatcapMaterial?(a(f,m),g(f,m)):m.isMeshDepthMaterial?a(f,m):m.isMeshDistanceMaterial?(a(f,m),v(f,m)):m.isMeshNormalMaterial?a(f,m):m.isLineBasicMaterial?(s(f,m),m.isLineDashedMaterial&&o(f,m)):m.isPointsMaterial?c(f,m,M,w):m.isSpriteMaterial?l(f,m):m.isShadowMaterial?(f.color.value.copy(m.color),f.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(f,m){f.opacity.value=m.opacity,m.color&&f.diffuse.value.copy(m.color),m.emissive&&f.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.bumpMap&&(f.bumpMap.value=m.bumpMap,t(m.bumpMap,f.bumpMapTransform),f.bumpScale.value=m.bumpScale,m.side===It&&(f.bumpScale.value*=-1)),m.normalMap&&(f.normalMap.value=m.normalMap,t(m.normalMap,f.normalMapTransform),f.normalScale.value.copy(m.normalScale),m.side===It&&f.normalScale.value.negate()),m.displacementMap&&(f.displacementMap.value=m.displacementMap,t(m.displacementMap,f.displacementMapTransform),f.displacementScale.value=m.displacementScale,f.displacementBias.value=m.displacementBias),m.emissiveMap&&(f.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,f.emissiveMapTransform)),m.specularMap&&(f.specularMap.value=m.specularMap,t(m.specularMap,f.specularMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest);const M=e.get(m),w=M.envMap,x=M.envMapRotation;w&&(f.envMap.value=w,f.envMapRotation.value.setFromMatrix4(Z0.makeRotationFromEuler(x)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Qc),f.reflectivity.value=m.reflectivity,f.ior.value=m.ior,f.refractionRatio.value=m.refractionRatio),m.lightMap&&(f.lightMap.value=m.lightMap,f.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,f.lightMapTransform)),m.aoMap&&(f.aoMap.value=m.aoMap,f.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,f.aoMapTransform))}function s(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform))}function o(f,m){f.dashSize.value=m.dashSize,f.totalSize.value=m.dashSize+m.gapSize,f.scale.value=m.scale}function c(f,m,M,w){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.size.value=m.size*M,f.scale.value=w*.5,m.map&&(f.map.value=m.map,t(m.map,f.uvTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function l(f,m){f.diffuse.value.copy(m.color),f.opacity.value=m.opacity,f.rotation.value=m.rotation,m.map&&(f.map.value=m.map,t(m.map,f.mapTransform)),m.alphaMap&&(f.alphaMap.value=m.alphaMap,t(m.alphaMap,f.alphaMapTransform)),m.alphaTest>0&&(f.alphaTest.value=m.alphaTest)}function d(f,m){f.specular.value.copy(m.specular),f.shininess.value=Math.max(m.shininess,1e-4)}function h(f,m){m.gradientMap&&(f.gradientMap.value=m.gradientMap)}function u(f,m){f.metalness.value=m.metalness,m.metalnessMap&&(f.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,f.metalnessMapTransform)),f.roughness.value=m.roughness,m.roughnessMap&&(f.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,f.roughnessMapTransform)),m.envMap&&(f.envMapIntensity.value=m.envMapIntensity)}function p(f,m,M){f.ior.value=m.ior,m.sheen>0&&(f.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),f.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(f.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,f.sheenColorMapTransform)),m.sheenRoughnessMap&&(f.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,f.sheenRoughnessMapTransform))),m.clearcoat>0&&(f.clearcoat.value=m.clearcoat,f.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(f.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,f.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(f.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===It&&f.clearcoatNormalScale.value.negate())),m.dispersion>0&&(f.dispersion.value=m.dispersion),m.retroreflectivity>0&&(f.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(f.iridescence.value=m.iridescence,f.iridescenceIOR.value=m.iridescenceIOR,f.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(f.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,f.iridescenceMapTransform)),m.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),m.transmission>0&&(f.transmission.value=m.transmission,f.transmissionSamplerMap.value=M.texture,f.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(f.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,f.transmissionMapTransform)),f.thickness.value=m.thickness,m.thicknessMap&&(f.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=m.attenuationDistance,f.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(f.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(f.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=m.specularIntensity,f.specularColor.value.copy(m.specularColor),m.specularColorMap&&(f.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,f.specularColorMapTransform)),m.specularIntensityMap&&(f.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,f.specularIntensityMapTransform))}function g(f,m){m.matcap&&(f.matcap.value=m.matcap)}function v(f,m){const M=e.get(m).light;f.referencePosition.value.setFromMatrixPosition(M.matrixWorld),f.nearDistance.value=M.shadow.camera.near,f.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function K0(r,e,t,i){let n={},a={},s=[];const o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,S){const E=S.program;i.uniformBlockBinding(x,E)}function l(x,S){let E=n[x.id];E===void 0&&(f(x),E=d(x),n[x.id]=E,x.addEventListener("dispose",M));const A=S.program;i.updateUBOMapping(x,A);const _=e.render.frame;a[x.id]!==_&&(u(x),a[x.id]=_)}function d(x){const S=h();x.__bindingPointIndex=S;const E=r.createBuffer(),A=x.__size,_=x.usage;return r.bindBuffer(r.UNIFORM_BUFFER,E),r.bufferData(r.UNIFORM_BUFFER,A,_),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,S,E),E}function h(){for(let x=0;x<o;x++)if(s.indexOf(x)===-1)return s.push(x),x;return Xe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(x){const S=n[x.id],E=x.uniforms,A=x.__cache;r.bindBuffer(r.UNIFORM_BUFFER,S);for(let _=0,R=E.length;_<R;_++){const T=E[_];if(Array.isArray(T))for(let C=0,P=T.length;C<P;C++)p(T[C],_,C,A);else p(T,_,0,A)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function p(x,S,E,A){if(v(x,S,E,A)===!0){const _=x.__offset,R=x.value;if(Array.isArray(R)){let T=0;for(let C=0;C<R.length;C++){const P=R[C],N=m(P);g(P,x.__data,T),typeof P!="number"&&typeof P!="boolean"&&!P.isMatrix3&&!ArrayBuffer.isView(P)&&(T+=N.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(R,x.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,_,x.__data)}}function g(x,S,E){typeof x=="number"||typeof x=="boolean"?S[0]=x:x.isMatrix3?(S[0]=x.elements[0],S[1]=x.elements[1],S[2]=x.elements[2],S[3]=0,S[4]=x.elements[3],S[5]=x.elements[4],S[6]=x.elements[5],S[7]=0,S[8]=x.elements[6],S[9]=x.elements[7],S[10]=x.elements[8],S[11]=0):ArrayBuffer.isView(x)?S.set(new x.constructor(x.buffer,x.byteOffset,S.length)):x.toArray(S,E)}function v(x,S,E,A){const _=x.value,R=S+"_"+E;if(A[R]===void 0)return typeof _=="number"||typeof _=="boolean"?A[R]=_:ArrayBuffer.isView(_)?A[R]=_.slice():A[R]=_.clone(),!0;{const T=A[R];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return A[R]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function f(x){const S=x.uniforms;let E=0;const A=16;for(let R=0,T=S.length;R<T;R++){const C=Array.isArray(S[R])?S[R]:[S[R]];for(let P=0,N=C.length;P<N;P++){const U=C[P],L=Array.isArray(U.value)?U.value:[U.value];for(let F=0,I=L.length;F<I;F++){const Z=L[F],H=m(Z),j=E%A,Q=j%H.boundary,Me=j+Q;E+=Q,Me!==0&&A-Me<H.storage&&(E+=A-Me),U.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),U.__offset=E,E+=H.storage}}}const _=E%A;return _>0&&(E+=A-_),x.__size=E,x.__cache={},this}function m(x){const S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=48,S.storage=48):x.isMatrix4?(S.boundary=64,S.storage=64):x.isTexture?De("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(S.boundary=16,S.storage=x.byteLength):De("WebGLRenderer: Unsupported uniform value type.",x),S}function M(x){const S=x.target;S.removeEventListener("dispose",M);const E=s.indexOf(S.__bindingPointIndex);s.splice(E,1),r.deleteBuffer(n[S.id]),delete n[S.id],delete a[S.id]}function w(){for(const x in n)r.deleteBuffer(n[x]);s=[],n={},a={}}return{bind:c,update:l,dispose:w}}const Q0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let mi=null;function ev(){return mi===null&&(mi=new Vd(Q0,16,16,qi,hi),mi.name="DFG_LUT",mi.minFilter=xt,mi.magFilter=xt,mi.wrapS=_i,mi.wrapT=_i,mi.generateMipmaps=!1,mi.needsUpdate=!0),mi}class tv{constructor(e={}){const{canvas:t=_d(),context:i=null,depth:n=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:u=!1,outputBufferType:p=Ht}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=s;const v=p,f=new Set([ss,as,ns]),m=new Set([Ht,li,Vr,Wr,is,rs]),M=new Uint32Array(4),w=new Int32Array(4),x=new X;let S=null,E=null;const A=[],_=[];let R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let C=!1,P=null,N=null,U=null,L=null;this._outputColorSpace=Gt;let F=0,I=0,Z=null,H=-1,j=null;const Q=new it,Me=new it;let pe=null;const Le=new We(0);let ie=0,oe=t.width,Y=t.height,K=1,me=null,Ce=null;const ge=new it(0,0,oe,Y),Ee=new it(0,0,oe,Y);let Ze=!1;const je=new cc;let Fe=!1,vt=!1;const Mt=new ot,ht=new X,_t=new it,Ut={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let rt=!1;function ut(){return Z===null?K:1}let B=i;function bt(b,O){return t.getContext(b,O)}let Ye,D,y,G,q,J,le,he,z,se,ce,we,re,Ue,Ae,Ie,Oe,k,ee,ne,fe,xe,te;try{const b={alpha:!0,depth:n,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ha}`),t.addEventListener("webglcontextlost",ft,!1),t.addEventListener("webglcontextrestored",qe,!1),t.addEventListener("webglcontextcreationerror",jt,!1),B===null){const O="webgl2";if(B=bt(O,b),B===null)throw bt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Re()}catch(b){throw t.removeEventListener("webglcontextlost",ft,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",jt,!1),Xe("WebGLRenderer: "+b.message),b}function Re(){Ye=new eg(B),Ye.init(),fe=new X0(B,Ye),D=new Wm(B,Ye,e,fe),y=new V0(B,Ye),D.reversedDepthBuffer&&u&&y.buffers.depth.setReversed(!0),N=B.createFramebuffer(),U=B.createFramebuffer(),L=B.createFramebuffer(),G=new rg(B),q=new C0,J=new W0(B,Ye,y,q,D,fe,G),le=new Qm(T),he=new np(B),xe=new Gm(B,he),z=new tg(B,he,G,xe),se=new ag(B,z,he,xe,G),k=new ng(B,D,J),Ae=new Xm(q),ce=new R0(T,le,Ye,D,xe,Ae),we=new J0(T,q),re=new D0,Ue=new O0(Ye),Oe=new Hm(T,le,y,se,g,c),Ie=new G0(T,se,D),te=new K0(B,G,D,y),ee=new Vm(B,Ye,G),ne=new ig(B,Ye,G),G.programs=ce.programs,T.capabilities=D,T.extensions=Ye,T.properties=q,T.renderLists=re,T.shadowMap=Ie,T.state=y,T.info=G}v!==Ht&&(R=new og(v,t.width,t.height,o,n,a));const ve=new $0(T,B);this.xr=ve,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const b=Ye.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Ye.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(b){b!==void 0&&(K=b,this.setSize(oe,Y,!1))},this.getSize=function(b){return b.set(oe,Y)},this.setSize=function(b,O,$=!0){if(ve.isPresenting){De("WebGLRenderer: Can't change size while VR device is presenting.");return}oe=b,Y=O,t.width=Math.floor(b*K),t.height=Math.floor(O*K),$===!0&&(t.style.width=b+"px",t.style.height=O+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,b,O)},this.getDrawingBufferSize=function(b){return b.set(oe*K,Y*K).floor()},this.setDrawingBufferSize=function(b,O,$){oe=b,Y=O,K=$,t.width=Math.floor(b*$),t.height=Math.floor(O*$),this.setViewport(0,0,b,O)},this.setEffects=function(b){if(v===Ht){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let O=0;O<b.length;O++)if(b[O].isOutputPass===!0){De("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(Q)},this.getViewport=function(b){return b.copy(ge)},this.setViewport=function(b,O,$,W){b.isVector4?ge.set(b.x,b.y,b.z,b.w):ge.set(b,O,$,W),y.viewport(Q.copy(ge).multiplyScalar(K).round())},this.getScissor=function(b){return b.copy(Ee)},this.setScissor=function(b,O,$,W){b.isVector4?Ee.set(b.x,b.y,b.z,b.w):Ee.set(b,O,$,W),y.scissor(Me.copy(Ee).multiplyScalar(K).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(b){y.setScissorTest(Ze=b)},this.setOpaqueSort=function(b){me=b},this.setTransparentSort=function(b){Ce=b},this.getClearColor=function(b){return b.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(b=!0,O=!0,$=!0){let W=0;if(b){let V=!1;if(Z!==null){const ae=Z.texture.format;V=f.has(ae)}if(V){const ae=Z.texture.type,de=m.has(ae),_e=Oe.getClearColor(),Se=Oe.getClearAlpha(),Pe=_e.r,Be=_e.g,Ve=_e.b;de?(M[0]=Pe,M[1]=Be,M[2]=Ve,M[3]=Se,B.clearBufferuiv(B.COLOR,0,M)):(w[0]=Pe,w[1]=Be,w[2]=Ve,w[3]=Se,B.clearBufferiv(B.COLOR,0,w))}else W|=B.COLOR_BUFFER_BIT}O&&(W|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(W|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&B.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),P=b},this.dispose=function(){t.removeEventListener("webglcontextlost",ft,!1),t.removeEventListener("webglcontextrestored",qe,!1),t.removeEventListener("webglcontextcreationerror",jt,!1),Oe.dispose(),re.dispose(),Ue.dispose(),q.dispose(),le.dispose(),se.dispose(),xe.dispose(),te.dispose(),ce.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",Lo),ve.removeEventListener("sessionend",Fo),zi.stop()};function ft(b){b.preventDefault(),zl("WebGLRenderer: Context Lost."),C=!0}function qe(){zl("WebGLRenderer: Context Restored."),C=!1;const b=G.autoReset,O=Ie.enabled,$=Ie.autoUpdate,W=Ie.needsUpdate,V=Ie.type;Re(),G.autoReset=b,Ie.enabled=O,Ie.autoUpdate=$,Ie.needsUpdate=W,Ie.type=V}function jt(b){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ii(b){const O=b.target;O.removeEventListener("dispose",ii),wh(O)}function wh(b){bh(b),q.remove(b)}function bh(b){const O=q.get(b).programs;O!==void 0&&(O.forEach(function($){ce.releaseProgram($)}),b.isShaderMaterial&&ce.releaseShaderCache(b))}this.renderBufferDirect=function(b,O,$,W,V,ae){O===null&&(O=Ut);const de=V.isMesh&&V.matrixWorld.determinantAffine()<0,_e=Ah(b,O,$,W,V);y.setMaterial(W,de);let Se=$.index,Pe=1;if(W.wireframe===!0){if(Se=z.getWireframeAttribute($),Se===void 0)return;Pe=2}const Be=$.drawRange,Ve=$.attributes.position;let Te=Be.start*Pe,Je=(Be.start+Be.count)*Pe;ae!==null&&(Te=Math.max(Te,ae.start*Pe),Je=Math.min(Je,(ae.start+ae.count)*Pe)),Se!==null?(Te=Math.max(Te,0),Je=Math.min(Je,Se.count)):Ve!=null&&(Te=Math.max(Te,0),Je=Math.min(Je,Ve.count));const dt=Je-Te;if(dt<0||dt===1/0)return;xe.setup(V,W,_e,$,Se);let et,tt=ee;if(Se!==null&&(et=he.get(Se),tt=ne,tt.setIndex(et)),V.isMesh)W.wireframe===!0?(y.setLineWidth(W.wireframeLinewidth*ut()),tt.setMode(B.LINES)):tt.setMode(B.TRIANGLES);else if(V.isLine){let at=W.linewidth;at===void 0&&(at=1),y.setLineWidth(at*ut()),V.isLineSegments?tt.setMode(B.LINES):V.isLineLoop?tt.setMode(B.LINE_LOOP):tt.setMode(B.LINE_STRIP)}else V.isPoints?tt.setMode(B.POINTS):V.isSprite&&tt.setMode(B.TRIANGLES);if(V.isBatchedMesh)if(Ye.get("WEBGL_multi_draw"))tt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const at=V._multiDrawStarts,be=V._multiDrawCounts,Ct=V._multiDrawCount,Hi=Se?he.get(Se).bytesPerElement:1,kt=q.get(W).currentProgram.getUniforms();for(let ri=0;ri<Ct;ri++)kt.setValue(B,"_gl_DrawID",ri),tt.render(at[ri]/Hi,be[ri])}else if(V.isInstancedMesh)tt.renderInstances(Te,dt,V.count);else if($.isInstancedBufferGeometry){const at=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,be=Math.min($.instanceCount,at);tt.renderInstances(Te,dt,be)}else tt.render(Te,dt)};function No(b,O,$,W){P!==null&&b.isNodeMaterial&&P.setObject(W,b),Fe===!0&&Ae.setState(b,$,!1),b.transparent===!0&&b.side===qt&&b.forceSinglePass===!1?(b.side=It,b.needsUpdate=!0,hn(b,O,W),b.side=Wi,b.needsUpdate=!0,hn(b,O,W),b.side=qt):hn(b,O,W)}this.compile=function(b,O,$=null){$===null&&($=b),P!==null&&P.renderStart(b,O,$),E=Ue.get($),E.init(O),_.push(E),$.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(E.pushLight(V),V.castShadow&&E.pushShadow(V))}),b!==$&&b.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(E.pushLight(V),V.castShadow&&E.pushShadow(V))}),E.setupLights(),P!==null&&P.updateLights(E.state.lightsArray),vt=this.localClippingEnabled,Fe=Ae.init(this.clippingPlanes,vt),Fe===!0&&Ae.setGlobalState(this.clippingPlanes,O),P!==null&&Ie.render(E.state.shadowsArray,$,O);const W=new Set;return b.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const ae=V.material;if(ae)if(Array.isArray(ae))for(let de=0;de<ae.length;de++){const _e=ae[de];No(_e,$,O,V),W.add(_e)}else No(ae,$,O,V),W.add(ae)}),E=_.pop(),P!==null&&P.renderEnd(),W},this.compileAsync=function(b,O,$=null){const W=this.compile(b,O,$);return new Promise(V=>{function ae(){if(W.forEach(function(de){const _e=q.get(de).currentProgram;(_e===void 0||_e.isReady())&&W.delete(de)}),W.size===0){V(b);return}setTimeout(ae,10)}Ye.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let ya=null;function Th(b){ya&&ya(b)}function Lo(){zi.stop()}function Fo(){zi.start()}const zi=new bc;zi.setAnimationLoop(Th),typeof self<"u"&&zi.setContext(self),this.setAnimationLoop=function(b){ya=b,ve.setAnimationLoop(b),b===null?zi.stop():zi.start()},ve.addEventListener("sessionstart",Lo),ve.addEventListener("sessionend",Fo),this.render=function(b,O){if(O!==void 0&&O.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;P!==null&&P.renderStart(b,O);const $=ve.enabled===!0&&ve.isPresenting===!0,W=R!==null&&(Z===null||$)&&R.begin(T,Z);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(O),O=ve.getCamera()),b.isScene===!0&&b.onBeforeRender(T,b,O,Z),E=Ue.get(b,_.length),E.init(O),E.state.textureUnits=J.getTextureUnits(),_.push(E),Mt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),je.setFromProjectionMatrix(Mt,ui,O.reversedDepth),vt=this.localClippingEnabled,Fe=Ae.init(this.clippingPlanes,vt),S=re.get(b,A.length),S.init(),A.push(S),ve.enabled===!0&&ve.isPresenting===!0){const ae=T.xr.getDepthSensingMesh();ae!==null&&Ma(ae,O,-1/0,T.sortObjects)}Ma(b,O,0,T.sortObjects),S.finish(),P!==null&&P.updateLights(E.state.lightsArray),T.sortObjects===!0&&S.sort(me,Ce),rt=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,rt&&Oe.addToRenderList(S,b),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Fe===!0&&Ae.beginShadows();const V=E.state.shadowsArray;if(Ie.render(V,b,O),Fe===!0&&Ae.endShadows(),(W&&R.hasRenderPass())===!1){const ae=S.opaque,de=S.transmissive;if(E.setupLights(),O.isArrayCamera){const _e=O.cameras;if(de.length>0)for(let Se=0,Pe=_e.length;Se<Pe;Se++){const Be=_e[Se];ko(ae,de,b,Be)}rt&&Oe.render(b);for(let Se=0,Pe=_e.length;Se<Pe;Se++){const Be=_e[Se];Oo(S,b,Be,Be.viewport)}}else de.length>0&&ko(ae,de,b,O),rt&&Oe.render(b),Oo(S,b,O)}Z!==null&&I===0&&(J.updateMultisampleRenderTarget(Z),J.updateRenderTargetMipmap(Z)),W&&R.end(T),b.isScene===!0&&b.onAfterRender(T,b,O),xe.resetDefaultState(),H=-1,j=null,_.pop(),_.length>0?(E=_[_.length-1],J.setTextureUnits(E.state.textureUnits),Fe===!0&&Ae.setGlobalState(T.clippingPlanes,E.state.camera)):E=null,A.pop(),A.length>0?S=A[A.length-1]:S=null,P!==null&&P.renderEnd()};function Ma(b,O,$,W){if(b.visible===!1)return;if(b.layers.test(O.layers)){if(b.isGroup)$=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(O);else if(b.isLightProbeGrid)E.pushLightProbeGrid(b);else if(b.isLight)E.pushLight(b),b.castShadow&&E.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||b.intersectsFrustum(je)){W&&_t.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Mt);const ae=se.update(b),de=b.material;de.visible&&S.push(b,ae,de,$,_t.z,null,O)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||b.intersectsFrustum(je))){const ae=se.update(b),de=b.material;if(W&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),_t.copy(b.boundingSphere.center)):(ae.boundingSphere===null&&ae.computeBoundingSphere(),_t.copy(ae.boundingSphere.center)),_t.applyMatrix4(b.matrixWorld).applyMatrix4(Mt)),Array.isArray(de)){const _e=ae.groups;for(let Se=0,Pe=_e.length;Se<Pe;Se++){const Be=_e[Se],Ve=de[Be.materialIndex];Ve&&Ve.visible&&S.push(b,ae,Ve,$,_t.z,Be,O)}}else de.visible&&S.push(b,ae,de,$,_t.z,null,O)}}const V=b.children;for(let ae=0,de=V.length;ae<de;ae++)Ma(V[ae],O,$,W)}function Oo(b,O,$,W){const{opaque:V,transmissive:ae,transparent:de}=b;E.setupLightsView($),Fe===!0&&Ae.setGlobalState(T.clippingPlanes,$),W&&y.viewport(Q.copy(W)),V.length>0&&cn(V,O,$),ae.length>0&&cn(ae,O,$),de.length>0&&cn(de,O,$),y.buffers.depth.setTest(!0),y.buffers.depth.setMask(!0),y.buffers.color.setMask(!0),y.setPolygonOffset(!1)}function ko(b,O,$,W){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[W.id]===void 0){const Ve=Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[W.id]=new $t(1,1,{generateMipmaps:!0,type:Ve?hi:Ht,minFilter:xi,samples:Math.max(4,D.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:He.workingColorSpace})}const V=E.state.transmissionRenderTarget[W.id],ae=W.viewport||Q;V.setSize(ae.z*T.transmissionResolutionScale,ae.w*T.transmissionResolutionScale);const de=T.getRenderTarget(),_e=T.getActiveCubeFace(),Se=T.getActiveMipmapLevel();T.setRenderTarget(V),T.getClearColor(Le),ie=T.getClearAlpha(),ie<1&&T.setClearColor(16777215,.5),T.clear(),rt&&Oe.render($);const Pe=T.toneMapping;T.toneMapping=oi;const Be=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),E.setupLightsView(W),Fe===!0&&Ae.setGlobalState(T.clippingPlanes,W),cn(b,$,W),J.updateMultisampleRenderTarget(V),J.updateRenderTargetMipmap(V),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let Te=0,Je=O.length;Te<Je;Te++){const dt=O[Te],{object:et,geometry:tt,material:at,group:be}=dt;if(at.side===qt&&et.layers.test(W.layers)){const Ct=at.side;at.side=It,at.needsUpdate=!0,Bo(et,$,W,tt,at,be),at.side=Ct,at.needsUpdate=!0,Ve=!0}}Ve===!0&&(J.updateMultisampleRenderTarget(V),J.updateRenderTargetMipmap(V))}T.setRenderTarget(de,_e,Se),T.setClearColor(Le,ie),Be!==void 0&&(W.viewport=Be),T.toneMapping=Pe}function cn(b,O,$){const W=O.isScene===!0?O.overrideMaterial:null;for(let V=0,ae=b.length;V<ae;V++){const de=b[V],{object:_e,geometry:Se,group:Pe}=de;let Be=de.material;Be.allowOverride===!0&&W!==null&&(Be=W),_e.layers.test($.layers)&&Bo(_e,O,$,Se,Be,Pe)}}function Bo(b,O,$,W,V,ae){P!==null&&V.isNodeMaterial&&P.setObject(b,V),b.onBeforeRender(T,O,$,W,V,ae),b.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),V.onBeforeRender(T,O,$,W,b,ae),V.transparent===!0&&V.side===qt&&V.forceSinglePass===!1?(V.side=It,V.needsUpdate=!0,T.renderBufferDirect($,O,W,V,b,ae),V.side=Wi,V.needsUpdate=!0,T.renderBufferDirect($,O,W,V,b,ae),V.side=qt):T.renderBufferDirect($,O,W,V,b,ae),b.onAfterRender(T,O,$,W,V,ae)}function hn(b,O,$){O.isScene!==!0&&(O=Ut);const W=q.get(b),V=E.state.lights,ae=E.state.shadowsArray,de=V.state.version,_e=ce.getParameters(b,V.state,ae,O,$,E.state.lightProbeGridArray),Se=ce.getProgramCacheKey(_e);let Pe=W.programs;W.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?O.environment:null,W.fog=O.fog;const Be=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;W.envMap=le.get(b.envMap||W.environment,Be),W.envMapRotation=W.environment!==null&&b.envMap===null?O.environmentRotation:b.envMapRotation,Pe===void 0&&(b.addEventListener("dispose",ii),Pe=new Map,W.programs=Pe);let Ve=Pe.get(Se);if(Ve!==void 0){if(W.currentProgram===Ve&&W.lightsStateVersion===de)return Ho(b,_e),Ve}else _e.uniforms=ce.getUniforms(b),P!==null&&b.isNodeMaterial&&P.build(b,$,_e),b.onBeforeCompile(_e,T),Ve=ce.acquireProgram(_e,Se),Pe.set(Se,Ve),W.uniforms=_e.uniforms;const Te=W.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Te.clippingPlanes=Ae.uniform),Ho(b,_e),W.needsLights=Ch(b),W.lightsStateVersion=de,W.needsLights&&(Te.ambientLightColor.value=V.state.ambient,Te.lightProbe.value=V.state.probe,Te.sunLights.value=V.state.sun,Te.sunLightShadows.value=V.state.sunShadow,Te.directionalLights.value=V.state.directional,Te.directionalLightShadows.value=V.state.directionalShadow,Te.spotLights.value=V.state.spot,Te.spotLightShadows.value=V.state.spotShadow,Te.rectAreaLights.value=V.state.rectArea,Te.ltc_1.value=V.state.rectAreaLTC1,Te.ltc_2.value=V.state.rectAreaLTC2,Te.pointLights.value=V.state.point,Te.pointLightShadows.value=V.state.pointShadow,Te.hemisphereLights.value=V.state.hemi,Te.sunShadowMatrix.value=V.state.sunShadowMatrix,Te.sunShadowCascade.value=V.state.sunShadowCascade,Te.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Te.spotLightMatrix.value=V.state.spotLightMatrix,Te.spotLightMap.value=V.state.spotLightMap,Te.pointShadowMatrix.value=V.state.pointShadowMatrix),W.lightProbeGrid=E.state.lightProbeGridArray.length>0,W.currentProgram=Ve,W.uniformsList=null,Ve}function zo(b){if(b.uniformsList===null){const O=b.currentProgram.getUniforms();b.uniformsList=ua.seqWithValue(O.seq,b.uniforms)}return b.uniformsList}function Ho(b,O){const $=q.get(b);$.outputColorSpace=O.outputColorSpace,$.batching=O.batching,$.batchingColor=O.batchingColor,$.instancing=O.instancing,$.instancingColor=O.instancingColor,$.instancingMorph=O.instancingMorph,$.skinning=O.skinning,$.morphTargets=O.morphTargets,$.morphNormals=O.morphNormals,$.morphColors=O.morphColors,$.morphTargetsCount=O.morphTargetsCount,$.numClippingPlanes=O.numClippingPlanes,$.numIntersection=O.numClipIntersection,$.vertexAlphas=O.vertexAlphas,$.vertexTangents=O.vertexTangents,$.toneMapping=O.toneMapping}function Eh(b,O){if(b.length===0)return null;if(b.length===1)return b[0].texture!==null?b[0]:null;x.setFromMatrixPosition(O.matrixWorld);for(let $=0,W=b.length;$<W;$++){const V=b[$];if(V.texture!==null&&V.boundingBox.containsPoint(x))return V}return null}function Ah(b,O,$,W,V){O.isScene!==!0&&(O=Ut),J.resetTextureUnits();const ae=O.fog,de=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?O.environment:null,_e=Z===null?T.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:He.workingColorSpace,Se=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Pe=le.get(W.envMap||de,Se),Be=W.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Ve=!!$.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Te=!!$.morphAttributes.position,Je=!!$.morphAttributes.normal,dt=!!$.morphAttributes.color;let et=oi;W.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(et=T.toneMapping);const tt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,at=tt!==void 0?tt.length:0,be=q.get(W),Ct=E.state.lights;if(Fe===!0&&(vt===!0||b!==j)){const Qe=b===j&&W.id===H;Ae.setState(W,b,Qe)}let Hi=!1;W.version===be.__version?(be.needsLights&&be.lightsStateVersion!==Ct.state.version||be.outputColorSpace!==_e||V.isBatchedMesh&&be.batching===!1||!V.isBatchedMesh&&be.batching===!0||V.isBatchedMesh&&be.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&be.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&be.instancing===!1||!V.isInstancedMesh&&be.instancing===!0||V.isSkinnedMesh&&be.skinning===!1||!V.isSkinnedMesh&&be.skinning===!0||V.isInstancedMesh&&be.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&be.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&be.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&be.instancingMorph===!1&&V.morphTexture!==null||be.envMap!==Pe||W.fog===!0&&be.fog!==ae||be.numClippingPlanes!==void 0&&(be.numClippingPlanes!==Ae.numPlanes||be.numIntersection!==Ae.numIntersection)||be.vertexAlphas!==Be||be.vertexTangents!==Ve||be.morphTargets!==Te||be.morphNormals!==Je||be.morphColors!==dt||be.toneMapping!==et||be.morphTargetsCount!==at||!!be.lightProbeGrid!=E.state.lightProbeGridArray.length>0)&&(Hi=!0):(Hi=!0,be.__version=W.version);let kt=be.currentProgram;Hi===!0&&(kt=hn(W,O,V),P&&W.isNodeMaterial&&P.onUpdateProgram(W,kt,be));let ri=!1,Ri=!1,rr=!1;const Ke=kt.getUniforms(),lt=be.uniforms;if(y.useProgram(kt.program)&&(ri=!0,Ri=!0,rr=!0),W.id!==H&&(H=W.id,Ri=!0),be.needsLights){const Qe=Eh(E.state.lightProbeGridArray,V);be.lightProbeGrid!==Qe&&(be.lightProbeGrid=Qe,Ri=!0)}if(ri||j!==b){y.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Ke.setValue(B,"projectionMatrix",b.projectionMatrix),Ke.setValue(B,"viewMatrix",b.matrixWorldInverse);const Qe=Ke.map.cameraPosition;Qe!==void 0&&Qe.setValue(B,ht.setFromMatrixPosition(b.matrixWorld)),D.logarithmicDepthBuffer&&Ke.setValue(B,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Ke.setValue(B,"isOrthographic",b.isOrthographicCamera===!0),j!==b&&(j=b,Ri=!0,rr=!0)}if(be.needsLights&&(Ct.state.sunShadowMap.length>0&&Ke.setValue(B,"sunShadowMap",Ct.state.sunShadowMap,J),Ct.state.directionalShadowMap.length>0&&Ke.setValue(B,"directionalShadowMap",Ct.state.directionalShadowMap,J),Ct.state.spotShadowMap.length>0&&Ke.setValue(B,"spotShadowMap",Ct.state.spotShadowMap,J),Ct.state.pointShadowMap.length>0&&Ke.setValue(B,"pointShadowMap",Ct.state.pointShadowMap,J)),V.isSkinnedMesh){Ke.setOptional(B,V,"bindMatrix"),Ke.setOptional(B,V,"bindMatrixInverse");const Qe=V.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),Ke.setValue(B,"boneTexture",Qe.boneTexture,J))}V.isBatchedMesh&&(Ke.setOptional(B,V,"batchingTexture"),Ke.setValue(B,"batchingTexture",V._matricesTexture,J),Ke.setOptional(B,V,"batchingIdTexture"),Ke.setValue(B,"batchingIdTexture",V._indirectTexture,J),Ke.setOptional(B,V,"batchingColorTexture"),V._colorsTexture!==null&&Ke.setValue(B,"batchingColorTexture",V._colorsTexture,J));const Ci=$.morphAttributes;if((Ci.position!==void 0||Ci.normal!==void 0||Ci.color!==void 0)&&k.update(V,$,kt),(Ri||be.receiveShadow!==V.receiveShadow)&&(be.receiveShadow=V.receiveShadow,Ke.setValue(B,"receiveShadow",V.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&O.environment!==null&&(lt.envMapIntensity.value=O.environmentIntensity),lt.dfgLUT!==void 0&&(lt.dfgLUT.value=ev()),Ri){if(Ke.setValue(B,"toneMappingExposure",T.toneMappingExposure),be.needsLights&&Rh(lt,rr),ae&&W.fog===!0&&we.refreshFogUniforms(lt,ae),we.refreshMaterialUniforms(lt,W,K,Y,E.state.transmissionRenderTarget[b.id]),be.needsLights&&be.lightProbeGrid){const Qe=be.lightProbeGrid;lt.probesSH.value=Qe.texture,lt.probesMin.value.copy(Qe.boundingBox.min),lt.probesMax.value.copy(Qe.boundingBox.max),lt.probesResolution.value.copy(Qe.resolution)}ua.upload(B,zo(be),lt,J)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(ua.upload(B,zo(be),lt,J),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Ke.setValue(B,"center",V.center),Ke.setValue(B,"modelViewMatrix",V.modelViewMatrix),Ke.setValue(B,"normalMatrix",V.normalMatrix),Ke.setValue(B,"modelMatrix",V.matrixWorld),W.uniformsGroups!==void 0){const Qe=W.uniformsGroups;for(let Ur=0,nr=Qe.length;Ur<nr;Ur++){const Vo=Qe[Ur];te.update(Vo,kt),te.bind(Vo,kt)}}return kt}function Rh(b,O){b.ambientLightColor.needsUpdate=O,b.lightProbe.needsUpdate=O,b.sunLights.needsUpdate=O,b.sunLightShadows.needsUpdate=O,b.directionalLights.needsUpdate=O,b.directionalLightShadows.needsUpdate=O,b.pointLights.needsUpdate=O,b.pointLightShadows.needsUpdate=O,b.spotLights.needsUpdate=O,b.spotLightShadows.needsUpdate=O,b.rectAreaLights.needsUpdate=O,b.hemisphereLights.needsUpdate=O}function Ch(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(b,O,$){const W=q.get(b);W.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),q.get(b.texture).__webglTexture=O,q.get(b.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:$,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,O){const $=q.get(b);$.__webglFramebuffer=O,$.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(b,O=0,$=0){Z=b,F=O,I=$;let W=null,V=!1,ae=!1;if(b){const de=q.get(b);if(de.__useDefaultFramebuffer!==void 0){y.bindFramebuffer(B.FRAMEBUFFER,de.__webglFramebuffer),Q.copy(b.viewport),Me.copy(b.scissor),pe=b.scissorTest,y.viewport(Q),y.scissor(Me),y.setScissorTest(pe),H=-1;return}else if(de.__webglFramebuffer===void 0)J.setupRenderTarget(b);else if(de.__hasExternalTextures)J.rebindTextures(b,q.get(b.texture).__webglTexture,q.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Pe=b.depthTexture;if(de.__boundDepthTexture!==Pe){if(Pe!==null&&q.has(Pe)&&(b.width!==Pe.image.width||b.height!==Pe.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");J.setupDepthRenderbuffer(b)}}const _e=b.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(ae=!0);const Se=q.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Se[O])?W=Se[O][$]:W=Se[O],V=!0):b.samples>0&&J.useMultisampledRTT(b)===!1?W=q.get(b).__webglMultisampledFramebuffer:Array.isArray(Se)?W=Se[$]:W=Se,Q.copy(b.viewport),Me.copy(b.scissor),pe=b.scissorTest}else Q.copy(ge).multiplyScalar(K).floor(),Me.copy(Ee).multiplyScalar(K).floor(),pe=Ze;if($!==0&&(W=N),y.bindFramebuffer(B.FRAMEBUFFER,W)&&y.drawBuffers(b,W),y.viewport(Q),y.scissor(Me),y.setScissorTest(pe),V){const de=q.get(b.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,de.__webglTexture,$)}else if(ae){const de=O;for(let _e=0;_e<b.textures.length;_e++){const Se=q.get(b.textures[_e]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+_e,Se.__webglTexture,$,de)}}else if(b!==null&&$!==0){const de=q.get(b.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,de.__webglTexture,$)}H=-1};function Go(b){const O=q.get(b);return(O.__readFormat!==b.format||O.__readType!==b.type)&&(O.__readFormat=b.format,O.__readType=b.type,O.__formatReadable=D.textureFormatReadable(b.format),O.__typeReadable=D.textureTypeReadable(b.type)),O}this.readRenderTargetPixels=function(b,O,$,W,V,ae,de,_e=0){if(!(b&&b.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=q.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&de!==void 0&&(Se=Se[de]),Se){y.bindFramebuffer(B.FRAMEBUFFER,Se);try{const Pe=b.textures[_e],Be=Pe.format,Ve=Pe.type;b.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+_e);const Te=Go(Pe);if(Te.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Te.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=b.width-W&&$>=0&&$<=b.height-V&&B.readPixels(O,$,W,V,fe.convert(Be),fe.convert(Ve),ae)}finally{const Pe=Z!==null?q.get(Z).__webglFramebuffer:null;y.bindFramebuffer(B.FRAMEBUFFER,Pe)}}},this.readRenderTargetPixelsAsync=async function(b,O,$,W,V,ae,de,_e=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=q.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&de!==void 0&&(Se=Se[de]),Se)if(O>=0&&O<=b.width-W&&$>=0&&$<=b.height-V){y.bindFramebuffer(B.FRAMEBUFFER,Se);const Pe=b.textures[_e],Be=Pe.format,Ve=Pe.type;b.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+_e);const Te=Go(Pe);if(Te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Je=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Je),B.bufferData(B.PIXEL_PACK_BUFFER,ae.byteLength,B.STREAM_READ),B.readPixels(O,$,W,V,fe.convert(Be),fe.convert(Ve),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);const dt=Z!==null?q.get(Z).__webglFramebuffer:null;y.bindFramebuffer(B.FRAMEBUFFER,dt);const et=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await xd(B,et,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Je),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ae),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Je),B.deleteSync(et),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,O=null,$=0){const W=Math.pow(2,-$),V=Math.floor(b.image.width*W),ae=Math.floor(b.image.height*W),de=O!==null?O.x:0,_e=O!==null?O.y:0;J.setTexture2D(b,0),B.copyTexSubImage2D(B.TEXTURE_2D,$,0,0,de,_e,V,ae),y.unbindTexture()},this.copyTextureToTexture=function(b,O,$=null,W=null,V=0,ae=0){let de,_e,Se,Pe,Be,Ve,Te,Je,dt;const et=b.isCompressedTexture?b.mipmaps[ae]:b.image;if($!==null)de=$.max.x-$.min.x,_e=$.max.y-$.min.y,Se=$.isBox3?$.max.z-$.min.z:1,Pe=$.min.x,Be=$.min.y,Ve=$.isBox3?$.min.z:0;else{const lt=Math.pow(2,-V);de=Math.floor(et.width*lt),_e=Math.floor(et.height*lt),b.isDataArrayTexture?Se=et.depth:b.isData3DTexture?Se=Math.floor(et.depth*lt):Se=1,Pe=0,Be=0,Ve=0}W!==null?(Te=W.x,Je=W.y,dt=W.z):(Te=0,Je=0,dt=0);const tt=fe.convert(O.format),at=fe.convert(O.type);let be;O.isData3DTexture?(J.setTexture3D(O,0),be=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(J.setTexture2DArray(O,0),be=B.TEXTURE_2D_ARRAY):(J.setTexture2D(O,0),be=B.TEXTURE_2D),y.activeTexture(B.TEXTURE0),y.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),y.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),y.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);const Ct=y.getParameter(B.UNPACK_ROW_LENGTH),Hi=y.getParameter(B.UNPACK_IMAGE_HEIGHT),kt=y.getParameter(B.UNPACK_SKIP_PIXELS),ri=y.getParameter(B.UNPACK_SKIP_ROWS),Ri=y.getParameter(B.UNPACK_SKIP_IMAGES);y.pixelStorei(B.UNPACK_ROW_LENGTH,et.width),y.pixelStorei(B.UNPACK_IMAGE_HEIGHT,et.height),y.pixelStorei(B.UNPACK_SKIP_PIXELS,Pe),y.pixelStorei(B.UNPACK_SKIP_ROWS,Be),y.pixelStorei(B.UNPACK_SKIP_IMAGES,Ve);const rr=b.isDataArrayTexture||b.isData3DTexture,Ke=O.isDataArrayTexture||O.isData3DTexture;if(b.isDepthTexture){const lt=q.get(b),Ci=q.get(O),Qe=q.get(lt.__renderTarget),Ur=q.get(Ci.__renderTarget);y.bindFramebuffer(B.READ_FRAMEBUFFER,Qe.__webglFramebuffer),y.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ur.__webglFramebuffer);for(let nr=0;nr<Se;nr++)rr&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,q.get(b).__webglTexture,V,Ve+nr),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,q.get(O).__webglTexture,ae,dt+nr)),B.blitFramebuffer(Pe,Be,de,_e,Te,Je,de,_e,B.DEPTH_BUFFER_BIT,B.NEAREST);y.bindFramebuffer(B.READ_FRAMEBUFFER,null),y.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(V!==0||b.isRenderTargetTexture||q.has(b)){const lt=q.get(b),Ci=q.get(O);y.bindFramebuffer(B.READ_FRAMEBUFFER,U),y.bindFramebuffer(B.DRAW_FRAMEBUFFER,L);for(let Qe=0;Qe<Se;Qe++)rr?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,lt.__webglTexture,V,Ve+Qe):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,lt.__webglTexture,V),Ke?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ci.__webglTexture,ae,dt+Qe):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ci.__webglTexture,ae),V!==0?B.blitFramebuffer(Pe,Be,de,_e,Te,Je,de,_e,B.COLOR_BUFFER_BIT,B.NEAREST):Ke?B.copyTexSubImage3D(be,ae,Te,Je,dt+Qe,Pe,Be,de,_e):B.copyTexSubImage2D(be,ae,Te,Je,Pe,Be,de,_e);y.bindFramebuffer(B.READ_FRAMEBUFFER,null),y.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ke?b.isDataTexture||b.isData3DTexture?B.texSubImage3D(be,ae,Te,Je,dt,de,_e,Se,tt,at,et.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(be,ae,Te,Je,dt,de,_e,Se,tt,et.data):B.texSubImage3D(be,ae,Te,Je,dt,de,_e,Se,tt,at,et):b.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ae,Te,Je,de,_e,tt,at,et.data):b.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ae,Te,Je,et.width,et.height,tt,et.data):B.texSubImage2D(B.TEXTURE_2D,ae,Te,Je,de,_e,tt,at,et);y.pixelStorei(B.UNPACK_ROW_LENGTH,Ct),y.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Hi),y.pixelStorei(B.UNPACK_SKIP_PIXELS,kt),y.pixelStorei(B.UNPACK_SKIP_ROWS,ri),y.pixelStorei(B.UNPACK_SKIP_IMAGES,Ri),ae===0&&O.generateMipmaps&&B.generateMipmap(be),y.unbindTexture()},this.initRenderTarget=function(b){q.get(b).__webglFramebuffer===void 0&&J.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?J.setTextureCube(b,0):b.isData3DTexture?J.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?J.setTexture2DArray(b,0):J.setTexture2D(b,0),y.unbindTexture()},this.resetState=function(){F=0,I=0,Z=null,y.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=He._getDrawingBufferColorSpace(e),t.unpackColorSpace=He._getUnpackColorSpace()}}const Mo=32,iv=r=>-10-r,eh=8,rv=.15,nv=34,av=.17,sv=220;function ov(...r){const e=[];for(const{position:t,seeds:i,spins:n}of r)for(let a=0;a*3<t.length;a++){const s=-10-i[a*3+2];if(s<0)continue;const o=e[s]??={x0:1/0,y0:1/0,x1:-1/0,y1:-1/0,h:0},[c,l,d]=[t[a*3],t[a*3+1],t[a*3+2]],[h,u,p,g]=[n[a*4],n[a*4+1],n[a*4+2],n[a*4+3]],v=g>5e5,f=g!==0&&!v,m=f?Math.hypot(c-h,l-u):0,[M,w]=f?[h,u]:[c,l];o.x0=Math.min(o.x0,M-m),o.x1=Math.max(o.x1,M+m),o.y0=Math.min(o.y0,w-m),o.y1=Math.max(o.y1,w+m),o.h=Math.max(o.h,d+(v?Math.max(0,p):0))}return e}const lv=(r,e)=>Math.max(r.x0-e.x1,e.x0-r.x1,r.y0-e.y1,e.y0-r.y1),pa=(r,e,t)=>{const i=Math.min(1,Math.max(0,(t-r)/(e-r)));return i*i*(3-2*i)},cv=240,fa=10;class hv{shown=new Float32Array(Mo).fill(1);boxes=[];wire=[];bounds=[];stays=[];taken=[];fresh=!0;set(e){this.bounds=e.slice(0,Mo),this.boxes.length=this.stays.length=0,this.fresh=!0}keepClear(e){this.taken=e,this.stays.length=0}at(e,t,i,n){const a=(e.y1-e.y0)/2,s={x0:1/0,y0:1/0,x1:-1/0,y1:-1/0};for(const l of[e.x0,e.x1])for(const d of[t-a,t+a])for(const h of[0,e.h]){const u=i.project(l,d,h);s.x0=Math.min(s.x0,u.x),s.x1=Math.max(s.x1,u.x),s.y0=Math.min(s.y0,u.y),s.y1=Math.max(s.y1,u.y)}const o=Math.min(s.x0,n.width-s.x1);let c=pa(0,n.height*av,s.y1);for(const l of this.taken){const d=l.y1-l.y0>100?n.height*rv:nv;c=Math.min(c,pa(eh,eh+d,lv(s,l)))}return c*=n.width>=1024?pa(-30,4,o):pa(-2,10,o),{box:s,free:c}}plan(e,t,i){const{yaw:n,pitch:a}=e;e.yaw=e.pitch=0,e.bend(1);const s=e.top-300;this.stays=this.bounds.map(o=>{const c=[];for(let d=s;d<=e.bottom+300;d+=fa){const h=this.at(o,d,e,t);c.push(h.box.y1>0&&h.box.y0<t.height?h.free:0)}let l=[0,0];for(let d=0;d<c.length;d++){let h=d;for(;c[h]>.3;)h++;h-d>l[1]-l[0]&&(l=[d,h]),d=h}if((l[1]-l[0])*fa<cv)return[0,0];for(;l[0]>0&&c[l[0]]>0&&c[l[0]-1]<=c[l[0]];)l[0]--;for(;l[1]<c.length-1&&c[l[1]]>0&&c[l[1]+1]<=c[l[1]];)l[1]++;return[s+l[0]*fa,s+l[1]*fa]}),Object.assign(e,{yaw:n,pitch:a}),e.bend(i)}update(e,t,i,n,a){this.stays.length!==this.bounds.length&&this.plan(e,i,n);const s=this.fresh?1:1-Math.exp(-a/sv);this.fresh=!1,this.bounds.forEach((o,c)=>{const l=(o.y0+o.y1)/2-t,[d,h]=this.stays[c];if(l<=d||l>=h){this.boxes[c]=null,this.shown[c]=0;return}const{box:u,free:p}=this.at(o,l,e,i);this.boxes[c]=u;const g=this.wire.some(v=>v.x>u.x0-10&&v.x<u.x1+10&&v.y>u.y0-10&&v.y<u.y1+10);this.shown[c]=Math.min(p,this.shown[c]+((g?0:p)-this.shown[c])*s)})}}class uv{position=[];uv=[];shade=[];seed=[];vertex(e,t,i,n,a,s,o,c){this.position.push(e,t,i),this.uv.push(n,a),this.shade.push(s,o),this.seed.push(c[0],c[1],c[2])}geometry(){const e=new Dt;return e.setAttribute("position",new nt(new Float32Array(this.position),3)),e.setAttribute("uv",new nt(new Float32Array(this.uv),2)),e.setAttribute("shade",new nt(new Float32Array(this.shade),2)),e.setAttribute("seed",new nt(new Float32Array(this.seed),3)),e}}class dv{position=[];alpha=[];seeds=[];spins=[];spin=[0,0,0,0];seed=[-9999,0,-1];strength=1;things=0;thing(e,t){this.seed=[e,t,iv(this.things++)]}segment(e,t,i=1){const n=Math.max(1,Math.ceil(Math.abs(t[1]-e[1])/40));for(let a=0;a<n;a++)for(const s of[a/n,(a+1)/n])this.position.push(e[0]+(t[0]-e[0])*s,e[1]+(t[1]-e[1])*s,e[2]+(t[2]-e[2])*s),this.alpha.push(i*this.strength),this.seeds.push(this.seed[0],this.seed[1],this.seed[2]),this.spins.push(this.spin[0],this.spin[1],this.spin[2],this.spin[3])}path(e,t=!1,i=1){for(let n=0;n+1<e.length;n++)this.segment(e[n],e[n+1],i);t&&this.segment(e[e.length-1],e[0],i)}geometry(){const e=new Dt;return e.setAttribute("position",new nt(new Float32Array(this.position),3)),e.setAttribute("alpha",new nt(new Float32Array(this.alpha),1)),e.setAttribute("seed",new nt(new Float32Array(this.seeds),3)),e.setAttribute("spin",new nt(new Float32Array(this.spins),4)),e}}const pv=(r,e)=>.44+.2*e-.18*r;function fv(r,e){const t=[],i=e>.5?Math.max(4,Math.min(24,Math.ceil(e/3))):0;for(let s=0;s<=i&&i;s++){const o=s/i*(Math.PI/2);t.push({y:e-e*Math.cos(o),inset:e-e*Math.sin(o)})}i||t.push({y:0,inset:0});const n=r.h-2*e,a=Math.max(1,Math.ceil(n/20));if(n>.01)for(let s=1;s<=a;s++)t.push({y:e+n*s/a,inset:0});for(let s=1;s<=i;s++){const o=s/i*(Math.PI/2);t.push({y:r.h-e+e*Math.sin(o),inset:e-e*Math.cos(o)})}return t}function mv(r,e,t,i,n){const a=[t.cy,t.delay,n],s=[a[0],a[1],-1],o=fv(t,t.r),c=t.x-i,l=c+t.w,{top:d,base:h}=t,u=t.x+t.w/2,p=t.y+t.h/2,g=[...o.map(({y:m,inset:M})=>[l-M,t.y+m]),...o.toReversed().map(({y:m,inset:M})=>[c+M,t.y+m])];for(let m=0;m+1<o.length;m++){const M=o[m],w=o[m+1],x=[[c+M.inset,t.y+M.y],[c+w.inset,t.y+w.y],[l-w.inset,t.y+w.y],[l-M.inset,t.y+M.y]];for(const S of[0,1,2,0,2,3])r.vertex(x[S][0],x[S][1],d,x[S][0],x[S][1],1,1,a)}for(let m=0;m<g.length;m++){const[M,w]=g[m],[x,S]=g[(m+1)%g.length],E=Math.hypot(x-M,S-w);if(E<.01)continue;const A=pv((S-w)/E,-(x-M)/E),_=C=>C+Math.sign(u-i-C)*Math.min(3,Math.abs(u-i-C)),R=C=>C+Math.sign(p-C)*Math.min(3,Math.abs(p-C)),T=[[M,w,d],[M,w,h],[x,S,h],[x,S,d]];for(const C of[0,1,2,0,2,3]){const[P,N,U]=T[C];r.vertex(P,N,U,_(P),R(N),A*(U===h?.72:1),1,U===h?s:a)}}e.seed=a;const v=t.top-t.base>5,f=(m,M)=>e.path(g.map(([w,x])=>[w,x,m]),!0,M);if(f(d,v?.42:.3),v){e.seed=s,f(h,.2),e.seed=a;for(const m of[c+t.r*.3,l-t.r*.3])e.segment([m,t.y+t.h-t.r*.3,h],[m,t.y+t.h-t.r*.3,d],.3)}}const th=9,gv=.16;function vv(r,e){const t=r.map(o=>({cut:o,x:0,y:0,pad:o.op.kind==="text"?Math.ceil(o.op.h*gv)+2:2})).sort((o,c)=>c.cut.op.h-o.cut.op.h),i=Math.min(e,Math.max(256,...t.map(o=>o.cut.op.w+o.pad*2+2),Math.sqrt(t.reduce((o,c)=>o+(c.cut.op.w+c.pad*2)*(c.cut.op.h+c.pad*2),0))*1.3));let[n,a,s]=[1,1,0];for(const o of t){const[c,l]=[o.cut.op.w+o.pad*2,o.cut.op.h+o.pad*2];n+c+1>i&&n>1&&([n,a,s]=[1,a+s+1,0]),[o.x,o.y]=[n,a],n+=c+1,s=Math.max(s,l)}return{items:t,w:Math.ceil(i),h:Math.ceil(a+s+1)}}function _v(r,e,t){const i=[],n=[],a=[],s=[];for(let c=-1;c<th;c++){const l=c<0?-1:(c+1)/th;for(const{cut:d,x:h,y:u,pad:p}of r.items){const{op:g}=d;if(d.lift<2.6&&c>=0&&c%3!==2)continue;const[v,f]=[g.x-p-e,g.x+g.w+p-e],m=g.h+p*2,M=Math.max(1,Math.ceil(m/22)),w=d.on?.top??0,x=t(d);for(let S=0;S<M;S++){const[E,A]=[m*S/M,m*(S+1)/M];for(const[_,R]of[[0,E],[0,A],[1,A],[0,E],[1,A],[1,E]])i.push(_?f:v,g.y-p+R,d.lift),n.push((h+(_?g.w+p*2:0))/r.w,(u+R)/r.h),a.push(d.cy,d.delay,x),s.push(w,l)}}}const o=new Dt;return o.setAttribute("position",new nt(new Float32Array(i),3)),o.setAttribute("uv",new nt(new Float32Array(n),2)),o.setAttribute("seed",new nt(new Float32Array(a),3)),o.setAttribute("slab",new nt(new Float32Array(s),2)),o}const Xt=121,Cr=(r,e=0,t=1)=>Math.min(t,Math.max(e,r)),So=r=>r*r*(3-2*r);class xv{table=new Float32Array(Xt*3);start=0;step=1;distance=1;near=1;top=0;bottom=0;lead=0;yaw=0;pitch=0;lean=new Float32Array(Xt);rest={y:0,z:0};view={width:1,height:1};constructor(e,t){this.fit(e,t)}fit(e,t){this.view=e,this.near=t.near;const i=this.distance=e.height*t.distance,n=i*(1-1/t.near),a=i*(1-1/t.far),s=x=>t.lean*(1-So(Cr(x)));let o=0;const c=400;for(let x=0;x<c;x++)o+=Math.sin(s((x+.5)/c))/c;const l=(n-a)/o;let d=-e.height/2*(1-n/i),h=n;const u=l/c,p=e.height*(.5-t.anchor);let g=-1,v=-1;for(let x=0;x<c*3&&v<0;x++){const S=s((x+.5)/c);d+=Math.cos(S)*u,h-=Math.sin(S)*u;const E=d*i/(i-h);g<0&&E>=p&&(g=(x+1)*u,this.rest={y:d,z:h}),E>=e.height/2&&(v=(x+1)*u)}v<0&&(v=c*3*u),this.bottom=g,this.top=g-v;const f=Math.min(this.top-160,-e.height*.7),m=Math.max(this.bottom+320,e.height*.7);this.start=f,this.step=(m-f)/(Xt-1);for(let x=0;x<Xt;x++)this.lean[x]=s((g-(f+x*this.step))/l);this.bend(1);const{yaw:M,pitch:w}=this;this.yaw=this.pitch=0,this.lead=Math.max(0,-this.unproject(e.width/2,e.height*t.head).s-e.height/2),Object.assign(this,{yaw:M,pitch:w}),this.bend(0)}get current(){return this.bottom*.16}bend(e){const{table:t,step:i,start:n}=this,a=i*(Xt-1),s=h=>{const u=h*i/a;return this.lean[h]*So(Cr(e*1.35-u*.35))},o=So(Cr(e)),c=Math.round(-n/i),l=c*i+n,d=s(c);t[c*3]=this.rest.y*o-Math.cos(d)*l,t[c*3+1]=this.rest.z*o+Math.sin(d)*l,t[c*3+2]=d;for(const h of[1,-1])for(let u=c+h;u>=0&&u<Xt;u+=h){const p=s(u),g=(p+t[(u-h)*3+2])/2;t[u*3]=t[(u-h)*3]-Math.cos(g)*i*h,t[u*3+1]=t[(u-h)*3+1]+Math.sin(g)*i*h,t[u*3+2]=p}}project(e,t,i=0){const n=(t-this.start)/this.step,a=Math.min(Xt-2,Math.max(0,Math.floor(n))),s=n-a,o=this.table,c=o[a*3+2]+(o[a*3+5]-o[a*3+2])*Cr(s),l=o[a*3]+(o[a*3+3]-o[a*3])*s+Math.sin(c)*i;let d=o[a*3+1]+(o[a*3+4]-o[a*3+1])*s+Math.cos(c)*i;const h=e*Math.cos(this.yaw)+d*Math.sin(this.yaw);d=-e*Math.sin(this.yaw)+d*Math.cos(this.yaw);const u=l*Math.cos(this.pitch)-d*Math.sin(this.pitch);d=l*Math.sin(this.pitch)+d*Math.cos(this.pitch);const p=this.distance,g=p/Math.max(1,p-d);return{x:this.view.width/2+h*g,y:this.view.height/2-u*g,scale:g}}unproject(e,t,i=0){let n=0,a=0;for(let s=0;s<3;s++){let o=this.start,c=this.start+this.step*(Xt-1);for(let h=0;h<24;h++)a=(o+c)/2,this.project(n,a,i).y<t?o=a:c=a;const l=this.project(0,a,i),d=(this.project(100,a,i).x-l.x)/100;n=(e-l.x)/(d||1)}return{x:n,s:a}}}function yv(r,e){const t=r.width>=768,i=t?Math.min(1.75,Math.max(.74,r.width*.86/e)):1.12;return{lean:(t?69+5*Cr((i-1.1)/.65):60)*(Math.PI/180),near:i,far:t?Math.min(.5,i*.46)+.08*Cr((i-1.1)/.65):.5,anchor:t?.5:.47,head:t?.15:.13,distance:t?1.55:1.35}}const wo=6,er=`
  #define HOVER 2.2
  #define HOVERS ${wo}
  precision highp float;
  uniform mat4 modelViewMatrix;
  uniform mat4 projectionMatrix;
  uniform vec3 uPath[${Xt}];
  uniform float uStart;
  uniform float uStep;
  uniform float uScroll;
  uniform float uOpen;
  uniform vec2 uRange;
  uniform vec2 uHover[HOVERS];

  float leanAt(float s) {
    float at = clamp((s - uStart) / uStep, 0.0, ${(Xt-1).toFixed(1)});
    int i = min(int(at), ${Xt-2});
    return mix(uPath[i].z, uPath[i + 1].z, at - float(i));
  }

  vec3 bend(float x, float s, float h) {
    float at = (s - uStart) / uStep;
    int i = int(clamp(floor(at), 0.0, ${(Xt-2).toFixed(1)}));
    float f = at - float(i);
    vec3 p = mix(uPath[i], uPath[i + 1], f);
    float lean = mix(uPath[i].z, uPath[i + 1].z, clamp(f, 0.0, 1.0));
    return vec3(x, p.x + sin(lean) * h, p.y + cos(lean) * h);
  }

  float backOut(float t) {
    float u = t - 1.0;
    return 1.0 + 2.1 * u * u * u + 1.1 * u * u;
  }

  // How far a piece has come up: the far ones first as the page opens, then each as it scrolls in.
  float rise(float cy, float delay) {
    float s = cy - uScroll;
    float along = clamp((s - uRange.x) / (uRange.y - uRange.x), 0.0, 1.0);
    float opened = clamp((uOpen - 0.18 - 0.3 * along - 0.14 * delay) / 0.38, 0.0, 1.0);
    float entered = clamp((uRange.y * (1.0 - 0.12 * delay) - s) / (uRange.y * 0.55), 0.0, 1.0);
    return backOut(opened) * backOut(entered);
  }

  float hovered(float id) {
    float by = 0.0;
    for (int i = 0; i < HOVERS; i++) if (id == uHover[i].x) by += uHover[i].y;
    return by;
  }
`,Mv=`
  uniform float uTime;
  uniform float uThings[${Mo}];

  // Round and round, or to and fro where the reach is negative.
  float turnOf(vec4 spin) {
    return spin.w > 0.0 ? uTime * spin.z : 0.38 * sin(uTime * spin.z);
  }

  vec2 turned(vec2 p, float turn) {
    return vec2(p.x * cos(turn) - p.y * sin(turn), p.x * sin(turn) + p.y * cos(turn));
  }

  // A reach this large means it rides up and down instead, by spin.z.
  float ride(vec4 spin) {
    return spin.w > 500000.0 ? spin.z * (0.5 - 0.5 * cos(uTime * spin.x)) : 0.0;
  }

  // How much of the thing a vertex belongs to is there.
  float thereOf(float id) {
    return id > -9.5 ? 1.0 : uThings[int(-9.5 - id)];
  }
`,ih=`${er}
  in vec3 position;
  in vec2 uv;
  in vec2 shade;
  in vec3 seed;
  uniform vec3 uTile;
  uniform float uShadow;
  out vec2 vUv;
  out vec2 vShade;
  out float vGlow;
  out float vUp;
  void main() {
    float up = rise(seed.x, seed.y);
    float over = hovered(seed.z);
    float h = position.z * up + min(position.z, 1.0) * over * HOVER;
    vec2 p = position.xy;
    p += vec2(0.62, 0.2) * h * uShadow;
    h = mix(h, 0.25, uShadow);
    vec3 at = bend(p.x, p.y - uScroll, h);
    vUv = vec2(uv.x / uTile.x + 0.5, (uv.y - uTile.y) / uTile.z);
    vShade = shade;
    vGlow = over;
    vUp = clamp(up, 0.0, 1.0);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(at, 1.0);
  }
`,Pr=`
  uniform vec2 uScreen;
  uniform float uOpen;
  // The near edge falls into the dark, as the floor of a stage does.
  float falloff() {
    float y = gl_FragCoord.y / uScreen.y;
    return mix(1.0, smoothstep(-0.05, 0.17, y) * mix(1.0, 0.78, smoothstep(0.72, 1.05, y)), uOpen);
  }
`,rh=`
  precision highp float;
  uniform sampler2D uMap;
  uniform sampler2D uWas;
  uniform float uMix;
  uniform float uShadow;
  uniform float uDark;
  in vec2 vUv;
  in vec2 vShade;
  in float vGlow;
  in float vUp;
  out vec4 color;
  ${Pr}
  void main() {
    if (uShadow > 0.5) {
      color = vec4(0.0, 0.0, 0.0, uDark * vUp * uOpen);
      return;
    }
    // A wall takes the colour of the piece's own edge, never quite black, so its form still reads.
    float wall = 1.0 - step(0.999, vShade.x);
    vec3 page = mix(texture(uMap, vUv).rgb, textureLod(uMap, vUv, 4.0).rgb, wall);
    if (uMix < 1.0) page = mix(texture(uWas, vUv).rgb, page, uMix);
    float pale = smoothstep(0.35, 0.75, dot(page, vec3(0.3, 0.59, 0.11)));
    vec3 top = page + mix(0.045, 0.0, pale) * vUp * uOpen;
    vec3 side = max(page, vec3(0.13)) * mix(vShade.x, 0.42 + 0.62 * vShade.x, pale) + 0.02;
    vec3 c = mix(top, side, wall) * (1.0 + mix(0.16, 0.05, pale) * vGlow);
    color = vec4(c * falloff(), 1.0);
  }
`,bo=`${er}
  in vec3 position;
  uniform vec3 uTile;
  out vec2 vPage;
  out vec2 vUv;
  out float vLean;
  void main() {
    float s = position.y - uScroll;
    vPage = position.xy;
    vLean = leanAt(s);
    vUv = vec2(position.x / uTile.x + 0.5, (position.y - uTile.y) / uTile.z);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(bend(position.x, s, position.z), 1.0);
  }
`,To=`
  precision highp float;
  uniform sampler2D uMap;
  uniform sampler2D uWas;
  uniform float uMix;
  uniform float uMapped;
  uniform float uHalf;
  uniform float uGutter;
  uniform vec3 uGround;
  in vec2 vPage;
  in vec2 vUv;
  in float vLean;
  out vec4 color;
  ${Pr}
  float hair(float at, float width) {
    float w = max(fwidth(at), 0.0001);
    return clamp((width * 0.5 - abs(at)) / w + 0.5, 0.0, 1.0) * min(1.0, 1.0 / w);
  }
  void main() {
    float side = abs(vPage.x);
    float inside = step(side, uHalf);
    // Beyond the column the page's own edge runs on, whatever colour it is there.
    vec3 page = mix(uGround, texture(uMap, vUv).rgb, uMapped);
    if (uMix < 1.0) page = mix(texture(uWas, vUv).rgb, page, uMix);
    if (inside < 0.5 && uMapped > 0.5) page = textureLod(uMap, vec2(vUv.x < 0.5 ? 0.002 : 0.998, vUv.y), 3.0).rgb;
    float pale = smoothstep(0.35, 0.65, dot(page, vec3(0.3, 0.59, 0.11)));
    vec3 line = page + mix(vec3(0.085, 0.085, 0.095), vec3(-0.13), pale);
    // The gutters' hatching, the column's own side lines, and the bright cut edge of the sheet.
    float d = (vPage.x + vPage.y) * 0.70710678;
    float hatch = hair(mod(d, 7.0710678) - 3.5355339, 1.0);
    page = mix(page, line, (1.0 - inside) * hatch * 0.56 * uOpen);
    page = mix(page, line, hair(side - uHalf + 0.5, 1.0) * uOpen);
    float edge = hair(side - (uHalf + uGutter) + 0.75, 1.5);
    page = mix(page, mix(line, vec3(0.62), 1.0 - pale), edge * uOpen);
    // Light from above and behind: it pools where the sheet turns up towards it.
    float light = exp(-pow((vLean - 0.52) / 0.36, 2.0));
    vec3 lit = page + vec3(0.026, 0.026, 0.031) + vec3(0.048, 0.049, 0.056) * light;
    page = mix(page, mix(lit, page * (0.9 + 0.09 * light), pale), uOpen);
    color = vec4(page * falloff(), 1.0);
  }
`,Sv=`${er}
  in vec3 position;
  in vec2 uv;
  in vec3 seed;
  /** The surface it stands on, and how far up this copy is; below nought is its shadow. */
  in vec2 slab;
  uniform vec3 uTile;
  out vec2 vUv;
  out vec2 vPrint;
  out float vLayer;
  out float vUp;
  out float vGlow;
  void main() {
    float up = rise(seed.x, seed.y);
    float over = hovered(seed.z);
    float lift = position.z;
    float h = (slab.x + lift * max(slab.y, 0.0)) * up + (slab.x > 0.0 ? 1.0 : max(slab.y, 0.0)) * over * HOVER;
    vec2 p = position.xy;
    if (slab.y < 0.0) {
      p += vec2(0.62, 0.2) * lift * up;
      h += 0.25;
    }
    vUv = uv;
    vPrint = vec2(p.x / uTile.x + 0.5, (p.y - uTile.y) / uTile.z);
    vLayer = slab.y;
    vUp = clamp(up, 0.0, 1.0);
    vGlow = over;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(bend(p.x, p.y - uScroll, h), 1.0);
    gl_Position.z -= 0.00006 * gl_Position.w;
  }
`,wv=`
  precision highp float;
  uniform sampler2D uMap;
  uniform sampler2D uCuts;
  uniform float uDark;
  in vec2 vUv;
  in vec2 vPrint;
  in float vLayer;
  in float vUp;
  in float vGlow;
  out vec4 color;
  ${Pr}
  void main() {
    // Its colours come already multiplied by how solid they are.
    vec4 ink = texture(uCuts, vUv);
    if (ink.a < 0.004) discard;
    float there = smoothstep(0.0, 0.3, vUp);
    if (vLayer < 0.0) {
      color = vec4(0.0, 0.0, 0.0, ink.a * uDark * 0.8 * there * uOpen);
      return;
    }
    vec3 ground = textureLod(uMap, vPrint, 6.0).rgb * ink.a;
    vec3 wall = (ink.rgb * 0.36 + ground * 0.34) * (0.72 + 0.4 * vLayer) + 0.03 * ink.a;
    vec3 c = mix(wall, ink.rgb, step(0.99, vLayer)) * (1.0 + 0.12 * vGlow);
    color = vec4(c * falloff(), ink.a) * there;
  }
`,bv=`${er}${Mv}
  in vec3 position;
  in float alpha;
  in vec3 seed;
  in vec4 spin;
  out float vAlpha;
  out float vFloor;
  void main() {
    float there = thereOf(seed.z);
    float up = (seed.x < -9000.0 ? 1.0 : rise(seed.x, seed.y));
    float over = hovered(seed.z);
    float h = (position.z + ride(spin)) * up + min(position.z, 1.0) * over * HOVER + 0.4;
    vAlpha = alpha * smoothstep(0.0, 0.35, up) * (1.0 + over);
    vec2 p = position.xy;
    if (spin.w != 0.0 && spin.w < 500000.0) {
      p = turned(p - spin.xy, turnOf(spin));
      // The far side falls back, which is what gives a bundle of lines its form.
      vAlpha *= mix(0.22, 1.15, smoothstep(-1.0, 0.9, p.y / abs(spin.w)));
      p += spin.xy;
    }
    gl_Position = projectionMatrix * modelViewMatrix * vec4(bend(p.x, p.y - uScroll, h), 1.0);
    vFloor = step(seed.x, -9000.0);
    vAlpha *= there;
    gl_Position.z -= 0.00004 * gl_Position.w;
  }
`,Tv=`
  precision highp float;
  uniform float uClear;
  in float vAlpha;
  in float vFloor;
  out vec4 color;
  ${Pr}
  void main() {
    float list = (1.0 - smoothstep(uClear * 0.95, uClear * 1.35, gl_FragCoord.x)) * step(1.0, uClear);
    float band = 1.0 - smoothstep(0.2, 0.34, abs(gl_FragCoord.y / uScreen.y - 0.5));
    color = vec4(vec3(1.0), vAlpha * falloff() * smoothstep(0.1, 0.6, uOpen) * (1.0 - list * band * vFloor));
  }
`,ma=12,Ev=26,Av=`${er}
  in vec3 position;
  uniform float uTrack;
  out vec2 vAt;
  void main() {
    vAt = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(bend(uTrack + position.x, position.y - uScroll, 0.6), 1.0);
    gl_Position.z -= 0.00006 * gl_Position.w;
  }
`,Rv=`
  precision highp float;
  uniform vec2 uScreen;
  uniform float uOpen;
  uniform float uDone;
  uniform vec3 uDot;
  uniform float uLength;
  uniform float uStops[${ma}];
  in vec2 vAt;
  out vec4 color;
  void main() {
    float px = max(fwidth(vAt.x), 0.0001);
    float py = max(fwidth(vAt.y), 0.0001);
    float x = abs(vAt.x);
    float behind = uDone - vAt.y;
    float lit = clamp(behind / py + 0.5, 0.0, 1.0);
    // Never thinner than a pixel and a half, however far off.
    float wide = max(1.1, px * 0.85);
    float core = clamp((wide - x) / px + 0.5, 0.0, 1.0);
    float thread = clamp((max(0.5, px * 0.5) - x) / px + 0.5, 0.0, 1.0);
    // Brightest at its head, settling to an even light behind it.
    float tail = exp(-max(behind, 0.0) / 210.0);
    float a = thread * 0.2 * (1.0 - lit) + core * lit * (0.5 + 0.5 * tail);
    a += lit * exp(-x * x / 34.0) * (0.05 + 0.3 * tail);
    a *= step(0.0, vAt.y) * step(vAt.y, uLength);
    float off = length(vAt - vec2(0.0, uDone));
    a += exp(-off * off / 90.0) * 0.55;
    a = max(a, clamp((3.6 - off) / py + 0.5, 0.0, 1.0));
    // A ring where each section begins, filled in once it is reached.
    for (int i = 0; i < ${ma}; i++) {
      float d = length(vAt - vec2(0.0, uStops[i]));
      if (d > 9.0 || uStops[i] < -9000.0) continue;
      float disc = clamp((4.2 - d) / py + 0.5, 0.0, 1.0);
      float ring = disc * clamp((d - 2.9) / py + 0.5, 0.0, 1.0);
      float on = smoothstep(-2.0, 14.0, uDone - uStops[i]);
      a = mix(a, mix(0.42, 0.95, on) * max(ring, disc * on), disc);
    }
    float up = gl_FragCoord.y / uScreen.y;
    a *= smoothstep(-0.04, 0.09, up) * mix(1.0, 0.7, smoothstep(0.75, 1.02, up));
    color = vec4(uDot, clamp(a, 0.0, 1.0) * smoothstep(0.35, 0.95, uOpen));
  }
`,Cv=`${er}
  in vec3 position;
  uniform vec4 uBox;
  /** Height of what it lies on, that piece's middle and delay, and the link it answers to. */
  uniform vec4 uStand;
  uniform float uNear;
  out vec2 vPage;
  out vec2 vIn;
  out float vLean;
  void main() {
    float s = position.y - uScroll;
    float h = uStand.x > 0.0 ? uStand.x * rise(uStand.y, uStand.z) + hovered(uStand.w) * HOVER : 0.0;
    vPage = position.xy;
    vIn = (position.xy - uBox.xy) / uBox.zw;
    vLean = leanAt(s);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(bend(position.x, s, h), 1.0);
    gl_Position.z -= uNear * gl_Position.w;
  }
`,Pv=`
  precision highp float;
  uniform sampler2D uMap;
  uniform sampler2D uFade;
  uniform float uFaded;
  uniform vec4 uArea;
  uniform vec4 uStand;
  uniform vec2 uShift;
  uniform float uPad;
  in vec2 vPage;
  in vec2 vIn;
  in float vLean;
  out vec4 color;
  ${Pr}
  void main() {
    vec2 at = vPage - uShift - uArea.xy;
    vec4 ink = texture(uMap, (at + uPad) / (uArea.zw + uPad * 2.0));
    if (at.x < 0.0 || at.y < 0.0 || at.x >= uArea.z || at.y >= uArea.w || ink.a < 0.003) discard;
    if (uFaded > 0.5) ink *= texture(uFade, vIn).a;
    // Lit as what it lies on is.
    vec3 page = ink.rgb / max(ink.a, 0.004);
    float pale = smoothstep(0.35, 0.65, dot(page, vec3(0.3, 0.59, 0.11)));
    float light = exp(-pow((vLean - 0.52) / 0.36, 2.0));
    vec3 lit = page + vec3(0.026, 0.026, 0.031) + vec3(0.048, 0.049, 0.056) * light;
    vec3 flat_ = mix(lit, page * (0.9 + 0.09 * light), pale);
    page = mix(page, uStand.x > 0.0 ? page + 0.045 * (1.0 - pale) : flat_, uOpen);
    color = vec4(page * falloff() * ink.a, ink.a);
  }
`,Dv=`${er}
  in vec3 position;
  out vec2 vAt;
  void main() {
    vAt = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(bend(position.x, position.y - uScroll, 0.0), 1.0);
    gl_Position.z -= 0.00005 * gl_Position.w;
  }
`,Uv=`
  precision highp float;
  precision highp int;
  /** Seconds since the sheet came up. */
  uniform float uSince;
  uniform float uTime;
  uniform float uPitch;
  uniform vec3 uDot;
  uniform float uHalf;
  uniform float uTop;
  uniform float uEnd;
  /** The mouse on the sheet, and how much it is there. */
  uniform vec3 uTouch;
  in vec2 vAt;
  out vec4 color;
  ${Pr}

  const float BAYER[16] = float[16](0.0, 8.0, 2.0, 10.0, 12.0, 4.0, 14.0, 6.0, 3.0, 11.0, 1.0, 9.0, 15.0, 7.0, 13.0, 5.0);

  float hash(ivec3 p) {
    uvec3 q = uvec3(p + 4096) * uvec3(374761393u, 668265263u, 2246822519u);
    uint h = q.x ^ q.y ^ q.z;
    h = (h ^ (h >> 13)) * 1274126177u;
    h = (h ^ (h >> 16)) * 2654435769u;
    return float((h ^ (h >> 15)) >> 8) / 16777216.0;
  }

  float noise(vec3 p) {
    ivec3 i = ivec3(floor(p));
    vec3 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    vec4 near = vec4(hash(i), hash(i + ivec3(1, 0, 0)), hash(i + ivec3(0, 1, 0)), hash(i + ivec3(1, 1, 0)));
    vec4 far = vec4(hash(i + ivec3(0, 0, 1)), hash(i + ivec3(1, 0, 1)), hash(i + ivec3(0, 1, 1)), hash(i + ivec3(1, 1, 1)));
    vec4 a = mix(near, far, f.z);
    vec2 b = mix(a.xz, a.yw, f.x);
    return mix(b.x, b.y, f.y);
  }

  void main() {
    ivec2 cell = ivec2(floor(vAt / uPitch));
    vec2 q = vec2(cell);
    vec2 mid = (q + 0.5) * uPitch;
    // 0 at the edge of the screen, 1 where the page begins: its first line, or its last.
    float down = (mid.y - uTop) / (uEnd - uTop);
    // Filled in from the edge as the sheet comes up, its front edge hot.
    float front = uSince * 1.17 - down;
    if (front < 0.0 || abs(mid.x) > uHalf - uPitch * 0.4) discard;

    float drift = noise(vec3(q / 9.0 + vec2(uTime * 0.05, 0.0), uTime * 0.1));
    float fine = noise(vec3(q / 3.2, uTime * 0.3 + 9.0));
    float cloud = smoothstep(0.42, 1.0, drift + 0.12 * (1.0 - down));
    float thin = 1.0 - smoothstep(0.55, 1.0, down);
    float level = cloud * (0.12 + 0.68 * fine) * thin;
    float dim = 0.085 * thin;

    // The mouse warms the cells about it.
    float touch = uTouch.z * exp(-dot(mid - uTouch.xy, mid - uTouch.xy) / 3200.0) * step(0.004, dim);
    level = max(level, touch * 0.5);
    float heat = max(touch * 0.4, (1.0 - smoothstep(0.0, 0.16, front)) * step(0.05, level) * 0.8);

    // A few cells flare white for a moment.
    float life = 0.5 + 1.3 * hash(ivec3(cell, 5));
    float clock = (uTime + 60.0) / life + hash(ivec3(cell, 7));
    float flare = step(hash(ivec3(cell, 100 + int(clock))), 0.016 * (0.3 + cloud) * thin) * sqrt(sin(3.14159 * fract(clock)));

    level += (1.0 - level) * smoothstep(0.0, 1.0, clamp(heat * 1.35, 0.0, 1.0));
    bool lit = BAYER[(cell.y & 3) * 4 + (cell.x & 3)] / 16.0 + 0.03125 < level;
    float tone = mix(mix(0.58, 0.93, cloud), 1.0, clamp(max(heat * 1.5, flare), 0.0, 1.0));
    float shown = max(lit ? 1.0 : dim, flare);
    float size = lit || flare > 0.3 ? 0.335 : 0.14;

    // One cell, its edges softened to the screen's own pixels; far off it keeps its share of light.
    vec2 off = abs(vAt / uPitch - q - 0.5);
    vec2 soft = max(fwidth(vAt / uPitch), vec2(0.0001));
    vec2 body = clamp((size - off) / soft + 0.5, 0.0, 1.0) * min(vec2(1.0), size * 2.0 / soft);
    float a = body.x * body.y * shown * (1.0 - smoothstep(0.96, 1.0, down));
    color = vec4(uDot * tone * mix(1.0, falloff(), 0.6), a * smoothstep(0.2, 0.6, uOpen));
    if (color.a < 0.003) discard;
  }
`,Dr=Math.PI*2,tr=(r,e)=>Array.from({length:r},(t,i)=>e(i));class Iv{constructor(e,t){this.lines=e,this.size=t}lines;size;labels=[];at=[0,0,0];mirror=1;place(e,t,i,n=0){this.at=[e,t,0],this.mirror=i,this.lines.thing(t,n),this.still()}turning(e,t){this.lines.spin=[this.at[0],this.at[1],e*this.mirror,t*this.size]}swaying(e,t){this.lines.spin=[this.at[0],this.at[1],e*this.mirror,-t*this.size]}still(){this.lines.spin=[0,0,0,0]}to([e,t,i]){const n=this.size;return[this.at[0]+e*n*this.mirror,this.at[1]+t*n,i*n]}line(e,t,i=.5){this.lines.segment(this.to(e),this.to(t),i)}poly(e,t=!0,i=.5){this.lines.path(e.map(n=>this.to(n)),t,i)}box(e,t,i,n,a,s,o=.5){const c=h=>[[e-n/2,t-a/2,h],[e+n/2,t-a/2,h],[e+n/2,t+a/2,h],[e-n/2,t+a/2,h]],[l,d]=[c(i),c(i+s)];this.poly(l,!0,o*.7),this.poly(d,!0,o),l.forEach((h,u)=>this.line(h,d[u],o))}circle(e,t,i,n,a=28,s=.5){this.poly(Array.from({length:a},(o,c)=>[e+Math.cos(c/a*6.28318)*n,t+Math.sin(c/a*6.28318)*n,i]),!0,s)}disc(e,t,i,n,a=28,s=.5){this.poly(Array.from({length:a},(o,c)=>[e+Math.cos(c/a*6.28318)*n,t,i+Math.sin(c/a*6.28318)*n]),!0,s)}label(e,t,i,n,a=0){const[s,o,c]=this.to([t,i,n]);this.labels.push({text:e,x:s,y:o,h:c,align:a*this.mirror,thing:-10-this.lines.seed[2]})}measure(e,t,i,n,a){this.still(),this.line([t,i,n],[t,i,a],.35);for(const s of[n,a])this.line([t-4,i,s],[t+4,i,s],.35);this.label(e,t+8,i,(n+a)/2,1)}}function Nv(r,e,t=5){return r.flatMap(([i,n],a)=>{const[s,o]=r[(a+r.length-1)%r.length],[c,l]=r[(a+1)%r.length],d=Math.hypot(s-i,o-n),h=Math.hypot(c-i,l-n),u=Math.min(e,d/2)/d,p=Math.min(e,h/2)/h;return tr(t+1,g=>{const v=g/t,f=1-v;return[i+(s-i)*u*f*f+(c-i)*p*v*v,n+(o-n)*u*f*f+(l-n)*p*v*v]})})}const Lv=(r,e)=>tr(r,t=>[Math.cos((t+.5)/r*Dr)*e,Math.sin((t+.5)/r*Dr)*e]);function nh(r){const e=(i,n,a)=>{for(let s=0;s<n;s++){const o=s/n*6.28318+.3;r.disc(Math.cos(o)*i,0,74+Math.sin(o)*i,a,18,.55)}};r.disc(0,0,74,12,20,.8),e(24,6,12),e(47,12,12),r.disc(0,0,74,64,48,.4);const t=i=>Array.from({length:16},(n,a)=>{const s=-.9+a/15*1.8;return[Math.cos(s)*i,0,74+Math.sin(s)*i]});r.poly([...t(76),...t(84).reverse()],!0,.55),r.line([0,0,0],[0,0,10],.5),r.circle(0,0,0,26,24,.4)}function ah(r){for(let e=0;e<12;e++)for(let t=0;t<3;t++){const i=-82+e*15;e<7||e===7&&t<2?r.box(i,0,22+t*15,12,12,12,.6):r.poly([[i-6,6,22+t*15],[i+6,6,22+t*15],[i+6,6,34+t*15],[i-6,6,34+t*15]],!0,.22)}r.box(0,0,0,200,40,6,.45),r.line([-90,6,82],[17,6,82],.4);for(const e of[-90,17])r.line([e,6,78],[e,6,86],.4)}function sh(r){r.turning(.12,78);for(let e=0;e<6;e++){const t=e*.13,[i,n]=[Math.cos(t),Math.sin(t)],a=76-e*5;for(let s=0;s<6;s++){const o=Nv(Lv(4,a*(1-s*.15)),24*(1-s*.12),7);r.poly(o.map(([c,l])=>[c*i-l*n,c*n+l*i,10+e*27]),!0,s?.34-s*.035:.9)}}}function oh(r,e,t){for(let i=0;i<4;i++)r.circle(e,t,i*24,30,32,i===3?.75:.45);for(let i=0;i<12;i++){const n=i/12*6.28318;r.line([e+Math.cos(n)*30,t+Math.sin(n)*30,0],[e+Math.cos(n)*30,t+Math.sin(n)*30,72],.22)}}function lh(r){r.turning(.1,72);const e=210;for(let t=0;t<e;t++){const i=1-(t+.5)/e*1.72,n=Math.sqrt(1-i*i),a=t*2.39996,s=[Math.cos(a)*n,Math.sin(a)*n,i],o=l=>[s[0]*l,s[1]*l,98+s[2]*l],c=62+7*Math.sin(t*1.7);r.line(o(30),o(c),.2),r.line(o(c),o(c+3.5),1)}r.poly(tr(30,t=>[Math.sin(t/29*2.4)*5*(t/29),0,84*(1-t/29)]),!1,.6)}function Fv(r,e,t,i){r.seed=[-9999,0,-1];const n=-1400,a=e.height+1400;for(const s of[-1,1]){for(let o=0;o<=e.height;o+=50){const c=o%500===0?13:o%100===0?7:4;r.segment([s*(t+5),o,0],[s*(t+5+c),o,0],o%500===0?.7:.3)}(i?[90,230]:[360,620,980,1500]).forEach((o,c)=>{let l=n+c*170;for(;l<a;){const d=520+(l*7+c*131)%460;r.segment([s*(t+o),l,0],[s*(t+o),Math.min(a,l+d),0],.15-c*.025),l+=d+180+l*3%160}});for(let o=n;o<a;o+=100)r.segment([s*(t+34),o,0],[s*(t+(i?400:2200)),o,0],o%500===0?.085:.04)}}function ch(r){r.turning(.16,74);for(let e=0;e<13;e++){const t=e/13*Math.PI;r.poly(tr(56,i=>{const n=i/56*Dr;return[Math.cos(n)*70,Math.sin(n)*70*Math.cos(t),82+Math.sin(n)*70*Math.sin(t)]}),!0,e%4?.28:.8)}}function hh(r){r.swaying(.35,80);for(let e=0;e<16;e++){const t=(e/15-.5)*92;r.poly(tr(46,i=>{const n=(i/45-.5)*150,a=Math.exp(-((n/40)**2))*(46+30*Math.sin(n/9+e*.7)*Math.sin(e*.45+1))+4*Math.sin(n/7+e);return[n,t,12+Math.max(0,a)]}),!1,e===15?.95:.3+.02*e)}}function Ov(r,e,t){const i="http://www.w3.org/2000/svg";let n=[];const a=document.createElementNS(i,"svg");if(a.style.cssText="position:fixed;width:0;height:0;visibility:hidden",/^\s*[Mm][\d\s.,-]/.test(e)){const g=document.createElementNS(i,"path");g.setAttribute("d",e),a.append(g),document.body.append(a),n=[g]}else{const g=t.querySelector(e);n=[...(g?.closest("svg")??g?.querySelector("svg"))?.querySelectorAll("path,rect,circle,ellipse,polygon,polyline")??[]].filter(v=>!v.closest("defs,clipPath,mask"))}const s=[];for(const g of n.slice(0,24)){const v=g.getTotalLength();if(!v)continue;const f=Math.min(260,Math.max(24,Math.round(v/2))),m=v/f;let M=[];for(let w=0;w<=f;w++){const x=g.getPointAtLength(w*m),S=M[M.length-1];S&&Math.hypot(x.x-S[0],x.y-S[1])>m*1.6&&(s.push(M),M=[]),M.push([x.x,x.y])}s.push(M)}a.remove();const o=s.flat();if(!o.length)return;const[c,l]=[Math.min(...o.map(g=>g[0])),Math.max(...o.map(g=>g[0]))],[d,h]=[Math.min(...o.map(g=>g[1])),Math.max(...o.map(g=>g[1]))],u=112/Math.max(l-c,h-d,.001);r.swaying(.5,66);const p=11;for(let g=0;g<p;g++){const v=(g/(p-1)-.5)*40,f=g===0||g===p-1?.85:.26;for(const m of s)m.length>2&&r.poly(m.map(([M,w])=>[(M-(c+l)/2)*u,v,(h-w)*u+14]),!0,f)}}function uh(r){r.turning(.3,40);const e=72,t=(i,n)=>{const a=i/e*Dr*1.6+n*Math.PI;return[Math.cos(a)*34,Math.sin(a)*34,8+i/e*158]};for(const i of[0,1])r.poly(tr(e+1,n=>t(n,i)),!1,.9);for(let i=2;i<e;i+=4)r.line(t(i,0),t(i,1),.3)}function dh(r){r.turning(.14,74);for(let e=0;e<7;e++){const t=e/7*Dr;r.poly(tr(150,i=>{const n=i/150*Dr,a=46+18*Math.cos(3*n)+7*Math.cos(t);return[Math.cos(2*n)*a,Math.sin(2*n)*a,62+30*Math.sin(3*n)+7*Math.sin(t)]}),!0,e?.3:.9)}}const ph=r=>{oh(r,-30,0),oh(r,44,-26)},kv={layers:sh,burst:lh,blossom:nh,pixels:ah,rings:ch,wave:hh,drums:ph,helix:uh,knot:dh};function Bv(r,e,t,i){const n=e.width/2+e.gutter,a=n+(t?74:190);r.spin=[0,0,0,0],Fv(r,e,n,t);const s=new Iv(r,t?.62:1.12);if(i)return i.slice(0,24).forEach(({shape:d,at:h,side:u,from:p},g)=>{const v=e.find(h);if(!v)return void e.remarks.push(`shape "${d}": nothing matches ${h}`);const f=u==="left"||!u&&g%2===0?-1:1;s.place(f*a,v.y+Math.min(v.h/2,260),f,f>0?.3:0),d==="logo"?Ov(s,p??"header svg",document):kv[d]?.(s)}),s.labels;const o=[sh,nh,ch,ph,dh],c=[lh,hh,uh,ah],l=(d,h,u,p)=>{const g=e.height-160-u,v=Math.min(d.length,Math.floor(g/p)+1),f=Math.max(p,g/Math.max(1,d.length-.5));for(let m=0;m<v;m++){let M=u+m*f;for(;e.notes.some(w=>w.side===h&&M>w.y-90&&M<w.y+210)&&M<e.height;)M+=30;if(m&&M>e.height-100)break;s.place(h*a,M,h,h>0?.3:0),d[m](s)}};return l(o,1,460,t?900:720),l(c,-1,900,t?1100:860),s.labels}const fh=1500,Ai=6,mh=2,gh=2,zv=4,Hv=60;let vh=0;const _h=new WeakMap,Gv=r=>_h.get(r)??(_h.set(r,++vh),vh);class Vv{constructor(e,t){this.renderer=e,this.pictures=t}renderer;pictures;all=[];build(e,t,i){const n=new Map(this.all.map(c=>[c.key,c]));this.all=[];const a=e.width/2,s=new Set(e.solids),o=new Set(e.cuts.map(c=>c.op));e.ops.forEach((c,l)=>{const{mover:d}=c;if(!d)return;let h=d.on;for(;h&&!s.has(h);)h=h.on;const u=Math.max(0,d.box.x),p={...d.box,x:u,w:Math.min(e.width,d.box.x+d.box.w)-u};if(p.w<gh||p.h<gh)return;this.add(n,d,h,p,d.ops,d.masks,t,a,i);const g=e.ops.slice(l+1).filter(v=>!v.mover&&v.alpha>.02&&!o.has(v)&&bn(v,p)&&!e.solids.some(f=>f!==h&&f.top>(h?.top??0)&&v.x>=f.x-1&&v.y>=f.y-1&&v.x+v.w<=f.x+f.w+1&&v.y+v.h<=f.y+f.h+1));g.length&&this.add(n,null,h,p,g,void 0,t,a,i)});for(const c of n.values())this.drop(c);return this.all.flatMap(c=>c.chunks.map(l=>l.mesh))}add(e,t,i,n,a,s,o,c,l){const d=t?.again,h=t&&!d?{x:Math.min(...a.map(x=>x.x)),y:Math.min(...a.map(x=>x.y)),r:Math.max(...a.map(x=>x.x+x.w)),b:Math.max(...a.map(x=>x.y+x.h))}:{x:n.x,y:n.y,r:n.x+n.w,b:n.y+n.h};t&&!d&&([h.r,h.b]=[Math.min(h.r,h.x+14e3),Math.min(h.b,h.y+6e3)]);const u=`${t?"on":"over"} ${Object.values(n)} ${JSON.stringify(s??0)} ${d?`part ${Gv(t.element)}`:l(a)}`,p=e.get(u);e.delete(u);const g={key:u,mover:t,box:n,ops:a,chunks:[],fade:p?.fade??null,stale:p?.stale??!1,next:p?.next??0,news:p?.news??0};p&&(p.fade=null),!g.fade&&s?.length&&(g.fade=this.fade(n,s));const v={...o,uBox:{value:new it(n.x-c,n.y,n.w,n.h)},uStand:{value:new it(i?.top??0,i?.cy??0,i?.delay??0,i?i.link:-1)},uShift:{value:new Ge},uFade:{value:g.fade},uFaded:{value:g.fade?1:0},uNear:{value:t?3e-5:4e-5}},[f,m]=d?[1,1]:[Math.max(1,Math.ceil((h.r-h.x)/fh)),Math.max(1,Math.ceil((h.b-h.y)/fh))],[M,w]=[(h.r-h.x)/f,(h.b-h.y)/m];for(let x=0;x<m;x++)for(let S=0;S<f;S++){const E={x:h.x+S*M,y:h.y+x*w,w:M,h:w},A=p?.chunks[g.chunks.length],_=A?.map??null;A&&(A.map=null);const R=new uo({glslVersion:Ln,vertexShader:Cv,fragmentShader:Pv,side:qt,transparent:!0,depthWrite:!1,blending:Ga,blendEquation:Ui,blendSrc:Hr,blendDst:lr,blendSrcAlpha:Hr,blendDstAlpha:lr,uniforms:{...v,uMap:{value:_},uArea:{value:new it(E.x-c,E.y,E.w,E.h)},uPad:{value:Ai}}}),T=new ei(Wv(n,c),R);T.frustumCulled=!1,T.renderOrder=t?3.5:3.6,g.chunks.push({area:E,map:_,mesh:T})}this.all.push(g)}update(e,t,i){for(const n of this.all){const{box:a,mover:s}=n,o=Math.max(0,e-a.y-a.h,a.y-t);if(o>500){if(o>4e3)for(const l of n.chunks)this.empty(l);for(const l of n.chunks)l.mesh.visible=!1;continue}if(s?.again){i&&n.chunks[0].map?n.chunks[0].mesh.visible=!0:this.renew(n);continue}const c=s?.element.isConnected&&Sa(s.element)||null;for(const l of n.chunks){const{area:d,mesh:h}=l,{uniforms:u}=h.material;c&&u.uShift.value.set(c.x,c.y);const p=u.uShift.value,g=v=>d.x+p.x<a.x+a.w+v&&d.x+d.w+p.x>a.x-v&&d.y+p.y<a.y+a.h+v&&d.y+d.h+p.y>a.y-v;(!l.map||n.stale)&&g(400)&&this.paint(n,l),h.visible=!!l.map&&g(0)}n.stale=!1}}renew(e){const t=e.mover,[i]=e.chunks;i.mesh.visible=!!i.map;const n=performance.now();if(n<e.next||!t.element.isConnected||i.map&&(e.news>Hv||!ou(t.element)))return;const{ops:a,x:s,y:o}=t.again();if(a.some(v=>v.kind==="image"&&v.src&&!this.pictures.known(v.src))&&(e.news++,this.pictures.load(a,400,()=>{}).then(()=>al(t.element)),e.next=n+30,i.map))return al(t.element);const{box:c,at:l}=t,d={x:c.x-Ai,y:c.y-Ai,w:c.w+Ai*2,h:c.h+Ai*2},h=Math.min(mh,4096/d.w,4096/d.h),u=i.map?.image??Eo(d,h),p=Ao(u,d);p.clearRect(d.x,d.y,d.w,d.h),p.translate(l.x-s,l.y-o);for(const v of a)or(p,v,h,this.pictures);i.map?i.map.needsUpdate=!0:i.mesh.material.uniforms.uMap.value=i.map=this.texture(u,!0),i.mesh.visible=!0;const g=performance.now();e.next=Math.max(e.next,g+(g-n)*zv-14)}late(e){for(const t of this.all)ar(t.ops).some(i=>i.kind==="image"&&(i.src===e||i.live===e)||i.masks?.some(n=>n.src===e))&&(t.stale=!0)}paint(e,t){this.empty(t);const{area:i}=t,n={x:i.x-Ai,y:i.y-Ai,w:i.w+Ai*2,h:i.h+Ai*2},a=Math.min(mh,4096/n.w,4096/n.h),s=Eo(n,a),o=Ao(s,n);for(const c of e.ops)bn(c,n)&&or(o,c,a,this.pictures);t.map=this.texture(s),t.mesh.material.uniforms.uMap.value=t.map}fade(e,t){const i=Math.min(1,700/e.w,700/e.h),n=Eo(e,i),a={...e,kind:"fill",paint:"#fff",r:[0,0,0,0],clips:[],masks:t,alpha:1,turn:null,filter:"",blend:""};return or(Ao(n,e),a,i,this.pictures),this.texture(n)}texture(e,t=!1){const i=new mc(e);return i.generateMipmaps=!0,i.minFilter=xi,i.magFilter=xt,i.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),i.flipY=!1,i.premultiplyAlpha=!0,this.renderer.initTexture(i),t||(e.width=e.height=0),i}empty(e){e.map?.dispose(),e.map=null}drop(e){e.fade?.dispose();for(const t of e.chunks)this.empty(t),t.mesh.geometry.dispose(),t.mesh.material.dispose()}dispose(){this.all.forEach(e=>this.drop(e)),this.all=[]}}function Eo(r,e){return Object.assign(document.createElement("canvas"),{width:Math.max(1,Math.round(r.w*e)),height:Math.max(1,Math.round(r.h*e))})}function Ao(r,e){const t=r.getContext("2d");return kr(t),t.setTransform(r.width/e.w,0,0,r.height/e.h,0,0),t.translate(-e.x,-e.y),t}function Wv(r,e){const t=Math.max(1,Math.ceil(r.h/16)),[i,n]=[r.x-e,r.x+r.w-e],a=new Float32Array(t*18);for(let o=0;o<t;o++){const[c,l]=[r.y+r.h*o/t,r.y+r.h*(o+1)/t];a.set([i,c,0,i,l,0,n,l,0,i,c,0,n,l,0,n,c,0],o*18)}const s=new Dt;return s.setAttribute("position",new nt(a,3)),s}const Xv=1450,jv=1e3,qv=85,Yv=170,Ro=1600,Co=15,$v=260,Po={link:-1,solid:null},Zv=r=>r<.5?4*r*r*r:1-Math.pow(-2*r+2,3)/2,Jv=r=>1-Math.pow(1-r,2.6);class Kv{constructor(e,t,i,n,a,s){this.canvas=e,this.settings=t,this.scroller=i,this.pages=n,this.pictures=a,this.reduced=s,this.renderer=new tv({canvas:e,antialias:!0,alpha:!0,stencil:!0,powerPreference:"high-performance"}),this.renderer.outputColorSpace=Xr,this.renderer.setClearColor(0,0),this.scene.add(this.root),this.strips=new Vv(this.renderer,a),this.shared={uPath:{value:null},uStart:{value:0},uStep:{value:1},uScroll:{value:0},uOpen:{value:0},uRange:{value:new Ge},uHover:{value:Array.from({length:wo},()=>new Ge(-7,0))},uScreen:{value:new Ge(1,1)},uClear:{value:0},uTime:{value:0},uDone:{value:0},uThings:{value:this.things.shown},uSince:{value:0},uTouch:{value:new X}}}canvas;settings;scroller;pages;pictures;reduced;scan;path;open=0;hit=Po;cost={frames:0,total:0,worst:0,tiles:0};onFrame=()=>{};onClosed=()=>{};position=()=>0;renderer;scene=new Ld;root=new $r;camera=new Wt;view={width:1,height:1};shared;labels=[];things=new hv;strips;tiles=[];trash=[];frame=0;last=0;started=0;scroll=0;middle=0;done=0;arrived={value:0};track=0;wanted=0;progress=0;pointer=null;lean={x:0,y:0};hovers=[];density=2;signature="";dead=!1;get most(){return Math.max(1,this.scan.height-this.view.height)}async load(){await Promise.all([document.fonts.ready,this.pages.open(),ul(document,1500)]),Mu(document);const{pictures:e}=this;let t=this.pages.read(this.scroller,e);if(!t)return!1;await e.load(ar(t.ops),Ro,this.late);const i=await el(Ro);return this.dead||((i||ar(t.ops).some(n=>n.kind==="image"&&n.src&&!n.src.startsWith("data:")&&(e.seeThrough(n.src)||e.ground(n.src))))&&(t=this.pages.read(this.scroller,e)??t),i&&await e.load(ar(t.ops),Ro,this.late),this.dead)?!1:(this.build(t),!0)}async refresh(e=!1,t=()=>!1){let i=this.pages.read(this.scroller,this.pictures);if(await el(700)){if(t())return null;i=this.pages.read(this.scroller,this.pictures)}return!i||this.dead?!1:!e&&xh(i)===this.signature?(this.scan.links=i.links,this.frames=Ko(i),!1):(await this.pictures.load(ar(i.ops),700,this.late),this.dead?!1:t()?null:(this.build(i),!0))}glance(){this.pages.read(this.scroller,this.pictures)}late=e=>{this.strips.late(e);for(const t of this.tiles)t.ops.some(i=>i.kind==="image"&&(i.src===e||i.live===e)||i.masks?.some(n=>n.src===e))&&(t.stale=!0)};build(e){const t={tiles:this.tiles,trash:this.trash,objects:[...this.root.children]};this.trash=[],this.tiles=[],this.scan=e,this.signature=xh(e),this.frames=Ko(e),this.resize();const{shared:i,pictures:n}=this,a=e.width/2,s=e.width+e.gutter*2,o={...i,uHalf:{value:a},uGutter:{value:e.gutter},uShadow:{value:0}},c=[],l=this.path.near,d=Math.min(this.renderer.capabilities.maxTextureSize,3600);this.density=Math.min(3,Math.max(1.5,this.renderer.getPixelRatio()*l),d/s);const h=t_(e),u=({from:A,to:_},R,T)=>R+T/2>=A&&R+T/2<_,p=h.map(A=>{const _=[...e.solids,...e.cuts.map(R=>R.op)].filter(R=>u(A,R.y,R.h)&&R.h<Uo);return{top:Math.min(A.from,..._.map(R=>R.y-3)),end:Math.max(A.to,..._.map(R=>R.y+R.h+3))}}),g=(A,_)=>h.some((R,T)=>u(R,A,_)&&A>=p[T].top&&A+_<=p[T].end);e.solids=e.solids.filter(A=>g(A.y,A.h));const v=new Set(e.solids);e.cuts=e.cuts.filter(A=>g(A.op.y,A.op.h)&&(!A.on||v.has(A.on)));const f=new dv,m=new Map(t.tiles.map(A=>[A.key,A]));for(const[A,{from:_,to:R,background:T,doc:C}]of h.entries()){const{top:P,end:N}=p[A],U={x:0,y:P-yh,w:e.width,h:N-P+yh*2},L=e.ops.filter(oe=>bn(oe,U)),F=e.cuts.filter(oe=>oe.op.y+oe.op.h/2>=_&&oe.op.y+oe.op.h/2<R),I=e_(T,e),Z=I[0]*.3+I[1]*.59+I[2]*.11>.5,H={...o,uMap:{value:null},uCuts:{value:null},uGround:{value:new We().setRGB(...I)},uMapped:{value:0},uWas:{value:null},uMix:{value:1},uDark:{value:Z?.26:.5},uTile:{value:new X(U.w,U.y,U.h)}},j=F.length?vv(F,Math.min(2e3,d/this.density)):null,Q=`${_} ${R} ${U.y} ${U.h} ${e.width} ${this.density} ${T} ${Do(L)} ${F.length}`,Me={...U,from:_,to:R,background:T,doc:C,ops:L,key:Q,packed:j,uniforms:H,meshes:[],map:null,cuts:null,was:null,stale:!1},pe=m.get(Q);if(pe&&!pe.stale)[Me.map,Me.cuts]=[pe.map,pe.cuts],[pe.map,pe.cuts]=[null,null],this.dress(Me);else if(!this.reduced&&this.open>.9&&!L.some(oe=>oe.mover)){const oe=t.tiles.find(Y=>Y.map&&!Y.was&&Y.from===_&&Y.to===R&&Y.w===U.w&&Y.y===U.y&&Y.h===U.h&&!Y.ops.some(K=>K.mover));oe&&([Me.was,oe.map]=[oe.map,null],H.uWas.value=Me.was,H.uMix.value=0)}const Le=(oe,Y,K,me,Ce,ge={})=>{const Ee=this.mesh(oe,Y,K,me,Ce,ge);return c.push(Ee),Ee};Le(on(a+e.gutter,_,R),bo,To,H,0);const ie=new uv;for(const oe of e.solids)oe.y+oe.h/2>=_&&oe.y+oe.h/2<R&&mv(ie,f,oe,a,oe.link);if(ie.position.length){const oe=ie.geometry();Me.meshes.push(Le(oe,ih,rh,H,3)),Me.meshes.push(Le(oe,ih,rh,{...H,uShadow:{value:1}},1,{transparent:!0,depthWrite:!1,stencilWrite:!0,stencilFunc:ld,stencilRef:0,stencilZPass:od}))}if(j){const oe=_v(j,a,Y=>Y.on&&Y.on.link>=0?Y.on.link:Y.link);Me.meshes.push(Le(oe,Sv,wv,H,4,{transparent:!0,depthWrite:!1,blending:Ga,blendEquation:Ui,blendSrc:Hr,blendDst:lr,blendSrcAlpha:Hr,blendDstAlpha:lr}))}for(const oe of Me.meshes)oe.visible=!!Me.map;this.tiles.push(Me)}const[M,w]=[this.edgeColor(e,0),this.edgeColor(e,e.height-1)],x=A=>({...o,uMapped:{value:0},uMap:{value:null},uWas:{value:null},uMix:{value:1},uTile:{value:new X(1,0,1)},uGround:{value:new We().setRGB(...A)}});c.push(this.mesh(on(a+e.gutter,-3200,0),bo,To,x(M),0)),c.push(this.mesh(on(a+e.gutter,e.height,e.height+3200),bo,To,x(w),0));const S=A=>new X(...A[0]*.3+A[1]*.59+A[2]*.11>.5?[.1,.1,.12]:[1,1,1.03]);if(this.track=a+(e.gutter>=16?e.gutter/2:e.gutter),this.settings.progress!==!1){const A=e.sections.map(_=>_.y).slice(0,ma);for(;A.length<ma;)A.push(-9999);c.push(this.mesh(on(Ev,-40,e.height+40),Av,Rv,{...o,uDot:{value:S(e.ground)},uTrack:{value:this.track},uStops:{value:A},uLength:{value:e.height}},6,{transparent:!0,depthWrite:!1}))}const E=this.view.width<768;if(this.settings.stars!==!1){const A=(P,N,U,L,F)=>{const I={value:e.width/Math.round(e.width/U)};c.push(this.mesh(on(a,P,N),Dv,Uv,{...o,uPitch:I,uDot:{value:S(L)},...F},.5,{transparent:!0,depthWrite:!1}))},_=Math.max(1,1.2/l),R=this.path.top+this.view.height/2+this.path.lead;R<-40&&A(R-240,-4,(E?6.5:9)*_,M,{uTop:{value:R},uEnd:{value:-4}});const T=this.most+this.view.height/2+this.path.bottom,C=e.height+6;T-C>40&&A(C,T+240,(E?5:6.5)*_,w,{uTop:{value:T},uEnd:{value:C},uSince:this.arrived})}c.push(...this.strips.build(e,o,Do)),this.labels=Bv(f,e,E,this.settings.shapes),this.things.set(ov(f)),c.push(this.mesh(f.geometry(),bv,Tv,o,5,{transparent:!0,depthWrite:!1},!0)),this.root.add(...c),this.renderer.compile(this.scene,this.camera),this.root.remove(...t.objects);for(const A of t.trash)A.dispose();for(const A of t.tiles)this.strip(A),this.fade(A);this.middleAt(),this.develop(1e9,0)}mesh(e,t,i,n,a,s={},o=!1){const c=new uo({glslVersion:Ln,vertexShader:t,fragmentShader:i,uniforms:n,side:qt,...s});this.trash.push(c,e);const l=o?new qd(e,c):new ei(e,c);return l.frustumCulled=!1,l.renderOrder=a,l}edgeColor(e,t){const i=document.createElement("canvas"),n=e.width/24,a=t>0?Math.max(0,t+1-n*1.5):0;if(Ba(i,{x:0,y:a,w:e.width,h:n},24/e.width,e.ops.filter(h=>(h.kind==="fill"||h.kind==="image"&&h.alpha>.5)&&!h.mover&&h.w>e.width*.9&&h.y<=a+1&&h.y+h.h>=a+n-1),(t?e.parts.at(-1):e.parts[0]).background,this.pictures),!i.width||!i.height)return e.ground;const{data:s}=i.getContext("2d").getImageData(0,0,i.width,1),o=h=>s.reduce((u,p,g)=>g%4===h?u+p:u,0)/i.width/255,c=[o(0),o(1),o(2)],l=Math.max(...c),d=l>.12&&l<.62&&e.ops.some(h=>h.kind==="image"&&h.w>e.width*.9&&h.y<=a+1&&h.y+h.h>=a+n-1)?.2:1;return c.map(h=>h*d)}dress(e){e.uniforms.uMap.value=e.map,e.uniforms.uCuts.value=e.cuts,e.uniforms.uMapped.value=e.map?1:0;for(const t of e.meshes)t.visible=!!e.map}fade(e){e.was?.dispose(),e.was=e.uniforms.uWas.value=null,e.uniforms.uMix.value=1}strip(e){e.map?.dispose(),e.cuts?.dispose(),e.map=e.cuts=null}develop(e,t,i=!1){const{path:n,middle:a,tiles:s}=this,[o,c]=[a+n.top,a+n.bottom],l=v=>Math.max(0,o-v.to,v.from-c),d=performance.now(),h=s.filter(v=>(!v.map||v.stale)&&l(v)<=t).sort((v,f)=>l(v)-l(f));for(const v of h)if(this.paint(v),this.painted=performance.now(),this.painted-d>e)break;const u=s.filter(v=>v.map),p=(this.view.width<768?26e6:72e6)/(this.density*this.density);let g=u.reduce((v,f)=>v+f.w*f.h,0);if(i&&!h.length){const v=s.filter(f=>!f.map||f.stale).sort((f,m)=>l(f)-l(m))[0];v&&g+v.w*v.h<p*.9&&(this.paint(v),this.painted=performance.now())}if(!(g<=p))for(const v of u.sort((f,m)=>l(m)-l(f))){if(g<=p||l(v)<300)break;g-=v.w*v.h,this.strip(v),this.dress(v)}}paint(e){this.strip(e),e.stale=!1,this.cost.tiles++;const{pictures:t}=this,i=Math.min(this.density,Math.min(this.renderer.capabilities.maxTextureSize,4096)/e.h),n=e.doc.createElement("canvas");if(Ba(n,e,i,e.ops,e.background,t),e.map=this.texture(n,!1),e.packed){const{items:a,w:s,h:o}=e.packed,c=e.doc.createElement("canvas");c.width=Math.ceil(s*i),c.height=Math.ceil(o*i);const l=c.getContext("2d");kr(l);for(const{cut:d,x:h,y:u,pad:p}of a){const{op:g}=d;l.setTransform(c.width/s,0,0,c.height/o,0,0),l.beginPath(),l.save(),l.rect(h,u,g.w+p*2,g.h+p*2),l.clip(),l.translate(h+p-g.x,u+p-g.y),or(l,{...g,clips:g.clips.filter(v=>!!v.path)},i,t),l.restore()}e.cuts=this.texture(c,!0)}this.dress(e)}texture(e,t){const i=new mc(e);return i.generateMipmaps=!0,i.minFilter=xi,i.magFilter=xt,i.anisotropy=Math.min(16,this.renderer.capabilities.getMaxAnisotropy()),i.flipY=!1,i.premultiplyAlpha=t,this.renderer.initTexture(i),e.width=e.height=0,i}resize(){const e={width:this.canvas.clientWidth||window.innerWidth,height:this.canvas.clientHeight||window.innerHeight};this.view=e,this.renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),this.renderer.setSize(e.width,e.height,!1),this.renderer.getDrawingBufferSize(this.shared.uScreen.value);const t=yv(e,this.scan.width+this.scan.gutter*2);this.path?this.path.fit(e,t):this.path=new xv(e,t);const{path:i,camera:n,shared:a}=this;n.fov=Math.atan(e.height/2/i.distance)*360/Math.PI,n.aspect=e.width/e.height,n.near=i.distance*.08,n.far=i.distance*6,n.position.set(0,0,i.distance),n.updateProjectionMatrix(),a.uClear.value=e.width>=1024?212/e.width*a.uScreen.value.x:0,a.uPath.value=i.table,a.uStart.value=i.start,a.uStep.value=i.step,a.uRange.value.set(i.top,i.bottom)}frames=[];painted=0;moved=-1e4;start(){this.wanted=1,this.scroll=this.position(),this.done=0,this.middleAt(),this.develop(1e9,0),this.frame||(this.last=this.started=performance.now(),this.frame=requestAnimationFrame(this.tick))}keepClear(e){this.things.keepClear(e)}close(){this.wanted=0}setPointer(e){this.pointer=e}scrollFor(e){const{sections:t}=this.scan,{lead:i,current:n}=this.path,a=t[e+1]?.y??1/0;return(Math.min(t[e].y+this.view.height*.3,a-n-12)-this.view.height/2-i)/(1-Math.min(.9,i/this.most))}flat(e){const{left:t,top:i,right:n,bottom:a}=e.getBoundingClientRect(),s=this.scroller.top+this.scan.parts[0].shift,o=({x:c,y:l,w:d,h})=>c+d>t-this.scan.left&&c<n-this.scan.left&&l+h>i+s&&l<a+s;return!this.scan.cuts.some(c=>o(c.op))&&!this.scan.solids.some(c=>o(c)&&!(c.w>n-t&&c.h>a-i))}pick(e){if(this.open<.9)return Po;const{scan:t,path:i}=this,n=t.width/2,a=l=>{const{x:d,s:h}=i.unproject(e.x,e.y,l);return{x:d+n,y:h+this.middle}},s=a(0),o=t.solids.filter(l=>Math.abs(l.y+l.h/2-s.y)<l.h/2+60),c=[...new Set(o.map(l=>l.top))].sort((l,d)=>d-l);for(const l of c){const d=a(l),h=o.find(p=>p.top===l&&d.x>=p.x&&d.x<=p.x+p.w&&d.y>=p.y&&d.y<=p.y+p.h);if(!h)continue;const u=this.linkAt(d);return{link:u>=0?u:h.link,solid:h.link>=0?h:null}}return{link:this.linkAt(s),solid:null}}linkAt(e){let t=-1,i=1/0;return this.scan.links.forEach((n,a)=>{const s=qo(n);s.w*s.h<i&&s.w>0&&e.x>=s.x&&e.x<=s.x+s.w&&e.y>=s.y&&e.y<=s.y+s.h&&([t,i]=[a,s.w*s.h])}),t}point(e){this.hit={link:e,solid:this.scan.solids.find(t=>t.link===e&&e>=0)??null}}middleAt(){const e=Math.min(1,Math.max(0,this.scroll/this.most));return this.middle=this.scroll+this.view.height/2+this.path.lead*this.open*(1-e),e}tick=e=>{this.frame=requestAnimationFrame(this.tick);const t=performance.now(),i=Math.min(50,e-this.last);this.last=e;const n=this.reduced?1:this.wanted?i/Xv:-i/jv;this.progress=this.reduced?this.wanted:Math.min(1,Math.max(0,this.progress+n)),this.open=this.wanted?Jv(this.progress):Zv(this.progress);const a=this.position(),s=this.reduced?1:1-Math.exp(-i/qv);this.scroll+=(a-this.scroll)*s,Math.abs(a-this.scroll)<.05&&(this.scroll=a);const o=this.middleAt();this.done+=(o-this.done)*(this.reduced?1:1-Math.exp(-i/Yv));const c=this.reduced||!this.pointer?{x:0,y:0}:{x:this.pointer.x/this.view.width-.5,y:this.pointer.y/this.view.height-.5},l=1-Math.exp(-i/260);this.lean.x+=(c.x-this.lean.x)*l,this.lean.y+=(c.y-this.lean.y)*l,this.path.yaw=-this.lean.x*.07*this.open,this.path.pitch=-this.lean.y*.035*this.open,this.root.rotation.set(this.path.pitch,this.path.yaw,0),this.path.bend(this.open);const d=e-this.moved<140,h=this.progress===1&&e-this.moved>350&&e-this.painted>90;this.develop(this.progress<1?0:5,this.progress<1?0:this.view.height*(d?.6:1.4),h),this.strips.update(this.middle+this.path.top,this.middle+this.path.bottom,e-this.moved<300),this.pointer&&this.wanted&&(this.hit=d?Po:this.pick(this.pointer)),this.hover(i);for(const f of this.tiles)f.was&&(f.uniforms.uMix.value=Math.min(1,f.uniforms.uMix.value+i/$v),f.uniforms.uMix.value===1&&this.fade(f));this.things.update(this.path,this.middle,this.view,this.open,this.reduced?1e6:i);const{shared:u}=this;u.uOpen.value=this.open,this.reduced||(u.uTime.value=(e-this.started)/1e3),this.open>.45&&(u.uSince.value=this.reduced?99:u.uSince.value+i/1e3),this.open>.45&&this.middle+this.path.bottom>this.scan.height+60&&(this.arrived.value=this.reduced?99:this.arrived.value+i/1e3);const p=u.uTouch.value,g=this.pointer&&!this.reduced?this.path.unproject(this.pointer.x,this.pointer.y):null;g&&p.set(g.x,g.s+this.middle,p.z),p.z+=((g?1:0)-p.z)*l,u.uDone.value=this.done*this.scan.height,u.uScroll.value=this.middle,this.renderer.render(this.scene,this.camera),this.onFrame({scan:this.scan,path:this.path,scroll:this.middle,ahead:this.path.lead*Math.max(0,1-this.scroll/(this.view.height*.1)),open:this.open,labels:this.labels,things:this.things,hit:this.hit,view:this.view,time:e-this.started,track:{x:this.track,y:this.done*this.scan.height,done:this.done}});const v=performance.now()-t;this.cost.frames++,this.cost.total+=v,this.cost.worst=Math.max(this.cost.worst,v),!this.wanted&&this.progress===0&&(cancelAnimationFrame(this.frame),this.frame=0,this.onClosed())};hover(e){const t=this.hit.link>=0?this.hit.link:-1,i=this.hovers.length<wo;t>=0&&i&&!this.hovers.some(n=>n.id===t)&&this.hovers.push({id:t,amount:0,speed:0});for(const n of this.hovers){const a=n.id===t?1:0;if(this.reduced)n.amount=a;else for(let s=e/1e3;s>0;s-=.008){const o=Math.min(.008,s);n.speed+=((a-n.amount)*Co*Co-2*Co*n.speed)*o,n.amount+=n.speed*o}}this.hovers=this.hovers.filter(n=>n.id===t||n.amount>.004),this.shared.uHover.value.forEach((n,a)=>n.set(this.hovers[a]?.id??-7,this.hovers[a]?.amount??0))}async proof(e){const{scan:t,pictures:i}=this,n=document.createElement("canvas");return Ba(n,{x:0,y:0,w:t.width,h:Math.min(t.height,16e3/e)},e,t.ops,t.background,i),n.toDataURL("image/png")}dispose(){this.dead=!0,cancelAnimationFrame(this.frame),this.root.clear();for(const e of this.tiles)this.strip(e),this.fade(e);this.strips.dispose();for(const e of this.trash)e.dispose();this.renderer.dispose(),this.renderer.forceContextLoss()}}const Qv=(r,e)=>r==="mover"&&e?.again?e.at:r==="live"||r==="pane"||r==="element"||r==="on"?void 0:e,Do=r=>JSON.stringify(r.filter(e=>!e.idle),Qv),xh=r=>`${r.width} ${r.height} ${r.links.length} ${Do(r.ops)}`;function e_(r,e){if(r===e.background)return e.ground;const t=Object.assign(document.createElement("canvas"),{width:1,height:1}).getContext("2d");t.fillStyle=r,t.fillRect(0,0,1,1);const{data:i}=t.getImageData(0,0,1,1);return[i[0]/255,i[1]/255,i[2]/255]}const yh=24,Uo=1100;function t_(r){const[e,t]=[260,620],i=[...r.solids.map(s=>[s.y-3,s.y+s.h+3]),...r.cuts.map(s=>[s.op.y-3,s.op.y+s.op.h+3])].sort((s,o)=>s[0]-o[0]),n=[];for(const[s,o]of i){const c=n[n.length-1];c&&s<=c[1]?c[1]=Math.max(c[1],o):n.push([s,o])}const a=[];for(const s of r.parts){let o=s.from;for(;o<s.to;){let c=Math.min(s.to,o+t);s.to-c<120&&(c=Math.min(s.to,o+Uo));const l=c<s.to&&n.find(([d,h])=>c>d&&c<h);l&&(l[0]>=o+e?c=l[0]:l[1]<=o+Uo&&(c=l[1])),c=Math.min(s.to,c),a.push({from:o,to:c,background:s.background,doc:s.doc}),o=c}}return a}function on(r,e,t){const i=Math.max(1,Math.ceil((t-e)/16)),n=new Float32Array(i*18);for(let s=0;s<i;s++){const o=e+(t-e)*s/i,c=e+(t-e)*(s+1)/i;n.set([-r,o,0,-r,c,0,r,c,0,-r,o,0,r,c,0,r,o,0],s*18)}const a=new Dt;return a.setAttribute("position",new nt(n,3)),a}const i_=`
:host { all: initial; }
.root { --ink: #fafafa; --quiet: rgb(255 255 255 / 0.5); position: fixed; inset: 0; z-index: 2147483000; color: var(--ink); font-family: ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif; user-select: none; -webkit-user-select: none; -webkit-tap-highlight-color: transparent; }
.root[data-phase='loading'] { pointer-events: none; }
.root[data-hot] .track { cursor: pointer; }
.void { position: absolute; inset: 0; background: #030304; opacity: 0; transition: opacity 420ms cubic-bezier(0.22, 1, 0.36, 1); }
.stage { position: absolute; inset: 0; opacity: 0; transition: opacity 180ms ease-out; }
.stage canvas { display: block; width: 100%; height: 100%; }
.overlay { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; --curve-mono: ui-monospace, 'SF Mono', Menlo, Consolas, monospace; }
.track { position: absolute; inset: 0; overflow-x: hidden; overflow-y: auto; overscroll-behavior: contain; scrollbar-width: none; outline: none; }
.track::-webkit-scrollbar { display: none; }
.length { width: 1px; }
.root[data-phase='open'] .void, .root[data-phase='open'] .stage, .root[data-phase='closing'] .stage { opacity: 1; }
.root[data-phase='closing'] .void { opacity: 0; transition: opacity 520ms ease-in 420ms; }
.hud { opacity: 0; transition: opacity 180ms ease-out; }
.root:not([data-phase='open']) .hud { pointer-events: none; }
.root[data-phase='open'] .hud { opacity: 1; transition: opacity 500ms ease-out 900ms; }
ul { position: absolute; left: clamp(1.25rem, 2.6vw, 2.75rem); top: 50%; display: none; margin: 0; padding: 0; list-style: none; transform: translateY(-50%); }
button { appearance: none; margin: 0; border: 0; background: none; cursor: pointer; }
li button { display: flex; width: 9.25rem; align-items: center; justify-content: space-between; gap: 0.5rem; padding: 0.3125rem 0; color: var(--quiet); font: 400 0.8125rem / 1.25rem ui-monospace, 'SF Mono', Menlo, Consolas, monospace; text-align: left; transition: color 160ms ease-out; }
.name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dot { flex: none; width: 5px; height: 5px; border-radius: 50%; box-shadow: 0 0 0 1px var(--quiet); transition: background-color 160ms ease-out, box-shadow 160ms ease-out, transform 160ms ease-out; }
li button[aria-current] { color: var(--ink); }
li button[aria-current] .dot { background: var(--ink); box-shadow: 0 0 0 1px var(--ink); transform: scale(1.15); }
button:focus-visible { outline: 2px solid rgb(255 255 255 / 0.6); outline-offset: 4px; border-radius: 6px; }
.back { position: absolute; left: 50%; bottom: max(1.125rem, env(safe-area-inset-bottom)); display: inline-flex; height: 2.5rem; align-items: center; gap: 0.5rem; padding: 0 1rem 0 0.75rem; border: 1px solid rgb(255 255 255 / 0.16); border-radius: 999px; background: rgb(12 12 14 / 0.86); color: var(--ink); font: 400 0.875rem / 1 ui-sans-serif, system-ui, sans-serif; white-space: nowrap; transform: translateX(-50%); transition: background-color 150ms ease-out, scale 150ms ease-out; }
.back:focus-visible { border-radius: 999px; outline-offset: 2px; }
.back:active { scale: 0.97; }
.back kbd { display: none; margin-left: 0.25rem; color: var(--quiet); font: 400 0.75rem ui-monospace, 'SF Mono', Menlo, Consolas, monospace; }
@media (hover: hover) { li button:hover { color: var(--ink); } .back:hover { background: rgb(32 32 36 / 0.92); } .back kbd { display: inline; } }
@media (min-width: 1024px) { ul { display: block; } .back { top: clamp(1.25rem, 2.6vw, 2.25rem); bottom: auto; left: clamp(1.25rem, 2.6vw, 2.75rem); transform: none; } }
@media (prefers-reduced-motion: reduce) { .void, .root[data-phase='closing'] .void, .root[data-phase='open'] .hud { transition: opacity 200ms ease-out; } }
.veil, .shade { position: fixed; inset: 0; width: 100%; height: 100%; max-width: none; max-height: none; margin: 0; padding: 0; border: 0; overflow: hidden; background: ${Jh}; pointer-events: none; }
.shade { background: rgb(3 3 4 / 0.72); opacity: 0; transition: opacity 260ms ease-out; }
.shade.on { opacity: 1; pointer-events: auto; }
.done { position: absolute; left: 50%; top: 1rem; height: 2.5rem; padding: 0 1rem; border: 1px solid rgb(255 255 255 / 0.16); border-radius: 999px; background: rgb(12 12 14 / 0.86); color: #fafafa; font: 400 0.875rem / 1 ui-sans-serif, system-ui, sans-serif; transform: translateX(-50%); }
@media print { .root { display: none; } }
`,Mh=420,r_=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,ga=new Ru;let va=null;const n_=()=>{let r=document.querySelector("[data-curved-3d-pages]");return r||(r=document.createElement("div"),r.dataset.curved3dPages="",r.setAttribute("data-curved-3d-ignore",""),r.inert=!0,document.body.append(r)),r},_a=r=>(va?.of!==r&&(va={of:r,is:new Tu(r,n_())}),va.is);async function a_(r){const e=_a(r);await e.open();const t=e.read(new Fa(document,r),ga);t&&await ga.load(ar(t.ops),8e3,()=>{})}class s_{constructor(e){this.settings=e;const t={back:"Back to flat",sections:"Sections",...e.text};this.scroller=new Fa(document,e);const i=this.host.attachShadow({mode:"open"}),n=new CSSStyleSheet;n.replaceSync(i_),i.adoptedStyleSheets=[n],this.host.setAttribute("data-curved-3d-ignore",""),i.innerHTML='<div class="root" data-phase="loading"><div class="void"></div><div class="stage" aria-hidden="true"></div><canvas class="overlay" aria-hidden="true"></canvas><div class="track" tabindex="-1"><div class="length"></div></div><nav class="hud"><ul></ul></nav><div class="hud"><button type="button" class="back"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/></svg><span></span><kbd>Esc</kbd></button></div></div>';const a=s=>i.querySelector(s);this.root=a(".root"),this.track=a(".track"),this.length=a(".length"),this.list=a("ul"),this.back=a(".back"),this.back.querySelector("span").textContent=t.back,a("nav").setAttribute("aria-label",t.sections),a(".stage").append(this.canvas),this.stage=new Kv(this.canvas,e,this.scroller,_a(e),ga,this.reduced),this.overlay=new Uh(a(".overlay"),{progress:e.progress!==!1,rulers:e.rulers!==!1}),this.panes=new Qh(i,this.reduced),document.body.append(this.host)}settings;host=document.createElement("curved-3d");root;track;length;list;back;canvas=document.createElement("canvas");stage;overlay;panes;scroller;abort=new AbortController;observers=[];reduced=r_();ready=!1;timer=0;syncing=0;busy=0;address=location.href;settled=()=>{};closed=new Promise(e=>this.settled=e);async open(){const{stage:e,overlay:t,track:i,scroller:n}=this;return e.position=()=>i.scrollTop,await e.load()?this.abort.signal.aborted?!1:(this.ready=!0,this.arrange(),i.scrollTop=n.top,e.onFrame=a=>{t.draw(a),this.panes.draw(a,e.frames),this.root.toggleAttribute("data-hot",a.hit.link>=0||!!this.over&&!!this.panes.at(this.over))},t.onActive=a=>{this.list.querySelectorAll("button").forEach((s,o)=>o===a?s.setAttribute("aria-current","true"):s.removeAttribute("aria-current"))},e.onClosed=()=>{this.root.dataset.phase="gone",setTimeout(()=>this.remove(),200)},this.listen(),e.start(),this.root.dataset.phase="open",this.track.focus({preventScroll:!0}),this.settings.onOpen?.(),this.waits.push(window.setTimeout(this.wake,this.reduced?100:1600)),!0):(this.remove(),!1)}woken=0;walked=-1e4;wake=async()=>{const{scroller:e}=this,t=performance.now();if(t-this.moved<900||t-this.pressed<2500){this.waits.push(window.setTimeout(this.wake,1e3));return}const i=window.innerHeight*.85,n=e.top,a=Math.min(e.most,i*14);if(a<40)return;Ra(2e3);const s=l=>{e.to(l),this.put=e.top,this.walked=performance.now()};this.waking=!0,n>i/2&&(s(0),await new Promise(l=>setTimeout(l,400)));const o=l=>l.getElementsByTagName("*").length,c=[...e.root.getElementsByTagName("*")].filter(l=>{const{top:d,bottom:h,width:u,height:p}=l.getBoundingClientRect();return h>0&&d<window.innerHeight&&u>80&&p>60&&o(l)>3&&o(l)<200});for(const l of[!1,!0]){if(l&&c.filter(d=>!d.isConnected||o(d)<2).length<2)break;this.waking=!l;for(let d=i;d<a+i&&!(this.abort.signal.aborted||this.root.dataset.phase!=="open"||this.stirred>t||performance.now()-t>(l?9e3:1500));d+=i)if(s(Math.min(d,a)),await new Promise(h=>requestAnimationFrame(()=>requestAnimationFrame(h))),!!l){if(await new Promise(h=>setTimeout(h,320)),this.stirred>t)break;this.stage.glance(),this.again(!1,!0)}}if(!this.abort.signal.aborted){this.moved>t&&++this.woken<4&&this.waits.push(window.setTimeout(this.wake,1500)),s(this.stirred>t?Math.min(this.track.scrollTop,e.most):n);for(const l of[500,1200])this.waits.push(window.setTimeout(()=>{this.waking=!1,this.again(!1,!0)},l))}};waking=!1;close=()=>{if(!this.ready)return this.remove();this.root.dataset.phase!=="closing"&&(this.sync(),this.root.dataset.phase="closing",this.stage.close())};remove(){this.abort.signal.aborted||(this.abort.abort(),clearTimeout(this.timer),clearTimeout(this.syncing),this.waits.forEach(clearTimeout),this.observers.forEach(e=>e.disconnect()),this.panes.dispose(),this.stage.dispose(),this.host.remove(),va?.is.close(),this.settings.onClose?.(),this.settled())}arrange(){const{stage:e,list:t}=this;this.length.style.height=`${e.most+this.root.clientHeight}px`;const i=e.scan.sections.map(a=>a.name);[...t.querySelectorAll(".name")].map(a=>a.textContent).join("|")!==i.join("|")&&t.replaceChildren(...i.map((a,s)=>{const o=document.createElement("li");return o.innerHTML='<button type="button"><span class="name"></span><span class="dot"></span></button>',o.querySelector(".name").textContent=a,o.querySelector("button").addEventListener("click",()=>this.goTo(s)),s===this.overlay.active&&o.firstElementChild.setAttribute("aria-current","true"),o}));const n=[t,this.back].map(a=>a.getBoundingClientRect()).filter(a=>a.width);e.keepClear(n.map(a=>({x0:a.left,y0:a.top,x1:a.right,y1:a.bottom}))),this.overlay.dots=[...t.querySelectorAll(".dot")].map(a=>a.getBoundingClientRect()).filter(a=>a.width).map(a=>({x:a.x+a.width/2,y:a.y+a.height/2}))}goTo(e){this.overlay.picked=e;const t=e===0?0:this.stage.scrollFor(e);this.track.scrollTo({top:t,behavior:this.reduced?"instant":"smooth"})}sync=()=>{const e=Math.min(this.track.scrollTop,this.scroller.most);Math.abs(this.scroller.top-e)<=1||(this.scroller.to(e),this.put=this.scroller.top)};gliding=0;hands=0;put=-1;due=0;cost=0;lastRead=0;stirred=0;moved=0;pressed=-1e4;changed=!1;over=null;again=(e=!1,t=!1)=>{if(!this.ready||this.root.dataset.phase!=="open"||this.waking&&!e)return;const i=performance.now(),n=i+(t?Math.max(20,this.lastRead+Math.min(400,80+this.cost*4)-i):e?140:350*2**this.busy);this.timer&&this.due<=n&&!e||(clearTimeout(this.timer),this.due=n,this.timer=window.setTimeout(async()=>{this.timer=0;const a=performance.now()-this.moved,s=()=>performance.now()-this.pressed>1500&&performance.now()-this.moved<Mh;if(s()||performance.now()-this.pressed>1500&&!t&&!e&&performance.now()-this.stirred<450){this.changed=!0,this.due=performance.now()+Math.max(60,Mh-a),this.timer=window.setTimeout(()=>{this.timer=0,this.again(e,t)},this.due-performance.now());return}this.changed=!1;const o=performance.now(),c=this.stage.refresh(e,s);this.watch?.takeRecords();const l=await c;if(l===null)return this.changed=!0,this.again(e,t);this.lastRead=performance.now(),this.cost=this.lastRead-o,this.busy=l&&!e&&!t?Math.min(5,this.busy+1):0,l&&this.arrange()},n-i))};settle(e){const t=au(e,i=>this.stage.flat(i));return t==="found"&&this.again(!1,!0),t==="known"}answer(){Ra(1500),this.pressed=performance.now(),this.waking=!1,this.busy=0,this.again(!1,!0);for(const e of[260,700,1400])this.waits.push(window.setTimeout(()=>this.again(!1,!0),e))}waits=[];watch;listen(){const{root:e,stage:t,overlay:i,track:n,scroller:a}=this,{signal:s}=this.abort;n.addEventListener("scroll",()=>{this.stirred=this.moved=performance.now(),t.moved=this.moved,Ra(700),clearTimeout(this.syncing),this.syncing=window.setTimeout(()=>{this.syncing=0,this.sync(),(this.changed||document.getAnimations().some(m=>m.timeline!==document.timeline))&&this.again()},Math.max(160,this.gliding-performance.now()))},{signal:s,passive:!0}),(a.inner?a.root:window).addEventListener("scroll",()=>{if(Math.abs(a.top-this.put)<1||performance.now()-this.walked<500)return;this.put=-1;const m=performance.now(),M=Math.abs(a.top-Math.min(n.scrollTop,a.most));M<=1||m-this.hands<300||(M>140&&(this.gliding=m+900),n.scrollTo({top:a.top,behavior:m<this.gliding&&!this.reduced?"smooth":"instant"}))},{signal:s,passive:!0});const o=()=>{this.hands=performance.now(),this.gliding=0,i.picked=-1};for(const m of["wheel","touchmove"])e.addEventListener(m,o,{signal:s,passive:!0});n.addEventListener("pointerdown",o,{signal:s});let c=0,l=0;window.addEventListener("keydown",m=>{const M=this.root.getRootNode().activeElement?.matches("button");if(!/^(Arrow(Up|Down)|Page(Up|Down)|Home|End)$/.test(m.key)&&(m.key!==" "||M)||(o(),m.ctrlKey||m.metaKey||m.altKey||m.defaultPrevented))return;m.preventDefault();const w=n.scrollHeight-n.clientHeight,x=n.clientHeight*.875,S=m.timeStamp-l<400?c:n.scrollTop,E={ArrowUp:-40,ArrowDown:40,PageUp:-x,PageDown:x," ":m.shiftKey?-x:x,Home:-w,End:w}[m.key];c=Math.max(0,Math.min(w,S+(m.key==="Home"||m.key==="End"?E*2:E))),l=m.timeStamp,n.scrollTo({top:c,behavior:this.reduced?"instant":"smooth"})},{signal:s,capture:!0});const d=m=>({x:m.clientX,y:m.clientY}),h=m=>m.composedPath()[0].closest?.("button")!=null;e.addEventListener("pointermove",m=>{if(m.pointerType!=="mouse")return;this.stirred=performance.now();const M=d(m),w=i.noteAt(M);this.over=h(m)?null:M,t.setPointer(h(m)||w?null:M),w?t.point(w.link):h(m)&&t.point(-1)},{signal:s}),e.addEventListener("pointerleave",()=>{this.over=null,t.setPointer(null),t.point(-1)},{signal:s});for(const m of["wheel","touchmove","pointerdown","pointerup","mousedown","mouseup","touchstart","touchend","click","auxclick","dblclick","focusin","focusout"])this.host.addEventListener(m,M=>M.stopPropagation(),{signal:s,passive:!0});for(const m of["click","auxclick"])e.addEventListener(m,M=>{if(h(M)||m==="auxclick"&&M.button!==1)return;const w=d(M),x=m==="click"&&this.panes.at(w);if(x)return this.panes.bring(x);this.press(i.noteAt(w)?.link??t.pick(w).link,M)},{signal:s});document.addEventListener("focusin",m=>{if(this.host.contains(m.target))return;t.setPointer(null);const M=t.scan.links.findIndex(x=>x.element===m.target);t.point(M);const w=t.scan.links[M]&&qo(t.scan.links[M]);w?.w&&n.scrollTo({top:w.y-e.clientHeight*.45,behavior:this.reduced?"instant":"smooth"})},{signal:s}),window.addEventListener("keydown",m=>{m.key!=="Escape"||m.defaultPrevented||(this.panes.inFront?this.panes.release():this.close())},{signal:s});const u=new ResizeObserver(()=>{const m=`${e.clientWidth} ${e.clientHeight} ${a.height}`;if(m===p)return;const M=!p;p=m;const w=`${e.clientWidth} ${e.clientHeight}`;!M&&w!==g&&this.panes.dispose(),g=w,_a(this.settings).resize(),M||this.again(!0)});let p="",g="";u.observe(e),u.observe(a.root),a.inner||u.observe(document.documentElement);const v=new MutationObserver(m=>{m.filter(M=>this.panes.own(M)?!1:M.attributeName!=="style"||M.target===document.documentElement?!0:this.host.contains(M.target)||kh(M.target)?!1:Ca(M.target)?!0:(Nh(M.target)&&this.again(!1,!0),!Lh(M.target))).filter(M=>{const w=M.target.nodeType===1?M.target:M.target.parentElement;return!w||this.host.contains(w)||w===document.documentElement||w===document.body?!0:!this.settle(M.type==="childList"?w.firstElementChild??w:w)}).some(M=>!this.host.contains(M.target)&&!M.target.closest?.("[data-curved-3d-ignore]"))&&(this.address!==location.href&&(this.address=location.href,this.busy=0),this.again())});this.watch=v,v.observe(a.root,{subtree:!0,childList:!0,characterData:!0,attributes:!0,attributeFilter:["style","class","src","open","hidden","aria-expanded","data-state"]}),v.observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","data-mode","style"]});const f=window.setInterval(()=>{Fh()&&this.again(!1,!0);for(const m of document.getAnimations()){const{effect:M}=m,{target:w,pseudoElement:x}=M??{};ba(m)&&w&&!x&&!this.host.contains(w)&&M.getComputedTiming().iterations!==1/0&&this.settle(w)}},300);for(const m of["transitionrun","transitionend","transitioncancel","animationstart","animationend"])a.root.addEventListener(m,M=>{this.host.contains(M.target)||Ca(M.target)||M instanceof TransitionEvent&&!/transform|translate|height|opacity|display/.test(M.propertyName)||this.again(!1,!0)},{signal:s,passive:!0});this.observers.push(u,v,{disconnect:()=>clearInterval(f)})}press(e,t){const i=this.stage.scan.links[e];if(!i)return t.type==="click"&&this.tap(document.body,t),this.answer();const{element:n,field:a}=i;if(a&&n.ownerDocument===document){this.close(),this.closed.then(()=>n.focus());return}const{ctrlKey:s,metaKey:o,shiftKey:c,altKey:l,button:d}=t;if(n.ownerDocument!==document){const h=n.closest("a[href]");if(!h)return n.click(),this.answer();const u=document.createElement("a");return u.href=h.href,u.target=h.target,u.rel=h.rel,document.body.append(u),u.dispatchEvent(new MouseEvent("click",{bubbles:!0,cancelable:!0,ctrlKey:s,metaKey:o,shiftKey:c,altKey:l,button:d})),u.remove()}this.tap(n,t),this.answer()}tap(e,{ctrlKey:t,metaKey:i,shiftKey:n,altKey:a,button:s}){const o=e.getBoundingClientRect(),c={bubbles:!0,cancelable:!0,composed:!0,view:window,detail:1,ctrlKey:t,metaKey:i,shiftKey:n,altKey:a,button:s,clientX:o.x+o.width/2,clientY:o.y+o.height/2},l={...c,pointerId:1,pointerType:"mouse",isPrimary:!0};e.dispatchEvent(new PointerEvent("pointerdown",{...l,buttons:1})),e.dispatchEvent(new MouseEvent("mousedown",{...c,buttons:1})),e.dispatchEvent(new PointerEvent("pointerup",l)),e.dispatchEvent(new MouseEvent("mouseup",c)),e.dispatchEvent(new MouseEvent("click",c))}report(){const{stage:e}=this,{scan:t,cost:i}=e,n={};for(const s of t.solids)n[s.kind]=(n[s.kind]??0)+1;const a=_a(this.settings).missing;return{sheet:{width:t.width,height:t.height,left:t.left},sections:t.sections.map(s=>({name:s.name,at:Math.round(s.y)})),raised:{...n,outlines:t.cuts.length},links:t.links.length,pictures:{blocked:[...ga.blocked]},notes:[...new Set(t.remarks),...a.map(s=>`page not opened: ${s}`)],frame:{average:+(i.total/Math.max(1,i.frames)).toFixed(2),worst:+i.worst.toFixed(1),frames:i.frames,painted:i.tiles}}}proof(e=1){return this.stage.proof(e)}}export{s_ as View,a_ as warm};
