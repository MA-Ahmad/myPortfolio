/*! curved-3d 0.1.0 | MIT | includes three.js, MIT, (c) three.js authors */
/* eslint-disable */
const Ur=(r,e=0,t=1)=>Math.min(t,Math.max(e,r)),Bt=(r,e,t)=>{const i=Ur((r-e)/(t-e));return i*i*(3-2*i)},Th=([r,e,t])=>r+e+t>1.5,Go=(r,e)=>{const t=r.x+(e.x-r.x)*.5;return{a:{x:t,y:r.y},b:{x:t,y:e.y}}},Ah=(r,e,t)=>{const{a:i,b:n}=Go(r,e),a=(s,o,c,l)=>(1-t)**3*s+3*(1-t)**2*t*o+3*(1-t)*t*t*c+t**3*l;return{x:a(r.x,i.x,n.x,e.x),y:a(r.y,i.y,n.y,e.y)}};class Rh{constructor(e,t){this.canvas=e,this.parts=t,this.g=e.getContext("2d");const i=getComputedStyle(e);this.sans=i.fontFamily,this.mono=i.getPropertyValue("--curve-mono").trim()||"monospace"}canvas;parts;dots=[];active=0;picked=-1;onActive=()=>{};g;strength=[];areas=[];passed=[];room=new Map;head=0;readout=1;inset=0;sans="sans-serif";mono="monospace";noteAt(e){return this.areas.find(t=>e.x>=t.x&&e.x<=t.x+t.w&&e.y>=t.y&&e.y<=t.y+t.h)?.note??null}draw(e){const{canvas:t,g:i}=this,{view:n,open:a}=e,s=Math.min(2,window.devicePixelRatio||1),[o,c]=[Math.round(n.width*s),Math.round(n.height*s)];(t.width!==o||t.height!==c)&&(t.width=o,t.height=c),i.setTransform(s,0,0,s,0,0),i.clearRect(0,0,n.width,n.height);const l=Bt(a,.55,1);l<=0||(this.measures(e,l),this.passed=[],this.wires(e,l),this.areas=[],n.width>=1024&&this.notes(e,l),this.parts.progress&&this.progress(e,l),this.parts.rulers&&this.rulers(e,l))}fade(e,t){return Bt(e,-10,t*.08)*(1-Bt(e,t*.84,t*.97))}progress({scan:e,path:t,scroll:i,view:n,track:a},s){const{g:o}=this,c=e.width/2+e.gutter,l=t.project(c+25,a.y-i);this.head=l.y;const d=!this.areas.some(g=>g.note.side>0&&l.y>g.y-14&&l.y<g.y+g.h+14),u=l.x<n.width-44;this.readout+=((d&&u?1:0)-this.readout)*.16,this.inset+=((u?0:1)-this.inset)*.16,o.font=`500 ${Ur(12.5*l.scale,10,16)}px ${this.mono}`,o.textBaseline="middle";const h=.95*s*Bt(l.y,-10,24)*(1-Bt(l.y,n.height*.95,n.height)),f=`${Math.round(a.done*100)}%`;for(const[g,v,p]of[[this.readout,"left",l.x],[this.inset,"right",t.project(c-22,a.y-i).x]]){if(g<.01)continue;o.textAlign=v;const m=v==="right"&&Th(e.ground)?"20,20,24":"255,255,255";o.fillStyle=`rgba(${m},${h*g})`,o.fillText(f,p,l.y)}}rulers({scan:e,path:t,scroll:i,view:n},a){const{g:s}=this,o=e.width/2+e.gutter;s.textBaseline="middle";const c=Math.max(0,Math.ceil((i+t.top)/500)*500);for(let l=c;l<=Math.min(e.height,i+t.bottom);l+=500)for(const d of[-1,1]){const u=t.project(d*(o+25),l-i);if(this.areas.some(v=>v.note.side===d&&u.y>v.y-12&&u.y<v.y+v.h+12)||d>0&&Math.abs(u.y-this.head)<20)continue;s.font=`${Ur(11.5*u.scale,8,15)}px ${this.mono}`;const h=s.measureText(String(l)).width+4;if(d<0?u.x<h:u.x>n.width-h)continue;const f=this.dots,g=d<0?this.free(`${l}`,u.x-h,u.y-7,h,14)*(f.length&&u.x-h<f[0].x+12&&u.y>f[0].y-16&&u.y<f[f.length-1].y+16?0:1):1;s.textAlign=d<0?"right":"left",s.fillStyle=`rgba(255,255,255,${.5*g*a*this.fade(u.y,n.height)})`,s.fillText(String(l),u.x,u.y)}}measures({labels:e,path:t,scroll:i,view:n,things:a},s){const{g:o}=this;o.textBaseline="middle";for(const c of e){const l=a.shown[c.thing]??1,d=c.y-i;if(d<t.top-100||d>t.bottom+100)continue;const u=t.project(c.x,d,c.h),h=this.fade(u.y,n.height)*(1-Bt(d,t.bottom*.45,t.bottom*.8));h<=.01||u.x<56||u.x>n.width-56||(o.font=`${Ur(12*u.scale,8.5,14)}px ${this.mono}`,o.textAlign=c.align<0?"right":c.align>0?"left":"center",o.fillStyle=`rgba(255,255,255,${.62*s*h*l*l})`,o.fillText(c.text,u.x,u.y))}}wires({scan:e,path:t,scroll:i,ahead:n,view:a,track:s,things:o},c){const{g:l,dots:d}=this,u=e.sections[0]?.y??0,h=u+(i-n+t.current-u)*Bt(s.done,0,.07),f=h+Math.max(0,e.height-h)*Bt(s.done,.8,1);let g=0;if(e.sections.forEach((M,T)=>{M.y<=f&&(g=T)}),e.sections[this.picked]&&(g=this.picked),g!==this.active&&(this.active=g,this.onActive(g)),o.wire=[],!d.length)return;e.sections.forEach((M,T)=>{this.strength[T]=(this.strength[T]??0)+((T===g?1:0)-(this.strength[T]??0))*.12});const v=-(e.width/2+e.gutter),p=e.sections.flatMap(({targets:M},T)=>M.map(x=>({target:x,i:T}))).flatMap(({target:M,i:T})=>{const x=d[T],S=this.strength[T];if(!x||S<.01)return[];const E=M.y-i;if(E<t.top||E>t.bottom)return[];const A=t.project(M.x,E,M.h),_=M.x-v>170?t.project(v,E,M.h):A,R=S*c*Bt(A.y,-10,50)*(1-Bt(A.y,a.height*.8,a.height*.95))*Bt(_.x-x.x,16,60);return R<=.01?[]:[{dot:x,rim:_,p:A,alpha:R,lit:S,pale:M.pale}]});for(const{dot:M,rim:T,alpha:x,lit:S}of p){if(x<.05)continue;const E=Array.from({length:33},(A,_)=>Ah(M,T,_/32));this.passed.push(...E),S>.4&&o.wire.push(...E)}const m=[{ink:"255,255,255"}];if(p.some(M=>M.pale)){const M=new Path2D,[T,x]=[t.top,t.bottom];for(let E=0;E<=40;E++){const A=t.project(v,T+(x-T)*E/40);M.lineTo(A.x,A.y)}M.lineTo(a.width,a.height*2),M.lineTo(a.width,-a.height);const S=new Path2D(M);S.rect(-a.width,-a.height*4,a.width*4,a.height*12),m[0].area=S,m.push({ink:"20,20,24",area:M,pale:!0},{ink:"255,255,255",area:M,pale:!1})}for(const{ink:M,area:T,pale:x}of m){l.save(),T&&l.clip(T,"evenodd"),l.lineWidth=1;for(const{dot:S,rim:E,p:A,alpha:_,lit:R,pale:w}of p){if(x!==void 0&&x!==w)continue;const{a:C,b:L}=Go(S,E);l.strokeStyle=`rgba(${M},${.55*_})`;const I=Math.hypot(A.x-S.x,A.y-S.y)*1.3;l.setLineDash(R>.985?[]:[I*R,I*2]),l.beginPath(),l.moveTo(S.x,S.y),l.bezierCurveTo(C.x,C.y,L.x,L.y,E.x,E.y),l.lineTo(A.x,A.y),l.stroke(),l.setLineDash([]),l.fillStyle=`rgba(${M},${_})`,l.beginPath(),l.arc(A.x,A.y,2.2*R,0,6.2832),l.fill()}l.restore()}}free(e,t,i,n,a){const s=this.passed.some(l=>l.x>t-8&&l.x<t+n+8&&l.y>i-6&&l.y<i+a+6),o=this.room.get(e)??(s?0:1),c=o+((s?0:1)-o)*.16;return this.room.set(e,c),c}notes({scan:e,path:t,scroll:i,view:n,hit:a},s){const{g:o}=this,c=e.width/2+e.gutter;o.textBaseline="alphabetic";for(const l of e.notes){const d=l.y-i;if(d<t.top||d>t.bottom)continue;const u=t.project(l.x,d,l.h),{side:h}=l,f=Ur(17*u.scale,11,21),g=20*u.scale,v=u.y-g,p=t.project(h*c,d).x+h*22*u.scale;o.font=`500 ${f}px ${this.sans}`;const m=o.measureText(l.text).width,M=h<0?p-m-200:n.width-24-p-m,T=s*this.fade(u.y,n.height)*Bt(M,-6,14)*(h<0?this.free(`${l.text} ${l.y}`,p-m,v-f*1.7,m,f*1.7+4):1);if(T<=.01)continue;const x=a.link===l.link?1:0,S=o.createLinearGradient(p,0,p+h*(m+40),0);S.addColorStop(0,`rgba(3,3,4,${.92*T})`),S.addColorStop(.75,`rgba(3,3,4,${.92*T})`),S.addColorStop(1,"rgba(3,3,4,0)"),o.fillStyle=S,o.fillRect(h<0?p-m-40:p,v-f*1.7,m+40,f*1.7),o.strokeStyle=`rgba(255,255,255,${(.42+.4*x)*T})`,o.lineWidth=1,o.beginPath(),o.moveTo(u.x,u.y),o.lineTo(u.x+h*g,v),o.lineTo(p+h*(m+6),v),o.stroke(),o.fillStyle=`rgba(255,255,255,${T})`,o.beginPath(),o.arc(u.x,u.y,2,0,6.2832),o.fill(),o.textAlign=h<0?"right":"left",o.fillText(l.text,p,v-f*.45),this.areas.push({note:l,x:h<0?p-m:p,y:v-f*1.7,w:m,h:f*2.1})}}}const Vo=14,Ch=r=>r.ownerDocument.defaultView;function ya(r){const{transform:e,translate:t}=Ch(r).getComputedStyle(r),i={x:0,y:0};if(e&&e!=="none"){const n=/matrix(3d)?\(([^)]+)\)/.exec(e);if(!n)return null;const a=n[2].split(",").map(Number),[s,o,c,l,d,u]=n[1]?[a[0],a[1],a[4],a[5],a[12],a[13]]:a;if(Math.abs(s-1)>.001||Math.abs(l-1)>.001||Math.abs(o)>.001||Math.abs(c)>.001)return null;[i.x,i.y]=[d,u]}if(t&&t!=="none"){const{offsetWidth:n=0,offsetHeight:a=0}=r,[s,o="0"]=t.split(" "),c=(l,d)=>(parseFloat(l)||0)*(l.endsWith("%")?d/100:1);i.x+=c(s,n),i.y+=c(o,a)}return i}const Gi=new Map,Ma=new WeakMap,Wo=500;function Lh(r){const{transform:e,translate:t,opacity:i,filter:n,scale:a}=r.style??{},s=`${e} ${t}`,o=`${i} ${n} ${a}`,c=performance.now(),l=Ma.get(r);if(l?.at===s&&l.look===o)return!1;if(!l||c-l.since>Wo||l.look!==o)return Gi.delete(r),Ma.set(r,{at:s,look:o,since:c,times:1,looked:l&&l.look!==o?c:l?.looked??0}),!1;if(Object.assign(l,{at:s,since:c,times:l.times+1}),l.times<4||c-l.looked<600)return!1;const d=!Gi.has(r);return Gi.set(r,c),d}const Ph=r=>Gi.has(r)||(Ma.get(r)?.times??0)>1;function Dh(){let r=!1;for(const[e,t]of Gi)performance.now()-t<Wo&&e.isConnected||(Gi.delete(e),r=!0);return r}const Sa=({playState:r,timeline:e})=>r==="running"&&!(e&&"source"in e)&&!(e&&"subject"in e);function Uh(r){const e=new Set,t=new Set;for(const i of r.getAnimations?.()??[]){const n=i.effect;if(!Sa(i)||!n?.target||n.pseudoElement)continue;const a=n.getKeyframes(),s=a.some(l=>"transform"in l||"translate"in l),o=!a.some(l=>"scale"in l||"rotate"in l||/scale|rotate|skew/.test(String(l.transform??""))),c=n.getComputedTiming().iterations===1/0;s&&o&&(c||"transitionProperty"in i)?e.add(n.target):c&&t.add(n.target)}for(const i of Gi.keys())i.ownerDocument===r&&e.add(i);return{slides:e,idle:t}}const ar=r=>r.some(e=>e.mover)?r.flatMap(e=>e.mover?[e,...e.mover.ops]:[e]):r;function Xo(r){if(!r.mover)return r;const e=ya(r.mover.element)??{x:0,y:0},{box:t}=r.mover,[i,n]=[Math.max(t.x,r.x+e.x),Math.max(t.y,r.y+e.y)];return{x:i,y:n,w:Math.max(0,Math.min(t.x+t.w,r.x+e.x+r.w)-i),h:Math.max(0,Math.min(t.y+t.h,r.y+e.y+r.h)-n)}}const ba=new WeakMap,Ir=new WeakSet,qo=new WeakSet,Ih=r=>[r,...r.children].some(e=>Ir.has(e)),Nh=r=>ba.get(r)??r,Fh=420,Oh=6e3,kh=[90,700,1600,3200];let un=null;function jo(r){un??=Object.assign(document.createElement("canvas"),{width:24,height:24}).getContext("2d",{willReadFrequently:!0}),un.clearRect(0,0,24,24);try{return un.drawImage(r,0,0,24,24),un.getImageData(0,0,24,24).data.every((e,t)=>t%4!==3||e===0)}catch{return!1}}function Bh(r,e){return Promise.all([...new Set(r)].map(t=>{if(t?.tagName!=="CANVAS"||ba.has(t)||Ir.has(t)||qo.has(t))return;Ir.add(t);const i=t;return!i.width||!i.height||!jo(i)?void Ir.delete(t):new Promise(n=>{const a=i.ownerDocument.defaultView;let s=!1;const o=[i,i.parentElement].filter(p=>p!==null),c=o.map(p=>p.getAttribute("style")),l=()=>o.forEach((p,m)=>c[m]===null?p.removeAttribute("style"):p.setAttribute("style",c[m])),d=()=>{s||(s=!0,Ir.delete(i),f.disconnect(),l(),n())};let u=!0;const h=()=>{if(s||jo(i))return;const p=document.createElement("canvas");[p.width,p.height]=[i.width,i.height],p.getContext("2d").drawImage(i,0,0),ba.set(i,p),u||e(i),d()},f=new a.ResizeObserver(()=>{h(),a.requestAnimationFrame(h)});o.forEach(p=>f.observe(p));const g=()=>{s||a.requestAnimationFrame(()=>{h(),setTimeout(g)})};g();const v=()=>{if(!s){a.dispatchEvent(new a.Event("resize"));for(const p of o)p!==i&&(p.style.width=`${p.getBoundingClientRect().width-1}px`);setTimeout(()=>!s&&l(),90)}};for(const p of kh)setTimeout(v,p);setTimeout(()=>{u=!1,n()},Fh),setTimeout(()=>{s||qo.add(i),d()},Oh)})}))}const dn=new WeakMap,Yo=(r,e)=>{const[t,i]=[r.x+r.w/2,r.y+r.h/2];return t>e.x&&t<e.x+e.w&&i>e.y&&i<e.y+e.h},pn=(r,e)=>Math.abs(r.w-e.w)<8&&Math.abs(r.h-e.h)<8,zh=(r,e)=>Yo(r,e)&&!pn(r,e)&&r.clips.every(t=>t.x<r.x+r.w&&t.x+t.w>r.x&&t.y<Math.min(r.y+r.h,e.y+e.h)&&t.y+t.h>Math.max(r.y,e.y));function $o(r,e,t){if(!e&&!t)return r;const i=a=>({...a,x:a.x+e,y:a.y+t}),n={...i(r),clips:r.clips.map(i),masks:r.masks?.map(i)};return n.kind==="text"&&(n.over&&=i(n.over),n.baseline+=t,n.lines=n.lines.map(a=>({...a,y:a.y+t}))),n}function Hh(r){const e=r.solids.filter(t=>!t.on&&(t.kind==="card"||t.kind==="tile")&&t.w>80&&t.h>60);for(const t of e){const i=p=>{for(;p;p=p.on)if(p===t)return!0;return!1},n=r.ops.filter(p=>zh(p,t)),a=r.solids.filter(p=>p!==t&&i(p)),s=r.cuts.filter(p=>i(p.on)),o=()=>({x:t.x,y:t.y,w:t.w,h:t.h,ops:n.flatMap(p=>p.mover?.again?p.mover.ops:p.mover?[]:[p]),solids:a,cuts:s,bare:0}),c=dn.get(t.element),l=performance.now(),d=n.reduce((p,m)=>p+(m.mover?m.mover.ops.length:1),0)+a.length+s.length;if(d&&(!c||!pn(c,t)||d>=(c.ops.length+c.solids.length+c.cuts.length)*.5)){dn.set(t.element,o());continue}if(!c||!pn(c,t))continue;const u=t.element.getBoundingClientRect();if(!(u.bottom>0&&u.top<(t.element.ownerDocument.defaultView?.innerHeight??0)))c.bare=0;else if(l-(c.bare||=l)>1200){d?dn.set(t.element,o()):dn.delete(t.element);continue}if(d){const[p,m,M]=[new Set(n),new Set(a),new Set(s)];r.ops=r.ops.filter(T=>!p.has(T)),r.solids=r.solids.filter(T=>!m.has(T)),r.cuts=r.cuts.filter(T=>!M.has(T))}const[h,f]=[t.x-c.x,t.y-c.y],g=new Map;for(const p of c.solids)g.set(p,{...p,x:p.x+h,y:p.y+f,cy:p.cy+f,link:t.link});for(const p of g.values())p&&(p.on=g.get(p.on)??t);let v=-1;r.ops.forEach((p,m)=>{Yo(p,t)&&pn(p,t)&&(v=m)}),r.ops.splice(v+1||r.ops.length,0,...c.ops.map(p=>$o(p,h,f))),r.solids.push(...g.values()),r.cuts.push(...c.cuts.map(p=>({...p,op:$o(p.op,h,f),cy:p.cy+f,link:t.link,on:g.get(p.on)??t})))}}const fn=new Map,mn=new Set;function Gh(r){if(!fn.has(r)){fn.set(r,null);const e=Vh(r).then(t=>{fn.set(r,t)},()=>{});mn.add(e),e.finally(()=>mn.delete(e))}return fn.get(r)}async function Zo(r){return mn.size?(await Promise.race([Promise.all(mn),new Promise(e=>setTimeout(e,r))]),!0):!1}async function Vh(r){const e=await fetch(r,{mode:"cors",credentials:"same-origin"});if(!e.ok)return null;const t=await e.blob();return new Promise((i,n)=>{const a=new FileReader;a.onload=()=>i(a.result),a.onerror=n,a.readAsDataURL(t)})}const Et=new Map,Jo=new WeakMap,wa=new WeakSet,Wh=8,Ko=260,Qo=2e4;let Ea=0;const Ta=r=>Ea=Math.max(Ea,performance.now()+r),el=(r,e)=>r.width>=4&&r.height>=4&&r.height<=420&&r.width*r.height<=Math.min(42e4,e.innerWidth*e.innerHeight*.35);function Xh(r){const e=r.ownerDocument.defaultView;let t=(r.closest("svg")?.parentElement??r).parentElement;for(;t&&(t.matches("span,b,i,em,strong,small,a,button")||wa.has(t)||!t.getClientRects().length);)t=t.parentElement;if(!t||t.matches("body,html,main"))return null;let i=t.getBoundingClientRect();if(!el(i,e))return null;for(let n=t.parentElement;n&&!n.matches("body,html,main,header,nav,section,article,footer,li,a,button");n=n.parentElement){const a=n.getBoundingClientRect(),{backgroundColor:s,borderTopWidth:o,boxShadow:c}=e.getComputedStyle(n);if(!el(a,e)||a.height>i.height*1.25+8||c!=="none"||o!=="0px"||!/transparent|, 0\)$/.test(s))break;[t,i]=[n,a]}return t}const Aa=r=>{for(let e=r;e&&Et.size;e=e.parentElement)if(Et.has(e))return e;return null},qh=r=>Et.has(r);function jh(r,e){if(!r?.isConnected)return null;const t=performance.now(),i=Aa(r);if(i){const c=Et.get(i),{width:l,height:d}=i.getBoundingClientRect();return Math.abs(l-c.w)<1.5&&Math.abs(d-c.h)<1.5?(t-c.last>Ko&&c.bursts++,Object.assign(c,{dirty:!0,last:t}),"known"):(Et.delete(i),wa.add(i),"found")}if(t<Ea)return null;const n=Xh(r);if(!n)return null;const{width:a,height:s}=n.getBoundingClientRect(),o=Jo.get(n);if(!o)return Jo.set(n,{since:t,last:t,bursts:1,w:a,h:s}),null;if(Math.abs(o.w-a)>1.5||Math.abs(o.h-s)>1.5)return o.bursts>1&&wa.add(n),Object.assign(o,{w:a,h:s,last:t}),null;if(t-o.last>Ko&&Object.assign(o,{bursts:o.bursts+1,since:t}),o.last=t,o.bursts<2&&!(t-o.since>200&&e(n)))return null;if(Et.size>=Wh){const[c]=[...Et].sort((l,d)=>l[1].last-d[1].last)[0];if(t-Et.get(c).last<Qo/2)return null;Et.delete(c)}for(const c of Et.keys())n.contains(c)&&Et.delete(c);return Et.set(n,{dirty:!0,w:a,h:s,last:t,bursts:o.bursts}),"found"}function Yh(){for(const[r,{last:e,bursts:t}]of Et)(!r.isConnected||t<3&&performance.now()-e>Qo)&&Et.delete(r)}function $h(r){const e=Et.get(r),t=!e||e.dirty;return e&&(e.dirty=!1),t||r.getAnimations({subtree:!0}).some(Sa)}const tl=r=>{const e=Et.get(r);e&&(e.dirty=!0)},Zh="html,body,main,table,thead,tbody,tr,td,th,option,optgroup,br,hr,path,code:not(pre code),mark,colgroup,iframe,li:has(>ul)";class Jh{constructor(e,t,i){this.view=t,this.k=e.height??1;for(const{at:n,by:a}of e.raise??[])for(const s of i.querySelectorAll(n))this.raised.set(s,a);this.flat=e.flat?`${e.flat},[data-curved-3d-flat]`:"[data-curved-3d-flat]"}view;raised=new Map;flat;k;asked(e){return this.raised.has(e)}title(e,t){if(e.matches(this.flat))return 0;const i=parseFloat(t.fontSize),n=this.raised.has(e)&&/^(H\d|P|SPAN|STRONG|B|A|DIV)$/.test(e.tagName)&&t.backgroundColor==="rgba(0, 0, 0, 0)",a=/^H[12]$/.test(e.tagName)||/^H[3-6]$/.test(e.tagName)&&i>=22||e.getAttribute("role")==="heading",s=i>=34&&[...e.childNodes].some(o=>o.nodeType===3&&o.data.trim().length>1);return!n&&!(a&&i>=15||s)?0:(this.raised.get(e)??Math.min(8,Math.max(3,i*.13)))*this.k}link(e){return this.raised.has(e)||!e.closest(this.flat)?1.7*this.k:0}cell(e,t){return e<.05?0:(.15+e*.85)*Math.min(6,t*.5)*this.k}kind(e,t,i,n,a){if(e.matches(Zh)||e.matches(this.flat)||e.closest(this.flat))return null;if(this.raised.has(e))return!n.filled&&!n.lined&&!n.shadow&&/^(H\d|P|SPAN|STRONG|B|A|DIV)$/.test(e.tagName)&&!e.querySelector("img,svg")?null:["set",(this.raised.get(e)??6)*this.k];const s=this.guess(e,t,i,n,a);if(!s||a&&Math.abs(a.w-i.w)<6&&Math.abs(a.h-i.h)<6)return null;let o=0;for(let c=a;c;c=c.on)o++;return o>2?null:[s[0],s[1]*this.k]}guess(e,t,i,{filled:n,lined:a,shadow:s},o){const{w:c,h:l}=i,d=n||a||s,u=!(this.view<600&&parseFloat(t.borderTopLeftRadius)>3&&c<this.view-10)&&c>this.view*.86;if(l>640||u||c<10||l<10)return null;const h=e.matches("a,button,[role=button],summary,input[type=submit],input[type=button],input[type=reset]");return e.matches("img,video,canvas,picture>img")?c<40||l<40?null:["image",parseFloat(t.borderTopLeftRadius)>=Math.min(c,l)*.4||t.borderTopLeftRadius==="50%"?7:o?4:6]:e.matches("input:not([type=checkbox],[type=radio],[type=range],[type=hidden]),textarea,select")?d?["field",3]:null:!d||t.display==="inline"?null:h&&l<=84&&c<=460?["button",l<26?3:5]:l<=34&&c<=260?e.childElementCount>6||[...e.parentElement?.childNodes??[]].some(f=>f.nodeType===3&&f.data.trim().length>2)?null:["tag",3]:c<=96&&l<=96?Math.abs(c-l)<16?["tile",4]:null:c>=90&&l>=40?c/l>24?null:["card",o?4:6]:null}stands(e,t,i,n){return this.raised.has(e)?(this.raised.get(e)??5)*this.k:e.matches(this.flat)||e.closest(this.flat)||i.w>this.view*.6||i.h>520||t.position==="absolute"||i.w<26||i.h<26?0:(n?3:4.5)*this.k}}const Li=[0,0,0,0],Kh="script,style,template,noscript,link,meta,title,head,object,embed,[data-curved-3d-ignore]",Qh='input:not([type=button],[type=submit],[type=reset],[type=checkbox],[type=radio]),textarea,select,[contenteditable=""],[contenteditable=true]',Ra="a[href],button,summary,[role=button],[role=link],[role=tab],[onclick],input,textarea,select,label",st=r=>!r||r==="transparent"||/(?:\/|^\w+\((?:[^,]+,){3})\s*0(\.0+)?%?\s*\)$/.test(r);function ni(r){const e=[];let t=0,i=0;for(let n=0;n<r.length;n++){const a=r[n];a==="("?t++:a===")"?t--:a===","&&!t&&(e.push(r.slice(i,n).trim()),i=n+1)}return e.push(r.slice(i).trim()),e}const gn=/(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^)]*\)|#[0-9a-f]{3,8}\b/i,vn=r=>/^url\((["']?)(.*)\1\)$/s.exec(r)?.[2]??null;function il(r,e){const t=r&&(r.on?ye.doc.querySelector(r.on):ye.doc.documentElement);if(!r||!t)return e();const i={cls:t.getAttribute("class"),attr:r.attribute&&t.getAttribute(r.attribute[0])},n=new CSSStyleSheet;n.replaceSync("*,*::before,*::after{transition:none!important}"),ye.doc.adoptedStyleSheets=[...ye.doc.adoptedStyleSheets,n],r.remove&&t.classList.remove(...r.remove.split(/\s+/)),r.add&&t.classList.add(...r.add.split(/\s+/)),r.attribute&&t.setAttribute(...r.attribute);try{return e()}finally{i.cls===null?t.removeAttribute("class"):t.setAttribute("class",i.cls),r.attribute&&(i.attr==null?t.removeAttribute(r.attribute[0]):t.setAttribute(r.attribute[0],i.attr)),ye.win.getComputedStyle(t).color,ye.doc.adoptedStyleSheets=ye.doc.adoptedStyleSheets.filter(a=>a!==n)}}function eu(r,e,t){const i=Math.min(...r.map(l=>l.reach.from)),n=Math.max(...r.map(l=>l.reach.to)),a=r.some(l=>l.anchor()),s=Math.abs(i+n-e)/2,o=!a&&s<e*.12?e/2:(i+n)/2;if(t)return{left:Math.round(o-Math.min(e,t)/2),width:Math.min(e,t)};if(e<768)return{left:a?Math.round(o-e/2):0,width:e};const c=Math.min(e,Math.max(360,Math.ceil(Math.max(o-i,n-o)+40)*2));return{left:Math.round(a?o-c/2:Math.min(e-c,Math.max(0,o-c/2))),width:c}}function tu(r,e){const t=[];Yh();for(const h of r){Or(h.doc);const{dark:f}=h.settings,g=Uh(h.doc),v=il(f,()=>{const p=iu(h.scroller);try{const m=new Po(h,e,g);return m.collect()?m:null}finally{p()}});if(v)t.push(v);else if(h.first)return null}const i=r[0].scroller.width,{left:n,width:a}=eu(t,i,r[0].settings.width);let s=0;const o=t.map(h=>{Or(h.source.doc);const f=h.finish(a,n,s);return s=f.to,f}),c=h=>o.flatMap(f=>f[h]),l=[];for(const h of o){const f=l.length;l.push(...h.links);for(const g of[...h.solids,...h.cuts,...h.notes])g.link>=0&&(g.link+=f)}const d={ops:c("ops"),solids:c("solids"),cuts:c("cuts")};Hh(d);let u=c("sections");for(;u.length>16;)u=u.filter((h,f)=>f%3!==2);return{left:n+t[0].anchor(),width:a,height:s,gutter:i>=768?24:8,parts:o.map(({from:h,to:f,background:g,doc:v,shift:p})=>({from:h,to:f,background:g,doc:v,shift:p})),background:o[0].background,ground:o[0].ground,...d,links:l,sections:u,notes:c("notes"),find:h=>{for(const f of o){const g=f.find(h);if(g)return g}return null},remarks:c("remarks")}}function iu(r){const e=r.top<1,t=[];for(const i of r.root.querySelectorAll("*")){const n=ye.win.getComputedStyle(i);if(n.position!=="sticky"||e&&n.bottom==="auto")continue;const a=i.getAttribute("style");i.style.setProperty("position","relative","important"),i.style.setProperty("inset","auto","important"),t.push(()=>a===null?i.removeAttribute("style"):i.setAttribute("style",a))}return()=>t.forEach(i=>i())}class Pi{constructor(e){this.z=e}z;own=[];flow=[];under=[];over=[];flat(e){e.push(...this.own);const t=i=>i.map((n,a)=>[n,a]).sort((n,a)=>n[0].z-a[0].z||n[1]-a[1]);for(const[i]of t(this.under))i.flat(e);e.push(...this.flow);for(const[i]of t(this.over))i.flat(e);return e}}const ru=6,_n={most:110,kept:84,titleMost:52,titleKept:36};class Po{constructor(e,t,i){this.source=e,this.pictures=t,this.moving=i,this.settings=e.settings,this.scroller=e.scroller,this.offset={x:0,y:this.scroller.top},this.pieces=new Jh(this.settings,this.scroller.width,e.doc),this.scope=this.settings.content&&e.doc.querySelector(this.settings.content)||this.scroller.root}source;pictures;moving;left=0;links=[];solids=[];cuts=[];solidOf=new Map;remarks=[];pieces;offset;settings;scroller;scope;page=new Pi(0);raw=[];background="";reach={from:0,to:0};boxOf(e){const t=e.top-this.slid.y+this.offset.y,i=this.folded(t);return{x:e.left-this.slid.x-this.left,y:i,w:e.width,h:this.folded(t+e.height)-i}}mover=null;slid={x:0,y:0};movers=0;slide(e,t,i){if(this.mover||i.turn||this.movers>=Vo||t.position==="fixed")return!1;const n=ya(e),a=e.getBoundingClientRect();if(!n||a.width<24||a.height<8)return!1;const s=(t.position==="absolute"?i.held:i.clips).filter(p=>!p.turn),[o,c]=[Math.max(-1e4,...s.map(p=>p.x)),Math.max(-1e4,...s.map(p=>p.y))],l={x:o,y:c,w:Math.min(1e6,...s.map(p=>p.x+p.w))-o,h:Math.min(1e6,...s.map(p=>p.y+p.h))-c};if(l.w<8||l.h<8)return!1;const d={element:e,box:l,masks:i.masks,ops:[],on:i.solid},u=new Pi(0);this.mover=d,this.slid=n,this.place(e,t,this.boxOf(a),{...i,clips:[],held:[],masks:void 0,context:u,layer:u},{...i,context:u,layer:u},t.position!=="static",!1),this.mover=null,this.slid={x:0,y:0},d.ops=u.flat([]).filter(p=>p.alpha>.02);const h=p=>Math.round(p*64)/64,f=new Set;for(const p of d.ops)for(const m of[p,...p.clips,...p.masks??[],...p.kind==="text"?[...p.lines,p.over]:[]])if(!(!m||f.has(m))){f.add(m);for(const M of["x","y","w","h","baseline"])typeof m[M]=="number"&&(m[M]=h(m[M]))}if(!d.ops.length)return!0;if(l.h>this.scroller.view*1.6){const[p,m]=[Math.min(...d.ops.map(T=>T.y)),Math.max(...d.ops.map(T=>T.y+T.h))],M=Math.max(l.y,p+n.y-160);[l.h,l.y]=[Math.min(l.y+l.h,m+n.y+160)-M,M]}this.movers++;const g=parseInt(t.zIndex),v=new Pi(Number.isNaN(g)?0:g);return(v.z<0?i.context.under:i.context.over).push(v),v.flow.push({...this.common(l,{...i,clips:[],masks:void 0,alpha:1}),kind:"fill",paint:"rgba(0, 0, 0, 0)",r:Li,mover:d}),!0}beats(e){if(this.mover||this.movers>=ru||!this.moving.idle.has(e)||e.querySelector("svg *,canvas,video")?.getAnimations?.().length)return!1;const{width:t,height:i}=e.getBoundingClientRect();return t*i>3&&t*i<4e4}patch(e,t,i){if(this.mover||i.turn||this.movers>=Vo||t.position==="fixed")return!1;const n=this.boxOf(e.getBoundingClientRect());if(n.w<2||n.h<2)return!1;const a=Math.min(40,10+n.h*.5),s=[...t.position==="absolute"?i.held:i.clips].filter(T=>!T.turn),[o,c]=[Math.max(n.x-a,...s.map(T=>T.x)),Math.max(n.y-a,...s.map(T=>T.y))],l={x:o,y:c,w:Math.min(n.x+n.w+a,...s.map(T=>T.x+T.w))-o,h:Math.min(n.y+n.h+a,...s.map(T=>T.y+T.h))-c};if(l.w<4||l.h<4)return!1;const{source:d,pictures:u,moving:h}=this,f={...i,clips:[],held:[],masks:void 0,link:-1,solid:null};let g=null;const v={element:e,box:l,at:{...n},masks:i.masks,ops:[],on:i.solid,again:()=>(Or(d.doc),g??=new Po(d,u,h),il(d.settings.dark,()=>g.part(e,f)))},p=new Pi(0);this.mover=v,this.place(e,t,{...n},{...i,clips:[],held:[],masks:void 0,context:p,layer:p},{...i,context:p,layer:p},t.position!=="static",!1),this.mover=null,v.ops=p.flat([]),this.movers++;const m=parseInt(t.zIndex),M=new Pi(Number.isNaN(m)?0:m);return(M.z<0?i.context.under:i.context.over).push(M),M.flow.push({...this.common(l,{...i,clips:[],masks:void 0,alpha:1}),kind:"fill",paint:"rgba(0, 0, 0, 0)",r:Li,mover:v}),!0}drawing(e,t){if(!this.drawn)return sl(e,t);const i=`${ye.win.getComputedStyle(e).color} ${Math.round(t.w)} ${Math.round(t.h)} ${e.outerHTML}`,n=this.drawn.get(e);if(n?.as===i)return n.src;const a=sl(e,t);return this.drawn.set(e,{as:i,src:a}),a}drawn=null;part(e,t){this.offset.y=this.scroller.top,this.links=[],this.drawn??=new WeakMap;const i=ye.win.getComputedStyle(e),n=this.boxOf(e.getBoundingClientRect()),a=new Pi(0);return this.mover={element:e,box:n,ops:[],on:null,again:()=>({ops:[],x:0,y:0})},this.place(e,i,{...n},{...t,context:a,layer:a},{...t,context:a,layer:a},i.position!=="static",!1),{ops:a.flat([]).filter(s=>s.alpha>.004),x:n.x,y:n.y}}collect(){this.background=this.ground(this.scope);const e={clips:[],held:[],alpha:1,turn:null,filter:"",blend:"",context:this.page,layer:this.page,link:-1,solid:null,title:0,behind:this.background,deco:null,ink:null};this.walk(this.scope,e),this.scroller.inner&&this.scope===this.scroller.root&&this.source.first&&this.around(e),this.raw=this.page.flat([]),this.reach=this.across();const{width:t,height:i}=this.scroller;for(const n of this.raw)n.kind!=="fill"||n.paint.includes("gradient(")||n.masks||n.alpha<1||n.turn||n.w<t*.97||n.h<i*.92||n.clips.some(a=>a.h<i*.92)||(this.background=gi(n.paint,this.background));return this.raw.length>0}around(e){const t=this.offset.y;this.offset.y=0;for(let i=this.scope;i.parentElement&&i!==ye.doc.body;i=i.parentElement)for(const n of i.parentElement.children){const a=n.getBoundingClientRect();n!==i&&a.top<60&&a.height>8&&a.height<180&&a.width>200&&this.walk(n,e)}this.offset.y=t}banner=[];finish(e,t,i){const{settings:n,scroller:a,scope:s,source:o}=this,c=this.boxOf(s.getBoundingClientRect());let l=Math.round(s===a.root?a.height:c.y+c.h),d=o.first||s===a.root?0:c.y;const u=o.first&&!o.last&&a.most<4;if(!o.first||!o.last){const x=this.raw.filter(A=>A.alpha>.1&&(A.kind==="text"||A.kind==="ring"||A.kind==="image"&&A.h<a.view*.9)),[S,E]=[Math.min(...x.map(A=>A.y)),Math.max(...x.map(A=>A.y+A.h))];(!o.first||u)&&Number.isFinite(S)&&(d=Math.max(d,S-72)),Number.isFinite(E)&&(l=Math.min(l,Math.round(E+(o.last?48:72))))}const h=i-Math.round(d);this.shift(this.raw,Math.round(t+this.anchor()),h);const f=o.first&&!u?l+h:this.fold(i,l+h);for(const x of this.banner){if(x.w<=e)continue;const S=(e-24)/x.w;Object.assign(x,{x:12,w:x.w*S,h:x.h*S})}const[g,v]=[this.reach.from+this.anchor()-this.left,this.reach.to+this.anchor()-this.left],p=this.raw.filter(x=>a.width>=768&&x.kind!=="fill"&&x.w<220&&x.h<220&&(x.x+x.w<=g+1||x.x>=v-1)),m=new Set(p.filter(x=>x.x<-2||x.x+x.w>e+2)),M=[...m];for(const x of m)for(const S of p)Math.max(x.x-S.x-S.w,S.x-x.x-x.w)<30&&Math.max(x.y-S.y-S.h,S.y-x.y-x.h)<24&&m.add(S);if(m.size>M.length*2)for(const x of[...m])M.includes(x)||m.delete(x);const T=this.raw.filter(x=>x.x<e&&x.x+x.w>0&&x.y<f&&x.y+x.h>i&&!m.has(x));if(this.cuts=this.cuts.filter(x=>!m.has(x.op)),!o.first||!o.last){const x={x:-10,y:i,w:e+20,h:f-i,r:Li,turn:null};for(const S of T)(S.y<i||S.y+S.h>f)&&(S.clips=[...S.clips,x])}return this.level(e,i,f),{from:i,to:f,shift:h,doc:o.doc,background:this.background,ground:ai(this.background),ops:T,solids:this.solids,cuts:this.cuts,links:this.links,sections:this.sections(s,e,i,f),notes:n.names===!1?[]:this.notes(s,e),find:x=>{const S=o.doc.querySelector(x),E=S&&this.boxOf(S.getBoundingClientRect());return E&&E.w>0?E:null},remarks:this.remarks}}ground(e){for(let i=e;i;i=i.parentElement){const n=ye.win.getComputedStyle(i).backgroundColor;if(!st(n))return n}const t=ye.win.getComputedStyle(ye.doc.body).backgroundColor;return st(t)?ye.win.getComputedStyle(ye.doc.documentElement).colorScheme.includes("dark")&&matchMedia("(prefers-color-scheme: dark)").matches?"rgb(18, 18, 18)":"rgb(255, 255, 255)":t}across(){const e=this.scroller.width;if(this.scroller.most<4&&this.onScreen)return{from:0,to:e};const t=[];for(const h of this.raw){if(h.alpha<.25||h.w>e*.9||h.y+h.h<=0||h.kind!=="text"&&h.kind!=="image"&&h.kind!=="ring"&&!h.mover)continue;let[f,g]=[h.x,h.x+h.w];for(const p of h.clips)[f,g]=[Math.max(f,p.x),Math.min(g,p.x+p.w)];if(g-f<2)continue;const v=h.kind==="ring"||h.clips.some(p=>this.frames.has(p))?0:Math.min(h.h,400)*(g-f);t.push({from:f,to:g,y:h.y,much:v,text:h.kind==="text"})}if(!t.length)return{from:0,to:e};const i=(h,f)=>{let g=0;const v=h.reduce((m,M)=>m+M.much,0),p=[...h].sort((m,M)=>f(m)-f(M));return f(p.find(m=>(g+=m.much)>v*.02)??p[0])},n=t.filter(h=>h.text),a=n.length?-i(n,h=>-h.to)-i(n,h=>h.from):e;this.banner=this.raw.filter(h=>h.kind==="image"&&h.y>this.scroller.height-this.scroller.view&&h.w>a*1.35&&Math.abs(h.x+h.w/2-e/2)<20);for(const h of this.banner){const f=t.findIndex(g=>!g.text&&g.y===h.y&&g.to-g.from>a);f>=0&&t.splice(f,1)}let[s,o]=[i(t,h=>h.from),-i(t,h=>-h.to)];for(let h=0;h<3;h++)for(const f of t)f.from<s&&f.to>s+20&&(s=f.from),f.to>o&&f.from<o-20&&(o=f.to);const[c,l]=[s,o],d=h=>h<160?e*.06:4;for(const h of t)h.from<s&&h.from>c-d(h.y)&&(s=h.from),h.to>o&&h.to<l+d(h.y)&&(o=h.to);for(const h of this.raw)h.kind!=="fill"||h.alpha<.5||h.w<160||h.h<160||h.w>e*.5||h.x>=s&&h.x+h.w<=o||h.paint.includes("gradient(")||gi(h.paint,this.background)===gi(this.background,this.background)||t.filter(f=>f.text&&f.from>=h.x&&f.to<=h.x+h.w&&f.y>=h.y&&f.y<=h.y+h.h).length>3&&([s,o]=[Math.min(s,h.x),Math.max(o,h.x+h.w)]);const u=this.anchor();return{from:Math.max(0,s)-u,to:Math.min(e,o)-u}}get onScreen(){return this.desk??=[...this.scope.querySelectorAll("*")].slice(0,60).some(e=>{const{width:t,height:i}=e.getBoundingClientRect();return t<this.scroller.width*.97||i<this.scroller.view*.9?!1:e.matches("img,video")||/url\(/.test(ye.win.getComputedStyle(e).backgroundImage)})}desk;anchor(){return this.settings.content?this.scope.getBoundingClientRect().left:0}shift(e,t,i){this.each(e,n=>{n.x-=t,n.y+=i},n=>n+i),this.left=t,this.offset.y+=i}each(e,t,i){const n=new Set,a=s=>{!s||n.has(s)||(n.add(s),t(s))};for(const s of e.flatMap(o=>o.mover?[o,...o.mover.ops]:[o]))if(a(s),s.mover&&(a(s.mover.box),a(s.mover.at??null),s.mover.masks?.forEach(a)),s.clips.forEach(a),s.masks?.forEach(a),s.kind==="text"){a(s.over),s.baseline=i(s.baseline);for(const o of s.lines)o.y=i(o.y)}this.solids.forEach(a),this.links.forEach(a);for(const s of this.cuts)a(s.op),s.cy=s.op.y+s.op.h/2}fold(e,t){const i=new Set(this.cuts.filter(c=>c.lift>=3).map(c=>c.op)),n=this.raw.filter(c=>c.alpha>.1&&c.y<t&&c.y+c.h>e&&(c.kind==="text"||c.h<this.scroller.view*.5||c.kind==="image"&&c.w<this.scroller.width*.9)).map(c=>({top:c.y,bottom:c.y+c.h,title:i.has(c)})).sort((c,l)=>c.top-l.top),a=[];let s=e,o=!1;for(const c of n){const[l,d]=o?[_n.titleMost,_n.titleKept]:[_n.most,_n.kept];c.top-s>l&&a.push({at:s+d/2,by:c.top-s-d}),c.bottom>s&&([s,o]=[c.bottom,c.title])}return a.length?(this.folded=c=>a.reduce((l,{at:d,by:u})=>l-Math.min(u,Math.max(0,c-d)),c),this.each(this.raw,c=>{const l=this.folded(c.y);c.h=this.folded(c.y+c.h)-l,c.y=l},this.folded),this.folded(t)):t}folded=e=>e;level(e,t,i){const n=u=>u.x>=-1&&u.x+u.w<=e+1&&u.y>=t-1&&u.y+u.h<=i+1;this.links=this.links.map(u=>u.y+u.h>t&&u.y<i?u:{...u,w:0,h:0});const a=Math.min(1.3,Math.max(1,e/820)),s=this.solids.filter(u=>u.kind==="cell"),[o,c]=[Math.min(...s.map(u=>u.lift)),Math.max(...s.map(u=>u.lift))];for(const u of this.solids)u.kind==="cell"&&(u.lift=c-o<.02?0:this.pieces.cell((u.lift-o)/(c-o),u.w)),u.lift*=a;for(const u of this.cuts)u.lift*=a;this.solids=this.solids.filter(u=>u.lift>.3&&n(u));const l=new Set(this.solids),d=u=>{for(;u&&!l.has(u);)u=u.on;return u};for(const u of this.solids){const h=u.on=d(u.on);u.base=h?.top??0,u.top=Math.round((u.base+u.lift)*4)/4,u.cy=h?.cy??u.y+u.h/2,u.delay=h?.delay??u.x/e*.8}this.cuts=this.cuts.filter(u=>n(u.op));for(const u of this.cuts)u.on=d(u.on),u.on?Object.assign(u,{cy:u.on.cy,delay:u.on.delay}):u.delay=u.op.x/e*1.1}walk(e,t){if(e.matches(Kh)||this.settings.skip&&e.matches(this.settings.skip)||!(this.source.first&&this.source.last)&&this.furniture(e))return;const i=ye.win.getComputedStyle(e);if(i.display==="none")return;if(i.display==="contents")return this.inside(e,i,t);if(this.moving.slides.has(e)&&this.slide(e,i,t)||(qh(e)||this.beats(e))&&this.patch(e,i,t))return;const n={...t};(this.moving.idle.has(e)||Ua(e)&&[...this.moving.idle,...this.moving.slides].some(d=>e.contains(d)))&&(n.idle=!0);const a=e.getBoundingClientRect(),s=this.boxOf(a),{position:o}=i,c=o!=="static",l=o==="absolute"||o==="fixed";if(o==="fixed"&&!(this.source.first&&this.source.last&&this.scroller.most<4&&this.onScreen)){if(a.top>8||a.height>180||a.width<200||i.visibility==="hidden"||!this.source.first)return;s.y=a.top;const d=this.offset.y;this.offset.y=0,this.place(e,i,s,n,t,c,l),this.offset.y=d;return}this.place(e,i,s,n,t,c,l)}furniture(e){const{first:t,last:i}=this.source;if(e.tagName==="HEADER"&&e.querySelector("h1")&&e.getBoundingClientRect().height>140)return!1;if(!t&&/^(HEADER|NAV)$/.test(e.tagName)&&!e.closest("main,article"))return!0;if(i||e.tagName!=="FOOTER"||e.closest("article,blockquote"))return!1;for(let n=e;n.tagName!=="MAIN";n=n.parentElement){if(n.nextElementSibling&&n.closest("main"))return!1;if(!n.parentElement)break}return!0}place(e,t,i,n,a,s,o){let c=parseFloat(t.opacity);const l=c<.98&&this.arriving(e,t,c,o);if(l&&(c=1),c<.02||o&&i.w<=1&&i.h<=1||o&&/rect\((0(px)?[ ,]*){4}\)/.test(t.clip))return;n.alpha*=c;const d=nl(t);d&&(n.turn=n.turn?xn(n.turn,d):d);const u=l?t.filter.replace(/blur\([^)]*\)/g,"").trim()||"none":t.filter;u!=="none"&&(n.filter=`${n.filter} ${u}`.trim()),t.mixBlendMode!=="normal"&&(n.blend=t.mixBlendMode),o&&(n.clips=n.held);const h=parseInt(t.zIndex),f=s||/flex|grid/.test(e.parentElement?ye.win.getComputedStyle(e.parentElement).display:""),g=f&&!Number.isNaN(h)||c<1||t.transform!=="none"||t.filter!=="none"||t.isolation==="isolate"||t.mixBlendMode!=="normal"||su(t)||t.translate!=="none"||t.scale!=="none"||t.rotate!=="none";if(s||g){const E=new Pi(f&&!Number.isNaN(h)?h:0);(E.z<0?a.context.under:a.context.over).push(E),n.layer=E,g&&(n.context=E)}t.textDecorationLine!=="none"&&t.textDecorationLine?n.deco=t:(o||/^inline-/.test(t.display)||t.float!=="none")&&(n.deco=null);const v=n.turn?this.sizeOf(e,t,i,n.turn):i,p=t.visibility==="visible",m=Ca(t,v),M=this.linkOf(e,t,i,p);M>=0&&(n.link=M);const T=l||v.w<=0||v.h<=0?[]:this.masksOf(t,v,m,n.turn);T.length&&(n.masks=[...n.masks??[],...T]);const x=this.surface(t,n.behind);if(p&&i.w>2&&i.h>2&&!n.turn&&this.raise(e,t,i,m,n,x),st(t.backgroundColor)||(n.behind=gi(t.backgroundColor,n.behind)),t.clipPath!=="none"&&!t.clipPath.startsWith("url")&&t.display!=="inline"&&(n.clips=[...n.clips,{...v,r:Li,turn:n.turn,path:t.clipPath}]),p&&v.w>0&&v.h>0&&e!==ye.doc.documentElement){const E=e===ye.doc.body&&!g?this.page.own:n.layer.own.length||!(s||g)?n.layer.flow:n.layer.own;this.paintBox(E,t,v,m,n,e)}const S=e===this.scroller.root?null:this.clipOf(t,v,m,n.turn);S&&(n.clips=[...n.clips,S]),(s||d)&&(n.held=n.clips),!(p&&this.replaced(e,t,v,m,n))&&this.inside(e,t,n)}arriving(e,t,i,n){if(this.settings.reveal&&e.matches(this.settings.reveal)||ct(e,"IMG")||ct(e,"PICTURE"))return!0;if(i>=.9||e.closest("[inert],[aria-hidden=true]"))return!1;const a=e.style?.opacity;if(n&&this.covers(e))return!1;if(a)return t.pointerEvents!=="none"||!n;if(n||this.doubled(e))return!1;const s=t.transform!=="none"||t.translate!=="none"||t.animationName!=="none"||/opacity|all/.test(t.transitionProperty)&&t.transitionDuration!=="0s";return i<.05&&s}covers(e){const t=e.getBoundingClientRect();return[...e.parentElement?.querySelectorAll("img,video,picture")??[]].some(i=>{if(e.contains(i))return!1;const n=i.getBoundingClientRect();return n.width>40&&t.left<n.left+8&&t.right>n.right-8&&t.bottom>n.bottom-8&&t.top<n.bottom})}doubled(e){const t=e.getBoundingClientRect();return[...e.parentElement?.children??[]].some(i=>{if(i===e)return!1;const n=ye.win.getComputedStyle(i);if(n.position!=="absolute"||parseFloat(n.opacity)<.3||n.visibility!=="visible"||i.textContent!==e.textContent)return!1;const a=i.getBoundingClientRect();return a.width>=t.width*.9&&a.height>=t.height*.9})}framed(e,t,i,n){let a=null;try{a=e.contentDocument}catch{}if(!a?.defaultView||!a.body?.childElementCount||this.framing||t.w<40||t.h<40)return!1;const[s,o,c]=[ye.doc,this.slid,n.layer.flow.length],l=e.getBoundingClientRect(),[d,u]=[l.left+e.clientLeft,l.top+e.clientTop];this.framing=!0,Or(a),this.slid={x:o.x-d,y:o.y-u};try{const h=ye.win.getComputedStyle(a.body),f={...t,r:i,turn:null};this.frames.add(f);const g=[...n.clips,f],v={...n,clips:g,held:g,title:0};for(const p of[ye.win.getComputedStyle(a.documentElement).backgroundColor,h.backgroundColor])st(p)||(n.layer.flow.push({...this.common(t,n),kind:"fill",paint:p,r:i}),v.behind=gi(p,v.behind));this.inside(a.body,h,v)}finally{this.slid=o,this.framing=!1,Or(s)}return n.layer.flow.length>c||n.layer.over.length>0}framing=!1;frames=new Set;inside(e,t,i){if(e.tagName==="IFRAME")return;const n=e.tagName==="DETAILS"&&!e.open,a=e.shadowRoot;this.pseudo(e,"::before",t,i),t.display==="list-item"&&this.marker(e,t,i);const s=ct(e,"SLOT")&&e.assignedNodes().length?e.assignedNodes({flatten:!0}):(a??e).childNodes;for(const o of s)n&&o.tagName!=="SUMMARY"||(o.nodeType===3?t.visibility==="visible"&&this.text(o,e,t,i):o.nodeType===1&&this.walk(o,i));this.pseudo(e,"::after",t,i)}common(e,t){return{x:e.x,y:e.y,w:e.w,h:e.h,clips:t.clips,masks:t.masks,alpha:t.alpha,turn:t.turn,filter:t.filter,blend:t.blend,idle:t.idle}}sizeOf(e,t,i,n){const a="offsetWidth"in e;let s=a?e.offsetWidth:parseFloat(t.width),o=a?e.offsetHeight:parseFloat(t.height);return(!s||!o)&&([s,o]=[i.w/(Math.hypot(n[0],n[1])||1),i.h/(Math.hypot(n[2],n[3])||1)]),{x:i.x+(i.w-s)/2,y:i.y+(i.h-o)/2,w:s,h:o}}linkOf(e,t,i,n){if(!e.matches(Ra)||t.pointerEvents==="none"||!n)return-1;let a=i;for(const s of e.querySelectorAll(":scope > span")){if(ye.win.getComputedStyle(s).position!=="absolute")continue;const o=this.boxOf(s.getBoundingClientRect());o.w*o.h>a.w*a.h&&(a=o)}for(const s of["::before","::after"]){const o=ye.win.getComputedStyle(e,s);if(o.content!=="none"&&o.position==="absolute"&&o.top==="0px"&&o.left==="0px"&&o.right==="0px"&&o.bottom==="0px"){const c=La(e),l=c&&this.boxOf(c.getBoundingClientRect());l&&l.w*l.h>a.w*a.h&&(a=l)}}return a.w<2||a.h<2?-1:this.links.push({x:a.x,y:a.y,w:a.w,h:a.h,element:e,field:e.matches(Qh),mover:this.mover?.again?void 0:this.mover??void 0})-1}worded(e,t){const{element:i,field:n}=this.links[t.link];if(n||t.solid?.link===t.link)return 0;const[a,s]=[this.links[t.link],t.solid];return s&&a.w*a.h>s.w*s.h*.8?(s.link<0&&(s.link=t.link),0):(i.textContent?.trim().length??0)>70&&!e.closest("h1,h2,h3,h4,h5,h6,strong,b")?0:this.pieces.link(i)}surface(e,t){const i=!st(e.backgroundColor)&&gi(e.backgroundColor,t)!==gi(t,t)||e.backgroundImage!=="none"&&!e.backgroundClip.includes("text"),n=["Top","Right","Bottom","Left"].filter(s=>parseFloat(e[`border${s}Width`])>0&&e[`border${s}Style`]!=="none"&&!st(e[`border${s}Color`])).length,a=e.boxShadow!=="none"&&ni(e.boxShadow).some(s=>!st(gn.exec(s)?.[0]??"")&&nu(s));return{filled:i,lined:n===4,shadow:a}}raise(e,t,i,n,a,s){if(this.mover)return;const o=this.pieces.title(e,t);if(o&&(a.title=o),s.filled&&i.w<=22&&i.h<=22&&i.w>=5&&Math.abs(i.w-i.h)<3&&this.inGrid(e))return this.cell(e,i,t.backgroundColor,a.alpha,a);const c=this.pieces.kind(e,t,i,s,a.solid);if(!c||!this.whole(i,a)||/blur/.test(a.filter)||!this.pieces.asked(e)&&!e.childElementCount&&!e.textContent?.trim()&&!e.matches(Ra)&&!/^(IMG|VIDEO|CANVAS)$/.test(e.tagName)&&(a.layer.z<0||/absolute|fixed/.test(t.position)))return;const[l,d]=c,u=M=>!M.childElementCount&&!M.textContent?.trim()&&!M.matches(Ra);if(l==="tile"&&!this.pieces.asked(e)&&u(e)&&[...e.parentElement?.children??[]].filter(u).length>5||l==="image"&&this.seeThrough(e,s.filled)||l==="image"&&a.solid&&Math.abs(a.solid.y-i.y)<3&&Math.abs(a.solid.h-i.h)<5)return;const h=!s.lined&&!s.shadow&&st(t.backgroundColor),f=l!=="image"&&h?vn(ni(t.backgroundImage)[0]):null;if(f&&this.pictures.seeThrough(this.address(f)))return;const g=f?this.address(f):l==="image"&&ct(e,"IMG")&&!s.lined&&!s.shadow?this.address(this.sourceOf(e)):"",v=ct(e,"VIDEO")&&!s.lined&&!s.shadow?this.pictures.filmGround(e):g&&this.pictures.ground(g);if(v&&ai(a.behind).every((M,T)=>Math.abs(M-v[T])<.035)||l==="card"&&!s.shadow&&!this.pieces.asked(e)&&this.ruled(e,t)||l==="card"&&!s.filled&&!s.shadow&&Math.max(...n)<2&&i.w>560&&i.h>260&&!this.pieces.asked(e))return;const p=Math.min(Math.max(...n),i.w/2,i.h/2),m={...i,r:p,lift:d,top:d,base:0,cy:i.y+i.h/2,delay:0,kind:l,link:a.link,on:a.solid,element:e};this.solids.push(m),this.solidOf.set(e,m),a.solid=m}ruled(e,t){if(st(t.backgroundColor)||parseFloat(t.borderTopLeftRadius)>2||ai(t.backgroundColor,"#fff").some((n,a)=>Math.abs(n-ai(this.background,"#fff")[a])>.01))return!1;const i=e.getBoundingClientRect();return[e.previousElementSibling,e.nextElementSibling].some(n=>{const a=n?.getBoundingClientRect();if(!a?.width)return!1;const s=Math.max(a.left-i.right,i.left-a.right,a.top-i.bottom,i.top-a.bottom);return s>-1.5&&s<2.5})}whole(e,t){if(t.masks)return!1;let[i,n,a,s]=[e.x,e.y,e.x+e.w,e.y+e.h];for(const o of t.clips)o.turn||([i,n,a,s]=[Math.max(i,o.x),Math.max(n,o.y),Math.min(a,o.x+o.w),Math.min(s,o.y+o.h)]);return Math.max(0,a-i)*Math.max(0,s-n)>e.w*e.h*.9}inGrid(e){const t=e.parentElement;return t?t.childElementCount>=60||t.childElementCount>=5&&(t.parentElement?.childElementCount??0)>=7&&t.childElementCount*t.parentElement.childElementCount>=60:!1}seeThrough(e,t){return t?!1:Ua(e)?!0:ct(e,"IMG")?this.pictures.seeThrough(this.sourceOf(e)):ct(e,"CANVAS")}sourceOf(e){return(!e.currentSrc||/^data:image\/(gif|svg)/.test(e.currentSrc))&&(e.dataset.src||e.dataset.lazySrc)||e.currentSrc||e.src}clipOf(e,t,i,n){if(e.overflowX==="visible"&&e.overflowY==="visible"||e.display==="inline")return null;const a=u=>parseFloat(e[`border${u}Width`])||0,[s,o,c,l]=[a("Top"),a("Right"),a("Bottom"),a("Left")],d={x:t.x+l,y:t.y+s,w:t.w-l-o,h:t.h-s-c};return e.overflowX==="clip"&&e.overflowY==="visible"&&Object.assign(d,{y:d.y-1e4,h:d.h+2e4}),e.overflowY==="clip"&&e.overflowX==="visible"&&Object.assign(d,{x:d.x-1e4,w:d.w+2e4}),{...d,r:i.map(u=>Math.max(0,u-Math.max(s,l))),turn:n}}paintBox(e,t,i,n,a,s){const o=this.common(i,a),c=t.boxShadow==="none"?[]:ni(t.boxShadow).reverse(),l=(u,h)=>{if(u.includes("inset")!==h)return;const f=gn.exec(u)?.[0]??"",[g=0,v=0,p=0,m=0]=(u.replace(f,"").match(/-?[\d.]+(?=px)/g)??[]).map(Number);st(f)||!g&&!v&&!p&&!m||e.push({...o,kind:"shadow",color:f,r:n,dx:g,dy:v,blur:p,spread:m,inset:h})};if(c.forEach(u=>l(u,!1)),t.backgroundClip.includes("text")||t.webkitBackgroundClip==="text"){const u=ni(t.backgroundImage)[0];u.includes("gradient(")?a.ink={paint:u,box:{...i}}:st(t.backgroundColor)||(a.ink={paint:t.backgroundColor,box:{...i}})}else st(t.backgroundColor)||e.push({...o,kind:"fill",paint:t.backgroundColor,r:n}),t.backgroundImage!=="none"&&this.backgrounds(e,t,i,n,o,s);c.forEach(u=>l(u,!0)),this.borders(e,t,o,n);const d=parseFloat(t.outlineWidth);if(d&&t.outlineStyle!=="none"&&t.outlineStyle!=="auto"&&!st(t.outlineColor)){const u=d+(parseFloat(t.outlineOffset)||0);e.push({...o,...ou(i,u),kind:"ring",color:t.outlineColor,r:n.map(h=>h?h+u:0),width:d})}}masksOf(e,t,i,n){const a=e,s=ni(e.maskImage||a.webkitMaskImage||"none").filter(u=>u!=="none");if(!s.length)return[];const o={...t,r:i,turn:n},c=(u,h)=>{const f=ni(u);return f[h%f.length]},l=`${e.maskComposite} ${a.webkitMaskComposite}`;if(s.length>1&&/exclude|subtract|xor/.test(l)){const u=h=>(/content/.test(`${e.maskClip} ${e.maskOrigin}`)&&parseFloat(a[`padding${h}`])||0)+(parseFloat(a[`border${h}Width`])||0);return[{...o,fit:{size:"auto",position:"0% 0%",repeat:"repeat"},hole:{t:u("Top"),r:u("Right"),b:u("Bottom"),l:u("Left")}}]}const d=s.flatMap((u,h)=>{const f={size:c(e.maskSize||"auto",h),position:c(e.maskPosition||"0% 0%",h),repeat:c(e.maskRepeat||"repeat",h)},g=vn(u);return g?[{...o,src:this.address(g),fit:f}]:u.includes("gradient(")?[{...o,paint:u,fit:f}]:[]});return/intersect|source-in/.test(l)?d:d.slice(0,1)}address(e){try{const t=/^(data|blob):/.test(e)?e:new URL(e,ye.doc.baseURI).href;return this.settings.picture&&!/^(data|blob):/.test(t)?new URL(this.settings.picture(t),ye.doc.baseURI).href:t}catch{return e}}backgrounds(e,t,i,n,a,s){const o=ni(t.backgroundImage),c=(l,d)=>{const u=ni(l);return u[d%u.length]};for(let l=o.length-1;l>=0;l--){const d=o[l];if(d==="none")continue;const u={size:c(t.backgroundSize,l),position:c(t.backgroundPosition,l),repeat:c(t.backgroundRepeat,l)},h=c(t.backgroundBlendMode,l),f=h==="normal"?a:{...a,blend:h};c(t.backgroundAttachment,l)==="fixed"&&u.size==="auto"&&(u.size="cover");const g=vn(d);g?e.push({...f,kind:"image",src:this.address(g),fit:u,r:n}):d.includes("gradient(")?e.push({...f,kind:"fill",paint:d,r:n,fit:u}):s&&!this.remarks.includes(`background ${d.slice(0,24)}`)&&this.remarks.push(`background ${d.slice(0,24)}`)}}borders(e,t,i,n){const a=c=>{const[l,d]=[t[`border${c}Color`],t[`border${c}Style`]];return{width:d==="none"||d==="hidden"||st(l)?0:parseFloat(t[`border${c}Width`]),color:l,style:d}},s=[a("Top"),a("Right"),a("Bottom"),a("Left")],[o]=s;if(s.every(c=>c.width===o.width&&c.color===o.color&&c.style===o.style)&&o.width&&(o.style==="solid"||n.some(c=>c>0)))e.push({...i,kind:"ring",color:o.color,r:n,width:o.width});else if(s.some(c=>c.width)){const c=n.some(l=>l>0)?[...i.clips,{x:i.x,y:i.y,w:i.w,h:i.h,r:n,turn:i.turn}]:i.clips;e.push({...i,clips:c,kind:"sides",sides:s})}}replaced(e,t,i,n,a){const s=a.layer.flow,o=()=>{const d=v=>parseFloat(t.getPropertyValue(v))||0,[u,h,f,g]=["top","right","bottom","left"].map(v=>d(`border-${v}-width`)+d(`padding-${v}`));return{x:i.x+g,y:i.y+u,w:i.w-g-h,h:i.h-u-f}},c=d=>{s.push(d),this.pieces.stands(e,t,i,a.solid)&&a.alpha>.5&&!a.turn&&this.cut(d,this.pieces.stands(e,t,i,a.solid),a)},l={size:{cover:"cover",contain:"contain",none:"auto","scale-down":"contain",fill:"100% 100%"}[t.objectFit]??"100% 100%",position:t.objectPosition,repeat:"no-repeat"};if(ct(e,"IMG")){const d=this.sourceOf(e),u=o();if(!d||u.w<1||u.h<1)return!0;const h={...this.common(u,a),kind:"image",src:this.address(d),fit:l,r:n};return this.solidOf.has(e)||!this.pictures.seeThrough(h.src)?s.push(h):c(h),!0}if(Ua(e)){const d=this.cells(e,a),u=o();return u.w>0&&u.h>0&&(d?h=>s.push(h):c)({...this.common(u,a),kind:"image",src:this.drawing(e,u),fit:{size:"100% 100%",position:"0 0",repeat:"no-repeat"},r:Li}),!0}if(ct(e,"CANVAS")||ct(e,"VIDEO")){const d=ct(e,"VIDEO")&&(e.readyState<2||e.currentTime===0&&e.poster)?e.poster:"",u={...this.common(o(),a),kind:"image",src:d?this.address(d):"",fit:l,r:n};return d||(u.live=e),s.push(u),!0}return ct(e,"IFRAME")?(this.framed(e,o(),n,a)||(s.push({...this.common(o(),a),kind:"fill",paint:"rgba(127, 127, 127, 0.18)",r:n}),this.remarks.push(`iframe ${e.src.slice(0,80)}`)),!0):ct(e,"INPUT")||ct(e,"TEXTAREA")||ct(e,"SELECT")?(this.field(e,t,o(),a),!0):!1}cells(e,t){const i=e.querySelectorAll("rect");if(i.length<60||t.turn)return!1;const n=i[Math.floor(i.length/2)].getBoundingClientRect();if(n.width<3||n.width>26||Math.abs(n.width-n.height)>3)return!1;for(const a of i){const s=ye.win.getComputedStyle(a),o=this.boxOf(a.getBoundingClientRect());Math.abs(o.w-n.width)>1||Math.abs(o.h-n.height)>1||this.cell(a,o,s.fill,parseFloat(s.fillOpacity)*parseFloat(s.opacity),t)}return!0}cell(e,t,i,n,a){if(this.mover||a.clips.some(o=>t.x+t.w>o.x+o.w+1||t.x<o.x-1))return;const s=au(i,a.behind)*n;this.solids.push({...t,r:0,lift:s,top:s,base:0,cy:t.y+t.h/2,delay:0,kind:"cell",link:-1,on:a.solid,element:e})}cut(e,t,i){this.mover||e.w*e.h>6e5||e.w<2||e.h<2||!this.whole(e,i)||/blur/.test(i.filter)||this.cuts.push({op:e,lift:t,on:i.solid,cy:e.y+e.h/2,delay:0,link:i.link})}field(e,t,i,n){if(ct(e,"INPUT")&&/^(checkbox|radio|range|color|file|hidden|image)$/.test(e.type)){if(t.appearance==="none"||e.type==="hidden")return;const S=e.type==="radio",E=S?[50,50,50,50]:[2,2,2,2],A=this.common(i,n);if(e.type==="range")n.layer.flow.push({...A,y:i.y+i.h/2-3,h:6,kind:"fill",paint:"rgb(170, 170, 170)",r:[3,3,3,3]});else{const _=(e.type==="checkbox"||S)&&e.checked;n.layer.flow.push({...A,kind:"fill",paint:_?"rgb(0, 117, 255)":"rgb(255, 255, 255)",r:E}),n.layer.flow.push({...A,kind:"ring",color:_?"rgb(0, 117, 255)":"rgb(118, 118, 118)",r:E,width:1})}return}const a=ct(e,"SELECT")?e.selectedOptions[0]?.text??"":e.value,s=!a&&!ct(e,"SELECT"),o=ct(e,"INPUT")&&e.type==="password",c=s?e.placeholder:o?"\u2022".repeat(a.length):a;if(!c)return;const l=Fr(c,s?ye.win.getComputedStyle(e,"::placeholder").textTransform:t.textTransform),d=s?ye.win.getComputedStyle(e,"::placeholder").letterSpacing:t.letterSpacing,u=s?ye.win.getComputedStyle(e,"::placeholder").color:t.color,h=s&&parseFloat(ye.win.getComputedStyle(e,"::placeholder").opacity)||1,f=yn(t),g=Mn(f),v=ct(e,"INPUT")&&/^(button|submit|reset)$/.test(e.type),p=Vi(l,f,d),m=parseFloat(t.lineHeight)||g.ascent+g.descent,M=ct(e,"TEXTAREA")?i.y+m/2:i.y+i.h/2,T=v||t.textAlign==="center"?i.x+(i.w-p)/2:i.x,x={...i,r:Li,turn:n.turn};n.layer.flow.push({...this.common({x:T,y:M-m/2,w:p,h:m},n),alpha:n.alpha*h,clips:[...n.clips,x],kind:"text",text:l,font:f,paint:u,over:null,spacing:d==="normal"?"0px":d,baseline:M+(g.ascent-g.descent)/2,lines:[],rtl:t.direction==="rtl"})}marker(e,t,i){const n=t.listStyleType;if(n==="none"||t.visibility!=="visible")return;const a=/^disclosure-(open|closed)$/.exec(n)?.[1],s=ye.doc.createRange();s.selectNodeContents(e);const o=s.getClientRects()[0];if(!o)return;const c=t.listStylePosition==="inside",l=ye.win.getComputedStyle(e,"::marker"),d=yn(l.fontSize?l:t),u=Mn(d),h=this.boxOf(e.getBoundingClientRect()),f=[...e.parentElement?.children??[]].filter(_=>_.tagName==="LI").indexOf(e),g=e.parentElement?.start??1,v=e.value||g+f,p=String.fromCharCode(97+(v-1)%26),m=a?a==="open"?"\u25BE":"\u25B8":{disc:"\u2022",circle:"\u25E6",square:"\u25AA","lower-alpha":`${p}.`,"upper-alpha":`${p.toUpperCase()}.`}[n]??(/^["']/.test(n)?n.slice(1,-1):`${v}.`),M=parseFloat(t.fontSize),T=m==="\u2022"||m==="\u25E6"||m==="\u25AA",x=parseFloat(t.lineHeight)||u.ascent+u.descent,S=T?M*.36:Vi(m,d),E=this.boxOf(o).y,A=c?this.boxOf(o).x-S-M*(a?.12:.3):h.x-S-M*.3;if(T){const _=u.ascent*2/3,R=(_+1)/4,w=c?this.boxOf(o).x-R*2-8:h.x-_-8,[C,L]=[w+R,E+(o.height-u.ascent-u.descent)/2+(u.ascent-_)*1.5+R];i.layer.flow.push({...this.common({x:C-R,y:L-R,w:R*2,h:R*2},i),kind:"fill",paint:l.color||t.color,r:m==="\u25AA"?Li:[R,R,R,R]});return}i.layer.flow.push({...this.common({x:A,y:E,w:S,h:o.height},i),kind:"text",text:m,font:d,paint:l.color||t.color,over:null,spacing:"0px",baseline:E+(Math.min(x,o.height)-u.ascent-u.descent)/2+u.ascent,lines:[],rtl:!1})}pseudo(e,t,i,n){const a=ye.win.getComputedStyle(e,t),{content:s}=a;if(s==="none"||s==="normal"||a.display==="none"||a.visibility!=="visible")return;let o=parseFloat(a.opacity);if(o<.02)return;const c=[...s.matchAll(/"((?:[^"\\]|\\.)*)"/g)].map(U=>U[1].replace(/\\(.)/g,"$1")).join(""),l=vn(s.split(" / ")[0]),d=yn(a),u=Mn(d),h=nl(a),f={...n,alpha:n.alpha*o};a.filter!=="none"&&(f.filter=`${f.filter} ${a.filter}`.trim()),a.mixBlendMode!=="normal"&&(f.blend=a.mixBlendMode);const g=U=>parseFloat(U)||0,v={t:g(a.paddingTop)+g(a.borderTopWidth),r:g(a.paddingRight)+g(a.borderRightWidth),b:g(a.paddingBottom)+g(a.borderBottomWidth),l:g(a.paddingLeft)+g(a.borderLeftWidth)},p=parseFloat(a.lineHeight)||u.ascent+u.descent,m=a.boxSizing==="border-box";let M=g(a.width)+(m?0:v.l+v.r),T=g(a.height)+(m?0:v.t+v.b);(a.width==="auto"||a.display==="inline")&&(M=(c?Vi(c,d,a.letterSpacing):0)+v.l+v.r),(a.height==="auto"||a.display==="inline")&&(T=(c?p:0)+v.t+v.b);let x,S;const E=a.position==="absolute"||a.position==="fixed";if(E){if(a.position==="fixed")return;const U=La(e)??ye.doc.documentElement,Z=this.boxOf(U.getBoundingClientRect()),H=ye.win.getComputedStyle(U),q={x:Z.x+g(H.borderLeftWidth),y:Z.y+g(H.borderTopWidth)};U===ye.doc.documentElement&&Object.assign(q,{x:-this.left,y:0}),x=q.x+g(a.left)+g(a.marginLeft),S=q.y+g(a.top)+g(a.marginTop)}else{const U=this.boxOf(e.getBoundingClientRect()),Z={x:U.x+g(i.borderLeftWidth)+g(i.paddingLeft),y:U.y+g(i.borderTopWidth)+g(i.paddingTop)},H={x:U.x+U.w-g(i.borderRightWidth)-g(i.paddingRight),y:U.y+U.h-g(i.borderBottomWidth)-g(i.paddingBottom)},q=i.display.includes("flex")||i.display.includes("grid"),Q=a.display.startsWith("inline")||q,Me=ye.doc.createRange();Me.selectNodeContents(e);const pe=[...Me.getClientRects()].filter(Ce=>Ce.width>0),Ne=t==="::before"?pe[0]:pe.at(-1),ie=Ne&&this.boxOf(Ne),[oe,Y,K,me]=[g(a.marginLeft),g(a.marginRight),g(a.marginTop),g(a.marginBottom)];if(Q&&!(q&&i.flexDirection.startsWith("column"))){const Ce=q?g(i.columnGap):0;ie?x=t==="::before"?ie.x-M-Y-Ce:ie.x+ie.w+oe+Ce:x=i.textAlign==="center"||q&&i.justifyContent==="center"?Z.x+(H.x-Z.x-M)/2:Z.x+oe,S=(ie&&!q?ie.y+ie.h/2:(Z.y+H.y)/2)-T/2+(K-me)/2}else x=Z.x+oe,S=t==="::before"?Z.y+K:H.y-T-me}const A=/matrix(3d)?\(([^)]+)\)/.exec(a.transform);if(A){const U=A[2].split(",").map(Number),[Z,H]=A[1]?[U[12],U[13]]:[U[4],U[5]],[q,Q]=a.transformOrigin.split(" ").map(parseFloat),Me=h??[1,0,0,1],[pe,Ne]=[M/2-q,T/2-Q];x+=Z+q+Me[0]*pe+Me[2]*Ne-M/2,S+=H+Q+Me[1]*pe+Me[3]*Ne-T/2}if(a.translate&&a.translate!=="none"){const[U,Z="0"]=a.translate.split(" "),H=(q,Q)=>g(q)*(q.endsWith("%")?Q/100:1);x+=H(U,M),S+=H(Z,T)}h&&(f.turn=f.turn?xn(f.turn,h):h);const _={x,y:S,w:M,h:T};if(M<=0||T<=0)return;const R=parseInt(a.zIndex),w=E||a.position==="relative"?new Pi(Number.isNaN(R)?0:R):null;w&&(w.z<0?n.context.under:n.context.over).push(w),E&&(f.clips=La(e)===e?n.clips:n.held);const C=w?w.flow:n.layer.flow,L=this.masksOf(a,_,Ca(a,_),f.turn);if(L.length&&(f.masks=[...f.masks??[],...L]),this.paintBox(C,a,_,Ca(a,_),f,null),l&&C.push({...this.common(_,f),kind:"image",src:this.address(l),fit:{size:"100% 100%",position:"0 0",repeat:"no-repeat"},r:Li}),!c.trim())return;const I=S+v.t+(T-v.t-v.b)/2,D=Vi(c,d,a.letterSpacing),N=M-v.l-v.r,F=x+v.l+(a.textAlign==="center"||/flex|grid/.test(a.display)&&a.justifyContent==="center"?(N-D)/2:0);C.push({...this.common({x:F,y:I-p/2,w:D,h:p},f),kind:"text",text:Fr(c,a.textTransform),font:d,paint:Pa(a),over:null,spacing:a.letterSpacing==="normal"?"0px":a.letterSpacing,baseline:I+(u.ascent-u.descent)/2,lines:[],rtl:!1})}text(e,t,i,n){const{data:a}=e;if(!a.trim()||i.fontSize==="0px")return;const s=yn(i),o=Mn(s),c=ye.doc.createRange(),l=i.letterSpacing==="normal"?"0px":i.letterSpacing,d=n.ink&&st(Pa(i))?n.ink:null,u=d?.paint??Pa(i),{webkitTextStrokeWidth:h,webkitTextStrokeColor:f}=i,g=parseFloat(h)>0&&!st(f)?{color:f,width:parseFloat(h)}:void 0;if(st(u)&&!g)return;const v=parseFloat(i.fontSize),p=i.direction==="rtl",m=i.textOverflow==="ellipsis"&&i.overflowX!=="visible"&&t.scrollWidth>t.clientWidth+1?this.boxOf(t.getBoundingClientRect()).x+t.clientWidth-(parseFloat(i.paddingRight)||0):1/0,M=n.title||n.link<0||v<9?0:this.worded(t,n);let T=null;const x=(S,E)=>{const A=this.boxOf(E);let _=A;if(n.turn){const L=Vi(Fr(S,i.textTransform),s,l),I=o.ascent+o.descent;_={x:A.x+(A.w-L)/2,y:A.y+(A.h-I)/2,w:L,h:I}}const R=_.y+(_.h-o.ascent-o.descent)/2+o.ascent;if(_.x+_.w>m){const L=m-_.x;for(;S&&Vi(`${S}\u2026`,s,l)>L;)S=S.slice(0,-1);S+="\u2026",_={..._,w:Vi(S,s,l)}}const w={...this.common(_,n),kind:"text",text:Fr(S,i.textTransform),font:s,paint:u,over:d?.box??null,stroke:g,spacing:l,baseline:R,lines:lu(n.deco??i,R,v),rtl:p};if(T?.lines.length&&w.lines.length&&Math.abs(T.baseline-R)<1&&_.x>T.x)for(const L of T.lines)L.w=_.x-T.x;T=w,n.layer.flow.push(w);const C=n.title||M;return C&&!n.turn&&!st(u)&&n.alpha>.4&&this.cut(w,C,n),_.x+_.w<m};for(const S of a.matchAll(/\S+/gu)){c.setStart(e,S.index),c.setEnd(e,S.index+S[0].length);const E=c.getClientRects();if(!E.length)continue;if(E.length===1){if(E[0].width>0&&!x(S[0],E[0]))break;continue}let A="",_=null,R=S.index;for(const w of S[0]){c.setStart(e,R),c.setEnd(e,R+=w.length);const C=c.getClientRects()[0];if(!C)continue;_&&Math.abs(C.top-_.top)>2&&(x(A,_),A="",_=null),A+=w;const L=_??C;_=new DOMRect(Math.min(L.left,C.left),L.top,Math.max(L.right,C.right)-Math.min(L.left,C.left),L.height)}A&&_&&x(A,_)}}sections(e,t,i,n){const{settings:a}=this;let s=[];const o=w=>this.boxOf(w.getBoundingClientRect()).y,c=w=>{if(!/\p{L}/u.test(w))return"";const C=w.replace(/[\u200b#¶]/g,"").replace(/\s+/g," ").trim();if(C.length<=18)return C;const L=C.slice(0,18);return`${(L.lastIndexOf(" ")>7?L.slice(0,L.lastIndexOf(" ")):L).trim()}\u2026`};a.sections&&(s=a.sections.flatMap(({name:w,at:C})=>{const L=ye.doc.querySelector(C);return L||this.remarks.push(`section "${w}": nothing matches ${C}`),L?[{name:w,y:o(L),at:L}]:[]}));const l=w=>{const C=ye.win.getComputedStyle(w);return w.getClientRects().length&&C.visibility==="visible"&&w.getBoundingClientRect().height>8&&!w.closest("nav,footer,dialog,aside")},d=[...e.querySelectorAll("h1,h2")].filter(l),u=[...e.querySelectorAll("h3,h4,h5,h6")].filter(l);if(!a.sections){const w=new Set;for(const C of ye.doc.querySelectorAll('header a[href*="#"], nav a[href*="#"]')){if(C.pathname!==ye.doc.location.pathname||C.hash.length<2)continue;const L=ye.doc.getElementById(decodeURIComponent(C.hash.slice(1)));if(!L||w.has(L)||!e.contains(L)||!L.getClientRects().length)continue;w.add(L);const I=L.contains(e)||L.getBoundingClientRect().height>this.scroller.height*.8,D=I&&e.querySelector("h1"),N=I?D&&rl(D).trim().length<=18&&c(Nr(D))||"Top":c(Nr(C));N&&s.push({name:N,y:o(L),at:L})}if(s.length>=3){const C=new Set([...w].map(L=>(L.matches("h1,h2")?L:L.querySelector("h1,h2"))?.tagName));for(const L of d){const I=o(L)-24,D=c(Nr(L));D&&C.has(L.tagName)&&![...w].some(N=>N.contains(L)||L.contains(N))&&!s.some(N=>Math.abs(N.y-I)<90)&&s.push({name:D,y:I,at:L})}}else{s=d.map(D=>({name:c(Nr(D)),y:o(D)-24,at:D})).filter(D=>D.name);let C=[];const L=D=>D.length?D[D.length-1].y-D[0].y+1:0,I=[];for(const D of s.length>2?[]:["H3","H4","H5","H6"]){const N=u.filter(U=>U.tagName===D),F=[];for(const U of N.sort((Z,H)=>o(Z)-o(H))){const Z=c(Nr(U));Z&&(!F.length||o(U)-24-F[F.length-1].y>60)&&F.push({name:Z,y:o(U)-24,at:U})}!F.length||N.length/F.length>2||new Set(F.map(U=>U.name)).size<F.length||(s.length+I.length<3&&I.push(...F.filter(U=>parseFloat(ye.win.getComputedStyle(U.at).fontSize)>=19&&!I.some(Z=>Math.abs(Z.y-U.y)<90))),L(F)>L(C)*1.3&&(C=F))}s.push(...(I.length?I:C).filter(D=>!s.some(N=>Math.abs(N.y-D.y)<90)))}if(s.sort((C,L)=>C.y-L.y),s=s.filter((C,L)=>L===0||C.y-s[L-1].y>(s[L-1].at?.matches("h1")?90:60)),s=s.filter(C=>C.y>=i-40&&C.y<n),this.source.name&&!(this.source.first&&this.source.last)?s=[{name:this.source.name,y:i}]:(!s.length||s[0].y-i>500||s[0].y-i>100&&!s[0].at?.matches("h1")&&!s[0].at?.querySelector("h1"))&&s.unshift({name:this.source.name??"Top",y:i}),s.length>16){const C=(s.length-1)/15;s=Array.from({length:16},(L,I)=>s[Math.round(I*C)])}}s.sort((w,C)=>w.y-C.y);const h=w=>w.clips.every(C=>w.y+w.h/2>C.y&&w.y+w.h/2<C.y+C.h&&w.x+w.w>C.x&&w.x<C.x+C.w),f=[...this.raw,...this.cuts.map(w=>w.op)].filter(w=>w.kind==="text"&&w.alpha>.2&&h(w)),g=new Map(this.cuts.map(w=>[w.op,w.lift])),v=(w,C)=>w.x+w.w>C.x-2&&w.x<C.x+C.w+2&&w.y+w.h/2>C.y&&w.y+w.h/2<C.y+C.h,p=w=>w.reduce((C,L)=>!C||L.y+L.h/2<C.y||L.x<C.x&&L.y<C.y+C.h/2?L:C,null),m=[...f.map(w=>({x:w.x,y:w.y,w:w.w,h:w.h,top:g.get(w)??0,solid:!1})),...this.raw.filter(w=>w.kind!=="text"&&w.kind!=="shadow"&&w.alpha>.2&&h(w)&&w.w>3&&w.h>3&&Math.max(w.w,w.h)<(w.kind==="image"?240:48)).map(w=>({x:w.x,y:w.y,w:w.w,h:w.h,top:0,solid:!1})),...this.cuts.filter(w=>w.op.kind==="image"&&!w.on&&(w.op.w>=48||w.op.h>=48)).map(({op:w,lift:C})=>({x:w.x,y:w.y,w:w.w,h:w.h,top:C,solid:!0})),...this.solids.filter(w=>!w.on).map(w=>({x:w.x,y:w.y,w:w.w,h:w.h,top:w.top,solid:!0}))],M=(w,C)=>{const L=(F,U)=>ai(F,U).reduce((Z,H)=>Z+H,0)>1.5;let I=this.background,D=!1;for(const F of this.raw)F.kind!=="fill"&&F.kind!=="image"||F.alpha<.6||F.turn||F.w<60||F.h<30||F.x>w||F.x+F.w<w||F.y>C||F.y+F.h<C||F.clips.some(U=>w<U.x||w>U.x+U.w||C<U.y||C>U.y+U.h)||(F.kind==="image"?D=!0:F.paint.includes("gradient(")?[I,D]=[gi(gn.exec(F.paint)?.[0]??I,I),!1]:[I,D]=[gi(F.paint,I),D&&ai(F.paint,"#000").join()!==ai(F.paint,"#fff").join()]);if(!D)return L(I,"#fff");const N=f.reduce((F,U)=>Math.abs(U.y+U.h/2-C)<60&&U.x>w-20&&(!F||U.x<F.x)?U:F,null);return N?.kind==="text"&&!N.paint.includes("gradient(")?!L(N.paint,I):L(I,"#fff")},T=w=>{const C=w.y+Math.min(w.h/2,150);let L=w;for(const I of m)I.x<L.x-1&&I.y+2<C&&I.y+I.h-2>C&&(L=I);return{x:L.x-(L.solid?0:10)-t/2,y:C,h:L.top/(L.solid?1:2),pale:M(L.x-14,C)}},x=w=>w.reduce((C,L)=>!C||L.x<C.x?L:C,null),S=(w,C)=>w.x+w.w/2>C.x-4&&w.x+w.w/2<C.x+C.w+4&&w.y+w.h/2>C.y&&w.y+w.h/2<C.y+C.h,E=w=>{const C=m.filter(N=>S(N,w)),L=C.reduce((N,F)=>!N||F.y+F.h/2<N.y?F:N,null);if(!L)return null;const I=x(C.filter(N=>N.y<L.y+L.h&&N.y+N.h>L.y)),D=x(C.filter(N=>N.solid));return T(D&&D.x<I.x-6?D:I)},A=w=>this.boxOf(w.getBoundingClientRect()),_=(w,C,L)=>{const I=new Map;for(const F of w.children){if(F.matches("nav,footer,dialog,aside,p,br,script,style,svg,code,span")||w.matches("pre,code")||!F.getClientRects().length)continue;const U=A(F);if(U.h<12||U.w<60||U.y<C||U.y+U.h>L+30||!m.some(H=>S(H,U)))continue;const Z=`${F.tagName} ${w.matches("ul,ol,dl")?"":F.getAttribute("class")??""}`;I.set(Z,[...I.get(Z)??[],U])}const D=[...I].filter(([,F])=>F.length===1);for(const[F,[U]]of D){const Z=D.find(([H,[q]])=>H!==F&&I.has(H)&&H.split(" ")[0]===F.split(" ")[0]&&Math.abs(q.x-U.x)<6&&Math.abs(q.w-U.w)<6&&Math.abs(q.h-U.h)<U.h*.3);Z&&(I.get(Z[0]).push(U),I.delete(F))}const N=[];for(const F of I.values()){const U=[];for(const Z of F.sort((H,q)=>H.y-q.y||H.x-q.x)){const H=U[U.length-1];H&&Z.y<H.y+H.h-4?Z.x<H.x&&(U[U.length-1]=Z):U.push(Z)}U.length>1&&Math.max(...U.map(Z=>Z.x))-Math.min(...U.map(Z=>Z.x))<40&&N.push(U)}return N.length?N:[...w.children].flatMap(F=>{if(F.matches("nav,footer,dialog,aside,svg,pre"))return[];if(!F.getClientRects().length)return ye.win.getComputedStyle(F).display==="contents"?_(F,C,L):[];const U=A(F);return U.y+U.h<C||U.y>L?[]:_(F,C,L)})},R=(w,C,L,I)=>{const D=w&&(w.matches("h1,h2,h3,h4,h5,h6")?w:w.querySelector("h1,h2,h3,h4,h5,h6")),N=d.filter(ie=>o(ie)>C-30&&o(ie)<L).sort((ie,oe)=>o(ie)-o(oe)),F=D?[D]:[N.find(ie=>ie.matches("h1")),...N].filter(ie=>ie!==void 0);let U=null,Z=null;for(const ie of F)if(U=p(f.filter(oe=>v(oe,A(ie)))),U){Z=ie;break}if(I&&U&&Z?.matches("h1"))return[T({...U,top:g.get(U)??0,solid:!1})];const H=U?U.y+U.h:C,q=_(e,H-2,L),Q=Math.max(1,Math.max(...m.filter(ie=>ie.y>=H-2&&ie.y+ie.h<=L).map(ie=>ie.y+ie.h),H)-H),Me=ie=>ie[ie.length-1].y+ie[ie.length-1].h-ie[0].y,pe=Math.min(...m.filter(ie=>ie.y>=H-2&&ie.y+ie.h<=L).map(ie=>ie.x)),Ne=q.filter(ie=>Me(ie)>Q*.2).flat().flatMap(ie=>E(ie)??[]).filter(ie=>ie.x+t/2<pe+t*.2);if(!Ne.length){const ie=this.raw.find(oe=>oe.kind==="image"&&oe.w>t*.4&&oe.h>120&&oe.x<t*.2&&oe.y>=H-2&&oe.y+oe.h<=L+30);if(ie)return[{x:ie.x-4-t/2,y:ie.y+ie.h/2,h:0,pale:M(ie.x-14,ie.y+ie.h/2)}]}return(Ne.length?Ne:[E({x:0,y:H-2,w:t,h:L-H})].filter(ie=>ie!==null)).sort((ie,oe)=>ie.y-oe.y).filter((ie,oe,Y)=>oe===0||ie.y-Y[oe-1].y>8)};return s.map(({name:w,y:C,at:L},I)=>{const D=I===0?i:Math.max(i,C),N=s[I+1]?.y??n;return{name:w,x:0,y:D,w:t,h:N-D,targets:R(L,D,N,this.source.first&&I===0)}})}notes(e,t){const{names:i}=this.settings,n=[],a=(s,o,c,l)=>{const d=(o??"").replace(/\s+/g," ").trim();if(!d||d.length>28||n.length>=40)return;const u=s.x+s.w/2<t/2-20?-1:1,h=u<0?s.x:s.x+s.w;(u<0?h>t*.2:h<t*.8)||n.some(f=>f.side===u&&Math.abs(f.y-s.y)<40)||n.push({text:d,x:h-t/2,y:s.y,h:l,side:u,link:c})};if(i){for(const s of e.querySelectorAll(i.at)){const o=this.solidOf.get(s),c=o&&this.solids.includes(o)?o:null,l=this.links.findIndex(d=>s.contains(d.element)||d.element.contains(s));a(c??this.boxOf(s.getBoundingClientRect()),(s.querySelector(i.name)??s).textContent,l,c?.top??0)}return n}for(const s of this.solids){if(s.kind!=="image"||s.w<140||s.w>t*.62)continue;let o=s.element.parentElement;for(let l=0;l<5&&o&&!o.querySelector("h1,h2,h3,h4,h5,h6");l++)o=o.parentElement;const c=o?.querySelectorAll("h2,h3,h4,h5,h6");!o||c?.length!==1||a(s,c[0].textContent,s.link>=0?s.link:this.links.findIndex(l=>o.contains(l.element)),s.top)}return n}}const gi=(r,e)=>`rgb(${ai(r,e).map(t=>Math.round(t*255)).join(", ")})`;function rl(r){const e=ye.doc.createTreeWalker(r,4),t=ye.doc.createRange();let i="",n=null;for(;e.nextNode();){const a=e.currentNode;if(!a.data.trim()){i+=" ";continue}t.selectNodeContents(a);const s=t.getBoundingClientRect();n&&(s.left-n.right>2||s.top>=n.bottom-2)&&(i+=" "),i+=a.data,n=s}return i}const Nr=r=>Fr(rl(r),ye.win.getComputedStyle(r).textTransform==="capitalize"?"capitalize":"none");function nu(r){const[,,e=0,t=0]=r.replace(gn,"").match(/-?[\d.]+px/g)?.map(parseFloat)??[];return e>0||t>0}function au(r,e){const[t,i]=[ai(r,e),ai(e)];return Math.abs(t[0]-i[0])*.35+Math.abs(t[1]-i[1])*.45+Math.abs(t[2]-i[2])*.2}const su=r=>r.position==="fixed"||r.position==="sticky"||/transform|opacity/.test(r.willChange)||r.perspective!=="none",ou=(r,e)=>({x:r.x-e,y:r.y-e,w:r.w+e*2,h:r.h+e*2}),xn=(r,e)=>[r[0]*e[0]+r[2]*e[1],r[1]*e[0]+r[3]*e[1],r[0]*e[2]+r[2]*e[3],r[1]*e[2]+r[3]*e[3]];function nl(r){let e=[1,0,0,1];if(r.rotate&&r.rotate!=="none"){const i=parseFloat(r.rotate.split(" ").at(-1))*Math.PI/180;e=[Math.cos(i),Math.sin(i),-Math.sin(i),Math.cos(i)]}if(r.scale&&r.scale!=="none"){const[i,n=i]=r.scale.split(" ").map(Number);e=xn(e,[i,0,0,n])}const t=/matrix(3d)?\(([^)]+)\)/.exec(r.transform);if(t){const i=t[2].split(",").map(Number);e=xn(e,t[1]?[i[0],i[1],i[4],i[5]]:[i[0],i[1],i[2],i[3]])}return Math.abs(e[0]-1)+Math.abs(e[1])+Math.abs(e[2])+Math.abs(e[3]-1)<.002?null:e}function Ca(r,e){const t=["borderTopLeftRadius","borderTopRightRadius","borderBottomRightRadius","borderBottomLeftRadius"].map(c=>{const l=r[c],d=parseFloat(l)||0;return l.includes("%")?d/100*Math.min(e.w,e.h):d}),[i,n,a,s]=t,o=Math.min(1,e.w/(i+n||1),e.w/(a+s||1),e.h/(i+s||1),e.h/(n+a||1));return t.map(c=>c*o)}function La(r){for(let e=r;e;e=e.parentElement){const t=ye.win.getComputedStyle(e);if(t.position!=="static"||t.transform!=="none"||t.filter!=="none"||t.contain.includes("paint")||t.contain.includes("layout"))return e}return null}const yn=r=>{const e={"75%":"condensed","87.5%":"semi-condensed","112.5%":"semi-expanded","125%":"expanded"}[r.fontStretch]??"",t=r.fontVariantCaps==="small-caps"?"small-caps ":"";return`${r.fontStyle} ${t}${r.fontWeight} ${e} ${r.fontSize} ${r.fontFamily}`},Pa=r=>r.webkitTextFillColor||r.color,Fr=(r,e)=>e==="uppercase"?r.toUpperCase():e==="lowercase"?r.toLowerCase():e==="capitalize"?r.replace(/(^|[\s\-–—(["'])(\p{L})/gu,(t,i,n)=>i+n.toUpperCase()):r;function lu(r,e,t){const i=r.textDecorationLine;if(i==="none"||!i)return[];const n=parseFloat(r.textDecorationThickness)||Math.max(1,t/16),a=parseFloat(r.textUnderlineOffset)||t*.12,s=[],o=r.textDecorationColor||r.color;return st(o)?[]:(i.includes("underline")&&s.push({y:e+a,h:n,color:o}),i.includes("line-through")&&s.push({y:e-t*.28,h:n,color:o}),s)}const Da=new WeakMap;let ye;function Or(r){let e=Da.get(r);if(!e){const t=r.createElement("canvas");t.width=t.height=1,e={doc:r,win:r.defaultView,g:t.getContext("2d",{willReadFrequently:!0}),metrics:new Map},Da.set(r,e)}ye=e}const cu=r=>Da.get(r)?.metrics.clear(),ct=(r,e)=>r.tagName===e,Ua=r=>r.tagName==="svg";function Mn(r){let e=ye.metrics.get(r);if(!e){ye.g.font=r;const t=ye.g.measureText("Hg");e={ascent:t.fontBoundingBoxAscent,descent:t.fontBoundingBoxDescent},ye.metrics.set(r,e)}return e}function Vi(r,e,t="0px"){const{g:i}=ye;i.font=e,"letterSpacing"in i&&(i.letterSpacing=t==="normal"?"0px":t);const{width:n}=i.measureText(r);return"letterSpacing"in i&&(i.letterSpacing="0px"),n}const al=new Map;function ai(r,e="#fff"){const t=`${r} ${e}`,i=al.get(t);if(i)return i;const{g:n}=ye;n.fillStyle=e,n.fillRect(0,0,1,1),n.fillStyle=r,n.fillRect(0,0,1,1);const{data:a}=n.getImageData(0,0,1,1),s=[a[0]/255,a[1]/255,a[2]/255];return al.set(t,s),s}const hu=["fill","fill-opacity","fill-rule","stroke","stroke-width","stroke-opacity","stroke-linecap","stroke-linejoin","stroke-dasharray","stroke-dashoffset","opacity","visibility","display","stop-color","stop-opacity","font-family","font-size","font-weight","text-anchor","dominant-baseline","letter-spacing","transform","transform-origin","transform-box","mix-blend-mode","clip-path","filter"],uu={"fill-opacity":"1","fill-rule":"nonzero","stroke-width":"1px","stroke-opacity":"1","stroke-linecap":"butt","stroke-linejoin":"miter","stroke-dasharray":"none","stroke-dashoffset":"0px",opacity:"1",visibility:"visible",transform:"none","mix-blend-mode":"normal",stroke:"none","clip-path":"none",filter:"none","dominant-baseline":"auto","text-anchor":"start","letter-spacing":"normal"};function sl(r,e){const t=r.cloneNode(!0),i=[r,...r.querySelectorAll("*")],n=[t,...t.querySelectorAll("*")];i.forEach((l,d)=>{const u=ye.win.getComputedStyle(l),h=l.closest("defs,symbol")&&l.parentElement?ye.win.getComputedStyle(l.parentElement):null,f=d>0&&u.display==="none"?[]:hu;n[d].removeAttribute("class"),n[d].setAttribute("style",f.map(g=>[g,u.getPropertyValue(g)]).filter(([g,v])=>v&&!(h&&/^(fill|stroke)/.test(g)&&h.getPropertyValue(g)===v&&!l.hasAttribute(g))&&uu[g]!==v&&!(d===0&&/^(transform|opacity|display|visibility|mix|clip|filter)/.test(g))&&!(g.startsWith("transform-")&&u.transform==="none")&&!(/^(font|text|letter|dominant)/.test(g)&&!/^t(ext|span)$/i.test(l.tagName))&&!(g.startsWith("stop")&&l.tagName!=="stop")).map(([g,v])=>`${g}:${v.replace(/url\("[^"#]*#/g,'url("#')}`).join(";"))}),i.forEach((l,d)=>{if(!/^(animate|animateTransform|animateMotion|set)$/.test(l.tagName))return;const u=l.parentElement,h=l.getAttribute("attributeName")??"",f=u?.[h]?.animVal,g=n[i.indexOf(u)];f&&typeof f.value=="number"&&g?.setAttribute(h,String(f.value)),n[d].remove()});const a=document.createElementNS("http://www.w3.org/2000/svg","defs"),s=new Set,o=l=>{for(const d of l.querySelectorAll("use")){const u=(d.getAttribute("href")??d.getAttribute("xlink:href")??"").split("#")[1];if(!u||s.has(u)||t.querySelector(`[id="${CSS.escape(u)}"]`))continue;const h=ye.doc.getElementById(u);if(!h)continue;s.add(u);const f=h.cloneNode(!0);a.append(f),o(f)}};o(t);for(const l of t.querySelectorAll("image")){const d=l.getAttribute("href")??l.getAttribute("xlink:href")??"";if(!d||d.startsWith("data:"))continue;const u=Gh(new URL(d,ye.doc.baseURI).href);u&&l.setAttribute("href",u)}a.childNodes.length&&t.prepend(a),t.hasAttribute("viewBox")||t.setAttribute("viewBox",`0 0 ${e.w} ${e.h}`);const c=Math.max(1,Math.min(4,1600/Math.max(e.w,e.h)));return t.setAttribute("width",String(e.w*c)),t.setAttribute("height",String(e.h*c)),t.setAttribute("xmlns","http://www.w3.org/2000/svg"),t.style.color=ye.win.getComputedStyle(r).color,`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(t))}`}class Ia{constructor(e,t){this.doc=e,this.win=e.defaultView,this.page=e.documentElement;const i=(t.scroller?e.querySelector(t.scroller):null)??this.find();this.inner=!!i&&i!==e.documentElement&&i!==e.body,this.root=this.inner?i:e.body}doc;root;inner;win;page;find(){const{page:e,doc:t,win:i}=this;if(e.scrollHeight>e.clientHeight+40)return null;let n=null;for(const a of t.body.querySelectorAll("*"))a.scrollHeight<a.clientHeight+200||a.clientHeight<i.innerHeight*.6||a.clientWidth<i.innerWidth*.5||/auto|scroll/.test(i.getComputedStyle(a).overflowY)&&(!n||a.scrollHeight>n.scrollHeight)&&(n=a);return n}get top(){return this.inner?this.root.scrollTop:this.win.scrollY}get width(){return this.page.clientWidth}get view(){return this.win.innerHeight}get height(){return this.inner?this.root.getBoundingClientRect().top+this.root.scrollHeight:Math.max(this.page.scrollHeight,200)}get most(){return Math.max(0,this.inner?this.root.scrollHeight-this.root.clientHeight:this.page.scrollHeight-this.win.innerHeight)}to(e){(this.inner?this.root:this.win).scrollTo({top:e,behavior:"instant"})}}async function ol(r,e){const t=[...r.images].filter(i=>i.loading==="lazy"&&!i.naturalWidth&&!(i.getAttribute("width")&&i.getAttribute("height"))&&i.getClientRects().length);if(t.length){for(const i of t)i.loading="eager";await Promise.race([Promise.all(t.map(i=>i.decode().catch(()=>{}))),sr(e)])}}const sr=r=>new Promise(e=>setTimeout(e,r));function du(r,e){const{innerWidth:t,innerHeight:i}=r.defaultView;let n=0;for(const a of(e&&r.querySelector(e)||r.body).querySelectorAll("*")){const s=a.scrollHeight-a.clientHeight;s<=n||a.clientWidth<t*.4||a.clientHeight<i*.3||/auto|scroll/.test(r.defaultView.getComputedStyle(a).overflowY)&&(n=s)}return n}class pu{constructor(e,t){this.settings=e,this.host=t}settings;host;missing=[];joined=[];ready=null;open(){return this.ready??=this.load()}async load(){const{pages:e=[],dark:t,width:i,picture:n}=this.settings,a=await Promise.all(e.map(async s=>{const{at:o,name:c,open:l,settings:d={}}=typeof s=="string"?{at:s}:s,u=document.createElement("iframe");u.setAttribute("scrolling","no"),u.setAttribute("aria-hidden","true"),u.tabIndex=-1,u.dataset.curved3dPage="",u.style.cssText=`position:fixed;left:0;top:0;border:0;visibility:hidden;pointer-events:none;z-index:-1;width:${document.documentElement.clientWidth}px;height:${window.innerHeight}px`;const h=new Promise(v=>u.addEventListener("load",v,{once:!0}));u.src=o,this.host.append(u),await Promise.race([h,sr(9e3)]);const f=u.contentDocument;if(!f?.body?.childElementCount)return this.missing.push(o),u.remove(),null;if(await Promise.race([f.fonts.ready,sr(1500)]),await Promise.all([sr(350),ol(f,2500)]),l){const v=f.querySelector(l);v?v.click():this.missing.push(`${o} ${l}`),await sr(1400)}let g=0;for(let v=0;v<3;v++){const p=du(f,d.content);if(p<8||g>6e3)break;g+=p,u.style.height=`${window.innerHeight+g}px`,await sr(500)}return{frame:u,more:g,name:c??(f.querySelector("h1")?.textContent?.trim()||f.title),settings:{dark:t,width:i,picture:n,...d}}}));this.joined=a.filter(s=>s!==null)}resize(){for(const{frame:e,more:t}of this.joined)e.style.width=`${document.documentElement.clientWidth}px`,e.style.height=`${window.innerHeight+t}px`}read(e,t){const{settings:i,joined:n}=this,a=[{doc:document,scroller:e,settings:i,first:!0,last:!n.length,name:i.name}];return n.forEach(({frame:s,name:o,settings:c},l)=>{const d=s.contentDocument;a.push({doc:d,scroller:new Ia(d,c),settings:c,first:!1,last:l===n.length-1,name:o})}),tu(a,t)}close(){for(const{frame:e}of this.joined)e.remove();this.joined=[],this.ready=null}}async function Na(r,e){const t=new Image;e&&(t.crossOrigin="anonymous"),t.src=r;try{await t.decode()}catch{if(!t.complete||!t.naturalWidth)return null}return t}async function fu(r){try{const e=await fetch(r,{mode:"cors",credentials:"omit",cache:"reload"});return e.ok?await Na(URL.createObjectURL(await e.blob()),!1):null}catch{return null}}async function mu(r){const{ImageDecoder:e}=window;if(!e)return null;try{const t=await fetch(r,{mode:"cors",credentials:"omit"});if(!t.ok)return null;const i=new e({data:await t.arrayBuffer(),type:t.headers.get("content-type")?.split(";")[0]??"image/gif"});await Promise.all([i.tracks.ready,i.completed]);const n=i.tracks.selectedTrack?.frameCount??1,{image:a}=await i.decode({frameIndex:Math.floor((n-1)*.6)}),s=Object.assign(document.createElement("canvas"),{width:a.displayWidth,height:a.displayHeight});s.getContext("2d").drawImage(a,0,0),a.close(),i.close();const o=await new Promise(c=>s.toBlob(c));return o&&await Na(URL.createObjectURL(o),!1)}catch{return null}}class gu{blocked=new Set;found=new Map;clear=new Map;coming=new Map;async load(e,t,i){const n=Bh(e.map(c=>c.kind==="image"?c.live:void 0),i),a=new Set;for(const c of e){c.kind==="image"&&c.src&&!this.found.has(c.src)&&a.add(c.src);for(const l of c.masks??[])l.src&&!this.found.has(l.src)&&a.add(l.src)}if(!a.size)return void await n;let s=!0;const o=Promise.all([...a].map(c=>{let l=this.coming.get(c);return l||this.coming.set(c,l=this.fetch(c)),l.then(()=>{s||i(c)})}));await Promise.race([o,new Promise(c=>setTimeout(c,t))]),s=!1,await n}async fetch(e){const t=/^https?:/.test(e)&&new URL(e).origin!==location.origin,i=(/\.gif($|[?#&])/i.test(e)?await mu(e):null)??await Na(e,t)??(t?await fu(e):null);this.found.set(e,i),i||this.blocked.add(e.slice(0,160))}known(e){return this.found.has(e)}get(e){return this.found.get(e)??null}has(e){return this.found.has(e)}ground(e){return this.seeThrough(e),this.grounds.get(e)??null}grounds=new Map;films=new WeakMap;filmGround(e){const t=this.films.get(e);if(t!==void 0)return t;if(e.readyState<2)return null;const i=Object.assign(document.createElement("canvas"),{width:24,height:24}).getContext("2d",{willReadFrequently:!0});let n=null;try{i.drawImage(e,0,0,24,24);const[a,...s]=[[1,1],[22,1],[1,22],[22,22]].map(([o,c])=>[...i.getImageData(o,c,1,1).data]);s.every(o=>o.every((c,l)=>Math.abs(c-a[l])<8))&&(n=[a[0]/255,a[1]/255,a[2]/255])}catch{}return this.films.set(e,n),n}seeThrough(e){const t=this.clear.get(e);if(t!==void 0)return t;const i=this.found.get(e);if(!i)return/\.svg([?#]|$)/.test(e);const n=24,a=document.createElement("canvas");a.width=a.height=n;const s=a.getContext("2d",{willReadFrequently:!0});let o=!1;try{s.drawImage(i,0,0,n,n);const{data:c}=s.getImageData(0,0,n,n),l=(u,h)=>c[(h*n+u)*4+3]<128,d=[0,n-1].flatMap(u=>[0,n-1].map(h=>[...c.slice((u*n+h)*4,(u*n+h)*4+4)]));d.every(u=>u[3]>250&&u.every((h,f)=>Math.abs(h-d[0][f])<5))&&this.grounds.set(e,[d[0][0]/255,d[0][1]/255,d[0][2]/255]),o=[l(1,1),l(n-2,1),l(1,n-2),l(n-2,n-2)].filter(Boolean).length>=2}catch{this.found.set(e,null),this.blocked.add(e.slice(0,160))}return this.clear.set(e,o),o}}const Fa=r=>{const e=/blur\(([\d.]+)px\)/.exec(r.filter),t=e?Number(e[1])*3:0,i=r.turn?Math.max(r.w,r.h):0;return t+i+(r.kind==="shadow"?r.blur*1.5+Math.abs(r.spread)+Math.max(Math.abs(r.dx),Math.abs(r.dy)):0)},Sn=(r,e)=>{const t=Fa(r);return r.x-t>e.x+e.w||r.x+r.w+t<e.x||r.y-t>e.y+e.h||r.y+r.h+t<e.y?!1:!r.clips.some(i=>!i.turn&&(i.x>e.x+e.w||i.x+i.w<e.x||i.y>e.y+e.h||i.y+i.h<e.y||r.x-t>=i.x+i.w||r.x+r.w+t<=i.x||r.y-t>=i.y+i.h||r.y+r.h+t<=i.y))};function Oa(r,e,t,i,n,a){r.width=Math.round(e.w*t),r.height=Math.round(e.h*t);const s=r.getContext("2d",{alpha:!1});s.fillStyle=n,s.fillRect(0,0,r.width,r.height),s.setTransform(r.width/e.w,0,0,r.height/e.h,0,0),s.translate(-e.x,-e.y),kr(s);for(const o of i)Sn(o,e)&&or(s,o,t,a)}function kr(r){r.imageSmoothingQuality="high",r.textBaseline="alphabetic"}function vu(r,e,t,i){const n=r.getTransform(),a=Fa(e)+1,[s,o]=[Math.max(0,Math.floor(n.a*(e.x-a)+n.e)),Math.max(0,Math.floor(n.d*(e.y-a)+n.f))],c=Math.min(r.canvas.width,Math.ceil(n.a*(e.x+e.w+a)+n.e))-s,l=Math.min(r.canvas.height,Math.ceil(n.d*(e.y+e.h+a)+n.f))-o;if(c<=0||l<=0)return;const d=()=>{const h=Object.assign(document.createElement("canvas"),{width:c,height:l}).getContext("2d");return kr(h),h.setTransform(n.a,0,0,n.d,n.e-s,n.f-o),h},u=d();or(u,{...e,masks:void 0,blend:""},t,i);for(const h of e.masks){const f=d();h.turn&&ll(f,h,h.turn),f.beginPath(),zt(f,h,h.r);const{hole:g}=h;if(g){const v={x:h.x+g.l,y:h.y+g.t,w:h.w-g.l-g.r,h:h.h-g.t-g.b};zt(f,v,h.r.map(p=>Math.max(0,p-g.t))),f.fill("evenodd")}else{f.clip();const v=h.src?i.get(h.src):null;if(h.src&&!v)return;try{ka(f,h,v?ul(v,h):null,h.fit,t,(p,m)=>v?p.drawImage(v,m.x,m.y,m.w,m.h):hl(p,h.paint,m,m))}catch{continue}}u.setTransform(1,0,0,1,0,0),u.globalCompositeOperation="destination-in",u.drawImage(f.canvas,0,0)}r.save(),r.setTransform(1,0,0,1,0,0),e.blend&&(r.globalCompositeOperation=e.blend),r.drawImage(u.canvas,s,o),r.restore()}function or(r,e,t,i){if(e.masks?.length)return vu(r,e,t,i);r.save();try{for(const n of e.clips){const a=Fa(e);!n.path&&!n.turn&&n.r.every(s=>!s)&&e.x-a>=n.x-.5&&e.y-a>=n.y-.5&&e.x+e.w+a<=n.x+n.w+.5&&e.y+e.h+a<=n.y+n.h+.5||r.clip(_u(n))}r.globalAlpha=e.alpha,e.blend&&(r.globalCompositeOperation=e.blend),e.filter&&"filter"in r&&(r.filter=e.filter.replace(/(-?[\d.]+)px/g,(n,a)=>`${Number(a)*t}px`)),e.turn&&ll(r,e,e.turn),bu(r,e,t,i)}catch{}r.restore()}function ll(r,e,[t,i,n,a]){const[s,o]=[e.x+e.w/2,e.y+e.h/2];r.transform(t,i,n,a,s-t*s-n*o,o-i*s-a*o)}function zt(r,{x:e,y:t,w:i,h:n},a){a.every(s=>s<=0)?r.rect(e,t,i,n):r.roundRect(e,t,Math.max(0,i),Math.max(0,n),a.map(s=>Math.max(0,s)))}function _u(r){const e=new Path2D;if(r.path?xu(e,r):zt(e,r,r.r),!r.turn)return e;const[t,i,n,a]=r.turn,[s,o]=[r.x+r.w/2,r.y+r.h/2],c=new Path2D;return c.addPath(e,new DOMMatrix([t,i,n,a,s-t*s-n*o,o-i*s-a*o])),c}const St=(r,e)=>{let t=0,i=!1;for(const[,n,a,s]of r.matchAll(/([+-]\s+|)(-?[\d.]+(?:e-?\d+)?)(px|%|)/g)){const o=s==="%"?Number(a)/100*e:Number(a);t+=n.startsWith("-")?-o:o,i=!0}return i?t:e/2};function xu(r,e){const[,t,i]=/^(\w+)\((.*)\)/s.exec(e.path)??[];if(t==="polygon")ni(i.replace(/^(nonzero|evenodd)\s*,/,"")).forEach((n,a)=>{const[s,o]=si(n),c=[e.x+St(s,e.w),e.y+St(o,e.h)];a?r.lineTo(...c):r.moveTo(...c)}),r.closePath();else if(t==="circle"||t==="ellipse"){const[n,a="50% 50%"]=i.split(/\s*at\s*/),[s,o="50%"]=si(a),[c,l]=[e.x+St(s,e.w),e.y+St(o,e.h)],[d,u=d]=si(n),h=Math.min(c-e.x,e.x+e.w-c,l-e.y,e.y+e.h-l),f=(v,p)=>!v||/closest|farthest/.test(v)?h:St(v,p),g=t==="circle"?Math.hypot(e.w,e.h)/Math.SQRT2:0;r.ellipse(c,l,f(d,g||e.w),f(u,g||e.h),0,0,Math.PI*2)}else if(t==="inset"){const[n,a]=i.split(/\s*round\s*/),[s,o=s,c=s,l=o]=si(n),d={x:e.x+St(l,e.w),y:e.y+St(s,e.h),w:0,h:0};d.w=e.x+e.w-St(o,e.w)-d.x,d.h=e.y+e.h-St(c,e.h)-d.y;const u=a?Math.min(St(si(a)[0],Math.min(e.w,e.h)),d.w/2,d.h/2):0;zt(r,d,[u,u,u,u])}else t==="path"?r.addPath(new Path2D(/["'](.*)["']/s.exec(i)?.[1]??""),new DOMMatrix([1,0,0,1,e.x,e.y])):r.rect(e.x,e.y,e.w,e.h)}function si(r){const e=[];let t=0,i="";for(const n of r.trim())n==="("&&t++,n===")"&&t--,/\s/.test(n)&&!t?(i&&e.push(i),i=""):i+=n;return i&&e.push(i),e}function yu(r,e,t){let[i,n]=[r.w,r.h];const a=e&&e.h?e.w/e.h:0;if(t.size==="cover"||t.size==="contain"){if(a){const u=t.size==="cover"?Math.max(r.w/e.w,r.h/e.h):Math.min(r.w/e.w,r.h/e.h);[i,n]=[e.w*u,e.h*u]}}else{const[u,h="auto"]=si(t.size||"auto"),[f,g]=[u==="auto",h==="auto"];i=f?e?.w??r.w:St(u,r.w),n=g?e?.h??r.h:St(h,r.h),f&&!g&&a&&(i=n*a),g&&!f&&a&&(n=i/a)}const s=(u,h,f)=>{const g={left:"0%",top:"0%",center:"50%",right:"100%",bottom:"100%"}[u]??u;let v=0;for(const[,p,m,M]of g.matchAll(/([+-]\s+|)(-?[\d.]+(?:e-?\d+)?)(px|%|)/g)){const T=M==="%"?Number(m)/100*(h-f):Number(m);v+=p.startsWith("-")?-T:T}return v},[o,c="center"]=si(t.position||"0% 0%"),[l,d=l]=t.repeat==="repeat-x"?["repeat","no-repeat"]:t.repeat==="repeat-y"?["no-repeat","repeat"]:t.repeat.split(" ");return{x:r.x+s(o,r.w,i),y:r.y+s(c,r.h,n),w:i,h:n,rx:l!=="no-repeat",ry:d!=="no-repeat"}}function ka(r,e,t,i,n,a){const s=yu(e,t,i);if(s.w<.5||s.h<.5)return;if(s.x<=e.x+.5&&s.y<=e.y+.5&&s.x+s.w>=e.x+e.w-.5&&s.y+s.h>=e.y+e.h-.5||!s.rx&&!s.ry)return a(r,s);const o=document.createElement("canvas");o.width=Math.max(1,Math.min(4096,Math.round(s.w*n))),o.height=Math.max(1,Math.min(4096,Math.round(s.h*n)));const c=o.getContext("2d");kr(c),c.scale(o.width/s.w,o.height/s.h),a(c,{x:0,y:0,w:s.w,h:s.h});const l=r.createPattern(o,s.rx&&s.ry?"repeat":s.rx?"repeat-x":"repeat-y");l.setTransform(new DOMMatrix([s.w/o.width,0,0,s.h/o.height,s.x,s.y])),r.fillStyle=l,r.fillRect(e.x,e.y,e.w,e.h)}function cl(r,e,{x:t,y:i,w:n,h:a}){const[,s,o,c]=/^(repeating-)?(linear|radial|conic)-gradient\((.*)\)$/s.exec(e)??[];if(!o)return e;const l=ni(c),d=/^(rgba?|hsla?|hwb|lab|lch|oklab|oklch|color|color-mix)\(|^#|^transparent|^[a-z]+(\s|$)(?!at|in)/i;let u="";(/^(to |from |at |in |circle|ellipse|closest|farthest|[-\d.]+(deg|turn|rad|px|%))/.test(l[0])||!d.test(l[0]))&&(u=l.shift()),u=u.replace(/\s*\bin (srgb|srgb-linear|oklab|oklch|lab|lch|hsl|hwb|display-p3|xyz\S*)( (shorter|longer|increasing|decreasing) hue)?/,"").trim();let h,f;if(o==="linear"){let T=Math.PI;const x=/(-?[\d.]+)(deg|turn|rad)/.exec(u);if(x)T=Number(x[1])*{deg:Math.PI/180,turn:Math.PI*2,rad:1}[x[2]];else if(u.startsWith("to ")){const[R,w,C,L]=["right","left","top","bottom"].map(F=>u.includes(F)),I=R||w,D=C||L,N=I&&D?Math.atan2(a,n):0;I&&D?T=C?R?N:-N:R?Math.PI-N:Math.PI+N:T=R?Math.PI/2:w?-Math.PI/2:C?0:Math.PI}const[S,E]=[Math.sin(T),-Math.cos(T)];f=Math.abs(n*S)+Math.abs(a*E)||1;const[A,_]=[t+n/2,i+a/2];h=R=>r.createLinearGradient(A-S*f/2,_-E*f/2,A+S*f*(R-.5),_+E*f*(R-.5))}else{const[T,x="50% 50%"]=u.replace(/^from [^ ]+\s*/,"").split(/\s*\bat\s+/),S=w=>({left:"0%",top:"0%",center:"50%",right:"100%",bottom:"100%"})[w]??w,[E,A="50%"]=si(x).map(S),[_,R]=[t+St(E,n),i+St(A,a)];if(o==="conic"){const w=/from (-?[\d.]+)(deg|turn|rad)/.exec(u),C=w?Number(w[1])*{deg:Math.PI/180,turn:Math.PI*2,rad:1}[w[2]]:0;f=360,h=()=>r.createConicGradient(C-Math.PI/2,_,R)}else{const[w,C,L,I]=[_-t,t+n-_,R-i,i+a-R].map(Math.abs),D=/circle/.test(T)||/^[\d.]+px$/.test(T.trim())&&!/ellipse/.test(T);let[N,F]=[0,0];const U=T.includes("closest")?Math.min:Math.max;if(/side/.test(T))[N,F]=D?[U(w,C,L,I),U(w,C,L,I)]:[U(w,C),U(L,I)];else if(/\d/.test(T)){const[H,q=H]=si(T.replace(/circle|ellipse/,""));[N,F]=[St(H,n),St(q,D?n:a)]}else{const[H,q]=[U(w,C),U(L,I)];[N,F]=D?[Math.hypot(H,q),Math.hypot(H,q)]:[H*Math.SQRT2,q*Math.SQRT2]}f=N||1;const Z=F/(N||1);h=H=>Object.assign(r.createRadialGradient(_,R,0,_,R,Math.max(.01,f*H)),{squash:{cy:R,by:Z}})}}const g=[];for(const T of l){const x=si(T),S=x.filter(A=>/^(-?[\d.]+(px|%|deg|turn|rad)|calc\(.*\)|0)$/.test(A)).map(A=>{const _=/(-?[\d.]+)(turn|rad)/.exec(A);return _?Number(_[1])*(_[2]==="turn"?1:1/(Math.PI*2)):St(A.replace("deg","px"),f)/f}),E=x.find(A=>!/^(-?[\d.]+(px|%|deg|turn|rad)|calc\(.*\)|0)$/.test(A));if(E){S.length||g.push({color:E,at:null});for(const A of S)g.push({color:E,at:A})}}if(!g.length)return"transparent";g[0].at??=0,g[g.length-1].at??=1;let v=-1/0;for(const T of g)T.at!==null&&(v=T.at=Math.max(T.at,v));for(let T=1;T<g.length;T++){if(g[T].at!==null)continue;let x=T;for(;g[x].at===null;)x++;const[S,E]=[g[T-1].at,g[x].at];for(let A=T;A<x;A++)g[A].at=S+(E-S)*(A-T+1)/(x-T+1)}let p=g;if(s){const T=p[p.length-1].at-p[0].at;if(T>5e-4){const x=p;p=[];for(let S=Math.floor(-x[0].at/T)-1;S*T<=1+T&&p.length<3e3;S++)for(const E of x)p.push({color:E.color,at:E.at+S*T});p=p.filter((S,E)=>(p[E+1]?.at??1)>=0&&(p[E-1]?.at??0)<=1)}}const m=o==="conic"?1:Math.max(1,p[p.length-1].at),M=h(m);return p.forEach((T,x)=>{let{color:S}=T;if(st(S)){const E=p[x-1]&&!st(p[x-1].color)?p[x-1]:p.slice(x+1).find(A=>!st(A.color));S=E?Mu(E.color):"rgba(0,0,0,0)"}M.addColorStop(Math.min(1,Math.max(0,T.at/m)),S)}),M}const Mu=r=>{const e=/^rgba?\(([\d.]+)[, ]+([\d.]+)[, ]+([\d.]+)/.exec(r);return e?`rgba(${e[1]},${e[2]},${e[3]},0)`:`rgb(from ${r} r g b / 0)`};function hl(r,e,t,i){const n=cl(r,e,t),a=n.squash;if(r.fillStyle=n,!a||Math.abs(a.by-1)<.001)return r.fillRect(i.x,i.y,i.w,i.h);const{cy:s,by:o}=a;o<5e-4||(r.save(),r.beginPath(),r.rect(i.x,i.y,i.w,i.h),r.clip(),r.transform(1,0,0,o,0,s-o*s),r.fillRect(i.x,s+(i.y-s)/o,i.w,i.h/o),r.restore())}function Su(r,e){if(r.turn||r.kind!=="fill"&&r.kind!=="image"||r.w<24||r.h<24||r.r.some(a=>a>0))return r;const t=a=>Math.round(a*e)/e,[i,n]=[t(r.x),t(r.y)];return{...r,x:i,y:n,w:t(r.x+r.w)-i,h:t(r.y+r.h)-n}}function bu(r,e,t,i){const n=Su(e,t),{x:a,y:s,w:o,h:c}=n;switch(n.kind){case"fill":return n.paint.includes("gradient(")?(r.beginPath(),zt(r,n,n.r),r.clip(),ka(r,n,null,n.fit??{size:"auto",position:"0 0",repeat:"repeat"},t,(l,d)=>hl(l,n.paint,d,d))):(r.fillStyle=n.paint,r.beginPath(),zt(r,n,n.r),r.fill());case"shadow":{const{spread:l,inset:d}=n,u=n.blur*2+Math.abs(n.dx)+Math.abs(n.dy)+Math.abs(l)+40,h=Math.ceil(n.w+u*4);r.shadowColor=n.color,r.shadowBlur=n.blur*t;const f=r.getTransform();r.shadowOffsetX=f.a*(n.dx+h)+f.c*n.dy,r.shadowOffsetY=f.b*(n.dx+h)+f.d*n.dy,r.fillStyle="#000";const g=new Path2D,v=_=>n.blur?_:Math.round(_*t)/t,[p,m]=[v(n.x),v(n.y)],[M,T]=[v(n.x+n.w)-p,v(n.y+n.h)-m];zt(g,{x:p,y:m,w:M,h:T},n.r);const x=new Path2D,S=d?-l:l,E={x:p-S-h,y:m-S,w:M+S*2,h:T+S*2};if(E.w<=0||E.h<=0)return;const A=n.r.map(_=>_>0?Math.max(0,_+S):0);return d?(r.clip(g),x.rect(E.x-u,E.y-u,E.w+u*2,E.h+u*2),zt(x,E,A),r.fill(x,"evenodd")):(g.rect(p-u,m-u,M+u*2,T+u*2),r.clip(g,"evenodd"),zt(x,E,A),r.fill(x))}case"ring":{const l=new Path2D;zt(l,n,n.r);const d=n.width;return o>d*2&&c>d*2&&zt(l,{x:a+d,y:s+d,w:o-d*2,h:c-d*2},n.r.map(u=>Math.max(0,u-d))),r.fillStyle=n.color,r.fill(l,"evenodd")}case"sides":{const[l,d,u,h]=n.sides.map(p=>p.width),[f,g]=[a+o,s+c],v=[[[a,s],[f,s],[f-d,s+l],[a+h,s+l]],[[f,s],[f,g],[f-d,g-u],[f-d,s+l]],[[f,g],[a,g],[a+h,g-u],[f-d,g-u]],[[a,g],[a,s],[a+h,s+l],[a+h,g-u]]];n.sides.forEach((p,m)=>{if(p.width){if(p.style==="dashed"||p.style==="dotted"){const M=p.width/2,T=[[a,s+M,f,s+M],[f-M,s,f-M,g],[a,g-M,f,g-M],[a+M,s,a+M,g]][m];return r.strokeStyle=p.color,r.lineWidth=p.width,r.lineCap=p.style==="dotted"&&p.width>1.5?"round":"butt",r.setLineDash(p.style==="dotted"?p.width>1.5?[.01,p.width*2]:[p.width,p.width]:[Math.max(3,p.width*2),Math.max(3,p.width*2)]),r.beginPath(),r.moveTo(T[0],T[1]),r.lineTo(T[2],T[3]),r.stroke()}r.fillStyle=p.color,r.beginPath(),v[m].forEach(([M,T],x)=>x?r.lineTo(M,T):r.moveTo(M,T)),r.fill()}});return}case"image":{const l=n.live?Nh(n.live):i.get(n.src);if(!l||n.live&&!wu(n.live))return;r.beginPath(),zt(r,n,n.r),r.clip();const d=n.live?{w:n.live.videoWidth||n.live.width,h:n.live.videoHeight||n.live.height}:ul(l,n);return ka(r,n,d,n.fit,t,(u,h)=>u.drawImage(l,h.x,h.y,h.w,h.h))}case"text":{if(r.font=n.font,"letterSpacing"in r&&(r.letterSpacing=n.spacing),r.direction=n.rtl?"rtl":"ltr",r.textAlign="left",r.fillStyle=n.over?cl(r,n.paint,n.over):n.paint,n.stroke&&(r.strokeStyle=n.stroke.color,r.lineWidth=n.stroke.width,r.lineJoin="miter",r.miterLimit=4,r.strokeText(n.text,a,n.baseline)),"letterSpacing"in r||n.spacing==="0px")r.fillText(n.text,a,n.baseline);else{let l=a;for(const d of n.text)r.fillText(d,l,n.baseline),l+=r.measureText(d).width+parseFloat(n.spacing)}for(const l of n.lines)r.fillStyle=l.color,r.fillRect(a,l.y,l.w??o,l.h)}}}const ul=(r,e)=>r.naturalWidth?{w:r.naturalWidth,h:r.naturalHeight}:{w:e.w,h:e.h},dl=new WeakMap;function wu(r){let e=dl.get(r);if(e===void 0){const t=document.createElement("canvas");t.width=t.height=1;const i=t.getContext("2d",{willReadFrequently:!0});try{i.drawImage(r,0,0,1,1),i.getImageData(0,0,1,1),e=!0}catch{e=!1}dl.set(r,e)}return e}const Ba="186",Eu=0,pl=1,Tu=2,bn=1,Au=2,Br=3,Wi=0,Ut=1,jt=2,vi=0,zr=1,fl=2,ml=3,gl=4,za=5,Di=100,Ru=101,Cu=102,Lu=103,Pu=104,Du=200,Hr=201,Uu=202,Iu=203,vl=204,lr=205,Nu=206,Fu=207,Ou=208,ku=209,Bu=210,zu=211,Hu=212,Gu=213,Vu=214,Ha=0,Ga=1,Va=2,Gr=3,Wa=4,Xa=5,qa=6,ja=7,_l=0,Wu=1,Xu=2,oi=0,xl=1,yl=2,Ml=3,Sl=4,bl=5,wl=6,El=7,Tl=300,Xi=301,cr=302,Ya=303,$a=304,wn=306,Za=1e3,_i=1001,Ja=1002,bt=1003,qu=1004,En=1005,xt=1006,Ka=1007,xi=1008,Ht=1009,Al=1010,Rl=1011,Vr=1012,Qa=1013,li=1014,ci=1015,hi=1016,es=1017,ts=1018,Wr=1020,Cl=35902,Ll=35899,Pl=1021,Dl=1022,Yt=1023,yi=1026,qi=1027,Ul=1028,is=1029,ji=1030,rs=1031,ns=1033,Tn=33776,An=33777,Rn=33778,Cn=33779,as=35840,ss=35841,os=35842,ls=35843,cs=36196,hs=37492,us=37496,ds=37488,ps=37489,Ln=37490,fs=37491,ms=37808,gs=37809,vs=37810,_s=37811,xs=37812,ys=37813,Ms=37814,Ss=37815,bs=37816,ws=37817,Es=37818,Ts=37819,As=37820,Rs=37821,Cs=36492,Ls=36494,Ps=36495,Ds=36283,Us=36284,Pn=36285,Is=36286,ju=3200,Il=0,Yu=1,Ui="",Gt="srgb",Xr="srgb-linear",Dn="linear",$e="srgb",Ns=7680,$u=7682,Zu=514,Ju=519,Ku=512,Qu=513,ed=514,Fs=515,td=516,id=517,Os=518,rd=519,nd=35044,Un="300 es",ui=2e3,In=2001;function ad(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Nn(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function sd(){const r=Nn("canvas");return r.style.display="block",r}const Nl={};function Fl(...r){const e="THREE."+r.shift();console.log(e,...r)}function Ol(r){const e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Pe(...r){r=Ol(r);const e="THREE."+r.shift();{const t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function Xe(...r){r=Ol(r);const e="THREE."+r.shift();{const t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function hr(...r){const e=r.join(" ");e in Nl||(Nl[e]=!0,Pe(...r))}function od(r,e,t){return new Promise(function(i,n){function a(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}const ld={[Ha]:Ga,[Va]:qa,[Wa]:ja,[Gr]:Xa,[Ga]:Ha,[qa]:Va,[ja]:Wa,[Xa]:Gr};class Yi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const n=i[e];if(n!==void 0){const a=n.indexOf(t);a!==-1&&n.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const n=i.slice(0);for(let a=0,s=n.length;a<s;a++)n[a].call(this,e);e.target=null}}}const Tt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ks=Math.PI/180,Bs=180/Math.PI;function qr(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Tt[r&255]+Tt[r>>8&255]+Tt[r>>16&255]+Tt[r>>24&255]+"-"+Tt[e&255]+Tt[e>>8&255]+"-"+Tt[e>>16&15|64]+Tt[e>>24&255]+"-"+Tt[t&63|128]+Tt[t>>8&255]+"-"+Tt[t>>16&255]+Tt[t>>24&255]+Tt[i&255]+Tt[i>>8&255]+Tt[i>>16&255]+Tt[i>>24&255]).toLowerCase()}function ze(r,e,t){return Math.max(e,Math.min(t,r))}function cd(r,e){return(r%e+e)%e}function zs(r,e,t){return(1-t)*r+t*e}function jr(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:case Uint8ClampedArray:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function It(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}class Ge{static{Ge.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),n=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*n+e.x,this.y=a*n+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ur{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,a,s,o){let c=i[n+0],l=i[n+1],d=i[n+2],u=i[n+3],h=a[s+0],f=a[s+1],g=a[s+2],v=a[s+3];if(u!==v||c!==h||l!==f||d!==g){let p=c*h+l*f+d*g+u*v;p<0&&(h=-h,f=-f,g=-g,v=-v,p=-p);let m=1-o;if(p<.9995){const M=Math.acos(p),T=Math.sin(M);m=Math.sin(m*M)/T,o=Math.sin(o*M)/T,c=c*m+h*o,l=l*m+f*o,d=d*m+g*o,u=u*m+v*o}else{c=c*m+h*o,l=l*m+f*o,d=d*m+g*o,u=u*m+v*o;const M=1/Math.sqrt(c*c+l*l+d*d+u*u);c*=M,l*=M,d*=M,u*=M}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,n,a,s){const o=i[n],c=i[n+1],l=i[n+2],d=i[n+3],u=a[s],h=a[s+1],f=a[s+2],g=a[s+3];return e[t]=o*g+d*u+c*f-l*h,e[t+1]=c*g+d*h+l*u-o*f,e[t+2]=l*g+d*f+o*h-c*u,e[t+3]=d*g-o*u-c*h-l*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,n=e._y,a=e._z,s=e._order,o=Math.cos,c=Math.sin,l=o(i/2),d=o(n/2),u=o(a/2),h=c(i/2),f=c(n/2),g=c(a/2);switch(s){case"XYZ":this._x=h*d*u+l*f*g,this._y=l*f*u-h*d*g,this._z=l*d*g+h*f*u,this._w=l*d*u-h*f*g;break;case"YXZ":this._x=h*d*u+l*f*g,this._y=l*f*u-h*d*g,this._z=l*d*g-h*f*u,this._w=l*d*u+h*f*g;break;case"ZXY":this._x=h*d*u-l*f*g,this._y=l*f*u+h*d*g,this._z=l*d*g+h*f*u,this._w=l*d*u-h*f*g;break;case"ZYX":this._x=h*d*u-l*f*g,this._y=l*f*u+h*d*g,this._z=l*d*g-h*f*u,this._w=l*d*u+h*f*g;break;case"YZX":this._x=h*d*u+l*f*g,this._y=l*f*u+h*d*g,this._z=l*d*g-h*f*u,this._w=l*d*u-h*f*g;break;case"XZY":this._x=h*d*u-l*f*g,this._y=l*f*u-h*d*g,this._z=l*d*g+h*f*u,this._w=l*d*u+h*f*g;break;default:Pe("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],n=t[4],a=t[8],s=t[1],o=t[5],c=t[9],l=t[2],d=t[6],u=t[10],h=i+o+u;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(d-c)*f,this._y=(a-l)*f,this._z=(s-n)*f}else if(i>o&&i>u){const f=2*Math.sqrt(1+i-o-u);this._w=(d-c)/f,this._x=.25*f,this._y=(n+s)/f,this._z=(a+l)/f}else if(o>u){const f=2*Math.sqrt(1+o-i-u);this._w=(a-l)/f,this._x=(n+s)/f,this._y=.25*f,this._z=(c+d)/f}else{const f=2*Math.sqrt(1+u-i-o);this._w=(s-n)/f,this._x=(a+l)/f,this._y=(c+d)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ze(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,n=e._y,a=e._z,s=e._w,o=t._x,c=t._y,l=t._z,d=t._w;return this._x=i*d+s*o+n*l-a*c,this._y=n*d+s*c+a*o-i*l,this._z=a*d+s*l+i*c-n*o,this._w=s*d-i*o-n*c-a*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,a=e._z,s=e._w,o=this.dot(e);o<0&&(i=-i,n=-n,a=-a,s=-s,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),d=Math.sin(l);c=Math.sin(c*l)/d,t=Math.sin(t*l)/d,this._x=this._x*c+i*t,this._y=this._y*c+n*t,this._z=this._z*c+a*t,this._w=this._w*c+s*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+n*t,this._z=this._z*c+a*t,this._w=this._w*c+s*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class X{static{X.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(kl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(kl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,n=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*n,this.y=a[1]*t+a[4]*i+a[7]*n,this.z=a[2]*t+a[5]*i+a[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*n+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*n+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*n+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*n+a[14])*s,this}applyQuaternion(e){const t=this.x,i=this.y,n=this.z,a=e.x,s=e.y,o=e.z,c=e.w,l=2*(s*n-o*i),d=2*(o*t-a*n),u=2*(a*i-s*t);return this.x=t+c*l+s*u-o*d,this.y=i+c*d+o*l-a*u,this.z=n+c*u+a*d-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,n=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n,this.y=a[1]*t+a[5]*i+a[9]*n,this.z=a[2]*t+a[6]*i+a[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this.z=ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this.z=ze(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,n=e.y,a=e.z,s=t.x,o=t.y,c=t.z;return this.x=n*c-a*o,this.y=a*s-i*c,this.z=i*o-n*s,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Hs.copy(this).projectOnVector(e),this.sub(Hs)}reflect(e){return this.sub(Hs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Hs=new X,kl=new ur;class Ie{static{Ie.prototype.isMatrix3=!0}constructor(e,t,i,n,a,s,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,a,s,o,c,l)}set(e,t,i,n,a,s,o,c,l){const d=this.elements;return d[0]=e,d[1]=n,d[2]=o,d[3]=t,d[4]=a,d[5]=c,d[6]=i,d[7]=s,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,a=this.elements,s=i[0],o=i[3],c=i[6],l=i[1],d=i[4],u=i[7],h=i[2],f=i[5],g=i[8],v=n[0],p=n[3],m=n[6],M=n[1],T=n[4],x=n[7],S=n[2],E=n[5],A=n[8];return a[0]=s*v+o*M+c*S,a[3]=s*p+o*T+c*E,a[6]=s*m+o*x+c*A,a[1]=l*v+d*M+u*S,a[4]=l*p+d*T+u*E,a[7]=l*m+d*x+u*A,a[2]=h*v+f*M+g*S,a[5]=h*p+f*T+g*E,a[8]=h*m+f*x+g*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],n=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],d=e[8];return t*s*d-t*o*l-i*a*d+i*o*c+n*a*l-n*s*c}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],d=e[8],u=d*s-o*l,h=o*c-d*a,f=l*a-s*c,g=t*u+i*h+n*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return e[0]=u*v,e[1]=(n*l-d*i)*v,e[2]=(o*i-n*s)*v,e[3]=h*v,e[4]=(d*t-n*c)*v,e[5]=(n*a-o*t)*v,e[6]=f*v,e[7]=(i*c-l*t)*v,e[8]=(s*t-i*a)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,a,s,o){const c=Math.cos(a),l=Math.sin(a);return this.set(i*c,i*l,-i*(c*s+l*o)+s+e,-n*l,n*c,-n*(-l*s+c*o)+o+t,0,0,1),this}scale(e,t){return hr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gs.makeScale(e,t)),this}rotate(e){return hr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gs.makeRotation(-e)),this}translate(e,t){return hr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Gs=new Ie,Bl=new Ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zl=new Ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function hd(){const r={enabled:!0,workingColorSpace:Xr,spaces:{},convert:function(n,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===$e&&(n.r=Mi(n.r),n.g=Mi(n.g),n.b=Mi(n.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(n.applyMatrix3(this.spaces[a].toXYZ),n.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===$e&&(n.r=dr(n.r),n.g=dr(n.g),n.b=dr(n.b))),n},workingToColorSpace:function(n,a){return this.convert(n,this.workingColorSpace,a)},colorSpaceToWorking:function(n,a){return this.convert(n,a,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ui?Dn:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,a=this.workingColorSpace){return n.fromArray(this.spaces[a].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,a,s){return n.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,a){return hr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(n,a)},toWorkingColorSpace:function(n,a){return hr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(n,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[Xr]:{primaries:e,whitePoint:i,transfer:Dn,toXYZ:Bl,fromXYZ:zl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:e,whitePoint:i,transfer:$e,toXYZ:Bl,fromXYZ:zl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}}),r}const He=hd();function Mi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function dr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let pr;class ud{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{pr===void 0&&(pr=Nn("canvas")),pr.width=e.width,pr.height=e.height;const n=pr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=pr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Nn("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const n=i.getImageData(0,0,e.width,e.height),a=n.data;for(let s=0;s<a.length;s++)a[s]=Mi(a[s]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Mi(t[i]/255)*255):t[i]=Mi(t[i]);return{data:t,width:e.width,height:e.height}}else return Pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let dd=0;class Vs{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=qr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let a;if(Array.isArray(n)){a=[];for(let s=0,o=n.length;s<o;s++)n[s].isDataTexture?a.push(Ws(n[s].image)):a.push(Ws(n[s]))}else a=Ws(n);i.url=a}return t||(e.images[this.uuid]=i),i}}function Ws(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?ud.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Pe("Texture: Unable to serialize Texture."),{})}let pd=0;const Xs=new X;class Rt extends Yi{constructor(e=Rt.DEFAULT_IMAGE,t=Rt.DEFAULT_MAPPING,i=_i,n=_i,a=xt,s=xi,o=Yt,c=Ht,l=Rt.DEFAULT_ANISOTROPY,d=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:pd++}),this.uuid=qr(),this.name="",this.source=new Vs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=a,this.minFilter=s,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Xs).x}get height(){return this.source.getSize(Xs).y}get depth(){return this.source.getSize(Xs).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Pe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const n=this[t];if(n===void 0){Pe(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Tl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Za:e.x=e.x-Math.floor(e.x);break;case _i:e.x=e.x<0?0:1;break;case Ja:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Za:e.y=e.y-Math.floor(e.y);break;case _i:e.y=e.y<0?0:1;break;case Ja:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Rt.DEFAULT_IMAGE=null,Rt.DEFAULT_MAPPING=Tl,Rt.DEFAULT_ANISOTROPY=1;class it{static{it.prototype.isVector4=!0}constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*n+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*n+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*n+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,a;const s=e.elements,o=s[0],c=s[4],l=s[8],d=s[1],u=s[5],h=s[9],f=s[2],g=s[6],v=s[10];if(Math.abs(c-d)<.01&&Math.abs(l-f)<.01&&Math.abs(h-g)<.01){if(Math.abs(c+d)<.1&&Math.abs(l+f)<.1&&Math.abs(h+g)<.1&&Math.abs(o+u+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const m=(o+1)/2,M=(u+1)/2,T=(v+1)/2,x=(c+d)/4,S=(l+f)/4,E=(h+g)/4;return m>M&&m>T?m<.01?(i=0,n=.707106781,a=.707106781):(i=Math.sqrt(m),n=x/i,a=S/i):M>T?M<.01?(i=.707106781,n=0,a=.707106781):(n=Math.sqrt(M),i=x/n,a=E/n):T<.01?(i=.707106781,n=.707106781,a=0):(a=Math.sqrt(T),i=S/a,n=E/a),this.set(i,n,a,t),this}let p=Math.sqrt((g-h)*(g-h)+(l-f)*(l-f)+(d-c)*(d-c));return Math.abs(p)<.001&&(p=1),this.x=(g-h)/p,this.y=(l-f)/p,this.z=(d-c)/p,this.w=Math.acos((o+u+v-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this.z=ze(this.z,e.z,t.z),this.w=ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this.z=ze(this.z,e,t),this.w=ze(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class fd extends Yi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t),this.textures=[];const n={width:e,height:t,depth:i.depth},a=new Rt(n),s=i.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,a=this.textures.length;n<a;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const n=Object.assign({},e.textures[t].image);this.textures[t].source=new Vs(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $t extends fd{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Hl extends Rt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=bt,this.minFilter=bt,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class md extends Rt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=bt,this.minFilter=bt,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class ot{static{ot.prototype.isMatrix4=!0}constructor(e,t,i,n,a,s,o,c,l,d,u,h,f,g,v,p){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,a,s,o,c,l,d,u,h,f,g,v,p)}set(e,t,i,n,a,s,o,c,l,d,u,h,f,g,v,p){const m=this.elements;return m[0]=e,m[4]=t,m[8]=i,m[12]=n,m[1]=a,m[5]=s,m[9]=o,m[13]=c,m[2]=l,m[6]=d,m[10]=u,m[14]=h,m[3]=f,m[7]=g,m[11]=v,m[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ot().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,n=1/fr.setFromMatrixColumn(e,0).length(),a=1/fr.setFromMatrixColumn(e,1).length(),s=1/fr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,n=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),c=Math.cos(n),l=Math.sin(n),d=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){const h=s*d,f=s*u,g=o*d,v=o*u;t[0]=c*d,t[4]=-c*u,t[8]=l,t[1]=f+g*l,t[5]=h-v*l,t[9]=-o*c,t[2]=v-h*l,t[6]=g+f*l,t[10]=s*c}else if(e.order==="YXZ"){const h=c*d,f=c*u,g=l*d,v=l*u;t[0]=h+v*o,t[4]=g*o-f,t[8]=s*l,t[1]=s*u,t[5]=s*d,t[9]=-o,t[2]=f*o-g,t[6]=v+h*o,t[10]=s*c}else if(e.order==="ZXY"){const h=c*d,f=c*u,g=l*d,v=l*u;t[0]=h-v*o,t[4]=-s*u,t[8]=g+f*o,t[1]=f+g*o,t[5]=s*d,t[9]=v-h*o,t[2]=-s*l,t[6]=o,t[10]=s*c}else if(e.order==="ZYX"){const h=s*d,f=s*u,g=o*d,v=o*u;t[0]=c*d,t[4]=g*l-f,t[8]=h*l+v,t[1]=c*u,t[5]=v*l+h,t[9]=f*l-g,t[2]=-l,t[6]=o*c,t[10]=s*c}else if(e.order==="YZX"){const h=s*c,f=s*l,g=o*c,v=o*l;t[0]=c*d,t[4]=v-h*u,t[8]=g*u+f,t[1]=u,t[5]=s*d,t[9]=-o*d,t[2]=-l*d,t[6]=f*u+g,t[10]=h-v*u}else if(e.order==="XZY"){const h=s*c,f=s*l,g=o*c,v=o*l;t[0]=c*d,t[4]=-u,t[8]=l*d,t[1]=h*u+v,t[5]=s*d,t[9]=f*u-g,t[2]=g*u-f,t[6]=o*d,t[10]=v*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(gd,e,vd)}lookAt(e,t,i){const n=this.elements;return Ft.subVectors(e,t),Ft.lengthSq()===0&&(Ft.z=1),Ft.normalize(),Ii.crossVectors(i,Ft),Ii.lengthSq()===0&&(Math.abs(i.z)===1?Ft.x+=1e-4:Ft.z+=1e-4,Ft.normalize(),Ii.crossVectors(i,Ft)),Ii.normalize(),Fn.crossVectors(Ft,Ii),n[0]=Ii.x,n[4]=Fn.x,n[8]=Ft.x,n[1]=Ii.y,n[5]=Fn.y,n[9]=Ft.y,n[2]=Ii.z,n[6]=Fn.z,n[10]=Ft.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,a=this.elements,s=i[0],o=i[4],c=i[8],l=i[12],d=i[1],u=i[5],h=i[9],f=i[13],g=i[2],v=i[6],p=i[10],m=i[14],M=i[3],T=i[7],x=i[11],S=i[15],E=n[0],A=n[4],_=n[8],R=n[12],w=n[1],C=n[5],L=n[9],I=n[13],D=n[2],N=n[6],F=n[10],U=n[14],Z=n[3],H=n[7],q=n[11],Q=n[15];return a[0]=s*E+o*w+c*D+l*Z,a[4]=s*A+o*C+c*N+l*H,a[8]=s*_+o*L+c*F+l*q,a[12]=s*R+o*I+c*U+l*Q,a[1]=d*E+u*w+h*D+f*Z,a[5]=d*A+u*C+h*N+f*H,a[9]=d*_+u*L+h*F+f*q,a[13]=d*R+u*I+h*U+f*Q,a[2]=g*E+v*w+p*D+m*Z,a[6]=g*A+v*C+p*N+m*H,a[10]=g*_+v*L+p*F+m*q,a[14]=g*R+v*I+p*U+m*Q,a[3]=M*E+T*w+x*D+S*Z,a[7]=M*A+T*C+x*N+S*H,a[11]=M*_+T*L+x*F+S*q,a[15]=M*R+T*I+x*U+S*Q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],n=e[8],a=e[12],s=e[1],o=e[5],c=e[9],l=e[13],d=e[2],u=e[6],h=e[10],f=e[14],g=e[3],v=e[7],p=e[11],m=e[15],M=c*f-l*h,T=o*f-l*u,x=o*h-c*u,S=s*f-l*d,E=s*h-c*d,A=s*u-o*d;return t*(v*M-p*T+m*x)-i*(g*M-p*S+m*E)+n*(g*T-v*S+m*A)-a*(g*x-v*E+p*A)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],n=e[8],a=e[1],s=e[5],o=e[9],c=e[2],l=e[6],d=e[10];return t*(s*d-o*l)-i*(a*d-o*c)+n*(a*l-s*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],d=e[8],u=e[9],h=e[10],f=e[11],g=e[12],v=e[13],p=e[14],m=e[15],M=t*o-i*s,T=t*c-n*s,x=t*l-a*s,S=i*c-n*o,E=i*l-a*o,A=n*l-a*c,_=d*v-u*g,R=d*p-h*g,w=d*m-f*g,C=u*p-h*v,L=u*m-f*v,I=h*m-f*p,D=M*I-T*L+x*C+S*w-E*R+A*_;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const N=1/D;return e[0]=(o*I-c*L+l*C)*N,e[1]=(n*L-i*I-a*C)*N,e[2]=(v*A-p*E+m*S)*N,e[3]=(h*E-u*A-f*S)*N,e[4]=(c*w-s*I-l*R)*N,e[5]=(t*I-n*w+a*R)*N,e[6]=(p*x-g*A-m*T)*N,e[7]=(d*A-h*x+f*T)*N,e[8]=(s*L-o*w+l*_)*N,e[9]=(i*w-t*L-a*_)*N,e[10]=(g*E-v*x+m*M)*N,e[11]=(u*x-d*E-f*M)*N,e[12]=(o*R-s*C-c*_)*N,e[13]=(t*C-i*R+n*_)*N,e[14]=(v*T-g*S-p*M)*N,e[15]=(d*S-u*T+h*M)*N,this}scale(e){const t=this.elements,i=e.x,n=e.y,a=e.z;return t[0]*=i,t[4]*=n,t[8]*=a,t[1]*=i,t[5]*=n,t[9]*=a,t[2]*=i,t[6]*=n,t[10]*=a,t[3]*=i,t[7]*=n,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),n=Math.sin(t),a=1-i,s=e.x,o=e.y,c=e.z,l=a*s,d=a*o;return this.set(l*s+i,l*o-n*c,l*c+n*o,0,l*o+n*c,d*o+i,d*c-n*s,0,l*c-n*o,d*c+n*s,a*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,a,s){return this.set(1,i,a,0,e,1,s,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){const n=this.elements,a=t._x,s=t._y,o=t._z,c=t._w,l=a+a,d=s+s,u=o+o,h=a*l,f=a*d,g=a*u,v=s*d,p=s*u,m=o*u,M=c*l,T=c*d,x=c*u,S=i.x,E=i.y,A=i.z;return n[0]=(1-(v+m))*S,n[1]=(f+x)*S,n[2]=(g-T)*S,n[3]=0,n[4]=(f-x)*E,n[5]=(1-(h+m))*E,n[6]=(p+M)*E,n[7]=0,n[8]=(g+T)*A,n[9]=(p-M)*A,n[10]=(1-(h+v))*A,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){const n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];const a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let s=fr.set(n[0],n[1],n[2]).length();const o=fr.set(n[4],n[5],n[6]).length(),c=fr.set(n[8],n[9],n[10]).length();a<0&&(s=-s),Zt.copy(this);const l=1/s,d=1/o,u=1/c;return Zt.elements[0]*=l,Zt.elements[1]*=l,Zt.elements[2]*=l,Zt.elements[4]*=d,Zt.elements[5]*=d,Zt.elements[6]*=d,Zt.elements[8]*=u,Zt.elements[9]*=u,Zt.elements[10]*=u,t.setFromRotationMatrix(Zt),i.x=s,i.y=o,i.z=c,this}makePerspective(e,t,i,n,a,s,o=ui,c=!1){const l=this.elements,d=2*a/(t-e),u=2*a/(i-n),h=(t+e)/(t-e),f=(i+n)/(i-n);let g,v;if(c)g=a/(s-a),v=s*a/(s-a);else if(o===ui)g=-(s+a)/(s-a),v=-2*s*a/(s-a);else if(o===In)g=-s/(s-a),v=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,a,s,o=ui,c=!1){const l=this.elements,d=2/(t-e),u=2/(i-n),h=-(t+e)/(t-e),f=-(i+n)/(i-n);let g,v;if(c)g=1/(s-a),v=s/(s-a);else if(o===ui)g=-2/(s-a),v=-(s+a)/(s-a);else if(o===In)g=-1/(s-a),v=-a/(s-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=u,l[9]=0,l[13]=f,l[2]=0,l[6]=0,l[10]=g,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const fr=new X,Zt=new ot,gd=new X(0,0,0),vd=new X(1,1,1),Ii=new X,Fn=new X,Ft=new X,Gl=new ot,Vl=new ur;class ir{constructor(e=0,t=0,i=0,n=ir.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const n=e.elements,a=n[0],s=n[4],o=n[8],c=n[1],l=n[5],d=n[9],u=n[2],h=n[6],f=n[10];switch(t){case"XYZ":this._y=Math.asin(ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,f),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-ze(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-d,f),this._y=0);break;default:Pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Gl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Gl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Vl.setFromEuler(this),this.setFromQuaternion(Vl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ir.DEFAULT_ORDER="XYZ";class Wl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let _d=0;const Xl=new X,mr=new ur,Si=new ot,On=new X,Yr=new X,xd=new X,yd=new ur,ql=new X(1,0,0),jl=new X(0,1,0),Yl=new X(0,0,1),$l={type:"added"},Md={type:"removed"},gr={type:"childadded",child:null},qs={type:"childremoved",child:null};class Nt extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=qr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Nt.DEFAULT_UP.clone();const e=new X,t=new ir,i=new ur,n=new X(1,1,1);function a(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ot},normalMatrix:{value:new Ie}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=Nt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.multiply(mr),this}rotateOnWorldAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.premultiply(mr),this}rotateX(e){return this.rotateOnAxis(ql,e)}rotateY(e){return this.rotateOnAxis(jl,e)}rotateZ(e){return this.rotateOnAxis(Yl,e)}translateOnAxis(e,t){return Xl.copy(e).applyQuaternion(this.quaternion),this.position.add(Xl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(ql,e)}translateY(e){return this.translateOnAxis(jl,e)}translateZ(e){return this.translateOnAxis(Yl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?On.copy(e):On.set(e,t,i);const n=this.parent;this.updateWorldMatrix(!0,!1),Yr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(Yr,On,this.up):Si.lookAt(On,Yr,this.up),this.quaternion.setFromRotationMatrix(Si),n&&(Si.extractRotation(n.matrixWorld),mr.setFromRotationMatrix(Si),this.quaternion.premultiply(mr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent($l),gr.child=e,this.dispatchEvent(gr),gr.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Md),qs.child=e,this.dispatchEvent(qs),qs.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Si.multiply(e.parent.matrixWorld)),e.applyMatrix4(Si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent($l),gr.child=e,this.dispatchEvent(gr),gr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const n=this.children;for(let a=0,s=n.length;a<s;a++)n[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,e,xd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Yr,yd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,n=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*n,a[13]+=i-a[1]*t-a[5]*i-a[9]*n,a[14]+=n-a[2]*t-a[6]*i-a[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const u=c[l];a(e.shapes,u)}else a(e.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(e.materials,this.material[c]));n.material=o}else n.material=a(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];n.animations.push(a(e.animations,c))}}if(t){const o=s(e.geometries),c=s(e.materials),l=s(e.textures),d=s(e.images),u=s(e.shapes),h=s(e.skeletons),f=s(e.animations),g=s(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),d.length>0&&(i.images=d),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=n,i;function s(o){const c=[];for(const l in o){const d=o[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const n=e.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Nt.DEFAULT_UP=new X(0,1,0),Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class $r extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Sd={type:"move"};class js{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new $r,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new $r,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new $r,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,a=null,s=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(const v of e.hand.values()){const p=t.getJointPose(v,i),m=this._getHandJoint(l,v);p!==null&&(m.matrix.fromArray(p.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=p.radius),m.visible=p!==null}const d=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=d.position.distanceTo(u.position),f=.02,g=.005;l.inputState.pinching&&h>f+g?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=f-g&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&a!==null&&(n=a),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Sd)))}return o!==null&&(o.visible=n!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new $r;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const Zl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},kn={h:0,s:0,l:0};function Ys(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class We{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,He.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=He.workingColorSpace){return this.r=e,this.g=t,this.b=i,He.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=He.workingColorSpace){if(e=cd(e,1),t=ze(t,0,1),i=ze(i,0,1),t===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=Ys(s,a,e+1/3),this.g=Ys(s,a,e),this.b=Ys(s,a,e-1/3)}return He.colorSpaceToWorking(this,n),this}setStyle(e,t=Gt){function i(a){a!==void 0&&parseFloat(a)<1&&Pe("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const s=n[1],o=n[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Pe("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=n[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);Pe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){const i=Zl[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Pe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}copyLinearToSRGB(e){return this.r=dr(e.r),this.g=dr(e.g),this.b=dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return He.workingToColorSpace(At.copy(this),e),Math.round(ze(At.r*255,0,255))*65536+Math.round(ze(At.g*255,0,255))*256+Math.round(ze(At.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=He.workingColorSpace){He.workingToColorSpace(At.copy(this),t);const i=At.r,n=At.g,a=At.b,s=Math.max(i,n,a),o=Math.min(i,n,a);let c,l;const d=(o+s)/2;if(o===s)c=0,l=0;else{const u=s-o;switch(l=d<=.5?u/(s+o):u/(2-s-o),s){case i:c=(n-a)/u+(n<a?6:0);break;case n:c=(a-i)/u+2;break;case a:c=(i-n)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=He.workingColorSpace){return He.workingToColorSpace(At.copy(this),t),e.r=At.r,e.g=At.g,e.b=At.b,e}getStyle(e=Gt){He.workingToColorSpace(At.copy(this),e);const t=At.r,i=At.g,n=At.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(Ni),this.setHSL(Ni.h+e,Ni.s+t,Ni.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ni),e.getHSL(kn);const i=zs(Ni.h,kn.h,t),n=zs(Ni.s,kn.s,t),a=zs(Ni.l,kn.l,t);return this.setHSL(i,n,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,n=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*n,this.g=a[1]*t+a[4]*i+a[7]*n,this.b=a[2]*t+a[5]*i+a[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const At=new We;We.NAMES=Zl;class bd extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ir,this.environmentIntensity=1,this.environmentRotation=new ir,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Jt=new X,bi=new X,$s=new X,wi=new X,vr=new X,_r=new X,Jl=new X,Zs=new X,Js=new X,Ks=new X,Qs=new it,eo=new it,to=new it;class ti{constructor(e=new X,t=new X,i=new X){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),Jt.subVectors(e,t),n.cross(Jt);const a=n.lengthSq();return a>0?n.multiplyScalar(1/Math.sqrt(a)):n.set(0,0,0)}static getBarycoord(e,t,i,n,a){Jt.subVectors(n,t),bi.subVectors(i,t),$s.subVectors(e,t);const s=Jt.dot(Jt),o=Jt.dot(bi),c=Jt.dot($s),l=bi.dot(bi),d=bi.dot($s),u=s*l-o*o;if(u===0)return a.set(0,0,0),null;const h=1/u,f=(l*c-o*d)*h,g=(s*d-o*c)*h;return a.set(1-f-g,g,f)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(e,t,i,n,a,s,o,c){return this.getBarycoord(e,t,i,n,wi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,wi.x),c.addScaledVector(s,wi.y),c.addScaledVector(o,wi.z),c)}static getInterpolatedAttribute(e,t,i,n,a,s){return Qs.setScalar(0),eo.setScalar(0),to.setScalar(0),Qs.fromBufferAttribute(e,t),eo.fromBufferAttribute(e,i),to.fromBufferAttribute(e,n),s.setScalar(0),s.addScaledVector(Qs,a.x),s.addScaledVector(eo,a.y),s.addScaledVector(to,a.z),s}static isFrontFacing(e,t,i,n){return Jt.subVectors(i,t),bi.subVectors(e,t),Jt.cross(bi).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jt.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),Jt.cross(bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ti.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ti.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,a){return ti.getInterpolation(e,this.a,this.b,this.c,t,i,n,a)}containsPoint(e){return ti.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ti.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,n=this.b,a=this.c;let s,o;vr.subVectors(n,i),_r.subVectors(a,i),Zs.subVectors(e,i);const c=vr.dot(Zs),l=_r.dot(Zs);if(c<=0&&l<=0)return t.copy(i);Js.subVectors(e,n);const d=vr.dot(Js),u=_r.dot(Js);if(d>=0&&u<=d)return t.copy(n);const h=c*u-d*l;if(h<=0&&c>=0&&d<=0)return s=c/(c-d),t.copy(i).addScaledVector(vr,s);Ks.subVectors(e,a);const f=vr.dot(Ks),g=_r.dot(Ks);if(g>=0&&f<=g)return t.copy(a);const v=f*l-c*g;if(v<=0&&l>=0&&g<=0)return o=l/(l-g),t.copy(i).addScaledVector(_r,o);const p=d*g-f*u;if(p<=0&&u-d>=0&&f-g>=0)return Jl.subVectors(a,n),o=(u-d)/(u-d+(f-g)),t.copy(n).addScaledVector(Jl,o);const m=1/(p+v+h);return s=v*m,o=h*m,t.copy(i).addScaledVector(vr,s).addScaledVector(_r,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Zr{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Kt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Kt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Kt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,Kt):Kt.fromBufferAttribute(a,s),Kt.applyMatrix4(e.matrixWorld),this.expandByPoint(Kt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Bn.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Bn.copy(i.boundingBox)),Bn.applyMatrix4(e.matrixWorld),this.union(Bn)}const n=e.children;for(let a=0,s=n.length;a<s;a++)this.expandByObject(n[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Kt),Kt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Jr),zn.subVectors(this.max,Jr),xr.subVectors(e.a,Jr),yr.subVectors(e.b,Jr),Mr.subVectors(e.c,Jr),Fi.subVectors(yr,xr),Oi.subVectors(Mr,yr),$i.subVectors(xr,Mr);let t=[0,-Fi.z,Fi.y,0,-Oi.z,Oi.y,0,-$i.z,$i.y,Fi.z,0,-Fi.x,Oi.z,0,-Oi.x,$i.z,0,-$i.x,-Fi.y,Fi.x,0,-Oi.y,Oi.x,0,-$i.y,$i.x,0];return!io(t,xr,yr,Mr,zn)||(t=[1,0,0,0,1,0,0,0,1],!io(t,xr,yr,Mr,zn))?!1:(Hn.crossVectors(Fi,Oi),t=[Hn.x,Hn.y,Hn.z],io(t,xr,yr,Mr,zn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ei),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ei=[new X,new X,new X,new X,new X,new X,new X,new X],Kt=new X,Bn=new Zr,xr=new X,yr=new X,Mr=new X,Fi=new X,Oi=new X,$i=new X,Jr=new X,zn=new X,Hn=new X,Zi=new X;function io(r,e,t,i,n){for(let a=0,s=r.length-3;a<=s;a+=3){Zi.fromArray(r,a);const o=n.x*Math.abs(Zi.x)+n.y*Math.abs(Zi.y)+n.z*Math.abs(Zi.z),c=e.dot(Zi),l=t.dot(Zi),d=i.dot(Zi);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}const pt=new X,Gn=new Ge;let wd=0;class nt extends Yi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:wd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=nd,this.updateRanges=[],this.gpuType=ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,a=this.itemSize;n<a;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Gn.fromBufferAttribute(this,t),Gn.applyMatrix3(e),this.setXY(t,Gn.x,Gn.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix3(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix4(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)pt.fromBufferAttribute(this,t),pt.applyNormalMatrix(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)pt.fromBufferAttribute(this,t),pt.transformDirection(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=jr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=It(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=jr(t,this.array)),t}setX(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=jr(t,this.array)),t}setY(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=jr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=jr(t,this.array)),t}setW(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),i=It(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),i=It(i,this.array),n=It(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,a){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),i=It(i,this.array),n=It(n,this.array),a=It(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class Kl extends nt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Ql extends nt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Qt extends nt{constructor(e,t,i){super(new Float32Array(e),t,i)}}const Ed=new Zr,Kr=new X,ro=new X;class Vn{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Ed.setFromPoints(e).getCenter(i);let n=0;for(let a=0,s=e.length;a<s;a++)n=Math.max(n,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Kr.subVectors(e,this.center);const t=Kr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(Kr,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ro.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Kr.copy(e.center).add(ro)),this.expandByPoint(Kr.copy(e.center).sub(ro))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Td=0;const Vt=new ot,no=new Nt,Sr=new X,Ot=new Zr,Qr=new Zr,yt=new X;class Pt extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=qr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(ad(e)?Ql:Kl)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new Ie().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Vt.makeRotationFromQuaternion(e),this.applyMatrix4(Vt),this}rotateX(e){return Vt.makeRotationX(e),this.applyMatrix4(Vt),this}rotateY(e){return Vt.makeRotationY(e),this.applyMatrix4(Vt),this}rotateZ(e){return Vt.makeRotationZ(e),this.applyMatrix4(Vt),this}translate(e,t,i){return Vt.makeTranslation(e,t,i),this.applyMatrix4(Vt),this}scale(e,t,i){return Vt.makeScale(e,t,i),this.applyMatrix4(Vt),this}lookAt(e){return no.lookAt(e),no.updateMatrix(),this.applyMatrix4(no.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sr).negate(),this.translate(Sr.x,Sr.y,Sr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let n=0,a=e.length;n<a;n++){const s=e[n];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Qt(i,3))}else{const i=Math.min(e.length,t.count);for(let n=0;n<i;n++){const a=e[n];t.setXYZ(n,a.x,a.y,a.z||0)}e.length>t.count&&Pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Zr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){const a=t[i];Ot.setFromBufferAttribute(a),this.morphTargetsRelative?(yt.addVectors(this.boundingBox.min,Ot.min),this.boundingBox.expandByPoint(yt),yt.addVectors(this.boundingBox.max,Ot.max),this.boundingBox.expandByPoint(yt)):(this.boundingBox.expandByPoint(Ot.min),this.boundingBox.expandByPoint(Ot.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){const i=this.boundingSphere.center;if(Ot.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){const o=t[a];Qr.setFromBufferAttribute(o),this.morphTargetsRelative?(yt.addVectors(Ot.min,Qr.min),Ot.expandByPoint(yt),yt.addVectors(Ot.max,Qr.max),Ot.expandByPoint(yt)):(Ot.expandByPoint(Qr.min),Ot.expandByPoint(Qr.max))}Ot.getCenter(i);let n=0;for(let a=0,s=e.count;a<s;a++)yt.fromBufferAttribute(e,a),n=Math.max(n,i.distanceToSquared(yt));if(t)for(let a=0,s=t.length;a<s;a++){const o=t[a],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)yt.fromBufferAttribute(o,l),c&&(Sr.fromBufferAttribute(e,l),yt.add(Sr)),n=Math.max(n,i.distanceToSquared(yt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,n=t.normal,a=t.uv;let s=this.getAttribute("tangent");(s===void 0||s.count!==i.count)&&(s=new nt(new Float32Array(4*i.count),4),this.setAttribute("tangent",s));const o=[],c=[];for(let _=0;_<i.count;_++)o[_]=new X,c[_]=new X;const l=new X,d=new X,u=new X,h=new Ge,f=new Ge,g=new Ge,v=new X,p=new X;function m(_,R,w){l.fromBufferAttribute(i,_),d.fromBufferAttribute(i,R),u.fromBufferAttribute(i,w),h.fromBufferAttribute(a,_),f.fromBufferAttribute(a,R),g.fromBufferAttribute(a,w),d.sub(l),u.sub(l),f.sub(h),g.sub(h);const C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(v.copy(d).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(C),p.copy(u).multiplyScalar(f.x).addScaledVector(d,-g.x).multiplyScalar(C),o[_].add(v),o[R].add(v),o[w].add(v),c[_].add(p),c[R].add(p),c[w].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let _=0,R=M.length;_<R;++_){const w=M[_],C=w.start,L=w.count;for(let I=C,D=C+L;I<D;I+=3)m(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const T=new X,x=new X,S=new X,E=new X;function A(_){S.fromBufferAttribute(n,_),E.copy(S);const R=o[_];T.copy(R),T.sub(S.multiplyScalar(S.dot(R))).normalize(),x.crossVectors(E,R);const w=x.dot(c[_])<0?-1:1;s.setXYZW(_,T.x,T.y,T.z,w)}for(let _=0,R=M.length;_<R;++_){const w=M[_],C=w.start,L=w.count;for(let I=C,D=C+L;I<D;I+=3)A(e.getX(I+0)),A(e.getX(I+1)),A(e.getX(I+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new nt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);const n=new X,a=new X,s=new X,o=new X,c=new X,l=new X,d=new X,u=new X;if(e)for(let h=0,f=e.count;h<f;h+=3){const g=e.getX(h+0),v=e.getX(h+1),p=e.getX(h+2);n.fromBufferAttribute(t,g),a.fromBufferAttribute(t,v),s.fromBufferAttribute(t,p),d.subVectors(s,a),u.subVectors(n,a),d.cross(u),o.fromBufferAttribute(i,g),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,p),o.add(d),c.add(d),l.add(d),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(p,l.x,l.y,l.z)}else for(let h=0,f=t.count;h<f;h+=3)n.fromBufferAttribute(t,h+0),a.fromBufferAttribute(t,h+1),s.fromBufferAttribute(t,h+2),d.subVectors(s,a),u.subVectors(n,a),d.cross(u),i.setXYZ(h+0,d.x,d.y,d.z),i.setXYZ(h+1,d.x,d.y,d.z),i.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)yt.fromBufferAttribute(e,t),yt.normalize(),e.setXYZ(t,yt.x,yt.y,yt.z)}toNonIndexed(){function e(o,c){const l=o.array,d=o.itemSize,u=o.normalized,h=new l.constructor(c.length*d);let f=0,g=0;for(let v=0,p=c.length;v<p;v++){o.isInterleavedBufferAttribute?f=c[v]*o.data.stride+o.offset:f=c[v]*d;for(let m=0;m<d;m++)h[g++]=l[f++]}return new nt(h,d,u)}if(this.index===null)return Pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Pt,i=this.index.array,n=this.attributes;for(const o in n){const c=n[o],l=e(c,i);t.setAttribute(o,l)}const a=this.morphAttributes;for(const o in a){const c=[],l=a[o];for(let d=0,u=l.length;d<u;d++){const h=l[d],f=e(h,i);c.push(f)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let o=0,c=s.length;o<c;o++){const l=s[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const n={};let a=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let u=0,h=l.length;u<h;u++){const f=l[u];d.push(f.toJSON(e.data))}d.length>0&&(n[c]=d,a=!0)}a&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const n=e.attributes;for(const l in n){const d=n[l];this.setAttribute(l,d.clone(t))}const a=e.morphAttributes;for(const l in a){const d=[],u=a[l];for(let h=0,f=u.length;h<f;h++)d.push(u[h].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;const s=e.groups;for(let l=0,d=s.length;l<d;l++){const u=s[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ao=new X,Ad=new X,Rd=new Ie;class ki{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const n=ao.subVectors(i,t).cross(Ad.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const n=e.delta(ao),a=this.normal.dot(n);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Rd.getNormalMatrix(e),n=this.coplanarPoint(ao).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Cd=0;class en extends Yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Cd++}),this.uuid=qr(),this.name="",this.type="Material",this.blending=zr,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vl,this.blendDst=lr,this.blendEquation=Di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=Gr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ju,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ns,this.stencilZFail=Ns,this.stencilZPass=Ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Pe(`Material: parameter '${t}' has value of undefined.`);continue}const n=this[t];if(n===void 0){Pe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(a){const s=[];for(const o in a){const c=a[o];delete c.metadata,s.push(c)}return s}if(t){const a=n(e.textures),s=n(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new We().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ki().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ge().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ge().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const n=t.length;i=new Array(n);for(let a=0;a!==n;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Ti=new X,so=new X,Wn=new X,Xn=new X;class ec{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ti)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ti.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ti.copy(this.origin).addScaledVector(this.direction,t),Ti.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){so.copy(e).add(t).multiplyScalar(.5),Wn.copy(t).sub(e).normalize(),Xn.copy(this.origin).sub(so);const a=e.distanceTo(t)*.5,s=-this.direction.dot(Wn),o=Xn.dot(this.direction),c=-Xn.dot(Wn),l=Xn.lengthSq(),d=Math.abs(1-s*s);let u,h,f,g;if(d>0)if(u=s*c-o,h=s*o-c,g=a*d,u>=0)if(h>=-g)if(h<=g){const v=1/d;u*=v,h*=v,f=u*(u+s*h+2*o)+h*(s*u+h+2*c)+l}else h=a,u=Math.max(0,-(s*h+o)),f=-u*u+h*(h+2*c)+l;else h=-a,u=Math.max(0,-(s*h+o)),f=-u*u+h*(h+2*c)+l;else h<=-g?(u=Math.max(0,-(-s*a+o)),h=u>0?-a:Math.min(Math.max(-a,-c),a),f=-u*u+h*(h+2*c)+l):h<=g?(u=0,h=Math.min(Math.max(-a,-c),a),f=h*(h+2*c)+l):(u=Math.max(0,-(s*a+o)),h=u>0?a:Math.min(Math.max(-a,-c),a),f=-u*u+h*(h+2*c)+l);else h=s>0?-a:a,u=Math.max(0,-(s*h+o)),f=-u*u+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(so).addScaledVector(Wn,h),f}intersectSphere(e,t){if(e.radius<0)return null;Ti.subVectors(e.center,this.origin);const i=Ti.dot(this.direction),n=Ti.dot(Ti)-i*i,a=e.radius*e.radius;if(n>a)return null;const s=Math.sqrt(a-n),o=i-s,c=i+s;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,a,s,o,c;const l=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,n=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,n=(e.min.x-h.x)*l),d>=0?(a=(e.min.y-h.y)*d,s=(e.max.y-h.y)*d):(a=(e.max.y-h.y)*d,s=(e.min.y-h.y)*d),i>s||a>n||((a>i||isNaN(i))&&(i=a),(s<n||isNaN(n))&&(n=s),u>=0?(o=(e.min.z-h.z)*u,c=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,c=(e.min.z-h.z)*u),i>c||o>n)||((o>i||i!==i)&&(i=o),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,Ti)!==null}intersectTriangle(e,t,i,n,a){const s=this.origin,o=this.direction,c=o.x,l=o.y,d=o.z,u=e.x-s.x,h=e.y-s.y,f=e.z-s.z,g=t.x-s.x,v=t.y-s.y,p=t.z-s.z,m=i.x-s.x,M=i.y-s.y,T=i.z-s.z,x=Math.abs(c),S=Math.abs(l),E=Math.abs(d);let A,_,R,w,C,L,I,D,N,F,U,Z;if(x>=S&&x>=E?(R=c,L=u,N=g,Z=m,c>=0?(A=l,_=d,w=h,C=f,I=v,D=p,F=M,U=T):(A=d,_=l,w=f,C=h,I=p,D=v,F=T,U=M)):S>=E?(R=l,L=h,N=v,Z=M,l>=0?(A=d,_=c,w=f,C=u,I=p,D=g,F=T,U=m):(A=c,_=d,w=u,C=f,I=g,D=p,F=m,U=T)):(R=d,L=f,N=p,Z=T,d>=0?(A=c,_=l,w=u,C=h,I=g,D=v,F=m,U=M):(A=l,_=c,w=h,C=u,I=v,D=g,F=M,U=m)),R===0)return null;const H=A/R,q=_/R,Q=1/R,Me=w-H*L,pe=C-q*L,Ne=I-H*N,ie=D-q*N,oe=F-H*Z,Y=U-q*Z,K=oe*ie-Y*Ne,me=Me*Y-pe*oe,Ce=Ne*pe-ie*Me;if(n){if(K<0||me<0||Ce<0)return null}else if((K<0||me<0||Ce<0)&&(K>0||me>0||Ce>0))return null;const ge=K+me+Ce;if(ge===0)return null;const Te=Q*(K*L+me*N+Ce*Z);return(ge>0?Te<0:Te>0)?null:this.at(Te/ge,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class tc extends en{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ir,this.combine=_l,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const ic=new ot,Ji=new ec,qn=new Vn,rc=new X,jn=new X,Yn=new X,$n=new X,oo=new X,Zn=new X,nc=new X,Jn=new X;class ei extends Nt{constructor(e=new Pt,t=new tc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){const i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,a=i.length;n<a;n++){const s=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=n}}}}getVertexPosition(e,t){const i=this.geometry,n=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(n,e);const o=this.morphTargetInfluences;if(a&&o){Zn.set(0,0,0);for(let c=0,l=a.length;c<l;c++){const d=o[c],u=a[c];d!==0&&(oo.fromBufferAttribute(u,e),s?Zn.addScaledVector(oo,d):Zn.addScaledVector(oo.sub(t),d))}t.add(Zn)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,n=this.material,a=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),qn.copy(i.boundingSphere),qn.applyMatrix4(a),Ji.copy(e.ray).recast(e.near),!(qn.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(qn,rc)===null||Ji.origin.distanceToSquared(rc)>(e.far-e.near)**2))&&(ic.copy(a).invert(),Ji.copy(e.ray).applyMatrix4(ic),!(i.boundingBox!==null&&Ji.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ji)))}_computeIntersections(e,t,i){let n;const a=this.geometry,s=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,d=a.attributes.uv1,u=a.attributes.normal,h=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(s))for(let g=0,v=h.length;g<v;g++){const p=h[g],m=s[p.materialIndex],M=Math.max(p.start,f.start),T=Math.min(o.count,Math.min(p.start+p.count,f.start+f.count));for(let x=M,S=T;x<S;x+=3){const E=o.getX(x),A=o.getX(x+1),_=o.getX(x+2);n=Kn(this,m,e,i,l,d,u,E,A,_),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=p.materialIndex,t.push(n))}}else{const g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const M=o.getX(p),T=o.getX(p+1),x=o.getX(p+2);n=Kn(this,s,e,i,l,d,u,M,T,x),n&&(n.faceIndex=Math.floor(p/3),t.push(n))}}else if(c!==void 0)if(Array.isArray(s))for(let g=0,v=h.length;g<v;g++){const p=h[g],m=s[p.materialIndex],M=Math.max(p.start,f.start),T=Math.min(c.count,Math.min(p.start+p.count,f.start+f.count));for(let x=M,S=T;x<S;x+=3){const E=x,A=x+1,_=x+2;n=Kn(this,m,e,i,l,d,u,E,A,_),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=p.materialIndex,t.push(n))}}else{const g=Math.max(0,f.start),v=Math.min(c.count,f.start+f.count);for(let p=g,m=v;p<m;p+=3){const M=p,T=p+1,x=p+2;n=Kn(this,s,e,i,l,d,u,M,T,x),n&&(n.faceIndex=Math.floor(p/3),t.push(n))}}}}function Ld(r,e,t,i,n,a,s,o){let c;if(e.side===Ut?c=i.intersectTriangle(s,a,n,!0,o):c=i.intersectTriangle(n,a,s,e.side===Wi,o),c===null)return null;Jn.copy(o),Jn.applyMatrix4(r.matrixWorld);const l=t.ray.origin.distanceTo(Jn);return l<t.near||l>t.far?null:{distance:l,point:Jn.clone(),object:r}}function Kn(r,e,t,i,n,a,s,o,c,l){r.getVertexPosition(o,jn),r.getVertexPosition(c,Yn),r.getVertexPosition(l,$n);const d=Ld(r,e,t,i,jn,Yn,$n,nc);if(d){const u=new X;ti.getBarycoord(nc,jn,Yn,$n,u),n&&(d.uv=ti.getInterpolatedAttribute(n,o,c,l,u,new Ge)),a&&(d.uv1=ti.getInterpolatedAttribute(a,o,c,l,u,new Ge)),s&&(d.normal=ti.getInterpolatedAttribute(s,o,c,l,u,new X),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const h={a:o,b:c,c:l,normal:new X,materialIndex:0};ti.getNormal(jn,Yn,$n,h.normal),d.face=h,d.barycoord=u}return d}class Pd extends Rt{constructor(e=null,t=1,i=1,n,a,s,o,c,l=bt,d=bt,u,h){super(null,s,o,c,l,d,n,a,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ki=new Vn,Dd=new Ge(.5,.5),Qn=new X;class ac{constructor(e=new ki,t=new ki,i=new ki,n=new ki,a=new ki,s=new ki){this.planes=[e,t,i,n,a,s]}set(e,t,i,n,a,s){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(a),o[5].copy(s),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ui,i=!1){const n=this.planes,a=e.elements,s=a[0],o=a[1],c=a[2],l=a[3],d=a[4],u=a[5],h=a[6],f=a[7],g=a[8],v=a[9],p=a[10],m=a[11],M=a[12],T=a[13],x=a[14],S=a[15];if(n[0].setComponents(l-s,f-d,m-g,S-M).normalize(),n[1].setComponents(l+s,f+d,m+g,S+M).normalize(),n[2].setComponents(l+o,f+u,m+v,S+T).normalize(),n[3].setComponents(l-o,f-u,m-v,S-T).normalize(),i)n[4].setComponents(c,h,p,x).normalize(),n[5].setComponents(l-c,f-h,m-p,S-x).normalize();else if(n[4].setComponents(l-c,f-h,m-p,S-x).normalize(),t===ui)n[5].setComponents(l+c,f+h,m+p,S+x).normalize();else if(t===In)n[5].setComponents(c,h,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(e){Ki.center.set(0,0,0);const t=Dd.distanceTo(e.center);return Ki.radius=.7071067811865476+t,Ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(e){const t=this.planes,i=e.center,n=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const n=t[i];if(Qn.x=n.normal.x>0?e.max.x:e.min.x,Qn.y=n.normal.y>0?e.max.y:e.min.y,Qn.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Qn)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Ud extends en{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new We(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const ea=new X,ta=new X,sc=new ot,tn=new ec,ia=new Vn,lo=new X,oc=new X;class Id extends Nt{constructor(e=new Pt,t=new Ud){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let n=1,a=t.count;n<a;n++)ea.fromBufferAttribute(t,n-1),ta.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=ea.distanceTo(ta);e.setAttribute("lineDistance",new Qt(i,1))}else Pe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,n=this.matrixWorld,a=e.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ia.copy(i.boundingSphere),ia.applyMatrix4(n),ia.radius+=a,e.ray.intersectsSphere(ia)===!1)return;sc.copy(n).invert(),tn.copy(e.ray).applyMatrix4(sc);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,d=i.index,u=i.attributes.position;if(d!==null){const h=Math.max(0,s.start),f=Math.min(d.count,s.start+s.count);for(let g=h,v=f-1;g<v;g+=l){const p=d.getX(g),m=d.getX(g+1),M=ra(this,e,tn,c,p,m,g);M&&t.push(M)}if(this.isLineLoop){const g=d.getX(f-1),v=d.getX(h),p=ra(this,e,tn,c,g,v,f-1);p&&t.push(p)}}else{const h=Math.max(0,s.start),f=Math.min(u.count,s.start+s.count);for(let g=h,v=f-1;g<v;g+=l){const p=ra(this,e,tn,c,g,g+1,g);p&&t.push(p)}if(this.isLineLoop){const g=ra(this,e,tn,c,f-1,h,f-1);g&&t.push(g)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){const i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,a=i.length;n<a;n++){const s=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=n}}}}}function ra(r,e,t,i,n,a,s){const o=r.geometry.attributes.position;if(ea.fromBufferAttribute(o,n),ta.fromBufferAttribute(o,a),t.distanceSqToSegment(ea,ta,lo,oc)>i)return;lo.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(lo);if(!(c<e.near||c>e.far))return{distance:c,point:oc.clone().applyMatrix4(r.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:r}}const lc=new X,cc=new X;class Nd extends Id{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let n=0,a=t.count;n<a;n+=2)lc.fromBufferAttribute(t,n),cc.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+lc.distanceTo(cc);e.setAttribute("lineDistance",new Qt(i,1))}else Pe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class hc extends Rt{constructor(e=[],t=Xi,i,n,a,s,o,c,l,d){super(e,t,i,n,a,s,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class uc extends Rt{constructor(e,t,i,n,a,s,o,c,l){super(e,t,i,n,a,s,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class rn extends Rt{constructor(e,t,i=li,n,a,s,o=bt,c=bt,l,d=yi,u=1){if(d!==yi&&d!==qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:u};super(h,n,a,s,o,c,d,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Fd extends rn{constructor(e,t=li,i=Xi,n,a,s=bt,o=bt,c,l=yi){const d={width:e,height:e,depth:1},u=[d,d,d,d,d,d];super(e,e,t,i,n,a,s,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class dc extends Rt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ln extends Pt{constructor(e=1,t=1,i=1,n=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:a,depthSegments:s};const o=this;n=Math.floor(n),a=Math.floor(a),s=Math.floor(s);const c=[],l=[],d=[],u=[];let h=0,f=0;g("z","y","x",-1,-1,i,t,e,s,a,0),g("z","y","x",1,-1,i,t,-e,s,a,1),g("x","z","y",1,1,e,i,t,n,s,2),g("x","z","y",1,-1,e,i,-t,n,s,3),g("x","y","z",1,-1,e,t,i,n,a,4),g("x","y","z",-1,-1,e,t,-i,n,a,5),this.setIndex(c),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(d,3)),this.setAttribute("uv",new Qt(u,2));function g(v,p,m,M,T,x,S,E,A,_,R){const w=x/A,C=S/_,L=x/2,I=S/2,D=E/2,N=A+1,F=_+1;let U=0,Z=0;const H=new X;for(let q=0;q<F;q++){const Q=q*C-I;for(let Me=0;Me<N;Me++){const pe=Me*w-L;H[v]=pe*M,H[p]=Q*T,H[m]=D,l.push(H.x,H.y,H.z),H[v]=0,H[p]=0,H[m]=E>0?1:-1,d.push(H.x,H.y,H.z),u.push(Me/A),u.push(1-q/_),U+=1}}for(let q=0;q<_;q++)for(let Q=0;Q<A;Q++){const Me=h+Q+N*q,pe=h+Q+N*(q+1),Ne=h+(Q+1)+N*(q+1),ie=h+(Q+1)+N*q;c.push(Me,pe,ie),c.push(pe,Ne,ie),Z+=6}o.addGroup(f,Z,R),f+=Z,h+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ln(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class va extends Pt{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};const a=e/2,s=t/2,o=Math.floor(i),c=Math.floor(n),l=o+1,d=c+1,u=e/o,h=t/c,f=[],g=[],v=[],p=[];for(let m=0;m<d;m++){const M=m*h-s;for(let T=0;T<l;T++){const x=T*u-a;g.push(x,-M,0),v.push(0,0,1),p.push(T/o),p.push(1-m/c)}}for(let m=0;m<c;m++)for(let M=0;M<o;M++){const T=M+l*m,x=M+l*(m+1),S=M+1+l*(m+1),E=M+1+l*m;f.push(T,x,E),f.push(x,S,E)}this.setIndex(f),this.setAttribute("position",new Qt(g,3)),this.setAttribute("normal",new Qt(v,3)),this.setAttribute("uv",new Qt(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new va(e.width,e.height,e.widthSegments,e.heightSegments)}}function br(r){const e={};for(const t in r){e[t]={};for(const i in r[t]){const n=r[t][i];if(pc(n))n.isRenderTargetTexture?(Pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone();else if(Array.isArray(n))if(pc(n[0])){const a=[];for(let s=0,o=n.length;s<o;s++)a[s]=n[s].clone();e[t][i]=a}else e[t][i]=n.slice();else e[t][i]=n}}return e}function Lt(r){const e={};for(let t=0;t<r.length;t++){const i=br(r[t]);for(const n in i)e[n]=i[n]}return e}function pc(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function Od(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function fc(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:He.workingColorSpace}const kd={clone:br,merge:Lt};var Bd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,zd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class di extends en{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Bd,this.fragmentShader=zd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=br(e.uniforms),this.uniformsGroups=Od(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const n in this.uniforms){const a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new We().setHex(n.value);break;case"v2":this.uniforms[i].value=new Ge().fromArray(n.value);break;case"v3":this.uniforms[i].value=new X().fromArray(n.value);break;case"v4":this.uniforms[i].value=new it().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Ie().fromArray(n.value);break;case"m4":this.uniforms[i].value=new ot().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class co extends di{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Hd extends en{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=ju,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Gd extends en{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const na=new X,aa=new ur,pi=new X;class mc extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(na,aa,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(na,aa,pi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(na,aa,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(na,aa,pi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Bi=new X,gc=new Ge,vc=new Ge;class Wt extends mc{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Bs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ks*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bs*2*Math.atan(Math.tan(ks*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z)}getViewSize(e,t){return this.getViewBounds(e,gc,vc),t.subVectors(vc,gc)}setViewOffset(e,t,i,n,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ks*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,a=-.5*n;const s=this.view;if(this.view!==null&&this.view.enabled){const c=s.fullWidth,l=s.fullHeight;a+=s.offsetX*n/c,t-=s.offsetY*i/l,n*=s.width/c,i*=s.height/l}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class _c extends mc{constructor(e=-1,t=1,i=1,n=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let a=i-e,s=i+e,o=n+t,c=n-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,s=a+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const wr=-90,Er=1;class Vd extends Nt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Wt(wr,Er,e,t);n.layers=this.layers,this.add(n);const a=new Wt(wr,Er,e,t);a.layers=this.layers,this.add(a);const s=new Wt(wr,Er,e,t);s.layers=this.layers,this.add(s);const o=new Wt(wr,Er,e,t);o.layers=this.layers,this.add(o);const c=new Wt(wr,Er,e,t);c.layers=this.layers,this.add(c);const l=new Wt(wr,Er,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,n,a,s,o,c]=t;for(const l of t)this.remove(l);if(e===ui)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===In)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,s,o,c,l,d]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let p=!1;e.isWebGLRenderer===!0?p=e.state.buffers.depth.getReversed():p=e.reversedDepthBuffer,e.setRenderTarget(i,0,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,2,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,n),p&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(u,h,f),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class Wd extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class _h{static{_h.prototype.isMatrix2=!0}constructor(e,t,i,n){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,n){const a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=n,this}}function xc(r,e,t,i){const n=Xd(i);switch(t){case Pl:return r*e;case Ul:return r*e/n.components*n.byteLength;case is:return r*e/n.components*n.byteLength;case ji:return r*e*2/n.components*n.byteLength;case rs:return r*e*2/n.components*n.byteLength;case Dl:return r*e*3/n.components*n.byteLength;case Yt:return r*e*4/n.components*n.byteLength;case ns:return r*e*4/n.components*n.byteLength;case Tn:case An:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Rn:case Cn:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case ss:case ls:return Math.max(r,16)*Math.max(e,8)/4;case as:case os:return Math.max(r,8)*Math.max(e,8)/2;case cs:case hs:case ds:case ps:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case us:case Ln:case fs:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case ms:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case gs:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case vs:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case _s:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case xs:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case ys:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Ms:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Ss:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case bs:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case ws:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Es:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Ts:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case As:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Rs:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Cs:case Ls:case Ps:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Ds:case Us:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Pn:case Is:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Xd(r){switch(r){case Ht:case Al:return{byteLength:1,components:1};case Vr:case Rl:case hi:return{byteLength:2,components:1};case es:case ts:return{byteLength:2,components:4};case li:case Qa:case ci:return{byteLength:4,components:1};case Cl:case Ll:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ba}})),typeof window<"u"&&(window.__THREE__?Pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ba);function yc(){let r=null,e=!1,t=null,i=null;function n(a,s){i=r.requestAnimationFrame(n),t(a,s)}return{start:function(){e!==!0&&t!==null&&r!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){r=a}}}function qd(r){const e=new WeakMap;function t(o,c){const l=o.array,d=o.usage,u=l.byteLength,h=r.createBuffer();r.bindBuffer(c,h),r.bufferData(c,l,d),o.onUploadCallback();let f;if(l instanceof Float32Array)f=r.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)f=r.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=r.HALF_FLOAT:f=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=r.SHORT;else if(l instanceof Uint32Array)f=r.UNSIGNED_INT;else if(l instanceof Int32Array)f=r.INT;else if(l instanceof Int8Array)f=r.BYTE;else if(l instanceof Uint8Array)f=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){const d=c.array,u=c.updateRanges;if(r.bindBuffer(l,o),u.length===0)r.bufferSubData(l,0,d);else{u.sort((f,g)=>f.start-g.start);let h=0;for(let f=1;f<u.length;f++){const g=u[h],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++h,u[h]=v)}u.length=h+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];r.bufferSubData(l,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(r.deleteBuffer(c.buffer),e.delete(o))}function s(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:n,remove:a,update:s}}var jd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yd=`#ifdef USE_ALPHAHASH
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
#endif`,$d=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Kd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qd=`#ifdef USE_AOMAP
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
#endif`,ep=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tp=`#ifdef USE_BATCHING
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
#endif`,ip=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,rp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,np=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,ap=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,sp=`#ifdef USE_IRIDESCENCE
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
#endif`,op=`#ifdef USE_BUMPMAP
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
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,hp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,up=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,dp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,pp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,fp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,mp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,gp=`#define PI 3.141592653589793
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
} // validated`,vp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,_p=`vec3 transformedNormal = objectNormal;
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
#endif`,xp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Mp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Sp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,bp="gl_FragColor = linearToOutputTexel( gl_FragColor );",wp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ep=`#ifdef USE_ENVMAP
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
#endif`,Tp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,Ap=`#ifdef USE_ENVMAP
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
#endif`,Rp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Cp=`#ifdef USE_ENVMAP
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
#endif`,Lp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Up=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ip=`#ifdef USE_GRADIENTMAP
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
}`,Np=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Fp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,kp=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Bp=`#ifdef USE_ENVMAP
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
#endif`,zp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Hp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Vp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wp=`PhysicalMaterial material;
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
#endif`,Xp=`uniform sampler2D dfgLUT;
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
}`,qp=`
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
#endif`,jp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,$p=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Zp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Jp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,ef=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,tf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,rf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,nf=`#if defined( USE_POINTS_UV )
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
#endif`,af=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,of=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,lf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,cf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hf=`#ifdef USE_MORPHTARGETS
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
#endif`,uf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,df=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,pf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,ff=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,gf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,vf=`#ifdef USE_NORMALMAP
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
#endif`,_f=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,xf=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,yf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Mf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Sf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,bf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,wf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Ef=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Af=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Rf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Cf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Lf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Df=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Uf=`float getShadowMask() {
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
}`,If=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Nf=`#ifdef USE_SKINNING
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
#endif`,Ff=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Of=`#ifdef USE_SKINNING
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
#endif`,kf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,zf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Hf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Gf=`#ifdef USE_TRANSMISSION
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
#endif`,Vf=`#ifdef USE_TRANSMISSION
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
#endif`,Wf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,jf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Yf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,$f=`uniform sampler2D t2D;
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
}`,Zf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Jf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Kf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Qf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,em=`#include <common>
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
}`,tm=`#if DEPTH_PACKING == 3200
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
}`,im=`#define DISTANCE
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
}`,rm=`#define DISTANCE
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
}`,nm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,am=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sm=`uniform float scale;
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
}`,om=`uniform vec3 diffuse;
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
}`,lm=`#include <common>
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
}`,cm=`uniform vec3 diffuse;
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
}`,hm=`#define LAMBERT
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
}`,um=`#define LAMBERT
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
}`,dm=`#define MATCAP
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
}`,pm=`#define MATCAP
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
}`,fm=`#define NORMAL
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
}`,mm=`#define NORMAL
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
}`,gm=`#define PHONG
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
}`,vm=`#define PHONG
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
}`,_m=`#define STANDARD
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
}`,xm=`#define STANDARD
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
}`,ym=`#define TOON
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
}`,Mm=`#define TOON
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
}`,Sm=`uniform float size;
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
}`,bm=`uniform vec3 diffuse;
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
}`,wm=`#include <common>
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
}`,Em=`uniform vec3 color;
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
}`,Tm=`uniform float rotation;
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
}`,Am=`uniform vec3 diffuse;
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
}`,ke={alphahash_fragment:jd,alphahash_pars_fragment:Yd,alphamap_fragment:$d,alphamap_pars_fragment:Zd,alphatest_fragment:Jd,alphatest_pars_fragment:Kd,aomap_fragment:Qd,aomap_pars_fragment:ep,batching_pars_vertex:tp,batching_vertex:ip,begin_vertex:rp,beginnormal_vertex:np,bsdfs:ap,iridescence_fragment:sp,bumpmap_pars_fragment:op,clipping_planes_fragment:lp,clipping_planes_pars_fragment:cp,clipping_planes_pars_vertex:hp,clipping_planes_vertex:up,color_fragment:dp,color_pars_fragment:pp,color_pars_vertex:fp,color_vertex:mp,common:gp,cube_uv_reflection_fragment:vp,defaultnormal_vertex:_p,displacementmap_pars_vertex:xp,displacementmap_vertex:yp,emissivemap_fragment:Mp,emissivemap_pars_fragment:Sp,colorspace_fragment:bp,colorspace_pars_fragment:wp,envmap_fragment:Ep,envmap_common_pars_fragment:Tp,envmap_pars_fragment:Ap,envmap_pars_vertex:Rp,envmap_physical_pars_fragment:Bp,envmap_vertex:Cp,fog_vertex:Lp,fog_pars_vertex:Pp,fog_fragment:Dp,fog_pars_fragment:Up,gradientmap_pars_fragment:Ip,lightmap_pars_fragment:Np,lights_lambert_fragment:Fp,lights_lambert_pars_fragment:Op,lights_pars_begin:kp,lights_toon_fragment:zp,lights_toon_pars_fragment:Hp,lights_phong_fragment:Gp,lights_phong_pars_fragment:Vp,lights_physical_fragment:Wp,lights_physical_pars_fragment:Xp,lights_fragment_begin:qp,lights_fragment_maps:jp,lights_fragment_end:Yp,lightprobes_pars_fragment:$p,logdepthbuf_fragment:Zp,logdepthbuf_pars_fragment:Jp,logdepthbuf_pars_vertex:Kp,logdepthbuf_vertex:Qp,map_fragment:ef,map_pars_fragment:tf,map_particle_fragment:rf,map_particle_pars_fragment:nf,metalnessmap_fragment:af,metalnessmap_pars_fragment:sf,morphinstance_vertex:of,morphcolor_vertex:lf,morphnormal_vertex:cf,morphtarget_pars_vertex:hf,morphtarget_vertex:uf,normal_fragment_begin:df,normal_fragment_maps:pf,normal_pars_fragment:ff,normal_pars_vertex:mf,normal_vertex:gf,normalmap_pars_fragment:vf,clearcoat_normal_fragment_begin:_f,clearcoat_normal_fragment_maps:xf,clearcoat_pars_fragment:yf,iridescence_pars_fragment:Mf,opaque_fragment:Sf,packing:bf,premultiplied_alpha_fragment:wf,project_vertex:Ef,dithering_fragment:Tf,dithering_pars_fragment:Af,roughnessmap_fragment:Rf,roughnessmap_pars_fragment:Cf,shadowmap_pars_fragment:Lf,shadowmap_pars_vertex:Pf,shadowmap_vertex:Df,shadowmask_pars_fragment:Uf,skinbase_vertex:If,skinning_pars_vertex:Nf,skinning_vertex:Ff,skinnormal_vertex:Of,specularmap_fragment:kf,specularmap_pars_fragment:Bf,tonemapping_fragment:zf,tonemapping_pars_fragment:Hf,transmission_fragment:Gf,transmission_pars_fragment:Vf,uv_pars_fragment:Wf,uv_pars_vertex:Xf,uv_vertex:qf,worldpos_vertex:jf,background_vert:Yf,background_frag:$f,backgroundCube_vert:Zf,backgroundCube_frag:Jf,cube_vert:Kf,cube_frag:Qf,depth_vert:em,depth_frag:tm,distance_vert:im,distance_frag:rm,equirect_vert:nm,equirect_frag:am,linedashed_vert:sm,linedashed_frag:om,meshbasic_vert:lm,meshbasic_frag:cm,meshlambert_vert:hm,meshlambert_frag:um,meshmatcap_vert:dm,meshmatcap_frag:pm,meshnormal_vert:fm,meshnormal_frag:mm,meshphong_vert:gm,meshphong_frag:vm,meshphysical_vert:_m,meshphysical_frag:xm,meshtoon_vert:ym,meshtoon_frag:Mm,points_vert:Sm,points_frag:bm,shadow_vert:wm,shadow_frag:Em,sprite_vert:Tm,sprite_frag:Am},ue={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ie}},envmap:{envMap:{value:null},envMapRotation:{value:new Ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ie},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new X},probesMax:{value:new X},probesResolution:{value:new X}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0},uvTransform:{value:new Ie}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}}},fi={basic:{uniforms:Lt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:Lt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new We(0)},envMapIntensity:{value:1}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:Lt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:Lt([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:Lt([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new We(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:Lt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:Lt([ue.points,ue.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:Lt([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:Lt([ue.common,ue.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:Lt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:Lt([ue.sprite,ue.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ie}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distance:{uniforms:Lt([ue.common,ue.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distance_vert,fragmentShader:ke.distance_frag},shadow:{uniforms:Lt([ue.lights,ue.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};fi.physical={uniforms:Lt([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ie},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ie},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ie},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ie},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ie},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ie}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};const sa={r:0,b:0,g:0},Rm=new ot,Mc=new Ie;Mc.set(-1,0,0,0,1,0,0,0,1);function Cm(r,e,t,i,n,a){const s=new We(0);let o=n===!0?0:1,c,l,d=null,u=0,h=null;function f(M){let T=M.isScene===!0?M.background:null;if(T&&T.isTexture){const x=M.backgroundBlurriness>0;T=e.get(T,x)}return T}function g(M){let T=!1;const x=f(M);x===null?p(s,o):x&&x.isColor&&(p(x,1),T=!0);const S=r.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(r.autoClear||T)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function v(M,T){const x=f(T);x&&(x.isCubeTexture||x.mapping===wn)?(l===void 0&&(l=new ei(new ln(1,1,1),new di({name:"BackgroundCubeMaterial",uniforms:br(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:Ut,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=T.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Rm.makeRotationFromEuler(T.backgroundRotation)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(Mc),l.material.toneMapped=He.getTransfer(x.colorSpace)!==$e,(d!==x||u!==x.version||h!==r.toneMapping)&&(l.material.needsUpdate=!0,d=x,u=x.version,h=r.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new ei(new va(2,2),new di({name:"BackgroundMaterial",uniforms:br(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=T.backgroundIntensity,c.material.toneMapped=He.getTransfer(x.colorSpace)!==$e,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||u!==x.version||h!==r.toneMapping)&&(c.material.needsUpdate=!0,d=x,u=x.version,h=r.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,T){M.getRGB(sa,fc(r)),t.buffers.color.setClear(sa.r,sa.g,sa.b,T,a)}function m(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return s},setClearColor:function(M,T=1){s.set(M),o=T,p(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,p(s,o)},render:g,addToRenderList:v,dispose:m}}function Lm(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=h(null);let a=n,s=!1;function o(C,L,I,D,N){let F=!1;const U=u(C,D,I,L);a!==U&&(a=U,l(a.object)),F=f(C,D,I,N),F&&g(C,D,I,N),N!==null&&e.update(N,r.ELEMENT_ARRAY_BUFFER),(F||s)&&(s=!1,x(C,L,I,D),N!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return r.createVertexArray()}function l(C){return r.bindVertexArray(C)}function d(C){return r.deleteVertexArray(C)}function u(C,L,I,D){const N=D.wireframe===!0;let F=i[L.id];F===void 0&&(F={},i[L.id]=F);const U=C.isInstancedMesh===!0?C.id:0;let Z=F[U];Z===void 0&&(Z={},F[U]=Z);let H=Z[I.id];H===void 0&&(H={},Z[I.id]=H);let q=H[N];return q===void 0&&(q=h(c()),H[N]=q),q}function h(C){const L=[],I=[],D=[];for(let N=0;N<t;N++)L[N]=0,I[N]=0,D[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:I,attributeDivisors:D,object:C,attributes:{},index:null}}function f(C,L,I,D){const N=a.attributes,F=L.attributes;let U=0;const Z=I.getAttributes();for(const H in Z)if(Z[H].location>=0){const q=N[H];let Q=F[H];if(Q===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(Q=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(Q=C.instanceColor)),q===void 0||q.attribute!==Q||Q&&q.data!==Q.data)return!0;U++}return a.attributesNum!==U||a.index!==D}function g(C,L,I,D){const N={},F=L.attributes;let U=0;const Z=I.getAttributes();for(const H in Z)if(Z[H].location>=0){let q=F[H];q===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(q=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(q=C.instanceColor));const Q={};Q.attribute=q,q&&q.data&&(Q.data=q.data),N[H]=Q,U++}a.attributes=N,a.attributesNum=U,a.index=D}function v(){const C=a.newAttributes;for(let L=0,I=C.length;L<I;L++)C[L]=0}function p(C){m(C,0)}function m(C,L){const I=a.newAttributes,D=a.enabledAttributes,N=a.attributeDivisors;I[C]=1,D[C]===0&&(r.enableVertexAttribArray(C),D[C]=1),N[C]!==L&&(r.vertexAttribDivisor(C,L),N[C]=L)}function M(){const C=a.newAttributes,L=a.enabledAttributes;for(let I=0,D=L.length;I<D;I++)L[I]!==C[I]&&(r.disableVertexAttribArray(I),L[I]=0)}function T(C,L,I,D,N,F,U){U===!0?r.vertexAttribIPointer(C,L,I,N,F):r.vertexAttribPointer(C,L,I,D,N,F)}function x(C,L,I,D){v();const N=D.attributes,F=I.getAttributes(),U=L.defaultAttributeValues;for(const Z in F){const H=F[Z];if(H.location>=0){let q=N[Z];if(q===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&(q=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&(q=C.instanceColor)),q!==void 0){const Q=q.normalized,Me=q.itemSize,pe=e.get(q);if(pe===void 0)continue;const Ne=pe.buffer,ie=pe.type,oe=pe.bytesPerElement,Y=ie===r.INT||ie===r.UNSIGNED_INT||q.gpuType===Qa;if(q.isInterleavedBufferAttribute){const K=q.data,me=K.stride,Ce=q.offset;if(K.isInstancedInterleavedBuffer){for(let ge=0;ge<H.locationSize;ge++)m(H.location+ge,K.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ge=0;ge<H.locationSize;ge++)p(H.location+ge);r.bindBuffer(r.ARRAY_BUFFER,Ne);for(let ge=0;ge<H.locationSize;ge++)T(H.location+ge,Me/H.locationSize,ie,Q,me*oe,(Ce+Me/H.locationSize*ge)*oe,Y)}else{if(q.isInstancedBufferAttribute){for(let K=0;K<H.locationSize;K++)m(H.location+K,q.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let K=0;K<H.locationSize;K++)p(H.location+K);r.bindBuffer(r.ARRAY_BUFFER,Ne);for(let K=0;K<H.locationSize;K++)T(H.location+K,Me/H.locationSize,ie,Q,Me*oe,Me/H.locationSize*K*oe,Y)}}else if(U!==void 0){const Q=U[Z];if(Q!==void 0)switch(Q.length){case 2:r.vertexAttrib2fv(H.location,Q);break;case 3:r.vertexAttrib3fv(H.location,Q);break;case 4:r.vertexAttrib4fv(H.location,Q);break;default:r.vertexAttrib1fv(H.location,Q)}}}}M()}function S(){R();for(const C in i){const L=i[C];for(const I in L){const D=L[I];for(const N in D){const F=D[N];for(const U in F)d(F[U].object),delete F[U];delete D[N]}}delete i[C]}}function E(C){if(i[C.id]===void 0)return;const L=i[C.id];for(const I in L){const D=L[I];for(const N in D){const F=D[N];for(const U in F)d(F[U].object),delete F[U];delete D[N]}}delete i[C.id]}function A(C){for(const L in i){const I=i[L];for(const D in I){const N=I[D];if(N[C.id]===void 0)continue;const F=N[C.id];for(const U in F)d(F[U].object),delete F[U];delete N[C.id]}}}function _(C){for(const L in i){const I=i[L],D=C.isInstancedMesh===!0?C.id:0,N=I[D];if(N!==void 0){for(const F in N){const U=N[F];for(const Z in U)d(U[Z].object),delete U[Z];delete N[F]}delete I[D],Object.keys(I).length===0&&delete i[L]}}}function R(){w(),s=!0,a!==n&&(a=n,l(a.object))}function w(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:R,resetDefaultState:w,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfObject:_,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:p,disableUnusedAttributes:M}}function Pm(r,e,t){let i;function n(c){i=c}function a(c,l){r.drawArrays(i,c,l),t.update(l,i,1)}function s(c,l,d){d!==0&&(r.drawArraysInstanced(i,c,l,d),t.update(l,i,d))}function o(c,l,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,d);let u=0;for(let h=0;h<d;h++)u+=l[h];t.update(u,i,1)}this.setMode=n,this.render=a,this.renderInstances=s,this.renderMultiDraw=o}function Dm(r,e,t,i){let n;function a(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(A){return!(A!==Yt&&i.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const _=A===hi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Ht&&A!==ci&&!_&&i.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function c(A){if(A==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const d=c(l);d!==l&&(Pe("WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const u=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&h===!1&&Pe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const f=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),g=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_TEXTURE_SIZE),p=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),m=r.getParameter(r.MAX_VERTEX_ATTRIBS),M=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),T=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),S=r.getParameter(r.MAX_SAMPLES),E=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:s,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:m,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:x,maxSamples:S,samples:E}}function Um(r){const e=this;let t=null,i=0,n=!1,a=!1;const s=new ki,o=new Ie,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const f=u.length!==0||h||i!==0||n;return n=h,i=u.length,f},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,h){t=d(u,h,0)},this.setState=function(u,h,f){const g=u.clippingPlanes,v=u.clipIntersection,p=u.clipShadows,m=r.get(u);if(!n||g===null||g.length===0||a&&!p)a?d(null):l();else{const M=a?0:i,T=M*4;let x=m.clippingState||null;c.value=x,x=d(g,h,T,f);for(let S=0;S!==T;++S)x[S]=t[S];m.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(u,h,f,g){const v=u!==null?u.length:0;let p=null;if(v!==0){if(p=c.value,g!==!0||p===null){const m=f+v*4,M=h.matrixWorldInverse;o.getNormalMatrix(M),(p===null||p.length<m)&&(p=new Float32Array(m));for(let T=0,x=f;T!==v;++T,x+=4)s.copy(u[T]).applyMatrix4(M,o),s.normal.toArray(p,x),p[x+3]=s.constant}c.value=p,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}const Tr=4,Im=6,Nm=20,Fm=256,nn=new _c,Sc=new We;let ho=null,uo=0,po=0,fo=!1;const Om=new X,Qi=new X;class bc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,n=100,a={}){const{size:s=256,position:o=Om}=a;ho=this._renderer.getRenderTarget(),uo=this._renderer.getActiveCubeFace(),po=this._renderer.getActiveMipmapLevel(),fo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,n,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ec(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(ho,uo,po),this._renderer.xr.enabled=fo,e.scissorTest=!1,Ar(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Xi||e.mapping===cr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ho=this._renderer.getRenderTarget(),uo=this._renderer.getActiveCubeFace(),po=this._renderer.getActiveMipmapLevel(),fo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:xt,minFilter:xt,generateMipmaps:!1,type:hi,format:Yt,colorSpace:Xr,depthBuffer:!1},n=wc(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=wc(e,t,i);const{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=km(a)),this._blurMaterial=zm(a,e,t),this._ggxMaterial=Bm(a,e,t)}return n}_compileMaterial(e){const t=new ei(new Pt,e);this._renderer.compile(t,nn)}_sceneToCubeUV(e,t,i,n,a){const s=new Wt(90,1,t,i),o=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],l=this._renderer,d=l.autoClear,u=l.toneMapping;l.getClearColor(Sc),l.toneMapping=oi,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(n),l.clearDepth(),l.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ei(new ln,new tc({name:"PMREM.Background",side:Ut,depthWrite:!1,depthTest:!1})));const h=this._backgroundBox,f=h.material;let g=!1;const v=e.background;v?v.isColor&&(f.color.copy(v),e.background=null,g=!0):(f.color.copy(Sc),g=!0);for(let p=0;p<6;p++){const m=p%3;m===0?(s.up.set(0,o[p],0),s.position.set(a.x,a.y,a.z),s.lookAt(a.x+c[p],a.y,a.z)):m===1?(s.up.set(0,0,o[p]),s.position.set(a.x,a.y,a.z),s.lookAt(a.x,a.y+c[p],a.z)):(s.up.set(0,o[p],0),s.position.set(a.x,a.y,a.z),s.lookAt(a.x,a.y,a.z+c[p]));const M=this._cubeSize;Ar(n,m*M,p>2?M:0,M,M),l.setRenderTarget(n),g&&l.render(h,s),l.render(e,s)}l.toneMapping=u,l.autoClear=d,e.background=v}_textureToCubeUV(e,t){const i=this._renderer,n=e.mapping===Xi||e.mapping===cr;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ec());const a=n?this._cubemapMaterial:this._equirectMaterial,s=this._lodMeshes[0];s.material=a;const o=a.uniforms;o.envMap.value=e;const c=this._cubeSize;Ar(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(s,nn)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const n=this._lodMeshes.length;for(let a=1;a<n;a++)this._applyGGXFilter(e,a-1,a);t.autoClear=i}_applyGGXFilter(e,t,i){const n=this._renderer,a=this._pingPongRenderTarget,s=this._ggxMaterial,o=this._lodMeshes[i];o.material=s;const c=s.uniforms,l=i/(this._lodMeshes.length-1),d=t/(this._lodMeshes.length-1),u=Math.sqrt(l*l-d*d),h=l*1.25,f=u*h,{_lodMax:g}=this,v=this._sizeLods[i],p=3*v*(i>g-Tr?i-g+Tr:0),m=4*(this._cubeSize-v);c.envMap.value=e.texture,c.roughness.value=f,c.mipInt.value=g-t,Ar(a,p,m,3*v,2*v),n.setRenderTarget(a),n.render(o,nn),c.envMap.value=a.texture,c.roughness.value=0,c.mipInt.value=g-i,Ar(e,p,m,3*v,2*v),n.setRenderTarget(e),n.render(o,nn)}_blur(e,t,i,n){const a=this._pingPongRenderTarget,s=Math.min(n,Math.PI)/Math.SQRT2;this._blurPass(e,a,t,i,s),this._blurPass(a,e,i,i,s)}_blurPass(e,t,i,n,a){const s=this._renderer,o=this._blurMaterial,c=this._lodMeshes[n];c.material=o;const l=o.uniforms;l.envMap.value=e.texture,l.sigma.value=a,l.mipInt.value=this._lodMax-i;const d=this._sizeLods[n],u=3*d*(n>this._lodMax-Tr?n-this._lodMax+Tr:0),h=4*(this._cubeSize-d);Ar(t,u,h,3*d,2*d),s.setRenderTarget(t),s.render(c,nn)}}function km(r){const e=[],t=[];let i=r;const n=r-Tr+1+Im;for(let a=0;a<n;a++){const s=Math.pow(2,i);e.push(s);const o=1/(s-2),c=-o,l=1+o,d=[c,c,l,c,l,l,c,c,l,l,c,l],u=6,h=6,f=3,g=new Float32Array(f*h*u),v=new Float32Array(f*h*u);for(let m=0;m<u;m++){const M=m%3*2/3-1,T=m>2?0:-1,x=[M,T,0,M+2/3,T,0,M+2/3,T+1,0,M,T,0,M+2/3,T+1,0,M,T+1,0];g.set(x,f*h*m);for(let S=0;S<h;S++){const E=d[S*2]*2-1,A=d[S*2+1]*2-1;m===0?Qi.set(1,A,E):m===1?Qi.set(-E,1,-A):m===2?Qi.set(-E,A,1):m===3?Qi.set(-1,A,-E):m===4?Qi.set(-E,-1,A):Qi.set(E,A,-1),Qi.toArray(v,(m*h+S)*f)}}const p=new Pt;p.setAttribute("position",new nt(g,f)),p.setAttribute("outputDirection",new nt(v,f)),t.push(new ei(p,null)),i>Tr&&i--}return{lodMeshes:t,sizeLods:e}}function wc(r,e,t){const i=new $t(r,e,t);return i.texture.mapping=wn,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ar(r,e,t,i,n){r.viewport.set(e,t,i,n),r.scissor.set(e,t,i,n)}function Bm(r,e,t){return new di({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Fm,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:oa(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function zm(r,e,t){return new di({name:"SphericalGaussianBlur",defines:{SAMPLES:Nm,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:oa(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Ec(){return new di({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:oa(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Tc(){return new di({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:oa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function oa(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class Ac extends $t{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new hc(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new ln(5,5,5),a=new di({name:"CubemapFromEquirect",uniforms:br(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ut,blending:vi});a.uniforms.tEquirect.value=t;const s=new ei(n,a),o=t.minFilter;return t.minFilter===xi&&(t.minFilter=xt),new Vd(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){const a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,n);e.setRenderTarget(a)}}function Hm(r){let e=new WeakMap,t=new WeakMap,i=null;function n(h,f=!1){return h==null?null:f?s(h):a(h)}function a(h){if(h&&h.isTexture){const f=h.mapping;if(f===Ya||f===$a)if(e.has(h)){const g=e.get(h).texture;return o(g,h.mapping)}else{const g=h.image;if(g&&g.height>0){const v=new Ac(g.height);return v.fromEquirectangularTexture(r,h),e.set(h,v),h.addEventListener("dispose",l),o(v.texture,h.mapping)}else return null}}return h}function s(h){if(h&&h.isTexture){const f=h.mapping,g=f===Ya||f===$a,v=f===Xi||f===cr;if(g||v){let p=t.get(h);const m=p!==void 0?p.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==m)return i===null&&(i=new bc(r)),p=g?i.fromEquirectangular(h,p):i.fromCubemap(h,p),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),p.texture;if(p!==void 0)return p.texture;{const M=h.image;return g&&M&&M.height>0||v&&M&&c(M)?(i===null&&(i=new bc(r)),p=g?i.fromEquirectangular(h):i.fromCubemap(h),p.texture.pmremVersion=h.pmremVersion,t.set(h,p),h.addEventListener("dispose",d),p.texture):null}}}return h}function o(h,f){return f===Ya?h.mapping=Xi:f===$a&&(h.mapping=cr),h}function c(h){let f=0;const g=6;for(let v=0;v<g;v++)h[v]!==void 0&&f++;return f===g}function l(h){const f=h.target;f.removeEventListener("dispose",l);const g=e.get(f);g!==void 0&&(e.delete(f),g.dispose())}function d(h){const f=h.target;f.removeEventListener("dispose",d);const g=t.get(f);g!==void 0&&(t.delete(f),g.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function Gm(r){const e={};function t(i){if(e[i]!==void 0)return e[i];const n=r.getExtension(i);return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const n=t(i);return n===null&&hr("WebGLRenderer: "+i+" extension not supported."),n}}}function Vm(r,e,t,i){const n={},a=new WeakMap;function s(u){const h=u.target;h.index!==null&&e.remove(h.index);for(const g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",s),delete n[h.id];const f=a.get(h);f&&(e.remove(f),a.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(u,h){return n[h.id]===!0||(h.addEventListener("dispose",s),n[h.id]=!0,t.memory.geometries++),h}function c(u){const h=u.attributes;for(const f in h)e.update(h[f],r.ARRAY_BUFFER)}function l(u){const h=[],f=u.index,g=u.attributes.position;let v=0;if(g===void 0)return;if(f!==null){const M=f.array;v=f.version;for(let T=0,x=M.length;T<x;T+=3){const S=M[T+0],E=M[T+1],A=M[T+2];h.push(S,E,E,A,A,S)}}else{const M=g.array;v=g.version;for(let T=0,x=M.length/3-1;T<x;T+=3){const S=T+0,E=T+1,A=T+2;h.push(S,E,E,A,A,S)}}const p=new(g.count>=65535?Ql:Kl)(h,1);p.version=v;const m=a.get(u);m&&e.remove(m),a.set(u,p)}function d(u){const h=a.get(u);if(h){const f=u.index;f!==null&&h.version<f.version&&l(u)}else l(u);return a.get(u)}return{get:o,update:c,getWireframeAttribute:d}}function Wm(r,e,t){let i;function n(u){i=u}let a,s;function o(u){a=u.type,s=u.bytesPerElement}function c(u,h){r.drawElements(i,h,a,u*s),t.update(h,i,1)}function l(u,h,f){f!==0&&(r.drawElementsInstanced(i,h,a,u*s,f),t.update(h,i,f))}function d(u,h,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,a,u,0,f);let g=0;for(let v=0;v<f;v++)g+=h[v];t.update(g,i,1)}this.setMode=n,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d}function Xm(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,s,o){switch(t.calls++,s){case r.TRIANGLES:t.triangles+=o*(a/3);break;case r.LINES:t.lines+=o*(a/2);break;case r.LINE_STRIP:t.lines+=o*(a-1);break;case r.LINE_LOOP:t.lines+=o*a;break;case r.POINTS:t.points+=o*a;break;default:Xe("WebGLInfo: Unknown draw mode:",s);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function qm(r,e,t){const i=new WeakMap,n=new it;function a(s,o,c){const l=s.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0;let h=i.get(o);if(h===void 0||h.count!==u){let f=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",f)};h!==void 0&&h.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,p=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],T=o.morphAttributes.color||[];let x=0;g===!0&&(x=1),v===!0&&(x=2),p===!0&&(x=3);let S=o.attributes.position.count*x,E=1;S>e.maxTextureSize&&(E=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const A=new Float32Array(S*E*4*u),_=new Hl(A,S,E,u);_.type=ci,_.needsUpdate=!0;const R=x*4;for(let w=0;w<u;w++){const C=m[w],L=M[w],I=T[w],D=S*E*4*w;for(let N=0;N<C.count;N++){const F=N*R;g===!0&&(n.fromBufferAttribute(C,N),A[D+F+0]=n.x,A[D+F+1]=n.y,A[D+F+2]=n.z,A[D+F+3]=0),v===!0&&(n.fromBufferAttribute(L,N),A[D+F+4]=n.x,A[D+F+5]=n.y,A[D+F+6]=n.z,A[D+F+7]=0),p===!0&&(n.fromBufferAttribute(I,N),A[D+F+8]=n.x,A[D+F+9]=n.y,A[D+F+10]=n.z,A[D+F+11]=I.itemSize===4?n.w:1)}}h={count:u,texture:_,size:new Ge(S,E)},i.set(o,h),o.addEventListener("dispose",f)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",s.morphTexture,t);else{let f=0;for(let v=0;v<l.length;v++)f+=l[v];const g=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(r,"morphTargetBaseInfluence",g),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(r,"morphTargetsTextureSize",h.size)}return{update:a}}function jm(r,e,t,i,n){let a=new WeakMap;function s(l){const d=n.render.frame,u=l.geometry,h=e.get(l,u);if(a.get(h)!==d&&(e.update(h),a.set(h,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),a.get(l)!==d&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),a.set(l,d))),l.isSkinnedMesh){const f=l.skeleton;a.get(f)!==d&&(f.update(),a.set(f,d))}return h}function o(){a=new WeakMap}function c(l){const d=l.target;d.removeEventListener("dispose",c),i.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:s,dispose:o}}const Ym={[xl]:"LINEAR_TONE_MAPPING",[yl]:"REINHARD_TONE_MAPPING",[Ml]:"CINEON_TONE_MAPPING",[Sl]:"ACES_FILMIC_TONE_MAPPING",[wl]:"AGX_TONE_MAPPING",[El]:"NEUTRAL_TONE_MAPPING",[bl]:"CUSTOM_TONE_MAPPING"};function $m(r,e,t,i,n,a){const s=new $t(e,t,{type:r,depthBuffer:n,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null;const l=new Pt;l.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new Qt([0,2,0,0,2,0],2));const d=new co({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ei(l,d),h=new _c(-1,1,1,-1,0,1);let f=null,g=null,v=!1,p,m=null,M=[],T=!1;this.setSize=function(x,S){s.setSize(x,S),o!==null&&o.setSize(x,S),c!==null&&c.setSize(x,S);for(let E=0;E<M.length;E++){const A=M[E];A.setSize&&A.setSize(x,S)}},this.setEffects=function(x){M=x,T=M.length>0&&M[0].isRenderPass===!0;const S=s.width,E=s.height;M.length>0&&o===null&&(o=new $t(S,E,{type:hi,depthBuffer:!1,stencilBuffer:!1}),c=new $t(S,E,{type:hi,depthBuffer:!1,stencilBuffer:!1}));for(let A=0;A<M.length;A++){const _=M[A];_.setSize&&_.setSize(S,E)}},this.begin=function(x,S){if(v||x.toneMapping===oi&&M.length===0)return!1;if(m=S,S!==null){const E=S.width,A=S.height;(s.width!==E||s.height!==A)&&this.setSize(E,A)}return T===!1&&x.setRenderTarget(s),p=x.toneMapping,x.toneMapping=oi,!0},this.hasRenderPass=function(){return T},this.end=function(x,S){x.toneMapping=p,v=!0;let E=s,A=o;for(let _=0;_<M.length;_++){const R=M[_];R.enabled!==!1&&(R.render(x,A,E,S),R.needsSwap!==!1&&(E=A,A=A===o?c:o))}if(f!==x.outputColorSpace||g!==x.toneMapping){f=x.outputColorSpace,g=x.toneMapping,d.defines={},He.getTransfer(f)===$e&&(d.defines.SRGB_TRANSFER="");const _=Ym[g];_&&(d.defines[_]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=E.texture,x.setRenderTarget(m),x.render(u,h),m=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l.dispose(),d.dispose()}}const Rc=new Rt,mo=new rn(1,1),Cc=new Hl,Lc=new md,Pc=new hc,Dc=[],Uc=[],Ic=new Float32Array(16),Nc=new Float32Array(9),Fc=new Float32Array(4);function Rr(r,e,t){const i=r[0];if(i<=0||i>0)return r;const n=e*t;let a=Dc[n];if(a===void 0&&(a=new Float32Array(n),Dc[n]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,r[s].toArray(a,o)}return a}function mt(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function gt(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function la(r,e){let t=Uc[e];t===void 0&&(t=new Int32Array(e),Uc[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function Zm(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Jm(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;r.uniform2fv(this.addr,e),gt(t,e)}}function Km(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mt(t,e))return;r.uniform3fv(this.addr,e),gt(t,e)}}function Qm(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;r.uniform4fv(this.addr,e),gt(t,e)}}function eg(r,e){const t=this.cache,i=e.elements;if(i===void 0){if(mt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,i))return;Fc.set(i),r.uniformMatrix2fv(this.addr,!1,Fc),gt(t,i)}}function tg(r,e){const t=this.cache,i=e.elements;if(i===void 0){if(mt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,i))return;Nc.set(i),r.uniformMatrix3fv(this.addr,!1,Nc),gt(t,i)}}function ig(r,e){const t=this.cache,i=e.elements;if(i===void 0){if(mt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,i))return;Ic.set(i),r.uniformMatrix4fv(this.addr,!1,Ic),gt(t,i)}}function rg(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function ng(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;r.uniform2iv(this.addr,e),gt(t,e)}}function ag(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mt(t,e))return;r.uniform3iv(this.addr,e),gt(t,e)}}function sg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;r.uniform4iv(this.addr,e),gt(t,e)}}function og(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function lg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;r.uniform2uiv(this.addr,e),gt(t,e)}}function cg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mt(t,e))return;r.uniform3uiv(this.addr,e),gt(t,e)}}function hg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;r.uniform4uiv(this.addr,e),gt(t,e)}}function ug(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let a;this.type===r.SAMPLER_2D_SHADOW?(mo.compareFunction=t.isReversedDepthBuffer()?Os:Fs,a=mo):a=Rc,t.setTexture2D(e||a,n)}function dg(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||Lc,n)}function pg(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||Pc,n)}function fg(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||Cc,n)}function mg(r){switch(r){case 5126:return Zm;case 35664:return Jm;case 35665:return Km;case 35666:return Qm;case 35674:return eg;case 35675:return tg;case 35676:return ig;case 5124:case 35670:return rg;case 35667:case 35671:return ng;case 35668:case 35672:return ag;case 35669:case 35673:return sg;case 5125:return og;case 36294:return lg;case 36295:return cg;case 36296:return hg;case 35678:case 36198:case 36298:case 36306:case 35682:return ug;case 35679:case 36299:case 36307:return dg;case 35680:case 36300:case 36308:case 36293:return pg;case 36289:case 36303:case 36311:case 36292:return fg}}function gg(r,e){r.uniform1fv(this.addr,e)}function vg(r,e){const t=Rr(e,this.size,2);r.uniform2fv(this.addr,t)}function _g(r,e){const t=Rr(e,this.size,3);r.uniform3fv(this.addr,t)}function xg(r,e){const t=Rr(e,this.size,4);r.uniform4fv(this.addr,t)}function yg(r,e){const t=Rr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function Mg(r,e){const t=Rr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Sg(r,e){const t=Rr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function bg(r,e){r.uniform1iv(this.addr,e)}function wg(r,e){r.uniform2iv(this.addr,e)}function Eg(r,e){r.uniform3iv(this.addr,e)}function Tg(r,e){r.uniform4iv(this.addr,e)}function Ag(r,e){r.uniform1uiv(this.addr,e)}function Rg(r,e){r.uniform2uiv(this.addr,e)}function Cg(r,e){r.uniform3uiv(this.addr,e)}function Lg(r,e){r.uniform4uiv(this.addr,e)}function Pg(r,e,t){const i=this.cache,n=e.length,a=la(t,n);mt(i,a)||(r.uniform1iv(this.addr,a),gt(i,a));let s;this.type===r.SAMPLER_2D_SHADOW?s=mo:s=Rc;for(let o=0;o!==n;++o)t.setTexture2D(e[o]||s,a[o])}function Dg(r,e,t){const i=this.cache,n=e.length,a=la(t,n);mt(i,a)||(r.uniform1iv(this.addr,a),gt(i,a));for(let s=0;s!==n;++s)t.setTexture3D(e[s]||Lc,a[s])}function Ug(r,e,t){const i=this.cache,n=e.length,a=la(t,n);mt(i,a)||(r.uniform1iv(this.addr,a),gt(i,a));for(let s=0;s!==n;++s)t.setTextureCube(e[s]||Pc,a[s])}function Ig(r,e,t){const i=this.cache,n=e.length,a=la(t,n);mt(i,a)||(r.uniform1iv(this.addr,a),gt(i,a));for(let s=0;s!==n;++s)t.setTexture2DArray(e[s]||Cc,a[s])}function Ng(r){switch(r){case 5126:return gg;case 35664:return vg;case 35665:return _g;case 35666:return xg;case 35674:return yg;case 35675:return Mg;case 35676:return Sg;case 5124:case 35670:return bg;case 35667:case 35671:return wg;case 35668:case 35672:return Eg;case 35669:case 35673:return Tg;case 5125:return Ag;case 36294:return Rg;case 36295:return Cg;case 36296:return Lg;case 35678:case 36198:case 36298:case 36306:case 35682:return Pg;case 35679:case 36299:case 36307:return Dg;case 35680:case 36300:case 36308:case 36293:return Ug;case 36289:case 36303:case 36311:case 36292:return Ig}}class Fg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=mg(t.type)}}class Og{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ng(t.type)}}class kg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const n=this.seq;for(let a=0,s=n.length;a!==s;++a){const o=n[a];o.setValue(e,t[o.id],i)}}}const go=/(\w+)(\])?(\[|\.)?/g;function Oc(r,e){r.seq.push(e),r.map[e.id]=e}function Bg(r,e,t){const i=r.name,n=i.length;for(go.lastIndex=0;;){const a=go.exec(i),s=go.lastIndex;let o=a[1];const c=a[2]==="]",l=a[3];if(c&&(o=o|0),l===void 0||l==="["&&s+2===n){Oc(t,l===void 0?new Fg(o,r,e):new Og(o,r,e));break}else{let d=t.map[o];d===void 0&&(d=new kg(o),Oc(t,d)),t=d}}}class ca{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const o=e.getActiveUniform(t,s),c=e.getUniformLocation(t,o.name);Bg(o,c,this)}const n=[],a=[];for(const s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(s):a.push(s);n.length>0&&(this.seq=n.concat(a))}setValue(e,t,i,n){const a=this.map[t];a!==void 0&&a.setValue(e,i,n)}setOptional(e,t,i){const n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let a=0,s=t.length;a!==s;++a){const o=t[a],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,n)}}static seqWithValue(e,t){const i=[];for(let n=0,a=e.length;n!==a;++n){const s=e[n];s.id in t&&i.push(s)}return i}}function kc(r,e,t){const i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}const zg=37297;let Hg=0;function Gg(r,e){const t=r.split(`
`),i=[],n=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=n;s<a;s++){const o=s+1;i.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return i.join(`
`)}const Bc=new Ie;function Vg(r){He._getMatrix(Bc,He.workingColorSpace,r);const e=`mat3( ${Bc.elements.map(t=>t.toFixed(4))} )`;switch(He.getTransfer(r)){case Dn:return[e,"LinearTransferOETF"];case $e:return[e,"sRGBTransferOETF"];default:return Pe("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function zc(r,e,t){const i=r.getShaderParameter(e,r.COMPILE_STATUS),n=(r.getShaderInfoLog(e)||"").trim();if(i&&n==="")return"";const a=/ERROR: 0:(\d+)/.exec(n);if(a){const s=parseInt(a[1]);return t.toUpperCase()+`

`+n+`

`+Gg(r.getShaderSource(e),s)}else return n}function Wg(r,e){const t=Vg(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const Xg={[xl]:"Linear",[yl]:"Reinhard",[Ml]:"Cineon",[Sl]:"ACESFilmic",[wl]:"AgX",[El]:"Neutral",[bl]:"Custom"};function qg(r,e){const t=Xg[e];return t===void 0?(Pe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ha=new X;function jg(){He.getLuminanceCoefficients(ha);const r=ha.x.toFixed(4),e=ha.y.toFixed(4),t=ha.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Yg(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(an).join(`
`)}function $g(r){const e=[];for(const t in r){const i=r[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Zg(r,e){const t={},i=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const a=r.getActiveAttrib(e,n),s=a.name;let o=1;a.type===r.FLOAT_MAT2&&(o=2),a.type===r.FLOAT_MAT3&&(o=3),a.type===r.FLOAT_MAT4&&(o=4),t[s]={type:a.type,location:r.getAttribLocation(e,s),locationSize:o}}return t}function an(r){return r!==""}function Hc(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Gc(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Jg=/^[ \t]*#include +<([\w\d./]+)>/gm;function vo(r){return r.replace(Jg,Qg)}const Kg=new Map;function Qg(r,e){let t=ke[e];if(t===void 0){const i=Kg.get(e);if(i!==void 0)t=ke[i],Pe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return vo(t)}const e0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Vc(r){return r.replace(e0,t0)}function t0(r,e,t,i){let n="";for(let a=parseInt(e);a<parseInt(t);a++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return n}function Wc(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}const i0={[bn]:"SHADOWMAP_TYPE_PCF",[Br]:"SHADOWMAP_TYPE_VSM"};function r0(r){return i0[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const n0={[Xi]:"ENVMAP_TYPE_CUBE",[cr]:"ENVMAP_TYPE_CUBE",[wn]:"ENVMAP_TYPE_CUBE_UV"};function a0(r){return r.envMap===!1?"ENVMAP_TYPE_CUBE":n0[r.envMapMode]||"ENVMAP_TYPE_CUBE"}const s0={[cr]:"ENVMAP_MODE_REFRACTION"};function o0(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":s0[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}const l0={[_l]:"ENVMAP_BLENDING_MULTIPLY",[Wu]:"ENVMAP_BLENDING_MIX",[Xu]:"ENVMAP_BLENDING_ADD"};function c0(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":l0[r.combine]||"ENVMAP_BLENDING_NONE"}function h0(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function u0(r,e,t,i){const n=r.getContext(),a=t.defines;let s=t.vertexShader,o=t.fragmentShader;const c=r0(t),l=a0(t),d=o0(t),u=c0(t),h=h0(t),f=Yg(t),g=$g(a),v=n.createProgram();let p,m,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(an).join(`
`),p.length>0&&(p+=`
`),m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(an).join(`
`),m.length>0&&(m+=`
`)):(p=[Wc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(an).join(`
`),m=[Wc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==oi?"#define TONE_MAPPING":"",t.toneMapping!==oi?ke.tonemapping_pars_fragment:"",t.toneMapping!==oi?qg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,Wg("linearToOutputTexel",t.outputColorSpace),jg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(an).join(`
`)),s=vo(s),s=Hc(s,t),s=Gc(s,t),o=vo(o),o=Hc(o,t),o=Gc(o,t),s=Vc(s),o=Vc(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,m=["#define varying in",t.glslVersion===Un?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Un?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+m);const T=M+p+s,x=M+m+o,S=kc(n,n.VERTEX_SHADER,T),E=kc(n,n.FRAGMENT_SHADER,x);n.attachShader(v,S),n.attachShader(v,E),t.index0AttributeName!==void 0?n.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v);function A(C){if(r.debug.checkShaderErrors){const L=n.getProgramInfoLog(v)||"",I=n.getShaderInfoLog(S)||"",D=n.getShaderInfoLog(E)||"",N=L.trim(),F=I.trim(),U=D.trim();let Z=!0,H=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(Z=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,v,S,E);else{const q=zc(n,S,"vertex"),Q=zc(n,E,"fragment");Xe("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+q+`
`+Q)}else N!==""?Pe("WebGLProgram: Program Info Log:",N):(F===""||U==="")&&(H=!1);H&&(C.diagnostics={runnable:Z,programLog:N,vertexShader:{log:F,prefix:p},fragmentShader:{log:U,prefix:m}})}n.deleteShader(S),n.deleteShader(E),_=new ca(n,v),R=Zg(n,v)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let R;this.getAttributes=function(){return R===void 0&&A(this),R};let w=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=n.getProgramParameter(v,zg)),w},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Hg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=E,this}let d0=0;class p0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new f0(e),t.set(e,i)),i}}class f0{constructor(e){this.id=d0++,this.code=e,this.usedTimes=0}}function m0(r){return r===ji||r===Ln||r===Pn}function g0(r,e,t,i,n,a){const s=new Wl,o=new p0,c=new Set,l=[],d=new Map,u=i.logarithmicDepthBuffer;let h=i.precision;const f={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(_){return c.add(_),_===0?"uv":`uv${_}`}function v(_,R,w,C,L,I){const D=C.fog,N=L.geometry,F=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,U=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,Z=e.get(_.envMap||F,U),H=Z&&Z.mapping===wn?Z.image.height:null,q=f[_.type];_.precision!==null&&(h=i.getMaxPrecision(_.precision),h!==_.precision&&Pe("WebGLProgram.getParameters:",_.precision,"not supported, using",h,"instead."));const Q=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Me=Q!==void 0?Q.length:0;let pe=0;N.morphAttributes.position!==void 0&&(pe=1),N.morphAttributes.normal!==void 0&&(pe=2),N.morphAttributes.color!==void 0&&(pe=3);let Ne,ie,oe,Y;if(q){const ft=fi[q];Ne=ft.vertexShader,ie=ft.fragmentShader}else{Ne=_.vertexShader,ie=_.fragmentShader;const ft=o.getVertexShaderStage(_),je=o.getFragmentShaderStage(_);o.update(_,ft,je),oe=ft.id,Y=je.id}const K=r.getRenderTarget(),me=r.state.buffers.depth.getReversed(),Ce=L.isInstancedMesh===!0,ge=L.isBatchedMesh===!0,Te=!!_.map,Ze=!!_.matcap,qe=!!Z,Fe=!!_.aoMap,vt=!!_.lightMap,Mt=!!_.bumpMap&&_.wireframe===!1,ht=!!_.normalMap,_t=!!_.displacementMap,Dt=!!_.emissiveMap,rt=!!_.metalnessMap,ut=!!_.roughnessMap,B=_.anisotropy>0,wt=_.clearcoat>0,Ye=_.dispersion>0,P=_.retroreflectivity>0,y=_.iridescence>0,G=_.sheen>0,j=_.transmission>0,J=B&&!!_.anisotropyMap,le=wt&&!!_.clearcoatMap,he=wt&&!!_.clearcoatNormalMap,z=wt&&!!_.clearcoatRoughnessMap,se=y&&!!_.iridescenceMap,ce=y&&!!_.iridescenceThicknessMap,be=G&&!!_.sheenColorMap,re=G&&!!_.sheenRoughnessMap,De=!!_.specularMap,Ae=!!_.specularColorMap,Ue=!!_.specularIntensityMap,Oe=j&&!!_.transmissionMap,k=j&&!!_.thicknessMap,ee=!!_.gradientMap,ne=!!_.alphaMap,fe=_.alphaTest>0,xe=!!_.alphaHash,te=!!_.extensions;let Re=oi;_.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Re=r.toneMapping);const ve={shaderID:q,shaderType:_.type,shaderName:_.name,vertexShader:Ne,fragmentShader:ie,defines:_.defines,customVertexShaderID:oe,customFragmentShaderID:Y,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:h,batching:ge,batchingColor:ge&&L._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&L.instanceColor!==null,instancingMorph:Ce&&L.morphTexture!==null,outputColorSpace:K===null?r.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:He.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Te,matcap:Ze,envMap:qe,envMapMode:qe&&Z.mapping,envMapCubeUVHeight:H,aoMap:Fe,lightMap:vt,bumpMap:Mt,normalMap:ht,displacementMap:_t,emissiveMap:Dt,normalMapObjectSpace:ht&&_.normalMapType===Yu,normalMapTangentSpace:ht&&_.normalMapType===Il,packedNormalMap:ht&&_.normalMapType===Il&&m0(_.normalMap.format),metalnessMap:rt,roughnessMap:ut,anisotropy:B,anisotropyMap:J,clearcoat:wt,clearcoatMap:le,clearcoatNormalMap:he,clearcoatRoughnessMap:z,dispersion:Ye,retroreflection:P,iridescence:y,iridescenceMap:se,iridescenceThicknessMap:ce,sheen:G,sheenColorMap:be,sheenRoughnessMap:re,specularMap:De,specularColorMap:Ae,specularIntensityMap:Ue,transmission:j,transmissionMap:Oe,thicknessMap:k,gradientMap:ee,opaque:_.transparent===!1&&_.blending===zr&&_.alphaToCoverage===!1,alphaMap:ne,alphaTest:fe,alphaHash:xe,combine:_.combine,mapUv:Te&&g(_.map.channel),aoMapUv:Fe&&g(_.aoMap.channel),lightMapUv:vt&&g(_.lightMap.channel),bumpMapUv:Mt&&g(_.bumpMap.channel),normalMapUv:ht&&g(_.normalMap.channel),displacementMapUv:_t&&g(_.displacementMap.channel),emissiveMapUv:Dt&&g(_.emissiveMap.channel),metalnessMapUv:rt&&g(_.metalnessMap.channel),roughnessMapUv:ut&&g(_.roughnessMap.channel),anisotropyMapUv:J&&g(_.anisotropyMap.channel),clearcoatMapUv:le&&g(_.clearcoatMap.channel),clearcoatNormalMapUv:he&&g(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&g(_.clearcoatRoughnessMap.channel),iridescenceMapUv:se&&g(_.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&g(_.iridescenceThicknessMap.channel),sheenColorMapUv:be&&g(_.sheenColorMap.channel),sheenRoughnessMapUv:re&&g(_.sheenRoughnessMap.channel),specularMapUv:De&&g(_.specularMap.channel),specularColorMapUv:Ae&&g(_.specularColorMap.channel),specularIntensityMapUv:Ue&&g(_.specularIntensityMap.channel),transmissionMapUv:Oe&&g(_.transmissionMap.channel),thicknessMapUv:k&&g(_.thicknessMap.channel),alphaMapUv:ne&&g(_.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ht||B),vertexNormals:!!N.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!N.attributes.uv&&(Te||ne),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||N.attributes.normal===void 0&&ht===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:me,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:pe,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numLightProbeGrids:I.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:r.shadowMap.enabled&&w.length>0,shadowMapType:r.shadowMap.type,toneMapping:Re,decodeVideoTexture:Te&&_.map.isVideoTexture===!0&&He.getTransfer(_.map.colorSpace)===$e,decodeVideoTextureEmissive:Dt&&_.emissiveMap.isVideoTexture===!0&&He.getTransfer(_.emissiveMap.colorSpace)===$e,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===jt,flipSided:_.side===Ut,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:te&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&_.extensions.multiDraw===!0||ge)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ve.vertexUv1s=c.has(1),ve.vertexUv2s=c.has(2),ve.vertexUv3s=c.has(3),c.clear(),ve}function p(_){const R=[];if(_.shaderID?R.push(_.shaderID):(R.push(_.customVertexShaderID),R.push(_.customFragmentShaderID)),_.defines!==void 0)for(const w in _.defines)R.push(w),R.push(_.defines[w]);return _.isRawShaderMaterial===!1&&(m(R,_),M(R,_),R.push(r.outputColorSpace)),R.push(_.customProgramCacheKey),R.join()}function m(_,R){_.push(R.precision),_.push(R.outputColorSpace),_.push(R.envMapMode),_.push(R.envMapCubeUVHeight),_.push(R.mapUv),_.push(R.alphaMapUv),_.push(R.lightMapUv),_.push(R.aoMapUv),_.push(R.bumpMapUv),_.push(R.normalMapUv),_.push(R.displacementMapUv),_.push(R.emissiveMapUv),_.push(R.metalnessMapUv),_.push(R.roughnessMapUv),_.push(R.anisotropyMapUv),_.push(R.clearcoatMapUv),_.push(R.clearcoatNormalMapUv),_.push(R.clearcoatRoughnessMapUv),_.push(R.iridescenceMapUv),_.push(R.iridescenceThicknessMapUv),_.push(R.sheenColorMapUv),_.push(R.sheenRoughnessMapUv),_.push(R.specularMapUv),_.push(R.specularColorMapUv),_.push(R.specularIntensityMapUv),_.push(R.transmissionMapUv),_.push(R.thicknessMapUv),_.push(R.combine),_.push(R.fogExp2),_.push(R.sizeAttenuation),_.push(R.morphTargetsCount),_.push(R.morphAttributeCount),_.push(R.numSunLights),_.push(R.numDirLights),_.push(R.numPointLights),_.push(R.numSpotLights),_.push(R.numSpotLightMaps),_.push(R.numHemiLights),_.push(R.numRectAreaLights),_.push(R.numSunLightShadows),_.push(R.numDirLightShadows),_.push(R.numPointLightShadows),_.push(R.numSpotLightShadows),_.push(R.numSpotLightShadowsWithMaps),_.push(R.numLightProbes),_.push(R.shadowMapType),_.push(R.toneMapping),_.push(R.numClippingPlanes),_.push(R.numClipIntersection),_.push(R.depthPacking)}function M(_,R){s.disableAll(),R.instancing&&s.enable(0),R.instancingColor&&s.enable(1),R.instancingMorph&&s.enable(2),R.matcap&&s.enable(3),R.envMap&&s.enable(4),R.normalMapObjectSpace&&s.enable(5),R.normalMapTangentSpace&&s.enable(6),R.clearcoat&&s.enable(7),R.iridescence&&s.enable(8),R.alphaTest&&s.enable(9),R.vertexColors&&s.enable(10),R.vertexAlphas&&s.enable(11),R.vertexUv1s&&s.enable(12),R.vertexUv2s&&s.enable(13),R.vertexUv3s&&s.enable(14),R.vertexTangents&&s.enable(15),R.anisotropy&&s.enable(16),R.alphaHash&&s.enable(17),R.batching&&s.enable(18),R.dispersion&&s.enable(19),R.retroreflection&&s.enable(24),R.batchingColor&&s.enable(20),R.gradientMap&&s.enable(21),R.packedNormalMap&&s.enable(22),R.vertexNormals&&s.enable(23),_.push(s.mask),s.disableAll(),R.fog&&s.enable(0),R.useFog&&s.enable(1),R.flatShading&&s.enable(2),R.logarithmicDepthBuffer&&s.enable(3),R.reversedDepthBuffer&&s.enable(4),R.skinning&&s.enable(5),R.morphTargets&&s.enable(6),R.morphNormals&&s.enable(7),R.morphColors&&s.enable(8),R.premultipliedAlpha&&s.enable(9),R.shadowMapEnabled&&s.enable(10),R.doubleSided&&s.enable(11),R.flipSided&&s.enable(12),R.useDepthPacking&&s.enable(13),R.dithering&&s.enable(14),R.transmission&&s.enable(15),R.sheen&&s.enable(16),R.opaque&&s.enable(17),R.pointsUvs&&s.enable(18),R.decodeVideoTexture&&s.enable(19),R.decodeVideoTextureEmissive&&s.enable(20),R.alphaToCoverage&&s.enable(21),R.numLightProbeGrids>0&&s.enable(22),R.hasPositionAttribute&&s.enable(23),_.push(s.mask)}function T(_){const R=f[_.type];let w;if(R){const C=fi[R];w=kd.clone(C.uniforms)}else w=_.uniforms;return w}function x(_,R){let w=d.get(R);return w!==void 0?++w.usedTimes:(w=new u0(r,R,_,n),l.push(w),d.set(R,w)),w}function S(_){if(--_.usedTimes===0){const R=l.indexOf(_);l[R]=l[l.length-1],l.pop(),d.delete(_.cacheKey),_.destroy()}}function E(_){o.remove(_)}function A(){o.dispose()}return{getParameters:v,getProgramCacheKey:p,getUniforms:T,acquireProgram:x,releaseProgram:S,releaseShaderCache:E,programs:l,dispose:A}}function v0(){let r=new WeakMap;function e(s){return r.has(s)}function t(s){let o=r.get(s);return o===void 0&&(o={},r.set(s,o)),o}function i(s){r.delete(s)}function n(s,o,c){r.get(s)[o]=c}function a(){r=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:a}}function _0(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function Xc(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function qc(){const r=[];let e=0;const t=[],i=[],n=[];function a(){e=0,t.length=0,i.length=0,n.length=0}function s(h){let f=0;return h.isInstancedMesh&&(f+=2),h.isSkinnedMesh&&(f+=1),f}function o(h,f,g,v,p,m){let M=r[e];return M===void 0?(M={id:h.id,object:h,geometry:f,material:g,materialVariant:s(h),groupOrder:v,renderOrder:h.renderOrder,z:p,group:m},r[e]=M):(M.id=h.id,M.object=h,M.geometry=f,M.material=g,M.materialVariant=s(h),M.groupOrder=v,M.renderOrder=h.renderOrder,M.z=p,M.group=m),e++,M}function c(h,f,g,v,p,m,M){M.reversedDepth===!0&&(p=-p);const T=o(h,f,g,v,p,m);g.transmission>0?i.push(T):g.transparent===!0?n.push(T):t.push(T)}function l(h,f,g,v,p,m){const M=o(h,f,g,v,p,m);g.transmission>0?i.unshift(M):g.transparent===!0?n.unshift(M):t.unshift(M)}function d(h,f){t.length>1&&t.sort(h||_0),i.length>1&&i.sort(f||Xc),n.length>1&&n.sort(f||Xc)}function u(){for(let h=e,f=r.length;h<f;h++){const g=r[h];if(g.id===null)break;g.id=null,g.object=null,g.geometry=null,g.material=null,g.group=null}}return{opaque:t,transmissive:i,transparent:n,init:a,push:c,unshift:l,finish:u,sort:d}}function x0(){let r=new WeakMap;function e(i,n){const a=r.get(i);let s;return a===void 0?(s=new qc,r.set(i,[s])):n>=a.length?(s=new qc,a.push(s)):s=a[n],s}function t(){r=new WeakMap}return{get:e,dispose:t}}function y0(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new X,color:new We};break;case"SpotLight":t={position:new X,direction:new X,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new X,halfWidth:new X,halfHeight:new X};break}return r[e.id]=t,t}}}function M0(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let S0=0;function b0(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function w0(r){const e=new y0,t=M0(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new X);const n=new X,a=new ot,s=new ot;function o(l){let d=0,u=0,h=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let f=0,g=0,v=0,p=0,m=0,M=0,T=0,x=0,S=0,E=0,A=0,_=0,R=0,w=0;l.sort(b0);for(let L=0,I=l.length;L<I;L++){const D=l[L],N=D.color,F=D.intensity,U=D.distance;let Z=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ji?Z=D.shadow.map.texture:Z=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)d+=N.r*F,u+=N.g*F,h+=N.b*F;else if(D.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(D.sh.coefficients[H],F);w++}else if(D.isSunLight){const H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const q=D.shadow,Q=t.get(D);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[g]=Q,i.sunShadowMap[g]=Z;const Me=q.getViewportCount();for(let pe=0;pe<Me;pe++)i.sunShadowMatrix[v+pe]=q.getMatrix(pe),i.sunShadowCascade[v+pe]=q._cascadeData[pe];v+=Me,g++}i.sun[f]=H,f++}else if(D.isDirectionalLight){const H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const q=D.shadow,Q=t.get(D);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,i.directionalShadow[p]=Q,i.directionalShadowMap[p]=Z,i.directionalShadowMatrix[p]=D.shadow.matrix,S++}i.directional[p]=H,p++}else if(D.isSpotLight){const H=e.get(D);H.position.setFromMatrixPosition(D.matrixWorld),H.color.copy(N).multiplyScalar(F),H.distance=U,H.coneCos=Math.cos(D.angle),H.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),H.decay=D.decay,i.spot[M]=H;const q=D.shadow;if(D.map&&(i.spotLightMap[_]=D.map,_++,q.updateMatrices(D),D.castShadow&&R++),i.spotLightMatrix[M]=q.matrix,D.castShadow){const Q=t.get(D);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,i.spotShadow[M]=Q,i.spotShadowMap[M]=Z,A++}M++}else if(D.isRectAreaLight){const H=e.get(D);H.color.copy(N).multiplyScalar(F),H.halfWidth.set(D.width*.5,0,0),H.halfHeight.set(0,D.height*.5,0),i.rectArea[T]=H,T++}else if(D.isPointLight){const H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),H.distance=D.distance,H.decay=D.decay,D.castShadow){const q=D.shadow,Q=t.get(D);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,Q.shadowCameraNear=q.camera.near,Q.shadowCameraFar=q.camera.far,i.pointShadow[m]=Q,i.pointShadowMap[m]=Z,i.pointShadowMatrix[m]=D.shadow.matrix,E++}i.point[m]=H,m++}else if(D.isHemisphereLight){const H=e.get(D);H.skyColor.copy(D.color).multiplyScalar(F),H.groundColor.copy(D.groundColor).multiplyScalar(F),i.hemi[x]=H,x++}}T>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ue.LTC_FLOAT_1,i.rectAreaLTC2=ue.LTC_FLOAT_2):(i.rectAreaLTC1=ue.LTC_HALF_1,i.rectAreaLTC2=ue.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=u,i.ambient[2]=h;const C=i.hash;(C.sunLength!==f||C.directionalLength!==p||C.pointLength!==m||C.spotLength!==M||C.rectAreaLength!==T||C.hemiLength!==x||C.numSunShadows!==g||C.numDirectionalShadows!==S||C.numPointShadows!==E||C.numSpotShadows!==A||C.numSpotMaps!==_||C.numLightProbes!==w)&&(i.sun.length=f,i.directional.length=p,i.spot.length=M,i.rectArea.length=T,i.point.length=m,i.hemi.length=x,i.sunShadow.length=g,i.sunShadowMap.length=g,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=A,i.spotShadowMap.length=A,i.spotLightMatrix.length=A+_-R,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=w,C.sunLength=f,C.directionalLength=p,C.pointLength=m,C.spotLength=M,C.rectAreaLength=T,C.hemiLength=x,C.numSunShadows=g,C.numDirectionalShadows=S,C.numPointShadows=E,C.numSpotShadows=A,C.numSpotMaps=_,C.numLightProbes=w,i.version=S0++)}function c(l,d){let u=0,h=0,f=0,g=0,v=0,p=0;const m=d.matrixWorldInverse;for(let M=0,T=l.length;M<T;M++){const x=l[M];if(x.isSunLight){const S=i.sun[u];S.direction.setFromMatrixPosition(x.matrixWorld),S.direction.transformDirection(m),u++}else if(x.isDirectionalLight){const S=i.directional[h];S.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(m),h++}else if(x.isSpotLight){const S=i.spot[g];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(m),S.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(m),g++}else if(x.isRectAreaLight){const S=i.rectArea[v];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(m),s.identity(),a.copy(x.matrixWorld),a.premultiply(m),s.extractRotation(a),S.halfWidth.set(x.width*.5,0,0),S.halfHeight.set(0,x.height*.5,0),S.halfWidth.applyMatrix4(s),S.halfHeight.applyMatrix4(s),v++}else if(x.isPointLight){const S=i.point[f];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(m),f++}else if(x.isHemisphereLight){const S=i.hemi[p];S.direction.setFromMatrixPosition(x.matrixWorld),S.direction.transformDirection(m),p++}}}return{setup:o,setupView:c,state:i}}function jc(r){const e=new w0(r),t=[],i=[],n=[];function a(h){u.camera=h,t.length=0,i.length=0,n.length=0}function s(h){t.push(h)}function o(h){i.push(h)}function c(h){n.push(h)}function l(){e.setup(t)}function d(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:l,setupLightsView:d,pushLight:s,pushShadow:o,pushLightProbeGrid:c}}function E0(r){let e=new WeakMap;function t(n,a=0){const s=e.get(n);let o;return s===void 0?(o=new jc(r),e.set(n,[o])):a>=s.length?(o=new jc(r),s.push(o)):o=s[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const T0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,A0=`uniform sampler2D shadow_pass;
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
}`,R0=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],C0=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],Yc=new ot,sn=new X,_o=new X;function L0(r,e,t){let i=new ac;const n=new Ge,a=new Ge,s=new it,o=new Hd,c=new Gd,l={},d=t.maxTextureSize,u={[Wi]:Ut,[Ut]:Wi,[jt]:jt},h=new di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:T0,fragmentShader:A0}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const g=new Pt;g.setAttribute("position",new nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ei(g,h),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bn;let m=this.type;this.render=function(E,A,_){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||E.length===0)return;this.type===Au&&(Pe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=bn);const R=r.getRenderTarget(),w=r.getActiveCubeFace(),C=r.getActiveMipmapLevel(),L=r.state;L.setBlending(vi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const I=m!==this.type;I&&A.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(N=>N.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,N=E.length;D<N;D++){const F=E[D],U=F.shadow;if(U===void 0){Pe("WebGLShadowMap:",F,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;n.copy(U.mapSize);const Z=U.getFrameExtents();n.multiply(Z),a.copy(U.mapSize),(n.x>d||n.y>d)&&(n.x>d&&(a.x=Math.floor(d/Z.x),n.x=a.x*Z.x,U.mapSize.x=a.x),n.y>d&&(a.y=Math.floor(d/Z.y),n.y=a.y*Z.y,U.mapSize.y=a.y));const H=r.state.buffers.depth.getReversed();if(U.camera._reversedDepth=H,U.map===null||I===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===Br){if(F.isPointLight){Pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new $t(n.x,n.y,{format:ji,type:hi,minFilter:xt,magFilter:xt,generateMipmaps:!1}),U.map.texture.name=F.name+".shadowMap",U.map.depthTexture=new rn(n.x,n.y,ci),U.map.depthTexture.name=F.name+".shadowMapDepth",U.map.depthTexture.format=yi,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=bt,U.map.depthTexture.magFilter=bt}else F.isPointLight?(U.map=new Ac(n.x),U.map.depthTexture=new Fd(n.x,li)):(U.map=new $t(n.x,n.y),U.map.depthTexture=new rn(n.x,n.y,li)),U.map.depthTexture.name=F.name+".shadowMap",U.map.depthTexture.format=yi,this.type===bn?(U.map.depthTexture.compareFunction=H?Os:Fs,U.map.depthTexture.minFilter=xt,U.map.depthTexture.magFilter=xt):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=bt,U.map.depthTexture.magFilter=bt);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==n.x||U.map.height!==n.y)&&U.map.setSize(n.x,n.y);const q=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();F.isPointLight!==!0&&U.updateMatrices(F,_);for(let Q=0;Q<q;Q++){const Me=U.getCamera(Q);if(F.isPointLight){const pe=U.camera,Ne=U.matrix,ie=F.distance||pe.far;ie!==pe.far&&(pe.far=ie,pe.updateProjectionMatrix()),sn.setFromMatrixPosition(F.matrixWorld),pe.position.copy(sn),_o.copy(pe.position),_o.add(R0[Q]),pe.up.copy(C0[Q]),pe.lookAt(_o),pe.updateMatrixWorld(),Ne.makeTranslation(-sn.x,-sn.y,-sn.z),Yc.multiplyMatrices(pe.projectionMatrix,pe.matrixWorldInverse),U._frustum.setFromProjectionMatrix(Yc,pe.coordinateSystem,pe.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)r.setRenderTarget(U.map,Q),r.clear();else{Q===0&&(r.setRenderTarget(U.map),r.clear());const pe=U.getViewport(Q);s.set(a.x*pe.x,a.y*pe.y,a.x*pe.z,a.y*pe.w),L.viewport(s)}i=U.getFrustum(Q),x(A,_,Me,F,this.type)}U.isPointLightShadow!==!0&&this.type===Br&&M(U,_),U.needsUpdate=!1}m=this.type,p.needsUpdate=!1,r.setRenderTarget(R,w,C)};function M(E,A){const _=e.update(v);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null?E.mapPass=new $t(n.x,n.y,{format:ji,type:hi}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(A,null,_,h,v,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value.set(E.map.width,E.map.height),f.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(A,null,_,f,v,null)}function T(E,A,_,R){let w=null;const C=_.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)w=C;else if(w=_.isPointLight===!0?c:o,r.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const L=w.uuid,I=A.uuid;let D=l[L];D===void 0&&(D={},l[L]=D);let N=D[I];N===void 0&&(N=w.clone(),D[I]=N,A.addEventListener("dispose",S)),w=N}if(w.visible=A.visible,w.wireframe=A.wireframe,R===Br?w.side=A.shadowSide!==null?A.shadowSide:A.side:w.side=A.shadowSide!==null?A.shadowSide:u[A.side],w.alphaMap=A.alphaMap,w.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,w.map=A.map,w.clipShadows=A.clipShadows,w.clippingPlanes=A.clippingPlanes,w.clipIntersection=A.clipIntersection,w.displacementMap=A.displacementMap,w.displacementScale=A.displacementScale,w.displacementBias=A.displacementBias,w.wireframeLinewidth=A.wireframeLinewidth,w.linewidth=A.linewidth,_.isPointLight===!0&&w.isMeshDistanceMaterial===!0){const L=r.properties.get(w);L.light=_}return w}function x(E,A,_,R,w){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&w===Br)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,E.matrixWorld);const L=e.update(E),I=E.material;if(Array.isArray(I)){const D=L.groups;for(let N=0,F=D.length;N<F;N++){const U=D[N],Z=I[U.materialIndex];if(Z&&Z.visible){const H=T(E,Z,R,w);E.onBeforeShadow(r,E,A,_,L,H,U),r.renderBufferDirect(_,null,L,H,E,U),E.onAfterShadow(r,E,A,_,L,H,U)}}}else if(I.visible){const D=T(E,I,R,w);E.onBeforeShadow(r,E,A,_,L,D,null),r.renderBufferDirect(_,null,L,D,E,null),E.onAfterShadow(r,E,A,_,L,D,null)}}const C=E.children;for(let L=0,I=C.length;L<I;L++)x(C[L],A,_,R,w)}function S(E){E.target.removeEventListener("dispose",S);for(const A in l){const _=l[A],R=E.target.uuid;R in _&&(_[R].dispose(),delete _[R])}}}function P0(r,e){function t(){let k=!1;const ee=new it;let ne=null;const fe=new it(0,0,0,0);return{setMask:function(xe){ne!==xe&&!k&&(r.colorMask(xe,xe,xe,xe),ne=xe)},setLocked:function(xe){k=xe},setClear:function(xe,te,Re,ve,ft){ft===!0&&(xe*=ve,te*=ve,Re*=ve),ee.set(xe,te,Re,ve),fe.equals(ee)===!1&&(r.clearColor(xe,te,Re,ve),fe.copy(ee))},reset:function(){k=!1,ne=null,fe.set(-1,0,0,0)}}}function i(){let k=!1,ee=!1,ne=null,fe=null,xe=null;return{setReversed:function(te){if(ee!==te){const Re=e.get("EXT_clip_control");te?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),ee=te;const ve=xe;xe=null,this.setClear(ve)}},getReversed:function(){return ee},setTest:function(te){te?K(r.DEPTH_TEST):me(r.DEPTH_TEST)},setMask:function(te){ne!==te&&!k&&(r.depthMask(te),ne=te)},setFunc:function(te){if(ee&&(te=ld[te]),fe!==te){switch(te){case Ha:r.depthFunc(r.NEVER);break;case Ga:r.depthFunc(r.ALWAYS);break;case Va:r.depthFunc(r.LESS);break;case Gr:r.depthFunc(r.LEQUAL);break;case Wa:r.depthFunc(r.EQUAL);break;case Xa:r.depthFunc(r.GEQUAL);break;case qa:r.depthFunc(r.GREATER);break;case ja:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}fe=te}},setLocked:function(te){k=te},setClear:function(te){xe!==te&&(xe=te,ee&&(te=1-te),r.clearDepth(te))},reset:function(){k=!1,ne=null,fe=null,xe=null,ee=!1}}}function n(){let k=!1,ee=null,ne=null,fe=null,xe=null,te=null,Re=null,ve=null,ft=null;return{setTest:function(je){k||(je?K(r.STENCIL_TEST):me(r.STENCIL_TEST))},setMask:function(je){ee!==je&&!k&&(r.stencilMask(je),ee=je)},setFunc:function(je,qt,ii){(ne!==je||fe!==qt||xe!==ii)&&(r.stencilFunc(je,qt,ii),ne=je,fe=qt,xe=ii)},setOp:function(je,qt,ii){(te!==je||Re!==qt||ve!==ii)&&(r.stencilOp(je,qt,ii),te=je,Re=qt,ve=ii)},setLocked:function(je){k=je},setClear:function(je){ft!==je&&(r.clearStencil(je),ft=je)},reset:function(){k=!1,ee=null,ne=null,fe=null,xe=null,te=null,Re=null,ve=null,ft=null}}}const a=new t,s=new i,o=new n,c=new WeakMap,l=new WeakMap;let d={},u={},h={},f=new WeakMap,g=[],v=null,p=!1,m=null,M=null,T=null,x=null,S=null,E=null,A=null,_=new We(0,0,0),R=0,w=!1,C=null,L=null,I=null,D=null,N=null;const F=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,Z=0;const H=r.getParameter(r.VERSION);H.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(H)[1]),U=Z>=1):H.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),U=Z>=2);let q=null,Q={};const Me=r.getParameter(r.SCISSOR_BOX),pe=r.getParameter(r.VIEWPORT),Ne=new it().fromArray(Me),ie=new it().fromArray(pe);function oe(k,ee,ne,fe){const xe=new Uint8Array(4),te=r.createTexture();r.bindTexture(k,te),r.texParameteri(k,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(k,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Re=0;Re<ne;Re++)k===r.TEXTURE_3D||k===r.TEXTURE_2D_ARRAY?r.texImage3D(ee,0,r.RGBA,1,1,fe,0,r.RGBA,r.UNSIGNED_BYTE,xe):r.texImage2D(ee+Re,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,xe);return te}const Y={};Y[r.TEXTURE_2D]=oe(r.TEXTURE_2D,r.TEXTURE_2D,1),Y[r.TEXTURE_CUBE_MAP]=oe(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[r.TEXTURE_2D_ARRAY]=oe(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Y[r.TEXTURE_3D]=oe(r.TEXTURE_3D,r.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),K(r.DEPTH_TEST),s.setFunc(Gr),Mt(!1),ht(pl),K(r.CULL_FACE),Fe(vi);function K(k){d[k]!==!0&&(r.enable(k),d[k]=!0)}function me(k){d[k]!==!1&&(r.disable(k),d[k]=!1)}function Ce(k,ee){return h[k]!==ee?(r.bindFramebuffer(k,ee),h[k]=ee,k===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=ee),k===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=ee),!0):!1}function ge(k,ee){let ne=g,fe=!1;if(k){ne=f.get(ee),ne===void 0&&(ne=[],f.set(ee,ne));const xe=k.textures;if(ne.length!==xe.length||ne[0]!==r.COLOR_ATTACHMENT0){for(let te=0,Re=xe.length;te<Re;te++)ne[te]=r.COLOR_ATTACHMENT0+te;ne.length=xe.length,fe=!0}}else ne[0]!==r.BACK&&(ne[0]=r.BACK,fe=!0);fe&&r.drawBuffers(ne)}function Te(k){return v!==k?(r.useProgram(k),v=k,!0):!1}const Ze={[Di]:r.FUNC_ADD,[Ru]:r.FUNC_SUBTRACT,[Cu]:r.FUNC_REVERSE_SUBTRACT};Ze[Lu]=r.MIN,Ze[Pu]=r.MAX;const qe={[Du]:r.ZERO,[Hr]:r.ONE,[Uu]:r.SRC_COLOR,[vl]:r.SRC_ALPHA,[Bu]:r.SRC_ALPHA_SATURATE,[Ou]:r.DST_COLOR,[Nu]:r.DST_ALPHA,[Iu]:r.ONE_MINUS_SRC_COLOR,[lr]:r.ONE_MINUS_SRC_ALPHA,[ku]:r.ONE_MINUS_DST_COLOR,[Fu]:r.ONE_MINUS_DST_ALPHA,[zu]:r.CONSTANT_COLOR,[Hu]:r.ONE_MINUS_CONSTANT_COLOR,[Gu]:r.CONSTANT_ALPHA,[Vu]:r.ONE_MINUS_CONSTANT_ALPHA};function Fe(k,ee,ne,fe,xe,te,Re,ve,ft,je){if(k===vi){p===!0&&(me(r.BLEND),p=!1);return}if(p===!1&&(K(r.BLEND),p=!0),k!==za){if(k!==m||je!==w){if((M!==Di||S!==Di)&&(r.blendEquation(r.FUNC_ADD),M=Di,S=Di),je)switch(k){case zr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case fl:r.blendFunc(r.ONE,r.ONE);break;case ml:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case gl:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Xe("WebGLState: Invalid blending: ",k);break}else switch(k){case zr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case fl:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case ml:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case gl:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",k);break}T=null,x=null,E=null,A=null,_.set(0,0,0),R=0,m=k,w=je}return}xe=xe||ee,te=te||ne,Re=Re||fe,(ee!==M||xe!==S)&&(r.blendEquationSeparate(Ze[ee],Ze[xe]),M=ee,S=xe),(ne!==T||fe!==x||te!==E||Re!==A)&&(r.blendFuncSeparate(qe[ne],qe[fe],qe[te],qe[Re]),T=ne,x=fe,E=te,A=Re),(ve.equals(_)===!1||ft!==R)&&(r.blendColor(ve.r,ve.g,ve.b,ft),_.copy(ve),R=ft),m=k,w=!1}function vt(k,ee){k.side===jt?me(r.CULL_FACE):K(r.CULL_FACE);let ne=k.side===Ut;ee&&(ne=!ne),Mt(ne),k.blending===zr&&k.transparent===!1?Fe(vi):Fe(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),s.setFunc(k.depthFunc),s.setTest(k.depthTest),s.setMask(k.depthWrite),a.setMask(k.colorWrite);const fe=k.stencilWrite;o.setTest(fe),fe&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Dt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?K(r.SAMPLE_ALPHA_TO_COVERAGE):me(r.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(k){C!==k&&(k?r.frontFace(r.CW):r.frontFace(r.CCW),C=k)}function ht(k){k!==Eu?(K(r.CULL_FACE),k!==L&&(k===pl?r.cullFace(r.BACK):k===Tu?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):me(r.CULL_FACE),L=k}function _t(k){k!==I&&(U&&r.lineWidth(k),I=k)}function Dt(k,ee,ne){k?(K(r.POLYGON_OFFSET_FILL),(D!==ee||N!==ne)&&(D=ee,N=ne,s.getReversed()&&(ee=-ee),r.polygonOffset(ee,ne))):me(r.POLYGON_OFFSET_FILL)}function rt(k){k?K(r.SCISSOR_TEST):me(r.SCISSOR_TEST)}function ut(k){k===void 0&&(k=r.TEXTURE0+F-1),q!==k&&(r.activeTexture(k),q=k)}function B(k,ee,ne){ne===void 0&&(q===null?ne=r.TEXTURE0+F-1:ne=q);let fe=Q[ne];fe===void 0&&(fe={type:void 0,texture:void 0},Q[ne]=fe),(fe.type!==k||fe.texture!==ee)&&(q!==ne&&(r.activeTexture(ne),q=ne),r.bindTexture(k,ee||Y[k]),fe.type=k,fe.texture=ee)}function wt(){const k=Q[q];k!==void 0&&k.type!==void 0&&(r.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Ye(){try{r.compressedTexImage2D(...arguments)}catch(k){Xe("WebGLState:",k)}}function P(){try{r.compressedTexImage3D(...arguments)}catch(k){Xe("WebGLState:",k)}}function y(){try{r.texSubImage2D(...arguments)}catch(k){Xe("WebGLState:",k)}}function G(){try{r.texSubImage3D(...arguments)}catch(k){Xe("WebGLState:",k)}}function j(){try{r.compressedTexSubImage2D(...arguments)}catch(k){Xe("WebGLState:",k)}}function J(){try{r.compressedTexSubImage3D(...arguments)}catch(k){Xe("WebGLState:",k)}}function le(){try{r.texStorage2D(...arguments)}catch(k){Xe("WebGLState:",k)}}function he(){try{r.texStorage3D(...arguments)}catch(k){Xe("WebGLState:",k)}}function z(){try{r.texImage2D(...arguments)}catch(k){Xe("WebGLState:",k)}}function se(){try{r.texImage3D(...arguments)}catch(k){Xe("WebGLState:",k)}}function ce(k){return u[k]!==void 0?u[k]:r.getParameter(k)}function be(k,ee){u[k]!==ee&&(r.pixelStorei(k,ee),u[k]=ee)}function re(k){Ne.equals(k)===!1&&(r.scissor(k.x,k.y,k.z,k.w),Ne.copy(k))}function De(k){ie.equals(k)===!1&&(r.viewport(k.x,k.y,k.z,k.w),ie.copy(k))}function Ae(k,ee){let ne=l.get(ee);ne===void 0&&(ne=new WeakMap,l.set(ee,ne));let fe=ne.get(k);fe===void 0&&(fe=r.getUniformBlockIndex(ee,k.name),ne.set(k,fe))}function Ue(k,ee){const ne=l.get(ee).get(k);c.get(ee)!==ne&&(r.uniformBlockBinding(ee,ne,k.__bindingPointIndex),c.set(ee,ne))}function Oe(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),s.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),d={},u={},q=null,Q={},h={},f=new WeakMap,g=[],v=null,p=!1,m=null,M=null,T=null,x=null,S=null,E=null,A=null,_=new We(0,0,0),R=0,w=!1,C=null,L=null,I=null,D=null,N=null,Ne.set(0,0,r.canvas.width,r.canvas.height),ie.set(0,0,r.canvas.width,r.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:K,disable:me,bindFramebuffer:Ce,drawBuffers:ge,useProgram:Te,setBlending:Fe,setMaterial:vt,setFlipSided:Mt,setCullFace:ht,setLineWidth:_t,setPolygonOffset:Dt,setScissorTest:rt,activeTexture:ut,bindTexture:B,unbindTexture:wt,compressedTexImage2D:Ye,compressedTexImage3D:P,texImage2D:z,texImage3D:se,pixelStorei:be,getParameter:ce,updateUBOMapping:Ae,uniformBlockBinding:Ue,texStorage2D:le,texStorage3D:he,texSubImage2D:y,texSubImage3D:G,compressedTexSubImage2D:j,compressedTexSubImage3D:J,scissor:re,viewport:De,reset:Oe}}function D0(r,e,t,i,n,a,s){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ge,d=new WeakMap,u=new Set;let h;const f=new WeakMap;let g=!1;try{g=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(P,y){return g?new OffscreenCanvas(P,y):Nn("canvas")}function p(P,y,G){let j=1;const J=Ye(P);if((J.width>G||J.height>G)&&(j=G/Math.max(J.width,J.height)),j<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const le=Math.floor(j*J.width),he=Math.floor(j*J.height);h===void 0&&(h=v(le,he));const z=y?v(le,he):h;return z.width=le,z.height=he,z.getContext("2d").drawImage(P,0,0,le,he),Pe("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+le+"x"+he+")."),z}else return"data"in P&&Pe("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),P;return P}function m(P){return P.generateMipmaps}function M(P){r.generateMipmap(P)}function T(P){return P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?r.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function x(P,y,G,j,J,le=!1){if(P!==null){if(r[P]!==void 0)return r[P];Pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let he;j&&(he=e.get("EXT_texture_norm16"),he||Pe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let z=y;if(y===r.RED&&(G===r.FLOAT&&(z=r.R32F),G===r.HALF_FLOAT&&(z=r.R16F),G===r.UNSIGNED_BYTE&&(z=r.R8),G===r.UNSIGNED_SHORT&&he&&(z=he.R16_EXT),G===r.SHORT&&he&&(z=he.R16_SNORM_EXT)),y===r.RED_INTEGER&&(G===r.UNSIGNED_BYTE&&(z=r.R8UI),G===r.UNSIGNED_SHORT&&(z=r.R16UI),G===r.UNSIGNED_INT&&(z=r.R32UI),G===r.BYTE&&(z=r.R8I),G===r.SHORT&&(z=r.R16I),G===r.INT&&(z=r.R32I)),y===r.RG&&(G===r.FLOAT&&(z=r.RG32F),G===r.HALF_FLOAT&&(z=r.RG16F),G===r.UNSIGNED_BYTE&&(z=r.RG8),G===r.UNSIGNED_SHORT&&he&&(z=he.RG16_EXT),G===r.SHORT&&he&&(z=he.RG16_SNORM_EXT)),y===r.RG_INTEGER&&(G===r.UNSIGNED_BYTE&&(z=r.RG8UI),G===r.UNSIGNED_SHORT&&(z=r.RG16UI),G===r.UNSIGNED_INT&&(z=r.RG32UI),G===r.BYTE&&(z=r.RG8I),G===r.SHORT&&(z=r.RG16I),G===r.INT&&(z=r.RG32I)),y===r.RGB_INTEGER&&(G===r.UNSIGNED_BYTE&&(z=r.RGB8UI),G===r.UNSIGNED_SHORT&&(z=r.RGB16UI),G===r.UNSIGNED_INT&&(z=r.RGB32UI),G===r.BYTE&&(z=r.RGB8I),G===r.SHORT&&(z=r.RGB16I),G===r.INT&&(z=r.RGB32I)),y===r.RGBA_INTEGER&&(G===r.UNSIGNED_BYTE&&(z=r.RGBA8UI),G===r.UNSIGNED_SHORT&&(z=r.RGBA16UI),G===r.UNSIGNED_INT&&(z=r.RGBA32UI),G===r.BYTE&&(z=r.RGBA8I),G===r.SHORT&&(z=r.RGBA16I),G===r.INT&&(z=r.RGBA32I)),y===r.RGB&&(G===r.UNSIGNED_SHORT&&he&&(z=he.RGB16_EXT),G===r.SHORT&&he&&(z=he.RGB16_SNORM_EXT),G===r.UNSIGNED_INT_5_9_9_9_REV&&(z=r.RGB9_E5),G===r.UNSIGNED_INT_10F_11F_11F_REV&&(z=r.R11F_G11F_B10F)),y===r.RGBA){const se=le?Dn:He.getTransfer(J);G===r.FLOAT&&(z=r.RGBA32F),G===r.HALF_FLOAT&&(z=r.RGBA16F),G===r.UNSIGNED_BYTE&&(z=se===$e?r.SRGB8_ALPHA8:r.RGBA8),G===r.UNSIGNED_SHORT&&he&&(z=he.RGBA16_EXT),G===r.SHORT&&he&&(z=he.RGBA16_SNORM_EXT),G===r.UNSIGNED_SHORT_4_4_4_4&&(z=r.RGBA4),G===r.UNSIGNED_SHORT_5_5_5_1&&(z=r.RGB5_A1)}return(z===r.R16F||z===r.R32F||z===r.RG16F||z===r.RG32F||z===r.RGBA16F||z===r.RGBA32F)&&e.get("EXT_color_buffer_float"),z}function S(P,y){let G;return P?y===null||y===li||y===Wr?G=r.DEPTH24_STENCIL8:y===ci?G=r.DEPTH32F_STENCIL8:y===Vr&&(G=r.DEPTH24_STENCIL8,Pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===li||y===Wr?G=r.DEPTH_COMPONENT24:y===ci?G=r.DEPTH_COMPONENT32F:y===Vr&&(G=r.DEPTH_COMPONENT16),G}function E(P,y){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==bt&&P.minFilter!==xt?Math.log2(Math.max(y.width,y.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?y.mipmaps.length:1}function A(P){const y=P.target;y.removeEventListener("dispose",A),R(y),y.isVideoTexture&&d.delete(y),y.isHTMLTexture&&u.delete(y)}function _(P){const y=P.target;y.removeEventListener("dispose",_),C(y)}function R(P){const y=i.get(P);if(y.__webglInit===void 0)return;const G=P.source,j=f.get(G);if(j){const J=j[y.__cacheKey];J.usedTimes--,J.usedTimes===0&&w(P),Object.keys(j).length===0&&f.delete(G)}i.remove(P)}function w(P){const y=i.get(P);r.deleteTexture(y.__webglTexture);const G=P.source,j=f.get(G);delete j[y.__cacheKey],s.memory.textures--}function C(P){const y=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(y.__webglFramebuffer[j]))for(let J=0;J<y.__webglFramebuffer[j].length;J++)r.deleteFramebuffer(y.__webglFramebuffer[j][J]);else r.deleteFramebuffer(y.__webglFramebuffer[j]);y.__webglDepthbuffer&&r.deleteRenderbuffer(y.__webglDepthbuffer[j])}else{if(Array.isArray(y.__webglFramebuffer))for(let j=0;j<y.__webglFramebuffer.length;j++)r.deleteFramebuffer(y.__webglFramebuffer[j]);else r.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&r.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&r.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let j=0;j<y.__webglColorRenderbuffer.length;j++)y.__webglColorRenderbuffer[j]&&r.deleteRenderbuffer(y.__webglColorRenderbuffer[j]);y.__webglDepthRenderbuffer&&r.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const G=P.textures;for(let j=0,J=G.length;j<J;j++){const le=i.get(G[j]);le.__webglTexture&&(r.deleteTexture(le.__webglTexture),s.memory.textures--),i.remove(G[j])}i.remove(P)}let L=0;function I(){L=0}function D(){return L}function N(P){L=P}function F(){const P=L;return P>=n.maxTextures&&Pe("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+n.maxTextures),L+=1,P}function U(P){const y=[];return y.push(P.wrapS),y.push(P.wrapT),y.push(P.wrapR||0),y.push(P.magFilter),y.push(P.minFilter),y.push(P.anisotropy),y.push(P.internalFormat),y.push(P.format),y.push(P.type),y.push(P.generateMipmaps),y.push(P.premultiplyAlpha),y.push(P.flipY),y.push(P.unpackAlignment),y.push(P.colorSpace),y.join()}function Z(P,y){const G=i.get(P);if(P.isVideoTexture&&B(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){const j=P.image;if(j===null)Pe("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)Pe("WebGLRenderer: Texture marked for update but image is incomplete");else{me(G,P,y);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,G.__webglTexture,r.TEXTURE0+y)}function H(P,y){const G=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){me(G,P,y);return}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,G.__webglTexture,r.TEXTURE0+y)}function q(P,y){const G=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){me(G,P,y);return}t.bindTexture(r.TEXTURE_3D,G.__webglTexture,r.TEXTURE0+y)}function Q(P,y){const G=i.get(P);if(P.isCubeDepthTexture!==!0&&P.version>0&&G.__version!==P.version){Ce(G,P,y);return}t.bindTexture(r.TEXTURE_CUBE_MAP,G.__webglTexture,r.TEXTURE0+y)}const Me={[Za]:r.REPEAT,[_i]:r.CLAMP_TO_EDGE,[Ja]:r.MIRRORED_REPEAT},pe={[bt]:r.NEAREST,[qu]:r.NEAREST_MIPMAP_NEAREST,[En]:r.NEAREST_MIPMAP_LINEAR,[xt]:r.LINEAR,[Ka]:r.LINEAR_MIPMAP_NEAREST,[xi]:r.LINEAR_MIPMAP_LINEAR},Ne={[Ku]:r.NEVER,[rd]:r.ALWAYS,[Qu]:r.LESS,[Fs]:r.LEQUAL,[ed]:r.EQUAL,[Os]:r.GEQUAL,[td]:r.GREATER,[id]:r.NOTEQUAL};function ie(P,y){if(y.type===ci&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===xt||y.magFilter===Ka||y.magFilter===En||y.magFilter===xi||y.minFilter===xt||y.minFilter===Ka||y.minFilter===En||y.minFilter===xi)&&Pe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(P,r.TEXTURE_WRAP_S,Me[y.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,Me[y.wrapT]),(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)&&r.texParameteri(P,r.TEXTURE_WRAP_R,Me[y.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,pe[y.magFilter]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,pe[y.minFilter]),y.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,Ne[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===bt||y.minFilter!==En&&y.minFilter!==xi||y.type===ci&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");r.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,n.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function oe(P,y){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,y.addEventListener("dispose",A));const j=y.source;let J=f.get(j);J===void 0&&(J={},f.set(j,J));const le=U(y);if(le!==P.__cacheKey){J[le]===void 0&&(J[le]={texture:r.createTexture(),usedTimes:0},s.memory.textures++,G=!0),J[le].usedTimes++;const he=J[P.__cacheKey];he!==void 0&&(J[P.__cacheKey].usedTimes--,he.usedTimes===0&&w(y)),P.__cacheKey=le,P.__webglTexture=J[le].texture}return G}function Y(P,y,G){return Math.floor(Math.floor(P/G)/y)}function K(P,y,G,j){const J=P.updateRanges;if(J.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,y.width,y.height,G,j,y.data);else{J.sort((ce,be)=>ce.start-be.start);let le=0;for(let ce=1;ce<J.length;ce++){const be=J[le],re=J[ce],De=be.start+be.count,Ae=Y(re.start,y.width,4),Ue=Y(be.start,y.width,4);re.start<=De+1&&Ae===Ue&&Y(re.start+re.count-1,y.width,4)===Ae?be.count=Math.max(be.count,re.start+re.count-be.start):(++le,J[le]=re)}J.length=le+1;const he=t.getParameter(r.UNPACK_ROW_LENGTH),z=t.getParameter(r.UNPACK_SKIP_PIXELS),se=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,y.width);for(let ce=0,be=J.length;ce<be;ce++){const re=J[ce],De=Math.floor(re.start/4),Ae=Math.ceil(re.count/4),Ue=De%y.width,Oe=Math.floor(De/y.width),k=Ae;t.pixelStorei(r.UNPACK_SKIP_PIXELS,Ue),t.pixelStorei(r.UNPACK_SKIP_ROWS,Oe),t.texSubImage2D(r.TEXTURE_2D,0,Ue,Oe,k,1,G,j,y.data)}P.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,he),t.pixelStorei(r.UNPACK_SKIP_PIXELS,z),t.pixelStorei(r.UNPACK_SKIP_ROWS,se)}}function me(P,y,G){let j=r.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(j=r.TEXTURE_2D_ARRAY),y.isData3DTexture&&(j=r.TEXTURE_3D);const J=oe(P,y),le=y.source;t.bindTexture(j,P.__webglTexture,r.TEXTURE0+G);const he=i.get(le);if(le.version!==he.__version||J===!0){if(t.activeTexture(r.TEXTURE0+G),!(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)){const ee=He.getPrimaries(He.workingColorSpace),ne=y.colorSpace===Ui?null:He.getPrimaries(y.colorSpace),fe=y.colorSpace===Ui||ee===ne?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe)}t.pixelStorei(r.UNPACK_ALIGNMENT,y.unpackAlignment);let z=p(y.image,!1,n.maxTextureSize);z=wt(y,z);const se=a.convert(y.format,y.colorSpace),ce=a.convert(y.type);let be=x(y.internalFormat,se,ce,y.normalized,y.colorSpace,y.isVideoTexture);ie(j,y);let re;const De=y.mipmaps,Ae=y.isVideoTexture!==!0,Ue=he.__version===void 0||J===!0,Oe=le.dataReady,k=E(y,z);if(y.isDepthTexture)be=S(y.format===qi,y.type),Ue&&(Ae?t.texStorage2D(r.TEXTURE_2D,1,be,z.width,z.height):t.texImage2D(r.TEXTURE_2D,0,be,z.width,z.height,0,se,ce,null));else if(y.isDataTexture)if(De.length>0){Ae&&Ue&&t.texStorage2D(r.TEXTURE_2D,k,be,De[0].width,De[0].height);for(let ee=0,ne=De.length;ee<ne;ee++)re=De[ee],Ae?Oe&&t.texSubImage2D(r.TEXTURE_2D,ee,0,0,re.width,re.height,se,ce,re.data):t.texImage2D(r.TEXTURE_2D,ee,be,re.width,re.height,0,se,ce,re.data);y.generateMipmaps=!1}else Ae?(Ue&&t.texStorage2D(r.TEXTURE_2D,k,be,z.width,z.height),Oe&&K(y,z,se,ce)):t.texImage2D(r.TEXTURE_2D,0,be,z.width,z.height,0,se,ce,z.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Ae&&Ue&&t.texStorage3D(r.TEXTURE_2D_ARRAY,k,be,De[0].width,De[0].height,z.depth);for(let ee=0,ne=De.length;ee<ne;ee++)if(re=De[ee],y.format!==Yt)if(se!==null)if(Ae){if(Oe)if(y.layerUpdates.size>0){const fe=xc(re.width,re.height,y.format,y.type);for(const xe of y.layerUpdates){const te=re.data.subarray(xe*fe/re.data.BYTES_PER_ELEMENT,(xe+1)*fe/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ee,0,0,xe,re.width,re.height,1,se,te)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ee,0,0,0,re.width,re.height,z.depth,se,re.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ee,be,re.width,re.height,z.depth,0,re.data,0,0);else Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ae?Oe&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ee,0,0,0,re.width,re.height,z.depth,se,ce,re.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ee,be,re.width,re.height,z.depth,0,se,ce,re.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{Ae&&Ue&&t.texStorage2D(r.TEXTURE_2D,k,be,De[0].width,De[0].height);for(let ee=0,ne=De.length;ee<ne;ee++)re=De[ee],y.format!==Yt?se!==null?Ae?Oe&&t.compressedTexSubImage2D(r.TEXTURE_2D,ee,0,0,re.width,re.height,se,re.data):t.compressedTexImage2D(r.TEXTURE_2D,ee,be,re.width,re.height,0,re.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ae?Oe&&t.texSubImage2D(r.TEXTURE_2D,ee,0,0,re.width,re.height,se,ce,re.data):t.texImage2D(r.TEXTURE_2D,ee,be,re.width,re.height,0,se,ce,re.data)}else if(y.isDataArrayTexture)if(Ae){if(Ue&&t.texStorage3D(r.TEXTURE_2D_ARRAY,k,be,z.width,z.height,z.depth),Oe)if(y.layerUpdates.size>0){const ee=xc(z.width,z.height,y.format,y.type);for(const ne of y.layerUpdates){const fe=z.data.subarray(ne*ee/z.data.BYTES_PER_ELEMENT,(ne+1)*ee/z.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ne,z.width,z.height,1,se,ce,fe)}y.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,z.width,z.height,z.depth,se,ce,z.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,be,z.width,z.height,z.depth,0,se,ce,z.data);else if(y.isData3DTexture)Ae?(Ue&&t.texStorage3D(r.TEXTURE_3D,k,be,z.width,z.height,z.depth),Oe&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,z.width,z.height,z.depth,se,ce,z.data)):t.texImage3D(r.TEXTURE_3D,0,be,z.width,z.height,z.depth,0,se,ce,z.data);else if(y.isFramebufferTexture){if(Ue)if(Ae)t.texStorage2D(r.TEXTURE_2D,k,be,z.width,z.height);else{let ee=z.width,ne=z.height;for(let fe=0;fe<k;fe++)t.texImage2D(r.TEXTURE_2D,fe,be,ee,ne,0,se,ce,null),ee>>=1,ne>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in r){const ee=r.canvas;if(ee.hasAttribute("layoutsubtree")||ee.setAttribute("layoutsubtree","true"),z.parentNode!==ee){ee.appendChild(z),u.add(y),ee.onpaint=ne=>{const fe=ne.changedElements;for(const xe of u)fe.includes(xe.image)&&(xe.needsUpdate=!0)},ee.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,z);else{const ne=r.RGBA,fe=r.RGBA,xe=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,ne,fe,xe,z)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(De.length>0){if(Ae&&Ue){const ee=Ye(De[0]);t.texStorage2D(r.TEXTURE_2D,k,be,ee.width,ee.height)}for(let ee=0,ne=De.length;ee<ne;ee++)re=De[ee],Ae?Oe&&t.texSubImage2D(r.TEXTURE_2D,ee,0,0,se,ce,re):t.texImage2D(r.TEXTURE_2D,ee,be,se,ce,re);y.generateMipmaps=!1}else if(Ae){if(Ue){const ee=Ye(z);t.texStorage2D(r.TEXTURE_2D,k,be,ee.width,ee.height)}Oe&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,se,ce,z)}else t.texImage2D(r.TEXTURE_2D,0,be,se,ce,z);m(y)&&M(j),he.__version=le.version,y.onUpdate&&y.onUpdate(y)}P.__version=y.version}function Ce(P,y,G){if(y.image.length!==6)return;const j=oe(P,y),J=y.source;t.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+G);const le=i.get(J);if(J.version!==le.__version||j===!0){t.activeTexture(r.TEXTURE0+G);const he=He.getPrimaries(He.workingColorSpace),z=y.colorSpace===Ui?null:He.getPrimaries(y.colorSpace),se=y.colorSpace===Ui||he===z?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);const ce=y.isCompressedTexture||y.image[0].isCompressedTexture,be=y.image[0]&&y.image[0].isDataTexture,re=[];for(let te=0;te<6;te++)!ce&&!be?re[te]=p(y.image[te],!0,n.maxCubemapSize):re[te]=be?y.image[te].image:y.image[te],re[te]=wt(y,re[te]);const De=re[0],Ae=a.convert(y.format,y.colorSpace),Ue=a.convert(y.type),Oe=x(y.internalFormat,Ae,Ue,y.normalized,y.colorSpace),k=y.isVideoTexture!==!0,ee=le.__version===void 0||j===!0,ne=J.dataReady;let fe=E(y,De);ie(r.TEXTURE_CUBE_MAP,y);let xe;if(ce){k&&ee&&t.texStorage2D(r.TEXTURE_CUBE_MAP,fe,Oe,De.width,De.height);for(let te=0;te<6;te++){xe=re[te].mipmaps;for(let Re=0;Re<xe.length;Re++){const ve=xe[Re];y.format!==Yt?Ae!==null?k?ne&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re,0,0,ve.width,ve.height,Ae,ve.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re,Oe,ve.width,ve.height,0,ve.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?ne&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re,0,0,ve.width,ve.height,Ae,Ue,ve.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re,Oe,ve.width,ve.height,0,Ae,Ue,ve.data)}}}else{if(xe=y.mipmaps,k&&ee){xe.length>0&&fe++;const te=Ye(re[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,fe,Oe,te.width,te.height)}for(let te=0;te<6;te++)if(be){k?ne&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,re[te].width,re[te].height,Ae,Ue,re[te].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Oe,re[te].width,re[te].height,0,Ae,Ue,re[te].data);for(let Re=0;Re<xe.length;Re++){const ve=xe[Re].image[te].image;k?ne&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re+1,0,0,ve.width,ve.height,Ae,Ue,ve.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re+1,Oe,ve.width,ve.height,0,Ae,Ue,ve.data)}}else{k?ne&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Ae,Ue,re[te]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Oe,Ae,Ue,re[te]);for(let Re=0;Re<xe.length;Re++){const ve=xe[Re];k?ne&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re+1,0,0,Ae,Ue,ve.image[te]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re+1,Oe,Ae,Ue,ve.image[te])}}}m(y)&&M(r.TEXTURE_CUBE_MAP),le.__version=J.version,y.onUpdate&&y.onUpdate(y)}P.__version=y.version}function ge(P,y,G,j,J,le){const he=a.convert(G.format,G.colorSpace),z=a.convert(G.type),se=x(G.internalFormat,he,z,G.normalized,G.colorSpace),ce=i.get(y),be=i.get(G);if(be.__renderTarget=y,!ce.__hasExternalTextures){const re=Math.max(1,y.width>>le),De=Math.max(1,y.height>>le);J===r.TEXTURE_3D||J===r.TEXTURE_2D_ARRAY?t.texImage3D(J,le,se,re,De,y.depth,0,he,z,null):t.texImage2D(J,le,se,re,De,0,he,z,null)}t.bindFramebuffer(r.FRAMEBUFFER,P),ut(y)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,j,J,be.__webglTexture,0,rt(y)):(J===r.TEXTURE_2D||J>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,j,J,be.__webglTexture,le),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Te(P,y,G){if(r.bindRenderbuffer(r.RENDERBUFFER,P),y.depthBuffer){const j=y.depthTexture,J=j&&j.isDepthTexture?j.type:null,le=S(y.stencilBuffer,J),he=y.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;ut(y)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,rt(y),le,y.width,y.height):G?r.renderbufferStorageMultisample(r.RENDERBUFFER,rt(y),le,y.width,y.height):r.renderbufferStorage(r.RENDERBUFFER,le,y.width,y.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,he,r.RENDERBUFFER,P)}else{const j=y.textures;for(let J=0;J<j.length;J++){const le=j[J],he=a.convert(le.format,le.colorSpace),z=a.convert(le.type),se=x(le.internalFormat,he,z,le.normalized,le.colorSpace);ut(y)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,rt(y),se,y.width,y.height):G?r.renderbufferStorageMultisample(r.RENDERBUFFER,rt(y),se,y.width,y.height):r.renderbufferStorage(r.RENDERBUFFER,se,y.width,y.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ze(P,y,G){const j=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,P),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const J=i.get(y.depthTexture);if(J.__renderTarget=y,(!J.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),j){if(J.__webglInit===void 0&&(J.__webglInit=!0,y.depthTexture.addEventListener("dispose",A)),J.__webglTexture===void 0){J.__webglTexture=r.createTexture(),t.bindTexture(r.TEXTURE_CUBE_MAP,J.__webglTexture),ie(r.TEXTURE_CUBE_MAP,y.depthTexture);const ce=a.convert(y.depthTexture.format),be=a.convert(y.depthTexture.type);let re;y.depthTexture.format===yi?re=r.DEPTH_COMPONENT24:y.depthTexture.format===qi&&(re=r.DEPTH24_STENCIL8);for(let De=0;De<6;De++)r.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,re,y.width,y.height,0,ce,be,null)}}else Z(y.depthTexture,0);const le=J.__webglTexture,he=rt(y),z=j?r.TEXTURE_CUBE_MAP_POSITIVE_X+G:r.TEXTURE_2D,se=y.depthTexture.format===qi?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(y.depthTexture.format===yi)ut(y)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,se,z,le,0,he):r.framebufferTexture2D(r.FRAMEBUFFER,se,z,le,0);else if(y.depthTexture.format===qi)ut(y)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,se,z,le,0,he):r.framebufferTexture2D(r.FRAMEBUFFER,se,z,le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qe(P){const y=i.get(P),G=P.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==P.depthTexture){const j=P.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),j){const J=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,j.removeEventListener("dispose",J)};j.addEventListener("dispose",J),y.__depthDisposeCallback=J}y.__boundDepthTexture=j}if(P.depthTexture&&!y.__autoAllocateDepthBuffer)if(G)for(let j=0;j<6;j++)Ze(y.__webglFramebuffer[j],P,j);else{const j=P.texture.mipmaps;j&&j.length>0?Ze(y.__webglFramebuffer[0],P,0):Ze(y.__webglFramebuffer,P,0)}else if(G){y.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer[j]),y.__webglDepthbuffer[j]===void 0)y.__webglDepthbuffer[j]=r.createRenderbuffer(),Te(y.__webglDepthbuffer[j],P,!1);else{const J=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,le=y.__webglDepthbuffer[j];r.bindRenderbuffer(r.RENDERBUFFER,le),r.framebufferRenderbuffer(r.FRAMEBUFFER,J,r.RENDERBUFFER,le)}}else{const j=P.texture.mipmaps;if(j&&j.length>0?t.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=r.createRenderbuffer(),Te(y.__webglDepthbuffer,P,!1);else{const J=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,le=y.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,le),r.framebufferRenderbuffer(r.FRAMEBUFFER,J,r.RENDERBUFFER,le)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Fe(P,y,G){const j=i.get(P);y!==void 0&&ge(j.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),G!==void 0&&qe(P)}function vt(P){const y=P.texture,G=i.get(P),j=i.get(y);P.addEventListener("dispose",_);const J=P.textures,le=P.isWebGLCubeRenderTarget===!0,he=J.length>1;if(he||(j.__webglTexture===void 0&&(j.__webglTexture=r.createTexture()),j.__version=y.version,s.memory.textures++),le){G.__webglFramebuffer=[];for(let z=0;z<6;z++)if(y.mipmaps&&y.mipmaps.length>0){G.__webglFramebuffer[z]=[];for(let se=0;se<y.mipmaps.length;se++)G.__webglFramebuffer[z][se]=r.createFramebuffer()}else G.__webglFramebuffer[z]=r.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){G.__webglFramebuffer=[];for(let z=0;z<y.mipmaps.length;z++)G.__webglFramebuffer[z]=r.createFramebuffer()}else G.__webglFramebuffer=r.createFramebuffer();if(he)for(let z=0,se=J.length;z<se;z++){const ce=i.get(J[z]);ce.__webglTexture===void 0&&(ce.__webglTexture=r.createTexture(),s.memory.textures++)}if(P.samples>0&&ut(P)===!1){G.__webglMultisampledFramebuffer=r.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let z=0;z<J.length;z++){const se=J[z];G.__webglColorRenderbuffer[z]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,G.__webglColorRenderbuffer[z]);const ce=a.convert(se.format,se.colorSpace),be=a.convert(se.type),re=x(se.internalFormat,ce,be,se.normalized,se.colorSpace,P.isXRRenderTarget===!0),De=rt(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,De,re,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+z,r.RENDERBUFFER,G.__webglColorRenderbuffer[z])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=r.createRenderbuffer(),Te(G.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(le){t.bindTexture(r.TEXTURE_CUBE_MAP,j.__webglTexture),ie(r.TEXTURE_CUBE_MAP,y);for(let z=0;z<6;z++)if(y.mipmaps&&y.mipmaps.length>0)for(let se=0;se<y.mipmaps.length;se++)ge(G.__webglFramebuffer[z][se],P,y,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+z,se);else ge(G.__webglFramebuffer[z],P,y,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+z,0);m(y)&&M(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(he){for(let z=0,se=J.length;z<se;z++){const ce=J[z],be=i.get(ce);let re=r.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(re=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(re,be.__webglTexture),ie(re,ce),ge(G.__webglFramebuffer,P,ce,r.COLOR_ATTACHMENT0+z,re,0),m(ce)&&M(re)}t.unbindTexture()}else{let z=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(z=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(z,j.__webglTexture),ie(z,y),y.mipmaps&&y.mipmaps.length>0)for(let se=0;se<y.mipmaps.length;se++)ge(G.__webglFramebuffer[se],P,y,r.COLOR_ATTACHMENT0,z,se);else ge(G.__webglFramebuffer,P,y,r.COLOR_ATTACHMENT0,z,0);m(y)&&M(z),t.unbindTexture()}P.depthBuffer&&qe(P)}function Mt(P){const y=P.textures;for(let G=0,j=y.length;G<j;G++){const J=y[G];if(m(J)){const le=T(P),he=i.get(J).__webglTexture;t.bindTexture(le,he),M(le),t.unbindTexture()}}}const ht=[],_t=[];function Dt(P){if(P.samples>0){if(ut(P)===!1){const y=P.textures,G=P.width,j=P.height;let J=r.COLOR_BUFFER_BIT;const le=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,he=i.get(P),z=y.length>1;if(z)for(let ce=0;ce<y.length;ce++)t.bindFramebuffer(r.FRAMEBUFFER,he.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ce,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,he.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ce,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer);const se=P.texture.mipmaps;se&&se.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let ce=0;ce<y.length;ce++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(J|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(J|=r.STENCIL_BUFFER_BIT)),z){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,he.__webglColorRenderbuffer[ce]);const be=i.get(y[ce]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,be,0)}r.blitFramebuffer(0,0,G,j,0,0,G,j,J,r.NEAREST),c===!0&&(ht.length=0,_t.length=0,ht.push(r.COLOR_ATTACHMENT0+ce),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&(ht.push(le),_t.push(le),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,_t)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ht))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),z)for(let ce=0;ce<y.length;ce++){t.bindFramebuffer(r.FRAMEBUFFER,he.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ce,r.RENDERBUFFER,he.__webglColorRenderbuffer[ce]);const be=i.get(y[ce]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,he.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ce,r.TEXTURE_2D,be,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){const y=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[y])}}}function rt(P){return Math.min(n.maxSamples,P.samples)}function ut(P){const y=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function B(P){const y=s.render.frame;d.get(P)!==y&&(d.set(P,y),P.update())}function wt(P,y){const G=P.colorSpace,j=P.format,J=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==Xr&&G!==Ui&&(He.getTransfer(G)===$e?(j!==Yt||J!==Ht)&&Pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",G)),y}function Ye(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=I,this.getTextureUnits=D,this.setTextureUnits=N,this.setTexture2D=Z,this.setTexture2DArray=H,this.setTexture3D=q,this.setTextureCube=Q,this.rebindTextures=Fe,this.setupRenderTarget=vt,this.updateRenderTargetMipmap=Mt,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=ut,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function U0(r,e){function t(i,n=Ui){let a;const s=He.getTransfer(n);if(i===Ht)return r.UNSIGNED_BYTE;if(i===es)return r.UNSIGNED_SHORT_4_4_4_4;if(i===ts)return r.UNSIGNED_SHORT_5_5_5_1;if(i===Cl)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===Ll)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===Al)return r.BYTE;if(i===Rl)return r.SHORT;if(i===Vr)return r.UNSIGNED_SHORT;if(i===Qa)return r.INT;if(i===li)return r.UNSIGNED_INT;if(i===ci)return r.FLOAT;if(i===hi)return r.HALF_FLOAT;if(i===Pl)return r.ALPHA;if(i===Dl)return r.RGB;if(i===Yt)return r.RGBA;if(i===yi)return r.DEPTH_COMPONENT;if(i===qi)return r.DEPTH_STENCIL;if(i===Ul)return r.RED;if(i===is)return r.RED_INTEGER;if(i===ji)return r.RG;if(i===rs)return r.RG_INTEGER;if(i===ns)return r.RGBA_INTEGER;if(i===Tn||i===An||i===Rn||i===Cn)if(s===$e)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Tn)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===An)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Rn)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Cn)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Tn)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===An)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Rn)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Cn)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===as||i===ss||i===os||i===ls)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===as)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ss)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===os)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ls)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===cs||i===hs||i===us||i===ds||i===ps||i===Ln||i===fs)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===cs||i===hs)return s===$e?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===us)return s===$e?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===ds)return a.COMPRESSED_R11_EAC;if(i===ps)return a.COMPRESSED_SIGNED_R11_EAC;if(i===Ln)return a.COMPRESSED_RG11_EAC;if(i===fs)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ms||i===gs||i===vs||i===_s||i===xs||i===ys||i===Ms||i===Ss||i===bs||i===ws||i===Es||i===Ts||i===As||i===Rs)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===ms)return s===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===gs)return s===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===vs)return s===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===_s)return s===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xs)return s===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ys)return s===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ms)return s===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ss)return s===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===bs)return s===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ws)return s===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Es)return s===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ts)return s===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===As)return s===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Rs)return s===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Cs||i===Ls||i===Ps)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===Cs)return s===$e?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ls)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ps)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ds||i===Us||i===Pn||i===Is)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===Ds)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Us)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Pn)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Is)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Wr?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:t}}const I0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,N0=`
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

}`;class F0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new dc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new di({vertexShader:I0,fragmentShader:N0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ei(new va(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class O0 extends Yi{constructor(e,t){super();const i=this;let n=null,a=1,s=null,o="local-floor",c=1,l=null,d=null,u=null,h=null,f=null,g=null;const v=typeof XRWebGLBinding<"u",p=new F0,m={},M=t.getContextAttributes();let T=null,x=null;const S=[],E=[],A=new Ge;let _=null,R=null;const w=new Wt;w.viewport=new it;const C=new Wt;C.viewport=new it;const L=[w,C],I=new Wd;let D=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let K=S[Y];return K===void 0&&(K=new js,S[Y]=K),K.getTargetRaySpace()},this.getControllerGrip=function(Y){let K=S[Y];return K===void 0&&(K=new js,S[Y]=K),K.getGripSpace()},this.getHand=function(Y){let K=S[Y];return K===void 0&&(K=new js,S[Y]=K),K.getHandSpace()};function F(Y){const K=E.indexOf(Y.inputSource);if(K===-1)return;const me=S[K];me!==void 0&&(me.update(Y.inputSource,Y.frame,l||s),me.dispatchEvent({type:Y.type,data:Y.inputSource}))}function U(){n.removeEventListener("select",F),n.removeEventListener("selectstart",F),n.removeEventListener("selectend",F),n.removeEventListener("squeeze",F),n.removeEventListener("squeezestart",F),n.removeEventListener("squeezeend",F),n.removeEventListener("end",U),n.removeEventListener("inputsourceschange",Z);for(let Y=0;Y<S.length;Y++){const K=E[Y];K!==null&&(E[Y]=null,S[Y].disconnect(K))}D=null,N=null,p.reset();for(const Y in m)delete m[Y];if(e.setRenderTarget(T),f=null,h=null,u=null,n=null,x=null,oe.stop(),i.isPresenting=!1,e.setPixelRatio(_),e.setSize(A.width,A.height,!1),R!==null){const Y=R.camera;Y.fov=R.fov,Y.zoom=R.zoom,Y.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){a=Y,i.isPresenting===!0&&Pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&Pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(n,t)),u},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(Y){if(n=Y,n!==null){if(T=e.getRenderTarget(),n.addEventListener("select",F),n.addEventListener("selectstart",F),n.addEventListener("selectend",F),n.addEventListener("squeeze",F),n.addEventListener("squeezestart",F),n.addEventListener("squeezeend",F),n.addEventListener("end",U),n.addEventListener("inputsourceschange",Z),M.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let K=null,me=null,Ce=null;M.depth&&(Ce=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=M.stencil?qi:yi,me=M.stencil?Wr:li);const ge={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:a};u=this.getBinding(),h=u.createProjectionLayer(ge),n.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),x=new $t(h.textureWidth,h.textureHeight,{format:Yt,type:Ht,depthTexture:new rn(h.textureWidth,h.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const K={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(n,t,K),n.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new $t(f.framebufferWidth,f.framebufferHeight,{format:Yt,type:Ht,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,s=await n.requestReferenceSpace(o),oe.setContext(n),oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function Z(Y){for(let K=0;K<Y.removed.length;K++){const me=Y.removed[K],Ce=E.indexOf(me);Ce>=0&&(E[Ce]=null,S[Ce].disconnect(me))}for(let K=0;K<Y.added.length;K++){const me=Y.added[K];let Ce=E.indexOf(me);if(Ce===-1){for(let Te=0;Te<S.length;Te++)if(Te>=E.length){E.push(me),Ce=Te;break}else if(E[Te]===null){E[Te]=me,Ce=Te;break}if(Ce===-1)break}const ge=S[Ce];ge&&ge.connect(me)}}const H=new X,q=new X;function Q(Y,K,me){H.setFromMatrixPosition(K.matrixWorld),q.setFromMatrixPosition(me.matrixWorld);const Ce=H.distanceTo(q),ge=K.projectionMatrix.elements,Te=me.projectionMatrix.elements,Ze=ge[14]/(ge[10]-1),qe=ge[14]/(ge[10]+1),Fe=(ge[9]+1)/ge[5],vt=(ge[9]-1)/ge[5],Mt=(ge[8]-1)/ge[0],ht=(Te[8]+1)/Te[0],_t=Ze*Mt,Dt=Ze*ht,rt=Ce/(-Mt+ht),ut=rt*-Mt;if(K.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(ut),Y.translateZ(rt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),ge[10]===-1)Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const B=Ze+rt,wt=qe+rt,Ye=_t-ut,P=Dt+(Ce-ut),y=Fe*qe/wt*B,G=vt*qe/wt*B;Y.projectionMatrix.makePerspective(Ye,P,y,G,B,wt),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function Me(Y,K){K===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(K.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(n===null)return;let K=Y.near,me=Y.far;p.texture!==null&&(p.depthNear>0&&(K=p.depthNear),p.depthFar>0&&(me=p.depthFar)),I.near=C.near=w.near=K,I.far=C.far=w.far=me,(D!==I.near||N!==I.far)&&(n.updateRenderState({depthNear:I.near,depthFar:I.far}),D=I.near,N=I.far),I.layers.mask=Y.layers.mask|6,w.layers.mask=I.layers.mask&-5,C.layers.mask=I.layers.mask&-3;const Ce=Y.parent,ge=I.cameras;Me(I,Ce);for(let Te=0;Te<ge.length;Te++)Me(ge[Te],Ce);ge.length===2?Q(I,w,C):I.projectionMatrix.copy(w.projectionMatrix),R===null&&Y.isPerspectiveCamera&&(R={camera:Y,fov:Y.fov,zoom:Y.zoom}),pe(Y,I,Ce)};function pe(Y,K,me){me===null?Y.matrix.copy(K.matrixWorld):(Y.matrix.copy(me.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(K.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Bs*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&f===null))return c},this.setFoveation=function(Y){c=Y,h!==null&&(h.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(I)},this.getCameraTexture=function(Y){return m[Y]};let Ne=null;function ie(Y,K){if(d=K.getViewerPose(l||s),g=K,d!==null){const me=d.views;f!==null&&(e.setRenderTargetFramebuffer(x,f.framebuffer),e.setRenderTarget(x));let Ce=!1;me.length!==I.cameras.length&&(I.cameras.length=0,Ce=!0);for(let Te=0;Te<me.length;Te++){const Ze=me[Te];let qe=null;if(f!==null)qe=f.getViewport(Ze);else{const vt=u.getViewSubImage(h,Ze);qe=vt.viewport,Te===0&&(e.setRenderTargetTextures(x,vt.colorTexture,vt.depthStencilTexture),e.setRenderTarget(x))}let Fe=L[Te];Fe===void 0&&(Fe=new Wt,Fe.layers.enable(Te),Fe.viewport=new it,L[Te]=Fe),Fe.matrix.fromArray(Ze.transform.matrix),Fe.matrix.decompose(Fe.position,Fe.quaternion,Fe.scale),Fe.projectionMatrix.fromArray(Ze.projectionMatrix),Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert(),Fe.viewport.set(qe.x,qe.y,qe.width,qe.height),Te===0&&(I.matrix.copy(Fe.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ce===!0&&I.cameras.push(Fe)}const ge=n.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&v){u=i.getBinding();const Te=u.getDepthInformation(me[0]);Te&&Te.isValid&&Te.texture&&p.init(Te,n.renderState)}if(ge&&ge.includes("camera-access")&&v){e.state.unbindTexture(),u=i.getBinding();for(let Te=0;Te<me.length;Te++){const Ze=me[Te].camera;if(Ze){let qe=m[Ze];qe||(qe=new dc,m[Ze]=qe);const Fe=u.getCameraImage(Ze);qe.sourceTexture=Fe}}}}for(let me=0;me<S.length;me++){const Ce=E[me],ge=S[me];Ce!==null&&ge!==void 0&&ge.update(Ce,K,l||s)}Ne&&Ne(Y,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),g=null}const oe=new yc;oe.setAnimationLoop(ie),this.setAnimationLoop=function(Y){Ne=Y},this.dispose=function(){}}}const k0=new ot,$c=new Ie;$c.set(-1,0,0,0,1,0,0,0,1);function B0(r,e){function t(p,m){p.matrixAutoUpdate===!0&&p.updateMatrix(),m.value.copy(p.matrix)}function i(p,m){m.color.getRGB(p.fogColor.value,fc(r)),m.isFog?(p.fogNear.value=m.near,p.fogFar.value=m.far):m.isFogExp2&&(p.fogDensity.value=m.density)}function n(p,m,M,T,x){m.isNodeMaterial?m.uniformsNeedUpdate=!1:m.isMeshBasicMaterial?a(p,m):m.isMeshLambertMaterial?(a(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshToonMaterial?(a(p,m),u(p,m)):m.isMeshPhongMaterial?(a(p,m),d(p,m),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)):m.isMeshStandardMaterial?(a(p,m),h(p,m),m.isMeshPhysicalMaterial&&f(p,m,x)):m.isMeshMatcapMaterial?(a(p,m),g(p,m)):m.isMeshDepthMaterial?a(p,m):m.isMeshDistanceMaterial?(a(p,m),v(p,m)):m.isMeshNormalMaterial?a(p,m):m.isLineBasicMaterial?(s(p,m),m.isLineDashedMaterial&&o(p,m)):m.isPointsMaterial?c(p,m,M,T):m.isSpriteMaterial?l(p,m):m.isShadowMaterial?(p.color.value.copy(m.color),p.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function a(p,m){p.opacity.value=m.opacity,m.color&&p.diffuse.value.copy(m.color),m.emissive&&p.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.bumpMap&&(p.bumpMap.value=m.bumpMap,t(m.bumpMap,p.bumpMapTransform),p.bumpScale.value=m.bumpScale,m.side===Ut&&(p.bumpScale.value*=-1)),m.normalMap&&(p.normalMap.value=m.normalMap,t(m.normalMap,p.normalMapTransform),p.normalScale.value.copy(m.normalScale),m.side===Ut&&p.normalScale.value.negate()),m.displacementMap&&(p.displacementMap.value=m.displacementMap,t(m.displacementMap,p.displacementMapTransform),p.displacementScale.value=m.displacementScale,p.displacementBias.value=m.displacementBias),m.emissiveMap&&(p.emissiveMap.value=m.emissiveMap,t(m.emissiveMap,p.emissiveMapTransform)),m.specularMap&&(p.specularMap.value=m.specularMap,t(m.specularMap,p.specularMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest);const M=e.get(m),T=M.envMap,x=M.envMapRotation;T&&(p.envMap.value=T,p.envMapRotation.value.setFromMatrix4(k0.makeRotationFromEuler(x)).transpose(),T.isCubeTexture&&T.isRenderTargetTexture===!1&&p.envMapRotation.value.premultiply($c),p.reflectivity.value=m.reflectivity,p.ior.value=m.ior,p.refractionRatio.value=m.refractionRatio),m.lightMap&&(p.lightMap.value=m.lightMap,p.lightMapIntensity.value=m.lightMapIntensity,t(m.lightMap,p.lightMapTransform)),m.aoMap&&(p.aoMap.value=m.aoMap,p.aoMapIntensity.value=m.aoMapIntensity,t(m.aoMap,p.aoMapTransform))}function s(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform))}function o(p,m){p.dashSize.value=m.dashSize,p.totalSize.value=m.dashSize+m.gapSize,p.scale.value=m.scale}function c(p,m,M,T){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.size.value=m.size*M,p.scale.value=T*.5,m.map&&(p.map.value=m.map,t(m.map,p.uvTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function l(p,m){p.diffuse.value.copy(m.color),p.opacity.value=m.opacity,p.rotation.value=m.rotation,m.map&&(p.map.value=m.map,t(m.map,p.mapTransform)),m.alphaMap&&(p.alphaMap.value=m.alphaMap,t(m.alphaMap,p.alphaMapTransform)),m.alphaTest>0&&(p.alphaTest.value=m.alphaTest)}function d(p,m){p.specular.value.copy(m.specular),p.shininess.value=Math.max(m.shininess,1e-4)}function u(p,m){m.gradientMap&&(p.gradientMap.value=m.gradientMap)}function h(p,m){p.metalness.value=m.metalness,m.metalnessMap&&(p.metalnessMap.value=m.metalnessMap,t(m.metalnessMap,p.metalnessMapTransform)),p.roughness.value=m.roughness,m.roughnessMap&&(p.roughnessMap.value=m.roughnessMap,t(m.roughnessMap,p.roughnessMapTransform)),m.envMap&&(p.envMapIntensity.value=m.envMapIntensity)}function f(p,m,M){p.ior.value=m.ior,m.sheen>0&&(p.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),p.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(p.sheenColorMap.value=m.sheenColorMap,t(m.sheenColorMap,p.sheenColorMapTransform)),m.sheenRoughnessMap&&(p.sheenRoughnessMap.value=m.sheenRoughnessMap,t(m.sheenRoughnessMap,p.sheenRoughnessMapTransform))),m.clearcoat>0&&(p.clearcoat.value=m.clearcoat,p.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(p.clearcoatMap.value=m.clearcoatMap,t(m.clearcoatMap,p.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,t(m.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(p.clearcoatNormalMap.value=m.clearcoatNormalMap,t(m.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===Ut&&p.clearcoatNormalScale.value.negate())),m.dispersion>0&&(p.dispersion.value=m.dispersion),m.retroreflectivity>0&&(p.retroreflectivity.value=m.retroreflectivity),m.iridescence>0&&(p.iridescence.value=m.iridescence,p.iridescenceIOR.value=m.iridescenceIOR,p.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(p.iridescenceMap.value=m.iridescenceMap,t(m.iridescenceMap,p.iridescenceMapTransform)),m.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=m.iridescenceThicknessMap,t(m.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),m.transmission>0&&(p.transmission.value=m.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),m.transmissionMap&&(p.transmissionMap.value=m.transmissionMap,t(m.transmissionMap,p.transmissionMapTransform)),p.thickness.value=m.thickness,m.thicknessMap&&(p.thicknessMap.value=m.thicknessMap,t(m.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=m.attenuationDistance,p.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(p.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(p.anisotropyMap.value=m.anisotropyMap,t(m.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=m.specularIntensity,p.specularColor.value.copy(m.specularColor),m.specularColorMap&&(p.specularColorMap.value=m.specularColorMap,t(m.specularColorMap,p.specularColorMapTransform)),m.specularIntensityMap&&(p.specularIntensityMap.value=m.specularIntensityMap,t(m.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,m){m.matcap&&(p.matcap.value=m.matcap)}function v(p,m){const M=e.get(m).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function z0(r,e,t,i){let n={},a={},s=[];const o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,S){const E=S.program;i.uniformBlockBinding(x,E)}function l(x,S){let E=n[x.id];E===void 0&&(p(x),E=d(x),n[x.id]=E,x.addEventListener("dispose",M));const A=S.program;i.updateUBOMapping(x,A);const _=e.render.frame;a[x.id]!==_&&(h(x),a[x.id]=_)}function d(x){const S=u();x.__bindingPointIndex=S;const E=r.createBuffer(),A=x.__size,_=x.usage;return r.bindBuffer(r.UNIFORM_BUFFER,E),r.bufferData(r.UNIFORM_BUFFER,A,_),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,S,E),E}function u(){for(let x=0;x<o;x++)if(s.indexOf(x)===-1)return s.push(x),x;return Xe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(x){const S=n[x.id],E=x.uniforms,A=x.__cache;r.bindBuffer(r.UNIFORM_BUFFER,S);for(let _=0,R=E.length;_<R;_++){const w=E[_];if(Array.isArray(w))for(let C=0,L=w.length;C<L;C++)f(w[C],_,C,A);else f(w,_,0,A)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function f(x,S,E,A){if(v(x,S,E,A)===!0){const _=x.__offset,R=x.value;if(Array.isArray(R)){let w=0;for(let C=0;C<R.length;C++){const L=R[C],I=m(L);g(L,x.__data,w),typeof L!="number"&&typeof L!="boolean"&&!L.isMatrix3&&!ArrayBuffer.isView(L)&&(w+=I.storage/Float32Array.BYTES_PER_ELEMENT)}}else g(R,x.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,_,x.__data)}}function g(x,S,E){typeof x=="number"||typeof x=="boolean"?S[0]=x:x.isMatrix3?(S[0]=x.elements[0],S[1]=x.elements[1],S[2]=x.elements[2],S[3]=0,S[4]=x.elements[3],S[5]=x.elements[4],S[6]=x.elements[5],S[7]=0,S[8]=x.elements[6],S[9]=x.elements[7],S[10]=x.elements[8],S[11]=0):ArrayBuffer.isView(x)?S.set(new x.constructor(x.buffer,x.byteOffset,S.length)):x.toArray(S,E)}function v(x,S,E,A){const _=x.value,R=S+"_"+E;if(A[R]===void 0)return typeof _=="number"||typeof _=="boolean"?A[R]=_:ArrayBuffer.isView(_)?A[R]=_.slice():A[R]=_.clone(),!0;{const w=A[R];if(typeof _=="number"||typeof _=="boolean"){if(w!==_)return A[R]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(w.equals(_)===!1)return w.copy(_),!0}}return!1}function p(x){const S=x.uniforms;let E=0;const A=16;for(let R=0,w=S.length;R<w;R++){const C=Array.isArray(S[R])?S[R]:[S[R]];for(let L=0,I=C.length;L<I;L++){const D=C[L],N=Array.isArray(D.value)?D.value:[D.value];for(let F=0,U=N.length;F<U;F++){const Z=N[F],H=m(Z),q=E%A,Q=q%H.boundary,Me=q+Q;E+=Q,Me!==0&&A-Me<H.storage&&(E+=A-Me),D.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=E,E+=H.storage}}}const _=E%A;return _>0&&(E+=A-_),x.__size=E,x.__cache={},this}function m(x){const S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=48,S.storage=48):x.isMatrix4?(S.boundary=64,S.storage=64):x.isTexture?Pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(S.boundary=16,S.storage=x.byteLength):Pe("WebGLRenderer: Unsupported uniform value type.",x),S}function M(x){const S=x.target;S.removeEventListener("dispose",M);const E=s.indexOf(S.__bindingPointIndex);s.splice(E,1),r.deleteBuffer(n[S.id]),delete n[S.id],delete a[S.id]}function T(){for(const x in n)r.deleteBuffer(n[x]);s=[],n={},a={}}return{bind:c,update:l,dispose:T}}const H0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let mi=null;function G0(){return mi===null&&(mi=new Pd(H0,16,16,ji,hi),mi.name="DFG_LUT",mi.minFilter=xt,mi.magFilter=xt,mi.wrapS=_i,mi.wrapT=_i,mi.generateMipmaps=!1,mi.needsUpdate=!0),mi}class V0{constructor(e={}){const{canvas:t=sd(),context:i=null,depth:n=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:f=Ht}=e;this.isWebGLRenderer=!0;let g;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");g=i.getContextAttributes().alpha}else g=s;const v=f,p=new Set([ns,rs,is]),m=new Set([Ht,li,Vr,Wr,es,ts]),M=new Uint32Array(4),T=new Int32Array(4),x=new X;let S=null,E=null;const A=[],_=[];let R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const w=this;let C=!1,L=null,I=null,D=null,N=null;this._outputColorSpace=Gt;let F=0,U=0,Z=null,H=-1,q=null;const Q=new it,Me=new it;let pe=null;const Ne=new We(0);let ie=0,oe=t.width,Y=t.height,K=1,me=null,Ce=null;const ge=new it(0,0,oe,Y),Te=new it(0,0,oe,Y);let Ze=!1;const qe=new ac;let Fe=!1,vt=!1;const Mt=new ot,ht=new X,_t=new it,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let rt=!1;function ut(){return Z===null?K:1}let B=i;function wt(b,O){return t.getContext(b,O)}let Ye,P,y,G,j,J,le,he,z,se,ce,be,re,De,Ae,Ue,Oe,k,ee,ne,fe,xe,te;try{const b={alpha:!0,depth:n,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ba}`),t.addEventListener("webglcontextlost",ft,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",qt,!1),B===null){const O="webgl2";if(B=wt(O,b),B===null)throw wt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Re()}catch(b){throw t.removeEventListener("webglcontextlost",ft,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",qt,!1),Xe("WebGLRenderer: "+b.message),b}function Re(){Ye=new Gm(B),Ye.init(),fe=new U0(B,Ye),P=new Dm(B,Ye,e,fe),y=new P0(B,Ye),P.reversedDepthBuffer&&h&&y.buffers.depth.setReversed(!0),I=B.createFramebuffer(),D=B.createFramebuffer(),N=B.createFramebuffer(),G=new Xm(B),j=new v0,J=new D0(B,Ye,y,j,P,fe,G),le=new Hm(w),he=new qd(B),xe=new Lm(B,he),z=new Vm(B,he,G,xe),se=new jm(B,z,he,xe,G),k=new qm(B,P,J),Ae=new Um(j),ce=new g0(w,le,Ye,P,xe,Ae),be=new B0(w,j),re=new x0,De=new E0(Ye),Oe=new Cm(w,le,y,se,g,c),Ue=new L0(w,se,P),te=new z0(B,G,P,y),ee=new Pm(B,Ye,G),ne=new Wm(B,Ye,G),G.programs=ce.programs,w.capabilities=P,w.extensions=Ye,w.properties=j,w.renderLists=re,w.shadowMap=Ue,w.state=y,w.info=G}v!==Ht&&(R=new $m(v,t.width,t.height,o,n,a));const ve=new O0(w,B);this.xr=ve,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const b=Ye.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Ye.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(b){b!==void 0&&(K=b,this.setSize(oe,Y,!1))},this.getSize=function(b){return b.set(oe,Y)},this.setSize=function(b,O,$=!0){if(ve.isPresenting){Pe("WebGLRenderer: Can't change size while VR device is presenting.");return}oe=b,Y=O,t.width=Math.floor(b*K),t.height=Math.floor(O*K),$===!0&&(t.style.width=b+"px",t.style.height=O+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,b,O)},this.getDrawingBufferSize=function(b){return b.set(oe*K,Y*K).floor()},this.setDrawingBufferSize=function(b,O,$){oe=b,Y=O,K=$,t.width=Math.floor(b*$),t.height=Math.floor(O*$),this.setViewport(0,0,b,O)},this.setEffects=function(b){if(v===Ht){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let O=0;O<b.length;O++)if(b[O].isOutputPass===!0){Pe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(Q)},this.getViewport=function(b){return b.copy(ge)},this.setViewport=function(b,O,$,W){b.isVector4?ge.set(b.x,b.y,b.z,b.w):ge.set(b,O,$,W),y.viewport(Q.copy(ge).multiplyScalar(K).round())},this.getScissor=function(b){return b.copy(Te)},this.setScissor=function(b,O,$,W){b.isVector4?Te.set(b.x,b.y,b.z,b.w):Te.set(b,O,$,W),y.scissor(Me.copy(Te).multiplyScalar(K).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(b){y.setScissorTest(Ze=b)},this.setOpaqueSort=function(b){me=b},this.setTransparentSort=function(b){Ce=b},this.getClearColor=function(b){return b.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(b=!0,O=!0,$=!0){let W=0;if(b){let V=!1;if(Z!==null){const ae=Z.texture.format;V=p.has(ae)}if(V){const ae=Z.texture.type,de=m.has(ae),_e=Oe.getClearColor(),Se=Oe.getClearAlpha(),Le=_e.r,Be=_e.g,Ve=_e.b;de?(M[0]=Le,M[1]=Be,M[2]=Ve,M[3]=Se,B.clearBufferuiv(B.COLOR,0,M)):(T[0]=Le,T[1]=Be,T[2]=Ve,T[3]=Se,B.clearBufferiv(B.COLOR,0,T))}else W|=B.COLOR_BUFFER_BIT}O&&(W|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(W|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&B.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),L=b},this.dispose=function(){t.removeEventListener("webglcontextlost",ft,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",qt,!1),Oe.dispose(),re.dispose(),De.dispose(),j.dispose(),le.dispose(),se.dispose(),xe.dispose(),te.dispose(),ce.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",Uo),ve.removeEventListener("sessionend",Io),zi.stop()};function ft(b){b.preventDefault(),Fl("WebGLRenderer: Context Lost."),C=!0}function je(){Fl("WebGLRenderer: Context Restored."),C=!1;const b=G.autoReset,O=Ue.enabled,$=Ue.autoUpdate,W=Ue.needsUpdate,V=Ue.type;Re(),G.autoReset=b,Ue.enabled=O,Ue.autoUpdate=$,Ue.needsUpdate=W,Ue.type=V}function qt(b){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ii(b){const O=b.target;O.removeEventListener("dispose",ii),xh(O)}function xh(b){yh(b),j.remove(b)}function yh(b){const O=j.get(b).programs;O!==void 0&&(O.forEach(function($){ce.releaseProgram($)}),b.isShaderMaterial&&ce.releaseShaderCache(b))}this.renderBufferDirect=function(b,O,$,W,V,ae){O===null&&(O=Dt);const de=V.isMesh&&V.matrixWorld.determinantAffine()<0,_e=bh(b,O,$,W,V);y.setMaterial(W,de);let Se=$.index,Le=1;if(W.wireframe===!0){if(Se=z.getWireframeAttribute($),Se===void 0)return;Le=2}const Be=$.drawRange,Ve=$.attributes.position;let Ee=Be.start*Le,Je=(Be.start+Be.count)*Le;ae!==null&&(Ee=Math.max(Ee,ae.start*Le),Je=Math.min(Je,(ae.start+ae.count)*Le)),Se!==null?(Ee=Math.max(Ee,0),Je=Math.min(Je,Se.count)):Ve!=null&&(Ee=Math.max(Ee,0),Je=Math.min(Je,Ve.count));const dt=Je-Ee;if(dt<0||dt===1/0)return;xe.setup(V,W,_e,$,Se);let et,tt=ee;if(Se!==null&&(et=he.get(Se),tt=ne,tt.setIndex(et)),V.isMesh)W.wireframe===!0?(y.setLineWidth(W.wireframeLinewidth*ut()),tt.setMode(B.LINES)):tt.setMode(B.TRIANGLES);else if(V.isLine){let at=W.linewidth;at===void 0&&(at=1),y.setLineWidth(at*ut()),V.isLineSegments?tt.setMode(B.LINES):V.isLineLoop?tt.setMode(B.LINE_LOOP):tt.setMode(B.LINE_STRIP)}else V.isPoints?tt.setMode(B.POINTS):V.isSprite&&tt.setMode(B.TRIANGLES);if(V.isBatchedMesh)if(Ye.get("WEBGL_multi_draw"))tt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const at=V._multiDrawStarts,we=V._multiDrawCounts,Ct=V._multiDrawCount,Hi=Se?he.get(Se).bytesPerElement:1,kt=j.get(W).currentProgram.getUniforms();for(let ri=0;ri<Ct;ri++)kt.setValue(B,"_gl_DrawID",ri),tt.render(at[ri]/Hi,we[ri])}else if(V.isInstancedMesh)tt.renderInstances(Ee,dt,V.count);else if($.isInstancedBufferGeometry){const at=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,we=Math.min($.instanceCount,at);tt.renderInstances(Ee,dt,we)}else tt.render(Ee,dt)};function Do(b,O,$,W){L!==null&&b.isNodeMaterial&&L.setObject(W,b),Fe===!0&&Ae.setState(b,$,!1),b.transparent===!0&&b.side===jt&&b.forceSinglePass===!1?(b.side=Ut,b.needsUpdate=!0,hn(b,O,W),b.side=Wi,b.needsUpdate=!0,hn(b,O,W),b.side=jt):hn(b,O,W)}this.compile=function(b,O,$=null){$===null&&($=b),L!==null&&L.renderStart(b,O,$),E=De.get($),E.init(O),_.push(E),$.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(E.pushLight(V),V.castShadow&&E.pushShadow(V))}),b!==$&&b.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(E.pushLight(V),V.castShadow&&E.pushShadow(V))}),E.setupLights(),L!==null&&L.updateLights(E.state.lightsArray),vt=this.localClippingEnabled,Fe=Ae.init(this.clippingPlanes,vt),Fe===!0&&Ae.setGlobalState(this.clippingPlanes,O),L!==null&&Ue.render(E.state.shadowsArray,$,O);const W=new Set;return b.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const ae=V.material;if(ae)if(Array.isArray(ae))for(let de=0;de<ae.length;de++){const _e=ae[de];Do(_e,$,O,V),W.add(_e)}else Do(ae,$,O,V),W.add(ae)}),E=_.pop(),L!==null&&L.renderEnd(),W},this.compileAsync=function(b,O,$=null){const W=this.compile(b,O,$);return new Promise(V=>{function ae(){if(W.forEach(function(de){const _e=j.get(de).currentProgram;(_e===void 0||_e.isReady())&&W.delete(de)}),W.size===0){V(b);return}setTimeout(ae,10)}Ye.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let _a=null;function Mh(b){_a&&_a(b)}function Uo(){zi.stop()}function Io(){zi.start()}const zi=new yc;zi.setAnimationLoop(Mh),typeof self<"u"&&zi.setContext(self),this.setAnimationLoop=function(b){_a=b,ve.setAnimationLoop(b),b===null?zi.stop():zi.start()},ve.addEventListener("sessionstart",Uo),ve.addEventListener("sessionend",Io),this.render=function(b,O){if(O!==void 0&&O.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;L!==null&&L.renderStart(b,O);const $=ve.enabled===!0&&ve.isPresenting===!0,W=R!==null&&(Z===null||$)&&R.begin(w,Z);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(O),O=ve.getCamera()),b.isScene===!0&&b.onBeforeRender(w,b,O,Z),E=De.get(b,_.length),E.init(O),E.state.textureUnits=J.getTextureUnits(),_.push(E),Mt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),qe.setFromProjectionMatrix(Mt,ui,O.reversedDepth),vt=this.localClippingEnabled,Fe=Ae.init(this.clippingPlanes,vt),S=re.get(b,A.length),S.init(),A.push(S),ve.enabled===!0&&ve.isPresenting===!0){const ae=w.xr.getDepthSensingMesh();ae!==null&&xa(ae,O,-1/0,w.sortObjects)}xa(b,O,0,w.sortObjects),S.finish(),L!==null&&L.updateLights(E.state.lightsArray),w.sortObjects===!0&&S.sort(me,Ce),rt=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,rt&&Oe.addToRenderList(S,b),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Fe===!0&&Ae.beginShadows();const V=E.state.shadowsArray;if(Ue.render(V,b,O),Fe===!0&&Ae.endShadows(),(W&&R.hasRenderPass())===!1){const ae=S.opaque,de=S.transmissive;if(E.setupLights(),O.isArrayCamera){const _e=O.cameras;if(de.length>0)for(let Se=0,Le=_e.length;Se<Le;Se++){const Be=_e[Se];Fo(ae,de,b,Be)}rt&&Oe.render(b);for(let Se=0,Le=_e.length;Se<Le;Se++){const Be=_e[Se];No(S,b,Be,Be.viewport)}}else de.length>0&&Fo(ae,de,b,O),rt&&Oe.render(b),No(S,b,O)}Z!==null&&U===0&&(J.updateMultisampleRenderTarget(Z),J.updateRenderTargetMipmap(Z)),W&&R.end(w),b.isScene===!0&&b.onAfterRender(w,b,O),xe.resetDefaultState(),H=-1,q=null,_.pop(),_.length>0?(E=_[_.length-1],J.setTextureUnits(E.state.textureUnits),Fe===!0&&Ae.setGlobalState(w.clippingPlanes,E.state.camera)):E=null,A.pop(),A.length>0?S=A[A.length-1]:S=null,L!==null&&L.renderEnd()};function xa(b,O,$,W){if(b.visible===!1)return;if(b.layers.test(O.layers)){if(b.isGroup)$=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(O);else if(b.isLightProbeGrid)E.pushLightProbeGrid(b);else if(b.isLight)E.pushLight(b),b.castShadow&&E.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||b.intersectsFrustum(qe)){W&&_t.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Mt);const ae=se.update(b),de=b.material;de.visible&&S.push(b,ae,de,$,_t.z,null,O)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||b.intersectsFrustum(qe))){const ae=se.update(b),de=b.material;if(W&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),_t.copy(b.boundingSphere.center)):(ae.boundingSphere===null&&ae.computeBoundingSphere(),_t.copy(ae.boundingSphere.center)),_t.applyMatrix4(b.matrixWorld).applyMatrix4(Mt)),Array.isArray(de)){const _e=ae.groups;for(let Se=0,Le=_e.length;Se<Le;Se++){const Be=_e[Se],Ve=de[Be.materialIndex];Ve&&Ve.visible&&S.push(b,ae,Ve,$,_t.z,Be,O)}}else de.visible&&S.push(b,ae,de,$,_t.z,null,O)}}const V=b.children;for(let ae=0,de=V.length;ae<de;ae++)xa(V[ae],O,$,W)}function No(b,O,$,W){const{opaque:V,transmissive:ae,transparent:de}=b;E.setupLightsView($),Fe===!0&&Ae.setGlobalState(w.clippingPlanes,$),W&&y.viewport(Q.copy(W)),V.length>0&&cn(V,O,$),ae.length>0&&cn(ae,O,$),de.length>0&&cn(de,O,$),y.buffers.depth.setTest(!0),y.buffers.depth.setMask(!0),y.buffers.color.setMask(!0),y.setPolygonOffset(!1)}function Fo(b,O,$,W){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[W.id]===void 0){const Ve=Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[W.id]=new $t(1,1,{generateMipmaps:!0,type:Ve?hi:Ht,minFilter:xi,samples:Math.max(4,P.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:He.workingColorSpace})}const V=E.state.transmissionRenderTarget[W.id],ae=W.viewport||Q;V.setSize(ae.z*w.transmissionResolutionScale,ae.w*w.transmissionResolutionScale);const de=w.getRenderTarget(),_e=w.getActiveCubeFace(),Se=w.getActiveMipmapLevel();w.setRenderTarget(V),w.getClearColor(Ne),ie=w.getClearAlpha(),ie<1&&w.setClearColor(16777215,.5),w.clear(),rt&&Oe.render($);const Le=w.toneMapping;w.toneMapping=oi;const Be=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),E.setupLightsView(W),Fe===!0&&Ae.setGlobalState(w.clippingPlanes,W),cn(b,$,W),J.updateMultisampleRenderTarget(V),J.updateRenderTargetMipmap(V),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let Ee=0,Je=O.length;Ee<Je;Ee++){const dt=O[Ee],{object:et,geometry:tt,material:at,group:we}=dt;if(at.side===jt&&et.layers.test(W.layers)){const Ct=at.side;at.side=Ut,at.needsUpdate=!0,Oo(et,$,W,tt,at,we),at.side=Ct,at.needsUpdate=!0,Ve=!0}}Ve===!0&&(J.updateMultisampleRenderTarget(V),J.updateRenderTargetMipmap(V))}w.setRenderTarget(de,_e,Se),w.setClearColor(Ne,ie),Be!==void 0&&(W.viewport=Be),w.toneMapping=Le}function cn(b,O,$){const W=O.isScene===!0?O.overrideMaterial:null;for(let V=0,ae=b.length;V<ae;V++){const de=b[V],{object:_e,geometry:Se,group:Le}=de;let Be=de.material;Be.allowOverride===!0&&W!==null&&(Be=W),_e.layers.test($.layers)&&Oo(_e,O,$,Se,Be,Le)}}function Oo(b,O,$,W,V,ae){L!==null&&V.isNodeMaterial&&L.setObject(b,V),b.onBeforeRender(w,O,$,W,V,ae),b.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),V.onBeforeRender(w,O,$,W,b,ae),V.transparent===!0&&V.side===jt&&V.forceSinglePass===!1?(V.side=Ut,V.needsUpdate=!0,w.renderBufferDirect($,O,W,V,b,ae),V.side=Wi,V.needsUpdate=!0,w.renderBufferDirect($,O,W,V,b,ae),V.side=jt):w.renderBufferDirect($,O,W,V,b,ae),b.onAfterRender(w,O,$,W,V,ae)}function hn(b,O,$){O.isScene!==!0&&(O=Dt);const W=j.get(b),V=E.state.lights,ae=E.state.shadowsArray,de=V.state.version,_e=ce.getParameters(b,V.state,ae,O,$,E.state.lightProbeGridArray),Se=ce.getProgramCacheKey(_e);let Le=W.programs;W.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?O.environment:null,W.fog=O.fog;const Be=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;W.envMap=le.get(b.envMap||W.environment,Be),W.envMapRotation=W.environment!==null&&b.envMap===null?O.environmentRotation:b.envMapRotation,Le===void 0&&(b.addEventListener("dispose",ii),Le=new Map,W.programs=Le);let Ve=Le.get(Se);if(Ve!==void 0){if(W.currentProgram===Ve&&W.lightsStateVersion===de)return Bo(b,_e),Ve}else _e.uniforms=ce.getUniforms(b),L!==null&&b.isNodeMaterial&&L.build(b,$,_e),b.onBeforeCompile(_e,w),Ve=ce.acquireProgram(_e,Se),Le.set(Se,Ve),W.uniforms=_e.uniforms;const Ee=W.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Ee.clippingPlanes=Ae.uniform),Bo(b,_e),W.needsLights=Eh(b),W.lightsStateVersion=de,W.needsLights&&(Ee.ambientLightColor.value=V.state.ambient,Ee.lightProbe.value=V.state.probe,Ee.sunLights.value=V.state.sun,Ee.sunLightShadows.value=V.state.sunShadow,Ee.directionalLights.value=V.state.directional,Ee.directionalLightShadows.value=V.state.directionalShadow,Ee.spotLights.value=V.state.spot,Ee.spotLightShadows.value=V.state.spotShadow,Ee.rectAreaLights.value=V.state.rectArea,Ee.ltc_1.value=V.state.rectAreaLTC1,Ee.ltc_2.value=V.state.rectAreaLTC2,Ee.pointLights.value=V.state.point,Ee.pointLightShadows.value=V.state.pointShadow,Ee.hemisphereLights.value=V.state.hemi,Ee.sunShadowMatrix.value=V.state.sunShadowMatrix,Ee.sunShadowCascade.value=V.state.sunShadowCascade,Ee.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Ee.spotLightMatrix.value=V.state.spotLightMatrix,Ee.spotLightMap.value=V.state.spotLightMap,Ee.pointShadowMatrix.value=V.state.pointShadowMatrix),W.lightProbeGrid=E.state.lightProbeGridArray.length>0,W.currentProgram=Ve,W.uniformsList=null,Ve}function ko(b){if(b.uniformsList===null){const O=b.currentProgram.getUniforms();b.uniformsList=ca.seqWithValue(O.seq,b.uniforms)}return b.uniformsList}function Bo(b,O){const $=j.get(b);$.outputColorSpace=O.outputColorSpace,$.batching=O.batching,$.batchingColor=O.batchingColor,$.instancing=O.instancing,$.instancingColor=O.instancingColor,$.instancingMorph=O.instancingMorph,$.skinning=O.skinning,$.morphTargets=O.morphTargets,$.morphNormals=O.morphNormals,$.morphColors=O.morphColors,$.morphTargetsCount=O.morphTargetsCount,$.numClippingPlanes=O.numClippingPlanes,$.numIntersection=O.numClipIntersection,$.vertexAlphas=O.vertexAlphas,$.vertexTangents=O.vertexTangents,$.toneMapping=O.toneMapping}function Sh(b,O){if(b.length===0)return null;if(b.length===1)return b[0].texture!==null?b[0]:null;x.setFromMatrixPosition(O.matrixWorld);for(let $=0,W=b.length;$<W;$++){const V=b[$];if(V.texture!==null&&V.boundingBox.containsPoint(x))return V}return null}function bh(b,O,$,W,V){O.isScene!==!0&&(O=Dt),J.resetTextureUnits();const ae=O.fog,de=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?O.environment:null,_e=Z===null?w.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:He.workingColorSpace,Se=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Le=le.get(W.envMap||de,Se),Be=W.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Ve=!!$.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Ee=!!$.morphAttributes.position,Je=!!$.morphAttributes.normal,dt=!!$.morphAttributes.color;let et=oi;W.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(et=w.toneMapping);const tt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,at=tt!==void 0?tt.length:0,we=j.get(W),Ct=E.state.lights;if(Fe===!0&&(vt===!0||b!==q)){const Qe=b===q&&W.id===H;Ae.setState(W,b,Qe)}let Hi=!1;W.version===we.__version?(we.needsLights&&we.lightsStateVersion!==Ct.state.version||we.outputColorSpace!==_e||V.isBatchedMesh&&we.batching===!1||!V.isBatchedMesh&&we.batching===!0||V.isBatchedMesh&&we.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&we.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&we.instancing===!1||!V.isInstancedMesh&&we.instancing===!0||V.isSkinnedMesh&&we.skinning===!1||!V.isSkinnedMesh&&we.skinning===!0||V.isInstancedMesh&&we.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&we.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&we.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&we.instancingMorph===!1&&V.morphTexture!==null||we.envMap!==Le||W.fog===!0&&we.fog!==ae||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==Ae.numPlanes||we.numIntersection!==Ae.numIntersection)||we.vertexAlphas!==Be||we.vertexTangents!==Ve||we.morphTargets!==Ee||we.morphNormals!==Je||we.morphColors!==dt||we.toneMapping!==et||we.morphTargetsCount!==at||!!we.lightProbeGrid!=E.state.lightProbeGridArray.length>0)&&(Hi=!0):(Hi=!0,we.__version=W.version);let kt=we.currentProgram;Hi===!0&&(kt=hn(W,O,V),L&&W.isNodeMaterial&&L.onUpdateProgram(W,kt,we));let ri=!1,Ri=!1,rr=!1;const Ke=kt.getUniforms(),lt=we.uniforms;if(y.useProgram(kt.program)&&(ri=!0,Ri=!0,rr=!0),W.id!==H&&(H=W.id,Ri=!0),we.needsLights){const Qe=Sh(E.state.lightProbeGridArray,V);we.lightProbeGrid!==Qe&&(we.lightProbeGrid=Qe,Ri=!0)}if(ri||q!==b){y.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Ke.setValue(B,"projectionMatrix",b.projectionMatrix),Ke.setValue(B,"viewMatrix",b.matrixWorldInverse);const Qe=Ke.map.cameraPosition;Qe!==void 0&&Qe.setValue(B,ht.setFromMatrixPosition(b.matrixWorld)),P.logarithmicDepthBuffer&&Ke.setValue(B,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Ke.setValue(B,"isOrthographic",b.isOrthographicCamera===!0),q!==b&&(q=b,Ri=!0,rr=!0)}if(we.needsLights&&(Ct.state.sunShadowMap.length>0&&Ke.setValue(B,"sunShadowMap",Ct.state.sunShadowMap,J),Ct.state.directionalShadowMap.length>0&&Ke.setValue(B,"directionalShadowMap",Ct.state.directionalShadowMap,J),Ct.state.spotShadowMap.length>0&&Ke.setValue(B,"spotShadowMap",Ct.state.spotShadowMap,J),Ct.state.pointShadowMap.length>0&&Ke.setValue(B,"pointShadowMap",Ct.state.pointShadowMap,J)),V.isSkinnedMesh){Ke.setOptional(B,V,"bindMatrix"),Ke.setOptional(B,V,"bindMatrixInverse");const Qe=V.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),Ke.setValue(B,"boneTexture",Qe.boneTexture,J))}V.isBatchedMesh&&(Ke.setOptional(B,V,"batchingTexture"),Ke.setValue(B,"batchingTexture",V._matricesTexture,J),Ke.setOptional(B,V,"batchingIdTexture"),Ke.setValue(B,"batchingIdTexture",V._indirectTexture,J),Ke.setOptional(B,V,"batchingColorTexture"),V._colorsTexture!==null&&Ke.setValue(B,"batchingColorTexture",V._colorsTexture,J));const Ci=$.morphAttributes;if((Ci.position!==void 0||Ci.normal!==void 0||Ci.color!==void 0)&&k.update(V,$,kt),(Ri||we.receiveShadow!==V.receiveShadow)&&(we.receiveShadow=V.receiveShadow,Ke.setValue(B,"receiveShadow",V.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&O.environment!==null&&(lt.envMapIntensity.value=O.environmentIntensity),lt.dfgLUT!==void 0&&(lt.dfgLUT.value=G0()),Ri){if(Ke.setValue(B,"toneMappingExposure",w.toneMappingExposure),we.needsLights&&wh(lt,rr),ae&&W.fog===!0&&be.refreshFogUniforms(lt,ae),be.refreshMaterialUniforms(lt,W,K,Y,E.state.transmissionRenderTarget[b.id]),we.needsLights&&we.lightProbeGrid){const Qe=we.lightProbeGrid;lt.probesSH.value=Qe.texture,lt.probesMin.value.copy(Qe.boundingBox.min),lt.probesMax.value.copy(Qe.boundingBox.max),lt.probesResolution.value.copy(Qe.resolution)}ca.upload(B,ko(we),lt,J)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(ca.upload(B,ko(we),lt,J),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Ke.setValue(B,"center",V.center),Ke.setValue(B,"modelViewMatrix",V.modelViewMatrix),Ke.setValue(B,"normalMatrix",V.normalMatrix),Ke.setValue(B,"modelMatrix",V.matrixWorld),W.uniformsGroups!==void 0){const Qe=W.uniformsGroups;for(let Dr=0,nr=Qe.length;Dr<nr;Dr++){const Ho=Qe[Dr];te.update(Ho,kt),te.bind(Ho,kt)}}return kt}function wh(b,O){b.ambientLightColor.needsUpdate=O,b.lightProbe.needsUpdate=O,b.sunLights.needsUpdate=O,b.sunLightShadows.needsUpdate=O,b.directionalLights.needsUpdate=O,b.directionalLightShadows.needsUpdate=O,b.pointLights.needsUpdate=O,b.pointLightShadows.needsUpdate=O,b.spotLights.needsUpdate=O,b.spotLightShadows.needsUpdate=O,b.rectAreaLights.needsUpdate=O,b.hemisphereLights.needsUpdate=O}function Eh(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(b,O,$){const W=j.get(b);W.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),j.get(b.texture).__webglTexture=O,j.get(b.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:$,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,O){const $=j.get(b);$.__webglFramebuffer=O,$.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(b,O=0,$=0){Z=b,F=O,U=$;let W=null,V=!1,ae=!1;if(b){const de=j.get(b);if(de.__useDefaultFramebuffer!==void 0){y.bindFramebuffer(B.FRAMEBUFFER,de.__webglFramebuffer),Q.copy(b.viewport),Me.copy(b.scissor),pe=b.scissorTest,y.viewport(Q),y.scissor(Me),y.setScissorTest(pe),H=-1;return}else if(de.__webglFramebuffer===void 0)J.setupRenderTarget(b);else if(de.__hasExternalTextures)J.rebindTextures(b,j.get(b.texture).__webglTexture,j.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Le=b.depthTexture;if(de.__boundDepthTexture!==Le){if(Le!==null&&j.has(Le)&&(b.width!==Le.image.width||b.height!==Le.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");J.setupDepthRenderbuffer(b)}}const _e=b.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(ae=!0);const Se=j.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Se[O])?W=Se[O][$]:W=Se[O],V=!0):b.samples>0&&J.useMultisampledRTT(b)===!1?W=j.get(b).__webglMultisampledFramebuffer:Array.isArray(Se)?W=Se[$]:W=Se,Q.copy(b.viewport),Me.copy(b.scissor),pe=b.scissorTest}else Q.copy(ge).multiplyScalar(K).floor(),Me.copy(Te).multiplyScalar(K).floor(),pe=Ze;if($!==0&&(W=I),y.bindFramebuffer(B.FRAMEBUFFER,W)&&y.drawBuffers(b,W),y.viewport(Q),y.scissor(Me),y.setScissorTest(pe),V){const de=j.get(b.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,de.__webglTexture,$)}else if(ae){const de=O;for(let _e=0;_e<b.textures.length;_e++){const Se=j.get(b.textures[_e]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+_e,Se.__webglTexture,$,de)}}else if(b!==null&&$!==0){const de=j.get(b.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,de.__webglTexture,$)}H=-1};function zo(b){const O=j.get(b);return(O.__readFormat!==b.format||O.__readType!==b.type)&&(O.__readFormat=b.format,O.__readType=b.type,O.__formatReadable=P.textureFormatReadable(b.format),O.__typeReadable=P.textureTypeReadable(b.type)),O}this.readRenderTargetPixels=function(b,O,$,W,V,ae,de,_e=0){if(!(b&&b.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=j.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&de!==void 0&&(Se=Se[de]),Se){y.bindFramebuffer(B.FRAMEBUFFER,Se);try{const Le=b.textures[_e],Be=Le.format,Ve=Le.type;b.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+_e);const Ee=zo(Le);if(Ee.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ee.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=b.width-W&&$>=0&&$<=b.height-V&&B.readPixels(O,$,W,V,fe.convert(Be),fe.convert(Ve),ae)}finally{const Le=Z!==null?j.get(Z).__webglFramebuffer:null;y.bindFramebuffer(B.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(b,O,$,W,V,ae,de,_e=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=j.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&de!==void 0&&(Se=Se[de]),Se)if(O>=0&&O<=b.width-W&&$>=0&&$<=b.height-V){y.bindFramebuffer(B.FRAMEBUFFER,Se);const Le=b.textures[_e],Be=Le.format,Ve=Le.type;b.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+_e);const Ee=zo(Le);if(Ee.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ee.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Je=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Je),B.bufferData(B.PIXEL_PACK_BUFFER,ae.byteLength,B.STREAM_READ),B.readPixels(O,$,W,V,fe.convert(Be),fe.convert(Ve),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);const dt=Z!==null?j.get(Z).__webglFramebuffer:null;y.bindFramebuffer(B.FRAMEBUFFER,dt);const et=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await od(B,et,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Je),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ae),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Je),B.deleteSync(et),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,O=null,$=0){const W=Math.pow(2,-$),V=Math.floor(b.image.width*W),ae=Math.floor(b.image.height*W),de=O!==null?O.x:0,_e=O!==null?O.y:0;J.setTexture2D(b,0),B.copyTexSubImage2D(B.TEXTURE_2D,$,0,0,de,_e,V,ae),y.unbindTexture()},this.copyTextureToTexture=function(b,O,$=null,W=null,V=0,ae=0){let de,_e,Se,Le,Be,Ve,Ee,Je,dt;const et=b.isCompressedTexture?b.mipmaps[ae]:b.image;if($!==null)de=$.max.x-$.min.x,_e=$.max.y-$.min.y,Se=$.isBox3?$.max.z-$.min.z:1,Le=$.min.x,Be=$.min.y,Ve=$.isBox3?$.min.z:0;else{const lt=Math.pow(2,-V);de=Math.floor(et.width*lt),_e=Math.floor(et.height*lt),b.isDataArrayTexture?Se=et.depth:b.isData3DTexture?Se=Math.floor(et.depth*lt):Se=1,Le=0,Be=0,Ve=0}W!==null?(Ee=W.x,Je=W.y,dt=W.z):(Ee=0,Je=0,dt=0);const tt=fe.convert(O.format),at=fe.convert(O.type);let we;O.isData3DTexture?(J.setTexture3D(O,0),we=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(J.setTexture2DArray(O,0),we=B.TEXTURE_2D_ARRAY):(J.setTexture2D(O,0),we=B.TEXTURE_2D),y.activeTexture(B.TEXTURE0),y.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),y.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),y.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);const Ct=y.getParameter(B.UNPACK_ROW_LENGTH),Hi=y.getParameter(B.UNPACK_IMAGE_HEIGHT),kt=y.getParameter(B.UNPACK_SKIP_PIXELS),ri=y.getParameter(B.UNPACK_SKIP_ROWS),Ri=y.getParameter(B.UNPACK_SKIP_IMAGES);y.pixelStorei(B.UNPACK_ROW_LENGTH,et.width),y.pixelStorei(B.UNPACK_IMAGE_HEIGHT,et.height),y.pixelStorei(B.UNPACK_SKIP_PIXELS,Le),y.pixelStorei(B.UNPACK_SKIP_ROWS,Be),y.pixelStorei(B.UNPACK_SKIP_IMAGES,Ve);const rr=b.isDataArrayTexture||b.isData3DTexture,Ke=O.isDataArrayTexture||O.isData3DTexture;if(b.isDepthTexture){const lt=j.get(b),Ci=j.get(O),Qe=j.get(lt.__renderTarget),Dr=j.get(Ci.__renderTarget);y.bindFramebuffer(B.READ_FRAMEBUFFER,Qe.__webglFramebuffer),y.bindFramebuffer(B.DRAW_FRAMEBUFFER,Dr.__webglFramebuffer);for(let nr=0;nr<Se;nr++)rr&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,j.get(b).__webglTexture,V,Ve+nr),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,j.get(O).__webglTexture,ae,dt+nr)),B.blitFramebuffer(Le,Be,de,_e,Ee,Je,de,_e,B.DEPTH_BUFFER_BIT,B.NEAREST);y.bindFramebuffer(B.READ_FRAMEBUFFER,null),y.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(V!==0||b.isRenderTargetTexture||j.has(b)){const lt=j.get(b),Ci=j.get(O);y.bindFramebuffer(B.READ_FRAMEBUFFER,D),y.bindFramebuffer(B.DRAW_FRAMEBUFFER,N);for(let Qe=0;Qe<Se;Qe++)rr?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,lt.__webglTexture,V,Ve+Qe):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,lt.__webglTexture,V),Ke?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ci.__webglTexture,ae,dt+Qe):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ci.__webglTexture,ae),V!==0?B.blitFramebuffer(Le,Be,de,_e,Ee,Je,de,_e,B.COLOR_BUFFER_BIT,B.NEAREST):Ke?B.copyTexSubImage3D(we,ae,Ee,Je,dt+Qe,Le,Be,de,_e):B.copyTexSubImage2D(we,ae,Ee,Je,Le,Be,de,_e);y.bindFramebuffer(B.READ_FRAMEBUFFER,null),y.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ke?b.isDataTexture||b.isData3DTexture?B.texSubImage3D(we,ae,Ee,Je,dt,de,_e,Se,tt,at,et.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(we,ae,Ee,Je,dt,de,_e,Se,tt,et.data):B.texSubImage3D(we,ae,Ee,Je,dt,de,_e,Se,tt,at,et):b.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ae,Ee,Je,de,_e,tt,at,et.data):b.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ae,Ee,Je,et.width,et.height,tt,et.data):B.texSubImage2D(B.TEXTURE_2D,ae,Ee,Je,de,_e,tt,at,et);y.pixelStorei(B.UNPACK_ROW_LENGTH,Ct),y.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Hi),y.pixelStorei(B.UNPACK_SKIP_PIXELS,kt),y.pixelStorei(B.UNPACK_SKIP_ROWS,ri),y.pixelStorei(B.UNPACK_SKIP_IMAGES,Ri),ae===0&&O.generateMipmaps&&B.generateMipmap(we),y.unbindTexture()},this.initRenderTarget=function(b){j.get(b).__webglFramebuffer===void 0&&J.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?J.setTextureCube(b,0):b.isData3DTexture?J.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?J.setTexture2DArray(b,0):J.setTexture2D(b,0),y.unbindTexture()},this.resetState=function(){F=0,U=0,Z=null,y.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=He._getDrawingBufferColorSpace(e),t.unpackColorSpace=He._getUnpackColorSpace()}}const xo=32,W0=r=>-10-r,Zc=8,X0=.15,q0=34,j0=.17,Y0=220;function $0(...r){const e=[];for(const{position:t,seeds:i,spins:n}of r)for(let a=0;a*3<t.length;a++){const s=-10-i[a*3+2];if(s<0)continue;const o=e[s]??={x0:1/0,y0:1/0,x1:-1/0,y1:-1/0,h:0},[c,l,d]=[t[a*3],t[a*3+1],t[a*3+2]],[u,h,f,g]=[n[a*4],n[a*4+1],n[a*4+2],n[a*4+3]],v=g>5e5,p=g!==0&&!v,m=p?Math.hypot(c-u,l-h):0,[M,T]=p?[u,h]:[c,l];o.x0=Math.min(o.x0,M-m),o.x1=Math.max(o.x1,M+m),o.y0=Math.min(o.y0,T-m),o.y1=Math.max(o.y1,T+m),o.h=Math.max(o.h,d+(v?Math.max(0,f):0))}return e}const Z0=(r,e)=>Math.max(r.x0-e.x1,e.x0-r.x1,r.y0-e.y1,e.y0-r.y1),ua=(r,e,t)=>{const i=Math.min(1,Math.max(0,(t-r)/(e-r)));return i*i*(3-2*i)},J0=240,da=10;class K0{shown=new Float32Array(xo).fill(1);boxes=[];wire=[];bounds=[];stays=[];taken=[];fresh=!0;set(e){this.bounds=e.slice(0,xo),this.boxes.length=this.stays.length=0,this.fresh=!0}keepClear(e){this.taken=e,this.stays.length=0}at(e,t,i,n){const a=(e.y1-e.y0)/2,s={x0:1/0,y0:1/0,x1:-1/0,y1:-1/0};for(const l of[e.x0,e.x1])for(const d of[t-a,t+a])for(const u of[0,e.h]){const h=i.project(l,d,u);s.x0=Math.min(s.x0,h.x),s.x1=Math.max(s.x1,h.x),s.y0=Math.min(s.y0,h.y),s.y1=Math.max(s.y1,h.y)}const o=Math.min(s.x0,n.width-s.x1);let c=ua(0,n.height*j0,s.y1);for(const l of this.taken){const d=l.y1-l.y0>100?n.height*X0:q0;c=Math.min(c,ua(Zc,Zc+d,Z0(s,l)))}return c*=n.width>=1024?ua(-30,4,o):ua(-2,10,o),{box:s,free:c}}plan(e,t,i){const{yaw:n,pitch:a}=e;e.yaw=e.pitch=0,e.bend(1);const s=e.top-300;this.stays=this.bounds.map(o=>{const c=[];for(let d=s;d<=e.bottom+300;d+=da){const u=this.at(o,d,e,t);c.push(u.box.y1>0&&u.box.y0<t.height?u.free:0)}let l=[0,0];for(let d=0;d<c.length;d++){let u=d;for(;c[u]>.3;)u++;u-d>l[1]-l[0]&&(l=[d,u]),d=u}if((l[1]-l[0])*da<J0)return[0,0];for(;l[0]>0&&c[l[0]]>0&&c[l[0]-1]<=c[l[0]];)l[0]--;for(;l[1]<c.length-1&&c[l[1]]>0&&c[l[1]+1]<=c[l[1]];)l[1]++;return[s+l[0]*da,s+l[1]*da]}),Object.assign(e,{yaw:n,pitch:a}),e.bend(i)}update(e,t,i,n,a){this.stays.length!==this.bounds.length&&this.plan(e,i,n);const s=this.fresh?1:1-Math.exp(-a/Y0);this.fresh=!1,this.bounds.forEach((o,c)=>{const l=(o.y0+o.y1)/2-t,[d,u]=this.stays[c];if(l<=d||l>=u){this.boxes[c]=null,this.shown[c]=0;return}const{box:h,free:f}=this.at(o,l,e,i);this.boxes[c]=h;const g=this.wire.some(v=>v.x>h.x0-10&&v.x<h.x1+10&&v.y>h.y0-10&&v.y<h.y1+10);this.shown[c]=Math.min(f,this.shown[c]+((g?0:f)-this.shown[c])*s)})}}class Q0{position=[];uv=[];shade=[];seed=[];vertex(e,t,i,n,a,s,o,c){this.position.push(e,t,i),this.uv.push(n,a),this.shade.push(s,o),this.seed.push(c[0],c[1],c[2])}geometry(){const e=new Pt;return e.setAttribute("position",new nt(new Float32Array(this.position),3)),e.setAttribute("uv",new nt(new Float32Array(this.uv),2)),e.setAttribute("shade",new nt(new Float32Array(this.shade),2)),e.setAttribute("seed",new nt(new Float32Array(this.seed),3)),e}}class ev{position=[];alpha=[];seeds=[];spins=[];spin=[0,0,0,0];seed=[-9999,0,-1];strength=1;things=0;thing(e,t){this.seed=[e,t,W0(this.things++)]}segment(e,t,i=1){const n=Math.max(1,Math.ceil(Math.abs(t[1]-e[1])/40));for(let a=0;a<n;a++)for(const s of[a/n,(a+1)/n])this.position.push(e[0]+(t[0]-e[0])*s,e[1]+(t[1]-e[1])*s,e[2]+(t[2]-e[2])*s),this.alpha.push(i*this.strength),this.seeds.push(this.seed[0],this.seed[1],this.seed[2]),this.spins.push(this.spin[0],this.spin[1],this.spin[2],this.spin[3])}path(e,t=!1,i=1){for(let n=0;n+1<e.length;n++)this.segment(e[n],e[n+1],i);t&&this.segment(e[e.length-1],e[0],i)}geometry(){const e=new Pt;return e.setAttribute("position",new nt(new Float32Array(this.position),3)),e.setAttribute("alpha",new nt(new Float32Array(this.alpha),1)),e.setAttribute("seed",new nt(new Float32Array(this.seeds),3)),e.setAttribute("spin",new nt(new Float32Array(this.spins),4)),e}}const tv=(r,e)=>.44+.2*e-.18*r;function iv(r,e){const t=[],i=e>.5?Math.max(4,Math.min(24,Math.ceil(e/3))):0;for(let s=0;s<=i&&i;s++){const o=s/i*(Math.PI/2);t.push({y:e-e*Math.cos(o),inset:e-e*Math.sin(o)})}i||t.push({y:0,inset:0});const n=r.h-2*e,a=Math.max(1,Math.ceil(n/20));if(n>.01)for(let s=1;s<=a;s++)t.push({y:e+n*s/a,inset:0});for(let s=1;s<=i;s++){const o=s/i*(Math.PI/2);t.push({y:r.h-e+e*Math.sin(o),inset:e-e*Math.cos(o)})}return t}function rv(r,e,t,i,n){const a=[t.cy,t.delay,n],s=[a[0],a[1],-1],o=iv(t,t.r),c=t.x-i,l=c+t.w,{top:d,base:u}=t,h=t.x+t.w/2,f=t.y+t.h/2,g=[...o.map(({y:m,inset:M})=>[l-M,t.y+m]),...o.toReversed().map(({y:m,inset:M})=>[c+M,t.y+m])];for(let m=0;m+1<o.length;m++){const M=o[m],T=o[m+1],x=[[c+M.inset,t.y+M.y],[c+T.inset,t.y+T.y],[l-T.inset,t.y+T.y],[l-M.inset,t.y+M.y]];for(const S of[0,1,2,0,2,3])r.vertex(x[S][0],x[S][1],d,x[S][0],x[S][1],1,1,a)}for(let m=0;m<g.length;m++){const[M,T]=g[m],[x,S]=g[(m+1)%g.length],E=Math.hypot(x-M,S-T);if(E<.01)continue;const A=tv((S-T)/E,-(x-M)/E),_=C=>C+Math.sign(h-i-C)*Math.min(3,Math.abs(h-i-C)),R=C=>C+Math.sign(f-C)*Math.min(3,Math.abs(f-C)),w=[[M,T,d],[M,T,u],[x,S,u],[x,S,d]];for(const C of[0,1,2,0,2,3]){const[L,I,D]=w[C];r.vertex(L,I,D,_(L),R(I),A*(D===u?.72:1),1,D===u?s:a)}}e.seed=a;const v=t.top-t.base>5,p=(m,M)=>e.path(g.map(([T,x])=>[T,x,m]),!0,M);if(p(d,v?.42:.3),v){e.seed=s,p(u,.2),e.seed=a;for(const m of[c+t.r*.3,l-t.r*.3])e.segment([m,t.y+t.h-t.r*.3,u],[m,t.y+t.h-t.r*.3,d],.3)}}const Jc=9,nv=.16;function av(r,e){const t=r.map(o=>({cut:o,x:0,y:0,pad:o.op.kind==="text"?Math.ceil(o.op.h*nv)+2:2})).sort((o,c)=>c.cut.op.h-o.cut.op.h),i=Math.min(e,Math.max(256,...t.map(o=>o.cut.op.w+o.pad*2+2),Math.sqrt(t.reduce((o,c)=>o+(c.cut.op.w+c.pad*2)*(c.cut.op.h+c.pad*2),0))*1.3));let[n,a,s]=[1,1,0];for(const o of t){const[c,l]=[o.cut.op.w+o.pad*2,o.cut.op.h+o.pad*2];n+c+1>i&&n>1&&([n,a,s]=[1,a+s+1,0]),[o.x,o.y]=[n,a],n+=c+1,s=Math.max(s,l)}return{items:t,w:Math.ceil(i),h:Math.ceil(a+s+1)}}function sv(r,e,t){const i=[],n=[],a=[],s=[];for(let c=-1;c<Jc;c++){const l=c<0?-1:(c+1)/Jc;for(const{cut:d,x:u,y:h,pad:f}of r.items){const{op:g}=d;if(d.lift<2.6&&c>=0&&c%3!==2)continue;const[v,p]=[g.x-f-e,g.x+g.w+f-e],m=g.h+f*2,M=Math.max(1,Math.ceil(m/22)),T=d.on?.top??0,x=t(d);for(let S=0;S<M;S++){const[E,A]=[m*S/M,m*(S+1)/M];for(const[_,R]of[[0,E],[0,A],[1,A],[0,E],[1,A],[1,E]])i.push(_?p:v,g.y-f+R,d.lift),n.push((u+(_?g.w+f*2:0))/r.w,(h+R)/r.h),a.push(d.cy,d.delay,x),s.push(T,l)}}}const o=new Pt;return o.setAttribute("position",new nt(new Float32Array(i),3)),o.setAttribute("uv",new nt(new Float32Array(n),2)),o.setAttribute("seed",new nt(new Float32Array(a),3)),o.setAttribute("slab",new nt(new Float32Array(s),2)),o}const Xt=121,Cr=(r,e=0,t=1)=>Math.min(t,Math.max(e,r)),yo=r=>r*r*(3-2*r);class ov{table=new Float32Array(Xt*3);start=0;step=1;distance=1;near=1;top=0;bottom=0;lead=0;yaw=0;pitch=0;lean=new Float32Array(Xt);rest={y:0,z:0};view={width:1,height:1};constructor(e,t){this.fit(e,t)}fit(e,t){this.view=e,this.near=t.near;const i=this.distance=e.height*t.distance,n=i*(1-1/t.near),a=i*(1-1/t.far),s=x=>t.lean*(1-yo(Cr(x)));let o=0;const c=400;for(let x=0;x<c;x++)o+=Math.sin(s((x+.5)/c))/c;const l=(n-a)/o;let d=-e.height/2*(1-n/i),u=n;const h=l/c,f=e.height*(.5-t.anchor);let g=-1,v=-1;for(let x=0;x<c*3&&v<0;x++){const S=s((x+.5)/c);d+=Math.cos(S)*h,u-=Math.sin(S)*h;const E=d*i/(i-u);g<0&&E>=f&&(g=(x+1)*h,this.rest={y:d,z:u}),E>=e.height/2&&(v=(x+1)*h)}v<0&&(v=c*3*h),this.bottom=g,this.top=g-v;const p=Math.min(this.top-160,-e.height*.7),m=Math.max(this.bottom+320,e.height*.7);this.start=p,this.step=(m-p)/(Xt-1);for(let x=0;x<Xt;x++)this.lean[x]=s((g-(p+x*this.step))/l);this.bend(1);const{yaw:M,pitch:T}=this;this.yaw=this.pitch=0,this.lead=Math.max(0,-this.unproject(e.width/2,e.height*t.head).s-e.height/2),Object.assign(this,{yaw:M,pitch:T}),this.bend(0)}get current(){return this.bottom*.16}bend(e){const{table:t,step:i,start:n}=this,a=i*(Xt-1),s=u=>{const h=u*i/a;return this.lean[u]*yo(Cr(e*1.35-h*.35))},o=yo(Cr(e)),c=Math.round(-n/i),l=c*i+n,d=s(c);t[c*3]=this.rest.y*o-Math.cos(d)*l,t[c*3+1]=this.rest.z*o+Math.sin(d)*l,t[c*3+2]=d;for(const u of[1,-1])for(let h=c+u;h>=0&&h<Xt;h+=u){const f=s(h),g=(f+t[(h-u)*3+2])/2;t[h*3]=t[(h-u)*3]-Math.cos(g)*i*u,t[h*3+1]=t[(h-u)*3+1]+Math.sin(g)*i*u,t[h*3+2]=f}}project(e,t,i=0){const n=(t-this.start)/this.step,a=Math.min(Xt-2,Math.max(0,Math.floor(n))),s=n-a,o=this.table,c=o[a*3+2]+(o[a*3+5]-o[a*3+2])*Cr(s),l=o[a*3]+(o[a*3+3]-o[a*3])*s+Math.sin(c)*i;let d=o[a*3+1]+(o[a*3+4]-o[a*3+1])*s+Math.cos(c)*i;const u=e*Math.cos(this.yaw)+d*Math.sin(this.yaw);d=-e*Math.sin(this.yaw)+d*Math.cos(this.yaw);const h=l*Math.cos(this.pitch)-d*Math.sin(this.pitch);d=l*Math.sin(this.pitch)+d*Math.cos(this.pitch);const f=this.distance,g=f/Math.max(1,f-d);return{x:this.view.width/2+u*g,y:this.view.height/2-h*g,scale:g}}unproject(e,t,i=0){let n=0,a=0;for(let s=0;s<3;s++){let o=this.start,c=this.start+this.step*(Xt-1);for(let u=0;u<24;u++)a=(o+c)/2,this.project(n,a,i).y<t?o=a:c=a;const l=this.project(0,a,i),d=(this.project(100,a,i).x-l.x)/100;n=(e-l.x)/(d||1)}return{x:n,s:a}}}function lv(r,e){const t=r.width>=768,i=t?Math.min(1.75,Math.max(.74,r.width*.86/e)):1.12;return{lean:(t?69+5*Cr((i-1.1)/.65):60)*(Math.PI/180),near:i,far:t?Math.min(.5,i*.46)+.08*Cr((i-1.1)/.65):.5,anchor:t?.5:.47,head:t?.15:.13,distance:t?1.55:1.35}}const Mo=6,er=`
  #define HOVER 2.2
  #define HOVERS ${Mo}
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
`,cv=`
  uniform float uTime;
  uniform float uThings[${xo}];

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
`,Kc=`${er}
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
`,Lr=`
  uniform vec2 uScreen;
  uniform float uOpen;
  // The near edge falls into the dark, as the floor of a stage does.
  float falloff() {
    float y = gl_FragCoord.y / uScreen.y;
    return mix(1.0, smoothstep(-0.05, 0.17, y) * mix(1.0, 0.78, smoothstep(0.72, 1.05, y)), uOpen);
  }
`,Qc=`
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
  ${Lr}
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
`,So=`${er}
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
`,bo=`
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
  ${Lr}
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
`,hv=`${er}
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
`,uv=`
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
  ${Lr}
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
`,dv=`${er}${cv}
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
`,pv=`
  precision highp float;
  uniform float uClear;
  in float vAlpha;
  in float vFloor;
  out vec4 color;
  ${Lr}
  void main() {
    float list = (1.0 - smoothstep(uClear * 0.95, uClear * 1.35, gl_FragCoord.x)) * step(1.0, uClear);
    float band = 1.0 - smoothstep(0.2, 0.34, abs(gl_FragCoord.y / uScreen.y - 0.5));
    color = vec4(vec3(1.0), vAlpha * falloff() * smoothstep(0.1, 0.6, uOpen) * (1.0 - list * band * vFloor));
  }
`,pa=12,fv=26,mv=`${er}
  in vec3 position;
  uniform float uTrack;
  out vec2 vAt;
  void main() {
    vAt = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(bend(uTrack + position.x, position.y - uScroll, 0.6), 1.0);
    gl_Position.z -= 0.00006 * gl_Position.w;
  }
`,gv=`
  precision highp float;
  uniform vec2 uScreen;
  uniform float uOpen;
  uniform float uDone;
  uniform vec3 uDot;
  uniform float uLength;
  uniform float uStops[${pa}];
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
    for (int i = 0; i < ${pa}; i++) {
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
`,vv=`${er}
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
`,_v=`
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
  ${Lr}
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
`,xv=`${er}
  in vec3 position;
  out vec2 vAt;
  void main() {
    vAt = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(bend(position.x, position.y - uScroll, 0.0), 1.0);
    gl_Position.z -= 0.00005 * gl_Position.w;
  }
`,yv=`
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
  ${Lr}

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
`,Pr=Math.PI*2,tr=(r,e)=>Array.from({length:r},(t,i)=>e(i));class Mv{constructor(e,t){this.lines=e,this.size=t}lines;size;labels=[];at=[0,0,0];mirror=1;place(e,t,i,n=0){this.at=[e,t,0],this.mirror=i,this.lines.thing(t,n),this.still()}turning(e,t){this.lines.spin=[this.at[0],this.at[1],e*this.mirror,t*this.size]}swaying(e,t){this.lines.spin=[this.at[0],this.at[1],e*this.mirror,-t*this.size]}still(){this.lines.spin=[0,0,0,0]}to([e,t,i]){const n=this.size;return[this.at[0]+e*n*this.mirror,this.at[1]+t*n,i*n]}line(e,t,i=.5){this.lines.segment(this.to(e),this.to(t),i)}poly(e,t=!0,i=.5){this.lines.path(e.map(n=>this.to(n)),t,i)}box(e,t,i,n,a,s,o=.5){const c=u=>[[e-n/2,t-a/2,u],[e+n/2,t-a/2,u],[e+n/2,t+a/2,u],[e-n/2,t+a/2,u]],[l,d]=[c(i),c(i+s)];this.poly(l,!0,o*.7),this.poly(d,!0,o),l.forEach((u,h)=>this.line(u,d[h],o))}circle(e,t,i,n,a=28,s=.5){this.poly(Array.from({length:a},(o,c)=>[e+Math.cos(c/a*6.28318)*n,t+Math.sin(c/a*6.28318)*n,i]),!0,s)}disc(e,t,i,n,a=28,s=.5){this.poly(Array.from({length:a},(o,c)=>[e+Math.cos(c/a*6.28318)*n,t,i+Math.sin(c/a*6.28318)*n]),!0,s)}label(e,t,i,n,a=0){const[s,o,c]=this.to([t,i,n]);this.labels.push({text:e,x:s,y:o,h:c,align:a*this.mirror,thing:-10-this.lines.seed[2]})}measure(e,t,i,n,a){this.still(),this.line([t,i,n],[t,i,a],.35);for(const s of[n,a])this.line([t-4,i,s],[t+4,i,s],.35);this.label(e,t+8,i,(n+a)/2,1)}}function Sv(r,e,t=5){return r.flatMap(([i,n],a)=>{const[s,o]=r[(a+r.length-1)%r.length],[c,l]=r[(a+1)%r.length],d=Math.hypot(s-i,o-n),u=Math.hypot(c-i,l-n),h=Math.min(e,d/2)/d,f=Math.min(e,u/2)/u;return tr(t+1,g=>{const v=g/t,p=1-v;return[i+(s-i)*h*p*p+(c-i)*f*v*v,n+(o-n)*h*p*p+(l-n)*f*v*v]})})}const bv=(r,e)=>tr(r,t=>[Math.cos((t+.5)/r*Pr)*e,Math.sin((t+.5)/r*Pr)*e]);function eh(r){const e=(i,n,a)=>{for(let s=0;s<n;s++){const o=s/n*6.28318+.3;r.disc(Math.cos(o)*i,0,74+Math.sin(o)*i,a,18,.55)}};r.disc(0,0,74,12,20,.8),e(24,6,12),e(47,12,12),r.disc(0,0,74,64,48,.4);const t=i=>Array.from({length:16},(n,a)=>{const s=-.9+a/15*1.8;return[Math.cos(s)*i,0,74+Math.sin(s)*i]});r.poly([...t(76),...t(84).reverse()],!0,.55),r.line([0,0,0],[0,0,10],.5),r.circle(0,0,0,26,24,.4)}function th(r){for(let e=0;e<12;e++)for(let t=0;t<3;t++){const i=-82+e*15;e<7||e===7&&t<2?r.box(i,0,22+t*15,12,12,12,.6):r.poly([[i-6,6,22+t*15],[i+6,6,22+t*15],[i+6,6,34+t*15],[i-6,6,34+t*15]],!0,.22)}r.box(0,0,0,200,40,6,.45),r.line([-90,6,82],[17,6,82],.4);for(const e of[-90,17])r.line([e,6,78],[e,6,86],.4)}function ih(r){r.turning(.12,78);for(let e=0;e<6;e++){const t=e*.13,[i,n]=[Math.cos(t),Math.sin(t)],a=76-e*5;for(let s=0;s<6;s++){const o=Sv(bv(4,a*(1-s*.15)),24*(1-s*.12),7);r.poly(o.map(([c,l])=>[c*i-l*n,c*n+l*i,10+e*27]),!0,s?.34-s*.035:.9)}}}function rh(r,e,t){for(let i=0;i<4;i++)r.circle(e,t,i*24,30,32,i===3?.75:.45);for(let i=0;i<12;i++){const n=i/12*6.28318;r.line([e+Math.cos(n)*30,t+Math.sin(n)*30,0],[e+Math.cos(n)*30,t+Math.sin(n)*30,72],.22)}}function nh(r){r.turning(.1,72);const e=210;for(let t=0;t<e;t++){const i=1-(t+.5)/e*1.72,n=Math.sqrt(1-i*i),a=t*2.39996,s=[Math.cos(a)*n,Math.sin(a)*n,i],o=l=>[s[0]*l,s[1]*l,98+s[2]*l],c=62+7*Math.sin(t*1.7);r.line(o(30),o(c),.2),r.line(o(c),o(c+3.5),1)}r.poly(tr(30,t=>[Math.sin(t/29*2.4)*5*(t/29),0,84*(1-t/29)]),!1,.6)}function wv(r,e,t,i){r.seed=[-9999,0,-1];const n=-1400,a=e.height+1400;for(const s of[-1,1]){for(let o=0;o<=e.height;o+=50){const c=o%500===0?13:o%100===0?7:4;r.segment([s*(t+5),o,0],[s*(t+5+c),o,0],o%500===0?.7:.3)}(i?[90,230]:[360,620,980,1500]).forEach((o,c)=>{let l=n+c*170;for(;l<a;){const d=520+(l*7+c*131)%460;r.segment([s*(t+o),l,0],[s*(t+o),Math.min(a,l+d),0],.15-c*.025),l+=d+180+l*3%160}});for(let o=n;o<a;o+=100)r.segment([s*(t+34),o,0],[s*(t+(i?400:2200)),o,0],o%500===0?.085:.04)}}function ah(r){r.turning(.16,74);for(let e=0;e<13;e++){const t=e/13*Math.PI;r.poly(tr(56,i=>{const n=i/56*Pr;return[Math.cos(n)*70,Math.sin(n)*70*Math.cos(t),82+Math.sin(n)*70*Math.sin(t)]}),!0,e%4?.28:.8)}}function sh(r){r.swaying(.35,80);for(let e=0;e<16;e++){const t=(e/15-.5)*92;r.poly(tr(46,i=>{const n=(i/45-.5)*150,a=Math.exp(-((n/40)**2))*(46+30*Math.sin(n/9+e*.7)*Math.sin(e*.45+1))+4*Math.sin(n/7+e);return[n,t,12+Math.max(0,a)]}),!1,e===15?.95:.3+.02*e)}}function Ev(r,e,t){const i="http://www.w3.org/2000/svg";let n=[];const a=document.createElementNS(i,"svg");if(a.style.cssText="position:fixed;width:0;height:0;visibility:hidden",/^\s*[Mm][\d\s.,-]/.test(e)){const g=document.createElementNS(i,"path");g.setAttribute("d",e),a.append(g),document.body.append(a),n=[g]}else{const g=t.querySelector(e);n=[...(g?.closest("svg")??g?.querySelector("svg"))?.querySelectorAll("path,rect,circle,ellipse,polygon,polyline")??[]].filter(v=>!v.closest("defs,clipPath,mask"))}const s=[];for(const g of n.slice(0,24)){const v=g.getTotalLength();if(!v)continue;const p=Math.min(260,Math.max(24,Math.round(v/2))),m=v/p;let M=[];for(let T=0;T<=p;T++){const x=g.getPointAtLength(T*m),S=M[M.length-1];S&&Math.hypot(x.x-S[0],x.y-S[1])>m*1.6&&(s.push(M),M=[]),M.push([x.x,x.y])}s.push(M)}a.remove();const o=s.flat();if(!o.length)return;const[c,l]=[Math.min(...o.map(g=>g[0])),Math.max(...o.map(g=>g[0]))],[d,u]=[Math.min(...o.map(g=>g[1])),Math.max(...o.map(g=>g[1]))],h=112/Math.max(l-c,u-d,.001);r.swaying(.5,66);const f=11;for(let g=0;g<f;g++){const v=(g/(f-1)-.5)*40,p=g===0||g===f-1?.85:.26;for(const m of s)m.length>2&&r.poly(m.map(([M,T])=>[(M-(c+l)/2)*h,v,(u-T)*h+14]),!0,p)}}function oh(r){r.turning(.3,40);const e=72,t=(i,n)=>{const a=i/e*Pr*1.6+n*Math.PI;return[Math.cos(a)*34,Math.sin(a)*34,8+i/e*158]};for(const i of[0,1])r.poly(tr(e+1,n=>t(n,i)),!1,.9);for(let i=2;i<e;i+=4)r.line(t(i,0),t(i,1),.3)}function lh(r){r.turning(.14,74);for(let e=0;e<7;e++){const t=e/7*Pr;r.poly(tr(150,i=>{const n=i/150*Pr,a=46+18*Math.cos(3*n)+7*Math.cos(t);return[Math.cos(2*n)*a,Math.sin(2*n)*a,62+30*Math.sin(3*n)+7*Math.sin(t)]}),!0,e?.3:.9)}}const ch=r=>{rh(r,-30,0),rh(r,44,-26)},Tv={layers:ih,burst:nh,blossom:eh,pixels:th,rings:ah,wave:sh,drums:ch,helix:oh,knot:lh};function Av(r,e,t,i){const n=e.width/2+e.gutter,a=n+(t?74:190);r.spin=[0,0,0,0],wv(r,e,n,t);const s=new Mv(r,t?.62:1.12);if(i)return i.slice(0,24).forEach(({shape:d,at:u,side:h,from:f},g)=>{const v=e.find(u);if(!v)return void e.remarks.push(`shape "${d}": nothing matches ${u}`);const p=h==="left"||!h&&g%2===0?-1:1;s.place(p*a,v.y+Math.min(v.h/2,260),p,p>0?.3:0),d==="logo"?Ev(s,f??"header svg",document):Tv[d]?.(s)}),s.labels;const o=[ih,eh,ah,ch,lh],c=[nh,sh,oh,th],l=(d,u,h,f)=>{const g=e.height-160-h,v=Math.min(d.length,Math.floor(g/f)+1),p=Math.max(f,g/Math.max(1,d.length-.5));for(let m=0;m<v;m++){let M=h+m*p;for(;e.notes.some(T=>T.side===u&&M>T.y-90&&M<T.y+210)&&M<e.height;)M+=30;if(m&&M>e.height-100)break;s.place(u*a,M,u,u>0?.3:0),d[m](s)}};return l(o,1,460,t?900:720),l(c,-1,900,t?1100:860),s.labels}const hh=1500,Ai=6,uh=2,dh=2,Rv=4,Cv=60;let ph=0;const fh=new WeakMap,Lv=r=>fh.get(r)??(fh.set(r,++ph),ph);class Pv{constructor(e,t){this.renderer=e,this.pictures=t}renderer;pictures;all=[];build(e,t,i){const n=new Map(this.all.map(c=>[c.key,c]));this.all=[];const a=e.width/2,s=new Set(e.solids),o=new Set(e.cuts.map(c=>c.op));e.ops.forEach((c,l)=>{const{mover:d}=c;if(!d)return;let u=d.on;for(;u&&!s.has(u);)u=u.on;const h=Math.max(0,d.box.x),f={...d.box,x:h,w:Math.min(e.width,d.box.x+d.box.w)-h};if(f.w<dh||f.h<dh)return;this.add(n,d,u,f,d.ops,d.masks,t,a,i);const g=e.ops.slice(l+1).filter(v=>!v.mover&&v.alpha>.02&&!o.has(v)&&Sn(v,f)&&!e.solids.some(p=>p!==u&&p.top>(u?.top??0)&&v.x>=p.x-1&&v.y>=p.y-1&&v.x+v.w<=p.x+p.w+1&&v.y+v.h<=p.y+p.h+1));g.length&&this.add(n,null,u,f,g,void 0,t,a,i)});for(const c of n.values())this.drop(c);return this.all.flatMap(c=>c.chunks.map(l=>l.mesh))}add(e,t,i,n,a,s,o,c,l){const d=t?.again,u=t&&!d?{x:Math.min(...a.map(x=>x.x)),y:Math.min(...a.map(x=>x.y)),r:Math.max(...a.map(x=>x.x+x.w)),b:Math.max(...a.map(x=>x.y+x.h))}:{x:n.x,y:n.y,r:n.x+n.w,b:n.y+n.h};t&&!d&&([u.r,u.b]=[Math.min(u.r,u.x+14e3),Math.min(u.b,u.y+6e3)]);const h=`${t?"on":"over"} ${Object.values(n)} ${JSON.stringify(s??0)} ${d?`part ${Lv(t.element)}`:l(a)}`,f=e.get(h);e.delete(h);const g={key:h,mover:t,box:n,ops:a,chunks:[],fade:f?.fade??null,stale:f?.stale??!1,next:f?.next??0,news:f?.news??0};f&&(f.fade=null),!g.fade&&s?.length&&(g.fade=this.fade(n,s));const v={...o,uBox:{value:new it(n.x-c,n.y,n.w,n.h)},uStand:{value:new it(i?.top??0,i?.cy??0,i?.delay??0,i?i.link:-1)},uShift:{value:new Ge},uFade:{value:g.fade},uFaded:{value:g.fade?1:0},uNear:{value:t?3e-5:4e-5}},[p,m]=d?[1,1]:[Math.max(1,Math.ceil((u.r-u.x)/hh)),Math.max(1,Math.ceil((u.b-u.y)/hh))],[M,T]=[(u.r-u.x)/p,(u.b-u.y)/m];for(let x=0;x<m;x++)for(let S=0;S<p;S++){const E={x:u.x+S*M,y:u.y+x*T,w:M,h:T},A=f?.chunks[g.chunks.length],_=A?.map??null;A&&(A.map=null);const R=new co({glslVersion:Un,vertexShader:vv,fragmentShader:_v,side:jt,transparent:!0,depthWrite:!1,blending:za,blendEquation:Di,blendSrc:Hr,blendDst:lr,blendSrcAlpha:Hr,blendDstAlpha:lr,uniforms:{...v,uMap:{value:_},uArea:{value:new it(E.x-c,E.y,E.w,E.h)},uPad:{value:Ai}}}),w=new ei(Dv(n,c),R);w.frustumCulled=!1,w.renderOrder=t?3.5:3.6,g.chunks.push({area:E,map:_,mesh:w})}this.all.push(g)}update(e,t,i){for(const n of this.all){const{box:a,mover:s}=n,o=Math.max(0,e-a.y-a.h,a.y-t);if(o>500){if(o>4e3)for(const l of n.chunks)this.empty(l);for(const l of n.chunks)l.mesh.visible=!1;continue}if(s?.again){i&&n.chunks[0].map?n.chunks[0].mesh.visible=!0:this.renew(n);continue}const c=s?.element.isConnected&&ya(s.element)||null;for(const l of n.chunks){const{area:d,mesh:u}=l,{uniforms:h}=u.material;c&&h.uShift.value.set(c.x,c.y);const f=h.uShift.value,g=v=>d.x+f.x<a.x+a.w+v&&d.x+d.w+f.x>a.x-v&&d.y+f.y<a.y+a.h+v&&d.y+d.h+f.y>a.y-v;(!l.map||n.stale)&&g(400)&&this.paint(n,l),u.visible=!!l.map&&g(0)}n.stale=!1}}renew(e){const t=e.mover,[i]=e.chunks;i.mesh.visible=!!i.map;const n=performance.now();if(n<e.next||!t.element.isConnected||i.map&&(e.news>Cv||!$h(t.element)))return;const{ops:a,x:s,y:o}=t.again();if(a.some(v=>v.kind==="image"&&v.src&&!this.pictures.known(v.src))&&(e.news++,this.pictures.load(a,400,()=>{}).then(()=>tl(t.element)),e.next=n+30,i.map))return tl(t.element);const{box:c,at:l}=t,d={x:c.x-Ai,y:c.y-Ai,w:c.w+Ai*2,h:c.h+Ai*2},u=Math.min(uh,4096/d.w,4096/d.h),h=i.map?.image??wo(d,u),f=Eo(h,d);f.clearRect(d.x,d.y,d.w,d.h),f.translate(l.x-s,l.y-o);for(const v of a)or(f,v,u,this.pictures);i.map?i.map.needsUpdate=!0:i.mesh.material.uniforms.uMap.value=i.map=this.texture(h,!0),i.mesh.visible=!0;const g=performance.now();e.next=Math.max(e.next,g+(g-n)*Rv-14)}late(e){for(const t of this.all)ar(t.ops).some(i=>i.kind==="image"&&(i.src===e||i.live===e)||i.masks?.some(n=>n.src===e))&&(t.stale=!0)}paint(e,t){this.empty(t);const{area:i}=t,n={x:i.x-Ai,y:i.y-Ai,w:i.w+Ai*2,h:i.h+Ai*2},a=Math.min(uh,4096/n.w,4096/n.h),s=wo(n,a),o=Eo(s,n);for(const c of e.ops)Sn(c,n)&&or(o,c,a,this.pictures);t.map=this.texture(s),t.mesh.material.uniforms.uMap.value=t.map}fade(e,t){const i=Math.min(1,700/e.w,700/e.h),n=wo(e,i),a={...e,kind:"fill",paint:"#fff",r:[0,0,0,0],clips:[],masks:t,alpha:1,turn:null,filter:"",blend:""};return or(Eo(n,e),a,i,this.pictures),this.texture(n)}texture(e,t=!1){const i=new uc(e);return i.generateMipmaps=!0,i.minFilter=xi,i.magFilter=xt,i.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),i.flipY=!1,i.premultiplyAlpha=!0,this.renderer.initTexture(i),t||(e.width=e.height=0),i}empty(e){e.map?.dispose(),e.map=null}drop(e){e.fade?.dispose();for(const t of e.chunks)this.empty(t),t.mesh.geometry.dispose(),t.mesh.material.dispose()}dispose(){this.all.forEach(e=>this.drop(e)),this.all=[]}}function wo(r,e){return Object.assign(document.createElement("canvas"),{width:Math.max(1,Math.round(r.w*e)),height:Math.max(1,Math.round(r.h*e))})}function Eo(r,e){const t=r.getContext("2d");return kr(t),t.setTransform(r.width/e.w,0,0,r.height/e.h,0,0),t.translate(-e.x,-e.y),t}function Dv(r,e){const t=Math.max(1,Math.ceil(r.h/16)),[i,n]=[r.x-e,r.x+r.w-e],a=new Float32Array(t*18);for(let o=0;o<t;o++){const[c,l]=[r.y+r.h*o/t,r.y+r.h*(o+1)/t];a.set([i,c,0,i,l,0,n,l,0,i,c,0,n,l,0,n,c,0],o*18)}const s=new Pt;return s.setAttribute("position",new nt(a,3)),s}const Uv=1450,Iv=1e3,Nv=85,Fv=170,To=1600,Ao=15,Ov=260,Ro={link:-1,solid:null},kv=r=>r<.5?4*r*r*r:1-Math.pow(-2*r+2,3)/2,Bv=r=>1-Math.pow(1-r,2.6);class zv{constructor(e,t,i,n,a,s){this.canvas=e,this.settings=t,this.scroller=i,this.pages=n,this.pictures=a,this.reduced=s,this.renderer=new V0({canvas:e,antialias:!0,alpha:!0,stencil:!0,powerPreference:"high-performance"}),this.renderer.outputColorSpace=Xr,this.renderer.setClearColor(0,0),this.scene.add(this.root),this.strips=new Pv(this.renderer,a),this.shared={uPath:{value:null},uStart:{value:0},uStep:{value:1},uScroll:{value:0},uOpen:{value:0},uRange:{value:new Ge},uHover:{value:Array.from({length:Mo},()=>new Ge(-7,0))},uScreen:{value:new Ge(1,1)},uClear:{value:0},uTime:{value:0},uDone:{value:0},uThings:{value:this.things.shown},uSince:{value:0},uTouch:{value:new X}}}canvas;settings;scroller;pages;pictures;reduced;scan;path;open=0;hit=Ro;cost={frames:0,total:0,worst:0,tiles:0};onFrame=()=>{};onClosed=()=>{};position=()=>0;renderer;scene=new bd;root=new $r;camera=new Wt;view={width:1,height:1};shared;labels=[];things=new K0;strips;tiles=[];trash=[];frame=0;last=0;started=0;scroll=0;middle=0;done=0;arrived={value:0};track=0;wanted=0;progress=0;pointer=null;lean={x:0,y:0};hovers=[];density=2;signature="";dead=!1;get most(){return Math.max(1,this.scan.height-this.view.height)}async load(){await Promise.all([document.fonts.ready,this.pages.open(),ol(document,1500)]),cu(document);const{pictures:e}=this;let t=this.pages.read(this.scroller,e);if(!t)return!1;await e.load(ar(t.ops),To,this.late);const i=await Zo(To);return this.dead||((i||ar(t.ops).some(n=>n.kind==="image"&&n.src&&!n.src.startsWith("data:")&&(e.seeThrough(n.src)||e.ground(n.src))))&&(t=this.pages.read(this.scroller,e)??t),i&&await e.load(ar(t.ops),To,this.late),this.dead)?!1:(this.build(t),!0)}async refresh(e=!1,t=()=>!1){let i=this.pages.read(this.scroller,this.pictures);if(await Zo(700)){if(t())return null;i=this.pages.read(this.scroller,this.pictures)}return!i||this.dead?!1:!e&&mh(i)===this.signature?(this.scan.links=i.links,!1):(await this.pictures.load(ar(i.ops),700,this.late),this.dead?!1:t()?null:(this.build(i),!0))}glance(){this.pages.read(this.scroller,this.pictures)}late=e=>{this.strips.late(e);for(const t of this.tiles)t.ops.some(i=>i.kind==="image"&&(i.src===e||i.live===e)||i.masks?.some(n=>n.src===e))&&(t.stale=!0)};build(e){const t={tiles:this.tiles,trash:this.trash,objects:[...this.root.children]};this.trash=[],this.tiles=[],this.scan=e,this.signature=mh(e),this.resize();const{shared:i,pictures:n}=this,a=e.width/2,s=e.width+e.gutter*2,o={...i,uHalf:{value:a},uGutter:{value:e.gutter},uShadow:{value:0}},c=[],l=this.path.near,d=Math.min(this.renderer.capabilities.maxTextureSize,3600);this.density=Math.min(3,Math.max(1.5,this.renderer.getPixelRatio()*l),d/s);const u=Vv(e),h=({from:A,to:_},R,w)=>R+w/2>=A&&R+w/2<_,f=u.map(A=>{const _=[...e.solids,...e.cuts.map(R=>R.op)].filter(R=>h(A,R.y,R.h)&&R.h<Lo);return{top:Math.min(A.from,..._.map(R=>R.y-3)),end:Math.max(A.to,..._.map(R=>R.y+R.h+3))}}),g=(A,_)=>u.some((R,w)=>h(R,A,_)&&A>=f[w].top&&A+_<=f[w].end);e.solids=e.solids.filter(A=>g(A.y,A.h));const v=new Set(e.solids);e.cuts=e.cuts.filter(A=>g(A.op.y,A.op.h)&&(!A.on||v.has(A.on)));const p=new ev,m=new Map(t.tiles.map(A=>[A.key,A]));for(const[A,{from:_,to:R,background:w,doc:C}]of u.entries()){const{top:L,end:I}=f[A],D={x:0,y:L-gh,w:e.width,h:I-L+gh*2},N=e.ops.filter(oe=>Sn(oe,D)),F=e.cuts.filter(oe=>oe.op.y+oe.op.h/2>=_&&oe.op.y+oe.op.h/2<R),U=Gv(w,e),Z=U[0]*.3+U[1]*.59+U[2]*.11>.5,H={...o,uMap:{value:null},uCuts:{value:null},uGround:{value:new We().setRGB(...U)},uMapped:{value:0},uWas:{value:null},uMix:{value:1},uDark:{value:Z?.26:.5},uTile:{value:new X(D.w,D.y,D.h)}},q=F.length?av(F,Math.min(2e3,d/this.density)):null,Q=`${_} ${R} ${D.y} ${D.h} ${e.width} ${this.density} ${w} ${Co(N)} ${F.length}`,Me={...D,from:_,to:R,background:w,doc:C,ops:N,key:Q,packed:q,uniforms:H,meshes:[],map:null,cuts:null,was:null,stale:!1},pe=m.get(Q);if(pe&&!pe.stale)[Me.map,Me.cuts]=[pe.map,pe.cuts],[pe.map,pe.cuts]=[null,null],this.dress(Me);else if(!this.reduced&&this.open>.9&&!N.some(oe=>oe.mover)){const oe=t.tiles.find(Y=>Y.map&&!Y.was&&Y.from===_&&Y.to===R&&Y.w===D.w&&Y.y===D.y&&Y.h===D.h&&!Y.ops.some(K=>K.mover));oe&&([Me.was,oe.map]=[oe.map,null],H.uWas.value=Me.was,H.uMix.value=0)}const Ne=(oe,Y,K,me,Ce,ge={})=>{const Te=this.mesh(oe,Y,K,me,Ce,ge);return c.push(Te),Te};Ne(on(a+e.gutter,_,R),So,bo,H,0);const ie=new Q0;for(const oe of e.solids)oe.y+oe.h/2>=_&&oe.y+oe.h/2<R&&rv(ie,p,oe,a,oe.link);if(ie.position.length){const oe=ie.geometry();Me.meshes.push(Ne(oe,Kc,Qc,H,3)),Me.meshes.push(Ne(oe,Kc,Qc,{...H,uShadow:{value:1}},1,{transparent:!0,depthWrite:!1,stencilWrite:!0,stencilFunc:Zu,stencilRef:0,stencilZPass:$u}))}if(q){const oe=sv(q,a,Y=>Y.on&&Y.on.link>=0?Y.on.link:Y.link);Me.meshes.push(Ne(oe,hv,uv,H,4,{transparent:!0,depthWrite:!1,blending:za,blendEquation:Di,blendSrc:Hr,blendDst:lr,blendSrcAlpha:Hr,blendDstAlpha:lr}))}for(const oe of Me.meshes)oe.visible=!!Me.map;this.tiles.push(Me)}const[M,T]=[this.edgeColor(e,0),this.edgeColor(e,e.height-1)],x=A=>({...o,uMapped:{value:0},uMap:{value:null},uWas:{value:null},uMix:{value:1},uTile:{value:new X(1,0,1)},uGround:{value:new We().setRGB(...A)}});c.push(this.mesh(on(a+e.gutter,-3200,0),So,bo,x(M),0)),c.push(this.mesh(on(a+e.gutter,e.height,e.height+3200),So,bo,x(T),0));const S=A=>new X(...A[0]*.3+A[1]*.59+A[2]*.11>.5?[.1,.1,.12]:[1,1,1.03]);if(this.track=a+(e.gutter>=16?e.gutter/2:e.gutter),this.settings.progress!==!1){const A=e.sections.map(_=>_.y).slice(0,pa);for(;A.length<pa;)A.push(-9999);c.push(this.mesh(on(fv,-40,e.height+40),mv,gv,{...o,uDot:{value:S(e.ground)},uTrack:{value:this.track},uStops:{value:A},uLength:{value:e.height}},6,{transparent:!0,depthWrite:!1}))}const E=this.view.width<768;if(this.settings.stars!==!1){const A=(L,I,D,N,F)=>{const U={value:e.width/Math.round(e.width/D)};c.push(this.mesh(on(a,L,I),xv,yv,{...o,uPitch:U,uDot:{value:S(N)},...F},.5,{transparent:!0,depthWrite:!1}))},_=Math.max(1,1.2/l),R=this.path.top+this.view.height/2+this.path.lead;R<-40&&A(R-240,-4,(E?6.5:9)*_,M,{uTop:{value:R},uEnd:{value:-4}});const w=this.most+this.view.height/2+this.path.bottom,C=e.height+6;w-C>40&&A(C,w+240,(E?5:6.5)*_,T,{uTop:{value:w},uEnd:{value:C},uSince:this.arrived})}c.push(...this.strips.build(e,o,Co)),this.labels=Av(p,e,E,this.settings.shapes),this.things.set($0(p)),c.push(this.mesh(p.geometry(),dv,pv,o,5,{transparent:!0,depthWrite:!1},!0)),this.root.add(...c),this.renderer.compile(this.scene,this.camera),this.root.remove(...t.objects);for(const A of t.trash)A.dispose();for(const A of t.tiles)this.strip(A),this.fade(A);this.middleAt(),this.develop(1e9,0)}mesh(e,t,i,n,a,s={},o=!1){const c=new co({glslVersion:Un,vertexShader:t,fragmentShader:i,uniforms:n,side:jt,...s});this.trash.push(c,e);const l=o?new Nd(e,c):new ei(e,c);return l.frustumCulled=!1,l.renderOrder=a,l}edgeColor(e,t){const i=document.createElement("canvas"),n=e.width/24,a=t>0?Math.max(0,t+1-n*1.5):0;if(Oa(i,{x:0,y:a,w:e.width,h:n},24/e.width,e.ops.filter(u=>(u.kind==="fill"||u.kind==="image"&&u.alpha>.5)&&!u.mover&&u.w>e.width*.9&&u.y<=a+1&&u.y+u.h>=a+n-1),(t?e.parts.at(-1):e.parts[0]).background,this.pictures),!i.width||!i.height)return e.ground;const{data:s}=i.getContext("2d").getImageData(0,0,i.width,1),o=u=>s.reduce((h,f,g)=>g%4===u?h+f:h,0)/i.width/255,c=[o(0),o(1),o(2)],l=Math.max(...c),d=l>.12&&l<.62&&e.ops.some(u=>u.kind==="image"&&u.w>e.width*.9&&u.y<=a+1&&u.y+u.h>=a+n-1)?.2:1;return c.map(u=>u*d)}dress(e){e.uniforms.uMap.value=e.map,e.uniforms.uCuts.value=e.cuts,e.uniforms.uMapped.value=e.map?1:0;for(const t of e.meshes)t.visible=!!e.map}fade(e){e.was?.dispose(),e.was=e.uniforms.uWas.value=null,e.uniforms.uMix.value=1}strip(e){e.map?.dispose(),e.cuts?.dispose(),e.map=e.cuts=null}develop(e,t,i=!1){const{path:n,middle:a,tiles:s}=this,[o,c]=[a+n.top,a+n.bottom],l=v=>Math.max(0,o-v.to,v.from-c),d=performance.now(),u=s.filter(v=>(!v.map||v.stale)&&l(v)<=t).sort((v,p)=>l(v)-l(p));for(const v of u)if(this.paint(v),this.painted=performance.now(),this.painted-d>e)break;const h=s.filter(v=>v.map),f=(this.view.width<768?26e6:72e6)/(this.density*this.density);let g=h.reduce((v,p)=>v+p.w*p.h,0);if(i&&!u.length){const v=s.filter(p=>!p.map||p.stale).sort((p,m)=>l(p)-l(m))[0];v&&g+v.w*v.h<f*.9&&(this.paint(v),this.painted=performance.now())}if(!(g<=f))for(const v of h.sort((p,m)=>l(m)-l(p))){if(g<=f||l(v)<300)break;g-=v.w*v.h,this.strip(v),this.dress(v)}}paint(e){this.strip(e),e.stale=!1,this.cost.tiles++;const{pictures:t}=this,i=Math.min(this.density,Math.min(this.renderer.capabilities.maxTextureSize,4096)/e.h),n=e.doc.createElement("canvas");if(Oa(n,e,i,e.ops,e.background,t),e.map=this.texture(n,!1),e.packed){const{items:a,w:s,h:o}=e.packed,c=e.doc.createElement("canvas");c.width=Math.ceil(s*i),c.height=Math.ceil(o*i);const l=c.getContext("2d");kr(l);for(const{cut:d,x:u,y:h,pad:f}of a){const{op:g}=d;l.setTransform(c.width/s,0,0,c.height/o,0,0),l.beginPath(),l.save(),l.rect(u,h,g.w+f*2,g.h+f*2),l.clip(),l.translate(u+f-g.x,h+f-g.y),or(l,{...g,clips:g.clips.filter(v=>!!v.path)},i,t),l.restore()}e.cuts=this.texture(c,!0)}this.dress(e)}texture(e,t){const i=new uc(e);return i.generateMipmaps=!0,i.minFilter=xi,i.magFilter=xt,i.anisotropy=Math.min(16,this.renderer.capabilities.getMaxAnisotropy()),i.flipY=!1,i.premultiplyAlpha=t,this.renderer.initTexture(i),e.width=e.height=0,i}resize(){const e={width:this.canvas.clientWidth||window.innerWidth,height:this.canvas.clientHeight||window.innerHeight};this.view=e,this.renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),this.renderer.setSize(e.width,e.height,!1),this.renderer.getDrawingBufferSize(this.shared.uScreen.value);const t=lv(e,this.scan.width+this.scan.gutter*2);this.path?this.path.fit(e,t):this.path=new ov(e,t);const{path:i,camera:n,shared:a}=this;n.fov=Math.atan(e.height/2/i.distance)*360/Math.PI,n.aspect=e.width/e.height,n.near=i.distance*.08,n.far=i.distance*6,n.position.set(0,0,i.distance),n.updateProjectionMatrix(),a.uClear.value=e.width>=1024?212/e.width*a.uScreen.value.x:0,a.uPath.value=i.table,a.uStart.value=i.start,a.uStep.value=i.step,a.uRange.value.set(i.top,i.bottom)}painted=0;moved=-1e4;start(){this.wanted=1,this.scroll=this.position(),this.done=0,this.middleAt(),this.develop(1e9,0),this.frame||(this.last=this.started=performance.now(),this.frame=requestAnimationFrame(this.tick))}keepClear(e){this.things.keepClear(e)}close(){this.wanted=0}setPointer(e){this.pointer=e}scrollFor(e){const{sections:t}=this.scan,{lead:i,current:n}=this.path,a=t[e+1]?.y??1/0;return(Math.min(t[e].y+this.view.height*.3,a-n-12)-this.view.height/2-i)/(1-Math.min(.9,i/this.most))}flat(e){const{left:t,top:i,right:n,bottom:a}=e.getBoundingClientRect(),s=this.scroller.top+this.scan.parts[0].shift,o=({x:c,y:l,w:d,h:u})=>c+d>t-this.scan.left&&c<n-this.scan.left&&l+u>i+s&&l<a+s;return!this.scan.cuts.some(c=>o(c.op))&&!this.scan.solids.some(c=>o(c)&&!(c.w>n-t&&c.h>a-i))}pick(e){if(this.open<.9)return Ro;const{scan:t,path:i}=this,n=t.width/2,a=l=>{const{x:d,s:u}=i.unproject(e.x,e.y,l);return{x:d+n,y:u+this.middle}},s=a(0),o=t.solids.filter(l=>Math.abs(l.y+l.h/2-s.y)<l.h/2+60),c=[...new Set(o.map(l=>l.top))].sort((l,d)=>d-l);for(const l of c){const d=a(l),u=o.find(f=>f.top===l&&d.x>=f.x&&d.x<=f.x+f.w&&d.y>=f.y&&d.y<=f.y+f.h);if(!u)continue;const h=this.linkAt(d);return{link:h>=0?h:u.link,solid:u.link>=0?u:null}}return{link:this.linkAt(s),solid:null}}linkAt(e){let t=-1,i=1/0;return this.scan.links.forEach((n,a)=>{const s=Xo(n);s.w*s.h<i&&s.w>0&&e.x>=s.x&&e.x<=s.x+s.w&&e.y>=s.y&&e.y<=s.y+s.h&&([t,i]=[a,s.w*s.h])}),t}point(e){this.hit={link:e,solid:this.scan.solids.find(t=>t.link===e&&e>=0)??null}}middleAt(){const e=Math.min(1,Math.max(0,this.scroll/this.most));return this.middle=this.scroll+this.view.height/2+this.path.lead*this.open*(1-e),e}tick=e=>{this.frame=requestAnimationFrame(this.tick);const t=performance.now(),i=Math.min(50,e-this.last);this.last=e;const n=this.reduced?1:this.wanted?i/Uv:-i/Iv;this.progress=this.reduced?this.wanted:Math.min(1,Math.max(0,this.progress+n)),this.open=this.wanted?Bv(this.progress):kv(this.progress);const a=this.position(),s=this.reduced?1:1-Math.exp(-i/Nv);this.scroll+=(a-this.scroll)*s,Math.abs(a-this.scroll)<.05&&(this.scroll=a);const o=this.middleAt();this.done+=(o-this.done)*(this.reduced?1:1-Math.exp(-i/Fv));const c=this.reduced||!this.pointer?{x:0,y:0}:{x:this.pointer.x/this.view.width-.5,y:this.pointer.y/this.view.height-.5},l=1-Math.exp(-i/260);this.lean.x+=(c.x-this.lean.x)*l,this.lean.y+=(c.y-this.lean.y)*l,this.path.yaw=-this.lean.x*.07*this.open,this.path.pitch=-this.lean.y*.035*this.open,this.root.rotation.set(this.path.pitch,this.path.yaw,0),this.path.bend(this.open);const d=e-this.moved<140,u=this.progress===1&&e-this.moved>350&&e-this.painted>90;this.develop(this.progress<1?0:5,this.progress<1?0:this.view.height*(d?.6:1.4),u),this.strips.update(this.middle+this.path.top,this.middle+this.path.bottom,e-this.moved<300),this.pointer&&this.wanted&&(this.hit=d?Ro:this.pick(this.pointer)),this.hover(i);for(const p of this.tiles)p.was&&(p.uniforms.uMix.value=Math.min(1,p.uniforms.uMix.value+i/Ov),p.uniforms.uMix.value===1&&this.fade(p));this.things.update(this.path,this.middle,this.view,this.open,this.reduced?1e6:i);const{shared:h}=this;h.uOpen.value=this.open,this.reduced||(h.uTime.value=(e-this.started)/1e3),this.open>.45&&(h.uSince.value=this.reduced?99:h.uSince.value+i/1e3),this.open>.45&&this.middle+this.path.bottom>this.scan.height+60&&(this.arrived.value=this.reduced?99:this.arrived.value+i/1e3);const f=h.uTouch.value,g=this.pointer&&!this.reduced?this.path.unproject(this.pointer.x,this.pointer.y):null;g&&f.set(g.x,g.s+this.middle,f.z),f.z+=((g?1:0)-f.z)*l,h.uDone.value=this.done*this.scan.height,h.uScroll.value=this.middle,this.renderer.render(this.scene,this.camera),this.onFrame({scan:this.scan,path:this.path,scroll:this.middle,ahead:this.path.lead*Math.max(0,1-this.scroll/(this.view.height*.1)),open:this.open,labels:this.labels,things:this.things,hit:this.hit,view:this.view,time:e-this.started,track:{x:this.track,y:this.done*this.scan.height,done:this.done}});const v=performance.now()-t;this.cost.frames++,this.cost.total+=v,this.cost.worst=Math.max(this.cost.worst,v),!this.wanted&&this.progress===0&&(cancelAnimationFrame(this.frame),this.frame=0,this.onClosed())};hover(e){const t=this.hit.link>=0?this.hit.link:-1,i=this.hovers.length<Mo;t>=0&&i&&!this.hovers.some(n=>n.id===t)&&this.hovers.push({id:t,amount:0,speed:0});for(const n of this.hovers){const a=n.id===t?1:0;if(this.reduced)n.amount=a;else for(let s=e/1e3;s>0;s-=.008){const o=Math.min(.008,s);n.speed+=((a-n.amount)*Ao*Ao-2*Ao*n.speed)*o,n.amount+=n.speed*o}}this.hovers=this.hovers.filter(n=>n.id===t||n.amount>.004),this.shared.uHover.value.forEach((n,a)=>n.set(this.hovers[a]?.id??-7,this.hovers[a]?.amount??0))}async proof(e){const{scan:t,pictures:i}=this,n=document.createElement("canvas");return Oa(n,{x:0,y:0,w:t.width,h:Math.min(t.height,16e3/e)},e,t.ops,t.background,i),n.toDataURL("image/png")}dispose(){this.dead=!0,cancelAnimationFrame(this.frame),this.root.clear();for(const e of this.tiles)this.strip(e),this.fade(e);this.strips.dispose();for(const e of this.trash)e.dispose();this.renderer.dispose(),this.renderer.forceContextLoss()}}const Hv=(r,e)=>r==="mover"&&e?.again?e.at:r==="live"||r==="element"||r==="on"?void 0:e,Co=r=>JSON.stringify(r.filter(e=>!e.idle),Hv),mh=r=>`${r.width} ${r.height} ${r.links.length} ${Co(r.ops)}`;function Gv(r,e){if(r===e.background)return e.ground;const t=Object.assign(document.createElement("canvas"),{width:1,height:1}).getContext("2d");t.fillStyle=r,t.fillRect(0,0,1,1);const{data:i}=t.getImageData(0,0,1,1);return[i[0]/255,i[1]/255,i[2]/255]}const gh=24,Lo=1100;function Vv(r){const[e,t]=[260,620],i=[...r.solids.map(s=>[s.y-3,s.y+s.h+3]),...r.cuts.map(s=>[s.op.y-3,s.op.y+s.op.h+3])].sort((s,o)=>s[0]-o[0]),n=[];for(const[s,o]of i){const c=n[n.length-1];c&&s<=c[1]?c[1]=Math.max(c[1],o):n.push([s,o])}const a=[];for(const s of r.parts){let o=s.from;for(;o<s.to;){let c=Math.min(s.to,o+t);s.to-c<120&&(c=Math.min(s.to,o+Lo));const l=c<s.to&&n.find(([d,u])=>c>d&&c<u);l&&(l[0]>=o+e?c=l[0]:l[1]<=o+Lo&&(c=l[1])),c=Math.min(s.to,c),a.push({from:o,to:c,background:s.background,doc:s.doc}),o=c}}return a}function on(r,e,t){const i=Math.max(1,Math.ceil((t-e)/16)),n=new Float32Array(i*18);for(let s=0;s<i;s++){const o=e+(t-e)*s/i,c=e+(t-e)*(s+1)/i;n.set([-r,o,0,-r,c,0,r,c,0,-r,o,0,r,c,0,r,o,0],s*18)}const a=new Pt;return a.setAttribute("position",new nt(n,3)),a}const Wv=`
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
@media print { .root { display: none; } }
`,vh=420,Xv=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,fa=new gu;let ma=null;const qv=()=>{let r=document.querySelector("[data-curved-3d-pages]");return r||(r=document.createElement("div"),r.dataset.curved3dPages="",r.setAttribute("data-curved-3d-ignore",""),r.inert=!0,document.body.append(r)),r},ga=r=>(ma?.of!==r&&(ma={of:r,is:new pu(r,qv())}),ma.is);async function jv(r){const e=ga(r);await e.open();const t=e.read(new Ia(document,r),fa);t&&await fa.load(ar(t.ops),8e3,()=>{})}class Yv{constructor(e){this.settings=e;const t={back:"Back to flat",sections:"Sections",...e.text};this.scroller=new Ia(document,e);const i=this.host.attachShadow({mode:"open"}),n=new CSSStyleSheet;n.replaceSync(Wv),i.adoptedStyleSheets=[n],this.host.setAttribute("data-curved-3d-ignore",""),i.innerHTML='<div class="root" data-phase="loading"><div class="void"></div><div class="stage" aria-hidden="true"></div><canvas class="overlay" aria-hidden="true"></canvas><div class="track" tabindex="-1"><div class="length"></div></div><nav class="hud"><ul></ul></nav><div class="hud"><button type="button" class="back"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/></svg><span></span><kbd>Esc</kbd></button></div></div>';const a=s=>i.querySelector(s);this.root=a(".root"),this.track=a(".track"),this.length=a(".length"),this.list=a("ul"),this.back=a(".back"),this.back.querySelector("span").textContent=t.back,a("nav").setAttribute("aria-label",t.sections),a(".stage").append(this.canvas),this.stage=new zv(this.canvas,e,this.scroller,ga(e),fa,this.reduced),this.overlay=new Rh(a(".overlay"),{progress:e.progress!==!1,rulers:e.rulers!==!1}),document.body.append(this.host)}settings;host=document.createElement("curved-3d");root;track;length;list;back;canvas=document.createElement("canvas");stage;overlay;scroller;abort=new AbortController;observers=[];reduced=Xv();ready=!1;timer=0;syncing=0;busy=0;address=location.href;settled=()=>{};closed=new Promise(e=>this.settled=e);async open(){const{stage:e,overlay:t,track:i,scroller:n}=this;return e.position=()=>i.scrollTop,await e.load()?this.abort.signal.aborted?!1:(this.ready=!0,this.arrange(),i.scrollTop=n.top,e.onFrame=a=>{t.draw(a),this.root.toggleAttribute("data-hot",a.hit.link>=0)},t.onActive=a=>{this.list.querySelectorAll("button").forEach((s,o)=>o===a?s.setAttribute("aria-current","true"):s.removeAttribute("aria-current"))},e.onClosed=()=>{this.root.dataset.phase="gone",setTimeout(()=>this.remove(),200)},this.listen(),e.start(),this.root.dataset.phase="open",this.track.focus({preventScroll:!0}),this.settings.onOpen?.(),this.waits.push(window.setTimeout(this.wake,this.reduced?100:1600)),!0):(this.remove(),!1)}woken=0;walked=-1e4;wake=async()=>{const{scroller:e}=this,t=performance.now();if(t-this.moved<900||t-this.pressed<2500){this.waits.push(window.setTimeout(this.wake,1e3));return}const i=window.innerHeight*.85,n=e.top,a=Math.min(e.most,i*14);if(a<40)return;Ta(2e3);const s=l=>{e.to(l),this.put=e.top,this.walked=performance.now()};this.waking=!0,n>i/2&&(s(0),await new Promise(l=>setTimeout(l,400)));const o=l=>l.getElementsByTagName("*").length,c=[...e.root.getElementsByTagName("*")].filter(l=>{const{top:d,bottom:u,width:h,height:f}=l.getBoundingClientRect();return u>0&&d<window.innerHeight&&h>80&&f>60&&o(l)>3&&o(l)<200});for(const l of[!1,!0]){if(l&&c.filter(d=>!d.isConnected||o(d)<2).length<2)break;this.waking=!l;for(let d=i;d<a+i&&!(this.abort.signal.aborted||this.root.dataset.phase!=="open"||this.stirred>t||performance.now()-t>(l?9e3:1500));d+=i)if(s(Math.min(d,a)),await new Promise(u=>requestAnimationFrame(()=>requestAnimationFrame(u))),!!l){if(await new Promise(u=>setTimeout(u,320)),this.stirred>t)break;this.stage.glance(),this.again(!1,!0)}}if(!this.abort.signal.aborted){this.moved>t&&++this.woken<4&&this.waits.push(window.setTimeout(this.wake,1500)),s(this.stirred>t?Math.min(this.track.scrollTop,e.most):n);for(const l of[500,1200])this.waits.push(window.setTimeout(()=>{this.waking=!1,this.again(!1,!0)},l))}};waking=!1;close=()=>{if(!this.ready)return this.remove();this.root.dataset.phase!=="closing"&&(this.sync(),this.root.dataset.phase="closing",this.stage.close())};remove(){this.abort.signal.aborted||(this.abort.abort(),clearTimeout(this.timer),clearTimeout(this.syncing),this.waits.forEach(clearTimeout),this.observers.forEach(e=>e.disconnect()),this.stage.dispose(),this.host.remove(),ma?.is.close(),this.settings.onClose?.(),this.settled())}arrange(){const{stage:e,list:t}=this;this.length.style.height=`${e.most+this.root.clientHeight}px`;const i=e.scan.sections.map(a=>a.name);[...t.querySelectorAll(".name")].map(a=>a.textContent).join("|")!==i.join("|")&&t.replaceChildren(...i.map((a,s)=>{const o=document.createElement("li");return o.innerHTML='<button type="button"><span class="name"></span><span class="dot"></span></button>',o.querySelector(".name").textContent=a,o.querySelector("button").addEventListener("click",()=>this.goTo(s)),s===this.overlay.active&&o.firstElementChild.setAttribute("aria-current","true"),o}));const n=[t,this.back].map(a=>a.getBoundingClientRect()).filter(a=>a.width);e.keepClear(n.map(a=>({x0:a.left,y0:a.top,x1:a.right,y1:a.bottom}))),this.overlay.dots=[...t.querySelectorAll(".dot")].map(a=>a.getBoundingClientRect()).filter(a=>a.width).map(a=>({x:a.x+a.width/2,y:a.y+a.height/2}))}goTo(e){this.overlay.picked=e;const t=e===0?0:this.stage.scrollFor(e);this.track.scrollTo({top:t,behavior:this.reduced?"instant":"smooth"})}sync=()=>{const e=Math.min(this.track.scrollTop,this.scroller.most);Math.abs(this.scroller.top-e)<=1||(this.scroller.to(e),this.put=this.scroller.top)};gliding=0;hands=0;put=-1;due=0;cost=0;lastRead=0;stirred=0;moved=0;pressed=-1e4;changed=!1;again=(e=!1,t=!1)=>{if(!this.ready||this.root.dataset.phase!=="open"||this.waking&&!e)return;const i=performance.now(),n=i+(t?Math.max(20,this.lastRead+Math.min(400,80+this.cost*4)-i):e?140:350*2**this.busy);this.timer&&this.due<=n&&!e||(clearTimeout(this.timer),this.due=n,this.timer=window.setTimeout(async()=>{this.timer=0;const a=performance.now()-this.moved,s=()=>performance.now()-this.pressed>1500&&performance.now()-this.moved<vh;if(s()||performance.now()-this.pressed>1500&&!t&&!e&&performance.now()-this.stirred<450){this.changed=!0,this.due=performance.now()+Math.max(60,vh-a),this.timer=window.setTimeout(()=>{this.timer=0,this.again(e,t)},this.due-performance.now());return}this.changed=!1;const o=performance.now(),c=this.stage.refresh(e,s);this.watch?.takeRecords();const l=await c;if(l===null)return this.changed=!0,this.again(e,t);this.lastRead=performance.now(),this.cost=this.lastRead-o,this.busy=l&&!e&&!t?Math.min(5,this.busy+1):0,l&&this.arrange()},n-i))};settle(e){const t=jh(e,i=>this.stage.flat(i));return t==="found"&&this.again(!1,!0),t==="known"}answer(){Ta(1500),this.pressed=performance.now(),this.waking=!1,this.busy=0,this.again(!1,!0);for(const e of[260,700,1400])this.waits.push(window.setTimeout(()=>this.again(!1,!0),e))}waits=[];watch;listen(){const{root:e,stage:t,overlay:i,track:n,scroller:a}=this,{signal:s}=this.abort;n.addEventListener("scroll",()=>{this.stirred=this.moved=performance.now(),t.moved=this.moved,Ta(700),clearTimeout(this.syncing),this.syncing=window.setTimeout(()=>{this.syncing=0,this.sync(),(this.changed||document.getAnimations().some(p=>p.timeline!==document.timeline))&&this.again()},Math.max(160,this.gliding-performance.now()))},{signal:s,passive:!0}),(a.inner?a.root:window).addEventListener("scroll",()=>{if(Math.abs(a.top-this.put)<1||performance.now()-this.walked<500)return;this.put=-1;const p=performance.now(),m=Math.abs(a.top-Math.min(n.scrollTop,a.most));m<=1||p-this.hands<300||(m>140&&(this.gliding=p+900),n.scrollTo({top:a.top,behavior:p<this.gliding&&!this.reduced?"smooth":"instant"}))},{signal:s,passive:!0});const o=()=>{this.hands=performance.now(),this.gliding=0,i.picked=-1};for(const p of["wheel","touchmove"])e.addEventListener(p,o,{signal:s,passive:!0});n.addEventListener("pointerdown",o,{signal:s});let c=0,l=0;window.addEventListener("keydown",p=>{const m=this.root.getRootNode().activeElement?.matches("button");if(!/^(Arrow(Up|Down)|Page(Up|Down)|Home|End)$/.test(p.key)&&(p.key!==" "||m)||(o(),p.ctrlKey||p.metaKey||p.altKey||p.defaultPrevented))return;p.preventDefault();const M=n.scrollHeight-n.clientHeight,T=n.clientHeight*.875,x=p.timeStamp-l<400?c:n.scrollTop,S={ArrowUp:-40,ArrowDown:40,PageUp:-T,PageDown:T," ":p.shiftKey?-T:T,Home:-M,End:M}[p.key];c=Math.max(0,Math.min(M,x+(p.key==="Home"||p.key==="End"?S*2:S))),l=p.timeStamp,n.scrollTo({top:c,behavior:this.reduced?"instant":"smooth"})},{signal:s,capture:!0});const d=p=>({x:p.clientX,y:p.clientY}),u=p=>p.composedPath()[0].closest?.("button")!=null;e.addEventListener("pointermove",p=>{if(p.pointerType!=="mouse")return;this.stirred=performance.now();const m=d(p),M=i.noteAt(m);t.setPointer(u(p)||M?null:m),M?t.point(M.link):u(p)&&t.point(-1)},{signal:s}),e.addEventListener("pointerleave",()=>{t.setPointer(null),t.point(-1)},{signal:s});for(const p of["wheel","touchmove","pointerdown","pointerup","mousedown","mouseup","touchstart","touchend","click","auxclick","dblclick","focusin","focusout"])this.host.addEventListener(p,m=>m.stopPropagation(),{signal:s,passive:!0});for(const p of["click","auxclick"])e.addEventListener(p,m=>{if(u(m)||p==="auxclick"&&m.button!==1)return;const M=d(m);this.press(i.noteAt(M)?.link??t.pick(M).link,m)},{signal:s});document.addEventListener("focusin",p=>{if(this.host.contains(p.target))return;t.setPointer(null);const m=t.scan.links.findIndex(T=>T.element===p.target);t.point(m);const M=t.scan.links[m]&&Xo(t.scan.links[m]);M?.w&&n.scrollTo({top:M.y-e.clientHeight*.45,behavior:this.reduced?"instant":"smooth"})},{signal:s}),window.addEventListener("keydown",p=>{p.key==="Escape"&&!p.defaultPrevented&&this.close()},{signal:s});const h=new ResizeObserver(()=>{const p=`${e.clientWidth} ${e.clientHeight} ${a.height}`;if(p===f)return;const m=!f;f=p,ga(this.settings).resize(),m||this.again(!0)});let f="";h.observe(e),h.observe(a.root),a.inner||h.observe(document.documentElement);const g=new MutationObserver(p=>{p.filter(m=>m.attributeName!=="style"||m.target===document.documentElement?!0:this.host.contains(m.target)||Ih(m.target)?!1:Aa(m.target)?!0:(Lh(m.target)&&this.again(!1,!0),!Ph(m.target))).filter(m=>{const M=m.target.nodeType===1?m.target:m.target.parentElement;return!M||this.host.contains(M)||M===document.documentElement||M===document.body?!0:!this.settle(m.type==="childList"?M.firstElementChild??M:M)}).some(m=>!this.host.contains(m.target)&&!m.target.closest?.("[data-curved-3d-ignore]"))&&(this.address!==location.href&&(this.address=location.href,this.busy=0),this.again())});this.watch=g,g.observe(a.root,{subtree:!0,childList:!0,characterData:!0,attributes:!0,attributeFilter:["style","class","src","open","hidden","aria-expanded","data-state"]}),g.observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","data-mode","style"]});const v=window.setInterval(()=>{Dh()&&this.again(!1,!0);for(const p of document.getAnimations()){const{effect:m}=p,{target:M,pseudoElement:T}=m??{};Sa(p)&&M&&!T&&!this.host.contains(M)&&m.getComputedTiming().iterations!==1/0&&this.settle(M)}},300);for(const p of["transitionrun","transitionend","transitioncancel","animationstart","animationend"])a.root.addEventListener(p,m=>{this.host.contains(m.target)||Aa(m.target)||m instanceof TransitionEvent&&!/transform|translate|height|opacity|display/.test(m.propertyName)||this.again(!1,!0)},{signal:s,passive:!0});this.observers.push(h,g,{disconnect:()=>clearInterval(v)})}press(e,t){const i=this.stage.scan.links[e];if(!i)return t.type==="click"&&this.tap(document.body,t),this.answer();const{element:n,field:a}=i;if(a&&n.ownerDocument===document){this.close(),this.closed.then(()=>n.focus());return}const{ctrlKey:s,metaKey:o,shiftKey:c,altKey:l,button:d}=t;if(n.ownerDocument!==document){const u=n.closest("a[href]");if(!u)return n.click(),this.answer();const h=document.createElement("a");return h.href=u.href,h.target=u.target,h.rel=u.rel,document.body.append(h),h.dispatchEvent(new MouseEvent("click",{bubbles:!0,cancelable:!0,ctrlKey:s,metaKey:o,shiftKey:c,altKey:l,button:d})),h.remove()}this.tap(n,t),this.answer()}tap(e,{ctrlKey:t,metaKey:i,shiftKey:n,altKey:a,button:s}){const o=e.getBoundingClientRect(),c={bubbles:!0,cancelable:!0,composed:!0,view:window,detail:1,ctrlKey:t,metaKey:i,shiftKey:n,altKey:a,button:s,clientX:o.x+o.width/2,clientY:o.y+o.height/2},l={...c,pointerId:1,pointerType:"mouse",isPrimary:!0};e.dispatchEvent(new PointerEvent("pointerdown",{...l,buttons:1})),e.dispatchEvent(new MouseEvent("mousedown",{...c,buttons:1})),e.dispatchEvent(new PointerEvent("pointerup",l)),e.dispatchEvent(new MouseEvent("mouseup",c)),e.dispatchEvent(new MouseEvent("click",c))}report(){const{stage:e}=this,{scan:t,cost:i}=e,n={};for(const s of t.solids)n[s.kind]=(n[s.kind]??0)+1;const a=ga(this.settings).missing;return{sheet:{width:t.width,height:t.height,left:t.left},sections:t.sections.map(s=>({name:s.name,at:Math.round(s.y)})),raised:{...n,outlines:t.cuts.length},links:t.links.length,pictures:{blocked:[...fa.blocked]},notes:[...new Set(t.remarks),...a.map(s=>`page not opened: ${s}`)],frame:{average:+(i.total/Math.max(1,i.frames)).toFixed(2),worst:+i.worst.toFixed(1),frames:i.frames,painted:i.tiles}}}proof(e=1){return this.stage.proof(e)}}export{Yv as View,jv as warm};
