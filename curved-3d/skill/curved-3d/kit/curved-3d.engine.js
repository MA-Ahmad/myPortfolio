/*! curved-3d 0.1.0 | MIT | includes three.js, MIT, (c) three.js authors */
/* eslint-disable */
const Dr=(r,e=0,t=1)=>Math.min(t,Math.max(e,r)),Bt=(r,e,t)=>{const i=Dr((r-e)/(t-e));return i*i*(3-2*i)},Th=([r,e,t])=>r+e+t>1.5,Ho=(r,e)=>{const t=r.x+(e.x-r.x)*.5;return{a:{x:t,y:r.y},b:{x:t,y:e.y}}},Eh=(r,e,t)=>{const{a:i,b:n}=Ho(r,e),a=(s,o,c,l)=>(1-t)**3*s+3*(1-t)**2*t*o+3*(1-t)*t*t*c+t**3*l;return{x:a(r.x,i.x,n.x,e.x),y:a(r.y,i.y,n.y,e.y)}};class Ah{constructor(e,t){this.canvas=e,this.parts=t,this.g=e.getContext("2d");const i=getComputedStyle(e);this.sans=i.fontFamily,this.mono=i.getPropertyValue("--curve-mono").trim()||"monospace"}canvas;parts;dots=[];active=0;picked=-1;onActive=()=>{};g;strength=[];areas=[];passed=[];room=new Map;head=0;readout=1;inset=0;sans="sans-serif";mono="monospace";noteAt(e){return this.areas.find(t=>e.x>=t.x&&e.x<=t.x+t.w&&e.y>=t.y&&e.y<=t.y+t.h)?.note??null}draw(e){const{canvas:t,g:i}=this,{view:n,open:a}=e,s=Math.min(2,window.devicePixelRatio||1),[o,c]=[Math.round(n.width*s),Math.round(n.height*s)];(t.width!==o||t.height!==c)&&(t.width=o,t.height=c),i.setTransform(s,0,0,s,0,0),i.clearRect(0,0,n.width,n.height);const l=Bt(a,.55,1);l<=0||(this.measures(e,l),this.passed=[],this.wires(e,l),this.areas=[],n.width>=1024&&this.notes(e,l),this.parts.progress&&this.progress(e,l),this.parts.rulers&&this.rulers(e,l))}fade(e,t){return Bt(e,-10,t*.08)*(1-Bt(e,t*.84,t*.97))}progress({scan:e,path:t,scroll:i,view:n,track:a},s){const{g:o}=this,c=e.width/2+e.gutter,l=t.project(c+25,a.y-i);this.head=l.y;const d=!this.areas.some(m=>m.note.side>0&&l.y>m.y-14&&l.y<m.y+m.h+14),u=l.x<n.width-44;this.readout+=((d&&u?1:0)-this.readout)*.16,this.inset+=((u?0:1)-this.inset)*.16,o.font=`500 ${Dr(12.5*l.scale,10,16)}px ${this.mono}`,o.textBaseline="middle";const h=.95*s*Bt(l.y,-10,24)*(1-Bt(l.y,n.height*.95,n.height)),p=`${Math.round(a.done*100)}%`;for(const[m,v,f]of[[this.readout,"left",l.x],[this.inset,"right",t.project(c-22,a.y-i).x]]){if(m<.01)continue;o.textAlign=v;const g=v==="right"&&Th(e.ground)?"20,20,24":"255,255,255";o.fillStyle=`rgba(${g},${h*m})`,o.fillText(p,f,l.y)}}rulers({scan:e,path:t,scroll:i,view:n},a){const{g:s}=this,o=e.width/2+e.gutter;s.textBaseline="middle";const c=Math.max(0,Math.ceil((i+t.top)/500)*500);for(let l=c;l<=Math.min(e.height,i+t.bottom);l+=500)for(const d of[-1,1]){const u=t.project(d*(o+25),l-i);if(this.areas.some(v=>v.note.side===d&&u.y>v.y-12&&u.y<v.y+v.h+12)||d>0&&Math.abs(u.y-this.head)<20)continue;s.font=`${Dr(11.5*u.scale,8,15)}px ${this.mono}`;const h=s.measureText(String(l)).width+4;if(d<0?u.x<h:u.x>n.width-h)continue;const p=this.dots,m=d<0?this.free(`${l}`,u.x-h,u.y-7,h,14)*(p.length&&u.x-h<p[0].x+12&&u.y>p[0].y-16&&u.y<p[p.length-1].y+16?0:1):1;s.textAlign=d<0?"right":"left",s.fillStyle=`rgba(255,255,255,${.5*m*a*this.fade(u.y,n.height)})`,s.fillText(String(l),u.x,u.y)}}measures({labels:e,path:t,scroll:i,view:n,things:a},s){const{g:o}=this;o.textBaseline="middle";for(const c of e){const l=a.shown[c.thing]??1,d=c.y-i;if(d<t.top-100||d>t.bottom+100)continue;const u=t.project(c.x,d,c.h),h=this.fade(u.y,n.height)*(1-Bt(d,t.bottom*.45,t.bottom*.8));h<=.01||u.x<56||u.x>n.width-56||(o.font=`${Dr(12*u.scale,8.5,14)}px ${this.mono}`,o.textAlign=c.align<0?"right":c.align>0?"left":"center",o.fillStyle=`rgba(255,255,255,${.62*s*h*l*l})`,o.fillText(c.text,u.x,u.y))}}wires({scan:e,path:t,scroll:i,ahead:n,view:a,track:s,things:o},c){const{g:l,dots:d}=this,u=e.sections[0]?.y??0,h=u+(i-n+t.current-u)*Bt(s.done,0,.07),p=h+Math.max(0,e.height-h)*Bt(s.done,.8,1);let m=0;if(e.sections.forEach((M,w)=>{M.y<=p&&(m=w)}),e.sections[this.picked]&&(m=this.picked),m!==this.active&&(this.active=m,this.onActive(m)),o.wire=[],!d.length)return;e.sections.forEach((M,w)=>{this.strength[w]=(this.strength[w]??0)+((w===m?1:0)-(this.strength[w]??0))*.12});const v=-(e.width/2+e.gutter),f=e.sections.flatMap(({targets:M},w)=>M.map(x=>({target:x,i:w}))).flatMap(({target:M,i:w})=>{const x=d[w],S=this.strength[w];if(!x||S<.01)return[];const E=M.y-i;if(E<t.top||E>t.bottom)return[];const A=t.project(M.x,E,M.h),_=M.x-v>170?t.project(v,E,M.h):A,R=S*c*Bt(A.y,-10,50)*(1-Bt(A.y,a.height*.8,a.height*.95))*Bt(_.x-x.x,16,60);return R<=.01?[]:[{dot:x,rim:_,p:A,alpha:R,lit:S,pale:M.pale}]});for(const{dot:M,rim:w,alpha:x,lit:S}of f){if(x<.05)continue;const E=Array.from({length:33},(A,_)=>Eh(M,w,_/32));this.passed.push(...E),S>.4&&o.wire.push(...E)}const g=[{ink:"255,255,255"}];if(f.some(M=>M.pale)){const M=new Path2D,[w,x]=[t.top,t.bottom];for(let E=0;E<=40;E++){const A=t.project(v,w+(x-w)*E/40);M.lineTo(A.x,A.y)}M.lineTo(a.width,a.height*2),M.lineTo(a.width,-a.height);const S=new Path2D(M);S.rect(-a.width,-a.height*4,a.width*4,a.height*12),g[0].area=S,g.push({ink:"20,20,24",area:M,pale:!0},{ink:"255,255,255",area:M,pale:!1})}for(const{ink:M,area:w,pale:x}of g){l.save(),w&&l.clip(w,"evenodd"),l.lineWidth=1;for(const{dot:S,rim:E,p:A,alpha:_,lit:R,pale:T}of f){if(x!==void 0&&x!==T)continue;const{a:C,b:L}=Ho(S,E);l.strokeStyle=`rgba(${M},${.55*_})`;const I=Math.hypot(A.x-S.x,A.y-S.y)*1.3;l.setLineDash(R>.985?[]:[I*R,I*2]),l.beginPath(),l.moveTo(S.x,S.y),l.bezierCurveTo(C.x,C.y,L.x,L.y,E.x,E.y),l.lineTo(A.x,A.y),l.stroke(),l.setLineDash([]),l.fillStyle=`rgba(${M},${_})`,l.beginPath(),l.arc(A.x,A.y,2.2*R,0,6.2832),l.fill()}l.restore()}}free(e,t,i,n,a){const s=this.passed.some(l=>l.x>t-8&&l.x<t+n+8&&l.y>i-6&&l.y<i+a+6),o=this.room.get(e)??(s?0:1),c=o+((s?0:1)-o)*.16;return this.room.set(e,c),c}notes({scan:e,path:t,scroll:i,view:n,hit:a},s){const{g:o}=this,c=e.width/2+e.gutter;o.textBaseline="alphabetic";for(const l of e.notes){const d=l.y-i;if(d<t.top||d>t.bottom)continue;const u=t.project(l.x,d,l.h),{side:h}=l,p=Dr(17*u.scale,11,21),m=20*u.scale,v=u.y-m,f=t.project(h*c,d).x+h*22*u.scale;o.font=`500 ${p}px ${this.sans}`;const g=o.measureText(l.text).width,M=h<0?f-g-200:n.width-24-f-g,w=s*this.fade(u.y,n.height)*Bt(M,-6,14)*(h<0?this.free(`${l.text} ${l.y}`,f-g,v-p*1.7,g,p*1.7+4):1);if(w<=.01)continue;const x=a.link===l.link?1:0,S=o.createLinearGradient(f,0,f+h*(g+40),0);S.addColorStop(0,`rgba(3,3,4,${.92*w})`),S.addColorStop(.75,`rgba(3,3,4,${.92*w})`),S.addColorStop(1,"rgba(3,3,4,0)"),o.fillStyle=S,o.fillRect(h<0?f-g-40:f,v-p*1.7,g+40,p*1.7),o.strokeStyle=`rgba(255,255,255,${(.42+.4*x)*w})`,o.lineWidth=1,o.beginPath(),o.moveTo(u.x,u.y),o.lineTo(u.x+h*m,v),o.lineTo(f+h*(g+6),v),o.stroke(),o.fillStyle=`rgba(255,255,255,${w})`,o.beginPath(),o.arc(u.x,u.y,2,0,6.2832),o.fill(),o.textAlign=h<0?"right":"left",o.fillText(l.text,f,v-p*.45),this.areas.push({note:l,x:h<0?f-g:f,y:v-p*1.7,w:g,h:p*2.1})}}}const Go=14,Rh=r=>r.ownerDocument.defaultView;function ya(r){const{transform:e,translate:t}=Rh(r).getComputedStyle(r),i={x:0,y:0};if(e&&e!=="none"){const n=/matrix(3d)?\(([^)]+)\)/.exec(e);if(!n)return null;const a=n[2].split(",").map(Number),[s,o,c,l,d,u]=n[1]?[a[0],a[1],a[4],a[5],a[12],a[13]]:a;if(Math.abs(s-1)>.001||Math.abs(l-1)>.001||Math.abs(o)>.001||Math.abs(c)>.001)return null;[i.x,i.y]=[d,u]}if(t&&t!=="none"){const{offsetWidth:n=0,offsetHeight:a=0}=r,[s,o="0"]=t.split(" "),c=(l,d)=>(parseFloat(l)||0)*(l.endsWith("%")?d/100:1);i.x+=c(s,n),i.y+=c(o,a)}return i}const Gi=new Map,Ma=new WeakMap,Vo=500;function Ch(r){const{transform:e,translate:t,opacity:i,filter:n,scale:a}=r.style??{},s=`${e} ${t}`,o=`${i} ${n} ${a}`,c=performance.now(),l=Ma.get(r);if(l?.at===s&&l.look===o)return!1;if(!l||c-l.since>Vo||l.look!==o)return Gi.delete(r),Ma.set(r,{at:s,look:o,since:c,times:1,looked:l&&l.look!==o?c:l?.looked??0}),!1;if(Object.assign(l,{at:s,since:c,times:l.times+1}),l.times<4||c-l.looked<600)return!1;const d=!Gi.has(r);return Gi.set(r,c),d}const Lh=r=>Gi.has(r)||(Ma.get(r)?.times??0)>1;function Ph(){let r=!1;for(const[e,t]of Gi)performance.now()-t<Vo&&e.isConnected||(Gi.delete(e),r=!0);return r}const Sa=({playState:r,timeline:e})=>r==="running"&&!(e&&"source"in e)&&!(e&&"subject"in e);function Dh(r){const e=new Set,t=new Set;for(const i of r.getAnimations?.()??[]){const n=i.effect;if(!Sa(i)||!n?.target||n.pseudoElement)continue;const a=n.getKeyframes(),s=a.some(l=>"transform"in l||"translate"in l),o=!a.some(l=>"scale"in l||"rotate"in l||/scale|rotate|skew/.test(String(l.transform??""))),c=n.getComputedTiming().iterations===1/0;s&&o&&(c||"transitionProperty"in i)?e.add(n.target):c&&t.add(n.target)}for(const i of Gi.keys())i.ownerDocument===r&&e.add(i);return{slides:e,idle:t}}const ar=r=>r.some(e=>e.mover)?r.flatMap(e=>e.mover?[e,...e.mover.ops]:[e]):r;function Wo(r){if(!r.mover)return r;const e=ya(r.mover.element)??{x:0,y:0},{box:t}=r.mover,[i,n]=[Math.max(t.x,r.x+e.x),Math.max(t.y,r.y+e.y)];return{x:i,y:n,w:Math.max(0,Math.min(t.x+t.w,r.x+e.x+r.w)-i),h:Math.max(0,Math.min(t.y+t.h,r.y+e.y+r.h)-n)}}const ba=new WeakMap,Ur=new WeakSet,Xo=new WeakSet,Uh=r=>[r,...r.children].some(e=>Ur.has(e)),Ih=r=>ba.get(r)??r,Nh=420,Fh=6e3,Oh=[90,700,1600,3200];let hn=null;function qo(r){hn??=Object.assign(document.createElement("canvas"),{width:24,height:24}).getContext("2d",{willReadFrequently:!0}),hn.clearRect(0,0,24,24);try{return hn.drawImage(r,0,0,24,24),hn.getImageData(0,0,24,24).data.every((e,t)=>t%4!==3||e===0)}catch{return!1}}function kh(r,e){return Promise.all([...new Set(r)].map(t=>{if(t?.tagName!=="CANVAS"||ba.has(t)||Ur.has(t)||Xo.has(t))return;Ur.add(t);const i=t;return!i.width||!i.height||!qo(i)?void Ur.delete(t):new Promise(n=>{const a=i.ownerDocument.defaultView;let s=!1;const o=[i,i.parentElement].filter(f=>f!==null),c=o.map(f=>f.getAttribute("style")),l=()=>o.forEach((f,g)=>c[g]===null?f.removeAttribute("style"):f.setAttribute("style",c[g])),d=()=>{s||(s=!0,Ur.delete(i),p.disconnect(),l(),n())};let u=!0;const h=()=>{if(s||qo(i))return;const f=document.createElement("canvas");[f.width,f.height]=[i.width,i.height],f.getContext("2d").drawImage(i,0,0),ba.set(i,f),u||e(i),d()},p=new a.ResizeObserver(()=>{h(),a.requestAnimationFrame(h)});o.forEach(f=>p.observe(f));const m=()=>{s||a.requestAnimationFrame(()=>{h(),setTimeout(m)})};m();const v=()=>{if(!s){a.dispatchEvent(new a.Event("resize"));for(const f of o)f!==i&&(f.style.width=`${f.getBoundingClientRect().width-1}px`);setTimeout(()=>!s&&l(),90)}};for(const f of Oh)setTimeout(v,f);setTimeout(()=>{u=!1,n()},Nh),setTimeout(()=>{s||Xo.add(i),d()},Fh)})}))}const un=new WeakMap,jo=(r,e)=>{const[t,i]=[r.x+r.w/2,r.y+r.h/2];return t>e.x&&t<e.x+e.w&&i>e.y&&i<e.y+e.h},dn=(r,e)=>Math.abs(r.w-e.w)<8&&Math.abs(r.h-e.h)<8,Bh=(r,e)=>jo(r,e)&&!dn(r,e)&&r.clips.every(t=>t.x<r.x+r.w&&t.x+t.w>r.x&&t.y<Math.min(r.y+r.h,e.y+e.h)&&t.y+t.h>Math.max(r.y,e.y));function Yo(r,e,t){if(!e&&!t)return r;const i=a=>({...a,x:a.x+e,y:a.y+t}),n={...i(r),clips:r.clips.map(i),masks:r.masks?.map(i)};return n.kind==="text"&&(n.over&&=i(n.over),n.baseline+=t,n.lines=n.lines.map(a=>({...a,y:a.y+t}))),n}function zh(r){const e=r.solids.filter(t=>!t.on&&(t.kind==="card"||t.kind==="tile")&&t.w>80&&t.h>60);for(const t of e){const i=f=>{for(;f;f=f.on)if(f===t)return!0;return!1},n=r.ops.filter(f=>Bh(f,t)),a=r.solids.filter(f=>f!==t&&i(f)),s=r.cuts.filter(f=>i(f.on)),o=()=>({x:t.x,y:t.y,w:t.w,h:t.h,ops:n.flatMap(f=>f.mover?.again?f.mover.ops:f.mover?[]:[f]),solids:a,cuts:s,bare:0}),c=un.get(t.element),l=performance.now(),d=n.reduce((f,g)=>f+(g.mover?g.mover.ops.length:1),0)+a.length+s.length;if(d&&(!c||!dn(c,t)||d>=(c.ops.length+c.solids.length+c.cuts.length)*.5)){un.set(t.element,o());continue}if(!c||!dn(c,t))continue;const u=t.element.getBoundingClientRect();if(!(u.bottom>0&&u.top<(t.element.ownerDocument.defaultView?.innerHeight??0)))c.bare=0;else if(l-(c.bare||=l)>1200){d?un.set(t.element,o()):un.delete(t.element);continue}if(d){const[f,g,M]=[new Set(n),new Set(a),new Set(s)];r.ops=r.ops.filter(w=>!f.has(w)),r.solids=r.solids.filter(w=>!g.has(w)),r.cuts=r.cuts.filter(w=>!M.has(w))}const[h,p]=[t.x-c.x,t.y-c.y],m=new Map;for(const f of c.solids)m.set(f,{...f,x:f.x+h,y:f.y+p,cy:f.cy+p,link:t.link});for(const f of m.values())f&&(f.on=m.get(f.on)??t);let v=-1;r.ops.forEach((f,g)=>{jo(f,t)&&dn(f,t)&&(v=g)}),r.ops.splice(v+1||r.ops.length,0,...c.ops.map(f=>Yo(f,h,p))),r.solids.push(...m.values()),r.cuts.push(...c.cuts.map(f=>({...f,op:Yo(f.op,h,p),cy:f.cy+p,link:t.link,on:m.get(f.on)??t})))}}const pn=new Map,fn=new Set;function Hh(r){if(!pn.has(r)){pn.set(r,null);const e=Gh(r).then(t=>{pn.set(r,t)},()=>{});fn.add(e),e.finally(()=>fn.delete(e))}return pn.get(r)}async function $o(r){return fn.size?(await Promise.race([Promise.all(fn),new Promise(e=>setTimeout(e,r))]),!0):!1}async function Gh(r){const e=await fetch(r,{mode:"cors",credentials:"same-origin"});if(!e.ok)return null;const t=await e.blob();return new Promise((i,n)=>{const a=new FileReader;a.onload=()=>i(a.result),a.onerror=n,a.readAsDataURL(t)})}const Tt=new Map,Zo=new WeakMap,wa=new WeakSet,Vh=8,Jo=260,Ko=2e4;let Ta=0;const Ea=r=>Ta=Math.max(Ta,performance.now()+r),Qo=(r,e)=>r.width>=4&&r.height>=4&&r.height<=420&&r.width*r.height<=Math.min(42e4,e.innerWidth*e.innerHeight*.35);function Wh(r){const e=r.ownerDocument.defaultView;let t=(r.closest("svg")?.parentElement??r).parentElement;for(;t&&(t.matches("span,b,i,em,strong,small,a,button")||wa.has(t)||!t.getClientRects().length);)t=t.parentElement;if(!t||t.matches("body,html,main"))return null;let i=t.getBoundingClientRect();if(!Qo(i,e))return null;for(let n=t.parentElement;n&&!n.matches("body,html,main,header,nav,section,article,footer,li,a,button");n=n.parentElement){const a=n.getBoundingClientRect(),{backgroundColor:s,borderTopWidth:o,boxShadow:c}=e.getComputedStyle(n);if(!Qo(a,e)||a.height>i.height*1.25+8||c!=="none"||o!=="0px"||!/transparent|, 0\)$/.test(s))break;[t,i]=[n,a]}return t}const Aa=r=>{for(let e=r;e&&Tt.size;e=e.parentElement)if(Tt.has(e))return e;return null},Xh=r=>Tt.has(r);function qh(r,e){if(!r?.isConnected)return null;const t=performance.now(),i=Aa(r);if(i){const c=Tt.get(i),{width:l,height:d}=i.getBoundingClientRect();return Math.abs(l-c.w)<1.5&&Math.abs(d-c.h)<1.5?(t-c.last>Jo&&c.bursts++,Object.assign(c,{dirty:!0,last:t}),"known"):(Tt.delete(i),wa.add(i),"found")}if(t<Ta)return null;const n=Wh(r);if(!n)return null;const{width:a,height:s}=n.getBoundingClientRect(),o=Zo.get(n);if(!o)return Zo.set(n,{since:t,last:t,bursts:1,w:a,h:s}),null;if(Math.abs(o.w-a)>1.5||Math.abs(o.h-s)>1.5)return o.bursts>1&&wa.add(n),Object.assign(o,{w:a,h:s,last:t}),null;if(t-o.last>Jo&&Object.assign(o,{bursts:o.bursts+1,since:t}),o.last=t,o.bursts<2&&!(t-o.since>200&&e(n)))return null;if(Tt.size>=Vh){const[c]=[...Tt].sort((l,d)=>l[1].last-d[1].last)[0];if(t-Tt.get(c).last<Ko/2)return null;Tt.delete(c)}for(const c of Tt.keys())n.contains(c)&&Tt.delete(c);return Tt.set(n,{dirty:!0,w:a,h:s,last:t,bursts:o.bursts}),"found"}function jh(){for(const[r,{last:e,bursts:t}]of Tt)(!r.isConnected||t<3&&performance.now()-e>Ko)&&Tt.delete(r)}function Yh(r){const e=Tt.get(r),t=!e||e.dirty;return e&&(e.dirty=!1),t||r.getAnimations({subtree:!0}).some(Sa)}const el=r=>{const e=Tt.get(r);e&&(e.dirty=!0)},$h="html,body,main,table,thead,tbody,tr,td,th,option,optgroup,br,hr,path,code:not(pre code),mark,colgroup,iframe,li:has(>ul)";class Zh{constructor(e,t,i){this.view=t,this.k=e.height??1;for(const{at:n,by:a}of e.raise??[])for(const s of i.querySelectorAll(n))this.raised.set(s,a);this.flat=e.flat?`${e.flat},[data-curved-3d-flat]`:"[data-curved-3d-flat]"}view;raised=new Map;flat;k;asked(e){return this.raised.has(e)}title(e,t){if(e.matches(this.flat))return 0;const i=parseFloat(t.fontSize),n=this.raised.has(e)&&/^(H\d|P|SPAN|STRONG|B|A|DIV)$/.test(e.tagName)&&t.backgroundColor==="rgba(0, 0, 0, 0)",a=/^H[12]$/.test(e.tagName)||/^H[3-6]$/.test(e.tagName)&&i>=22||e.getAttribute("role")==="heading",s=i>=34&&[...e.childNodes].some(o=>o.nodeType===3&&o.data.trim().length>1);return!n&&!(a&&i>=15||s)?0:(this.raised.get(e)??Math.min(8,Math.max(3,i*.13)))*this.k}link(e){return this.raised.has(e)||!e.closest(this.flat)?1.7*this.k:0}cell(e,t){return e<.05?0:(.15+e*.85)*Math.min(6,t*.5)*this.k}kind(e,t,i,n,a){if(e.matches($h)||e.matches(this.flat)||e.closest(this.flat))return null;if(this.raised.has(e))return!n.filled&&!n.lined&&!n.shadow&&/^(H\d|P|SPAN|STRONG|B|A|DIV)$/.test(e.tagName)&&!e.querySelector("img,svg")?null:["set",(this.raised.get(e)??6)*this.k];const s=this.guess(e,t,i,n,a);if(!s||a&&Math.abs(a.w-i.w)<6&&Math.abs(a.h-i.h)<6)return null;let o=0;for(let c=a;c;c=c.on)o++;return o>2?null:[s[0],s[1]*this.k]}guess(e,t,i,{filled:n,lined:a,shadow:s},o){const{w:c,h:l}=i,d=n||a||s,u=!(this.view<600&&parseFloat(t.borderTopLeftRadius)>3&&c<this.view-10)&&c>this.view*.86;if(l>640||u||c<10||l<10)return null;const h=e.matches("a,button,[role=button],summary,input[type=submit],input[type=button],input[type=reset]");return e.matches("img,video,canvas,picture>img")?c<40||l<40?null:["image",parseFloat(t.borderTopLeftRadius)>=Math.min(c,l)*.4||t.borderTopLeftRadius==="50%"?7:o?4:6]:e.matches("input:not([type=checkbox],[type=radio],[type=range],[type=hidden]),textarea,select")?d?["field",3]:null:!d||t.display==="inline"?null:h&&l<=84&&c<=460?["button",l<26?3:5]:l<=34&&c<=260?e.childElementCount>6||[...e.parentElement?.childNodes??[]].some(p=>p.nodeType===3&&p.data.trim().length>2)?null:["tag",3]:c<=96&&l<=96?Math.abs(c-l)<16?["tile",4]:null:c>=90&&l>=40?c/l>24?null:["card",o?4:6]:null}stands(e,t,i,n){return this.raised.has(e)?(this.raised.get(e)??5)*this.k:e.matches(this.flat)||e.closest(this.flat)||i.w>this.view*.6||i.h>520||t.position==="absolute"||i.w<26||i.h<26?0:(n?3:4.5)*this.k}}const Li=[0,0,0,0],Jh="script,style,template,noscript,link,meta,title,head,object,embed,[data-curved-3d-ignore]",Kh='input:not([type=button],[type=submit],[type=reset],[type=checkbox],[type=radio]),textarea,select,[contenteditable=""],[contenteditable=true]',Ra="a[href],button,summary,[role=button],[role=link],[role=tab],[onclick],input,textarea,select,label",st=r=>!r||r==="transparent"||/(?:\/|^\w+\((?:[^,]+,){3})\s*0(\.0+)?%?\s*\)$/.test(r);function ni(r){const e=[];let t=0,i=0;for(let n=0;n<r.length;n++){const a=r[n];a==="("?t++:a===")"?t--:a===","&&!t&&(e.push(r.slice(i,n).trim()),i=n+1)}return e.push(r.slice(i).trim()),e}const mn=/(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^)]*\)|#[0-9a-f]{3,8}\b/i,gn=r=>/^url\((["']?)(.*)\1\)$/s.exec(r)?.[2]??null;function tl(r,e){const t=r&&(r.on?ye.doc.querySelector(r.on):ye.doc.documentElement);if(!r||!t)return e();const i={cls:t.getAttribute("class"),attr:r.attribute&&t.getAttribute(r.attribute[0])},n=new CSSStyleSheet;n.replaceSync("*,*::before,*::after{transition:none!important}"),ye.doc.adoptedStyleSheets=[...ye.doc.adoptedStyleSheets,n],r.remove&&t.classList.remove(...r.remove.split(/\s+/)),r.add&&t.classList.add(...r.add.split(/\s+/)),r.attribute&&t.setAttribute(...r.attribute);try{return e()}finally{i.cls===null?t.removeAttribute("class"):t.setAttribute("class",i.cls),r.attribute&&(i.attr==null?t.removeAttribute(r.attribute[0]):t.setAttribute(r.attribute[0],i.attr)),ye.win.getComputedStyle(t).color,ye.doc.adoptedStyleSheets=ye.doc.adoptedStyleSheets.filter(a=>a!==n)}}function Qh(r,e,t){const i=Math.min(...r.map(l=>l.reach.from)),n=Math.max(...r.map(l=>l.reach.to)),a=r.some(l=>l.anchor()),s=Math.abs(i+n-e)/2,o=!a&&s<e*.12?e/2:(i+n)/2;if(t)return{left:Math.round(o-Math.min(e,t)/2),width:Math.min(e,t)};if(e<768)return{left:a?Math.round(o-e/2):0,width:e};const c=Math.min(e,Math.max(360,Math.ceil(Math.max(o-i,n-o)+40)*2));return{left:Math.round(a?o-c/2:Math.min(e-c,Math.max(0,o-c/2))),width:c}}function eu(r,e){const t=[];jh();for(const h of r){Fr(h.doc);const{dark:p}=h.settings,m=Dh(h.doc),v=tl(p,()=>{const f=tu(h.scroller);try{const g=new Lo(h,e,m);return g.collect()?g:null}finally{f()}});if(v)t.push(v);else if(h.first)return null}const i=r[0].scroller.width,{left:n,width:a}=Qh(t,i,r[0].settings.width);let s=0;const o=t.map(h=>{Fr(h.source.doc);const p=h.finish(a,n,s);return s=p.to,p}),c=h=>o.flatMap(p=>p[h]),l=[];for(const h of o){const p=l.length;l.push(...h.links);for(const m of[...h.solids,...h.cuts,...h.notes])m.link>=0&&(m.link+=p)}const d={ops:c("ops"),solids:c("solids"),cuts:c("cuts")};zh(d);let u=c("sections");for(;u.length>16;)u=u.filter((h,p)=>p%3!==2);return{left:n+t[0].anchor(),width:a,height:s,gutter:i>=768?24:8,parts:o.map(({from:h,to:p,background:m,doc:v,shift:f})=>({from:h,to:p,background:m,doc:v,shift:f})),background:o[0].background,ground:o[0].ground,...d,links:l,sections:u,notes:c("notes"),find:h=>{for(const p of o){const m=p.find(h);if(m)return m}return null},remarks:c("remarks")}}function tu(r){const e=r.top<1,t=[];for(const i of r.root.querySelectorAll("*")){const n=ye.win.getComputedStyle(i);if(n.position!=="sticky"||e&&n.bottom==="auto")continue;const a=i.getAttribute("style");i.style.setProperty("position","relative","important"),i.style.setProperty("inset","auto","important"),t.push(()=>a===null?i.removeAttribute("style"):i.setAttribute("style",a))}return()=>t.forEach(i=>i())}class Pi{constructor(e){this.z=e}z;own=[];flow=[];under=[];over=[];flat(e){e.push(...this.own);const t=i=>i.map((n,a)=>[n,a]).sort((n,a)=>n[0].z-a[0].z||n[1]-a[1]);for(const[i]of t(this.under))i.flat(e);e.push(...this.flow);for(const[i]of t(this.over))i.flat(e);return e}}const iu=6,vn={most:110,kept:84,titleMost:52,titleKept:36};class Lo{constructor(e,t,i){this.source=e,this.pictures=t,this.moving=i,this.settings=e.settings,this.scroller=e.scroller,this.offset={x:0,y:this.scroller.top},this.pieces=new Zh(this.settings,this.scroller.width,e.doc),this.scope=this.settings.content&&e.doc.querySelector(this.settings.content)||this.scroller.root}source;pictures;moving;left=0;links=[];solids=[];cuts=[];solidOf=new Map;remarks=[];pieces;offset;settings;scroller;scope;page=new Pi(0);raw=[];background="";reach={from:0,to:0};boxOf(e){const t=e.top-this.slid.y+this.offset.y,i=this.folded(t);return{x:e.left-this.slid.x-this.left,y:i,w:e.width,h:this.folded(t+e.height)-i}}mover=null;slid={x:0,y:0};movers=0;slide(e,t,i){if(this.mover||i.turn||this.movers>=Go||t.position==="fixed")return!1;const n=ya(e),a=e.getBoundingClientRect();if(!n||a.width<24||a.height<8)return!1;const s=(t.position==="absolute"?i.held:i.clips).filter(f=>!f.turn),[o,c]=[Math.max(-1e4,...s.map(f=>f.x)),Math.max(-1e4,...s.map(f=>f.y))],l={x:o,y:c,w:Math.min(1e6,...s.map(f=>f.x+f.w))-o,h:Math.min(1e6,...s.map(f=>f.y+f.h))-c};if(l.w<8||l.h<8)return!1;const d={element:e,box:l,masks:i.masks,ops:[],on:i.solid},u=new Pi(0);this.mover=d,this.slid=n,this.place(e,t,this.boxOf(a),{...i,clips:[],held:[],masks:void 0,context:u,layer:u},{...i,context:u,layer:u},t.position!=="static",!1),this.mover=null,this.slid={x:0,y:0},d.ops=u.flat([]).filter(f=>f.alpha>.02);const h=f=>Math.round(f*64)/64,p=new Set;for(const f of d.ops)for(const g of[f,...f.clips,...f.masks??[],...f.kind==="text"?[...f.lines,f.over]:[]])if(!(!g||p.has(g))){p.add(g);for(const M of["x","y","w","h","baseline"])typeof g[M]=="number"&&(g[M]=h(g[M]))}if(!d.ops.length)return!0;if(l.h>this.scroller.view*1.6){const[f,g]=[Math.min(...d.ops.map(w=>w.y)),Math.max(...d.ops.map(w=>w.y+w.h))],M=Math.max(l.y,f+n.y-160);[l.h,l.y]=[Math.min(l.y+l.h,g+n.y+160)-M,M]}this.movers++;const m=parseInt(t.zIndex),v=new Pi(Number.isNaN(m)?0:m);return(v.z<0?i.context.under:i.context.over).push(v),v.flow.push({...this.common(l,{...i,clips:[],masks:void 0,alpha:1}),kind:"fill",paint:"rgba(0, 0, 0, 0)",r:Li,mover:d}),!0}beats(e){if(this.mover||this.movers>=iu||!this.moving.idle.has(e)||e.querySelector("svg *,canvas,video")?.getAnimations?.().length)return!1;const{width:t,height:i}=e.getBoundingClientRect();return t*i>3&&t*i<4e4}patch(e,t,i){if(this.mover||i.turn||this.movers>=Go||t.position==="fixed")return!1;const n=this.boxOf(e.getBoundingClientRect());if(n.w<2||n.h<2)return!1;const a=Math.min(40,10+n.h*.5),s=[...t.position==="absolute"?i.held:i.clips].filter(w=>!w.turn),[o,c]=[Math.max(n.x-a,...s.map(w=>w.x)),Math.max(n.y-a,...s.map(w=>w.y))],l={x:o,y:c,w:Math.min(n.x+n.w+a,...s.map(w=>w.x+w.w))-o,h:Math.min(n.y+n.h+a,...s.map(w=>w.y+w.h))-c};if(l.w<4||l.h<4)return!1;const{source:d,pictures:u,moving:h}=this,p={...i,clips:[],held:[],masks:void 0,link:-1,solid:null};let m=null;const v={element:e,box:l,at:{...n},masks:i.masks,ops:[],on:i.solid,again:()=>(Fr(d.doc),m??=new Lo(d,u,h),tl(d.settings.dark,()=>m.part(e,p)))},f=new Pi(0);this.mover=v,this.place(e,t,{...n},{...i,clips:[],held:[],masks:void 0,context:f,layer:f},{...i,context:f,layer:f},t.position!=="static",!1),this.mover=null,v.ops=f.flat([]),this.movers++;const g=parseInt(t.zIndex),M=new Pi(Number.isNaN(g)?0:g);return(M.z<0?i.context.under:i.context.over).push(M),M.flow.push({...this.common(l,{...i,clips:[],masks:void 0,alpha:1}),kind:"fill",paint:"rgba(0, 0, 0, 0)",r:Li,mover:v}),!0}drawing(e,t){if(!this.drawn)return al(e,t);const i=`${ye.win.getComputedStyle(e).color} ${Math.round(t.w)} ${Math.round(t.h)} ${e.outerHTML}`,n=this.drawn.get(e);if(n?.as===i)return n.src;const a=al(e,t);return this.drawn.set(e,{as:i,src:a}),a}drawn=null;part(e,t){this.offset.y=this.scroller.top,this.links=[],this.drawn??=new WeakMap;const i=ye.win.getComputedStyle(e),n=this.boxOf(e.getBoundingClientRect()),a=new Pi(0);return this.mover={element:e,box:n,ops:[],on:null,again:()=>({ops:[],x:0,y:0})},this.place(e,i,{...n},{...t,context:a,layer:a},{...t,context:a,layer:a},i.position!=="static",!1),{ops:a.flat([]).filter(s=>s.alpha>.004),x:n.x,y:n.y}}collect(){this.background=this.ground(this.scope);const e={clips:[],held:[],alpha:1,turn:null,filter:"",blend:"",context:this.page,layer:this.page,link:-1,solid:null,title:0,behind:this.background,deco:null,ink:null};this.walk(this.scope,e),this.scroller.inner&&this.scope===this.scroller.root&&this.source.first&&this.around(e),this.raw=this.page.flat([]),this.reach=this.across();const{width:t,height:i}=this.scroller;for(const n of this.raw)n.kind!=="fill"||n.paint.includes("gradient(")||n.masks||n.alpha<1||n.turn||n.w<t*.97||n.h<i*.92||n.clips.some(a=>a.h<i*.92)||(this.background=gi(n.paint,this.background));return this.raw.length>0}around(e){const t=this.offset.y;this.offset.y=0;for(let i=this.scope;i.parentElement&&i!==ye.doc.body;i=i.parentElement)for(const n of i.parentElement.children){const a=n.getBoundingClientRect();n!==i&&a.top<60&&a.height>8&&a.height<180&&a.width>200&&this.walk(n,e)}this.offset.y=t}banner=[];finish(e,t,i){const{settings:n,scroller:a,scope:s,source:o}=this,c=this.boxOf(s.getBoundingClientRect());let l=Math.round(s===a.root?a.height:c.y+c.h),d=o.first||s===a.root?0:c.y;const u=o.first&&!o.last&&a.most<4;if(!o.first||!o.last){const x=this.raw.filter(A=>A.alpha>.1&&(A.kind==="text"||A.kind==="ring"||A.kind==="image"&&A.h<a.view*.9)),[S,E]=[Math.min(...x.map(A=>A.y)),Math.max(...x.map(A=>A.y+A.h))];(!o.first||u)&&Number.isFinite(S)&&(d=Math.max(d,S-72)),Number.isFinite(E)&&(l=Math.min(l,Math.round(E+(o.last?48:72))))}const h=i-Math.round(d);this.shift(this.raw,Math.round(t+this.anchor()),h);const p=o.first&&!u?l+h:this.fold(i,l+h);for(const x of this.banner){if(x.w<=e)continue;const S=(e-24)/x.w;Object.assign(x,{x:12,w:x.w*S,h:x.h*S})}const[m,v]=[this.reach.from+this.anchor()-this.left,this.reach.to+this.anchor()-this.left],f=this.raw.filter(x=>a.width>=768&&x.kind!=="fill"&&x.w<220&&x.h<220&&(x.x+x.w<=m+1||x.x>=v-1)),g=new Set(f.filter(x=>x.x<-2||x.x+x.w>e+2)),M=[...g];for(const x of g)for(const S of f)Math.max(x.x-S.x-S.w,S.x-x.x-x.w)<30&&Math.max(x.y-S.y-S.h,S.y-x.y-x.h)<24&&g.add(S);if(g.size>M.length*2)for(const x of[...g])M.includes(x)||g.delete(x);const w=this.raw.filter(x=>x.x<e&&x.x+x.w>0&&x.y<p&&x.y+x.h>i&&!g.has(x));if(this.cuts=this.cuts.filter(x=>!g.has(x.op)),!o.first||!o.last){const x={x:-10,y:i,w:e+20,h:p-i,r:Li,turn:null};for(const S of w)(S.y<i||S.y+S.h>p)&&(S.clips=[...S.clips,x])}return this.level(e,i,p),{from:i,to:p,shift:h,doc:o.doc,background:this.background,ground:ai(this.background),ops:w,solids:this.solids,cuts:this.cuts,links:this.links,sections:this.sections(s,e,i,p),notes:n.names===!1?[]:this.notes(s,e),find:x=>{const S=o.doc.querySelector(x),E=S&&this.boxOf(S.getBoundingClientRect());return E&&E.w>0?E:null},remarks:this.remarks}}ground(e){for(let i=e;i;i=i.parentElement){const n=ye.win.getComputedStyle(i).backgroundColor;if(!st(n))return n}const t=ye.win.getComputedStyle(ye.doc.body).backgroundColor;return st(t)?ye.win.getComputedStyle(ye.doc.documentElement).colorScheme.includes("dark")&&matchMedia("(prefers-color-scheme: dark)").matches?"rgb(18, 18, 18)":"rgb(255, 255, 255)":t}across(){const e=this.scroller.width;if(this.scroller.most<4&&this.onScreen)return{from:0,to:e};const t=[];for(const h of this.raw){if(h.alpha<.25||h.w>e*.9||h.y+h.h<=0||h.kind!=="text"&&h.kind!=="image"&&h.kind!=="ring"&&!h.mover)continue;let[p,m]=[h.x,h.x+h.w];for(const f of h.clips)[p,m]=[Math.max(p,f.x),Math.min(m,f.x+f.w)];if(m-p<2)continue;const v=h.kind==="ring"||h.clips.some(f=>this.frames.has(f))?0:Math.min(h.h,400)*(m-p);t.push({from:p,to:m,y:h.y,much:v,text:h.kind==="text"})}if(!t.length)return{from:0,to:e};const i=(h,p)=>{let m=0;const v=h.reduce((g,M)=>g+M.much,0),f=[...h].sort((g,M)=>p(g)-p(M));return p(f.find(g=>(m+=g.much)>v*.02)??f[0])},n=t.filter(h=>h.text),a=n.length?-i(n,h=>-h.to)-i(n,h=>h.from):e;this.banner=this.raw.filter(h=>h.kind==="image"&&h.y>this.scroller.height-this.scroller.view&&h.w>a*1.35&&Math.abs(h.x+h.w/2-e/2)<20);for(const h of this.banner){const p=t.findIndex(m=>!m.text&&m.y===h.y&&m.to-m.from>a);p>=0&&t.splice(p,1)}let[s,o]=[i(t,h=>h.from),-i(t,h=>-h.to)];for(let h=0;h<3;h++)for(const p of t)p.from<s&&p.to>s+20&&(s=p.from),p.to>o&&p.from<o-20&&(o=p.to);const[c,l]=[s,o],d=h=>h<160?e*.06:4;for(const h of t)h.from<s&&h.from>c-d(h.y)&&(s=h.from),h.to>o&&h.to<l+d(h.y)&&(o=h.to);for(const h of this.raw)h.kind!=="fill"||h.alpha<.5||h.w<160||h.h<160||h.w>e*.5||h.x>=s&&h.x+h.w<=o||h.paint.includes("gradient(")||gi(h.paint,this.background)===gi(this.background,this.background)||t.filter(p=>p.text&&p.from>=h.x&&p.to<=h.x+h.w&&p.y>=h.y&&p.y<=h.y+h.h).length>3&&([s,o]=[Math.min(s,h.x),Math.max(o,h.x+h.w)]);const u=this.anchor();return{from:Math.max(0,s)-u,to:Math.min(e,o)-u}}get onScreen(){return this.desk??=[...this.scope.querySelectorAll("*")].slice(0,60).some(e=>{const{width:t,height:i}=e.getBoundingClientRect();return t<this.scroller.width*.97||i<this.scroller.view*.9?!1:e.matches("img,video")||/url\(/.test(ye.win.getComputedStyle(e).backgroundImage)})}desk;anchor(){return this.settings.content?this.scope.getBoundingClientRect().left:0}shift(e,t,i){this.each(e,n=>{n.x-=t,n.y+=i},n=>n+i),this.left=t,this.offset.y+=i}each(e,t,i){const n=new Set,a=s=>{!s||n.has(s)||(n.add(s),t(s))};for(const s of e.flatMap(o=>o.mover?[o,...o.mover.ops]:[o]))if(a(s),s.mover&&(a(s.mover.box),a(s.mover.at??null),s.mover.masks?.forEach(a)),s.clips.forEach(a),s.masks?.forEach(a),s.kind==="text"){a(s.over),s.baseline=i(s.baseline);for(const o of s.lines)o.y=i(o.y)}this.solids.forEach(a),this.links.forEach(a);for(const s of this.cuts)a(s.op),s.cy=s.op.y+s.op.h/2}fold(e,t){const i=new Set(this.cuts.filter(c=>c.lift>=3).map(c=>c.op)),n=this.raw.filter(c=>c.alpha>.1&&c.y<t&&c.y+c.h>e&&(c.kind==="text"||c.h<this.scroller.view*.5||c.kind==="image"&&c.w<this.scroller.width*.9)).map(c=>({top:c.y,bottom:c.y+c.h,title:i.has(c)})).sort((c,l)=>c.top-l.top),a=[];let s=e,o=!1;for(const c of n){const[l,d]=o?[vn.titleMost,vn.titleKept]:[vn.most,vn.kept];c.top-s>l&&a.push({at:s+d/2,by:c.top-s-d}),c.bottom>s&&([s,o]=[c.bottom,c.title])}return a.length?(this.folded=c=>a.reduce((l,{at:d,by:u})=>l-Math.min(u,Math.max(0,c-d)),c),this.each(this.raw,c=>{const l=this.folded(c.y);c.h=this.folded(c.y+c.h)-l,c.y=l},this.folded),this.folded(t)):t}folded=e=>e;level(e,t,i){const n=u=>u.x>=-1&&u.x+u.w<=e+1&&u.y>=t-1&&u.y+u.h<=i+1;this.links=this.links.map(u=>u.y+u.h>t&&u.y<i?u:{...u,w:0,h:0});const a=Math.min(1.3,Math.max(1,e/820)),s=this.solids.filter(u=>u.kind==="cell"),[o,c]=[Math.min(...s.map(u=>u.lift)),Math.max(...s.map(u=>u.lift))];for(const u of this.solids)u.kind==="cell"&&(u.lift=c-o<.02?0:this.pieces.cell((u.lift-o)/(c-o),u.w)),u.lift*=a;for(const u of this.cuts)u.lift*=a;this.solids=this.solids.filter(u=>u.lift>.3&&n(u));const l=new Set(this.solids),d=u=>{for(;u&&!l.has(u);)u=u.on;return u};for(const u of this.solids){const h=u.on=d(u.on);u.base=h?.top??0,u.top=Math.round((u.base+u.lift)*4)/4,u.cy=h?.cy??u.y+u.h/2,u.delay=h?.delay??u.x/e*.8}this.cuts=this.cuts.filter(u=>n(u.op));for(const u of this.cuts)u.on=d(u.on),u.on?Object.assign(u,{cy:u.on.cy,delay:u.on.delay}):u.delay=u.op.x/e*1.1}walk(e,t){if(e.matches(Jh)||this.settings.skip&&e.matches(this.settings.skip)||!(this.source.first&&this.source.last)&&this.furniture(e))return;const i=ye.win.getComputedStyle(e);if(i.display==="none")return;if(i.display==="contents")return this.inside(e,i,t);if(this.moving.slides.has(e)&&this.slide(e,i,t)||(Xh(e)||this.beats(e))&&this.patch(e,i,t))return;const n={...t};(this.moving.idle.has(e)||Ua(e)&&[...this.moving.idle,...this.moving.slides].some(d=>e.contains(d)))&&(n.idle=!0);const a=e.getBoundingClientRect(),s=this.boxOf(a),{position:o}=i,c=o!=="static",l=o==="absolute"||o==="fixed";if(o==="fixed"&&!(this.source.first&&this.source.last&&this.scroller.most<4&&this.onScreen)){if(a.top>8||a.height>180||a.width<200||i.visibility==="hidden"||!this.source.first)return;s.y=a.top;const d=this.offset.y;this.offset.y=0,this.place(e,i,s,n,t,c,l),this.offset.y=d;return}this.place(e,i,s,n,t,c,l)}furniture(e){const{first:t,last:i}=this.source;if(e.tagName==="HEADER"&&e.querySelector("h1")&&e.getBoundingClientRect().height>140)return!1;if(!t&&/^(HEADER|NAV)$/.test(e.tagName)&&!e.closest("main,article"))return!0;if(i||e.tagName!=="FOOTER"||e.closest("article,blockquote"))return!1;for(let n=e;n.tagName!=="MAIN";n=n.parentElement){if(n.nextElementSibling&&n.closest("main"))return!1;if(!n.parentElement)break}return!0}place(e,t,i,n,a,s,o){let c=parseFloat(t.opacity);const l=c<.98&&this.arriving(e,t,c,o);if(l&&(c=1),c<.02||o&&i.w<=1&&i.h<=1||o&&/rect\((0(px)?[ ,]*){4}\)/.test(t.clip))return;n.alpha*=c;const d=rl(t);d&&(n.turn=n.turn?_n(n.turn,d):d);const u=l?t.filter.replace(/blur\([^)]*\)/g,"").trim()||"none":t.filter;u!=="none"&&(n.filter=`${n.filter} ${u}`.trim()),t.mixBlendMode!=="normal"&&(n.blend=t.mixBlendMode),o&&(n.clips=n.held);const h=parseInt(t.zIndex),p=s||/flex|grid/.test(e.parentElement?ye.win.getComputedStyle(e.parentElement).display:""),m=p&&!Number.isNaN(h)||c<1||t.transform!=="none"||t.filter!=="none"||t.isolation==="isolate"||t.mixBlendMode!=="normal"||au(t)||t.translate!=="none"||t.scale!=="none"||t.rotate!=="none";if(s||m){const E=new Pi(p&&!Number.isNaN(h)?h:0);(E.z<0?a.context.under:a.context.over).push(E),n.layer=E,m&&(n.context=E)}t.textDecorationLine!=="none"&&t.textDecorationLine?n.deco=t:(o||/^inline-/.test(t.display)||t.float!=="none")&&(n.deco=null);const v=n.turn?this.sizeOf(e,t,i,n.turn):i,f=t.visibility==="visible",g=Ca(t,v),M=this.linkOf(e,t,i,f);M>=0&&(n.link=M);const w=l||v.w<=0||v.h<=0?[]:this.masksOf(t,v,g,n.turn);w.length&&(n.masks=[...n.masks??[],...w]);const x=this.surface(t,n.behind);if(f&&i.w>2&&i.h>2&&!n.turn&&this.raise(e,t,i,g,n,x),st(t.backgroundColor)||(n.behind=gi(t.backgroundColor,n.behind)),t.clipPath!=="none"&&!t.clipPath.startsWith("url")&&t.display!=="inline"&&(n.clips=[...n.clips,{...v,r:Li,turn:n.turn,path:t.clipPath}]),f&&v.w>0&&v.h>0&&e!==ye.doc.documentElement){const E=e===ye.doc.body&&!m?this.page.own:n.layer.own.length||!(s||m)?n.layer.flow:n.layer.own;this.paintBox(E,t,v,g,n,e)}const S=e===this.scroller.root?null:this.clipOf(t,v,g,n.turn);S&&(n.clips=[...n.clips,S]),(s||d)&&(n.held=n.clips),!(f&&this.replaced(e,t,v,g,n))&&this.inside(e,t,n)}arriving(e,t,i,n){if(this.settings.reveal&&e.matches(this.settings.reveal)||ct(e,"IMG")||ct(e,"PICTURE"))return!0;if(i>=.9||e.closest("[inert],[aria-hidden=true]"))return!1;const a=e.style?.opacity;if(n&&this.covers(e))return!1;if(a)return t.pointerEvents!=="none"||!n;if(n||this.doubled(e))return!1;const s=t.transform!=="none"||t.translate!=="none"||t.animationName!=="none"||/opacity|all/.test(t.transitionProperty)&&t.transitionDuration!=="0s";return i<.05&&s}covers(e){const t=e.getBoundingClientRect();return[...e.parentElement?.querySelectorAll("img,video,picture")??[]].some(i=>{if(e.contains(i))return!1;const n=i.getBoundingClientRect();return n.width>40&&t.left<n.left+8&&t.right>n.right-8&&t.bottom>n.bottom-8&&t.top<n.bottom})}doubled(e){const t=e.getBoundingClientRect();return[...e.parentElement?.children??[]].some(i=>{if(i===e)return!1;const n=ye.win.getComputedStyle(i);if(n.position!=="absolute"||parseFloat(n.opacity)<.3||n.visibility!=="visible"||i.textContent!==e.textContent)return!1;const a=i.getBoundingClientRect();return a.width>=t.width*.9&&a.height>=t.height*.9})}framed(e,t,i,n){let a=null;try{a=e.contentDocument}catch{}if(!a?.defaultView||!a.body?.childElementCount||this.framing||t.w<40||t.h<40)return!1;const[s,o,c]=[ye.doc,this.slid,n.layer.flow.length],l=e.getBoundingClientRect(),[d,u]=[l.left+e.clientLeft,l.top+e.clientTop];this.framing=!0,Fr(a),this.slid={x:o.x-d,y:o.y-u};try{const h=ye.win.getComputedStyle(a.body),p={...t,r:i,turn:null};this.frames.add(p);const m=[...n.clips,p],v={...n,clips:m,held:m,title:0};for(const f of[ye.win.getComputedStyle(a.documentElement).backgroundColor,h.backgroundColor])st(f)||(n.layer.flow.push({...this.common(t,n),kind:"fill",paint:f,r:i}),v.behind=gi(f,v.behind));this.inside(a.body,h,v)}finally{this.slid=o,this.framing=!1,Fr(s)}return n.layer.flow.length>c||n.layer.over.length>0}framing=!1;frames=new Set;inside(e,t,i){if(e.tagName==="IFRAME")return;const n=e.tagName==="DETAILS"&&!e.open,a=e.shadowRoot;this.pseudo(e,"::before",t,i),t.display==="list-item"&&this.marker(e,t,i);const s=ct(e,"SLOT")&&e.assignedNodes().length?e.assignedNodes({flatten:!0}):(a??e).childNodes;for(const o of s)n&&o.tagName!=="SUMMARY"||(o.nodeType===3?t.visibility==="visible"&&this.text(o,e,t,i):o.nodeType===1&&this.walk(o,i));this.pseudo(e,"::after",t,i)}common(e,t){return{x:e.x,y:e.y,w:e.w,h:e.h,clips:t.clips,masks:t.masks,alpha:t.alpha,turn:t.turn,filter:t.filter,blend:t.blend,idle:t.idle}}sizeOf(e,t,i,n){const a="offsetWidth"in e;let s=a?e.offsetWidth:parseFloat(t.width),o=a?e.offsetHeight:parseFloat(t.height);return(!s||!o)&&([s,o]=[i.w/(Math.hypot(n[0],n[1])||1),i.h/(Math.hypot(n[2],n[3])||1)]),{x:i.x+(i.w-s)/2,y:i.y+(i.h-o)/2,w:s,h:o}}linkOf(e,t,i,n){if(!e.matches(Ra)||t.pointerEvents==="none"||!n)return-1;let a=i;for(const s of e.querySelectorAll(":scope > span")){if(ye.win.getComputedStyle(s).position!=="absolute")continue;const o=this.boxOf(s.getBoundingClientRect());o.w*o.h>a.w*a.h&&(a=o)}for(const s of["::before","::after"]){const o=ye.win.getComputedStyle(e,s);if(o.content!=="none"&&o.position==="absolute"&&o.top==="0px"&&o.left==="0px"&&o.right==="0px"&&o.bottom==="0px"){const c=La(e),l=c&&this.boxOf(c.getBoundingClientRect());l&&l.w*l.h>a.w*a.h&&(a=l)}}return a.w<2||a.h<2?-1:this.links.push({x:a.x,y:a.y,w:a.w,h:a.h,element:e,field:e.matches(Kh),mover:this.mover?.again?void 0:this.mover??void 0})-1}worded(e,t){const{element:i,field:n}=this.links[t.link];if(n||t.solid?.link===t.link)return 0;const[a,s]=[this.links[t.link],t.solid];return s&&a.w*a.h>s.w*s.h*.8?(s.link<0&&(s.link=t.link),0):(i.textContent?.trim().length??0)>70&&!e.closest("h1,h2,h3,h4,h5,h6,strong,b")?0:this.pieces.link(i)}surface(e,t){const i=!st(e.backgroundColor)&&gi(e.backgroundColor,t)!==gi(t,t)||e.backgroundImage!=="none"&&!e.backgroundClip.includes("text"),n=["Top","Right","Bottom","Left"].filter(s=>parseFloat(e[`border${s}Width`])>0&&e[`border${s}Style`]!=="none"&&!st(e[`border${s}Color`])).length,a=e.boxShadow!=="none"&&ni(e.boxShadow).some(s=>!st(mn.exec(s)?.[0]??"")&&ru(s));return{filled:i,lined:n===4,shadow:a}}raise(e,t,i,n,a,s){if(this.mover)return;const o=this.pieces.title(e,t);if(o&&(a.title=o),s.filled&&i.w<=22&&i.h<=22&&i.w>=5&&Math.abs(i.w-i.h)<3&&this.inGrid(e))return this.cell(e,i,t.backgroundColor,a.alpha,a);const c=this.pieces.kind(e,t,i,s,a.solid);if(!c||!this.whole(i,a)||/blur/.test(a.filter)||!this.pieces.asked(e)&&!e.childElementCount&&!e.textContent?.trim()&&!e.matches(Ra)&&!/^(IMG|VIDEO|CANVAS)$/.test(e.tagName)&&(a.layer.z<0||/absolute|fixed/.test(t.position)))return;const[l,d]=c,u=M=>!M.childElementCount&&!M.textContent?.trim()&&!M.matches(Ra);if(l==="tile"&&!this.pieces.asked(e)&&u(e)&&[...e.parentElement?.children??[]].filter(u).length>5||l==="image"&&this.seeThrough(e,s.filled)||l==="image"&&a.solid&&Math.abs(a.solid.y-i.y)<3&&Math.abs(a.solid.h-i.h)<5)return;const h=!s.lined&&!s.shadow&&st(t.backgroundColor),p=l!=="image"&&h?gn(ni(t.backgroundImage)[0]):null;if(p&&this.pictures.seeThrough(this.address(p)))return;const m=p?this.address(p):l==="image"&&ct(e,"IMG")&&!s.lined&&!s.shadow?this.address(this.sourceOf(e)):"",v=ct(e,"VIDEO")&&!s.lined&&!s.shadow?this.pictures.filmGround(e):m&&this.pictures.ground(m);if(v&&ai(a.behind).every((M,w)=>Math.abs(M-v[w])<.035)||l==="card"&&!s.shadow&&!this.pieces.asked(e)&&this.ruled(e,t)||l==="card"&&!s.filled&&!s.shadow&&Math.max(...n)<2&&i.w>560&&i.h>260&&!this.pieces.asked(e))return;const f=Math.min(Math.max(...n),i.w/2,i.h/2),g={...i,r:f,lift:d,top:d,base:0,cy:i.y+i.h/2,delay:0,kind:l,link:a.link,on:a.solid,element:e};this.solids.push(g),this.solidOf.set(e,g),a.solid=g}ruled(e,t){if(st(t.backgroundColor)||parseFloat(t.borderTopLeftRadius)>2||ai(t.backgroundColor,"#fff").some((n,a)=>Math.abs(n-ai(this.background,"#fff")[a])>.01))return!1;const i=e.getBoundingClientRect();return[e.previousElementSibling,e.nextElementSibling].some(n=>{const a=n?.getBoundingClientRect();if(!a?.width)return!1;const s=Math.max(a.left-i.right,i.left-a.right,a.top-i.bottom,i.top-a.bottom);return s>-1.5&&s<2.5})}whole(e,t){if(t.masks)return!1;let[i,n,a,s]=[e.x,e.y,e.x+e.w,e.y+e.h];for(const o of t.clips)o.turn||([i,n,a,s]=[Math.max(i,o.x),Math.max(n,o.y),Math.min(a,o.x+o.w),Math.min(s,o.y+o.h)]);return Math.max(0,a-i)*Math.max(0,s-n)>e.w*e.h*.9}inGrid(e){const t=e.parentElement;return t?t.childElementCount>=60||t.childElementCount>=5&&(t.parentElement?.childElementCount??0)>=7&&t.childElementCount*t.parentElement.childElementCount>=60:!1}seeThrough(e,t){return t?!1:Ua(e)?!0:ct(e,"IMG")?this.pictures.seeThrough(this.sourceOf(e)):ct(e,"CANVAS")}sourceOf(e){return(!e.currentSrc||/^data:image\/(gif|svg)/.test(e.currentSrc))&&(e.dataset.src||e.dataset.lazySrc)||e.currentSrc||e.src}clipOf(e,t,i,n){if(e.overflowX==="visible"&&e.overflowY==="visible"||e.display==="inline")return null;const a=u=>parseFloat(e[`border${u}Width`])||0,[s,o,c,l]=[a("Top"),a("Right"),a("Bottom"),a("Left")],d={x:t.x+l,y:t.y+s,w:t.w-l-o,h:t.h-s-c};return e.overflowX==="clip"&&e.overflowY==="visible"&&Object.assign(d,{y:d.y-1e4,h:d.h+2e4}),e.overflowY==="clip"&&e.overflowX==="visible"&&Object.assign(d,{x:d.x-1e4,w:d.w+2e4}),{...d,r:i.map(u=>Math.max(0,u-Math.max(s,l))),turn:n}}paintBox(e,t,i,n,a,s){const o=this.common(i,a),c=t.boxShadow==="none"?[]:ni(t.boxShadow).reverse(),l=(u,h)=>{if(u.includes("inset")!==h)return;const p=mn.exec(u)?.[0]??"",[m=0,v=0,f=0,g=0]=(u.replace(p,"").match(/-?[\d.]+(?=px)/g)??[]).map(Number);st(p)||!m&&!v&&!f&&!g||e.push({...o,kind:"shadow",color:p,r:n,dx:m,dy:v,blur:f,spread:g,inset:h})};if(c.forEach(u=>l(u,!1)),t.backgroundClip.includes("text")||t.webkitBackgroundClip==="text"){const u=ni(t.backgroundImage)[0];u.includes("gradient(")?a.ink={paint:u,box:{...i}}:st(t.backgroundColor)||(a.ink={paint:t.backgroundColor,box:{...i}})}else st(t.backgroundColor)||e.push({...o,kind:"fill",paint:t.backgroundColor,r:n}),t.backgroundImage!=="none"&&this.backgrounds(e,t,i,n,o,s);c.forEach(u=>l(u,!0)),this.borders(e,t,o,n);const d=parseFloat(t.outlineWidth);if(d&&t.outlineStyle!=="none"&&t.outlineStyle!=="auto"&&!st(t.outlineColor)){const u=d+(parseFloat(t.outlineOffset)||0);e.push({...o,...su(i,u),kind:"ring",color:t.outlineColor,r:n.map(h=>h?h+u:0),width:d})}}masksOf(e,t,i,n){const a=e,s=ni(e.maskImage||a.webkitMaskImage||"none").filter(u=>u!=="none");if(!s.length)return[];const o={...t,r:i,turn:n},c=(u,h)=>{const p=ni(u);return p[h%p.length]},l=`${e.maskComposite} ${a.webkitMaskComposite}`;if(s.length>1&&/exclude|subtract|xor/.test(l)){const u=h=>(/content/.test(`${e.maskClip} ${e.maskOrigin}`)&&parseFloat(a[`padding${h}`])||0)+(parseFloat(a[`border${h}Width`])||0);return[{...o,fit:{size:"auto",position:"0% 0%",repeat:"repeat"},hole:{t:u("Top"),r:u("Right"),b:u("Bottom"),l:u("Left")}}]}const d=s.flatMap((u,h)=>{const p={size:c(e.maskSize||"auto",h),position:c(e.maskPosition||"0% 0%",h),repeat:c(e.maskRepeat||"repeat",h)},m=gn(u);return m?[{...o,src:this.address(m),fit:p}]:u.includes("gradient(")?[{...o,paint:u,fit:p}]:[]});return/intersect|source-in/.test(l)?d:d.slice(0,1)}address(e){try{const t=/^(data|blob):/.test(e)?e:new URL(e,ye.doc.baseURI).href;return this.settings.picture&&!/^(data|blob):/.test(t)?new URL(this.settings.picture(t),ye.doc.baseURI).href:t}catch{return e}}backgrounds(e,t,i,n,a,s){const o=ni(t.backgroundImage),c=(l,d)=>{const u=ni(l);return u[d%u.length]};for(let l=o.length-1;l>=0;l--){const d=o[l];if(d==="none")continue;const u={size:c(t.backgroundSize,l),position:c(t.backgroundPosition,l),repeat:c(t.backgroundRepeat,l)},h=c(t.backgroundBlendMode,l),p=h==="normal"?a:{...a,blend:h};c(t.backgroundAttachment,l)==="fixed"&&u.size==="auto"&&(u.size="cover");const m=gn(d);m?e.push({...p,kind:"image",src:this.address(m),fit:u,r:n}):d.includes("gradient(")?e.push({...p,kind:"fill",paint:d,r:n,fit:u}):s&&!this.remarks.includes(`background ${d.slice(0,24)}`)&&this.remarks.push(`background ${d.slice(0,24)}`)}}borders(e,t,i,n){const a=c=>{const[l,d]=[t[`border${c}Color`],t[`border${c}Style`]];return{width:d==="none"||d==="hidden"||st(l)?0:parseFloat(t[`border${c}Width`]),color:l,style:d}},s=[a("Top"),a("Right"),a("Bottom"),a("Left")],[o]=s;if(s.every(c=>c.width===o.width&&c.color===o.color&&c.style===o.style)&&o.width&&(o.style==="solid"||n.some(c=>c>0)))e.push({...i,kind:"ring",color:o.color,r:n,width:o.width});else if(s.some(c=>c.width)){const c=n.some(l=>l>0)?[...i.clips,{x:i.x,y:i.y,w:i.w,h:i.h,r:n,turn:i.turn}]:i.clips;e.push({...i,clips:c,kind:"sides",sides:s})}}replaced(e,t,i,n,a){const s=a.layer.flow,o=()=>{const d=v=>parseFloat(t.getPropertyValue(v))||0,[u,h,p,m]=["top","right","bottom","left"].map(v=>d(`border-${v}-width`)+d(`padding-${v}`));return{x:i.x+m,y:i.y+u,w:i.w-m-h,h:i.h-u-p}},c=d=>{s.push(d),this.pieces.stands(e,t,i,a.solid)&&a.alpha>.5&&!a.turn&&this.cut(d,this.pieces.stands(e,t,i,a.solid),a)},l={size:{cover:"cover",contain:"contain",none:"auto","scale-down":"contain",fill:"100% 100%"}[t.objectFit]??"100% 100%",position:t.objectPosition,repeat:"no-repeat"};if(ct(e,"IMG")){const d=this.sourceOf(e),u=o();if(!d||u.w<1||u.h<1)return!0;const h={...this.common(u,a),kind:"image",src:this.address(d),fit:l,r:n};return this.solidOf.has(e)||!this.pictures.seeThrough(h.src)?s.push(h):c(h),!0}if(Ua(e)){const d=this.cells(e,a),u=o();return u.w>0&&u.h>0&&(d?h=>s.push(h):c)({...this.common(u,a),kind:"image",src:this.drawing(e,u),fit:{size:"100% 100%",position:"0 0",repeat:"no-repeat"},r:Li}),!0}if(ct(e,"CANVAS")||ct(e,"VIDEO")){const d=ct(e,"VIDEO")&&(e.readyState<2||e.currentTime===0&&e.poster)?e.poster:"",u={...this.common(o(),a),kind:"image",src:d?this.address(d):"",fit:l,r:n};return d||(u.live=e),s.push(u),!0}return ct(e,"IFRAME")?(this.framed(e,o(),n,a)||(s.push({...this.common(o(),a),kind:"fill",paint:"rgba(127, 127, 127, 0.18)",r:n}),this.remarks.push(`iframe ${e.src.slice(0,80)}`)),!0):ct(e,"INPUT")||ct(e,"TEXTAREA")||ct(e,"SELECT")?(this.field(e,t,o(),a),!0):!1}cells(e,t){const i=e.querySelectorAll("rect");if(i.length<60||t.turn)return!1;const n=i[Math.floor(i.length/2)].getBoundingClientRect();if(n.width<3||n.width>26||Math.abs(n.width-n.height)>3)return!1;for(const a of i){const s=ye.win.getComputedStyle(a),o=this.boxOf(a.getBoundingClientRect());Math.abs(o.w-n.width)>1||Math.abs(o.h-n.height)>1||this.cell(a,o,s.fill,parseFloat(s.fillOpacity)*parseFloat(s.opacity),t)}return!0}cell(e,t,i,n,a){if(this.mover||a.clips.some(o=>t.x+t.w>o.x+o.w+1||t.x<o.x-1))return;const s=nu(i,a.behind)*n;this.solids.push({...t,r:0,lift:s,top:s,base:0,cy:t.y+t.h/2,delay:0,kind:"cell",link:-1,on:a.solid,element:e})}cut(e,t,i){this.mover||e.w*e.h>6e5||e.w<2||e.h<2||!this.whole(e,i)||/blur/.test(i.filter)||this.cuts.push({op:e,lift:t,on:i.solid,cy:e.y+e.h/2,delay:0,link:i.link})}field(e,t,i,n){if(ct(e,"INPUT")&&/^(checkbox|radio|range|color|file|hidden|image)$/.test(e.type)){if(t.appearance==="none"||e.type==="hidden")return;const S=e.type==="radio",E=S?[50,50,50,50]:[2,2,2,2],A=this.common(i,n);if(e.type==="range")n.layer.flow.push({...A,y:i.y+i.h/2-3,h:6,kind:"fill",paint:"rgb(170, 170, 170)",r:[3,3,3,3]});else{const _=(e.type==="checkbox"||S)&&e.checked;n.layer.flow.push({...A,kind:"fill",paint:_?"rgb(0, 117, 255)":"rgb(255, 255, 255)",r:E}),n.layer.flow.push({...A,kind:"ring",color:_?"rgb(0, 117, 255)":"rgb(118, 118, 118)",r:E,width:1})}return}const a=ct(e,"SELECT")?e.selectedOptions[0]?.text??"":e.value,s=!a&&!ct(e,"SELECT"),o=ct(e,"INPUT")&&e.type==="password",c=s?e.placeholder:o?"\u2022".repeat(a.length):a;if(!c)return;const l=Nr(c,s?ye.win.getComputedStyle(e,"::placeholder").textTransform:t.textTransform),d=s?ye.win.getComputedStyle(e,"::placeholder").letterSpacing:t.letterSpacing,u=s?ye.win.getComputedStyle(e,"::placeholder").color:t.color,h=s&&parseFloat(ye.win.getComputedStyle(e,"::placeholder").opacity)||1,p=xn(t),m=yn(p),v=ct(e,"INPUT")&&/^(button|submit|reset)$/.test(e.type),f=Vi(l,p,d),g=parseFloat(t.lineHeight)||m.ascent+m.descent,M=ct(e,"TEXTAREA")?i.y+g/2:i.y+i.h/2,w=v||t.textAlign==="center"?i.x+(i.w-f)/2:i.x,x={...i,r:Li,turn:n.turn};n.layer.flow.push({...this.common({x:w,y:M-g/2,w:f,h:g},n),alpha:n.alpha*h,clips:[...n.clips,x],kind:"text",text:l,font:p,paint:u,over:null,spacing:d==="normal"?"0px":d,baseline:M+(m.ascent-m.descent)/2,lines:[],rtl:t.direction==="rtl"})}marker(e,t,i){const n=t.listStyleType;if(n==="none"||t.visibility!=="visible")return;const a=/^disclosure-(open|closed)$/.exec(n)?.[1],s=ye.doc.createRange();s.selectNodeContents(e);const o=s.getClientRects()[0];if(!o)return;const c=t.listStylePosition==="inside",l=ye.win.getComputedStyle(e,"::marker"),d=xn(l.fontSize?l:t),u=yn(d),h=this.boxOf(e.getBoundingClientRect()),p=[...e.parentElement?.children??[]].filter(_=>_.tagName==="LI").indexOf(e),m=e.parentElement?.start??1,v=e.value||m+p,f=String.fromCharCode(97+(v-1)%26),g=a?a==="open"?"\u25BE":"\u25B8":{disc:"\u2022",circle:"\u25E6",square:"\u25AA","lower-alpha":`${f}.`,"upper-alpha":`${f.toUpperCase()}.`}[n]??(/^["']/.test(n)?n.slice(1,-1):`${v}.`),M=parseFloat(t.fontSize),w=g==="\u2022"||g==="\u25E6"||g==="\u25AA",x=parseFloat(t.lineHeight)||u.ascent+u.descent,S=w?M*.36:Vi(g,d),E=this.boxOf(o).y,A=c?this.boxOf(o).x-S-M*(a?.12:.3):h.x-S-M*.3;if(w){const _=u.ascent*2/3,R=(_+1)/4,T=c?this.boxOf(o).x-R*2-8:h.x-_-8,[C,L]=[T+R,E+(o.height-u.ascent-u.descent)/2+(u.ascent-_)*1.5+R];i.layer.flow.push({...this.common({x:C-R,y:L-R,w:R*2,h:R*2},i),kind:"fill",paint:l.color||t.color,r:g==="\u25AA"?Li:[R,R,R,R]});return}i.layer.flow.push({...this.common({x:A,y:E,w:S,h:o.height},i),kind:"text",text:g,font:d,paint:l.color||t.color,over:null,spacing:"0px",baseline:E+(Math.min(x,o.height)-u.ascent-u.descent)/2+u.ascent,lines:[],rtl:!1})}pseudo(e,t,i,n){const a=ye.win.getComputedStyle(e,t),{content:s}=a;if(s==="none"||s==="normal"||a.display==="none"||a.visibility!=="visible")return;let o=parseFloat(a.opacity);if(o<.02)return;const c=[...s.matchAll(/"((?:[^"\\]|\\.)*)"/g)].map(U=>U[1].replace(/\\(.)/g,"$1")).join(""),l=gn(s.split(" / ")[0]),d=xn(a),u=yn(d),h=rl(a),p={...n,alpha:n.alpha*o};a.filter!=="none"&&(p.filter=`${p.filter} ${a.filter}`.trim()),a.mixBlendMode!=="normal"&&(p.blend=a.mixBlendMode);const m=U=>parseFloat(U)||0,v={t:m(a.paddingTop)+m(a.borderTopWidth),r:m(a.paddingRight)+m(a.borderRightWidth),b:m(a.paddingBottom)+m(a.borderBottomWidth),l:m(a.paddingLeft)+m(a.borderLeftWidth)},f=parseFloat(a.lineHeight)||u.ascent+u.descent,g=a.boxSizing==="border-box";let M=m(a.width)+(g?0:v.l+v.r),w=m(a.height)+(g?0:v.t+v.b);(a.width==="auto"||a.display==="inline")&&(M=(c?Vi(c,d,a.letterSpacing):0)+v.l+v.r),(a.height==="auto"||a.display==="inline")&&(w=(c?f:0)+v.t+v.b);let x,S;const E=a.position==="absolute"||a.position==="fixed";if(E){if(a.position==="fixed")return;const U=La(e)??ye.doc.documentElement,Z=this.boxOf(U.getBoundingClientRect()),H=ye.win.getComputedStyle(U),q={x:Z.x+m(H.borderLeftWidth),y:Z.y+m(H.borderTopWidth)};U===ye.doc.documentElement&&Object.assign(q,{x:-this.left,y:0}),x=q.x+m(a.left)+m(a.marginLeft),S=q.y+m(a.top)+m(a.marginTop)}else{const U=this.boxOf(e.getBoundingClientRect()),Z={x:U.x+m(i.borderLeftWidth)+m(i.paddingLeft),y:U.y+m(i.borderTopWidth)+m(i.paddingTop)},H={x:U.x+U.w-m(i.borderRightWidth)-m(i.paddingRight),y:U.y+U.h-m(i.borderBottomWidth)-m(i.paddingBottom)},q=i.display.includes("flex")||i.display.includes("grid"),Q=a.display.startsWith("inline")||q,Me=ye.doc.createRange();Me.selectNodeContents(e);const pe=[...Me.getClientRects()].filter(Ce=>Ce.width>0),Ne=t==="::before"?pe[0]:pe.at(-1),ie=Ne&&this.boxOf(Ne),[oe,Y,K,me]=[m(a.marginLeft),m(a.marginRight),m(a.marginTop),m(a.marginBottom)];if(Q&&!(q&&i.flexDirection.startsWith("column"))){const Ce=q?m(i.columnGap):0;ie?x=t==="::before"?ie.x-M-Y-Ce:ie.x+ie.w+oe+Ce:x=i.textAlign==="center"||q&&i.justifyContent==="center"?Z.x+(H.x-Z.x-M)/2:Z.x+oe,S=(ie&&!q?ie.y+ie.h/2:(Z.y+H.y)/2)-w/2+(K-me)/2}else x=Z.x+oe,S=t==="::before"?Z.y+K:H.y-w-me}const A=/matrix(3d)?\(([^)]+)\)/.exec(a.transform);if(A){const U=A[2].split(",").map(Number),[Z,H]=A[1]?[U[12],U[13]]:[U[4],U[5]],[q,Q]=a.transformOrigin.split(" ").map(parseFloat),Me=h??[1,0,0,1],[pe,Ne]=[M/2-q,w/2-Q];x+=Z+q+Me[0]*pe+Me[2]*Ne-M/2,S+=H+Q+Me[1]*pe+Me[3]*Ne-w/2}if(a.translate&&a.translate!=="none"){const[U,Z="0"]=a.translate.split(" "),H=(q,Q)=>m(q)*(q.endsWith("%")?Q/100:1);x+=H(U,M),S+=H(Z,w)}h&&(p.turn=p.turn?_n(p.turn,h):h);const _={x,y:S,w:M,h:w};if(M<=0||w<=0)return;const R=parseInt(a.zIndex),T=E||a.position==="relative"?new Pi(Number.isNaN(R)?0:R):null;T&&(T.z<0?n.context.under:n.context.over).push(T),E&&(p.clips=La(e)===e?n.clips:n.held);const C=T?T.flow:n.layer.flow,L=this.masksOf(a,_,Ca(a,_),p.turn);if(L.length&&(p.masks=[...p.masks??[],...L]),this.paintBox(C,a,_,Ca(a,_),p,null),l&&C.push({...this.common(_,p),kind:"image",src:this.address(l),fit:{size:"100% 100%",position:"0 0",repeat:"no-repeat"},r:Li}),!c.trim())return;const I=S+v.t+(w-v.t-v.b)/2,D=Vi(c,d,a.letterSpacing),N=M-v.l-v.r,F=x+v.l+(a.textAlign==="center"||/flex|grid/.test(a.display)&&a.justifyContent==="center"?(N-D)/2:0);C.push({...this.common({x:F,y:I-f/2,w:D,h:f},p),kind:"text",text:Nr(c,a.textTransform),font:d,paint:Pa(a),over:null,spacing:a.letterSpacing==="normal"?"0px":a.letterSpacing,baseline:I+(u.ascent-u.descent)/2,lines:[],rtl:!1})}text(e,t,i,n){const{data:a}=e;if(!a.trim()||i.fontSize==="0px")return;const s=xn(i),o=yn(s),c=ye.doc.createRange(),l=i.letterSpacing==="normal"?"0px":i.letterSpacing,d=n.ink&&st(Pa(i))?n.ink:null,u=d?.paint??Pa(i),{webkitTextStrokeWidth:h,webkitTextStrokeColor:p}=i,m=parseFloat(h)>0&&!st(p)?{color:p,width:parseFloat(h)}:void 0;if(st(u)&&!m)return;const v=parseFloat(i.fontSize),f=i.direction==="rtl",g=i.textOverflow==="ellipsis"&&i.overflowX!=="visible"&&t.scrollWidth>t.clientWidth+1?this.boxOf(t.getBoundingClientRect()).x+t.clientWidth-(parseFloat(i.paddingRight)||0):1/0,M=n.title||n.link<0||v<9?0:this.worded(t,n);let w=null;const x=(S,E)=>{const A=this.boxOf(E);let _=A;if(n.turn){const L=Vi(Nr(S,i.textTransform),s,l),I=o.ascent+o.descent;_={x:A.x+(A.w-L)/2,y:A.y+(A.h-I)/2,w:L,h:I}}const R=_.y+(_.h-o.ascent-o.descent)/2+o.ascent;if(_.x+_.w>g){const L=g-_.x;for(;S&&Vi(`${S}\u2026`,s,l)>L;)S=S.slice(0,-1);S+="\u2026",_={..._,w:Vi(S,s,l)}}const T={...this.common(_,n),kind:"text",text:Nr(S,i.textTransform),font:s,paint:u,over:d?.box??null,stroke:m,spacing:l,baseline:R,lines:ou(n.deco??i,R,v),rtl:f};if(w?.lines.length&&T.lines.length&&Math.abs(w.baseline-R)<1&&_.x>w.x)for(const L of w.lines)L.w=_.x-w.x;w=T,n.layer.flow.push(T);const C=n.title||M;return C&&!n.turn&&!st(u)&&n.alpha>.4&&this.cut(T,C,n),_.x+_.w<g};for(const S of a.matchAll(/\S+/gu)){c.setStart(e,S.index),c.setEnd(e,S.index+S[0].length);const E=c.getClientRects();if(!E.length)continue;if(E.length===1){if(E[0].width>0&&!x(S[0],E[0]))break;continue}let A="",_=null,R=S.index;for(const T of S[0]){c.setStart(e,R),c.setEnd(e,R+=T.length);const C=c.getClientRects()[0];if(!C)continue;_&&Math.abs(C.top-_.top)>2&&(x(A,_),A="",_=null),A+=T;const L=_??C;_=new DOMRect(Math.min(L.left,C.left),L.top,Math.max(L.right,C.right)-Math.min(L.left,C.left),L.height)}A&&_&&x(A,_)}}sections(e,t,i,n){const{settings:a}=this;let s=[];const o=T=>this.boxOf(T.getBoundingClientRect()).y,c=T=>{if(!/\p{L}/u.test(T))return"";const C=T.replace(/[\u200b#¶]/g,"").replace(/\s+/g," ").trim();if(C.length<=18)return C;const L=C.slice(0,18);return`${(L.lastIndexOf(" ")>7?L.slice(0,L.lastIndexOf(" ")):L).trim()}\u2026`};a.sections&&(s=a.sections.flatMap(({name:T,at:C})=>{const L=ye.doc.querySelector(C);return L||this.remarks.push(`section "${T}": nothing matches ${C}`),L?[{name:T,y:o(L),at:L}]:[]}));const l=T=>{const C=ye.win.getComputedStyle(T);return T.getClientRects().length&&C.visibility==="visible"&&T.getBoundingClientRect().height>8&&!T.closest("nav,footer,dialog,aside")},d=[...e.querySelectorAll("h1,h2")].filter(l),u=[...e.querySelectorAll("h3,h4,h5,h6")].filter(l);if(!a.sections){const T=new Set;for(const C of ye.doc.querySelectorAll('header a[href*="#"], nav a[href*="#"]')){if(C.pathname!==ye.doc.location.pathname||C.hash.length<2)continue;const L=ye.doc.getElementById(decodeURIComponent(C.hash.slice(1)));if(!L||T.has(L)||!e.contains(L)||!L.getClientRects().length)continue;T.add(L);const I=L.contains(e)||L.getBoundingClientRect().height>this.scroller.height*.8,D=I&&e.querySelector("h1"),N=I?D&&il(D).trim().length<=18&&c(Ir(D))||"Top":c(Ir(C));N&&s.push({name:N,y:o(L),at:L})}if(s.length>=3){const C=new Set([...T].map(L=>(L.matches("h1,h2")?L:L.querySelector("h1,h2"))?.tagName));for(const L of d){const I=o(L)-24,D=c(Ir(L));D&&C.has(L.tagName)&&![...T].some(N=>N.contains(L)||L.contains(N))&&!s.some(N=>Math.abs(N.y-I)<90)&&s.push({name:D,y:I,at:L})}}else{s=d.map(D=>({name:c(Ir(D)),y:o(D)-24,at:D})).filter(D=>D.name);let C=[];const L=D=>D.length?D[D.length-1].y-D[0].y+1:0,I=[];for(const D of s.length>2?[]:["H3","H4","H5","H6"]){const N=u.filter(U=>U.tagName===D),F=[];for(const U of N.sort((Z,H)=>o(Z)-o(H))){const Z=c(Ir(U));Z&&(!F.length||o(U)-24-F[F.length-1].y>60)&&F.push({name:Z,y:o(U)-24,at:U})}!F.length||N.length/F.length>2||new Set(F.map(U=>U.name)).size<F.length||(s.length+I.length<3&&I.push(...F.filter(U=>parseFloat(ye.win.getComputedStyle(U.at).fontSize)>=19&&!I.some(Z=>Math.abs(Z.y-U.y)<90))),L(F)>L(C)*1.3&&(C=F))}s.push(...(I.length?I:C).filter(D=>!s.some(N=>Math.abs(N.y-D.y)<90)))}if(s.sort((C,L)=>C.y-L.y),s=s.filter((C,L)=>L===0||C.y-s[L-1].y>(s[L-1].at?.matches("h1")?90:60)),s=s.filter(C=>C.y>=i-40&&C.y<n),this.source.name&&!(this.source.first&&this.source.last)?s=[{name:this.source.name,y:i}]:(!s.length||s[0].y-i>500||s[0].y-i>100&&!s[0].at?.matches("h1")&&!s[0].at?.querySelector("h1"))&&s.unshift({name:this.source.name??"Top",y:i}),s.length>16){const C=(s.length-1)/15;s=Array.from({length:16},(L,I)=>s[Math.round(I*C)])}}s.sort((T,C)=>T.y-C.y);const h=T=>T.clips.every(C=>T.y+T.h/2>C.y&&T.y+T.h/2<C.y+C.h&&T.x+T.w>C.x&&T.x<C.x+C.w),p=[...this.raw,...this.cuts.map(T=>T.op)].filter(T=>T.kind==="text"&&T.alpha>.2&&h(T)),m=new Map(this.cuts.map(T=>[T.op,T.lift])),v=(T,C)=>T.x+T.w>C.x-2&&T.x<C.x+C.w+2&&T.y+T.h/2>C.y&&T.y+T.h/2<C.y+C.h,f=T=>T.reduce((C,L)=>!C||L.y+L.h/2<C.y||L.x<C.x&&L.y<C.y+C.h/2?L:C,null),g=[...p.map(T=>({x:T.x,y:T.y,w:T.w,h:T.h,top:m.get(T)??0,solid:!1})),...this.raw.filter(T=>T.kind!=="text"&&T.kind!=="shadow"&&T.alpha>.2&&h(T)&&T.w>3&&T.h>3&&Math.max(T.w,T.h)<(T.kind==="image"?240:48)).map(T=>({x:T.x,y:T.y,w:T.w,h:T.h,top:0,solid:!1})),...this.cuts.filter(T=>T.op.kind==="image"&&!T.on&&(T.op.w>=48||T.op.h>=48)).map(({op:T,lift:C})=>({x:T.x,y:T.y,w:T.w,h:T.h,top:C,solid:!0})),...this.solids.filter(T=>!T.on).map(T=>({x:T.x,y:T.y,w:T.w,h:T.h,top:T.top,solid:!0}))],M=(T,C)=>{const L=(F,U)=>ai(F,U).reduce((Z,H)=>Z+H,0)>1.5;let I=this.background,D=!1;for(const F of this.raw)F.kind!=="fill"&&F.kind!=="image"||F.alpha<.6||F.turn||F.w<60||F.h<30||F.x>T||F.x+F.w<T||F.y>C||F.y+F.h<C||F.clips.some(U=>T<U.x||T>U.x+U.w||C<U.y||C>U.y+U.h)||(F.kind==="image"?D=!0:F.paint.includes("gradient(")?[I,D]=[gi(mn.exec(F.paint)?.[0]??I,I),!1]:[I,D]=[gi(F.paint,I),D&&ai(F.paint,"#000").join()!==ai(F.paint,"#fff").join()]);if(!D)return L(I,"#fff");const N=p.reduce((F,U)=>Math.abs(U.y+U.h/2-C)<60&&U.x>T-20&&(!F||U.x<F.x)?U:F,null);return N?.kind==="text"&&!N.paint.includes("gradient(")?!L(N.paint,I):L(I,"#fff")},w=T=>{const C=T.y+Math.min(T.h/2,150);let L=T;for(const I of g)I.x<L.x-1&&I.y+2<C&&I.y+I.h-2>C&&(L=I);return{x:L.x-(L.solid?0:10)-t/2,y:C,h:L.top/(L.solid?1:2),pale:M(L.x-14,C)}},x=T=>T.reduce((C,L)=>!C||L.x<C.x?L:C,null),S=(T,C)=>T.x+T.w/2>C.x-4&&T.x+T.w/2<C.x+C.w+4&&T.y+T.h/2>C.y&&T.y+T.h/2<C.y+C.h,E=T=>{const C=g.filter(N=>S(N,T)),L=C.reduce((N,F)=>!N||F.y+F.h/2<N.y?F:N,null);if(!L)return null;const I=x(C.filter(N=>N.y<L.y+L.h&&N.y+N.h>L.y)),D=x(C.filter(N=>N.solid));return w(D&&D.x<I.x-6?D:I)},A=T=>this.boxOf(T.getBoundingClientRect()),_=(T,C,L)=>{const I=new Map;for(const F of T.children){if(F.matches("nav,footer,dialog,aside,p,br,script,style,svg,code,span")||T.matches("pre,code")||!F.getClientRects().length)continue;const U=A(F);if(U.h<12||U.w<60||U.y<C||U.y+U.h>L+30||!g.some(H=>S(H,U)))continue;const Z=`${F.tagName} ${T.matches("ul,ol,dl")?"":F.getAttribute("class")??""}`;I.set(Z,[...I.get(Z)??[],U])}const D=[...I].filter(([,F])=>F.length===1);for(const[F,[U]]of D){const Z=D.find(([H,[q]])=>H!==F&&I.has(H)&&H.split(" ")[0]===F.split(" ")[0]&&Math.abs(q.x-U.x)<6&&Math.abs(q.w-U.w)<6&&Math.abs(q.h-U.h)<U.h*.3);Z&&(I.get(Z[0]).push(U),I.delete(F))}const N=[];for(const F of I.values()){const U=[];for(const Z of F.sort((H,q)=>H.y-q.y||H.x-q.x)){const H=U[U.length-1];H&&Z.y<H.y+H.h-4?Z.x<H.x&&(U[U.length-1]=Z):U.push(Z)}U.length>1&&Math.max(...U.map(Z=>Z.x))-Math.min(...U.map(Z=>Z.x))<40&&N.push(U)}return N.length?N:[...T.children].flatMap(F=>{if(F.matches("nav,footer,dialog,aside,svg,pre"))return[];if(!F.getClientRects().length)return ye.win.getComputedStyle(F).display==="contents"?_(F,C,L):[];const U=A(F);return U.y+U.h<C||U.y>L?[]:_(F,C,L)})},R=(T,C,L,I)=>{const D=T&&(T.matches("h1,h2,h3,h4,h5,h6")?T:T.querySelector("h1,h2,h3,h4,h5,h6")),N=d.filter(ie=>o(ie)>C-30&&o(ie)<L).sort((ie,oe)=>o(ie)-o(oe)),F=D?[D]:[N.find(ie=>ie.matches("h1")),...N].filter(ie=>ie!==void 0);let U=null,Z=null;for(const ie of F)if(U=f(p.filter(oe=>v(oe,A(ie)))),U){Z=ie;break}if(I&&U&&Z?.matches("h1"))return[w({...U,top:m.get(U)??0,solid:!1})];const H=U?U.y+U.h:C,q=_(e,H-2,L),Q=Math.max(1,Math.max(...g.filter(ie=>ie.y>=H-2&&ie.y+ie.h<=L).map(ie=>ie.y+ie.h),H)-H),Me=ie=>ie[ie.length-1].y+ie[ie.length-1].h-ie[0].y,pe=Math.min(...g.filter(ie=>ie.y>=H-2&&ie.y+ie.h<=L).map(ie=>ie.x)),Ne=q.filter(ie=>Me(ie)>Q*.2).flat().flatMap(ie=>E(ie)??[]).filter(ie=>ie.x+t/2<pe+t*.2);if(!Ne.length){const ie=this.raw.find(oe=>oe.kind==="image"&&oe.w>t*.4&&oe.h>120&&oe.x<t*.2&&oe.y>=H-2&&oe.y+oe.h<=L+30);if(ie)return[{x:ie.x-4-t/2,y:ie.y+ie.h/2,h:0,pale:M(ie.x-14,ie.y+ie.h/2)}]}return(Ne.length?Ne:[E({x:0,y:H-2,w:t,h:L-H})].filter(ie=>ie!==null)).sort((ie,oe)=>ie.y-oe.y).filter((ie,oe,Y)=>oe===0||ie.y-Y[oe-1].y>8)};return s.map(({name:T,y:C,at:L},I)=>{const D=I===0?i:Math.max(i,C),N=s[I+1]?.y??n;return{name:T,x:0,y:D,w:t,h:N-D,targets:R(L,D,N,this.source.first&&I===0)}})}notes(e,t){const{names:i}=this.settings,n=[],a=(s,o,c,l)=>{const d=(o??"").replace(/\s+/g," ").trim();if(!d||d.length>28||n.length>=40)return;const u=s.x+s.w/2<t/2-20?-1:1,h=u<0?s.x:s.x+s.w;(u<0?h>t*.2:h<t*.8)||n.some(p=>p.side===u&&Math.abs(p.y-s.y)<40)||n.push({text:d,x:h-t/2,y:s.y,h:l,side:u,link:c})};if(i){for(const s of e.querySelectorAll(i.at)){const o=this.solidOf.get(s),c=o&&this.solids.includes(o)?o:null,l=this.links.findIndex(d=>s.contains(d.element)||d.element.contains(s));a(c??this.boxOf(s.getBoundingClientRect()),(s.querySelector(i.name)??s).textContent,l,c?.top??0)}return n}for(const s of this.solids){if(s.kind!=="image"||s.w<140||s.w>t*.62)continue;let o=s.element.parentElement;for(let l=0;l<5&&o&&!o.querySelector("h1,h2,h3,h4,h5,h6");l++)o=o.parentElement;const c=o?.querySelectorAll("h2,h3,h4,h5,h6");!o||c?.length!==1||a(s,c[0].textContent,s.link>=0?s.link:this.links.findIndex(l=>o.contains(l.element)),s.top)}return n}}const gi=(r,e)=>`rgb(${ai(r,e).map(t=>Math.round(t*255)).join(", ")})`;function il(r){const e=ye.doc.createTreeWalker(r,4),t=ye.doc.createRange();let i="",n=null;for(;e.nextNode();){const a=e.currentNode;if(!a.data.trim()){i+=" ";continue}t.selectNodeContents(a);const s=t.getBoundingClientRect();n&&(s.left-n.right>2||s.top>=n.bottom-2)&&(i+=" "),i+=a.data,n=s}return i}const Ir=r=>Nr(il(r),ye.win.getComputedStyle(r).textTransform==="capitalize"?"capitalize":"none");function ru(r){const[,,e=0,t=0]=r.replace(mn,"").match(/-?[\d.]+px/g)?.map(parseFloat)??[];return e>0||t>0}function nu(r,e){const[t,i]=[ai(r,e),ai(e)];return Math.abs(t[0]-i[0])*.35+Math.abs(t[1]-i[1])*.45+Math.abs(t[2]-i[2])*.2}const au=r=>r.position==="fixed"||r.position==="sticky"||/transform|opacity/.test(r.willChange)||r.perspective!=="none",su=(r,e)=>({x:r.x-e,y:r.y-e,w:r.w+e*2,h:r.h+e*2}),_n=(r,e)=>[r[0]*e[0]+r[2]*e[1],r[1]*e[0]+r[3]*e[1],r[0]*e[2]+r[2]*e[3],r[1]*e[2]+r[3]*e[3]];function rl(r){let e=[1,0,0,1];if(r.rotate&&r.rotate!=="none"){const i=parseFloat(r.rotate.split(" ").at(-1))*Math.PI/180;e=[Math.cos(i),Math.sin(i),-Math.sin(i),Math.cos(i)]}if(r.scale&&r.scale!=="none"){const[i,n=i]=r.scale.split(" ").map(Number);e=_n(e,[i,0,0,n])}const t=/matrix(3d)?\(([^)]+)\)/.exec(r.transform);if(t){const i=t[2].split(",").map(Number);e=_n(e,t[1]?[i[0],i[1],i[4],i[5]]:[i[0],i[1],i[2],i[3]])}return Math.abs(e[0]-1)+Math.abs(e[1])+Math.abs(e[2])+Math.abs(e[3]-1)<.002?null:e}function Ca(r,e){const t=["borderTopLeftRadius","borderTopRightRadius","borderBottomRightRadius","borderBottomLeftRadius"].map(c=>{const l=r[c],d=parseFloat(l)||0;return l.includes("%")?d/100*Math.min(e.w,e.h):d}),[i,n,a,s]=t,o=Math.min(1,e.w/(i+n||1),e.w/(a+s||1),e.h/(i+s||1),e.h/(n+a||1));return t.map(c=>c*o)}function La(r){for(let e=r;e;e=e.parentElement){const t=ye.win.getComputedStyle(e);if(t.position!=="static"||t.transform!=="none"||t.filter!=="none"||t.contain.includes("paint")||t.contain.includes("layout"))return e}return null}const xn=r=>{const e={"75%":"condensed","87.5%":"semi-condensed","112.5%":"semi-expanded","125%":"expanded"}[r.fontStretch]??"",t=r.fontVariantCaps==="small-caps"?"small-caps ":"";return`${r.fontStyle} ${t}${r.fontWeight} ${e} ${r.fontSize} ${r.fontFamily}`},Pa=r=>r.webkitTextFillColor||r.color,Nr=(r,e)=>e==="uppercase"?r.toUpperCase():e==="lowercase"?r.toLowerCase():e==="capitalize"?r.replace(/(^|[\s\-–—(["'])(\p{L})/gu,(t,i,n)=>i+n.toUpperCase()):r;function ou(r,e,t){const i=r.textDecorationLine;if(i==="none"||!i)return[];const n=parseFloat(r.textDecorationThickness)||Math.max(1,t/16),a=parseFloat(r.textUnderlineOffset)||t*.12,s=[],o=r.textDecorationColor||r.color;return st(o)?[]:(i.includes("underline")&&s.push({y:e+a,h:n,color:o}),i.includes("line-through")&&s.push({y:e-t*.28,h:n,color:o}),s)}const Da=new WeakMap;let ye;function Fr(r){let e=Da.get(r);if(!e){const t=r.createElement("canvas");t.width=t.height=1,e={doc:r,win:r.defaultView,g:t.getContext("2d",{willReadFrequently:!0}),metrics:new Map},Da.set(r,e)}ye=e}const lu=r=>Da.get(r)?.metrics.clear(),ct=(r,e)=>r.tagName===e,Ua=r=>r.tagName==="svg";function yn(r){let e=ye.metrics.get(r);if(!e){ye.g.font=r;const t=ye.g.measureText("Hg");e={ascent:t.fontBoundingBoxAscent,descent:t.fontBoundingBoxDescent},ye.metrics.set(r,e)}return e}function Vi(r,e,t="0px"){const{g:i}=ye;i.font=e,"letterSpacing"in i&&(i.letterSpacing=t==="normal"?"0px":t);const{width:n}=i.measureText(r);return"letterSpacing"in i&&(i.letterSpacing="0px"),n}const nl=new Map;function ai(r,e="#fff"){const t=`${r} ${e}`,i=nl.get(t);if(i)return i;const{g:n}=ye;n.fillStyle=e,n.fillRect(0,0,1,1),n.fillStyle=r,n.fillRect(0,0,1,1);const{data:a}=n.getImageData(0,0,1,1),s=[a[0]/255,a[1]/255,a[2]/255];return nl.set(t,s),s}const cu=["fill","fill-opacity","fill-rule","stroke","stroke-width","stroke-opacity","stroke-linecap","stroke-linejoin","stroke-dasharray","stroke-dashoffset","opacity","visibility","display","stop-color","stop-opacity","font-family","font-size","font-weight","text-anchor","dominant-baseline","letter-spacing","transform","transform-origin","transform-box","mix-blend-mode","clip-path","filter"],hu={"fill-opacity":"1","fill-rule":"nonzero","stroke-width":"1px","stroke-opacity":"1","stroke-linecap":"butt","stroke-linejoin":"miter","stroke-dasharray":"none","stroke-dashoffset":"0px",opacity:"1",visibility:"visible",transform:"none","mix-blend-mode":"normal",stroke:"none","clip-path":"none",filter:"none","dominant-baseline":"auto","text-anchor":"start","letter-spacing":"normal"};function al(r,e){const t=r.cloneNode(!0),i=[r,...r.querySelectorAll("*")],n=[t,...t.querySelectorAll("*")];i.forEach((l,d)=>{const u=ye.win.getComputedStyle(l),h=l.closest("defs,symbol")&&l.parentElement?ye.win.getComputedStyle(l.parentElement):null,p=d>0&&u.display==="none"?[]:cu;n[d].removeAttribute("class"),n[d].setAttribute("style",p.map(m=>[m,u.getPropertyValue(m)]).filter(([m,v])=>v&&!(h&&/^(fill|stroke)/.test(m)&&h.getPropertyValue(m)===v&&!l.hasAttribute(m))&&hu[m]!==v&&!(d===0&&/^(transform|opacity|display|visibility|mix|clip|filter)/.test(m))&&!(m.startsWith("transform-")&&u.transform==="none")&&!(/^(font|text|letter|dominant)/.test(m)&&!/^t(ext|span)$/i.test(l.tagName))&&!(m.startsWith("stop")&&l.tagName!=="stop")).map(([m,v])=>`${m}:${v.replace(/url\("[^"#]*#/g,'url("#')}`).join(";"))}),i.forEach((l,d)=>{if(!/^(animate|animateTransform|animateMotion|set)$/.test(l.tagName))return;const u=l.parentElement,h=l.getAttribute("attributeName")??"",p=u?.[h]?.animVal,m=n[i.indexOf(u)];p&&typeof p.value=="number"&&m?.setAttribute(h,String(p.value)),n[d].remove()});const a=document.createElementNS("http://www.w3.org/2000/svg","defs"),s=new Set,o=l=>{for(const d of l.querySelectorAll("use")){const u=(d.getAttribute("href")??d.getAttribute("xlink:href")??"").split("#")[1];if(!u||s.has(u)||t.querySelector(`[id="${CSS.escape(u)}"]`))continue;const h=ye.doc.getElementById(u);if(!h)continue;s.add(u);const p=h.cloneNode(!0);a.append(p),o(p)}};o(t);for(const l of t.querySelectorAll("image")){const d=l.getAttribute("href")??l.getAttribute("xlink:href")??"";if(!d||d.startsWith("data:"))continue;const u=Hh(new URL(d,ye.doc.baseURI).href);u&&l.setAttribute("href",u)}a.childNodes.length&&t.prepend(a),t.hasAttribute("viewBox")||t.setAttribute("viewBox",`0 0 ${e.w} ${e.h}`);const c=Math.max(1,Math.min(4,1600/Math.max(e.w,e.h)));return t.setAttribute("width",String(e.w*c)),t.setAttribute("height",String(e.h*c)),t.setAttribute("xmlns","http://www.w3.org/2000/svg"),t.style.color=ye.win.getComputedStyle(r).color,`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(t))}`}class Ia{constructor(e,t){this.doc=e,this.win=e.defaultView,this.page=e.documentElement;const i=(t.scroller?e.querySelector(t.scroller):null)??this.find();this.inner=!!i&&i!==e.documentElement&&i!==e.body,this.root=this.inner?i:e.body}doc;root;inner;win;page;find(){const{page:e,doc:t,win:i}=this;if(e.scrollHeight>e.clientHeight+40)return null;let n=null;for(const a of t.body.querySelectorAll("*"))a.scrollHeight<a.clientHeight+200||a.clientHeight<i.innerHeight*.6||a.clientWidth<i.innerWidth*.5||/auto|scroll/.test(i.getComputedStyle(a).overflowY)&&(!n||a.scrollHeight>n.scrollHeight)&&(n=a);return n}get top(){return this.inner?this.root.scrollTop:this.win.scrollY}get width(){return this.page.clientWidth}get view(){return this.win.innerHeight}get height(){return this.inner?this.root.getBoundingClientRect().top+this.root.scrollHeight:Math.max(this.page.scrollHeight,200)}get most(){return Math.max(0,this.inner?this.root.scrollHeight-this.root.clientHeight:this.page.scrollHeight-this.win.innerHeight)}to(e){(this.inner?this.root:this.win).scrollTo({top:e,behavior:"instant"})}}async function sl(r,e){const t=[...r.images].filter(i=>i.loading==="lazy"&&!i.naturalWidth&&!(i.getAttribute("width")&&i.getAttribute("height"))&&i.getClientRects().length);if(t.length){for(const i of t)i.loading="eager";await Promise.race([Promise.all(t.map(i=>i.decode().catch(()=>{}))),sr(e)])}}const sr=r=>new Promise(e=>setTimeout(e,r));function uu(r,e){const{innerWidth:t,innerHeight:i}=r.defaultView;let n=0;for(const a of(e&&r.querySelector(e)||r.body).querySelectorAll("*")){const s=a.scrollHeight-a.clientHeight;s<=n||a.clientWidth<t*.4||a.clientHeight<i*.3||/auto|scroll/.test(r.defaultView.getComputedStyle(a).overflowY)&&(n=s)}return n}class du{constructor(e,t){this.settings=e,this.host=t}settings;host;missing=[];joined=[];ready=null;open(){return this.ready??=this.load()}async load(){const{pages:e=[],dark:t,width:i,picture:n}=this.settings,a=await Promise.all(e.map(async s=>{const{at:o,name:c,open:l,settings:d={}}=typeof s=="string"?{at:s}:s,u=document.createElement("iframe");u.setAttribute("scrolling","no"),u.setAttribute("aria-hidden","true"),u.tabIndex=-1,u.dataset.curved3dPage="",u.style.cssText=`position:fixed;left:0;top:0;border:0;visibility:hidden;pointer-events:none;z-index:-1;width:${document.documentElement.clientWidth}px;height:${window.innerHeight}px`;const h=new Promise(v=>u.addEventListener("load",v,{once:!0}));u.src=o,this.host.append(u),await Promise.race([h,sr(9e3)]);const p=u.contentDocument;if(!p?.body?.childElementCount)return this.missing.push(o),u.remove(),null;if(await Promise.race([p.fonts.ready,sr(1500)]),await Promise.all([sr(350),sl(p,2500)]),l){const v=p.querySelector(l);v?v.click():this.missing.push(`${o} ${l}`),await sr(1400)}let m=0;for(let v=0;v<3;v++){const f=uu(p,d.content);if(f<8||m>6e3)break;m+=f,u.style.height=`${window.innerHeight+m}px`,await sr(500)}return{frame:u,more:m,name:c??(p.querySelector("h1")?.textContent?.trim()||p.title),settings:{dark:t,width:i,picture:n,...d}}}));this.joined=a.filter(s=>s!==null)}resize(){for(const{frame:e,more:t}of this.joined)e.style.width=`${document.documentElement.clientWidth}px`,e.style.height=`${window.innerHeight+t}px`}read(e,t){const{settings:i,joined:n}=this,a=[{doc:document,scroller:e,settings:i,first:!0,last:!n.length,name:i.name}];return n.forEach(({frame:s,name:o,settings:c},l)=>{const d=s.contentDocument;a.push({doc:d,scroller:new Ia(d,c),settings:c,first:!1,last:l===n.length-1,name:o})}),eu(a,t)}close(){for(const{frame:e}of this.joined)e.remove();this.joined=[],this.ready=null}}async function Na(r,e){const t=new Image;e&&(t.crossOrigin="anonymous"),t.src=r;try{await t.decode()}catch{if(!t.complete||!t.naturalWidth)return null}return t}async function pu(r){try{const e=await fetch(r,{mode:"cors",credentials:"omit",cache:"reload"});return e.ok?await Na(URL.createObjectURL(await e.blob()),!1):null}catch{return null}}async function fu(r){const{ImageDecoder:e}=window;if(!e)return null;try{const t=await fetch(r,{mode:"cors",credentials:"omit"});if(!t.ok)return null;const i=new e({data:await t.arrayBuffer(),type:t.headers.get("content-type")?.split(";")[0]??"image/gif"});await Promise.all([i.tracks.ready,i.completed]);const n=i.tracks.selectedTrack?.frameCount??1,{image:a}=await i.decode({frameIndex:Math.floor((n-1)*.6)}),s=Object.assign(document.createElement("canvas"),{width:a.displayWidth,height:a.displayHeight});s.getContext("2d").drawImage(a,0,0),a.close(),i.close();const o=await new Promise(c=>s.toBlob(c));return o&&await Na(URL.createObjectURL(o),!1)}catch{return null}}class mu{blocked=new Set;found=new Map;clear=new Map;coming=new Map;async load(e,t,i){const n=kh(e.map(c=>c.kind==="image"?c.live:void 0),i),a=new Set;for(const c of e){c.kind==="image"&&c.src&&!this.found.has(c.src)&&a.add(c.src);for(const l of c.masks??[])l.src&&!this.found.has(l.src)&&a.add(l.src)}if(!a.size)return void await n;let s=!0;const o=Promise.all([...a].map(c=>{let l=this.coming.get(c);return l||this.coming.set(c,l=this.fetch(c)),l.then(()=>{s||i(c)})}));await Promise.race([o,new Promise(c=>setTimeout(c,t))]),s=!1,await n}async fetch(e){const t=/^https?:/.test(e)&&new URL(e).origin!==location.origin,i=(/\.gif($|[?#&])/i.test(e)?await fu(e):null)??await Na(e,t)??(t?await pu(e):null);this.found.set(e,i),i||this.blocked.add(e.slice(0,160))}known(e){return this.found.has(e)}get(e){return this.found.get(e)??null}has(e){return this.found.has(e)}ground(e){return this.seeThrough(e),this.grounds.get(e)??null}grounds=new Map;films=new WeakMap;filmGround(e){const t=this.films.get(e);if(t!==void 0)return t;if(e.readyState<2)return null;const i=Object.assign(document.createElement("canvas"),{width:24,height:24}).getContext("2d",{willReadFrequently:!0});let n=null;try{i.drawImage(e,0,0,24,24);const[a,...s]=[[1,1],[22,1],[1,22],[22,22]].map(([o,c])=>[...i.getImageData(o,c,1,1).data]);s.every(o=>o.every((c,l)=>Math.abs(c-a[l])<8))&&(n=[a[0]/255,a[1]/255,a[2]/255])}catch{}return this.films.set(e,n),n}seeThrough(e){const t=this.clear.get(e);if(t!==void 0)return t;const i=this.found.get(e);if(!i)return/\.svg([?#]|$)/.test(e);const n=24,a=document.createElement("canvas");a.width=a.height=n;const s=a.getContext("2d",{willReadFrequently:!0});let o=!1;try{s.drawImage(i,0,0,n,n);const{data:c}=s.getImageData(0,0,n,n),l=(u,h)=>c[(h*n+u)*4+3]<128,d=[0,n-1].flatMap(u=>[0,n-1].map(h=>[...c.slice((u*n+h)*4,(u*n+h)*4+4)]));d.every(u=>u[3]>250&&u.every((h,p)=>Math.abs(h-d[0][p])<5))&&this.grounds.set(e,[d[0][0]/255,d[0][1]/255,d[0][2]/255]),o=[l(1,1),l(n-2,1),l(1,n-2),l(n-2,n-2)].filter(Boolean).length>=2}catch{this.found.set(e,null),this.blocked.add(e.slice(0,160))}return this.clear.set(e,o),o}}const Fa=r=>{const e=/blur\(([\d.]+)px\)/.exec(r.filter),t=e?Number(e[1])*3:0,i=r.turn?Math.max(r.w,r.h):0;return t+i+(r.kind==="shadow"?r.blur*1.5+Math.abs(r.spread)+Math.max(Math.abs(r.dx),Math.abs(r.dy)):0)},Mn=(r,e)=>{const t=Fa(r);return r.x-t>e.x+e.w||r.x+r.w+t<e.x||r.y-t>e.y+e.h||r.y+r.h+t<e.y?!1:!r.clips.some(i=>!i.turn&&(i.x>e.x+e.w||i.x+i.w<e.x||i.y>e.y+e.h||i.y+i.h<e.y||r.x-t>=i.x+i.w||r.x+r.w+t<=i.x||r.y-t>=i.y+i.h||r.y+r.h+t<=i.y))};function Oa(r,e,t,i,n,a){r.width=Math.round(e.w*t),r.height=Math.round(e.h*t);const s=r.getContext("2d",{alpha:!1});s.fillStyle=n,s.fillRect(0,0,r.width,r.height),s.setTransform(r.width/e.w,0,0,r.height/e.h,0,0),s.translate(-e.x,-e.y),Or(s);for(const o of i)Mn(o,e)&&or(s,o,t,a)}function Or(r){r.imageSmoothingQuality="high",r.textBaseline="alphabetic"}function gu(r,e,t,i){const n=r.getTransform(),a=Fa(e)+1,[s,o]=[Math.max(0,Math.floor(n.a*(e.x-a)+n.e)),Math.max(0,Math.floor(n.d*(e.y-a)+n.f))],c=Math.min(r.canvas.width,Math.ceil(n.a*(e.x+e.w+a)+n.e))-s,l=Math.min(r.canvas.height,Math.ceil(n.d*(e.y+e.h+a)+n.f))-o;if(c<=0||l<=0)return;const d=()=>{const h=Object.assign(document.createElement("canvas"),{width:c,height:l}).getContext("2d");return Or(h),h.setTransform(n.a,0,0,n.d,n.e-s,n.f-o),h},u=d();or(u,{...e,masks:void 0,blend:""},t,i);for(const h of e.masks){const p=d();h.turn&&ol(p,h,h.turn),p.beginPath(),zt(p,h,h.r);const{hole:m}=h;if(m){const v={x:h.x+m.l,y:h.y+m.t,w:h.w-m.l-m.r,h:h.h-m.t-m.b};zt(p,v,h.r.map(f=>Math.max(0,f-m.t))),p.fill("evenodd")}else{p.clip();const v=h.src?i.get(h.src):null;if(h.src&&!v)return;try{ka(p,h,v?hl(v,h):null,h.fit,t,(f,g)=>v?f.drawImage(v,g.x,g.y,g.w,g.h):cl(f,h.paint,g,g))}catch{continue}}u.setTransform(1,0,0,1,0,0),u.globalCompositeOperation="destination-in",u.drawImage(p.canvas,0,0)}r.save(),r.setTransform(1,0,0,1,0,0),e.blend&&(r.globalCompositeOperation=e.blend),r.drawImage(u.canvas,s,o),r.restore()}function or(r,e,t,i){if(e.masks?.length)return gu(r,e,t,i);r.save();try{for(const n of e.clips){const a=Fa(e);!n.path&&!n.turn&&n.r.every(s=>!s)&&e.x-a>=n.x-.5&&e.y-a>=n.y-.5&&e.x+e.w+a<=n.x+n.w+.5&&e.y+e.h+a<=n.y+n.h+.5||r.clip(vu(n))}r.globalAlpha=e.alpha,e.blend&&(r.globalCompositeOperation=e.blend),e.filter&&"filter"in r&&(r.filter=e.filter.replace(/(-?[\d.]+)px/g,(n,a)=>`${Number(a)*t}px`)),e.turn&&ol(r,e,e.turn),Su(r,e,t,i)}catch{}r.restore()}function ol(r,e,[t,i,n,a]){const[s,o]=[e.x+e.w/2,e.y+e.h/2];r.transform(t,i,n,a,s-t*s-n*o,o-i*s-a*o)}function zt(r,{x:e,y:t,w:i,h:n},a){a.every(s=>s<=0)?r.rect(e,t,i,n):r.roundRect(e,t,Math.max(0,i),Math.max(0,n),a.map(s=>Math.max(0,s)))}function vu(r){const e=new Path2D;if(r.path?_u(e,r):zt(e,r,r.r),!r.turn)return e;const[t,i,n,a]=r.turn,[s,o]=[r.x+r.w/2,r.y+r.h/2],c=new Path2D;return c.addPath(e,new DOMMatrix([t,i,n,a,s-t*s-n*o,o-i*s-a*o])),c}const St=(r,e)=>{let t=0,i=!1;for(const[,n,a,s]of r.matchAll(/([+-]\s+|)(-?[\d.]+(?:e-?\d+)?)(px|%|)/g)){const o=s==="%"?Number(a)/100*e:Number(a);t+=n.startsWith("-")?-o:o,i=!0}return i?t:e/2};function _u(r,e){const[,t,i]=/^(\w+)\((.*)\)/s.exec(e.path)??[];if(t==="polygon")ni(i.replace(/^(nonzero|evenodd)\s*,/,"")).forEach((n,a)=>{const[s,o]=si(n),c=[e.x+St(s,e.w),e.y+St(o,e.h)];a?r.lineTo(...c):r.moveTo(...c)}),r.closePath();else if(t==="circle"||t==="ellipse"){const[n,a="50% 50%"]=i.split(/\s*at\s*/),[s,o="50%"]=si(a),[c,l]=[e.x+St(s,e.w),e.y+St(o,e.h)],[d,u=d]=si(n),h=Math.min(c-e.x,e.x+e.w-c,l-e.y,e.y+e.h-l),p=(v,f)=>!v||/closest|farthest/.test(v)?h:St(v,f),m=t==="circle"?Math.hypot(e.w,e.h)/Math.SQRT2:0;r.ellipse(c,l,p(d,m||e.w),p(u,m||e.h),0,0,Math.PI*2)}else if(t==="inset"){const[n,a]=i.split(/\s*round\s*/),[s,o=s,c=s,l=o]=si(n),d={x:e.x+St(l,e.w),y:e.y+St(s,e.h),w:0,h:0};d.w=e.x+e.w-St(o,e.w)-d.x,d.h=e.y+e.h-St(c,e.h)-d.y;const u=a?Math.min(St(si(a)[0],Math.min(e.w,e.h)),d.w/2,d.h/2):0;zt(r,d,[u,u,u,u])}else t==="path"?r.addPath(new Path2D(/["'](.*)["']/s.exec(i)?.[1]??""),new DOMMatrix([1,0,0,1,e.x,e.y])):r.rect(e.x,e.y,e.w,e.h)}function si(r){const e=[];let t=0,i="";for(const n of r.trim())n==="("&&t++,n===")"&&t--,/\s/.test(n)&&!t?(i&&e.push(i),i=""):i+=n;return i&&e.push(i),e}function xu(r,e,t){let[i,n]=[r.w,r.h];const a=e&&e.h?e.w/e.h:0;if(t.size==="cover"||t.size==="contain"){if(a){const u=t.size==="cover"?Math.max(r.w/e.w,r.h/e.h):Math.min(r.w/e.w,r.h/e.h);[i,n]=[e.w*u,e.h*u]}}else{const[u,h="auto"]=si(t.size||"auto"),[p,m]=[u==="auto",h==="auto"];i=p?e?.w??r.w:St(u,r.w),n=m?e?.h??r.h:St(h,r.h),p&&!m&&a&&(i=n*a),m&&!p&&a&&(n=i/a)}const s=(u,h,p)=>{const m={left:"0%",top:"0%",center:"50%",right:"100%",bottom:"100%"}[u]??u;let v=0;for(const[,f,g,M]of m.matchAll(/([+-]\s+|)(-?[\d.]+(?:e-?\d+)?)(px|%|)/g)){const w=M==="%"?Number(g)/100*(h-p):Number(g);v+=f.startsWith("-")?-w:w}return v},[o,c="center"]=si(t.position||"0% 0%"),[l,d=l]=t.repeat==="repeat-x"?["repeat","no-repeat"]:t.repeat==="repeat-y"?["no-repeat","repeat"]:t.repeat.split(" ");return{x:r.x+s(o,r.w,i),y:r.y+s(c,r.h,n),w:i,h:n,rx:l!=="no-repeat",ry:d!=="no-repeat"}}function ka(r,e,t,i,n,a){const s=xu(e,t,i);if(s.w<.5||s.h<.5)return;if(s.x<=e.x+.5&&s.y<=e.y+.5&&s.x+s.w>=e.x+e.w-.5&&s.y+s.h>=e.y+e.h-.5||!s.rx&&!s.ry)return a(r,s);const o=document.createElement("canvas");o.width=Math.max(1,Math.min(4096,Math.round(s.w*n))),o.height=Math.max(1,Math.min(4096,Math.round(s.h*n)));const c=o.getContext("2d");Or(c),c.scale(o.width/s.w,o.height/s.h),a(c,{x:0,y:0,w:s.w,h:s.h});const l=r.createPattern(o,s.rx&&s.ry?"repeat":s.rx?"repeat-x":"repeat-y");l.setTransform(new DOMMatrix([s.w/o.width,0,0,s.h/o.height,s.x,s.y])),r.fillStyle=l,r.fillRect(e.x,e.y,e.w,e.h)}function ll(r,e,{x:t,y:i,w:n,h:a}){const[,s,o,c]=/^(repeating-)?(linear|radial|conic)-gradient\((.*)\)$/s.exec(e)??[];if(!o)return e;const l=ni(c),d=/^(rgba?|hsla?|hwb|lab|lch|oklab|oklch|color|color-mix)\(|^#|^transparent|^[a-z]+(\s|$)(?!at|in)/i;let u="";(/^(to |from |at |in |circle|ellipse|closest|farthest|[-\d.]+(deg|turn|rad|px|%))/.test(l[0])||!d.test(l[0]))&&(u=l.shift()),u=u.replace(/\s*\bin (srgb|srgb-linear|oklab|oklch|lab|lch|hsl|hwb|display-p3|xyz\S*)( (shorter|longer|increasing|decreasing) hue)?/,"").trim();let h,p;if(o==="linear"){let w=Math.PI;const x=/(-?[\d.]+)(deg|turn|rad)/.exec(u);if(x)w=Number(x[1])*{deg:Math.PI/180,turn:Math.PI*2,rad:1}[x[2]];else if(u.startsWith("to ")){const[R,T,C,L]=["right","left","top","bottom"].map(F=>u.includes(F)),I=R||T,D=C||L,N=I&&D?Math.atan2(a,n):0;I&&D?w=C?R?N:-N:R?Math.PI-N:Math.PI+N:w=R?Math.PI/2:T?-Math.PI/2:C?0:Math.PI}const[S,E]=[Math.sin(w),-Math.cos(w)];p=Math.abs(n*S)+Math.abs(a*E)||1;const[A,_]=[t+n/2,i+a/2];h=R=>r.createLinearGradient(A-S*p/2,_-E*p/2,A+S*p*(R-.5),_+E*p*(R-.5))}else{const[w,x="50% 50%"]=u.replace(/^from [^ ]+\s*/,"").split(/\s*\bat\s+/),S=T=>({left:"0%",top:"0%",center:"50%",right:"100%",bottom:"100%"})[T]??T,[E,A="50%"]=si(x).map(S),[_,R]=[t+St(E,n),i+St(A,a)];if(o==="conic"){const T=/from (-?[\d.]+)(deg|turn|rad)/.exec(u),C=T?Number(T[1])*{deg:Math.PI/180,turn:Math.PI*2,rad:1}[T[2]]:0;p=360,h=()=>r.createConicGradient(C-Math.PI/2,_,R)}else{const[T,C,L,I]=[_-t,t+n-_,R-i,i+a-R].map(Math.abs),D=/circle/.test(w)||/^[\d.]+px$/.test(w.trim())&&!/ellipse/.test(w);let[N,F]=[0,0];const U=w.includes("closest")?Math.min:Math.max;if(/side/.test(w))[N,F]=D?[U(T,C,L,I),U(T,C,L,I)]:[U(T,C),U(L,I)];else if(/\d/.test(w)){const[H,q=H]=si(w.replace(/circle|ellipse/,""));[N,F]=[St(H,n),St(q,D?n:a)]}else{const[H,q]=[U(T,C),U(L,I)];[N,F]=D?[Math.hypot(H,q),Math.hypot(H,q)]:[H*Math.SQRT2,q*Math.SQRT2]}p=N||1;const Z=F/(N||1);h=H=>Object.assign(r.createRadialGradient(_,R,0,_,R,Math.max(.01,p*H)),{squash:{cy:R,by:Z}})}}const m=[];for(const w of l){const x=si(w),S=x.filter(A=>/^(-?[\d.]+(px|%|deg|turn|rad)|calc\(.*\)|0)$/.test(A)).map(A=>{const _=/(-?[\d.]+)(turn|rad)/.exec(A);return _?Number(_[1])*(_[2]==="turn"?1:1/(Math.PI*2)):St(A.replace("deg","px"),p)/p}),E=x.find(A=>!/^(-?[\d.]+(px|%|deg|turn|rad)|calc\(.*\)|0)$/.test(A));if(E){S.length||m.push({color:E,at:null});for(const A of S)m.push({color:E,at:A})}}if(!m.length)return"transparent";m[0].at??=0,m[m.length-1].at??=1;let v=-1/0;for(const w of m)w.at!==null&&(v=w.at=Math.max(w.at,v));for(let w=1;w<m.length;w++){if(m[w].at!==null)continue;let x=w;for(;m[x].at===null;)x++;const[S,E]=[m[w-1].at,m[x].at];for(let A=w;A<x;A++)m[A].at=S+(E-S)*(A-w+1)/(x-w+1)}let f=m;if(s){const w=f[f.length-1].at-f[0].at;if(w>5e-4){const x=f;f=[];for(let S=Math.floor(-x[0].at/w)-1;S*w<=1+w&&f.length<3e3;S++)for(const E of x)f.push({color:E.color,at:E.at+S*w});f=f.filter((S,E)=>(f[E+1]?.at??1)>=0&&(f[E-1]?.at??0)<=1)}}const g=o==="conic"?1:Math.max(1,f[f.length-1].at),M=h(g);return f.forEach((w,x)=>{let{color:S}=w;if(st(S)){const E=f[x-1]&&!st(f[x-1].color)?f[x-1]:f.slice(x+1).find(A=>!st(A.color));S=E?yu(E.color):"rgba(0,0,0,0)"}M.addColorStop(Math.min(1,Math.max(0,w.at/g)),S)}),M}const yu=r=>{const e=/^rgba?\(([\d.]+)[, ]+([\d.]+)[, ]+([\d.]+)/.exec(r);return e?`rgba(${e[1]},${e[2]},${e[3]},0)`:`rgb(from ${r} r g b / 0)`};function cl(r,e,t,i){const n=ll(r,e,t),a=n.squash;if(r.fillStyle=n,!a||Math.abs(a.by-1)<.001)return r.fillRect(i.x,i.y,i.w,i.h);const{cy:s,by:o}=a;o<5e-4||(r.save(),r.beginPath(),r.rect(i.x,i.y,i.w,i.h),r.clip(),r.transform(1,0,0,o,0,s-o*s),r.fillRect(i.x,s+(i.y-s)/o,i.w,i.h/o),r.restore())}function Mu(r,e){if(r.turn||r.kind!=="fill"&&r.kind!=="image"||r.w<24||r.h<24||r.r.some(a=>a>0))return r;const t=a=>Math.round(a*e)/e,[i,n]=[t(r.x),t(r.y)];return{...r,x:i,y:n,w:t(r.x+r.w)-i,h:t(r.y+r.h)-n}}function Su(r,e,t,i){const n=Mu(e,t),{x:a,y:s,w:o,h:c}=n;switch(n.kind){case"fill":return n.paint.includes("gradient(")?(r.beginPath(),zt(r,n,n.r),r.clip(),ka(r,n,null,n.fit??{size:"auto",position:"0 0",repeat:"repeat"},t,(l,d)=>cl(l,n.paint,d,d))):(r.fillStyle=n.paint,r.beginPath(),zt(r,n,n.r),r.fill());case"shadow":{const{spread:l,inset:d}=n,u=n.blur*2+Math.abs(n.dx)+Math.abs(n.dy)+Math.abs(l)+40,h=Math.ceil(n.w+u*4);r.shadowColor=n.color,r.shadowBlur=n.blur*t;const p=r.getTransform();r.shadowOffsetX=p.a*(n.dx+h)+p.c*n.dy,r.shadowOffsetY=p.b*(n.dx+h)+p.d*n.dy,r.fillStyle="#000";const m=new Path2D,v=_=>n.blur?_:Math.round(_*t)/t,[f,g]=[v(n.x),v(n.y)],[M,w]=[v(n.x+n.w)-f,v(n.y+n.h)-g];zt(m,{x:f,y:g,w:M,h:w},n.r);const x=new Path2D,S=d?-l:l,E={x:f-S-h,y:g-S,w:M+S*2,h:w+S*2};if(E.w<=0||E.h<=0)return;const A=n.r.map(_=>_>0?Math.max(0,_+S):0);return d?(r.clip(m),x.rect(E.x-u,E.y-u,E.w+u*2,E.h+u*2),zt(x,E,A),r.fill(x,"evenodd")):(m.rect(f-u,g-u,M+u*2,w+u*2),r.clip(m,"evenodd"),zt(x,E,A),r.fill(x))}case"ring":{const l=new Path2D;zt(l,n,n.r);const d=n.width;return o>d*2&&c>d*2&&zt(l,{x:a+d,y:s+d,w:o-d*2,h:c-d*2},n.r.map(u=>Math.max(0,u-d))),r.fillStyle=n.color,r.fill(l,"evenodd")}case"sides":{const[l,d,u,h]=n.sides.map(f=>f.width),[p,m]=[a+o,s+c],v=[[[a,s],[p,s],[p-d,s+l],[a+h,s+l]],[[p,s],[p,m],[p-d,m-u],[p-d,s+l]],[[p,m],[a,m],[a+h,m-u],[p-d,m-u]],[[a,m],[a,s],[a+h,s+l],[a+h,m-u]]];n.sides.forEach((f,g)=>{if(f.width){if(f.style==="dashed"||f.style==="dotted"){const M=f.width/2,w=[[a,s+M,p,s+M],[p-M,s,p-M,m],[a,m-M,p,m-M],[a+M,s,a+M,m]][g];return r.strokeStyle=f.color,r.lineWidth=f.width,r.lineCap=f.style==="dotted"&&f.width>1.5?"round":"butt",r.setLineDash(f.style==="dotted"?f.width>1.5?[.01,f.width*2]:[f.width,f.width]:[Math.max(3,f.width*2),Math.max(3,f.width*2)]),r.beginPath(),r.moveTo(w[0],w[1]),r.lineTo(w[2],w[3]),r.stroke()}r.fillStyle=f.color,r.beginPath(),v[g].forEach(([M,w],x)=>x?r.lineTo(M,w):r.moveTo(M,w)),r.fill()}});return}case"image":{const l=n.live?Ih(n.live):i.get(n.src);if(!l||n.live&&!bu(n.live))return;r.beginPath(),zt(r,n,n.r),r.clip();const d=n.live?{w:n.live.videoWidth||n.live.width,h:n.live.videoHeight||n.live.height}:hl(l,n);return ka(r,n,d,n.fit,t,(u,h)=>u.drawImage(l,h.x,h.y,h.w,h.h))}case"text":{if(r.font=n.font,"letterSpacing"in r&&(r.letterSpacing=n.spacing),r.direction=n.rtl?"rtl":"ltr",r.textAlign="left",r.fillStyle=n.over?ll(r,n.paint,n.over):n.paint,n.stroke&&(r.strokeStyle=n.stroke.color,r.lineWidth=n.stroke.width,r.lineJoin="miter",r.miterLimit=4,r.strokeText(n.text,a,n.baseline)),"letterSpacing"in r||n.spacing==="0px")r.fillText(n.text,a,n.baseline);else{let l=a;for(const d of n.text)r.fillText(d,l,n.baseline),l+=r.measureText(d).width+parseFloat(n.spacing)}for(const l of n.lines)r.fillStyle=l.color,r.fillRect(a,l.y,l.w??o,l.h)}}}const hl=(r,e)=>r.naturalWidth?{w:r.naturalWidth,h:r.naturalHeight}:{w:e.w,h:e.h},ul=new WeakMap;function bu(r){let e=ul.get(r);if(e===void 0){const t=document.createElement("canvas");t.width=t.height=1;const i=t.getContext("2d",{willReadFrequently:!0});try{i.drawImage(r,0,0,1,1),i.getImageData(0,0,1,1),e=!0}catch{e=!1}ul.set(r,e)}return e}const Ba="186",wu=0,dl=1,Tu=2,Sn=1,Eu=2,kr=3,Wi=0,Ut=1,jt=2,vi=0,Br=1,pl=2,fl=3,ml=4,za=5,Di=100,Au=101,Ru=102,Cu=103,Lu=104,Pu=200,zr=201,Du=202,Uu=203,gl=204,lr=205,Iu=206,Nu=207,Fu=208,Ou=209,ku=210,Bu=211,zu=212,Hu=213,Gu=214,Ha=0,Ga=1,Va=2,Hr=3,Wa=4,Xa=5,qa=6,ja=7,vl=0,Vu=1,Wu=2,oi=0,_l=1,xl=2,yl=3,Ml=4,Sl=5,bl=6,wl=7,Tl=300,Xi=301,cr=302,Ya=303,$a=304,bn=306,Za=1e3,_i=1001,Ja=1002,bt=1003,Xu=1004,wn=1005,xt=1006,Ka=1007,xi=1008,Ht=1009,El=1010,Al=1011,Gr=1012,Qa=1013,li=1014,ci=1015,hi=1016,es=1017,ts=1018,Vr=1020,Rl=35902,Cl=35899,Ll=1021,Pl=1022,Yt=1023,yi=1026,qi=1027,Dl=1028,is=1029,ji=1030,rs=1031,ns=1033,Tn=33776,En=33777,An=33778,Rn=33779,as=35840,ss=35841,os=35842,ls=35843,cs=36196,hs=37492,us=37496,ds=37488,ps=37489,Cn=37490,fs=37491,ms=37808,gs=37809,vs=37810,_s=37811,xs=37812,ys=37813,Ms=37814,Ss=37815,bs=37816,ws=37817,Ts=37818,Es=37819,As=37820,Rs=37821,Cs=36492,Ls=36494,Ps=36495,Ds=36283,Us=36284,Ln=36285,Is=36286,qu=3200,Ul=0,ju=1,Ui="",Gt="srgb",Wr="srgb-linear",Pn="linear",$e="srgb",Ns=7680,Yu=7682,$u=514,Zu=519,Ju=512,Ku=513,Qu=514,Fs=515,ed=516,td=517,Os=518,id=519,rd=35044,Dn="300 es",ui=2e3,Un=2001;function nd(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function In(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function ad(){const r=In("canvas");return r.style.display="block",r}const Il={};function Nl(...r){const e="THREE."+r.shift();console.log(e,...r)}function Fl(r){const e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Pe(...r){r=Fl(r);const e="THREE."+r.shift();{const t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function Xe(...r){r=Fl(r);const e="THREE."+r.shift();{const t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function hr(...r){const e=r.join(" ");e in Il||(Il[e]=!0,Pe(...r))}function sd(r,e,t){return new Promise(function(i,n){function a(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}const od={[Ha]:Ga,[Va]:qa,[Wa]:ja,[Hr]:Xa,[Ga]:Ha,[qa]:Va,[ja]:Wa,[Xa]:Hr};class Yi{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const n=i[e];if(n!==void 0){const a=n.indexOf(t);a!==-1&&n.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const n=i.slice(0);for(let a=0,s=n.length;a<s;a++)n[a].call(this,e);e.target=null}}}const Et=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],ks=Math.PI/180,Bs=180/Math.PI;function Xr(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Et[r&255]+Et[r>>8&255]+Et[r>>16&255]+Et[r>>24&255]+"-"+Et[e&255]+Et[e>>8&255]+"-"+Et[e>>16&15|64]+Et[e>>24&255]+"-"+Et[t&63|128]+Et[t>>8&255]+"-"+Et[t>>16&255]+Et[t>>24&255]+Et[i&255]+Et[i>>8&255]+Et[i>>16&255]+Et[i>>24&255]).toLowerCase()}function ze(r,e,t){return Math.max(e,Math.min(t,r))}function ld(r,e){return(r%e+e)%e}function zs(r,e,t){return(1-t)*r+t*e}function qr(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:case Uint8ClampedArray:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function It(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}class Ge{static{Ge.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),n=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*n+e.x,this.y=a*n+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class ur{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,a,s,o){let c=i[n+0],l=i[n+1],d=i[n+2],u=i[n+3],h=a[s+0],p=a[s+1],m=a[s+2],v=a[s+3];if(u!==v||c!==h||l!==p||d!==m){let f=c*h+l*p+d*m+u*v;f<0&&(h=-h,p=-p,m=-m,v=-v,f=-f);let g=1-o;if(f<.9995){const M=Math.acos(f),w=Math.sin(M);g=Math.sin(g*M)/w,o=Math.sin(o*M)/w,c=c*g+h*o,l=l*g+p*o,d=d*g+m*o,u=u*g+v*o}else{c=c*g+h*o,l=l*g+p*o,d=d*g+m*o,u=u*g+v*o;const M=1/Math.sqrt(c*c+l*l+d*d+u*u);c*=M,l*=M,d*=M,u*=M}}e[t]=c,e[t+1]=l,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,n,a,s){const o=i[n],c=i[n+1],l=i[n+2],d=i[n+3],u=a[s],h=a[s+1],p=a[s+2],m=a[s+3];return e[t]=o*m+d*u+c*p-l*h,e[t+1]=c*m+d*h+l*u-o*p,e[t+2]=l*m+d*p+o*h-c*u,e[t+3]=d*m-o*u-c*h-l*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,n=e._y,a=e._z,s=e._order,o=Math.cos,c=Math.sin,l=o(i/2),d=o(n/2),u=o(a/2),h=c(i/2),p=c(n/2),m=c(a/2);switch(s){case"XYZ":this._x=h*d*u+l*p*m,this._y=l*p*u-h*d*m,this._z=l*d*m+h*p*u,this._w=l*d*u-h*p*m;break;case"YXZ":this._x=h*d*u+l*p*m,this._y=l*p*u-h*d*m,this._z=l*d*m-h*p*u,this._w=l*d*u+h*p*m;break;case"ZXY":this._x=h*d*u-l*p*m,this._y=l*p*u+h*d*m,this._z=l*d*m+h*p*u,this._w=l*d*u-h*p*m;break;case"ZYX":this._x=h*d*u-l*p*m,this._y=l*p*u+h*d*m,this._z=l*d*m-h*p*u,this._w=l*d*u+h*p*m;break;case"YZX":this._x=h*d*u+l*p*m,this._y=l*p*u+h*d*m,this._z=l*d*m-h*p*u,this._w=l*d*u-h*p*m;break;case"XZY":this._x=h*d*u-l*p*m,this._y=l*p*u-h*d*m,this._z=l*d*m+h*p*u,this._w=l*d*u+h*p*m;break;default:Pe("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],n=t[4],a=t[8],s=t[1],o=t[5],c=t[9],l=t[2],d=t[6],u=t[10],h=i+o+u;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(d-c)*p,this._y=(a-l)*p,this._z=(s-n)*p}else if(i>o&&i>u){const p=2*Math.sqrt(1+i-o-u);this._w=(d-c)/p,this._x=.25*p,this._y=(n+s)/p,this._z=(a+l)/p}else if(o>u){const p=2*Math.sqrt(1+o-i-u);this._w=(a-l)/p,this._x=(n+s)/p,this._y=.25*p,this._z=(c+d)/p}else{const p=2*Math.sqrt(1+u-i-o);this._w=(s-n)/p,this._x=(a+l)/p,this._y=(c+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ze(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,n=e._y,a=e._z,s=e._w,o=t._x,c=t._y,l=t._z,d=t._w;return this._x=i*d+s*o+n*l-a*c,this._y=n*d+s*c+a*o-i*l,this._z=a*d+s*l+i*c-n*o,this._w=s*d-i*o-n*c-a*l,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,a=e._z,s=e._w,o=this.dot(e);o<0&&(i=-i,n=-n,a=-a,s=-s,o=-o);let c=1-t;if(o<.9995){const l=Math.acos(o),d=Math.sin(l);c=Math.sin(c*l)/d,t=Math.sin(t*l)/d,this._x=this._x*c+i*t,this._y=this._y*c+n*t,this._z=this._z*c+a*t,this._w=this._w*c+s*t,this._onChangeCallback()}else this._x=this._x*c+i*t,this._y=this._y*c+n*t,this._z=this._z*c+a*t,this._w=this._w*c+s*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class X{static{X.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Ol.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Ol.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,n=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*n,this.y=a[1]*t+a[4]*i+a[7]*n,this.z=a[2]*t+a[5]*i+a[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*n+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*n+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*n+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*n+a[14])*s,this}applyQuaternion(e){const t=this.x,i=this.y,n=this.z,a=e.x,s=e.y,o=e.z,c=e.w,l=2*(s*n-o*i),d=2*(o*t-a*n),u=2*(a*i-s*t);return this.x=t+c*l+s*u-o*d,this.y=i+c*d+o*l-a*u,this.z=n+c*u+a*d-s*l,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,n=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n,this.y=a[1]*t+a[5]*i+a[9]*n,this.z=a[2]*t+a[6]*i+a[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this.z=ze(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this.z=ze(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,n=e.y,a=e.z,s=t.x,o=t.y,c=t.z;return this.x=n*c-a*o,this.y=a*s-i*c,this.z=i*o-n*s,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Hs.copy(this).projectOnVector(e),this.sub(Hs)}reflect(e){return this.sub(Hs.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(ze(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Hs=new X,Ol=new ur;class Ie{static{Ie.prototype.isMatrix3=!0}constructor(e,t,i,n,a,s,o,c,l){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,a,s,o,c,l)}set(e,t,i,n,a,s,o,c,l){const d=this.elements;return d[0]=e,d[1]=n,d[2]=o,d[3]=t,d[4]=a,d[5]=c,d[6]=i,d[7]=s,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,a=this.elements,s=i[0],o=i[3],c=i[6],l=i[1],d=i[4],u=i[7],h=i[2],p=i[5],m=i[8],v=n[0],f=n[3],g=n[6],M=n[1],w=n[4],x=n[7],S=n[2],E=n[5],A=n[8];return a[0]=s*v+o*M+c*S,a[3]=s*f+o*w+c*E,a[6]=s*g+o*x+c*A,a[1]=l*v+d*M+u*S,a[4]=l*f+d*w+u*E,a[7]=l*g+d*x+u*A,a[2]=h*v+p*M+m*S,a[5]=h*f+p*w+m*E,a[8]=h*g+p*x+m*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],n=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],d=e[8];return t*s*d-t*o*l-i*a*d+i*o*c+n*a*l-n*s*c}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],d=e[8],u=d*s-o*l,h=o*c-d*a,p=l*a-s*c,m=t*u+i*h+n*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return e[0]=u*v,e[1]=(n*l-d*i)*v,e[2]=(o*i-n*s)*v,e[3]=h*v,e[4]=(d*t-n*c)*v,e[5]=(n*a-o*t)*v,e[6]=p*v,e[7]=(i*c-l*t)*v,e[8]=(s*t-i*a)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,a,s,o){const c=Math.cos(a),l=Math.sin(a);return this.set(i*c,i*l,-i*(c*s+l*o)+s+e,-n*l,n*c,-n*(-l*s+c*o)+o+t,0,0,1),this}scale(e,t){return hr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(Gs.makeScale(e,t)),this}rotate(e){return hr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(Gs.makeRotation(-e)),this}translate(e,t){return hr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(Gs.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Gs=new Ie,kl=new Ie().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Bl=new Ie().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function cd(){const r={enabled:!0,workingColorSpace:Wr,spaces:{},convert:function(n,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===$e&&(n.r=Mi(n.r),n.g=Mi(n.g),n.b=Mi(n.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(n.applyMatrix3(this.spaces[a].toXYZ),n.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===$e&&(n.r=dr(n.r),n.g=dr(n.g),n.b=dr(n.b))),n},workingToColorSpace:function(n,a){return this.convert(n,this.workingColorSpace,a)},colorSpaceToWorking:function(n,a){return this.convert(n,a,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Ui?Pn:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,a=this.workingColorSpace){return n.fromArray(this.spaces[a].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,a,s){return n.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,a){return hr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(n,a)},toWorkingColorSpace:function(n,a){return hr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(n,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[Wr]:{primaries:e,whitePoint:i,transfer:Pn,toXYZ:kl,fromXYZ:Bl,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:e,whitePoint:i,transfer:$e,toXYZ:kl,fromXYZ:Bl,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}}),r}const He=cd();function Mi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function dr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let pr;class hd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{pr===void 0&&(pr=In("canvas")),pr.width=e.width,pr.height=e.height;const n=pr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=pr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=In("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const n=i.getImageData(0,0,e.width,e.height),a=n.data;for(let s=0;s<a.length;s++)a[s]=Mi(a[s]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Mi(t[i]/255)*255):t[i]=Mi(t[i]);return{data:t,width:e.width,height:e.height}}else return Pe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let ud=0;class Vs{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:ud++}),this.uuid=Xr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let a;if(Array.isArray(n)){a=[];for(let s=0,o=n.length;s<o;s++)n[s].isDataTexture?a.push(Ws(n[s].image)):a.push(Ws(n[s]))}else a=Ws(n);i.url=a}return t||(e.images[this.uuid]=i),i}}function Ws(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?hd.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Pe("Texture: Unable to serialize Texture."),{})}let dd=0;const Xs=new X;class Rt extends Yi{constructor(e=Rt.DEFAULT_IMAGE,t=Rt.DEFAULT_MAPPING,i=_i,n=_i,a=xt,s=xi,o=Yt,c=Ht,l=Rt.DEFAULT_ANISOTROPY,d=Ui){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:dd++}),this.uuid=Xr(),this.name="",this.source=new Vs(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=a,this.minFilter=s,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Ge(0,0),this.repeat=new Ge(1,1),this.center=new Ge(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Xs).x}get height(){return this.source.getSize(Xs).y}get depth(){return this.source.getSize(Xs).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Pe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const n=this[t];if(n===void 0){Pe(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Tl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Za:e.x=e.x-Math.floor(e.x);break;case _i:e.x=e.x<0?0:1;break;case Ja:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Za:e.y=e.y-Math.floor(e.y);break;case _i:e.y=e.y<0?0:1;break;case Ja:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Rt.DEFAULT_IMAGE=null,Rt.DEFAULT_MAPPING=Tl,Rt.DEFAULT_ANISOTROPY=1;class it{static{it.prototype.isVector4=!0}constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*n+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*n+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*n+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,a;const s=e.elements,o=s[0],c=s[4],l=s[8],d=s[1],u=s[5],h=s[9],p=s[2],m=s[6],v=s[10];if(Math.abs(c-d)<.01&&Math.abs(l-p)<.01&&Math.abs(h-m)<.01){if(Math.abs(c+d)<.1&&Math.abs(l+p)<.1&&Math.abs(h+m)<.1&&Math.abs(o+u+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const g=(o+1)/2,M=(u+1)/2,w=(v+1)/2,x=(c+d)/4,S=(l+p)/4,E=(h+m)/4;return g>M&&g>w?g<.01?(i=0,n=.707106781,a=.707106781):(i=Math.sqrt(g),n=x/i,a=S/i):M>w?M<.01?(i=.707106781,n=0,a=.707106781):(n=Math.sqrt(M),i=x/n,a=E/n):w<.01?(i=.707106781,n=.707106781,a=0):(a=Math.sqrt(w),i=S/a,n=E/a),this.set(i,n,a,t),this}let f=Math.sqrt((m-h)*(m-h)+(l-p)*(l-p)+(d-c)*(d-c));return Math.abs(f)<.001&&(f=1),this.x=(m-h)/f,this.y=(l-p)/f,this.z=(d-c)/f,this.w=Math.acos((o+u+v-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ze(this.x,e.x,t.x),this.y=ze(this.y,e.y,t.y),this.z=ze(this.z,e.z,t.z),this.w=ze(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ze(this.x,e,t),this.y=ze(this.y,e,t),this.z=ze(this.z,e,t),this.w=ze(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(ze(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class pd extends Yi{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new it(0,0,e,t),this.scissorTest=!1,this.viewport=new it(0,0,e,t),this.textures=[];const n={width:e,height:t,depth:i.depth},a=new Rt(n),s=i.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,a=this.textures.length;n<a;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const n=Object.assign({},e.textures[t].image);this.textures[t].source=new Vs(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class $t extends pd{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class zl extends Rt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=bt,this.minFilter=bt,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class fd extends Rt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=bt,this.minFilter=bt,this.wrapR=_i,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class ot{static{ot.prototype.isMatrix4=!0}constructor(e,t,i,n,a,s,o,c,l,d,u,h,p,m,v,f){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,a,s,o,c,l,d,u,h,p,m,v,f)}set(e,t,i,n,a,s,o,c,l,d,u,h,p,m,v,f){const g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=n,g[1]=a,g[5]=s,g[9]=o,g[13]=c,g[2]=l,g[6]=d,g[10]=u,g[14]=h,g[3]=p,g[7]=m,g[11]=v,g[15]=f,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new ot().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,n=1/fr.setFromMatrixColumn(e,0).length(),a=1/fr.setFromMatrixColumn(e,1).length(),s=1/fr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,n=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),c=Math.cos(n),l=Math.sin(n),d=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){const h=s*d,p=s*u,m=o*d,v=o*u;t[0]=c*d,t[4]=-c*u,t[8]=l,t[1]=p+m*l,t[5]=h-v*l,t[9]=-o*c,t[2]=v-h*l,t[6]=m+p*l,t[10]=s*c}else if(e.order==="YXZ"){const h=c*d,p=c*u,m=l*d,v=l*u;t[0]=h+v*o,t[4]=m*o-p,t[8]=s*l,t[1]=s*u,t[5]=s*d,t[9]=-o,t[2]=p*o-m,t[6]=v+h*o,t[10]=s*c}else if(e.order==="ZXY"){const h=c*d,p=c*u,m=l*d,v=l*u;t[0]=h-v*o,t[4]=-s*u,t[8]=m+p*o,t[1]=p+m*o,t[5]=s*d,t[9]=v-h*o,t[2]=-s*l,t[6]=o,t[10]=s*c}else if(e.order==="ZYX"){const h=s*d,p=s*u,m=o*d,v=o*u;t[0]=c*d,t[4]=m*l-p,t[8]=h*l+v,t[1]=c*u,t[5]=v*l+h,t[9]=p*l-m,t[2]=-l,t[6]=o*c,t[10]=s*c}else if(e.order==="YZX"){const h=s*c,p=s*l,m=o*c,v=o*l;t[0]=c*d,t[4]=v-h*u,t[8]=m*u+p,t[1]=u,t[5]=s*d,t[9]=-o*d,t[2]=-l*d,t[6]=p*u+m,t[10]=h-v*u}else if(e.order==="XZY"){const h=s*c,p=s*l,m=o*c,v=o*l;t[0]=c*d,t[4]=-u,t[8]=l*d,t[1]=h*u+v,t[5]=s*d,t[9]=p*u-m,t[2]=m*u-p,t[6]=o*d,t[10]=v*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(md,e,gd)}lookAt(e,t,i){const n=this.elements;return Ft.subVectors(e,t),Ft.lengthSq()===0&&(Ft.z=1),Ft.normalize(),Ii.crossVectors(i,Ft),Ii.lengthSq()===0&&(Math.abs(i.z)===1?Ft.x+=1e-4:Ft.z+=1e-4,Ft.normalize(),Ii.crossVectors(i,Ft)),Ii.normalize(),Nn.crossVectors(Ft,Ii),n[0]=Ii.x,n[4]=Nn.x,n[8]=Ft.x,n[1]=Ii.y,n[5]=Nn.y,n[9]=Ft.y,n[2]=Ii.z,n[6]=Nn.z,n[10]=Ft.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,a=this.elements,s=i[0],o=i[4],c=i[8],l=i[12],d=i[1],u=i[5],h=i[9],p=i[13],m=i[2],v=i[6],f=i[10],g=i[14],M=i[3],w=i[7],x=i[11],S=i[15],E=n[0],A=n[4],_=n[8],R=n[12],T=n[1],C=n[5],L=n[9],I=n[13],D=n[2],N=n[6],F=n[10],U=n[14],Z=n[3],H=n[7],q=n[11],Q=n[15];return a[0]=s*E+o*T+c*D+l*Z,a[4]=s*A+o*C+c*N+l*H,a[8]=s*_+o*L+c*F+l*q,a[12]=s*R+o*I+c*U+l*Q,a[1]=d*E+u*T+h*D+p*Z,a[5]=d*A+u*C+h*N+p*H,a[9]=d*_+u*L+h*F+p*q,a[13]=d*R+u*I+h*U+p*Q,a[2]=m*E+v*T+f*D+g*Z,a[6]=m*A+v*C+f*N+g*H,a[10]=m*_+v*L+f*F+g*q,a[14]=m*R+v*I+f*U+g*Q,a[3]=M*E+w*T+x*D+S*Z,a[7]=M*A+w*C+x*N+S*H,a[11]=M*_+w*L+x*F+S*q,a[15]=M*R+w*I+x*U+S*Q,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],n=e[8],a=e[12],s=e[1],o=e[5],c=e[9],l=e[13],d=e[2],u=e[6],h=e[10],p=e[14],m=e[3],v=e[7],f=e[11],g=e[15],M=c*p-l*h,w=o*p-l*u,x=o*h-c*u,S=s*p-l*d,E=s*h-c*d,A=s*u-o*d;return t*(v*M-f*w+g*x)-i*(m*M-f*S+g*E)+n*(m*w-v*S+g*A)-a*(m*x-v*E+f*A)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],n=e[8],a=e[1],s=e[5],o=e[9],c=e[2],l=e[6],d=e[10];return t*(s*d-o*l)-i*(a*d-o*c)+n*(a*l-s*c)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],a=e[3],s=e[4],o=e[5],c=e[6],l=e[7],d=e[8],u=e[9],h=e[10],p=e[11],m=e[12],v=e[13],f=e[14],g=e[15],M=t*o-i*s,w=t*c-n*s,x=t*l-a*s,S=i*c-n*o,E=i*l-a*o,A=n*l-a*c,_=d*v-u*m,R=d*f-h*m,T=d*g-p*m,C=u*f-h*v,L=u*g-p*v,I=h*g-p*f,D=M*I-w*L+x*C+S*T-E*R+A*_;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const N=1/D;return e[0]=(o*I-c*L+l*C)*N,e[1]=(n*L-i*I-a*C)*N,e[2]=(v*A-f*E+g*S)*N,e[3]=(h*E-u*A-p*S)*N,e[4]=(c*T-s*I-l*R)*N,e[5]=(t*I-n*T+a*R)*N,e[6]=(f*x-m*A-g*w)*N,e[7]=(d*A-h*x+p*w)*N,e[8]=(s*L-o*T+l*_)*N,e[9]=(i*T-t*L-a*_)*N,e[10]=(m*E-v*x+g*M)*N,e[11]=(u*x-d*E-p*M)*N,e[12]=(o*R-s*C-c*_)*N,e[13]=(t*C-i*R+n*_)*N,e[14]=(v*w-m*S-f*M)*N,e[15]=(d*S-u*w+h*M)*N,this}scale(e){const t=this.elements,i=e.x,n=e.y,a=e.z;return t[0]*=i,t[4]*=n,t[8]*=a,t[1]*=i,t[5]*=n,t[9]*=a,t[2]*=i,t[6]*=n,t[10]*=a,t[3]*=i,t[7]*=n,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),n=Math.sin(t),a=1-i,s=e.x,o=e.y,c=e.z,l=a*s,d=a*o;return this.set(l*s+i,l*o-n*c,l*c+n*o,0,l*o+n*c,d*o+i,d*c-n*s,0,l*c-n*o,d*c+n*s,a*c*c+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,a,s){return this.set(1,i,a,0,e,1,s,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){const n=this.elements,a=t._x,s=t._y,o=t._z,c=t._w,l=a+a,d=s+s,u=o+o,h=a*l,p=a*d,m=a*u,v=s*d,f=s*u,g=o*u,M=c*l,w=c*d,x=c*u,S=i.x,E=i.y,A=i.z;return n[0]=(1-(v+g))*S,n[1]=(p+x)*S,n[2]=(m-w)*S,n[3]=0,n[4]=(p-x)*E,n[5]=(1-(h+g))*E,n[6]=(f+M)*E,n[7]=0,n[8]=(m+w)*A,n[9]=(f-M)*A,n[10]=(1-(h+v))*A,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){const n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];const a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let s=fr.set(n[0],n[1],n[2]).length();const o=fr.set(n[4],n[5],n[6]).length(),c=fr.set(n[8],n[9],n[10]).length();a<0&&(s=-s),Zt.copy(this);const l=1/s,d=1/o,u=1/c;return Zt.elements[0]*=l,Zt.elements[1]*=l,Zt.elements[2]*=l,Zt.elements[4]*=d,Zt.elements[5]*=d,Zt.elements[6]*=d,Zt.elements[8]*=u,Zt.elements[9]*=u,Zt.elements[10]*=u,t.setFromRotationMatrix(Zt),i.x=s,i.y=o,i.z=c,this}makePerspective(e,t,i,n,a,s,o=ui,c=!1){const l=this.elements,d=2*a/(t-e),u=2*a/(i-n),h=(t+e)/(t-e),p=(i+n)/(i-n);let m,v;if(c)m=a/(s-a),v=s*a/(s-a);else if(o===ui)m=-(s+a)/(s-a),v=-2*s*a/(s-a);else if(o===Un)m=-s/(s-a),v=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=p,l[13]=0,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,n,a,s,o=ui,c=!1){const l=this.elements,d=2/(t-e),u=2/(i-n),h=-(t+e)/(t-e),p=-(i+n)/(i-n);let m,v;if(c)m=1/(s-a),v=s/(s-a);else if(o===ui)m=-2/(s-a),v=-(s+a)/(s-a);else if(o===Un)m=-1/(s-a),v=-a/(s-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=d,l[4]=0,l[8]=0,l[12]=h,l[1]=0,l[5]=u,l[9]=0,l[13]=p,l[2]=0,l[6]=0,l[10]=m,l[14]=v,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const fr=new X,Zt=new ot,md=new X(0,0,0),gd=new X(1,1,1),Ii=new X,Nn=new X,Ft=new X,Hl=new ot,Gl=new ur;class ir{constructor(e=0,t=0,i=0,n=ir.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const n=e.elements,a=n[0],s=n[4],o=n[8],c=n[1],l=n[5],d=n[9],u=n[2],h=n[6],p=n[10];switch(t){case"XYZ":this._y=Math.asin(ze(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ze(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(ze(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-s,l)):(this._y=0,this._z=Math.atan2(c,a));break;case"ZYX":this._y=Math.asin(-ze(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(c,a)):(this._x=0,this._z=Math.atan2(-s,l));break;case"YZX":this._z=Math.asin(ze(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-ze(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-d,p),this._y=0);break;default:Pe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Hl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Hl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Gl.setFromEuler(this),this.setFromQuaternion(Gl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}ir.DEFAULT_ORDER="XYZ";class Vl{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let vd=0;const Wl=new X,mr=new ur,Si=new ot,Fn=new X,jr=new X,_d=new X,xd=new ur,Xl=new X(1,0,0),ql=new X(0,1,0),jl=new X(0,0,1),Yl={type:"added"},yd={type:"removed"},gr={type:"childadded",child:null},qs={type:"childremoved",child:null};class Nt extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=Xr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Nt.DEFAULT_UP.clone();const e=new X,t=new ir,i=new ur,n=new X(1,1,1);function a(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ot},normalMatrix:{value:new Ie}}),this.matrix=new ot,this.matrixWorld=new ot,this.matrixAutoUpdate=Nt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Vl,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.multiply(mr),this}rotateOnWorldAxis(e,t){return mr.setFromAxisAngle(e,t),this.quaternion.premultiply(mr),this}rotateX(e){return this.rotateOnAxis(Xl,e)}rotateY(e){return this.rotateOnAxis(ql,e)}rotateZ(e){return this.rotateOnAxis(jl,e)}translateOnAxis(e,t){return Wl.copy(e).applyQuaternion(this.quaternion),this.position.add(Wl.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Xl,e)}translateY(e){return this.translateOnAxis(ql,e)}translateZ(e){return this.translateOnAxis(jl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Fn.copy(e):Fn.set(e,t,i);const n=this.parent;this.updateWorldMatrix(!0,!1),jr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(jr,Fn,this.up):Si.lookAt(Fn,jr,this.up),this.quaternion.setFromRotationMatrix(Si),n&&(Si.extractRotation(n.matrixWorld),mr.setFromRotationMatrix(Si),this.quaternion.premultiply(mr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(Xe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Yl),gr.child=e,this.dispatchEvent(gr),gr.child=null):Xe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(yd),qs.child=e,this.dispatchEvent(qs),qs.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Si.multiply(e.parent.matrixWorld)),e.applyMatrix4(Si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Yl),gr.child=e,this.dispatchEvent(gr),gr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const n=this.children;for(let a=0,s=n.length;a<s;a++)n[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,e,_d),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(jr,xd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,n=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*n,a[13]+=i-a[1]*t-a[5]*i-a[9]*n,a[14]+=n-a[2]*t-a[6]*i-a[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function a(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(e)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const c=o.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){const u=c[l];a(e.shapes,u)}else a(e.shapes,c)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(a(e.materials,this.material[c]));n.material=o}else n.material=a(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const c=this.animations[o];n.animations.push(a(e.animations,c))}}if(t){const o=s(e.geometries),c=s(e.materials),l=s(e.textures),d=s(e.images),u=s(e.shapes),h=s(e.skeletons),p=s(e.animations),m=s(e.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),d.length>0&&(i.images=d),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=n,i;function s(o){const c=[];for(const l in o){const d=o[l];delete d.metadata,c.push(d)}return c}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const n=e.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Nt.DEFAULT_UP=new X(0,1,0),Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Yr extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Md={type:"move"};class js{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,a=null,s=null;const o=this._targetRay,c=this._grip,l=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(l&&e.hand){s=!0;for(const v of e.hand.values()){const f=t.getJointPose(v,i),g=this._getHandJoint(l,v);f!==null&&(g.matrix.fromArray(f.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=f.radius),g.visible=f!==null}const d=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],h=d.position.distanceTo(u.position),p=.02,m=.005;l.inputState.pinching&&h>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!l.inputState.pinching&&h<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else c!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(c.matrix.fromArray(a.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,a.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(a.linearVelocity)):c.hasLinearVelocity=!1,a.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(a.angularVelocity)):c.hasAngularVelocity=!1,c.eventsEnabled&&c.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&a!==null&&(n=a),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Md)))}return o!==null&&(o.visible=n!==null),c!==null&&(c.visible=a!==null),l!==null&&(l.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Yr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const $l={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},On={h:0,s:0,l:0};function Ys(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class We{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,He.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=He.workingColorSpace){return this.r=e,this.g=t,this.b=i,He.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=He.workingColorSpace){if(e=ld(e,1),t=ze(t,0,1),i=ze(i,0,1),t===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=Ys(s,a,e+1/3),this.g=Ys(s,a,e),this.b=Ys(s,a,e-1/3)}return He.colorSpaceToWorking(this,n),this}setStyle(e,t=Gt){function i(a){a!==void 0&&parseFloat(a)<1&&Pe("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const s=n[1],o=n[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Pe("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=n[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);Pe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){const i=$l[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Pe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Mi(e.r),this.g=Mi(e.g),this.b=Mi(e.b),this}copyLinearToSRGB(e){return this.r=dr(e.r),this.g=dr(e.g),this.b=dr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return He.workingToColorSpace(At.copy(this),e),Math.round(ze(At.r*255,0,255))*65536+Math.round(ze(At.g*255,0,255))*256+Math.round(ze(At.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=He.workingColorSpace){He.workingToColorSpace(At.copy(this),t);const i=At.r,n=At.g,a=At.b,s=Math.max(i,n,a),o=Math.min(i,n,a);let c,l;const d=(o+s)/2;if(o===s)c=0,l=0;else{const u=s-o;switch(l=d<=.5?u/(s+o):u/(2-s-o),s){case i:c=(n-a)/u+(n<a?6:0);break;case n:c=(a-i)/u+2;break;case a:c=(i-n)/u+4;break}c/=6}return e.h=c,e.s=l,e.l=d,e}getRGB(e,t=He.workingColorSpace){return He.workingToColorSpace(At.copy(this),t),e.r=At.r,e.g=At.g,e.b=At.b,e}getStyle(e=Gt){He.workingToColorSpace(At.copy(this),e);const t=At.r,i=At.g,n=At.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(Ni),this.setHSL(Ni.h+e,Ni.s+t,Ni.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Ni),e.getHSL(On);const i=zs(Ni.h,On.h,t),n=zs(Ni.s,On.s,t),a=zs(Ni.l,On.l,t);return this.setHSL(i,n,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,n=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*n,this.g=a[1]*t+a[4]*i+a[7]*n,this.b=a[2]*t+a[5]*i+a[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const At=new We;We.NAMES=$l;class Sd extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ir,this.environmentIntensity=1,this.environmentRotation=new ir,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const Jt=new X,bi=new X,$s=new X,wi=new X,vr=new X,_r=new X,Zl=new X,Zs=new X,Js=new X,Ks=new X,Qs=new it,eo=new it,to=new it;class ti{constructor(e=new X,t=new X,i=new X){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),Jt.subVectors(e,t),n.cross(Jt);const a=n.lengthSq();return a>0?n.multiplyScalar(1/Math.sqrt(a)):n.set(0,0,0)}static getBarycoord(e,t,i,n,a){Jt.subVectors(n,t),bi.subVectors(i,t),$s.subVectors(e,t);const s=Jt.dot(Jt),o=Jt.dot(bi),c=Jt.dot($s),l=bi.dot(bi),d=bi.dot($s),u=s*l-o*o;if(u===0)return a.set(0,0,0),null;const h=1/u,p=(l*c-o*d)*h,m=(s*d-o*c)*h;return a.set(1-p-m,m,p)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(e,t,i,n,a,s,o,c){return this.getBarycoord(e,t,i,n,wi)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(a,wi.x),c.addScaledVector(s,wi.y),c.addScaledVector(o,wi.z),c)}static getInterpolatedAttribute(e,t,i,n,a,s){return Qs.setScalar(0),eo.setScalar(0),to.setScalar(0),Qs.fromBufferAttribute(e,t),eo.fromBufferAttribute(e,i),to.fromBufferAttribute(e,n),s.setScalar(0),s.addScaledVector(Qs,a.x),s.addScaledVector(eo,a.y),s.addScaledVector(to,a.z),s}static isFrontFacing(e,t,i,n){return Jt.subVectors(i,t),bi.subVectors(e,t),Jt.cross(bi).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Jt.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),Jt.cross(bi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ti.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ti.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,a){return ti.getInterpolation(e,this.a,this.b,this.c,t,i,n,a)}containsPoint(e){return ti.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ti.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,n=this.b,a=this.c;let s,o;vr.subVectors(n,i),_r.subVectors(a,i),Zs.subVectors(e,i);const c=vr.dot(Zs),l=_r.dot(Zs);if(c<=0&&l<=0)return t.copy(i);Js.subVectors(e,n);const d=vr.dot(Js),u=_r.dot(Js);if(d>=0&&u<=d)return t.copy(n);const h=c*u-d*l;if(h<=0&&c>=0&&d<=0)return s=c/(c-d),t.copy(i).addScaledVector(vr,s);Ks.subVectors(e,a);const p=vr.dot(Ks),m=_r.dot(Ks);if(m>=0&&p<=m)return t.copy(a);const v=p*l-c*m;if(v<=0&&l>=0&&m<=0)return o=l/(l-m),t.copy(i).addScaledVector(_r,o);const f=d*m-p*u;if(f<=0&&u-d>=0&&p-m>=0)return Zl.subVectors(a,n),o=(u-d)/(u-d+(p-m)),t.copy(n).addScaledVector(Zl,o);const g=1/(f+v+h);return s=v*g,o=h*g,t.copy(i).addScaledVector(vr,s).addScaledVector(_r,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class $r{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Kt.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Kt.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=Kt.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,Kt):Kt.fromBufferAttribute(a,s),Kt.applyMatrix4(e.matrixWorld),this.expandByPoint(Kt);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),kn.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),kn.copy(i.boundingBox)),kn.applyMatrix4(e.matrixWorld),this.union(kn)}const n=e.children;for(let a=0,s=n.length;a<s;a++)this.expandByObject(n[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Kt),Kt.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Zr),Bn.subVectors(this.max,Zr),xr.subVectors(e.a,Zr),yr.subVectors(e.b,Zr),Mr.subVectors(e.c,Zr),Fi.subVectors(yr,xr),Oi.subVectors(Mr,yr),$i.subVectors(xr,Mr);let t=[0,-Fi.z,Fi.y,0,-Oi.z,Oi.y,0,-$i.z,$i.y,Fi.z,0,-Fi.x,Oi.z,0,-Oi.x,$i.z,0,-$i.x,-Fi.y,Fi.x,0,-Oi.y,Oi.x,0,-$i.y,$i.x,0];return!io(t,xr,yr,Mr,Bn)||(t=[1,0,0,0,1,0,0,0,1],!io(t,xr,yr,Mr,Bn))?!1:(zn.crossVectors(Fi,Oi),t=[zn.x,zn.y,zn.z],io(t,xr,yr,Mr,Bn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kt).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kt).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ti[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ti[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ti[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ti[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ti[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ti[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ti[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ti[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ti),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ti=[new X,new X,new X,new X,new X,new X,new X,new X],Kt=new X,kn=new $r,xr=new X,yr=new X,Mr=new X,Fi=new X,Oi=new X,$i=new X,Zr=new X,Bn=new X,zn=new X,Zi=new X;function io(r,e,t,i,n){for(let a=0,s=r.length-3;a<=s;a+=3){Zi.fromArray(r,a);const o=n.x*Math.abs(Zi.x)+n.y*Math.abs(Zi.y)+n.z*Math.abs(Zi.z),c=e.dot(Zi),l=t.dot(Zi),d=i.dot(Zi);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>o)return!1}return!0}const pt=new X,Hn=new Ge;let bd=0;class nt extends Yi{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:bd++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=rd,this.updateRanges=[],this.gpuType=ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,a=this.itemSize;n<a;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Hn.fromBufferAttribute(this,t),Hn.applyMatrix3(e),this.setXY(t,Hn.x,Hn.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix3(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)pt.fromBufferAttribute(this,t),pt.applyMatrix4(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)pt.fromBufferAttribute(this,t),pt.applyNormalMatrix(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)pt.fromBufferAttribute(this,t),pt.transformDirection(e),this.setXYZ(t,pt.x,pt.y,pt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=qr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=It(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=qr(t,this.array)),t}setX(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=qr(t,this.array)),t}setY(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=qr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=qr(t,this.array)),t}setW(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),i=It(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),i=It(i,this.array),n=It(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,a){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),i=It(i,this.array),n=It(n,this.array),a=It(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class Jl extends nt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Kl extends nt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class Qt extends nt{constructor(e,t,i){super(new Float32Array(e),t,i)}}const wd=new $r,Jr=new X,ro=new X;class Gn{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):wd.setFromPoints(e).getCenter(i);let n=0;for(let a=0,s=e.length;a<s;a++)n=Math.max(n,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Jr.subVectors(e,this.center);const t=Jr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(Jr,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ro.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Jr.copy(e.center).add(ro)),this.expandByPoint(Jr.copy(e.center).sub(ro))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let Td=0;const Vt=new ot,no=new Nt,Sr=new X,Ot=new $r,Kr=new $r,yt=new X;class Pt extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Td++}),this.uuid=Xr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(nd(e)?Kl:Jl)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new Ie().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Vt.makeRotationFromQuaternion(e),this.applyMatrix4(Vt),this}rotateX(e){return Vt.makeRotationX(e),this.applyMatrix4(Vt),this}rotateY(e){return Vt.makeRotationY(e),this.applyMatrix4(Vt),this}rotateZ(e){return Vt.makeRotationZ(e),this.applyMatrix4(Vt),this}translate(e,t,i){return Vt.makeTranslation(e,t,i),this.applyMatrix4(Vt),this}scale(e,t,i){return Vt.makeScale(e,t,i),this.applyMatrix4(Vt),this}lookAt(e){return no.lookAt(e),no.updateMatrix(),this.applyMatrix4(no.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Sr).negate(),this.translate(Sr.x,Sr.y,Sr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let n=0,a=e.length;n<a;n++){const s=e[n];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new Qt(i,3))}else{const i=Math.min(e.length,t.count);for(let n=0;n<i;n++){const a=e[n];t.setXYZ(n,a.x,a.y,a.z||0)}e.length>t.count&&Pe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $r);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){const a=t[i];Ot.setFromBufferAttribute(a),this.morphTargetsRelative?(yt.addVectors(this.boundingBox.min,Ot.min),this.boundingBox.expandByPoint(yt),yt.addVectors(this.boundingBox.max,Ot.max),this.boundingBox.expandByPoint(yt)):(this.boundingBox.expandByPoint(Ot.min),this.boundingBox.expandByPoint(Ot.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&Xe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){Xe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){const i=this.boundingSphere.center;if(Ot.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){const o=t[a];Kr.setFromBufferAttribute(o),this.morphTargetsRelative?(yt.addVectors(Ot.min,Kr.min),Ot.expandByPoint(yt),yt.addVectors(Ot.max,Kr.max),Ot.expandByPoint(yt)):(Ot.expandByPoint(Kr.min),Ot.expandByPoint(Kr.max))}Ot.getCenter(i);let n=0;for(let a=0,s=e.count;a<s;a++)yt.fromBufferAttribute(e,a),n=Math.max(n,i.distanceToSquared(yt));if(t)for(let a=0,s=t.length;a<s;a++){const o=t[a],c=this.morphTargetsRelative;for(let l=0,d=o.count;l<d;l++)yt.fromBufferAttribute(o,l),c&&(Sr.fromBufferAttribute(e,l),yt.add(Sr)),n=Math.max(n,i.distanceToSquared(yt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&Xe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){Xe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,n=t.normal,a=t.uv;let s=this.getAttribute("tangent");(s===void 0||s.count!==i.count)&&(s=new nt(new Float32Array(4*i.count),4),this.setAttribute("tangent",s));const o=[],c=[];for(let _=0;_<i.count;_++)o[_]=new X,c[_]=new X;const l=new X,d=new X,u=new X,h=new Ge,p=new Ge,m=new Ge,v=new X,f=new X;function g(_,R,T){l.fromBufferAttribute(i,_),d.fromBufferAttribute(i,R),u.fromBufferAttribute(i,T),h.fromBufferAttribute(a,_),p.fromBufferAttribute(a,R),m.fromBufferAttribute(a,T),d.sub(l),u.sub(l),p.sub(h),m.sub(h);const C=1/(p.x*m.y-m.x*p.y);isFinite(C)&&(v.copy(d).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(C),f.copy(u).multiplyScalar(p.x).addScaledVector(d,-m.x).multiplyScalar(C),o[_].add(v),o[R].add(v),o[T].add(v),c[_].add(f),c[R].add(f),c[T].add(f))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let _=0,R=M.length;_<R;++_){const T=M[_],C=T.start,L=T.count;for(let I=C,D=C+L;I<D;I+=3)g(e.getX(I+0),e.getX(I+1),e.getX(I+2))}const w=new X,x=new X,S=new X,E=new X;function A(_){S.fromBufferAttribute(n,_),E.copy(S);const R=o[_];w.copy(R),w.sub(S.multiplyScalar(S.dot(R))).normalize(),x.crossVectors(E,R);const T=x.dot(c[_])<0?-1:1;s.setXYZW(_,w.x,w.y,w.z,T)}for(let _=0,R=M.length;_<R;++_){const T=M[_],C=T.start,L=T.count;for(let I=C,D=C+L;I<D;I+=3)A(e.getX(I+0)),A(e.getX(I+1)),A(e.getX(I+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new nt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);const n=new X,a=new X,s=new X,o=new X,c=new X,l=new X,d=new X,u=new X;if(e)for(let h=0,p=e.count;h<p;h+=3){const m=e.getX(h+0),v=e.getX(h+1),f=e.getX(h+2);n.fromBufferAttribute(t,m),a.fromBufferAttribute(t,v),s.fromBufferAttribute(t,f),d.subVectors(s,a),u.subVectors(n,a),d.cross(u),o.fromBufferAttribute(i,m),c.fromBufferAttribute(i,v),l.fromBufferAttribute(i,f),o.add(d),c.add(d),l.add(d),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(f,l.x,l.y,l.z)}else for(let h=0,p=t.count;h<p;h+=3)n.fromBufferAttribute(t,h+0),a.fromBufferAttribute(t,h+1),s.fromBufferAttribute(t,h+2),d.subVectors(s,a),u.subVectors(n,a),d.cross(u),i.setXYZ(h+0,d.x,d.y,d.z),i.setXYZ(h+1,d.x,d.y,d.z),i.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)yt.fromBufferAttribute(e,t),yt.normalize(),e.setXYZ(t,yt.x,yt.y,yt.z)}toNonIndexed(){function e(o,c){const l=o.array,d=o.itemSize,u=o.normalized,h=new l.constructor(c.length*d);let p=0,m=0;for(let v=0,f=c.length;v<f;v++){o.isInterleavedBufferAttribute?p=c[v]*o.data.stride+o.offset:p=c[v]*d;for(let g=0;g<d;g++)h[m++]=l[p++]}return new nt(h,d,u)}if(this.index===null)return Pe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Pt,i=this.index.array,n=this.attributes;for(const o in n){const c=n[o],l=e(c,i);t.setAttribute(o,l)}const a=this.morphAttributes;for(const o in a){const c=[],l=a[o];for(let d=0,u=l.length;d<u;d++){const h=l[d],p=e(h,i);c.push(p)}t.morphAttributes[o]=c}t.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let o=0,c=s.length;o<c;o++){const l=s[o];t.addGroup(l.start,l.count,l.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const c=this.parameters;for(const l in c)c[l]!==void 0&&(e[l]=c[l]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const c in i){const l=i[c];e.data.attributes[c]=l.toJSON(e.data)}const n={};let a=!1;for(const c in this.morphAttributes){const l=this.morphAttributes[c],d=[];for(let u=0,h=l.length;u<h;u++){const p=l[u];d.push(p.toJSON(e.data))}d.length>0&&(n[c]=d,a=!0)}a&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const n=e.attributes;for(const l in n){const d=n[l];this.setAttribute(l,d.clone(t))}const a=e.morphAttributes;for(const l in a){const d=[],u=a[l];for(let h=0,p=u.length;h<p;h++)d.push(u[h].clone(t));this.morphAttributes[l]=d}this.morphTargetsRelative=e.morphTargetsRelative;const s=e.groups;for(let l=0,d=s.length;l<d;l++){const u=s[l];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const c=e.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const ao=new X,Ed=new X,Ad=new Ie;class ki{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const n=ao.subVectors(i,t).cross(Ed.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const n=e.delta(ao),a=this.normal.dot(n);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Ad.getNormalMatrix(e),n=this.coplanarPoint(ao).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let Rd=0;class Qr extends Yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Rd++}),this.uuid=Xr(),this.name="",this.type="Material",this.blending=Br,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=gl,this.blendDst=lr,this.blendEquation=Di,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=Hr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Zu,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ns,this.stencilZFail=Ns,this.stencilZPass=Ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Pe(`Material: parameter '${t}' has value of undefined.`);continue}const n=this[t];if(n===void 0){Pe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(a){const s=[];for(const o in a){const c=a[o];delete c.metadata,s.push(c)}return s}if(t){const a=n(e.textures),s=n(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new We().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new ki().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ge().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ge().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const n=t.length;i=new Array(n);for(let a=0;a!==n;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Ei=new X,so=new X,Vn=new X,Wn=new X;class Ql{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ei)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ei.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ei.copy(this.origin).addScaledVector(this.direction,t),Ei.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){so.copy(e).add(t).multiplyScalar(.5),Vn.copy(t).sub(e).normalize(),Wn.copy(this.origin).sub(so);const a=e.distanceTo(t)*.5,s=-this.direction.dot(Vn),o=Wn.dot(this.direction),c=-Wn.dot(Vn),l=Wn.lengthSq(),d=Math.abs(1-s*s);let u,h,p,m;if(d>0)if(u=s*c-o,h=s*o-c,m=a*d,u>=0)if(h>=-m)if(h<=m){const v=1/d;u*=v,h*=v,p=u*(u+s*h+2*o)+h*(s*u+h+2*c)+l}else h=a,u=Math.max(0,-(s*h+o)),p=-u*u+h*(h+2*c)+l;else h=-a,u=Math.max(0,-(s*h+o)),p=-u*u+h*(h+2*c)+l;else h<=-m?(u=Math.max(0,-(-s*a+o)),h=u>0?-a:Math.min(Math.max(-a,-c),a),p=-u*u+h*(h+2*c)+l):h<=m?(u=0,h=Math.min(Math.max(-a,-c),a),p=h*(h+2*c)+l):(u=Math.max(0,-(s*a+o)),h=u>0?a:Math.min(Math.max(-a,-c),a),p=-u*u+h*(h+2*c)+l);else h=s>0?-a:a,u=Math.max(0,-(s*h+o)),p=-u*u+h*(h+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(so).addScaledVector(Vn,h),p}intersectSphere(e,t){if(e.radius<0)return null;Ei.subVectors(e.center,this.origin);const i=Ei.dot(this.direction),n=Ei.dot(Ei)-i*i,a=e.radius*e.radius;if(n>a)return null;const s=Math.sqrt(a-n),o=i-s,c=i+s;return c<0?null:o<0?this.at(c,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,a,s,o,c;const l=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return l>=0?(i=(e.min.x-h.x)*l,n=(e.max.x-h.x)*l):(i=(e.max.x-h.x)*l,n=(e.min.x-h.x)*l),d>=0?(a=(e.min.y-h.y)*d,s=(e.max.y-h.y)*d):(a=(e.max.y-h.y)*d,s=(e.min.y-h.y)*d),i>s||a>n||((a>i||isNaN(i))&&(i=a),(s<n||isNaN(n))&&(n=s),u>=0?(o=(e.min.z-h.z)*u,c=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,c=(e.min.z-h.z)*u),i>c||o>n)||((o>i||i!==i)&&(i=o),(c<n||n!==n)&&(n=c),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,Ei)!==null}intersectTriangle(e,t,i,n,a){const s=this.origin,o=this.direction,c=o.x,l=o.y,d=o.z,u=e.x-s.x,h=e.y-s.y,p=e.z-s.z,m=t.x-s.x,v=t.y-s.y,f=t.z-s.z,g=i.x-s.x,M=i.y-s.y,w=i.z-s.z,x=Math.abs(c),S=Math.abs(l),E=Math.abs(d);let A,_,R,T,C,L,I,D,N,F,U,Z;if(x>=S&&x>=E?(R=c,L=u,N=m,Z=g,c>=0?(A=l,_=d,T=h,C=p,I=v,D=f,F=M,U=w):(A=d,_=l,T=p,C=h,I=f,D=v,F=w,U=M)):S>=E?(R=l,L=h,N=v,Z=M,l>=0?(A=d,_=c,T=p,C=u,I=f,D=m,F=w,U=g):(A=c,_=d,T=u,C=p,I=m,D=f,F=g,U=w)):(R=d,L=p,N=f,Z=w,d>=0?(A=c,_=l,T=u,C=h,I=m,D=v,F=g,U=M):(A=l,_=c,T=h,C=u,I=v,D=m,F=M,U=g)),R===0)return null;const H=A/R,q=_/R,Q=1/R,Me=T-H*L,pe=C-q*L,Ne=I-H*N,ie=D-q*N,oe=F-H*Z,Y=U-q*Z,K=oe*ie-Y*Ne,me=Me*Y-pe*oe,Ce=Ne*pe-ie*Me;if(n){if(K<0||me<0||Ce<0)return null}else if((K<0||me<0||Ce<0)&&(K>0||me>0||Ce>0))return null;const ge=K+me+Ce;if(ge===0)return null;const Ee=Q*(K*L+me*N+Ce*Z);return(ge>0?Ee<0:Ee>0)?null:this.at(Ee/ge,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class ec extends Qr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ir,this.combine=vl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const tc=new ot,Ji=new Ql,Xn=new Gn,ic=new X,qn=new X,jn=new X,Yn=new X,oo=new X,$n=new X,rc=new X,Zn=new X;class ei extends Nt{constructor(e=new Pt,t=new ec){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){const i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,a=i.length;n<a;n++){const s=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=n}}}}getVertexPosition(e,t){const i=this.geometry,n=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(n,e);const o=this.morphTargetInfluences;if(a&&o){$n.set(0,0,0);for(let c=0,l=a.length;c<l;c++){const d=o[c],u=a[c];d!==0&&(oo.fromBufferAttribute(u,e),s?$n.addScaledVector(oo,d):$n.addScaledVector(oo.sub(t),d))}t.add($n)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,n=this.material,a=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Xn.copy(i.boundingSphere),Xn.applyMatrix4(a),Ji.copy(e.ray).recast(e.near),!(Xn.containsPoint(Ji.origin)===!1&&(Ji.intersectSphere(Xn,ic)===null||Ji.origin.distanceToSquared(ic)>(e.far-e.near)**2))&&(tc.copy(a).invert(),Ji.copy(e.ray).applyMatrix4(tc),!(i.boundingBox!==null&&Ji.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ji)))}_computeIntersections(e,t,i){let n;const a=this.geometry,s=this.material,o=a.index,c=a.attributes.position,l=a.attributes.uv,d=a.attributes.uv1,u=a.attributes.normal,h=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(s))for(let m=0,v=h.length;m<v;m++){const f=h[m],g=s[f.materialIndex],M=Math.max(f.start,p.start),w=Math.min(o.count,Math.min(f.start+f.count,p.start+p.count));for(let x=M,S=w;x<S;x+=3){const E=o.getX(x),A=o.getX(x+1),_=o.getX(x+2);n=Jn(this,g,e,i,l,d,u,E,A,_),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=f.materialIndex,t.push(n))}}else{const m=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let f=m,g=v;f<g;f+=3){const M=o.getX(f),w=o.getX(f+1),x=o.getX(f+2);n=Jn(this,s,e,i,l,d,u,M,w,x),n&&(n.faceIndex=Math.floor(f/3),t.push(n))}}else if(c!==void 0)if(Array.isArray(s))for(let m=0,v=h.length;m<v;m++){const f=h[m],g=s[f.materialIndex],M=Math.max(f.start,p.start),w=Math.min(c.count,Math.min(f.start+f.count,p.start+p.count));for(let x=M,S=w;x<S;x+=3){const E=x,A=x+1,_=x+2;n=Jn(this,g,e,i,l,d,u,E,A,_),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=f.materialIndex,t.push(n))}}else{const m=Math.max(0,p.start),v=Math.min(c.count,p.start+p.count);for(let f=m,g=v;f<g;f+=3){const M=f,w=f+1,x=f+2;n=Jn(this,s,e,i,l,d,u,M,w,x),n&&(n.faceIndex=Math.floor(f/3),t.push(n))}}}}function Cd(r,e,t,i,n,a,s,o){let c;if(e.side===Ut?c=i.intersectTriangle(s,a,n,!0,o):c=i.intersectTriangle(n,a,s,e.side===Wi,o),c===null)return null;Zn.copy(o),Zn.applyMatrix4(r.matrixWorld);const l=t.ray.origin.distanceTo(Zn);return l<t.near||l>t.far?null:{distance:l,point:Zn.clone(),object:r}}function Jn(r,e,t,i,n,a,s,o,c,l){r.getVertexPosition(o,qn),r.getVertexPosition(c,jn),r.getVertexPosition(l,Yn);const d=Cd(r,e,t,i,qn,jn,Yn,rc);if(d){const u=new X;ti.getBarycoord(rc,qn,jn,Yn,u),n&&(d.uv=ti.getInterpolatedAttribute(n,o,c,l,u,new Ge)),a&&(d.uv1=ti.getInterpolatedAttribute(a,o,c,l,u,new Ge)),s&&(d.normal=ti.getInterpolatedAttribute(s,o,c,l,u,new X),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const h={a:o,b:c,c:l,normal:new X,materialIndex:0};ti.getNormal(qn,jn,Yn,h.normal),d.face=h,d.barycoord=u}return d}class Ld extends Rt{constructor(e=null,t=1,i=1,n,a,s,o,c,l=bt,d=bt,u,h){super(null,s,o,c,l,d,n,a,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Ki=new Gn,Pd=new Ge(.5,.5),Kn=new X;class nc{constructor(e=new ki,t=new ki,i=new ki,n=new ki,a=new ki,s=new ki){this.planes=[e,t,i,n,a,s]}set(e,t,i,n,a,s){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(a),o[5].copy(s),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ui,i=!1){const n=this.planes,a=e.elements,s=a[0],o=a[1],c=a[2],l=a[3],d=a[4],u=a[5],h=a[6],p=a[7],m=a[8],v=a[9],f=a[10],g=a[11],M=a[12],w=a[13],x=a[14],S=a[15];if(n[0].setComponents(l-s,p-d,g-m,S-M).normalize(),n[1].setComponents(l+s,p+d,g+m,S+M).normalize(),n[2].setComponents(l+o,p+u,g+v,S+w).normalize(),n[3].setComponents(l-o,p-u,g-v,S-w).normalize(),i)n[4].setComponents(c,h,f,x).normalize(),n[5].setComponents(l-c,p-h,g-f,S-x).normalize();else if(n[4].setComponents(l-c,p-h,g-f,S-x).normalize(),t===ui)n[5].setComponents(l+c,p+h,g+f,S+x).normalize();else if(t===Un)n[5].setComponents(c,h,f,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ki.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ki.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ki)}intersectsSprite(e){Ki.center.set(0,0,0);const t=Pd.distanceTo(e.center);return Ki.radius=.7071067811865476+t,Ki.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ki)}intersectsSphere(e){const t=this.planes,i=e.center,n=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const n=t[i];if(Kn.x=n.normal.x>0?e.max.x:e.min.x,Kn.y=n.normal.y>0?e.max.y:e.min.y,Kn.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(Kn)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Dd extends Qr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new We(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Qn=new X,ea=new X,ac=new ot,en=new Ql,ta=new Gn,lo=new X,sc=new X;class Ud extends Nt{constructor(e=new Pt,t=new Dd){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let n=1,a=t.count;n<a;n++)Qn.fromBufferAttribute(t,n-1),ea.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=Qn.distanceTo(ea);e.setAttribute("lineDistance",new Qt(i,1))}else Pe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,n=this.matrixWorld,a=e.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ta.copy(i.boundingSphere),ta.applyMatrix4(n),ta.radius+=a,e.ray.intersectsSphere(ta)===!1)return;ac.copy(n).invert(),en.copy(e.ray).applyMatrix4(ac);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=this.isLineSegments?2:1,d=i.index,u=i.attributes.position;if(d!==null){const h=Math.max(0,s.start),p=Math.min(d.count,s.start+s.count);for(let m=h,v=p-1;m<v;m+=l){const f=d.getX(m),g=d.getX(m+1),M=ia(this,e,en,c,f,g,m);M&&t.push(M)}if(this.isLineLoop){const m=d.getX(p-1),v=d.getX(h),f=ia(this,e,en,c,m,v,p-1);f&&t.push(f)}}else{const h=Math.max(0,s.start),p=Math.min(u.count,s.start+s.count);for(let m=h,v=p-1;m<v;m+=l){const f=ia(this,e,en,c,m,m+1,m);f&&t.push(f)}if(this.isLineLoop){const m=ia(this,e,en,c,p-1,h,p-1);m&&t.push(m)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){const i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,a=i.length;n<a;n++){const s=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=n}}}}}function ia(r,e,t,i,n,a,s){const o=r.geometry.attributes.position;if(Qn.fromBufferAttribute(o,n),ea.fromBufferAttribute(o,a),t.distanceSqToSegment(Qn,ea,lo,sc)>i)return;lo.applyMatrix4(r.matrixWorld);const c=e.ray.origin.distanceTo(lo);if(!(c<e.near||c>e.far))return{distance:c,point:sc.clone().applyMatrix4(r.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:r}}const oc=new X,lc=new X;class Id extends Ud{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let n=0,a=t.count;n<a;n+=2)oc.fromBufferAttribute(t,n),lc.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+oc.distanceTo(lc);e.setAttribute("lineDistance",new Qt(i,1))}else Pe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class cc extends Rt{constructor(e=[],t=Xi,i,n,a,s,o,c,l,d){super(e,t,i,n,a,s,o,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class hc extends Rt{constructor(e,t,i,n,a,s,o,c,l){super(e,t,i,n,a,s,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}}class tn extends Rt{constructor(e,t,i=li,n,a,s,o=bt,c=bt,l,d=yi,u=1){if(d!==yi&&d!==qi)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:u};super(h,n,a,s,o,c,d,i,l),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Vs(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Nd extends tn{constructor(e,t=li,i=Xi,n,a,s=bt,o=bt,c,l=yi){const d={width:e,height:e,depth:1},u=[d,d,d,d,d,d];super(e,e,t,i,n,a,s,o,c,l),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class uc extends Rt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class on extends Pt{constructor(e=1,t=1,i=1,n=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:a,depthSegments:s};const o=this;n=Math.floor(n),a=Math.floor(a),s=Math.floor(s);const c=[],l=[],d=[],u=[];let h=0,p=0;m("z","y","x",-1,-1,i,t,e,s,a,0),m("z","y","x",1,-1,i,t,-e,s,a,1),m("x","z","y",1,1,e,i,t,n,s,2),m("x","z","y",1,-1,e,i,-t,n,s,3),m("x","y","z",1,-1,e,t,i,n,a,4),m("x","y","z",-1,-1,e,t,-i,n,a,5),this.setIndex(c),this.setAttribute("position",new Qt(l,3)),this.setAttribute("normal",new Qt(d,3)),this.setAttribute("uv",new Qt(u,2));function m(v,f,g,M,w,x,S,E,A,_,R){const T=x/A,C=S/_,L=x/2,I=S/2,D=E/2,N=A+1,F=_+1;let U=0,Z=0;const H=new X;for(let q=0;q<F;q++){const Q=q*C-I;for(let Me=0;Me<N;Me++){const pe=Me*T-L;H[v]=pe*M,H[f]=Q*w,H[g]=D,l.push(H.x,H.y,H.z),H[v]=0,H[f]=0,H[g]=E>0?1:-1,d.push(H.x,H.y,H.z),u.push(Me/A),u.push(1-q/_),U+=1}}for(let q=0;q<_;q++)for(let Q=0;Q<A;Q++){const Me=h+Q+N*q,pe=h+Q+N*(q+1),Ne=h+(Q+1)+N*(q+1),ie=h+(Q+1)+N*q;c.push(Me,pe,ie),c.push(pe,Ne,ie),Z+=6}o.addGroup(p,Z,R),p+=Z,h+=U}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new on(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class va extends Pt{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};const a=e/2,s=t/2,o=Math.floor(i),c=Math.floor(n),l=o+1,d=c+1,u=e/o,h=t/c,p=[],m=[],v=[],f=[];for(let g=0;g<d;g++){const M=g*h-s;for(let w=0;w<l;w++){const x=w*u-a;m.push(x,-M,0),v.push(0,0,1),f.push(w/o),f.push(1-g/c)}}for(let g=0;g<c;g++)for(let M=0;M<o;M++){const w=M+l*g,x=M+l*(g+1),S=M+1+l*(g+1),E=M+1+l*g;p.push(w,x,E),p.push(x,S,E)}this.setIndex(p),this.setAttribute("position",new Qt(m,3)),this.setAttribute("normal",new Qt(v,3)),this.setAttribute("uv",new Qt(f,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new va(e.width,e.height,e.widthSegments,e.heightSegments)}}function br(r){const e={};for(const t in r){e[t]={};for(const i in r[t]){const n=r[t][i];if(dc(n))n.isRenderTargetTexture?(Pe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone();else if(Array.isArray(n))if(dc(n[0])){const a=[];for(let s=0,o=n.length;s<o;s++)a[s]=n[s].clone();e[t][i]=a}else e[t][i]=n.slice();else e[t][i]=n}}return e}function Lt(r){const e={};for(let t=0;t<r.length;t++){const i=br(r[t]);for(const n in i)e[n]=i[n]}return e}function dc(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function Fd(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function pc(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:He.workingColorSpace}const Od={clone:br,merge:Lt};var kd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Bd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class di extends Qr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=kd,this.fragmentShader=Bd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=br(e.uniforms),this.uniformsGroups=Fd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const n in this.uniforms){const a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new We().setHex(n.value);break;case"v2":this.uniforms[i].value=new Ge().fromArray(n.value);break;case"v3":this.uniforms[i].value=new X().fromArray(n.value);break;case"v4":this.uniforms[i].value=new it().fromArray(n.value);break;case"m3":this.uniforms[i].value=new Ie().fromArray(n.value);break;case"m4":this.uniforms[i].value=new ot().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class co extends di{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class zd extends Qr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=qu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Hd extends Qr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const ra=new X,na=new ur,pi=new X;class fc extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ot,this.projectionMatrix=new ot,this.projectionMatrixInverse=new ot,this.coordinateSystem=ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(ra,na,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ra,na,pi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(ra,na,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(ra,na,pi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Bi=new X,mc=new Ge,gc=new Ge;class Wt extends fc{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Bs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(ks*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Bs*2*Math.atan(Math.tan(ks*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Bi.x,Bi.y).multiplyScalar(-e/Bi.z)}getViewSize(e,t){return this.getViewBounds(e,mc,gc),t.subVectors(gc,mc)}setViewOffset(e,t,i,n,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(ks*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,a=-.5*n;const s=this.view;if(this.view!==null&&this.view.enabled){const c=s.fullWidth,l=s.fullHeight;a+=s.offsetX*n/c,t-=s.offsetY*i/l,n*=s.width/c,i*=s.height/l}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class vc extends fc{constructor(e=-1,t=1,i=1,n=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let a=i-e,s=i+e,o=n+t,c=n-t;if(this.view!==null&&this.view.enabled){const l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=l*this.view.offsetX,s=a+l*this.view.width,o-=d*this.view.offsetY,c=o-d*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,c,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const wr=-90,Tr=1;class Gd extends Nt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Wt(wr,Tr,e,t);n.layers=this.layers,this.add(n);const a=new Wt(wr,Tr,e,t);a.layers=this.layers,this.add(a);const s=new Wt(wr,Tr,e,t);s.layers=this.layers,this.add(s);const o=new Wt(wr,Tr,e,t);o.layers=this.layers,this.add(o);const c=new Wt(wr,Tr,e,t);c.layers=this.layers,this.add(c);const l=new Wt(wr,Tr,e,t);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,n,a,s,o,c]=t;for(const l of t)this.remove(l);if(e===ui)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(e===Un)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const l of t)this.add(l),l.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,s,o,c,l,d]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let f=!1;e.isWebGLRenderer===!0?f=e.state.buffers.depth.getReversed():f=e.reversedDepthBuffer,e.setRenderTarget(i,0,n),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,n),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,2,n),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,n),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),e.setRenderTarget(i,4,n),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,n),f&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(u,h,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class Vd extends Wt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class vh{static{vh.prototype.isMatrix2=!0}constructor(e,t,i,n){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,n){const a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=n,this}}function _c(r,e,t,i){const n=Wd(i);switch(t){case Ll:return r*e;case Dl:return r*e/n.components*n.byteLength;case is:return r*e/n.components*n.byteLength;case ji:return r*e*2/n.components*n.byteLength;case rs:return r*e*2/n.components*n.byteLength;case Pl:return r*e*3/n.components*n.byteLength;case Yt:return r*e*4/n.components*n.byteLength;case ns:return r*e*4/n.components*n.byteLength;case Tn:case En:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case An:case Rn:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case ss:case ls:return Math.max(r,16)*Math.max(e,8)/4;case as:case os:return Math.max(r,8)*Math.max(e,8)/2;case cs:case hs:case ds:case ps:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case us:case Cn:case fs:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case ms:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case gs:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case vs:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case _s:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case xs:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case ys:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Ms:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Ss:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case bs:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case ws:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case Ts:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Es:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case As:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Rs:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Cs:case Ls:case Ps:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Ds:case Us:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Ln:case Is:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Wd(r){switch(r){case Ht:case El:return{byteLength:1,components:1};case Gr:case Al:case hi:return{byteLength:2,components:1};case es:case ts:return{byteLength:2,components:4};case li:case Qa:case ci:return{byteLength:4,components:1};case Rl:case Cl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ba}})),typeof window<"u"&&(window.__THREE__?Pe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ba);function xc(){let r=null,e=!1,t=null,i=null;function n(a,s){i=r.requestAnimationFrame(n),t(a,s)}return{start:function(){e!==!0&&t!==null&&r!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){r=a}}}function Xd(r){const e=new WeakMap;function t(o,c){const l=o.array,d=o.usage,u=l.byteLength,h=r.createBuffer();r.bindBuffer(c,h),r.bufferData(c,l,d),o.onUploadCallback();let p;if(l instanceof Float32Array)p=r.FLOAT;else if(typeof Float16Array<"u"&&l instanceof Float16Array)p=r.HALF_FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=r.HALF_FLOAT:p=r.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=r.SHORT;else if(l instanceof Uint32Array)p=r.UNSIGNED_INT;else if(l instanceof Int32Array)p=r.INT;else if(l instanceof Int8Array)p=r.BYTE;else if(l instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){const d=c.array,u=c.updateRanges;if(r.bindBuffer(l,o),u.length===0)r.bufferSubData(l,0,d);else{u.sort((p,m)=>p.start-m.start);let h=0;for(let p=1;p<u.length;p++){const m=u[h],v=u[p];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++h,u[h]=v)}u.length=h+1;for(let p=0,m=u.length;p<m;p++){const v=u[p];r.bufferSubData(l,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}c.clearUpdateRanges()}c.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const c=e.get(o);c&&(r.deleteBuffer(c.buffer),e.delete(o))}function s(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const l=e.get(o);if(l===void 0)e.set(o,t(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:n,remove:a,update:s}}var qd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,jd=`#ifdef USE_ALPHAHASH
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
#endif`,Yd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,$d=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Zd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Jd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kd=`#ifdef USE_AOMAP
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
#endif`,Qd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ep=`#ifdef USE_BATCHING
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
#endif`,tp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ip=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,np=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ap=`#ifdef USE_IRIDESCENCE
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
#endif`,sp=`#ifdef USE_BUMPMAP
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
#endif`,op=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,lp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,cp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,up=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,dp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,pp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,fp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,mp=`#define PI 3.141592653589793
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
} // validated`,gp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,vp=`vec3 transformedNormal = objectNormal;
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
#endif`,_p=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,xp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,yp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sp="gl_FragColor = linearToOutputTexel( gl_FragColor );",bp=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,wp=`#ifdef USE_ENVMAP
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
#endif`,Ep=`#ifdef USE_ENVMAP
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
#endif`,Ap=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rp=`#ifdef USE_ENVMAP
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
#endif`,Cp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Lp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Pp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Dp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Up=`#ifdef USE_GRADIENTMAP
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
}`,Ip=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Np=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Fp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Op=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,kp=`#ifdef USE_ENVMAP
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
#endif`,Bp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Hp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Gp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Vp=`PhysicalMaterial material;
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
#endif`,Wp=`uniform sampler2D dfgLUT;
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
}`,Xp=`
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
#endif`,qp=`#if defined( RE_IndirectDiffuse )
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
#endif`,jp=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Yp=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,$p=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Zp=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Jp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Kp=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,ef=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,rf=`#if defined( USE_POINTS_UV )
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
#endif`,nf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,af=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,sf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,of=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,lf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cf=`#ifdef USE_MORPHTARGETS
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
#endif`,hf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,uf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,df=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,pf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ff=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,mf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,gf=`#ifdef USE_NORMALMAP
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
#endif`,vf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_f=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Mf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,bf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Tf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Ef=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Af=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Rf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Cf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Lf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Pf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Df=`float getShadowMask() {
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
}`,Uf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,If=`#ifdef USE_SKINNING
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
#endif`,Nf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ff=`#ifdef USE_SKINNING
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
#endif`,Of=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,kf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,zf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Hf=`#ifdef USE_TRANSMISSION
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
#endif`,Gf=`#ifdef USE_TRANSMISSION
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
#endif`,Vf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Xf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const jf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yf=`uniform sampler2D t2D;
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
}`,$f=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Zf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Jf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Qf=`#include <common>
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
}`,em=`#if DEPTH_PACKING == 3200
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
}`,tm=`#define DISTANCE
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
}`,im=`#define DISTANCE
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
}`,rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,nm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,am=`uniform float scale;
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
}`,sm=`uniform vec3 diffuse;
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
}`,om=`#include <common>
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
}`,lm=`uniform vec3 diffuse;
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
}`,cm=`#define LAMBERT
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
}`,hm=`#define LAMBERT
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
}`,um=`#define MATCAP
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
}`,dm=`#define MATCAP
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
}`,pm=`#define NORMAL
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
}`,fm=`#define NORMAL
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
}`,mm=`#define PHONG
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
}`,gm=`#define PHONG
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
}`,vm=`#define STANDARD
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
}`,_m=`#define STANDARD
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
}`,xm=`#define TOON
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
}`,ym=`#define TOON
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
}`,Mm=`uniform float size;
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
}`,Sm=`uniform vec3 diffuse;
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
}`,bm=`#include <common>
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
}`,wm=`uniform vec3 color;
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
}`,Em=`uniform vec3 diffuse;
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
}`,ke={alphahash_fragment:qd,alphahash_pars_fragment:jd,alphamap_fragment:Yd,alphamap_pars_fragment:$d,alphatest_fragment:Zd,alphatest_pars_fragment:Jd,aomap_fragment:Kd,aomap_pars_fragment:Qd,batching_pars_vertex:ep,batching_vertex:tp,begin_vertex:ip,beginnormal_vertex:rp,bsdfs:np,iridescence_fragment:ap,bumpmap_pars_fragment:sp,clipping_planes_fragment:op,clipping_planes_pars_fragment:lp,clipping_planes_pars_vertex:cp,clipping_planes_vertex:hp,color_fragment:up,color_pars_fragment:dp,color_pars_vertex:pp,color_vertex:fp,common:mp,cube_uv_reflection_fragment:gp,defaultnormal_vertex:vp,displacementmap_pars_vertex:_p,displacementmap_vertex:xp,emissivemap_fragment:yp,emissivemap_pars_fragment:Mp,colorspace_fragment:Sp,colorspace_pars_fragment:bp,envmap_fragment:wp,envmap_common_pars_fragment:Tp,envmap_pars_fragment:Ep,envmap_pars_vertex:Ap,envmap_physical_pars_fragment:kp,envmap_vertex:Rp,fog_vertex:Cp,fog_pars_vertex:Lp,fog_fragment:Pp,fog_pars_fragment:Dp,gradientmap_pars_fragment:Up,lightmap_pars_fragment:Ip,lights_lambert_fragment:Np,lights_lambert_pars_fragment:Fp,lights_pars_begin:Op,lights_toon_fragment:Bp,lights_toon_pars_fragment:zp,lights_phong_fragment:Hp,lights_phong_pars_fragment:Gp,lights_physical_fragment:Vp,lights_physical_pars_fragment:Wp,lights_fragment_begin:Xp,lights_fragment_maps:qp,lights_fragment_end:jp,lightprobes_pars_fragment:Yp,logdepthbuf_fragment:$p,logdepthbuf_pars_fragment:Zp,logdepthbuf_pars_vertex:Jp,logdepthbuf_vertex:Kp,map_fragment:Qp,map_pars_fragment:ef,map_particle_fragment:tf,map_particle_pars_fragment:rf,metalnessmap_fragment:nf,metalnessmap_pars_fragment:af,morphinstance_vertex:sf,morphcolor_vertex:of,morphnormal_vertex:lf,morphtarget_pars_vertex:cf,morphtarget_vertex:hf,normal_fragment_begin:uf,normal_fragment_maps:df,normal_pars_fragment:pf,normal_pars_vertex:ff,normal_vertex:mf,normalmap_pars_fragment:gf,clearcoat_normal_fragment_begin:vf,clearcoat_normal_fragment_maps:_f,clearcoat_pars_fragment:xf,iridescence_pars_fragment:yf,opaque_fragment:Mf,packing:Sf,premultiplied_alpha_fragment:bf,project_vertex:wf,dithering_fragment:Tf,dithering_pars_fragment:Ef,roughnessmap_fragment:Af,roughnessmap_pars_fragment:Rf,shadowmap_pars_fragment:Cf,shadowmap_pars_vertex:Lf,shadowmap_vertex:Pf,shadowmask_pars_fragment:Df,skinbase_vertex:Uf,skinning_pars_vertex:If,skinning_vertex:Nf,skinnormal_vertex:Ff,specularmap_fragment:Of,specularmap_pars_fragment:kf,tonemapping_fragment:Bf,tonemapping_pars_fragment:zf,transmission_fragment:Hf,transmission_pars_fragment:Gf,uv_pars_fragment:Vf,uv_pars_vertex:Wf,uv_vertex:Xf,worldpos_vertex:qf,background_vert:jf,background_frag:Yf,backgroundCube_vert:$f,backgroundCube_frag:Zf,cube_vert:Jf,cube_frag:Kf,depth_vert:Qf,depth_frag:em,distance_vert:tm,distance_frag:im,equirect_vert:rm,equirect_frag:nm,linedashed_vert:am,linedashed_frag:sm,meshbasic_vert:om,meshbasic_frag:lm,meshlambert_vert:cm,meshlambert_frag:hm,meshmatcap_vert:um,meshmatcap_frag:dm,meshnormal_vert:pm,meshnormal_frag:fm,meshphong_vert:mm,meshphong_frag:gm,meshphysical_vert:vm,meshphysical_frag:_m,meshtoon_vert:xm,meshtoon_frag:ym,points_vert:Mm,points_frag:Sm,shadow_vert:bm,shadow_frag:wm,sprite_vert:Tm,sprite_frag:Em},ue={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ie}},envmap:{envMap:{value:null},envMapRotation:{value:new Ie},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ie},normalScale:{value:new Ge(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new X},probesMax:{value:new X},probesResolution:{value:new X}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0},uvTransform:{value:new Ie}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new Ge(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ie},alphaMap:{value:null},alphaMapTransform:{value:new Ie},alphaTest:{value:0}}},fi={basic:{uniforms:Lt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:ke.meshbasic_vert,fragmentShader:ke.meshbasic_frag},lambert:{uniforms:Lt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new We(0)},envMapIntensity:{value:1}}]),vertexShader:ke.meshlambert_vert,fragmentShader:ke.meshlambert_frag},phong:{uniforms:Lt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ke.meshphong_vert,fragmentShader:ke.meshphong_frag},standard:{uniforms:Lt([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag},toon:{uniforms:Lt([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new We(0)}}]),vertexShader:ke.meshtoon_vert,fragmentShader:ke.meshtoon_frag},matcap:{uniforms:Lt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:ke.meshmatcap_vert,fragmentShader:ke.meshmatcap_frag},points:{uniforms:Lt([ue.points,ue.fog]),vertexShader:ke.points_vert,fragmentShader:ke.points_frag},dashed:{uniforms:Lt([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ke.linedashed_vert,fragmentShader:ke.linedashed_frag},depth:{uniforms:Lt([ue.common,ue.displacementmap]),vertexShader:ke.depth_vert,fragmentShader:ke.depth_frag},normal:{uniforms:Lt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:ke.meshnormal_vert,fragmentShader:ke.meshnormal_frag},sprite:{uniforms:Lt([ue.sprite,ue.fog]),vertexShader:ke.sprite_vert,fragmentShader:ke.sprite_frag},background:{uniforms:{uvTransform:{value:new Ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ke.background_vert,fragmentShader:ke.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ie}},vertexShader:ke.backgroundCube_vert,fragmentShader:ke.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ke.cube_vert,fragmentShader:ke.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ke.equirect_vert,fragmentShader:ke.equirect_frag},distance:{uniforms:Lt([ue.common,ue.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ke.distance_vert,fragmentShader:ke.distance_frag},shadow:{uniforms:Lt([ue.lights,ue.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:ke.shadow_vert,fragmentShader:ke.shadow_frag}};fi.physical={uniforms:Lt([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ie},clearcoatNormalScale:{value:new Ge(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ie},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ie},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ie},transmissionSamplerSize:{value:new Ge},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ie},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ie},anisotropyVector:{value:new Ge},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ie}}]),vertexShader:ke.meshphysical_vert,fragmentShader:ke.meshphysical_frag};const aa={r:0,b:0,g:0},Am=new ot,yc=new Ie;yc.set(-1,0,0,0,1,0,0,0,1);function Rm(r,e,t,i,n,a){const s=new We(0);let o=n===!0?0:1,c,l,d=null,u=0,h=null;function p(M){let w=M.isScene===!0?M.background:null;if(w&&w.isTexture){const x=M.backgroundBlurriness>0;w=e.get(w,x)}return w}function m(M){let w=!1;const x=p(M);x===null?f(s,o):x&&x.isColor&&(f(x,1),w=!0);const S=r.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(r.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function v(M,w){const x=p(w);x&&(x.isCubeTexture||x.mapping===bn)?(l===void 0&&(l=new ei(new on(1,1,1),new di({name:"BackgroundCubeMaterial",uniforms:br(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:Ut,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),l.geometry.deleteAttribute("uv"),l.onBeforeRender=function(S,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(l)),l.material.uniforms.envMap.value=x,l.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Am.makeRotationFromEuler(w.backgroundRotation)).transpose(),x.isCubeTexture&&x.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(yc),l.material.toneMapped=He.getTransfer(x.colorSpace)!==$e,(d!==x||u!==x.version||h!==r.toneMapping)&&(l.material.needsUpdate=!0,d=x,u=x.version,h=r.toneMapping),l.layers.enableAll(),M.unshift(l,l.geometry,l.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new ei(new va(2,2),new di({name:"BackgroundMaterial",uniforms:br(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.toneMapped=He.getTransfer(x.colorSpace)!==$e,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||u!==x.version||h!==r.toneMapping)&&(c.material.needsUpdate=!0,d=x,u=x.version,h=r.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function f(M,w){M.getRGB(aa,pc(r)),t.buffers.color.setClear(aa.r,aa.g,aa.b,w,a)}function g(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return s},setClearColor:function(M,w=1){s.set(M),o=w,f(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(M){o=M,f(s,o)},render:m,addToRenderList:v,dispose:g}}function Cm(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=h(null);let a=n,s=!1;function o(C,L,I,D,N){let F=!1;const U=u(C,D,I,L);a!==U&&(a=U,l(a.object)),F=p(C,D,I,N),F&&m(C,D,I,N),N!==null&&e.update(N,r.ELEMENT_ARRAY_BUFFER),(F||s)&&(s=!1,x(C,L,I,D),N!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(N).buffer))}function c(){return r.createVertexArray()}function l(C){return r.bindVertexArray(C)}function d(C){return r.deleteVertexArray(C)}function u(C,L,I,D){const N=D.wireframe===!0;let F=i[L.id];F===void 0&&(F={},i[L.id]=F);const U=C.isInstancedMesh===!0?C.id:0;let Z=F[U];Z===void 0&&(Z={},F[U]=Z);let H=Z[I.id];H===void 0&&(H={},Z[I.id]=H);let q=H[N];return q===void 0&&(q=h(c()),H[N]=q),q}function h(C){const L=[],I=[],D=[];for(let N=0;N<t;N++)L[N]=0,I[N]=0,D[N]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:I,attributeDivisors:D,object:C,attributes:{},index:null}}function p(C,L,I,D){const N=a.attributes,F=L.attributes;let U=0;const Z=I.getAttributes();for(const H in Z)if(Z[H].location>=0){const q=N[H];let Q=F[H];if(Q===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(Q=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(Q=C.instanceColor)),q===void 0||q.attribute!==Q||Q&&q.data!==Q.data)return!0;U++}return a.attributesNum!==U||a.index!==D}function m(C,L,I,D){const N={},F=L.attributes;let U=0;const Z=I.getAttributes();for(const H in Z)if(Z[H].location>=0){let q=F[H];q===void 0&&(H==="instanceMatrix"&&C.instanceMatrix&&(q=C.instanceMatrix),H==="instanceColor"&&C.instanceColor&&(q=C.instanceColor));const Q={};Q.attribute=q,q&&q.data&&(Q.data=q.data),N[H]=Q,U++}a.attributes=N,a.attributesNum=U,a.index=D}function v(){const C=a.newAttributes;for(let L=0,I=C.length;L<I;L++)C[L]=0}function f(C){g(C,0)}function g(C,L){const I=a.newAttributes,D=a.enabledAttributes,N=a.attributeDivisors;I[C]=1,D[C]===0&&(r.enableVertexAttribArray(C),D[C]=1),N[C]!==L&&(r.vertexAttribDivisor(C,L),N[C]=L)}function M(){const C=a.newAttributes,L=a.enabledAttributes;for(let I=0,D=L.length;I<D;I++)L[I]!==C[I]&&(r.disableVertexAttribArray(I),L[I]=0)}function w(C,L,I,D,N,F,U){U===!0?r.vertexAttribIPointer(C,L,I,N,F):r.vertexAttribPointer(C,L,I,D,N,F)}function x(C,L,I,D){v();const N=D.attributes,F=I.getAttributes(),U=L.defaultAttributeValues;for(const Z in F){const H=F[Z];if(H.location>=0){let q=N[Z];if(q===void 0&&(Z==="instanceMatrix"&&C.instanceMatrix&&(q=C.instanceMatrix),Z==="instanceColor"&&C.instanceColor&&(q=C.instanceColor)),q!==void 0){const Q=q.normalized,Me=q.itemSize,pe=e.get(q);if(pe===void 0)continue;const Ne=pe.buffer,ie=pe.type,oe=pe.bytesPerElement,Y=ie===r.INT||ie===r.UNSIGNED_INT||q.gpuType===Qa;if(q.isInterleavedBufferAttribute){const K=q.data,me=K.stride,Ce=q.offset;if(K.isInstancedInterleavedBuffer){for(let ge=0;ge<H.locationSize;ge++)g(H.location+ge,K.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let ge=0;ge<H.locationSize;ge++)f(H.location+ge);r.bindBuffer(r.ARRAY_BUFFER,Ne);for(let ge=0;ge<H.locationSize;ge++)w(H.location+ge,Me/H.locationSize,ie,Q,me*oe,(Ce+Me/H.locationSize*ge)*oe,Y)}else{if(q.isInstancedBufferAttribute){for(let K=0;K<H.locationSize;K++)g(H.location+K,q.meshPerAttribute);C.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let K=0;K<H.locationSize;K++)f(H.location+K);r.bindBuffer(r.ARRAY_BUFFER,Ne);for(let K=0;K<H.locationSize;K++)w(H.location+K,Me/H.locationSize,ie,Q,Me*oe,Me/H.locationSize*K*oe,Y)}}else if(U!==void 0){const Q=U[Z];if(Q!==void 0)switch(Q.length){case 2:r.vertexAttrib2fv(H.location,Q);break;case 3:r.vertexAttrib3fv(H.location,Q);break;case 4:r.vertexAttrib4fv(H.location,Q);break;default:r.vertexAttrib1fv(H.location,Q)}}}}M()}function S(){R();for(const C in i){const L=i[C];for(const I in L){const D=L[I];for(const N in D){const F=D[N];for(const U in F)d(F[U].object),delete F[U];delete D[N]}}delete i[C]}}function E(C){if(i[C.id]===void 0)return;const L=i[C.id];for(const I in L){const D=L[I];for(const N in D){const F=D[N];for(const U in F)d(F[U].object),delete F[U];delete D[N]}}delete i[C.id]}function A(C){for(const L in i){const I=i[L];for(const D in I){const N=I[D];if(N[C.id]===void 0)continue;const F=N[C.id];for(const U in F)d(F[U].object),delete F[U];delete N[C.id]}}}function _(C){for(const L in i){const I=i[L],D=C.isInstancedMesh===!0?C.id:0,N=I[D];if(N!==void 0){for(const F in N){const U=N[F];for(const Z in U)d(U[Z].object),delete U[Z];delete N[F]}delete I[D],Object.keys(I).length===0&&delete i[L]}}}function R(){T(),s=!0,a!==n&&(a=n,l(a.object))}function T(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:R,resetDefaultState:T,dispose:S,releaseStatesOfGeometry:E,releaseStatesOfObject:_,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:f,disableUnusedAttributes:M}}function Lm(r,e,t){let i;function n(c){i=c}function a(c,l){r.drawArrays(i,c,l),t.update(l,i,1)}function s(c,l,d){d!==0&&(r.drawArraysInstanced(i,c,l,d),t.update(l,i,d))}function o(c,l,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,l,0,d);let u=0;for(let h=0;h<d;h++)u+=l[h];t.update(u,i,1)}this.setMode=n,this.render=a,this.renderInstances=s,this.renderMultiDraw=o}function Pm(r,e,t,i){let n;function a(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(A){return!(A!==Yt&&i.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const _=A===hi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Ht&&A!==ci&&!_&&i.convert(A)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function c(A){if(A==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=t.precision!==void 0?t.precision:"highp";const d=c(l);d!==l&&(Pe("WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);const u=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&h===!1&&Pe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const p=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_TEXTURE_SIZE),f=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),g=r.getParameter(r.MAX_VERTEX_ATTRIBS),M=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),w=r.getParameter(r.MAX_VARYING_VECTORS),x=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),S=r.getParameter(r.MAX_SAMPLES),E=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:s,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:f,maxAttributes:g,maxVertexUniforms:M,maxVaryings:w,maxFragmentUniforms:x,maxSamples:S,samples:E}}function Dm(r){const e=this;let t=null,i=0,n=!1,a=!1;const s=new ki,o=new Ie,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const p=u.length!==0||h||i!==0||n;return n=h,i=u.length,p},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,h){t=d(u,h,0)},this.setState=function(u,h,p){const m=u.clippingPlanes,v=u.clipIntersection,f=u.clipShadows,g=r.get(u);if(!n||m===null||m.length===0||a&&!f)a?d(null):l();else{const M=a?0:i,w=M*4;let x=g.clippingState||null;c.value=x,x=d(m,h,w,p);for(let S=0;S!==w;++S)x[S]=t[S];g.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function l(){c.value!==t&&(c.value=t,c.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(u,h,p,m){const v=u!==null?u.length:0;let f=null;if(v!==0){if(f=c.value,m!==!0||f===null){const g=p+v*4,M=h.matrixWorldInverse;o.getNormalMatrix(M),(f===null||f.length<g)&&(f=new Float32Array(g));for(let w=0,x=p;w!==v;++w,x+=4)s.copy(u[w]).applyMatrix4(M,o),s.normal.toArray(f,x),f[x+3]=s.constant}c.value=f,c.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,f}}const Er=4,Um=6,Im=20,Nm=256,rn=new vc,Mc=new We;let ho=null,uo=0,po=0,fo=!1;const Fm=new X,Qi=new X;class Sc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,n=100,a={}){const{size:s=256,position:o=Fm}=a;ho=this._renderer.getRenderTarget(),uo=this._renderer.getActiveCubeFace(),po=this._renderer.getActiveMipmapLevel(),fo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);const c=this._allocateTargets();return c.depthBuffer=!0,this._sceneToCubeUV(e,i,n,c,o),t>0&&this._blur(c,0,0,t),this._applyPMREM(c),this._cleanup(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Tc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=wc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(ho,uo,po),this._renderer.xr.enabled=fo,e.scissorTest=!1,Ar(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Xi||e.mapping===cr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ho=this._renderer.getRenderTarget(),uo=this._renderer.getActiveCubeFace(),po=this._renderer.getActiveMipmapLevel(),fo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:xt,minFilter:xt,generateMipmaps:!1,type:hi,format:Yt,colorSpace:Wr,depthBuffer:!1},n=bc(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bc(e,t,i);const{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Om(a)),this._blurMaterial=Bm(a,e,t),this._ggxMaterial=km(a,e,t)}return n}_compileMaterial(e){const t=new ei(new Pt,e);this._renderer.compile(t,rn)}_sceneToCubeUV(e,t,i,n,a){const s=new Wt(90,1,t,i),o=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],l=this._renderer,d=l.autoClear,u=l.toneMapping;l.getClearColor(Mc),l.toneMapping=oi,l.autoClear=!1,l.state.buffers.depth.getReversed()&&(l.setRenderTarget(n),l.clearDepth(),l.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new ei(new on,new ec({name:"PMREM.Background",side:Ut,depthWrite:!1,depthTest:!1})));const h=this._backgroundBox,p=h.material;let m=!1;const v=e.background;v?v.isColor&&(p.color.copy(v),e.background=null,m=!0):(p.color.copy(Mc),m=!0);for(let f=0;f<6;f++){const g=f%3;g===0?(s.up.set(0,o[f],0),s.position.set(a.x,a.y,a.z),s.lookAt(a.x+c[f],a.y,a.z)):g===1?(s.up.set(0,0,o[f]),s.position.set(a.x,a.y,a.z),s.lookAt(a.x,a.y+c[f],a.z)):(s.up.set(0,o[f],0),s.position.set(a.x,a.y,a.z),s.lookAt(a.x,a.y,a.z+c[f]));const M=this._cubeSize;Ar(n,g*M,f>2?M:0,M,M),l.setRenderTarget(n),m&&l.render(h,s),l.render(e,s)}l.toneMapping=u,l.autoClear=d,e.background=v}_textureToCubeUV(e,t){const i=this._renderer,n=e.mapping===Xi||e.mapping===cr;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Tc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=wc());const a=n?this._cubemapMaterial:this._equirectMaterial,s=this._lodMeshes[0];s.material=a;const o=a.uniforms;o.envMap.value=e;const c=this._cubeSize;Ar(t,0,0,3*c,2*c),i.setRenderTarget(t),i.render(s,rn)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const n=this._lodMeshes.length;for(let a=1;a<n;a++)this._applyGGXFilter(e,a-1,a);t.autoClear=i}_applyGGXFilter(e,t,i){const n=this._renderer,a=this._pingPongRenderTarget,s=this._ggxMaterial,o=this._lodMeshes[i];o.material=s;const c=s.uniforms,l=i/(this._lodMeshes.length-1),d=t/(this._lodMeshes.length-1),u=Math.sqrt(l*l-d*d),h=l*1.25,p=u*h,{_lodMax:m}=this,v=this._sizeLods[i],f=3*v*(i>m-Er?i-m+Er:0),g=4*(this._cubeSize-v);c.envMap.value=e.texture,c.roughness.value=p,c.mipInt.value=m-t,Ar(a,f,g,3*v,2*v),n.setRenderTarget(a),n.render(o,rn),c.envMap.value=a.texture,c.roughness.value=0,c.mipInt.value=m-i,Ar(e,f,g,3*v,2*v),n.setRenderTarget(e),n.render(o,rn)}_blur(e,t,i,n){const a=this._pingPongRenderTarget,s=Math.min(n,Math.PI)/Math.SQRT2;this._blurPass(e,a,t,i,s),this._blurPass(a,e,i,i,s)}_blurPass(e,t,i,n,a){const s=this._renderer,o=this._blurMaterial,c=this._lodMeshes[n];c.material=o;const l=o.uniforms;l.envMap.value=e.texture,l.sigma.value=a,l.mipInt.value=this._lodMax-i;const d=this._sizeLods[n],u=3*d*(n>this._lodMax-Er?n-this._lodMax+Er:0),h=4*(this._cubeSize-d);Ar(t,u,h,3*d,2*d),s.setRenderTarget(t),s.render(c,rn)}}function Om(r){const e=[],t=[];let i=r;const n=r-Er+1+Um;for(let a=0;a<n;a++){const s=Math.pow(2,i);e.push(s);const o=1/(s-2),c=-o,l=1+o,d=[c,c,l,c,l,l,c,c,l,l,c,l],u=6,h=6,p=3,m=new Float32Array(p*h*u),v=new Float32Array(p*h*u);for(let g=0;g<u;g++){const M=g%3*2/3-1,w=g>2?0:-1,x=[M,w,0,M+2/3,w,0,M+2/3,w+1,0,M,w,0,M+2/3,w+1,0,M,w+1,0];m.set(x,p*h*g);for(let S=0;S<h;S++){const E=d[S*2]*2-1,A=d[S*2+1]*2-1;g===0?Qi.set(1,A,E):g===1?Qi.set(-E,1,-A):g===2?Qi.set(-E,A,1):g===3?Qi.set(-1,A,-E):g===4?Qi.set(-E,-1,A):Qi.set(E,A,-1),Qi.toArray(v,(g*h+S)*p)}}const f=new Pt;f.setAttribute("position",new nt(m,p)),f.setAttribute("outputDirection",new nt(v,p)),t.push(new ei(f,null)),i>Er&&i--}return{lodMeshes:t,sizeLods:e}}function bc(r,e,t){const i=new $t(r,e,t);return i.texture.mapping=bn,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ar(r,e,t,i,n){r.viewport.set(e,t,i,n),r.scissor.set(e,t,i,n)}function km(r,e,t){return new di({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Nm,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:sa(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Bm(r,e,t){return new di({name:"SphericalGaussianBlur",defines:{SAMPLES:Im,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:sa(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function wc(){return new di({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:sa(),fragmentShader:`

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
		`,blending:vi,depthTest:!1,depthWrite:!1})}function Tc(){return new di({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:sa(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:vi,depthTest:!1,depthWrite:!1})}function sa(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class Ec extends $t{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new cc(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new on(5,5,5),a=new di({name:"CubemapFromEquirect",uniforms:br(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ut,blending:vi});a.uniforms.tEquirect.value=t;const s=new ei(n,a),o=t.minFilter;return t.minFilter===xi&&(t.minFilter=xt),new Gd(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){const a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,n);e.setRenderTarget(a)}}function zm(r){let e=new WeakMap,t=new WeakMap,i=null;function n(h,p=!1){return h==null?null:p?s(h):a(h)}function a(h){if(h&&h.isTexture){const p=h.mapping;if(p===Ya||p===$a)if(e.has(h)){const m=e.get(h).texture;return o(m,h.mapping)}else{const m=h.image;if(m&&m.height>0){const v=new Ec(m.height);return v.fromEquirectangularTexture(r,h),e.set(h,v),h.addEventListener("dispose",l),o(v.texture,h.mapping)}else return null}}return h}function s(h){if(h&&h.isTexture){const p=h.mapping,m=p===Ya||p===$a,v=p===Xi||p===cr;if(m||v){let f=t.get(h);const g=f!==void 0?f.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==g)return i===null&&(i=new Sc(r)),f=m?i.fromEquirectangular(h,f):i.fromCubemap(h,f),f.texture.pmremVersion=h.pmremVersion,t.set(h,f),f.texture;if(f!==void 0)return f.texture;{const M=h.image;return m&&M&&M.height>0||v&&M&&c(M)?(i===null&&(i=new Sc(r)),f=m?i.fromEquirectangular(h):i.fromCubemap(h),f.texture.pmremVersion=h.pmremVersion,t.set(h,f),h.addEventListener("dispose",d),f.texture):null}}}return h}function o(h,p){return p===Ya?h.mapping=Xi:p===$a&&(h.mapping=cr),h}function c(h){let p=0;const m=6;for(let v=0;v<m;v++)h[v]!==void 0&&p++;return p===m}function l(h){const p=h.target;p.removeEventListener("dispose",l);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function d(h){const p=h.target;p.removeEventListener("dispose",d);const m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function Hm(r){const e={};function t(i){if(e[i]!==void 0)return e[i];const n=r.getExtension(i);return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const n=t(i);return n===null&&hr("WebGLRenderer: "+i+" extension not supported."),n}}}function Gm(r,e,t,i){const n={},a=new WeakMap;function s(u){const h=u.target;h.index!==null&&e.remove(h.index);for(const m in h.attributes)e.remove(h.attributes[m]);h.removeEventListener("dispose",s),delete n[h.id];const p=a.get(h);p&&(e.remove(p),a.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(u,h){return n[h.id]===!0||(h.addEventListener("dispose",s),n[h.id]=!0,t.memory.geometries++),h}function c(u){const h=u.attributes;for(const p in h)e.update(h[p],r.ARRAY_BUFFER)}function l(u){const h=[],p=u.index,m=u.attributes.position;let v=0;if(m===void 0)return;if(p!==null){const M=p.array;v=p.version;for(let w=0,x=M.length;w<x;w+=3){const S=M[w+0],E=M[w+1],A=M[w+2];h.push(S,E,E,A,A,S)}}else{const M=m.array;v=m.version;for(let w=0,x=M.length/3-1;w<x;w+=3){const S=w+0,E=w+1,A=w+2;h.push(S,E,E,A,A,S)}}const f=new(m.count>=65535?Kl:Jl)(h,1);f.version=v;const g=a.get(u);g&&e.remove(g),a.set(u,f)}function d(u){const h=a.get(u);if(h){const p=u.index;p!==null&&h.version<p.version&&l(u)}else l(u);return a.get(u)}return{get:o,update:c,getWireframeAttribute:d}}function Vm(r,e,t){let i;function n(u){i=u}let a,s;function o(u){a=u.type,s=u.bytesPerElement}function c(u,h){r.drawElements(i,h,a,u*s),t.update(h,i,1)}function l(u,h,p){p!==0&&(r.drawElementsInstanced(i,h,a,u*s,p),t.update(h,i,p))}function d(u,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,a,u,0,p);let m=0;for(let v=0;v<p;v++)m+=h[v];t.update(m,i,1)}this.setMode=n,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=d}function Wm(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,s,o){switch(t.calls++,s){case r.TRIANGLES:t.triangles+=o*(a/3);break;case r.LINES:t.lines+=o*(a/2);break;case r.LINE_STRIP:t.lines+=o*(a-1);break;case r.LINE_LOOP:t.lines+=o*a;break;case r.POINTS:t.points+=o*a;break;default:Xe("WebGLInfo: Unknown draw mode:",s);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function Xm(r,e,t){const i=new WeakMap,n=new it;function a(s,o,c){const l=s.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0;let h=i.get(o);if(h===void 0||h.count!==u){let p=function(){_.dispose(),i.delete(o),o.removeEventListener("dispose",p)};h!==void 0&&h.texture.dispose();const m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,f=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],M=o.morphAttributes.normal||[],w=o.morphAttributes.color||[];let x=0;m===!0&&(x=1),v===!0&&(x=2),f===!0&&(x=3);let S=o.attributes.position.count*x,E=1;S>e.maxTextureSize&&(E=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const A=new Float32Array(S*E*4*u),_=new zl(A,S,E,u);_.type=ci,_.needsUpdate=!0;const R=x*4;for(let T=0;T<u;T++){const C=g[T],L=M[T],I=w[T],D=S*E*4*T;for(let N=0;N<C.count;N++){const F=N*R;m===!0&&(n.fromBufferAttribute(C,N),A[D+F+0]=n.x,A[D+F+1]=n.y,A[D+F+2]=n.z,A[D+F+3]=0),v===!0&&(n.fromBufferAttribute(L,N),A[D+F+4]=n.x,A[D+F+5]=n.y,A[D+F+6]=n.z,A[D+F+7]=0),f===!0&&(n.fromBufferAttribute(I,N),A[D+F+8]=n.x,A[D+F+9]=n.y,A[D+F+10]=n.z,A[D+F+11]=I.itemSize===4?n.w:1)}}h={count:u,texture:_,size:new Ge(S,E)},i.set(o,h),o.addEventListener("dispose",p)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)c.getUniforms().setValue(r,"morphTexture",s.morphTexture,t);else{let p=0;for(let v=0;v<l.length;v++)p+=l[v];const m=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(r,"morphTargetBaseInfluence",m),c.getUniforms().setValue(r,"morphTargetInfluences",l)}c.getUniforms().setValue(r,"morphTargetsTexture",h.texture,t),c.getUniforms().setValue(r,"morphTargetsTextureSize",h.size)}return{update:a}}function qm(r,e,t,i,n){let a=new WeakMap;function s(l){const d=n.render.frame,u=l.geometry,h=e.get(l,u);if(a.get(h)!==d&&(e.update(h),a.set(h,d)),l.isInstancedMesh&&(l.hasEventListener("dispose",c)===!1&&l.addEventListener("dispose",c),a.get(l)!==d&&(t.update(l.instanceMatrix,r.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,r.ARRAY_BUFFER),a.set(l,d))),l.isSkinnedMesh){const p=l.skeleton;a.get(p)!==d&&(p.update(),a.set(p,d))}return h}function o(){a=new WeakMap}function c(l){const d=l.target;d.removeEventListener("dispose",c),i.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:s,dispose:o}}const jm={[_l]:"LINEAR_TONE_MAPPING",[xl]:"REINHARD_TONE_MAPPING",[yl]:"CINEON_TONE_MAPPING",[Ml]:"ACES_FILMIC_TONE_MAPPING",[bl]:"AGX_TONE_MAPPING",[wl]:"NEUTRAL_TONE_MAPPING",[Sl]:"CUSTOM_TONE_MAPPING"};function Ym(r,e,t,i,n,a){const s=new $t(e,t,{type:r,depthBuffer:n,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,c=null;const l=new Pt;l.setAttribute("position",new Qt([-1,3,0,-1,-1,0,3,-1,0],3)),l.setAttribute("uv",new Qt([0,2,0,0,2,0],2));const d=new co({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new ei(l,d),h=new vc(-1,1,1,-1,0,1);let p=null,m=null,v=!1,f,g=null,M=[],w=!1;this.setSize=function(x,S){s.setSize(x,S),o!==null&&o.setSize(x,S),c!==null&&c.setSize(x,S);for(let E=0;E<M.length;E++){const A=M[E];A.setSize&&A.setSize(x,S)}},this.setEffects=function(x){M=x,w=M.length>0&&M[0].isRenderPass===!0;const S=s.width,E=s.height;M.length>0&&o===null&&(o=new $t(S,E,{type:hi,depthBuffer:!1,stencilBuffer:!1}),c=new $t(S,E,{type:hi,depthBuffer:!1,stencilBuffer:!1}));for(let A=0;A<M.length;A++){const _=M[A];_.setSize&&_.setSize(S,E)}},this.begin=function(x,S){if(v||x.toneMapping===oi&&M.length===0)return!1;if(g=S,S!==null){const E=S.width,A=S.height;(s.width!==E||s.height!==A)&&this.setSize(E,A)}return w===!1&&x.setRenderTarget(s),f=x.toneMapping,x.toneMapping=oi,!0},this.hasRenderPass=function(){return w},this.end=function(x,S){x.toneMapping=f,v=!0;let E=s,A=o;for(let _=0;_<M.length;_++){const R=M[_];R.enabled!==!1&&(R.render(x,A,E,S),R.needsSwap!==!1&&(E=A,A=A===o?c:o))}if(p!==x.outputColorSpace||m!==x.toneMapping){p=x.outputColorSpace,m=x.toneMapping,d.defines={},He.getTransfer(p)===$e&&(d.defines.SRGB_TRANSFER="");const _=jm[m];_&&(d.defines[_]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=E.texture,x.setRenderTarget(g),x.render(u,h),g=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),c!==null&&c.dispose(),l.dispose(),d.dispose()}}const Ac=new Rt,mo=new tn(1,1),Rc=new zl,Cc=new fd,Lc=new cc,Pc=[],Dc=[],Uc=new Float32Array(16),Ic=new Float32Array(9),Nc=new Float32Array(4);function Rr(r,e,t){const i=r[0];if(i<=0||i>0)return r;const n=e*t;let a=Pc[n];if(a===void 0&&(a=new Float32Array(n),Pc[n]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,r[s].toArray(a,o)}return a}function mt(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function gt(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function oa(r,e){let t=Dc[e];t===void 0&&(t=new Int32Array(e),Dc[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function $m(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Zm(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;r.uniform2fv(this.addr,e),gt(t,e)}}function Jm(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(mt(t,e))return;r.uniform3fv(this.addr,e),gt(t,e)}}function Km(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;r.uniform4fv(this.addr,e),gt(t,e)}}function Qm(r,e){const t=this.cache,i=e.elements;if(i===void 0){if(mt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,i))return;Nc.set(i),r.uniformMatrix2fv(this.addr,!1,Nc),gt(t,i)}}function eg(r,e){const t=this.cache,i=e.elements;if(i===void 0){if(mt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,i))return;Ic.set(i),r.uniformMatrix3fv(this.addr,!1,Ic),gt(t,i)}}function tg(r,e){const t=this.cache,i=e.elements;if(i===void 0){if(mt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),gt(t,e)}else{if(mt(t,i))return;Uc.set(i),r.uniformMatrix4fv(this.addr,!1,Uc),gt(t,i)}}function ig(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function rg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;r.uniform2iv(this.addr,e),gt(t,e)}}function ng(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mt(t,e))return;r.uniform3iv(this.addr,e),gt(t,e)}}function ag(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;r.uniform4iv(this.addr,e),gt(t,e)}}function sg(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function og(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(mt(t,e))return;r.uniform2uiv(this.addr,e),gt(t,e)}}function lg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(mt(t,e))return;r.uniform3uiv(this.addr,e),gt(t,e)}}function cg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(mt(t,e))return;r.uniform4uiv(this.addr,e),gt(t,e)}}function hg(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let a;this.type===r.SAMPLER_2D_SHADOW?(mo.compareFunction=t.isReversedDepthBuffer()?Os:Fs,a=mo):a=Ac,t.setTexture2D(e||a,n)}function ug(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||Cc,n)}function dg(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||Lc,n)}function pg(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||Rc,n)}function fg(r){switch(r){case 5126:return $m;case 35664:return Zm;case 35665:return Jm;case 35666:return Km;case 35674:return Qm;case 35675:return eg;case 35676:return tg;case 5124:case 35670:return ig;case 35667:case 35671:return rg;case 35668:case 35672:return ng;case 35669:case 35673:return ag;case 5125:return sg;case 36294:return og;case 36295:return lg;case 36296:return cg;case 35678:case 36198:case 36298:case 36306:case 35682:return hg;case 35679:case 36299:case 36307:return ug;case 35680:case 36300:case 36308:case 36293:return dg;case 36289:case 36303:case 36311:case 36292:return pg}}function mg(r,e){r.uniform1fv(this.addr,e)}function gg(r,e){const t=Rr(e,this.size,2);r.uniform2fv(this.addr,t)}function vg(r,e){const t=Rr(e,this.size,3);r.uniform3fv(this.addr,t)}function _g(r,e){const t=Rr(e,this.size,4);r.uniform4fv(this.addr,t)}function xg(r,e){const t=Rr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function yg(r,e){const t=Rr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function Mg(r,e){const t=Rr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function Sg(r,e){r.uniform1iv(this.addr,e)}function bg(r,e){r.uniform2iv(this.addr,e)}function wg(r,e){r.uniform3iv(this.addr,e)}function Tg(r,e){r.uniform4iv(this.addr,e)}function Eg(r,e){r.uniform1uiv(this.addr,e)}function Ag(r,e){r.uniform2uiv(this.addr,e)}function Rg(r,e){r.uniform3uiv(this.addr,e)}function Cg(r,e){r.uniform4uiv(this.addr,e)}function Lg(r,e,t){const i=this.cache,n=e.length,a=oa(t,n);mt(i,a)||(r.uniform1iv(this.addr,a),gt(i,a));let s;this.type===r.SAMPLER_2D_SHADOW?s=mo:s=Ac;for(let o=0;o!==n;++o)t.setTexture2D(e[o]||s,a[o])}function Pg(r,e,t){const i=this.cache,n=e.length,a=oa(t,n);mt(i,a)||(r.uniform1iv(this.addr,a),gt(i,a));for(let s=0;s!==n;++s)t.setTexture3D(e[s]||Cc,a[s])}function Dg(r,e,t){const i=this.cache,n=e.length,a=oa(t,n);mt(i,a)||(r.uniform1iv(this.addr,a),gt(i,a));for(let s=0;s!==n;++s)t.setTextureCube(e[s]||Lc,a[s])}function Ug(r,e,t){const i=this.cache,n=e.length,a=oa(t,n);mt(i,a)||(r.uniform1iv(this.addr,a),gt(i,a));for(let s=0;s!==n;++s)t.setTexture2DArray(e[s]||Rc,a[s])}function Ig(r){switch(r){case 5126:return mg;case 35664:return gg;case 35665:return vg;case 35666:return _g;case 35674:return xg;case 35675:return yg;case 35676:return Mg;case 5124:case 35670:return Sg;case 35667:case 35671:return bg;case 35668:case 35672:return wg;case 35669:case 35673:return Tg;case 5125:return Eg;case 36294:return Ag;case 36295:return Rg;case 36296:return Cg;case 35678:case 36198:case 36298:case 36306:case 35682:return Lg;case 35679:case 36299:case 36307:return Pg;case 35680:case 36300:case 36308:case 36293:return Dg;case 36289:case 36303:case 36311:case 36292:return Ug}}class Ng{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=fg(t.type)}}class Fg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Ig(t.type)}}class Og{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const n=this.seq;for(let a=0,s=n.length;a!==s;++a){const o=n[a];o.setValue(e,t[o.id],i)}}}const go=/(\w+)(\])?(\[|\.)?/g;function Fc(r,e){r.seq.push(e),r.map[e.id]=e}function kg(r,e,t){const i=r.name,n=i.length;for(go.lastIndex=0;;){const a=go.exec(i),s=go.lastIndex;let o=a[1];const c=a[2]==="]",l=a[3];if(c&&(o=o|0),l===void 0||l==="["&&s+2===n){Fc(t,l===void 0?new Ng(o,r,e):new Fg(o,r,e));break}else{let d=t.map[o];d===void 0&&(d=new Og(o),Fc(t,d)),t=d}}}class la{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const o=e.getActiveUniform(t,s),c=e.getUniformLocation(t,o.name);kg(o,c,this)}const n=[],a=[];for(const s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(s):a.push(s);n.length>0&&(this.seq=n.concat(a))}setValue(e,t,i,n){const a=this.map[t];a!==void 0&&a.setValue(e,i,n)}setOptional(e,t,i){const n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let a=0,s=t.length;a!==s;++a){const o=t[a],c=i[o.id];c.needsUpdate!==!1&&o.setValue(e,c.value,n)}}static seqWithValue(e,t){const i=[];for(let n=0,a=e.length;n!==a;++n){const s=e[n];s.id in t&&i.push(s)}return i}}function Oc(r,e,t){const i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}const Bg=37297;let zg=0;function Hg(r,e){const t=r.split(`
`),i=[],n=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=n;s<a;s++){const o=s+1;i.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return i.join(`
`)}const kc=new Ie;function Gg(r){He._getMatrix(kc,He.workingColorSpace,r);const e=`mat3( ${kc.elements.map(t=>t.toFixed(4))} )`;switch(He.getTransfer(r)){case Pn:return[e,"LinearTransferOETF"];case $e:return[e,"sRGBTransferOETF"];default:return Pe("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function Bc(r,e,t){const i=r.getShaderParameter(e,r.COMPILE_STATUS),n=(r.getShaderInfoLog(e)||"").trim();if(i&&n==="")return"";const a=/ERROR: 0:(\d+)/.exec(n);if(a){const s=parseInt(a[1]);return t.toUpperCase()+`

`+n+`

`+Hg(r.getShaderSource(e),s)}else return n}function Vg(r,e){const t=Gg(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const Wg={[_l]:"Linear",[xl]:"Reinhard",[yl]:"Cineon",[Ml]:"ACESFilmic",[bl]:"AgX",[wl]:"Neutral",[Sl]:"Custom"};function Xg(r,e){const t=Wg[e];return t===void 0?(Pe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const ca=new X;function qg(){He.getLuminanceCoefficients(ca);const r=ca.x.toFixed(4),e=ca.y.toFixed(4),t=ca.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function jg(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(nn).join(`
`)}function Yg(r){const e=[];for(const t in r){const i=r[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function $g(r,e){const t={},i=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const a=r.getActiveAttrib(e,n),s=a.name;let o=1;a.type===r.FLOAT_MAT2&&(o=2),a.type===r.FLOAT_MAT3&&(o=3),a.type===r.FLOAT_MAT4&&(o=4),t[s]={type:a.type,location:r.getAttribLocation(e,s),locationSize:o}}return t}function nn(r){return r!==""}function zc(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Hc(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Zg=/^[ \t]*#include +<([\w\d./]+)>/gm;function vo(r){return r.replace(Zg,Kg)}const Jg=new Map;function Kg(r,e){let t=ke[e];if(t===void 0){const i=Jg.get(e);if(i!==void 0)t=ke[i],Pe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return vo(t)}const Qg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gc(r){return r.replace(Qg,e0)}function e0(r,e,t,i){let n="";for(let a=parseInt(e);a<parseInt(t);a++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return n}function Vc(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}const t0={[Sn]:"SHADOWMAP_TYPE_PCF",[kr]:"SHADOWMAP_TYPE_VSM"};function i0(r){return t0[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const r0={[Xi]:"ENVMAP_TYPE_CUBE",[cr]:"ENVMAP_TYPE_CUBE",[bn]:"ENVMAP_TYPE_CUBE_UV"};function n0(r){return r.envMap===!1?"ENVMAP_TYPE_CUBE":r0[r.envMapMode]||"ENVMAP_TYPE_CUBE"}const a0={[cr]:"ENVMAP_MODE_REFRACTION"};function s0(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":a0[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}const o0={[vl]:"ENVMAP_BLENDING_MULTIPLY",[Vu]:"ENVMAP_BLENDING_MIX",[Wu]:"ENVMAP_BLENDING_ADD"};function l0(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":o0[r.combine]||"ENVMAP_BLENDING_NONE"}function c0(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function h0(r,e,t,i){const n=r.getContext(),a=t.defines;let s=t.vertexShader,o=t.fragmentShader;const c=i0(t),l=n0(t),d=s0(t),u=l0(t),h=c0(t),p=jg(t),m=Yg(a),v=n.createProgram();let f,g,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(nn).join(`
`),f.length>0&&(f+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(nn).join(`
`),g.length>0&&(g+=`
`)):(f=[Vc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(nn).join(`
`),g=[Vc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+l:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+c:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==oi?"#define TONE_MAPPING":"",t.toneMapping!==oi?ke.tonemapping_pars_fragment:"",t.toneMapping!==oi?Xg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ke.colorspace_pars_fragment,Vg("linearToOutputTexel",t.outputColorSpace),qg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(nn).join(`
`)),s=vo(s),s=zc(s,t),s=Hc(s,t),o=vo(o),o=zc(o,t),o=Hc(o,t),s=Gc(s),o=Gc(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,f=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+f,g=["#define varying in",t.glslVersion===Dn?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Dn?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const w=M+f+s,x=M+g+o,S=Oc(n,n.VERTEX_SHADER,w),E=Oc(n,n.FRAGMENT_SHADER,x);n.attachShader(v,S),n.attachShader(v,E),t.index0AttributeName!==void 0?n.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v);function A(C){if(r.debug.checkShaderErrors){const L=n.getProgramInfoLog(v)||"",I=n.getShaderInfoLog(S)||"",D=n.getShaderInfoLog(E)||"",N=L.trim(),F=I.trim(),U=D.trim();let Z=!0,H=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(Z=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,v,S,E);else{const q=Bc(n,S,"vertex"),Q=Bc(n,E,"fragment");Xe("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+N+`
`+q+`
`+Q)}else N!==""?Pe("WebGLProgram: Program Info Log:",N):(F===""||U==="")&&(H=!1);H&&(C.diagnostics={runnable:Z,programLog:N,vertexShader:{log:F,prefix:f},fragmentShader:{log:U,prefix:g}})}n.deleteShader(S),n.deleteShader(E),_=new la(n,v),R=$g(n,v)}let _;this.getUniforms=function(){return _===void 0&&A(this),_};let R;this.getAttributes=function(){return R===void 0&&A(this),R};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=n.getProgramParameter(v,Bg)),T},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=zg++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=E,this}let u0=0;class d0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new p0(e),t.set(e,i)),i}}class p0{constructor(e){this.id=u0++,this.code=e,this.usedTimes=0}}function f0(r){return r===ji||r===Cn||r===Ln}function m0(r,e,t,i,n,a){const s=new Vl,o=new d0,c=new Set,l=[],d=new Map,u=i.logarithmicDepthBuffer;let h=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(_){return c.add(_),_===0?"uv":`uv${_}`}function v(_,R,T,C,L,I){const D=C.fog,N=L.geometry,F=_.isMeshStandardMaterial||_.isMeshLambertMaterial||_.isMeshPhongMaterial?C.environment:null,U=_.isMeshStandardMaterial||_.isMeshLambertMaterial&&!_.envMap||_.isMeshPhongMaterial&&!_.envMap,Z=e.get(_.envMap||F,U),H=Z&&Z.mapping===bn?Z.image.height:null,q=p[_.type];_.precision!==null&&(h=i.getMaxPrecision(_.precision),h!==_.precision&&Pe("WebGLProgram.getParameters:",_.precision,"not supported, using",h,"instead."));const Q=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Me=Q!==void 0?Q.length:0;let pe=0;N.morphAttributes.position!==void 0&&(pe=1),N.morphAttributes.normal!==void 0&&(pe=2),N.morphAttributes.color!==void 0&&(pe=3);let Ne,ie,oe,Y;if(q){const ft=fi[q];Ne=ft.vertexShader,ie=ft.fragmentShader}else{Ne=_.vertexShader,ie=_.fragmentShader;const ft=o.getVertexShaderStage(_),je=o.getFragmentShaderStage(_);o.update(_,ft,je),oe=ft.id,Y=je.id}const K=r.getRenderTarget(),me=r.state.buffers.depth.getReversed(),Ce=L.isInstancedMesh===!0,ge=L.isBatchedMesh===!0,Ee=!!_.map,Ze=!!_.matcap,qe=!!Z,Fe=!!_.aoMap,vt=!!_.lightMap,Mt=!!_.bumpMap&&_.wireframe===!1,ht=!!_.normalMap,_t=!!_.displacementMap,Dt=!!_.emissiveMap,rt=!!_.metalnessMap,ut=!!_.roughnessMap,B=_.anisotropy>0,wt=_.clearcoat>0,Ye=_.dispersion>0,P=_.retroreflectivity>0,y=_.iridescence>0,G=_.sheen>0,j=_.transmission>0,J=B&&!!_.anisotropyMap,le=wt&&!!_.clearcoatMap,he=wt&&!!_.clearcoatNormalMap,z=wt&&!!_.clearcoatRoughnessMap,se=y&&!!_.iridescenceMap,ce=y&&!!_.iridescenceThicknessMap,be=G&&!!_.sheenColorMap,re=G&&!!_.sheenRoughnessMap,De=!!_.specularMap,Ae=!!_.specularColorMap,Ue=!!_.specularIntensityMap,Oe=j&&!!_.transmissionMap,k=j&&!!_.thicknessMap,ee=!!_.gradientMap,ne=!!_.alphaMap,fe=_.alphaTest>0,xe=!!_.alphaHash,te=!!_.extensions;let Re=oi;_.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Re=r.toneMapping);const ve={shaderID:q,shaderType:_.type,shaderName:_.name,vertexShader:Ne,fragmentShader:ie,defines:_.defines,customVertexShaderID:oe,customFragmentShaderID:Y,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:h,batching:ge,batchingColor:ge&&L._colorsTexture!==null,instancing:Ce,instancingColor:Ce&&L.instanceColor!==null,instancingMorph:Ce&&L.morphTexture!==null,outputColorSpace:K===null?r.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:He.workingColorSpace,alphaToCoverage:!!_.alphaToCoverage,map:Ee,matcap:Ze,envMap:qe,envMapMode:qe&&Z.mapping,envMapCubeUVHeight:H,aoMap:Fe,lightMap:vt,bumpMap:Mt,normalMap:ht,displacementMap:_t,emissiveMap:Dt,normalMapObjectSpace:ht&&_.normalMapType===ju,normalMapTangentSpace:ht&&_.normalMapType===Ul,packedNormalMap:ht&&_.normalMapType===Ul&&f0(_.normalMap.format),metalnessMap:rt,roughnessMap:ut,anisotropy:B,anisotropyMap:J,clearcoat:wt,clearcoatMap:le,clearcoatNormalMap:he,clearcoatRoughnessMap:z,dispersion:Ye,retroreflection:P,iridescence:y,iridescenceMap:se,iridescenceThicknessMap:ce,sheen:G,sheenColorMap:be,sheenRoughnessMap:re,specularMap:De,specularColorMap:Ae,specularIntensityMap:Ue,transmission:j,transmissionMap:Oe,thicknessMap:k,gradientMap:ee,opaque:_.transparent===!1&&_.blending===Br&&_.alphaToCoverage===!1,alphaMap:ne,alphaTest:fe,alphaHash:xe,combine:_.combine,mapUv:Ee&&m(_.map.channel),aoMapUv:Fe&&m(_.aoMap.channel),lightMapUv:vt&&m(_.lightMap.channel),bumpMapUv:Mt&&m(_.bumpMap.channel),normalMapUv:ht&&m(_.normalMap.channel),displacementMapUv:_t&&m(_.displacementMap.channel),emissiveMapUv:Dt&&m(_.emissiveMap.channel),metalnessMapUv:rt&&m(_.metalnessMap.channel),roughnessMapUv:ut&&m(_.roughnessMap.channel),anisotropyMapUv:J&&m(_.anisotropyMap.channel),clearcoatMapUv:le&&m(_.clearcoatMap.channel),clearcoatNormalMapUv:he&&m(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&m(_.clearcoatRoughnessMap.channel),iridescenceMapUv:se&&m(_.iridescenceMap.channel),iridescenceThicknessMapUv:ce&&m(_.iridescenceThicknessMap.channel),sheenColorMapUv:be&&m(_.sheenColorMap.channel),sheenRoughnessMapUv:re&&m(_.sheenRoughnessMap.channel),specularMapUv:De&&m(_.specularMap.channel),specularColorMapUv:Ae&&m(_.specularColorMap.channel),specularIntensityMapUv:Ue&&m(_.specularIntensityMap.channel),transmissionMapUv:Oe&&m(_.transmissionMap.channel),thicknessMapUv:k&&m(_.thicknessMap.channel),alphaMapUv:ne&&m(_.alphaMap.channel),vertexTangents:!!N.attributes.tangent&&(ht||B),vertexNormals:!!N.attributes.normal,vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!N.attributes.uv&&(Ee||ne),fog:!!D,useFog:_.fog===!0,fogExp2:!!D&&D.isFogExp2,flatShading:_.wireframe===!1&&(_.flatShading===!0||N.attributes.normal===void 0&&ht===!1&&(_.isMeshLambertMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isMeshPhysicalMaterial)),sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:me,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:N.attributes.position!==void 0,morphTargets:N.morphAttributes.position!==void 0,morphNormals:N.morphAttributes.normal!==void 0,morphColors:N.morphAttributes.color!==void 0,morphTargetsCount:Me,morphTextureStride:pe,numSunLights:R.sun.length,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numSunLightShadows:R.sunShadowMap.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numLightProbeGrids:I.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:r.shadowMap.enabled&&T.length>0,shadowMapType:r.shadowMap.type,toneMapping:Re,decodeVideoTexture:Ee&&_.map.isVideoTexture===!0&&He.getTransfer(_.map.colorSpace)===$e,decodeVideoTextureEmissive:Dt&&_.emissiveMap.isVideoTexture===!0&&He.getTransfer(_.emissiveMap.colorSpace)===$e,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===jt,flipSided:_.side===Ut,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:te&&_.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(te&&_.extensions.multiDraw===!0||ge)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return ve.vertexUv1s=c.has(1),ve.vertexUv2s=c.has(2),ve.vertexUv3s=c.has(3),c.clear(),ve}function f(_){const R=[];if(_.shaderID?R.push(_.shaderID):(R.push(_.customVertexShaderID),R.push(_.customFragmentShaderID)),_.defines!==void 0)for(const T in _.defines)R.push(T),R.push(_.defines[T]);return _.isRawShaderMaterial===!1&&(g(R,_),M(R,_),R.push(r.outputColorSpace)),R.push(_.customProgramCacheKey),R.join()}function g(_,R){_.push(R.precision),_.push(R.outputColorSpace),_.push(R.envMapMode),_.push(R.envMapCubeUVHeight),_.push(R.mapUv),_.push(R.alphaMapUv),_.push(R.lightMapUv),_.push(R.aoMapUv),_.push(R.bumpMapUv),_.push(R.normalMapUv),_.push(R.displacementMapUv),_.push(R.emissiveMapUv),_.push(R.metalnessMapUv),_.push(R.roughnessMapUv),_.push(R.anisotropyMapUv),_.push(R.clearcoatMapUv),_.push(R.clearcoatNormalMapUv),_.push(R.clearcoatRoughnessMapUv),_.push(R.iridescenceMapUv),_.push(R.iridescenceThicknessMapUv),_.push(R.sheenColorMapUv),_.push(R.sheenRoughnessMapUv),_.push(R.specularMapUv),_.push(R.specularColorMapUv),_.push(R.specularIntensityMapUv),_.push(R.transmissionMapUv),_.push(R.thicknessMapUv),_.push(R.combine),_.push(R.fogExp2),_.push(R.sizeAttenuation),_.push(R.morphTargetsCount),_.push(R.morphAttributeCount),_.push(R.numSunLights),_.push(R.numDirLights),_.push(R.numPointLights),_.push(R.numSpotLights),_.push(R.numSpotLightMaps),_.push(R.numHemiLights),_.push(R.numRectAreaLights),_.push(R.numSunLightShadows),_.push(R.numDirLightShadows),_.push(R.numPointLightShadows),_.push(R.numSpotLightShadows),_.push(R.numSpotLightShadowsWithMaps),_.push(R.numLightProbes),_.push(R.shadowMapType),_.push(R.toneMapping),_.push(R.numClippingPlanes),_.push(R.numClipIntersection),_.push(R.depthPacking)}function M(_,R){s.disableAll(),R.instancing&&s.enable(0),R.instancingColor&&s.enable(1),R.instancingMorph&&s.enable(2),R.matcap&&s.enable(3),R.envMap&&s.enable(4),R.normalMapObjectSpace&&s.enable(5),R.normalMapTangentSpace&&s.enable(6),R.clearcoat&&s.enable(7),R.iridescence&&s.enable(8),R.alphaTest&&s.enable(9),R.vertexColors&&s.enable(10),R.vertexAlphas&&s.enable(11),R.vertexUv1s&&s.enable(12),R.vertexUv2s&&s.enable(13),R.vertexUv3s&&s.enable(14),R.vertexTangents&&s.enable(15),R.anisotropy&&s.enable(16),R.alphaHash&&s.enable(17),R.batching&&s.enable(18),R.dispersion&&s.enable(19),R.retroreflection&&s.enable(24),R.batchingColor&&s.enable(20),R.gradientMap&&s.enable(21),R.packedNormalMap&&s.enable(22),R.vertexNormals&&s.enable(23),_.push(s.mask),s.disableAll(),R.fog&&s.enable(0),R.useFog&&s.enable(1),R.flatShading&&s.enable(2),R.logarithmicDepthBuffer&&s.enable(3),R.reversedDepthBuffer&&s.enable(4),R.skinning&&s.enable(5),R.morphTargets&&s.enable(6),R.morphNormals&&s.enable(7),R.morphColors&&s.enable(8),R.premultipliedAlpha&&s.enable(9),R.shadowMapEnabled&&s.enable(10),R.doubleSided&&s.enable(11),R.flipSided&&s.enable(12),R.useDepthPacking&&s.enable(13),R.dithering&&s.enable(14),R.transmission&&s.enable(15),R.sheen&&s.enable(16),R.opaque&&s.enable(17),R.pointsUvs&&s.enable(18),R.decodeVideoTexture&&s.enable(19),R.decodeVideoTextureEmissive&&s.enable(20),R.alphaToCoverage&&s.enable(21),R.numLightProbeGrids>0&&s.enable(22),R.hasPositionAttribute&&s.enable(23),_.push(s.mask)}function w(_){const R=p[_.type];let T;if(R){const C=fi[R];T=Od.clone(C.uniforms)}else T=_.uniforms;return T}function x(_,R){let T=d.get(R);return T!==void 0?++T.usedTimes:(T=new h0(r,R,_,n),l.push(T),d.set(R,T)),T}function S(_){if(--_.usedTimes===0){const R=l.indexOf(_);l[R]=l[l.length-1],l.pop(),d.delete(_.cacheKey),_.destroy()}}function E(_){o.remove(_)}function A(){o.dispose()}return{getParameters:v,getProgramCacheKey:f,getUniforms:w,acquireProgram:x,releaseProgram:S,releaseShaderCache:E,programs:l,dispose:A}}function g0(){let r=new WeakMap;function e(s){return r.has(s)}function t(s){let o=r.get(s);return o===void 0&&(o={},r.set(s,o)),o}function i(s){r.delete(s)}function n(s,o,c){r.get(s)[o]=c}function a(){r=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:a}}function v0(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function Wc(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function Xc(){const r=[];let e=0;const t=[],i=[],n=[];function a(){e=0,t.length=0,i.length=0,n.length=0}function s(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function o(h,p,m,v,f,g){let M=r[e];return M===void 0?(M={id:h.id,object:h,geometry:p,material:m,materialVariant:s(h),groupOrder:v,renderOrder:h.renderOrder,z:f,group:g},r[e]=M):(M.id=h.id,M.object=h,M.geometry=p,M.material=m,M.materialVariant=s(h),M.groupOrder=v,M.renderOrder=h.renderOrder,M.z=f,M.group=g),e++,M}function c(h,p,m,v,f,g,M){M.reversedDepth===!0&&(f=-f);const w=o(h,p,m,v,f,g);m.transmission>0?i.push(w):m.transparent===!0?n.push(w):t.push(w)}function l(h,p,m,v,f,g){const M=o(h,p,m,v,f,g);m.transmission>0?i.unshift(M):m.transparent===!0?n.unshift(M):t.unshift(M)}function d(h,p){t.length>1&&t.sort(h||v0),i.length>1&&i.sort(p||Wc),n.length>1&&n.sort(p||Wc)}function u(){for(let h=e,p=r.length;h<p;h++){const m=r[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:n,init:a,push:c,unshift:l,finish:u,sort:d}}function _0(){let r=new WeakMap;function e(i,n){const a=r.get(i);let s;return a===void 0?(s=new Xc,r.set(i,[s])):n>=a.length?(s=new Xc,a.push(s)):s=a[n],s}function t(){r=new WeakMap}return{get:e,dispose:t}}function x0(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new X,color:new We};break;case"SpotLight":t={position:new X,direction:new X,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new X,halfWidth:new X,halfHeight:new X};break}return r[e.id]=t,t}}}function y0(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ge,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let M0=0;function S0(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function b0(r){const e=new x0,t=y0(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new X);const n=new X,a=new ot,s=new ot;function o(l){let d=0,u=0,h=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let p=0,m=0,v=0,f=0,g=0,M=0,w=0,x=0,S=0,E=0,A=0,_=0,R=0,T=0;l.sort(S0);for(let L=0,I=l.length;L<I;L++){const D=l[L],N=D.color,F=D.intensity,U=D.distance;let Z=null;if(D.shadow&&D.shadow.map&&(D.shadow.map.texture.format===ji?Z=D.shadow.map.texture:Z=D.shadow.map.depthTexture||D.shadow.map.texture),D.isAmbientLight)d+=N.r*F,u+=N.g*F,h+=N.b*F;else if(D.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(D.sh.coefficients[H],F);T++}else if(D.isSunLight){const H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const q=D.shadow,Q=t.get(D);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize.copy(q.mapSize).multiply(q.getFrameExtents()),i.sunShadow[m]=Q,i.sunShadowMap[m]=Z;const Me=q.getViewportCount();for(let pe=0;pe<Me;pe++)i.sunShadowMatrix[v+pe]=q.getMatrix(pe),i.sunShadowCascade[v+pe]=q._cascadeData[pe];v+=Me,m++}i.sun[p]=H,p++}else if(D.isDirectionalLight){const H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const q=D.shadow,Q=t.get(D);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,i.directionalShadow[f]=Q,i.directionalShadowMap[f]=Z,i.directionalShadowMatrix[f]=D.shadow.matrix,S++}i.directional[f]=H,f++}else if(D.isSpotLight){const H=e.get(D);H.position.setFromMatrixPosition(D.matrixWorld),H.color.copy(N).multiplyScalar(F),H.distance=U,H.coneCos=Math.cos(D.angle),H.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),H.decay=D.decay,i.spot[M]=H;const q=D.shadow;if(D.map&&(i.spotLightMap[_]=D.map,_++,q.updateMatrices(D),D.castShadow&&R++),i.spotLightMatrix[M]=q.matrix,D.castShadow){const Q=t.get(D);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,i.spotShadow[M]=Q,i.spotShadowMap[M]=Z,A++}M++}else if(D.isRectAreaLight){const H=e.get(D);H.color.copy(N).multiplyScalar(F),H.halfWidth.set(D.width*.5,0,0),H.halfHeight.set(0,D.height*.5,0),i.rectArea[w]=H,w++}else if(D.isPointLight){const H=e.get(D);if(H.color.copy(D.color).multiplyScalar(D.intensity),H.distance=D.distance,H.decay=D.decay,D.castShadow){const q=D.shadow,Q=t.get(D);Q.shadowIntensity=q.intensity,Q.shadowBias=q.bias,Q.shadowNormalBias=q.normalBias,Q.shadowRadius=q.radius,Q.shadowMapSize=q.mapSize,Q.shadowCameraNear=q.camera.near,Q.shadowCameraFar=q.camera.far,i.pointShadow[g]=Q,i.pointShadowMap[g]=Z,i.pointShadowMatrix[g]=D.shadow.matrix,E++}i.point[g]=H,g++}else if(D.isHemisphereLight){const H=e.get(D);H.skyColor.copy(D.color).multiplyScalar(F),H.groundColor.copy(D.groundColor).multiplyScalar(F),i.hemi[x]=H,x++}}w>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ue.LTC_FLOAT_1,i.rectAreaLTC2=ue.LTC_FLOAT_2):(i.rectAreaLTC1=ue.LTC_HALF_1,i.rectAreaLTC2=ue.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=u,i.ambient[2]=h;const C=i.hash;(C.sunLength!==p||C.directionalLength!==f||C.pointLength!==g||C.spotLength!==M||C.rectAreaLength!==w||C.hemiLength!==x||C.numSunShadows!==m||C.numDirectionalShadows!==S||C.numPointShadows!==E||C.numSpotShadows!==A||C.numSpotMaps!==_||C.numLightProbes!==T)&&(i.sun.length=p,i.directional.length=f,i.spot.length=M,i.rectArea.length=w,i.point.length=g,i.hemi.length=x,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=E,i.pointShadowMap.length=E,i.pointShadowMatrix.length=E,i.spotShadow.length=A,i.spotShadowMap.length=A,i.spotLightMatrix.length=A+_-R,i.spotLightMap.length=_,i.numSpotLightShadowsWithMaps=R,i.numLightProbes=T,C.sunLength=p,C.directionalLength=f,C.pointLength=g,C.spotLength=M,C.rectAreaLength=w,C.hemiLength=x,C.numSunShadows=m,C.numDirectionalShadows=S,C.numPointShadows=E,C.numSpotShadows=A,C.numSpotMaps=_,C.numLightProbes=T,i.version=M0++)}function c(l,d){let u=0,h=0,p=0,m=0,v=0,f=0;const g=d.matrixWorldInverse;for(let M=0,w=l.length;M<w;M++){const x=l[M];if(x.isSunLight){const S=i.sun[u];S.direction.setFromMatrixPosition(x.matrixWorld),S.direction.transformDirection(g),u++}else if(x.isDirectionalLight){const S=i.directional[h];S.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(g),h++}else if(x.isSpotLight){const S=i.spot[m];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(g),S.direction.setFromMatrixPosition(x.matrixWorld),n.setFromMatrixPosition(x.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(g),m++}else if(x.isRectAreaLight){const S=i.rectArea[v];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(g),s.identity(),a.copy(x.matrixWorld),a.premultiply(g),s.extractRotation(a),S.halfWidth.set(x.width*.5,0,0),S.halfHeight.set(0,x.height*.5,0),S.halfWidth.applyMatrix4(s),S.halfHeight.applyMatrix4(s),v++}else if(x.isPointLight){const S=i.point[p];S.position.setFromMatrixPosition(x.matrixWorld),S.position.applyMatrix4(g),p++}else if(x.isHemisphereLight){const S=i.hemi[f];S.direction.setFromMatrixPosition(x.matrixWorld),S.direction.transformDirection(g),f++}}}return{setup:o,setupView:c,state:i}}function qc(r){const e=new b0(r),t=[],i=[],n=[];function a(h){u.camera=h,t.length=0,i.length=0,n.length=0}function s(h){t.push(h)}function o(h){i.push(h)}function c(h){n.push(h)}function l(){e.setup(t)}function d(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:l,setupLightsView:d,pushLight:s,pushShadow:o,pushLightProbeGrid:c}}function w0(r){let e=new WeakMap;function t(n,a=0){const s=e.get(n);let o;return s===void 0?(o=new qc(r),e.set(n,[o])):a>=s.length?(o=new qc(r),s.push(o)):o=s[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const T0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,E0=`uniform sampler2D shadow_pass;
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
}`,A0=[new X(1,0,0),new X(-1,0,0),new X(0,1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1)],R0=[new X(0,-1,0),new X(0,-1,0),new X(0,0,1),new X(0,0,-1),new X(0,-1,0),new X(0,-1,0)],jc=new ot,an=new X,_o=new X;function C0(r,e,t){let i=new nc;const n=new Ge,a=new Ge,s=new it,o=new zd,c=new Hd,l={},d=t.maxTextureSize,u={[Wi]:Ut,[Ut]:Wi,[jt]:jt},h=new di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ge},radius:{value:4}},vertexShader:T0,fragmentShader:E0}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const m=new Pt;m.setAttribute("position",new nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ei(m,h),f=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Sn;let g=this.type;this.render=function(E,A,_){if(f.enabled===!1||f.autoUpdate===!1&&f.needsUpdate===!1||E.length===0)return;this.type===Eu&&(Pe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Sn);const R=r.getRenderTarget(),T=r.getActiveCubeFace(),C=r.getActiveMipmapLevel(),L=r.state;L.setBlending(vi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const I=g!==this.type;I&&A.traverse(function(D){D.material&&(Array.isArray(D.material)?D.material.forEach(N=>N.needsUpdate=!0):D.material.needsUpdate=!0)});for(let D=0,N=E.length;D<N;D++){const F=E[D],U=F.shadow;if(U===void 0){Pe("WebGLShadowMap:",F,"has no shadow.");continue}if(U.autoUpdate===!1&&U.needsUpdate===!1)continue;n.copy(U.mapSize);const Z=U.getFrameExtents();n.multiply(Z),a.copy(U.mapSize),(n.x>d||n.y>d)&&(n.x>d&&(a.x=Math.floor(d/Z.x),n.x=a.x*Z.x,U.mapSize.x=a.x),n.y>d&&(a.y=Math.floor(d/Z.y),n.y=a.y*Z.y,U.mapSize.y=a.y));const H=r.state.buffers.depth.getReversed();if(U.camera._reversedDepth=H,U.map===null||I===!0){if(U.map!==null&&(U.map.depthTexture!==null&&(U.map.depthTexture.dispose(),U.map.depthTexture=null),U.map.dispose()),this.type===kr){if(F.isPointLight){Pe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}U.map=new $t(n.x,n.y,{format:ji,type:hi,minFilter:xt,magFilter:xt,generateMipmaps:!1}),U.map.texture.name=F.name+".shadowMap",U.map.depthTexture=new tn(n.x,n.y,ci),U.map.depthTexture.name=F.name+".shadowMapDepth",U.map.depthTexture.format=yi,U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=bt,U.map.depthTexture.magFilter=bt}else F.isPointLight?(U.map=new Ec(n.x),U.map.depthTexture=new Nd(n.x,li)):(U.map=new $t(n.x,n.y),U.map.depthTexture=new tn(n.x,n.y,li)),U.map.depthTexture.name=F.name+".shadowMap",U.map.depthTexture.format=yi,this.type===Sn?(U.map.depthTexture.compareFunction=H?Os:Fs,U.map.depthTexture.minFilter=xt,U.map.depthTexture.magFilter=xt):(U.map.depthTexture.compareFunction=null,U.map.depthTexture.minFilter=bt,U.map.depthTexture.magFilter=bt);U.camera.updateProjectionMatrix()}U.map.isWebGLCubeRenderTarget!==!0&&(U.map.width!==n.x||U.map.height!==n.y)&&U.map.setSize(n.x,n.y);const q=U.map.isWebGLCubeRenderTarget?6:U.getViewportCount();F.isPointLight!==!0&&U.updateMatrices(F,_);for(let Q=0;Q<q;Q++){const Me=U.getCamera(Q);if(F.isPointLight){const pe=U.camera,Ne=U.matrix,ie=F.distance||pe.far;ie!==pe.far&&(pe.far=ie,pe.updateProjectionMatrix()),an.setFromMatrixPosition(F.matrixWorld),pe.position.copy(an),_o.copy(pe.position),_o.add(A0[Q]),pe.up.copy(R0[Q]),pe.lookAt(_o),pe.updateMatrixWorld(),Ne.makeTranslation(-an.x,-an.y,-an.z),jc.multiplyMatrices(pe.projectionMatrix,pe.matrixWorldInverse),U._frustum.setFromProjectionMatrix(jc,pe.coordinateSystem,pe.reversedDepth)}if(U.map.isWebGLCubeRenderTarget)r.setRenderTarget(U.map,Q),r.clear();else{Q===0&&(r.setRenderTarget(U.map),r.clear());const pe=U.getViewport(Q);s.set(a.x*pe.x,a.y*pe.y,a.x*pe.z,a.y*pe.w),L.viewport(s)}i=U.getFrustum(Q),x(A,_,Me,F,this.type)}U.isPointLightShadow!==!0&&this.type===kr&&M(U,_),U.needsUpdate=!1}g=this.type,f.needsUpdate=!1,r.setRenderTarget(R,T,C)};function M(E,A){const _=e.update(v);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null?E.mapPass=new $t(n.x,n.y,{format:ji,type:hi}):(E.mapPass.width!==E.map.width||E.mapPass.height!==E.map.height)&&E.mapPass.setSize(E.map.width,E.map.height),h.uniforms.shadow_pass.value=E.map.depthTexture,h.uniforms.resolution.value.set(E.map.width,E.map.height),h.uniforms.radius.value=E.radius,r.setRenderTarget(E.mapPass),r.clear(),r.renderBufferDirect(A,null,_,h,v,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value.set(E.map.width,E.map.height),p.uniforms.radius.value=E.radius,r.setRenderTarget(E.map),r.clear(),r.renderBufferDirect(A,null,_,p,v,null)}function w(E,A,_,R){let T=null;const C=_.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(C!==void 0)T=C;else if(T=_.isPointLight===!0?c:o,r.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){const L=T.uuid,I=A.uuid;let D=l[L];D===void 0&&(D={},l[L]=D);let N=D[I];N===void 0&&(N=T.clone(),D[I]=N,A.addEventListener("dispose",S)),T=N}if(T.visible=A.visible,T.wireframe=A.wireframe,R===kr?T.side=A.shadowSide!==null?A.shadowSide:A.side:T.side=A.shadowSide!==null?A.shadowSide:u[A.side],T.alphaMap=A.alphaMap,T.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,T.map=A.map,T.clipShadows=A.clipShadows,T.clippingPlanes=A.clippingPlanes,T.clipIntersection=A.clipIntersection,T.displacementMap=A.displacementMap,T.displacementScale=A.displacementScale,T.displacementBias=A.displacementBias,T.wireframeLinewidth=A.wireframeLinewidth,T.linewidth=A.linewidth,_.isPointLight===!0&&T.isMeshDistanceMaterial===!0){const L=r.properties.get(T);L.light=_}return T}function x(E,A,_,R,T){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&T===kr)&&(!E.frustumCulled||E.intersectsFrustum(i))){E.modelViewMatrix.multiplyMatrices(_.matrixWorldInverse,E.matrixWorld);const L=e.update(E),I=E.material;if(Array.isArray(I)){const D=L.groups;for(let N=0,F=D.length;N<F;N++){const U=D[N],Z=I[U.materialIndex];if(Z&&Z.visible){const H=w(E,Z,R,T);E.onBeforeShadow(r,E,A,_,L,H,U),r.renderBufferDirect(_,null,L,H,E,U),E.onAfterShadow(r,E,A,_,L,H,U)}}}else if(I.visible){const D=w(E,I,R,T);E.onBeforeShadow(r,E,A,_,L,D,null),r.renderBufferDirect(_,null,L,D,E,null),E.onAfterShadow(r,E,A,_,L,D,null)}}const C=E.children;for(let L=0,I=C.length;L<I;L++)x(C[L],A,_,R,T)}function S(E){E.target.removeEventListener("dispose",S);for(const A in l){const _=l[A],R=E.target.uuid;R in _&&(_[R].dispose(),delete _[R])}}}function L0(r,e){function t(){let k=!1;const ee=new it;let ne=null;const fe=new it(0,0,0,0);return{setMask:function(xe){ne!==xe&&!k&&(r.colorMask(xe,xe,xe,xe),ne=xe)},setLocked:function(xe){k=xe},setClear:function(xe,te,Re,ve,ft){ft===!0&&(xe*=ve,te*=ve,Re*=ve),ee.set(xe,te,Re,ve),fe.equals(ee)===!1&&(r.clearColor(xe,te,Re,ve),fe.copy(ee))},reset:function(){k=!1,ne=null,fe.set(-1,0,0,0)}}}function i(){let k=!1,ee=!1,ne=null,fe=null,xe=null;return{setReversed:function(te){if(ee!==te){const Re=e.get("EXT_clip_control");te?Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.ZERO_TO_ONE_EXT):Re.clipControlEXT(Re.LOWER_LEFT_EXT,Re.NEGATIVE_ONE_TO_ONE_EXT),ee=te;const ve=xe;xe=null,this.setClear(ve)}},getReversed:function(){return ee},setTest:function(te){te?K(r.DEPTH_TEST):me(r.DEPTH_TEST)},setMask:function(te){ne!==te&&!k&&(r.depthMask(te),ne=te)},setFunc:function(te){if(ee&&(te=od[te]),fe!==te){switch(te){case Ha:r.depthFunc(r.NEVER);break;case Ga:r.depthFunc(r.ALWAYS);break;case Va:r.depthFunc(r.LESS);break;case Hr:r.depthFunc(r.LEQUAL);break;case Wa:r.depthFunc(r.EQUAL);break;case Xa:r.depthFunc(r.GEQUAL);break;case qa:r.depthFunc(r.GREATER);break;case ja:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}fe=te}},setLocked:function(te){k=te},setClear:function(te){xe!==te&&(xe=te,ee&&(te=1-te),r.clearDepth(te))},reset:function(){k=!1,ne=null,fe=null,xe=null,ee=!1}}}function n(){let k=!1,ee=null,ne=null,fe=null,xe=null,te=null,Re=null,ve=null,ft=null;return{setTest:function(je){k||(je?K(r.STENCIL_TEST):me(r.STENCIL_TEST))},setMask:function(je){ee!==je&&!k&&(r.stencilMask(je),ee=je)},setFunc:function(je,qt,ii){(ne!==je||fe!==qt||xe!==ii)&&(r.stencilFunc(je,qt,ii),ne=je,fe=qt,xe=ii)},setOp:function(je,qt,ii){(te!==je||Re!==qt||ve!==ii)&&(r.stencilOp(je,qt,ii),te=je,Re=qt,ve=ii)},setLocked:function(je){k=je},setClear:function(je){ft!==je&&(r.clearStencil(je),ft=je)},reset:function(){k=!1,ee=null,ne=null,fe=null,xe=null,te=null,Re=null,ve=null,ft=null}}}const a=new t,s=new i,o=new n,c=new WeakMap,l=new WeakMap;let d={},u={},h={},p=new WeakMap,m=[],v=null,f=!1,g=null,M=null,w=null,x=null,S=null,E=null,A=null,_=new We(0,0,0),R=0,T=!1,C=null,L=null,I=null,D=null,N=null;const F=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let U=!1,Z=0;const H=r.getParameter(r.VERSION);H.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(H)[1]),U=Z>=1):H.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),U=Z>=2);let q=null,Q={};const Me=r.getParameter(r.SCISSOR_BOX),pe=r.getParameter(r.VIEWPORT),Ne=new it().fromArray(Me),ie=new it().fromArray(pe);function oe(k,ee,ne,fe){const xe=new Uint8Array(4),te=r.createTexture();r.bindTexture(k,te),r.texParameteri(k,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(k,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let Re=0;Re<ne;Re++)k===r.TEXTURE_3D||k===r.TEXTURE_2D_ARRAY?r.texImage3D(ee,0,r.RGBA,1,1,fe,0,r.RGBA,r.UNSIGNED_BYTE,xe):r.texImage2D(ee+Re,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,xe);return te}const Y={};Y[r.TEXTURE_2D]=oe(r.TEXTURE_2D,r.TEXTURE_2D,1),Y[r.TEXTURE_CUBE_MAP]=oe(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[r.TEXTURE_2D_ARRAY]=oe(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Y[r.TEXTURE_3D]=oe(r.TEXTURE_3D,r.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),K(r.DEPTH_TEST),s.setFunc(Hr),Mt(!1),ht(dl),K(r.CULL_FACE),Fe(vi);function K(k){d[k]!==!0&&(r.enable(k),d[k]=!0)}function me(k){d[k]!==!1&&(r.disable(k),d[k]=!1)}function Ce(k,ee){return h[k]!==ee?(r.bindFramebuffer(k,ee),h[k]=ee,k===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=ee),k===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=ee),!0):!1}function ge(k,ee){let ne=m,fe=!1;if(k){ne=p.get(ee),ne===void 0&&(ne=[],p.set(ee,ne));const xe=k.textures;if(ne.length!==xe.length||ne[0]!==r.COLOR_ATTACHMENT0){for(let te=0,Re=xe.length;te<Re;te++)ne[te]=r.COLOR_ATTACHMENT0+te;ne.length=xe.length,fe=!0}}else ne[0]!==r.BACK&&(ne[0]=r.BACK,fe=!0);fe&&r.drawBuffers(ne)}function Ee(k){return v!==k?(r.useProgram(k),v=k,!0):!1}const Ze={[Di]:r.FUNC_ADD,[Au]:r.FUNC_SUBTRACT,[Ru]:r.FUNC_REVERSE_SUBTRACT};Ze[Cu]=r.MIN,Ze[Lu]=r.MAX;const qe={[Pu]:r.ZERO,[zr]:r.ONE,[Du]:r.SRC_COLOR,[gl]:r.SRC_ALPHA,[ku]:r.SRC_ALPHA_SATURATE,[Fu]:r.DST_COLOR,[Iu]:r.DST_ALPHA,[Uu]:r.ONE_MINUS_SRC_COLOR,[lr]:r.ONE_MINUS_SRC_ALPHA,[Ou]:r.ONE_MINUS_DST_COLOR,[Nu]:r.ONE_MINUS_DST_ALPHA,[Bu]:r.CONSTANT_COLOR,[zu]:r.ONE_MINUS_CONSTANT_COLOR,[Hu]:r.CONSTANT_ALPHA,[Gu]:r.ONE_MINUS_CONSTANT_ALPHA};function Fe(k,ee,ne,fe,xe,te,Re,ve,ft,je){if(k===vi){f===!0&&(me(r.BLEND),f=!1);return}if(f===!1&&(K(r.BLEND),f=!0),k!==za){if(k!==g||je!==T){if((M!==Di||S!==Di)&&(r.blendEquation(r.FUNC_ADD),M=Di,S=Di),je)switch(k){case Br:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case pl:r.blendFunc(r.ONE,r.ONE);break;case fl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case ml:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:Xe("WebGLState: Invalid blending: ",k);break}else switch(k){case Br:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case pl:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case fl:Xe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ml:Xe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:Xe("WebGLState: Invalid blending: ",k);break}w=null,x=null,E=null,A=null,_.set(0,0,0),R=0,g=k,T=je}return}xe=xe||ee,te=te||ne,Re=Re||fe,(ee!==M||xe!==S)&&(r.blendEquationSeparate(Ze[ee],Ze[xe]),M=ee,S=xe),(ne!==w||fe!==x||te!==E||Re!==A)&&(r.blendFuncSeparate(qe[ne],qe[fe],qe[te],qe[Re]),w=ne,x=fe,E=te,A=Re),(ve.equals(_)===!1||ft!==R)&&(r.blendColor(ve.r,ve.g,ve.b,ft),_.copy(ve),R=ft),g=k,T=!1}function vt(k,ee){k.side===jt?me(r.CULL_FACE):K(r.CULL_FACE);let ne=k.side===Ut;ee&&(ne=!ne),Mt(ne),k.blending===Br&&k.transparent===!1?Fe(vi):Fe(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),s.setFunc(k.depthFunc),s.setTest(k.depthTest),s.setMask(k.depthWrite),a.setMask(k.colorWrite);const fe=k.stencilWrite;o.setTest(fe),fe&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Dt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?K(r.SAMPLE_ALPHA_TO_COVERAGE):me(r.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(k){C!==k&&(k?r.frontFace(r.CW):r.frontFace(r.CCW),C=k)}function ht(k){k!==wu?(K(r.CULL_FACE),k!==L&&(k===dl?r.cullFace(r.BACK):k===Tu?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):me(r.CULL_FACE),L=k}function _t(k){k!==I&&(U&&r.lineWidth(k),I=k)}function Dt(k,ee,ne){k?(K(r.POLYGON_OFFSET_FILL),(D!==ee||N!==ne)&&(D=ee,N=ne,s.getReversed()&&(ee=-ee),r.polygonOffset(ee,ne))):me(r.POLYGON_OFFSET_FILL)}function rt(k){k?K(r.SCISSOR_TEST):me(r.SCISSOR_TEST)}function ut(k){k===void 0&&(k=r.TEXTURE0+F-1),q!==k&&(r.activeTexture(k),q=k)}function B(k,ee,ne){ne===void 0&&(q===null?ne=r.TEXTURE0+F-1:ne=q);let fe=Q[ne];fe===void 0&&(fe={type:void 0,texture:void 0},Q[ne]=fe),(fe.type!==k||fe.texture!==ee)&&(q!==ne&&(r.activeTexture(ne),q=ne),r.bindTexture(k,ee||Y[k]),fe.type=k,fe.texture=ee)}function wt(){const k=Q[q];k!==void 0&&k.type!==void 0&&(r.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function Ye(){try{r.compressedTexImage2D(...arguments)}catch(k){Xe("WebGLState:",k)}}function P(){try{r.compressedTexImage3D(...arguments)}catch(k){Xe("WebGLState:",k)}}function y(){try{r.texSubImage2D(...arguments)}catch(k){Xe("WebGLState:",k)}}function G(){try{r.texSubImage3D(...arguments)}catch(k){Xe("WebGLState:",k)}}function j(){try{r.compressedTexSubImage2D(...arguments)}catch(k){Xe("WebGLState:",k)}}function J(){try{r.compressedTexSubImage3D(...arguments)}catch(k){Xe("WebGLState:",k)}}function le(){try{r.texStorage2D(...arguments)}catch(k){Xe("WebGLState:",k)}}function he(){try{r.texStorage3D(...arguments)}catch(k){Xe("WebGLState:",k)}}function z(){try{r.texImage2D(...arguments)}catch(k){Xe("WebGLState:",k)}}function se(){try{r.texImage3D(...arguments)}catch(k){Xe("WebGLState:",k)}}function ce(k){return u[k]!==void 0?u[k]:r.getParameter(k)}function be(k,ee){u[k]!==ee&&(r.pixelStorei(k,ee),u[k]=ee)}function re(k){Ne.equals(k)===!1&&(r.scissor(k.x,k.y,k.z,k.w),Ne.copy(k))}function De(k){ie.equals(k)===!1&&(r.viewport(k.x,k.y,k.z,k.w),ie.copy(k))}function Ae(k,ee){let ne=l.get(ee);ne===void 0&&(ne=new WeakMap,l.set(ee,ne));let fe=ne.get(k);fe===void 0&&(fe=r.getUniformBlockIndex(ee,k.name),ne.set(k,fe))}function Ue(k,ee){const ne=l.get(ee).get(k);c.get(ee)!==ne&&(r.uniformBlockBinding(ee,ne,k.__bindingPointIndex),c.set(ee,ne))}function Oe(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),s.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),d={},u={},q=null,Q={},h={},p=new WeakMap,m=[],v=null,f=!1,g=null,M=null,w=null,x=null,S=null,E=null,A=null,_=new We(0,0,0),R=0,T=!1,C=null,L=null,I=null,D=null,N=null,Ne.set(0,0,r.canvas.width,r.canvas.height),ie.set(0,0,r.canvas.width,r.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:K,disable:me,bindFramebuffer:Ce,drawBuffers:ge,useProgram:Ee,setBlending:Fe,setMaterial:vt,setFlipSided:Mt,setCullFace:ht,setLineWidth:_t,setPolygonOffset:Dt,setScissorTest:rt,activeTexture:ut,bindTexture:B,unbindTexture:wt,compressedTexImage2D:Ye,compressedTexImage3D:P,texImage2D:z,texImage3D:se,pixelStorei:be,getParameter:ce,updateUBOMapping:Ae,uniformBlockBinding:Ue,texStorage2D:le,texStorage3D:he,texSubImage2D:y,texSubImage3D:G,compressedTexSubImage2D:j,compressedTexSubImage3D:J,scissor:re,viewport:De,reset:Oe}}function P0(r,e,t,i,n,a,s){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Ge,d=new WeakMap,u=new Set;let h;const p=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(P,y){return m?new OffscreenCanvas(P,y):In("canvas")}function f(P,y,G){let j=1;const J=Ye(P);if((J.width>G||J.height>G)&&(j=G/Math.max(J.width,J.height)),j<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const le=Math.floor(j*J.width),he=Math.floor(j*J.height);h===void 0&&(h=v(le,he));const z=y?v(le,he):h;return z.width=le,z.height=he,z.getContext("2d").drawImage(P,0,0,le,he),Pe("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+le+"x"+he+")."),z}else return"data"in P&&Pe("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),P;return P}function g(P){return P.generateMipmaps}function M(P){r.generateMipmap(P)}function w(P){return P.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?r.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function x(P,y,G,j,J,le=!1){if(P!==null){if(r[P]!==void 0)return r[P];Pe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let he;j&&(he=e.get("EXT_texture_norm16"),he||Pe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let z=y;if(y===r.RED&&(G===r.FLOAT&&(z=r.R32F),G===r.HALF_FLOAT&&(z=r.R16F),G===r.UNSIGNED_BYTE&&(z=r.R8),G===r.UNSIGNED_SHORT&&he&&(z=he.R16_EXT),G===r.SHORT&&he&&(z=he.R16_SNORM_EXT)),y===r.RED_INTEGER&&(G===r.UNSIGNED_BYTE&&(z=r.R8UI),G===r.UNSIGNED_SHORT&&(z=r.R16UI),G===r.UNSIGNED_INT&&(z=r.R32UI),G===r.BYTE&&(z=r.R8I),G===r.SHORT&&(z=r.R16I),G===r.INT&&(z=r.R32I)),y===r.RG&&(G===r.FLOAT&&(z=r.RG32F),G===r.HALF_FLOAT&&(z=r.RG16F),G===r.UNSIGNED_BYTE&&(z=r.RG8),G===r.UNSIGNED_SHORT&&he&&(z=he.RG16_EXT),G===r.SHORT&&he&&(z=he.RG16_SNORM_EXT)),y===r.RG_INTEGER&&(G===r.UNSIGNED_BYTE&&(z=r.RG8UI),G===r.UNSIGNED_SHORT&&(z=r.RG16UI),G===r.UNSIGNED_INT&&(z=r.RG32UI),G===r.BYTE&&(z=r.RG8I),G===r.SHORT&&(z=r.RG16I),G===r.INT&&(z=r.RG32I)),y===r.RGB_INTEGER&&(G===r.UNSIGNED_BYTE&&(z=r.RGB8UI),G===r.UNSIGNED_SHORT&&(z=r.RGB16UI),G===r.UNSIGNED_INT&&(z=r.RGB32UI),G===r.BYTE&&(z=r.RGB8I),G===r.SHORT&&(z=r.RGB16I),G===r.INT&&(z=r.RGB32I)),y===r.RGBA_INTEGER&&(G===r.UNSIGNED_BYTE&&(z=r.RGBA8UI),G===r.UNSIGNED_SHORT&&(z=r.RGBA16UI),G===r.UNSIGNED_INT&&(z=r.RGBA32UI),G===r.BYTE&&(z=r.RGBA8I),G===r.SHORT&&(z=r.RGBA16I),G===r.INT&&(z=r.RGBA32I)),y===r.RGB&&(G===r.UNSIGNED_SHORT&&he&&(z=he.RGB16_EXT),G===r.SHORT&&he&&(z=he.RGB16_SNORM_EXT),G===r.UNSIGNED_INT_5_9_9_9_REV&&(z=r.RGB9_E5),G===r.UNSIGNED_INT_10F_11F_11F_REV&&(z=r.R11F_G11F_B10F)),y===r.RGBA){const se=le?Pn:He.getTransfer(J);G===r.FLOAT&&(z=r.RGBA32F),G===r.HALF_FLOAT&&(z=r.RGBA16F),G===r.UNSIGNED_BYTE&&(z=se===$e?r.SRGB8_ALPHA8:r.RGBA8),G===r.UNSIGNED_SHORT&&he&&(z=he.RGBA16_EXT),G===r.SHORT&&he&&(z=he.RGBA16_SNORM_EXT),G===r.UNSIGNED_SHORT_4_4_4_4&&(z=r.RGBA4),G===r.UNSIGNED_SHORT_5_5_5_1&&(z=r.RGB5_A1)}return(z===r.R16F||z===r.R32F||z===r.RG16F||z===r.RG32F||z===r.RGBA16F||z===r.RGBA32F)&&e.get("EXT_color_buffer_float"),z}function S(P,y){let G;return P?y===null||y===li||y===Vr?G=r.DEPTH24_STENCIL8:y===ci?G=r.DEPTH32F_STENCIL8:y===Gr&&(G=r.DEPTH24_STENCIL8,Pe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===li||y===Vr?G=r.DEPTH_COMPONENT24:y===ci?G=r.DEPTH_COMPONENT32F:y===Gr&&(G=r.DEPTH_COMPONENT16),G}function E(P,y){return g(P)===!0||P.isFramebufferTexture&&P.minFilter!==bt&&P.minFilter!==xt?Math.log2(Math.max(y.width,y.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?y.mipmaps.length:1}function A(P){const y=P.target;y.removeEventListener("dispose",A),R(y),y.isVideoTexture&&d.delete(y),y.isHTMLTexture&&u.delete(y)}function _(P){const y=P.target;y.removeEventListener("dispose",_),C(y)}function R(P){const y=i.get(P);if(y.__webglInit===void 0)return;const G=P.source,j=p.get(G);if(j){const J=j[y.__cacheKey];J.usedTimes--,J.usedTimes===0&&T(P),Object.keys(j).length===0&&p.delete(G)}i.remove(P)}function T(P){const y=i.get(P);r.deleteTexture(y.__webglTexture);const G=P.source,j=p.get(G);delete j[y.__cacheKey],s.memory.textures--}function C(P){const y=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let j=0;j<6;j++){if(Array.isArray(y.__webglFramebuffer[j]))for(let J=0;J<y.__webglFramebuffer[j].length;J++)r.deleteFramebuffer(y.__webglFramebuffer[j][J]);else r.deleteFramebuffer(y.__webglFramebuffer[j]);y.__webglDepthbuffer&&r.deleteRenderbuffer(y.__webglDepthbuffer[j])}else{if(Array.isArray(y.__webglFramebuffer))for(let j=0;j<y.__webglFramebuffer.length;j++)r.deleteFramebuffer(y.__webglFramebuffer[j]);else r.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&r.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&r.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let j=0;j<y.__webglColorRenderbuffer.length;j++)y.__webglColorRenderbuffer[j]&&r.deleteRenderbuffer(y.__webglColorRenderbuffer[j]);y.__webglDepthRenderbuffer&&r.deleteRenderbuffer(y.__webglDepthRenderbuffer)}const G=P.textures;for(let j=0,J=G.length;j<J;j++){const le=i.get(G[j]);le.__webglTexture&&(r.deleteTexture(le.__webglTexture),s.memory.textures--),i.remove(G[j])}i.remove(P)}let L=0;function I(){L=0}function D(){return L}function N(P){L=P}function F(){const P=L;return P>=n.maxTextures&&Pe("WebGLTextures: Trying to use "+(P+1)+" texture units while this GPU supports only "+n.maxTextures),L+=1,P}function U(P){const y=[];return y.push(P.wrapS),y.push(P.wrapT),y.push(P.wrapR||0),y.push(P.magFilter),y.push(P.minFilter),y.push(P.anisotropy),y.push(P.internalFormat),y.push(P.format),y.push(P.type),y.push(P.generateMipmaps),y.push(P.premultiplyAlpha),y.push(P.flipY),y.push(P.unpackAlignment),y.push(P.colorSpace),y.join()}function Z(P,y){const G=i.get(P);if(P.isVideoTexture&&B(P),P.isRenderTargetTexture===!1&&P.isExternalTexture!==!0&&P.version>0&&G.__version!==P.version){const j=P.image;if(j===null)Pe("WebGLRenderer: Texture marked for update but no image data found.");else if(j.complete===!1)Pe("WebGLRenderer: Texture marked for update but image is incomplete");else{me(G,P,y);return}}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,G.__webglTexture,r.TEXTURE0+y)}function H(P,y){const G=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){me(G,P,y);return}else P.isExternalTexture&&(G.__webglTexture=P.sourceTexture?P.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,G.__webglTexture,r.TEXTURE0+y)}function q(P,y){const G=i.get(P);if(P.isRenderTargetTexture===!1&&P.version>0&&G.__version!==P.version){me(G,P,y);return}t.bindTexture(r.TEXTURE_3D,G.__webglTexture,r.TEXTURE0+y)}function Q(P,y){const G=i.get(P);if(P.isCubeDepthTexture!==!0&&P.version>0&&G.__version!==P.version){Ce(G,P,y);return}t.bindTexture(r.TEXTURE_CUBE_MAP,G.__webglTexture,r.TEXTURE0+y)}const Me={[Za]:r.REPEAT,[_i]:r.CLAMP_TO_EDGE,[Ja]:r.MIRRORED_REPEAT},pe={[bt]:r.NEAREST,[Xu]:r.NEAREST_MIPMAP_NEAREST,[wn]:r.NEAREST_MIPMAP_LINEAR,[xt]:r.LINEAR,[Ka]:r.LINEAR_MIPMAP_NEAREST,[xi]:r.LINEAR_MIPMAP_LINEAR},Ne={[Ju]:r.NEVER,[id]:r.ALWAYS,[Ku]:r.LESS,[Fs]:r.LEQUAL,[Qu]:r.EQUAL,[Os]:r.GEQUAL,[ed]:r.GREATER,[td]:r.NOTEQUAL};function ie(P,y){if(y.type===ci&&e.has("OES_texture_float_linear")===!1&&(y.magFilter===xt||y.magFilter===Ka||y.magFilter===wn||y.magFilter===xi||y.minFilter===xt||y.minFilter===Ka||y.minFilter===wn||y.minFilter===xi)&&Pe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(P,r.TEXTURE_WRAP_S,Me[y.wrapS]),r.texParameteri(P,r.TEXTURE_WRAP_T,Me[y.wrapT]),(P===r.TEXTURE_3D||P===r.TEXTURE_2D_ARRAY)&&r.texParameteri(P,r.TEXTURE_WRAP_R,Me[y.wrapR]),r.texParameteri(P,r.TEXTURE_MAG_FILTER,pe[y.magFilter]),r.texParameteri(P,r.TEXTURE_MIN_FILTER,pe[y.minFilter]),y.compareFunction&&(r.texParameteri(P,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(P,r.TEXTURE_COMPARE_FUNC,Ne[y.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===bt||y.minFilter!==wn&&y.minFilter!==xi||y.type===ci&&e.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");r.texParameterf(P,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,n.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function oe(P,y){let G=!1;P.__webglInit===void 0&&(P.__webglInit=!0,y.addEventListener("dispose",A));const j=y.source;let J=p.get(j);J===void 0&&(J={},p.set(j,J));const le=U(y);if(le!==P.__cacheKey){J[le]===void 0&&(J[le]={texture:r.createTexture(),usedTimes:0},s.memory.textures++,G=!0),J[le].usedTimes++;const he=J[P.__cacheKey];he!==void 0&&(J[P.__cacheKey].usedTimes--,he.usedTimes===0&&T(y)),P.__cacheKey=le,P.__webglTexture=J[le].texture}return G}function Y(P,y,G){return Math.floor(Math.floor(P/G)/y)}function K(P,y,G,j){const J=P.updateRanges;if(J.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,y.width,y.height,G,j,y.data);else{J.sort((ce,be)=>ce.start-be.start);let le=0;for(let ce=1;ce<J.length;ce++){const be=J[le],re=J[ce],De=be.start+be.count,Ae=Y(re.start,y.width,4),Ue=Y(be.start,y.width,4);re.start<=De+1&&Ae===Ue&&Y(re.start+re.count-1,y.width,4)===Ae?be.count=Math.max(be.count,re.start+re.count-be.start):(++le,J[le]=re)}J.length=le+1;const he=t.getParameter(r.UNPACK_ROW_LENGTH),z=t.getParameter(r.UNPACK_SKIP_PIXELS),se=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,y.width);for(let ce=0,be=J.length;ce<be;ce++){const re=J[ce],De=Math.floor(re.start/4),Ae=Math.ceil(re.count/4),Ue=De%y.width,Oe=Math.floor(De/y.width),k=Ae;t.pixelStorei(r.UNPACK_SKIP_PIXELS,Ue),t.pixelStorei(r.UNPACK_SKIP_ROWS,Oe),t.texSubImage2D(r.TEXTURE_2D,0,Ue,Oe,k,1,G,j,y.data)}P.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,he),t.pixelStorei(r.UNPACK_SKIP_PIXELS,z),t.pixelStorei(r.UNPACK_SKIP_ROWS,se)}}function me(P,y,G){let j=r.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(j=r.TEXTURE_2D_ARRAY),y.isData3DTexture&&(j=r.TEXTURE_3D);const J=oe(P,y),le=y.source;t.bindTexture(j,P.__webglTexture,r.TEXTURE0+G);const he=i.get(le);if(le.version!==he.__version||J===!0){if(t.activeTexture(r.TEXTURE0+G),!(typeof ImageBitmap<"u"&&y.image instanceof ImageBitmap)){const ee=He.getPrimaries(He.workingColorSpace),ne=y.colorSpace===Ui?null:He.getPrimaries(y.colorSpace),fe=y.colorSpace===Ui||ee===ne?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,fe)}t.pixelStorei(r.UNPACK_ALIGNMENT,y.unpackAlignment);let z=f(y.image,!1,n.maxTextureSize);z=wt(y,z);const se=a.convert(y.format,y.colorSpace),ce=a.convert(y.type);let be=x(y.internalFormat,se,ce,y.normalized,y.colorSpace,y.isVideoTexture);ie(j,y);let re;const De=y.mipmaps,Ae=y.isVideoTexture!==!0,Ue=he.__version===void 0||J===!0,Oe=le.dataReady,k=E(y,z);if(y.isDepthTexture)be=S(y.format===qi,y.type),Ue&&(Ae?t.texStorage2D(r.TEXTURE_2D,1,be,z.width,z.height):t.texImage2D(r.TEXTURE_2D,0,be,z.width,z.height,0,se,ce,null));else if(y.isDataTexture)if(De.length>0){Ae&&Ue&&t.texStorage2D(r.TEXTURE_2D,k,be,De[0].width,De[0].height);for(let ee=0,ne=De.length;ee<ne;ee++)re=De[ee],Ae?Oe&&t.texSubImage2D(r.TEXTURE_2D,ee,0,0,re.width,re.height,se,ce,re.data):t.texImage2D(r.TEXTURE_2D,ee,be,re.width,re.height,0,se,ce,re.data);y.generateMipmaps=!1}else Ae?(Ue&&t.texStorage2D(r.TEXTURE_2D,k,be,z.width,z.height),Oe&&K(y,z,se,ce)):t.texImage2D(r.TEXTURE_2D,0,be,z.width,z.height,0,se,ce,z.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Ae&&Ue&&t.texStorage3D(r.TEXTURE_2D_ARRAY,k,be,De[0].width,De[0].height,z.depth);for(let ee=0,ne=De.length;ee<ne;ee++)if(re=De[ee],y.format!==Yt)if(se!==null)if(Ae){if(Oe)if(y.layerUpdates.size>0){const fe=_c(re.width,re.height,y.format,y.type);for(const xe of y.layerUpdates){const te=re.data.subarray(xe*fe/re.data.BYTES_PER_ELEMENT,(xe+1)*fe/re.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ee,0,0,xe,re.width,re.height,1,se,te)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ee,0,0,0,re.width,re.height,z.depth,se,re.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ee,be,re.width,re.height,z.depth,0,re.data,0,0);else Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ae?Oe&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ee,0,0,0,re.width,re.height,z.depth,se,ce,re.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ee,be,re.width,re.height,z.depth,0,se,ce,re.data);y.layerUpdates.size>0&&y.clearLayerUpdates()}else{Ae&&Ue&&t.texStorage2D(r.TEXTURE_2D,k,be,De[0].width,De[0].height);for(let ee=0,ne=De.length;ee<ne;ee++)re=De[ee],y.format!==Yt?se!==null?Ae?Oe&&t.compressedTexSubImage2D(r.TEXTURE_2D,ee,0,0,re.width,re.height,se,re.data):t.compressedTexImage2D(r.TEXTURE_2D,ee,be,re.width,re.height,0,re.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ae?Oe&&t.texSubImage2D(r.TEXTURE_2D,ee,0,0,re.width,re.height,se,ce,re.data):t.texImage2D(r.TEXTURE_2D,ee,be,re.width,re.height,0,se,ce,re.data)}else if(y.isDataArrayTexture)if(Ae){if(Ue&&t.texStorage3D(r.TEXTURE_2D_ARRAY,k,be,z.width,z.height,z.depth),Oe)if(y.layerUpdates.size>0){const ee=_c(z.width,z.height,y.format,y.type);for(const ne of y.layerUpdates){const fe=z.data.subarray(ne*ee/z.data.BYTES_PER_ELEMENT,(ne+1)*ee/z.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,ne,z.width,z.height,1,se,ce,fe)}y.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,z.width,z.height,z.depth,se,ce,z.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,be,z.width,z.height,z.depth,0,se,ce,z.data);else if(y.isData3DTexture)Ae?(Ue&&t.texStorage3D(r.TEXTURE_3D,k,be,z.width,z.height,z.depth),Oe&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,z.width,z.height,z.depth,se,ce,z.data)):t.texImage3D(r.TEXTURE_3D,0,be,z.width,z.height,z.depth,0,se,ce,z.data);else if(y.isFramebufferTexture){if(Ue)if(Ae)t.texStorage2D(r.TEXTURE_2D,k,be,z.width,z.height);else{let ee=z.width,ne=z.height;for(let fe=0;fe<k;fe++)t.texImage2D(r.TEXTURE_2D,fe,be,ee,ne,0,se,ce,null),ee>>=1,ne>>=1}}else if(y.isHTMLTexture){if("texElementImage2D"in r){const ee=r.canvas;if(ee.hasAttribute("layoutsubtree")||ee.setAttribute("layoutsubtree","true"),z.parentNode!==ee){ee.appendChild(z),u.add(y),ee.onpaint=ne=>{const fe=ne.changedElements;for(const xe of u)fe.includes(xe.image)&&(xe.needsUpdate=!0)},ee.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,z);else{const ne=r.RGBA,fe=r.RGBA,xe=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,ne,fe,xe,z)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(De.length>0){if(Ae&&Ue){const ee=Ye(De[0]);t.texStorage2D(r.TEXTURE_2D,k,be,ee.width,ee.height)}for(let ee=0,ne=De.length;ee<ne;ee++)re=De[ee],Ae?Oe&&t.texSubImage2D(r.TEXTURE_2D,ee,0,0,se,ce,re):t.texImage2D(r.TEXTURE_2D,ee,be,se,ce,re);y.generateMipmaps=!1}else if(Ae){if(Ue){const ee=Ye(z);t.texStorage2D(r.TEXTURE_2D,k,be,ee.width,ee.height)}Oe&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,se,ce,z)}else t.texImage2D(r.TEXTURE_2D,0,be,se,ce,z);g(y)&&M(j),he.__version=le.version,y.onUpdate&&y.onUpdate(y)}P.__version=y.version}function Ce(P,y,G){if(y.image.length!==6)return;const j=oe(P,y),J=y.source;t.bindTexture(r.TEXTURE_CUBE_MAP,P.__webglTexture,r.TEXTURE0+G);const le=i.get(J);if(J.version!==le.__version||j===!0){t.activeTexture(r.TEXTURE0+G);const he=He.getPrimaries(He.workingColorSpace),z=y.colorSpace===Ui?null:He.getPrimaries(y.colorSpace),se=y.colorSpace===Ui||he===z?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,y.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,y.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,se);const ce=y.isCompressedTexture||y.image[0].isCompressedTexture,be=y.image[0]&&y.image[0].isDataTexture,re=[];for(let te=0;te<6;te++)!ce&&!be?re[te]=f(y.image[te],!0,n.maxCubemapSize):re[te]=be?y.image[te].image:y.image[te],re[te]=wt(y,re[te]);const De=re[0],Ae=a.convert(y.format,y.colorSpace),Ue=a.convert(y.type),Oe=x(y.internalFormat,Ae,Ue,y.normalized,y.colorSpace),k=y.isVideoTexture!==!0,ee=le.__version===void 0||j===!0,ne=J.dataReady;let fe=E(y,De);ie(r.TEXTURE_CUBE_MAP,y);let xe;if(ce){k&&ee&&t.texStorage2D(r.TEXTURE_CUBE_MAP,fe,Oe,De.width,De.height);for(let te=0;te<6;te++){xe=re[te].mipmaps;for(let Re=0;Re<xe.length;Re++){const ve=xe[Re];y.format!==Yt?Ae!==null?k?ne&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re,0,0,ve.width,ve.height,Ae,ve.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re,Oe,ve.width,ve.height,0,ve.data):Pe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?ne&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re,0,0,ve.width,ve.height,Ae,Ue,ve.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re,Oe,ve.width,ve.height,0,Ae,Ue,ve.data)}}}else{if(xe=y.mipmaps,k&&ee){xe.length>0&&fe++;const te=Ye(re[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,fe,Oe,te.width,te.height)}for(let te=0;te<6;te++)if(be){k?ne&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,re[te].width,re[te].height,Ae,Ue,re[te].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Oe,re[te].width,re[te].height,0,Ae,Ue,re[te].data);for(let Re=0;Re<xe.length;Re++){const ve=xe[Re].image[te].image;k?ne&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re+1,0,0,ve.width,ve.height,Ae,Ue,ve.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re+1,Oe,ve.width,ve.height,0,Ae,Ue,ve.data)}}else{k?ne&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,0,0,Ae,Ue,re[te]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,0,Oe,Ae,Ue,re[te]);for(let Re=0;Re<xe.length;Re++){const ve=xe[Re];k?ne&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re+1,0,0,Ae,Ue,ve.image[te]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+te,Re+1,Oe,Ae,Ue,ve.image[te])}}}g(y)&&M(r.TEXTURE_CUBE_MAP),le.__version=J.version,y.onUpdate&&y.onUpdate(y)}P.__version=y.version}function ge(P,y,G,j,J,le){const he=a.convert(G.format,G.colorSpace),z=a.convert(G.type),se=x(G.internalFormat,he,z,G.normalized,G.colorSpace),ce=i.get(y),be=i.get(G);if(be.__renderTarget=y,!ce.__hasExternalTextures){const re=Math.max(1,y.width>>le),De=Math.max(1,y.height>>le);J===r.TEXTURE_3D||J===r.TEXTURE_2D_ARRAY?t.texImage3D(J,le,se,re,De,y.depth,0,he,z,null):t.texImage2D(J,le,se,re,De,0,he,z,null)}t.bindFramebuffer(r.FRAMEBUFFER,P),ut(y)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,j,J,be.__webglTexture,0,rt(y)):(J===r.TEXTURE_2D||J>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,j,J,be.__webglTexture,le),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ee(P,y,G){if(r.bindRenderbuffer(r.RENDERBUFFER,P),y.depthBuffer){const j=y.depthTexture,J=j&&j.isDepthTexture?j.type:null,le=S(y.stencilBuffer,J),he=y.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;ut(y)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,rt(y),le,y.width,y.height):G?r.renderbufferStorageMultisample(r.RENDERBUFFER,rt(y),le,y.width,y.height):r.renderbufferStorage(r.RENDERBUFFER,le,y.width,y.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,he,r.RENDERBUFFER,P)}else{const j=y.textures;for(let J=0;J<j.length;J++){const le=j[J],he=a.convert(le.format,le.colorSpace),z=a.convert(le.type),se=x(le.internalFormat,he,z,le.normalized,le.colorSpace);ut(y)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,rt(y),se,y.width,y.height):G?r.renderbufferStorageMultisample(r.RENDERBUFFER,rt(y),se,y.width,y.height):r.renderbufferStorage(r.RENDERBUFFER,se,y.width,y.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function Ze(P,y,G){const j=y.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,P),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const J=i.get(y.depthTexture);if(J.__renderTarget=y,(!J.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),j){if(J.__webglInit===void 0&&(J.__webglInit=!0,y.depthTexture.addEventListener("dispose",A)),J.__webglTexture===void 0){J.__webglTexture=r.createTexture(),t.bindTexture(r.TEXTURE_CUBE_MAP,J.__webglTexture),ie(r.TEXTURE_CUBE_MAP,y.depthTexture);const ce=a.convert(y.depthTexture.format),be=a.convert(y.depthTexture.type);let re;y.depthTexture.format===yi?re=r.DEPTH_COMPONENT24:y.depthTexture.format===qi&&(re=r.DEPTH24_STENCIL8);for(let De=0;De<6;De++)r.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+De,0,re,y.width,y.height,0,ce,be,null)}}else Z(y.depthTexture,0);const le=J.__webglTexture,he=rt(y),z=j?r.TEXTURE_CUBE_MAP_POSITIVE_X+G:r.TEXTURE_2D,se=y.depthTexture.format===qi?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(y.depthTexture.format===yi)ut(y)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,se,z,le,0,he):r.framebufferTexture2D(r.FRAMEBUFFER,se,z,le,0);else if(y.depthTexture.format===qi)ut(y)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,se,z,le,0,he):r.framebufferTexture2D(r.FRAMEBUFFER,se,z,le,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function qe(P){const y=i.get(P),G=P.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==P.depthTexture){const j=P.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),j){const J=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,j.removeEventListener("dispose",J)};j.addEventListener("dispose",J),y.__depthDisposeCallback=J}y.__boundDepthTexture=j}if(P.depthTexture&&!y.__autoAllocateDepthBuffer)if(G)for(let j=0;j<6;j++)Ze(y.__webglFramebuffer[j],P,j);else{const j=P.texture.mipmaps;j&&j.length>0?Ze(y.__webglFramebuffer[0],P,0):Ze(y.__webglFramebuffer,P,0)}else if(G){y.__webglDepthbuffer=[];for(let j=0;j<6;j++)if(t.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer[j]),y.__webglDepthbuffer[j]===void 0)y.__webglDepthbuffer[j]=r.createRenderbuffer(),Ee(y.__webglDepthbuffer[j],P,!1);else{const J=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,le=y.__webglDepthbuffer[j];r.bindRenderbuffer(r.RENDERBUFFER,le),r.framebufferRenderbuffer(r.FRAMEBUFFER,J,r.RENDERBUFFER,le)}}else{const j=P.texture.mipmaps;if(j&&j.length>0?t.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=r.createRenderbuffer(),Ee(y.__webglDepthbuffer,P,!1);else{const J=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,le=y.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,le),r.framebufferRenderbuffer(r.FRAMEBUFFER,J,r.RENDERBUFFER,le)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Fe(P,y,G){const j=i.get(P);y!==void 0&&ge(j.__webglFramebuffer,P,P.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),G!==void 0&&qe(P)}function vt(P){const y=P.texture,G=i.get(P),j=i.get(y);P.addEventListener("dispose",_);const J=P.textures,le=P.isWebGLCubeRenderTarget===!0,he=J.length>1;if(he||(j.__webglTexture===void 0&&(j.__webglTexture=r.createTexture()),j.__version=y.version,s.memory.textures++),le){G.__webglFramebuffer=[];for(let z=0;z<6;z++)if(y.mipmaps&&y.mipmaps.length>0){G.__webglFramebuffer[z]=[];for(let se=0;se<y.mipmaps.length;se++)G.__webglFramebuffer[z][se]=r.createFramebuffer()}else G.__webglFramebuffer[z]=r.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){G.__webglFramebuffer=[];for(let z=0;z<y.mipmaps.length;z++)G.__webglFramebuffer[z]=r.createFramebuffer()}else G.__webglFramebuffer=r.createFramebuffer();if(he)for(let z=0,se=J.length;z<se;z++){const ce=i.get(J[z]);ce.__webglTexture===void 0&&(ce.__webglTexture=r.createTexture(),s.memory.textures++)}if(P.samples>0&&ut(P)===!1){G.__webglMultisampledFramebuffer=r.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let z=0;z<J.length;z++){const se=J[z];G.__webglColorRenderbuffer[z]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,G.__webglColorRenderbuffer[z]);const ce=a.convert(se.format,se.colorSpace),be=a.convert(se.type),re=x(se.internalFormat,ce,be,se.normalized,se.colorSpace,P.isXRRenderTarget===!0),De=rt(P);r.renderbufferStorageMultisample(r.RENDERBUFFER,De,re,P.width,P.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+z,r.RENDERBUFFER,G.__webglColorRenderbuffer[z])}r.bindRenderbuffer(r.RENDERBUFFER,null),P.depthBuffer&&(G.__webglDepthRenderbuffer=r.createRenderbuffer(),Ee(G.__webglDepthRenderbuffer,P,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(le){t.bindTexture(r.TEXTURE_CUBE_MAP,j.__webglTexture),ie(r.TEXTURE_CUBE_MAP,y);for(let z=0;z<6;z++)if(y.mipmaps&&y.mipmaps.length>0)for(let se=0;se<y.mipmaps.length;se++)ge(G.__webglFramebuffer[z][se],P,y,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+z,se);else ge(G.__webglFramebuffer[z],P,y,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+z,0);g(y)&&M(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(he){for(let z=0,se=J.length;z<se;z++){const ce=J[z],be=i.get(ce);let re=r.TEXTURE_2D;(P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(re=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(re,be.__webglTexture),ie(re,ce),ge(G.__webglFramebuffer,P,ce,r.COLOR_ATTACHMENT0+z,re,0),g(ce)&&M(re)}t.unbindTexture()}else{let z=r.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(z=P.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(z,j.__webglTexture),ie(z,y),y.mipmaps&&y.mipmaps.length>0)for(let se=0;se<y.mipmaps.length;se++)ge(G.__webglFramebuffer[se],P,y,r.COLOR_ATTACHMENT0,z,se);else ge(G.__webglFramebuffer,P,y,r.COLOR_ATTACHMENT0,z,0);g(y)&&M(z),t.unbindTexture()}P.depthBuffer&&qe(P)}function Mt(P){const y=P.textures;for(let G=0,j=y.length;G<j;G++){const J=y[G];if(g(J)){const le=w(P),he=i.get(J).__webglTexture;t.bindTexture(le,he),M(le),t.unbindTexture()}}}const ht=[],_t=[];function Dt(P){if(P.samples>0){if(ut(P)===!1){const y=P.textures,G=P.width,j=P.height;let J=r.COLOR_BUFFER_BIT;const le=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,he=i.get(P),z=y.length>1;if(z)for(let ce=0;ce<y.length;ce++)t.bindFramebuffer(r.FRAMEBUFFER,he.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ce,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,he.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ce,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,he.__webglMultisampledFramebuffer);const se=P.texture.mipmaps;se&&se.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,he.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,he.__webglFramebuffer);for(let ce=0;ce<y.length;ce++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(J|=r.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(J|=r.STENCIL_BUFFER_BIT)),z){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,he.__webglColorRenderbuffer[ce]);const be=i.get(y[ce]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,be,0)}r.blitFramebuffer(0,0,G,j,0,0,G,j,J,r.NEAREST),c===!0&&(ht.length=0,_t.length=0,ht.push(r.COLOR_ATTACHMENT0+ce),P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&(ht.push(le),_t.push(le),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,_t)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ht))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),z)for(let ce=0;ce<y.length;ce++){t.bindFramebuffer(r.FRAMEBUFFER,he.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+ce,r.RENDERBUFFER,he.__webglColorRenderbuffer[ce]);const be=i.get(y[ce]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,he.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+ce,r.TEXTURE_2D,be,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,he.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.storeMultisampledDepthBuffer===!1&&c){const y=P.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[y])}}}function rt(P){return Math.min(n.maxSamples,P.samples)}function ut(P){const y=i.get(P);return P.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function B(P){const y=s.render.frame;d.get(P)!==y&&(d.set(P,y),P.update())}function wt(P,y){const G=P.colorSpace,j=P.format,J=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||G!==Wr&&G!==Ui&&(He.getTransfer(G)===$e?(j!==Yt||J!==Ht)&&Pe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):Xe("WebGLTextures: Unsupported texture color space:",G)),y}function Ye(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(l.width=P.naturalWidth||P.width,l.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(l.width=P.displayWidth,l.height=P.displayHeight):(l.width=P.width,l.height=P.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=I,this.getTextureUnits=D,this.setTextureUnits=N,this.setTexture2D=Z,this.setTexture2DArray=H,this.setTexture3D=q,this.setTextureCube=Q,this.rebindTextures=Fe,this.setupRenderTarget=vt,this.updateRenderTargetMipmap=Mt,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=qe,this.setupFrameBufferTexture=ge,this.useMultisampledRTT=ut,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function D0(r,e){function t(i,n=Ui){let a;const s=He.getTransfer(n);if(i===Ht)return r.UNSIGNED_BYTE;if(i===es)return r.UNSIGNED_SHORT_4_4_4_4;if(i===ts)return r.UNSIGNED_SHORT_5_5_5_1;if(i===Rl)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===Cl)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===El)return r.BYTE;if(i===Al)return r.SHORT;if(i===Gr)return r.UNSIGNED_SHORT;if(i===Qa)return r.INT;if(i===li)return r.UNSIGNED_INT;if(i===ci)return r.FLOAT;if(i===hi)return r.HALF_FLOAT;if(i===Ll)return r.ALPHA;if(i===Pl)return r.RGB;if(i===Yt)return r.RGBA;if(i===yi)return r.DEPTH_COMPONENT;if(i===qi)return r.DEPTH_STENCIL;if(i===Dl)return r.RED;if(i===is)return r.RED_INTEGER;if(i===ji)return r.RG;if(i===rs)return r.RG_INTEGER;if(i===ns)return r.RGBA_INTEGER;if(i===Tn||i===En||i===An||i===Rn)if(s===$e)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Tn)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===En)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===An)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Rn)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Tn)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===En)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===An)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Rn)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===as||i===ss||i===os||i===ls)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===as)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ss)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===os)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ls)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===cs||i===hs||i===us||i===ds||i===ps||i===Cn||i===fs)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===cs||i===hs)return s===$e?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===us)return s===$e?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===ds)return a.COMPRESSED_R11_EAC;if(i===ps)return a.COMPRESSED_SIGNED_R11_EAC;if(i===Cn)return a.COMPRESSED_RG11_EAC;if(i===fs)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===ms||i===gs||i===vs||i===_s||i===xs||i===ys||i===Ms||i===Ss||i===bs||i===ws||i===Ts||i===Es||i===As||i===Rs)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===ms)return s===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===gs)return s===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===vs)return s===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===_s)return s===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===xs)return s===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===ys)return s===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ms)return s===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ss)return s===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===bs)return s===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ws)return s===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ts)return s===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Es)return s===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===As)return s===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Rs)return s===$e?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Cs||i===Ls||i===Ps)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===Cs)return s===$e?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ls)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ps)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ds||i===Us||i===Ln||i===Is)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===Ds)return a.COMPRESSED_RED_RGTC1_EXT;if(i===Us)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ln)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Is)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Vr?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:t}}const U0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,I0=`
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

}`;class N0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new uc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new di({vertexShader:U0,fragmentShader:I0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new ei(new va(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class F0 extends Yi{constructor(e,t){super();const i=this;let n=null,a=1,s=null,o="local-floor",c=1,l=null,d=null,u=null,h=null,p=null,m=null;const v=typeof XRWebGLBinding<"u",f=new N0,g={},M=t.getContextAttributes();let w=null,x=null;const S=[],E=[],A=new Ge;let _=null,R=null;const T=new Wt;T.viewport=new it;const C=new Wt;C.viewport=new it;const L=[T,C],I=new Vd;let D=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let K=S[Y];return K===void 0&&(K=new js,S[Y]=K),K.getTargetRaySpace()},this.getControllerGrip=function(Y){let K=S[Y];return K===void 0&&(K=new js,S[Y]=K),K.getGripSpace()},this.getHand=function(Y){let K=S[Y];return K===void 0&&(K=new js,S[Y]=K),K.getHandSpace()};function F(Y){const K=E.indexOf(Y.inputSource);if(K===-1)return;const me=S[K];me!==void 0&&(me.update(Y.inputSource,Y.frame,l||s),me.dispatchEvent({type:Y.type,data:Y.inputSource}))}function U(){n.removeEventListener("select",F),n.removeEventListener("selectstart",F),n.removeEventListener("selectend",F),n.removeEventListener("squeeze",F),n.removeEventListener("squeezestart",F),n.removeEventListener("squeezeend",F),n.removeEventListener("end",U),n.removeEventListener("inputsourceschange",Z);for(let Y=0;Y<S.length;Y++){const K=E[Y];K!==null&&(E[Y]=null,S[Y].disconnect(K))}D=null,N=null,f.reset();for(const Y in g)delete g[Y];if(e.setRenderTarget(w),p=null,h=null,u=null,n=null,x=null,oe.stop(),i.isPresenting=!1,e.setPixelRatio(_),e.setSize(A.width,A.height,!1),R!==null){const Y=R.camera;Y.fov=R.fov,Y.zoom=R.zoom,Y.updateProjectionMatrix(),R=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){a=Y,i.isPresenting===!0&&Pe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&Pe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||s},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(n,t)),u},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(Y){if(n=Y,n!==null){if(w=e.getRenderTarget(),n.addEventListener("select",F),n.addEventListener("selectstart",F),n.addEventListener("selectend",F),n.addEventListener("squeeze",F),n.addEventListener("squeezestart",F),n.addEventListener("squeezeend",F),n.addEventListener("end",U),n.addEventListener("inputsourceschange",Z),M.xrCompatible!==!0&&await t.makeXRCompatible(),_=e.getPixelRatio(),e.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let K=null,me=null,Ce=null;M.depth&&(Ce=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,K=M.stencil?qi:yi,me=M.stencil?Vr:li);const ge={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:a};u=this.getBinding(),h=u.createProjectionLayer(ge),n.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),x=new $t(h.textureWidth,h.textureHeight,{format:Yt,type:Ht,depthTexture:new tn(h.textureWidth,h.textureHeight,me,void 0,void 0,void 0,void 0,void 0,void 0,K),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const K={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(n,t,K),n.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),x=new $t(p.framebufferWidth,p.framebufferHeight,{format:Yt,type:Ht,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(c),l=null,s=await n.requestReferenceSpace(o),oe.setContext(n),oe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return f.getDepthTexture()};function Z(Y){for(let K=0;K<Y.removed.length;K++){const me=Y.removed[K],Ce=E.indexOf(me);Ce>=0&&(E[Ce]=null,S[Ce].disconnect(me))}for(let K=0;K<Y.added.length;K++){const me=Y.added[K];let Ce=E.indexOf(me);if(Ce===-1){for(let Ee=0;Ee<S.length;Ee++)if(Ee>=E.length){E.push(me),Ce=Ee;break}else if(E[Ee]===null){E[Ee]=me,Ce=Ee;break}if(Ce===-1)break}const ge=S[Ce];ge&&ge.connect(me)}}const H=new X,q=new X;function Q(Y,K,me){H.setFromMatrixPosition(K.matrixWorld),q.setFromMatrixPosition(me.matrixWorld);const Ce=H.distanceTo(q),ge=K.projectionMatrix.elements,Ee=me.projectionMatrix.elements,Ze=ge[14]/(ge[10]-1),qe=ge[14]/(ge[10]+1),Fe=(ge[9]+1)/ge[5],vt=(ge[9]-1)/ge[5],Mt=(ge[8]-1)/ge[0],ht=(Ee[8]+1)/Ee[0],_t=Ze*Mt,Dt=Ze*ht,rt=Ce/(-Mt+ht),ut=rt*-Mt;if(K.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(ut),Y.translateZ(rt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),ge[10]===-1)Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse);else{const B=Ze+rt,wt=qe+rt,Ye=_t-ut,P=Dt+(Ce-ut),y=Fe*qe/wt*B,G=vt*qe/wt*B;Y.projectionMatrix.makePerspective(Ye,P,y,G,B,wt),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function Me(Y,K){K===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(K.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(n===null)return;let K=Y.near,me=Y.far;f.texture!==null&&(f.depthNear>0&&(K=f.depthNear),f.depthFar>0&&(me=f.depthFar)),I.near=C.near=T.near=K,I.far=C.far=T.far=me,(D!==I.near||N!==I.far)&&(n.updateRenderState({depthNear:I.near,depthFar:I.far}),D=I.near,N=I.far),I.layers.mask=Y.layers.mask|6,T.layers.mask=I.layers.mask&-5,C.layers.mask=I.layers.mask&-3;const Ce=Y.parent,ge=I.cameras;Me(I,Ce);for(let Ee=0;Ee<ge.length;Ee++)Me(ge[Ee],Ce);ge.length===2?Q(I,T,C):I.projectionMatrix.copy(T.projectionMatrix),R===null&&Y.isPerspectiveCamera&&(R={camera:Y,fov:Y.fov,zoom:Y.zoom}),pe(Y,I,Ce)};function pe(Y,K,me){me===null?Y.matrix.copy(K.matrixWorld):(Y.matrix.copy(me.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(K.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(K.projectionMatrix),Y.projectionMatrixInverse.copy(K.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Bs*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(h===null&&p===null))return c},this.setFoveation=function(Y){c=Y,h!==null&&(h.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return f.texture!==null},this.getDepthSensingMesh=function(){return f.getMesh(I)},this.getCameraTexture=function(Y){return g[Y]};let Ne=null;function ie(Y,K){if(d=K.getViewerPose(l||s),m=K,d!==null){const me=d.views;p!==null&&(e.setRenderTargetFramebuffer(x,p.framebuffer),e.setRenderTarget(x));let Ce=!1;me.length!==I.cameras.length&&(I.cameras.length=0,Ce=!0);for(let Ee=0;Ee<me.length;Ee++){const Ze=me[Ee];let qe=null;if(p!==null)qe=p.getViewport(Ze);else{const vt=u.getViewSubImage(h,Ze);qe=vt.viewport,Ee===0&&(e.setRenderTargetTextures(x,vt.colorTexture,vt.depthStencilTexture),e.setRenderTarget(x))}let Fe=L[Ee];Fe===void 0&&(Fe=new Wt,Fe.layers.enable(Ee),Fe.viewport=new it,L[Ee]=Fe),Fe.matrix.fromArray(Ze.transform.matrix),Fe.matrix.decompose(Fe.position,Fe.quaternion,Fe.scale),Fe.projectionMatrix.fromArray(Ze.projectionMatrix),Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert(),Fe.viewport.set(qe.x,qe.y,qe.width,qe.height),Ee===0&&(I.matrix.copy(Fe.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),Ce===!0&&I.cameras.push(Fe)}const ge=n.enabledFeatures;if(ge&&ge.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&v){u=i.getBinding();const Ee=u.getDepthInformation(me[0]);Ee&&Ee.isValid&&Ee.texture&&f.init(Ee,n.renderState)}if(ge&&ge.includes("camera-access")&&v){e.state.unbindTexture(),u=i.getBinding();for(let Ee=0;Ee<me.length;Ee++){const Ze=me[Ee].camera;if(Ze){let qe=g[Ze];qe||(qe=new uc,g[Ze]=qe);const Fe=u.getCameraImage(Ze);qe.sourceTexture=Fe}}}}for(let me=0;me<S.length;me++){const Ce=E[me],ge=S[me];Ce!==null&&ge!==void 0&&ge.update(Ce,K,l||s)}Ne&&Ne(Y,K),K.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:K}),m=null}const oe=new xc;oe.setAnimationLoop(ie),this.setAnimationLoop=function(Y){Ne=Y},this.dispose=function(){}}}const O0=new ot,Yc=new Ie;Yc.set(-1,0,0,0,1,0,0,0,1);function k0(r,e){function t(f,g){f.matrixAutoUpdate===!0&&f.updateMatrix(),g.value.copy(f.matrix)}function i(f,g){g.color.getRGB(f.fogColor.value,pc(r)),g.isFog?(f.fogNear.value=g.near,f.fogFar.value=g.far):g.isFogExp2&&(f.fogDensity.value=g.density)}function n(f,g,M,w,x){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?a(f,g):g.isMeshLambertMaterial?(a(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(a(f,g),u(f,g)):g.isMeshPhongMaterial?(a(f,g),d(f,g),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(a(f,g),h(f,g),g.isMeshPhysicalMaterial&&p(f,g,x)):g.isMeshMatcapMaterial?(a(f,g),m(f,g)):g.isMeshDepthMaterial?a(f,g):g.isMeshDistanceMaterial?(a(f,g),v(f,g)):g.isMeshNormalMaterial?a(f,g):g.isLineBasicMaterial?(s(f,g),g.isLineDashedMaterial&&o(f,g)):g.isPointsMaterial?c(f,g,M,w):g.isSpriteMaterial?l(f,g):g.isShadowMaterial?(f.color.value.copy(g.color),f.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function a(f,g){f.opacity.value=g.opacity,g.color&&f.diffuse.value.copy(g.color),g.emissive&&f.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(f.map.value=g.map,t(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.bumpMap&&(f.bumpMap.value=g.bumpMap,t(g.bumpMap,f.bumpMapTransform),f.bumpScale.value=g.bumpScale,g.side===Ut&&(f.bumpScale.value*=-1)),g.normalMap&&(f.normalMap.value=g.normalMap,t(g.normalMap,f.normalMapTransform),f.normalScale.value.copy(g.normalScale),g.side===Ut&&f.normalScale.value.negate()),g.displacementMap&&(f.displacementMap.value=g.displacementMap,t(g.displacementMap,f.displacementMapTransform),f.displacementScale.value=g.displacementScale,f.displacementBias.value=g.displacementBias),g.emissiveMap&&(f.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,f.emissiveMapTransform)),g.specularMap&&(f.specularMap.value=g.specularMap,t(g.specularMap,f.specularMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest);const M=e.get(g),w=M.envMap,x=M.envMapRotation;w&&(f.envMap.value=w,f.envMapRotation.value.setFromMatrix4(O0.makeRotationFromEuler(x)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&f.envMapRotation.value.premultiply(Yc),f.reflectivity.value=g.reflectivity,f.ior.value=g.ior,f.refractionRatio.value=g.refractionRatio),g.lightMap&&(f.lightMap.value=g.lightMap,f.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,f.lightMapTransform)),g.aoMap&&(f.aoMap.value=g.aoMap,f.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,f.aoMapTransform))}function s(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,g.map&&(f.map.value=g.map,t(g.map,f.mapTransform))}function o(f,g){f.dashSize.value=g.dashSize,f.totalSize.value=g.dashSize+g.gapSize,f.scale.value=g.scale}function c(f,g,M,w){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.size.value=g.size*M,f.scale.value=w*.5,g.map&&(f.map.value=g.map,t(g.map,f.uvTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function l(f,g){f.diffuse.value.copy(g.color),f.opacity.value=g.opacity,f.rotation.value=g.rotation,g.map&&(f.map.value=g.map,t(g.map,f.mapTransform)),g.alphaMap&&(f.alphaMap.value=g.alphaMap,t(g.alphaMap,f.alphaMapTransform)),g.alphaTest>0&&(f.alphaTest.value=g.alphaTest)}function d(f,g){f.specular.value.copy(g.specular),f.shininess.value=Math.max(g.shininess,1e-4)}function u(f,g){g.gradientMap&&(f.gradientMap.value=g.gradientMap)}function h(f,g){f.metalness.value=g.metalness,g.metalnessMap&&(f.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,f.metalnessMapTransform)),f.roughness.value=g.roughness,g.roughnessMap&&(f.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,f.roughnessMapTransform)),g.envMap&&(f.envMapIntensity.value=g.envMapIntensity)}function p(f,g,M){f.ior.value=g.ior,g.sheen>0&&(f.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),f.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(f.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,f.sheenColorMapTransform)),g.sheenRoughnessMap&&(f.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,f.sheenRoughnessMapTransform))),g.clearcoat>0&&(f.clearcoat.value=g.clearcoat,f.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(f.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,f.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(f.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,f.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(f.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,f.clearcoatNormalMapTransform),f.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===Ut&&f.clearcoatNormalScale.value.negate())),g.dispersion>0&&(f.dispersion.value=g.dispersion),g.retroreflectivity>0&&(f.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(f.iridescence.value=g.iridescence,f.iridescenceIOR.value=g.iridescenceIOR,f.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],f.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(f.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,f.iridescenceMapTransform)),g.iridescenceThicknessMap&&(f.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,f.iridescenceThicknessMapTransform))),g.transmission>0&&(f.transmission.value=g.transmission,f.transmissionSamplerMap.value=M.texture,f.transmissionSamplerSize.value.set(M.width,M.height),g.transmissionMap&&(f.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,f.transmissionMapTransform)),f.thickness.value=g.thickness,g.thicknessMap&&(f.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,f.thicknessMapTransform)),f.attenuationDistance.value=g.attenuationDistance,f.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(f.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(f.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,f.anisotropyMapTransform))),f.specularIntensity.value=g.specularIntensity,f.specularColor.value.copy(g.specularColor),g.specularColorMap&&(f.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,f.specularColorMapTransform)),g.specularIntensityMap&&(f.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,f.specularIntensityMapTransform))}function m(f,g){g.matcap&&(f.matcap.value=g.matcap)}function v(f,g){const M=e.get(g).light;f.referencePosition.value.setFromMatrixPosition(M.matrixWorld),f.nearDistance.value=M.shadow.camera.near,f.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function B0(r,e,t,i){let n={},a={},s=[];const o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function c(x,S){const E=S.program;i.uniformBlockBinding(x,E)}function l(x,S){let E=n[x.id];E===void 0&&(f(x),E=d(x),n[x.id]=E,x.addEventListener("dispose",M));const A=S.program;i.updateUBOMapping(x,A);const _=e.render.frame;a[x.id]!==_&&(h(x),a[x.id]=_)}function d(x){const S=u();x.__bindingPointIndex=S;const E=r.createBuffer(),A=x.__size,_=x.usage;return r.bindBuffer(r.UNIFORM_BUFFER,E),r.bufferData(r.UNIFORM_BUFFER,A,_),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,S,E),E}function u(){for(let x=0;x<o;x++)if(s.indexOf(x)===-1)return s.push(x),x;return Xe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(x){const S=n[x.id],E=x.uniforms,A=x.__cache;r.bindBuffer(r.UNIFORM_BUFFER,S);for(let _=0,R=E.length;_<R;_++){const T=E[_];if(Array.isArray(T))for(let C=0,L=T.length;C<L;C++)p(T[C],_,C,A);else p(T,_,0,A)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function p(x,S,E,A){if(v(x,S,E,A)===!0){const _=x.__offset,R=x.value;if(Array.isArray(R)){let T=0;for(let C=0;C<R.length;C++){const L=R[C],I=g(L);m(L,x.__data,T),typeof L!="number"&&typeof L!="boolean"&&!L.isMatrix3&&!ArrayBuffer.isView(L)&&(T+=I.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(R,x.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,_,x.__data)}}function m(x,S,E){typeof x=="number"||typeof x=="boolean"?S[0]=x:x.isMatrix3?(S[0]=x.elements[0],S[1]=x.elements[1],S[2]=x.elements[2],S[3]=0,S[4]=x.elements[3],S[5]=x.elements[4],S[6]=x.elements[5],S[7]=0,S[8]=x.elements[6],S[9]=x.elements[7],S[10]=x.elements[8],S[11]=0):ArrayBuffer.isView(x)?S.set(new x.constructor(x.buffer,x.byteOffset,S.length)):x.toArray(S,E)}function v(x,S,E,A){const _=x.value,R=S+"_"+E;if(A[R]===void 0)return typeof _=="number"||typeof _=="boolean"?A[R]=_:ArrayBuffer.isView(_)?A[R]=_.slice():A[R]=_.clone(),!0;{const T=A[R];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return A[R]=_,!0}else{if(ArrayBuffer.isView(_))return!0;if(T.equals(_)===!1)return T.copy(_),!0}}return!1}function f(x){const S=x.uniforms;let E=0;const A=16;for(let R=0,T=S.length;R<T;R++){const C=Array.isArray(S[R])?S[R]:[S[R]];for(let L=0,I=C.length;L<I;L++){const D=C[L],N=Array.isArray(D.value)?D.value:[D.value];for(let F=0,U=N.length;F<U;F++){const Z=N[F],H=g(Z),q=E%A,Q=q%H.boundary,Me=q+Q;E+=Q,Me!==0&&A-Me<H.storage&&(E+=A-Me),D.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=E,E+=H.storage}}}const _=E%A;return _>0&&(E+=A-_),x.__size=E,x.__cache={},this}function g(x){const S={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(S.boundary=4,S.storage=4):x.isVector2?(S.boundary=8,S.storage=8):x.isVector3||x.isColor?(S.boundary=16,S.storage=12):x.isVector4?(S.boundary=16,S.storage=16):x.isMatrix3?(S.boundary=48,S.storage=48):x.isMatrix4?(S.boundary=64,S.storage=64):x.isTexture?Pe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(x)?(S.boundary=16,S.storage=x.byteLength):Pe("WebGLRenderer: Unsupported uniform value type.",x),S}function M(x){const S=x.target;S.removeEventListener("dispose",M);const E=s.indexOf(S.__bindingPointIndex);s.splice(E,1),r.deleteBuffer(n[S.id]),delete n[S.id],delete a[S.id]}function w(){for(const x in n)r.deleteBuffer(n[x]);s=[],n={},a={}}return{bind:c,update:l,dispose:w}}const z0=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let mi=null;function H0(){return mi===null&&(mi=new Ld(z0,16,16,ji,hi),mi.name="DFG_LUT",mi.minFilter=xt,mi.magFilter=xt,mi.wrapS=_i,mi.wrapT=_i,mi.generateMipmaps=!1,mi.needsUpdate=!0),mi}class G0{constructor(e={}){const{canvas:t=ad(),context:i=null,depth:n=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:p=Ht}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=s;const v=p,f=new Set([ns,rs,is]),g=new Set([Ht,li,Gr,Vr,es,ts]),M=new Uint32Array(4),w=new Int32Array(4),x=new X;let S=null,E=null;const A=[],_=[];let R=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const T=this;let C=!1,L=null,I=null,D=null,N=null;this._outputColorSpace=Gt;let F=0,U=0,Z=null,H=-1,q=null;const Q=new it,Me=new it;let pe=null;const Ne=new We(0);let ie=0,oe=t.width,Y=t.height,K=1,me=null,Ce=null;const ge=new it(0,0,oe,Y),Ee=new it(0,0,oe,Y);let Ze=!1;const qe=new nc;let Fe=!1,vt=!1;const Mt=new ot,ht=new X,_t=new it,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let rt=!1;function ut(){return Z===null?K:1}let B=i;function wt(b,O){return t.getContext(b,O)}let Ye,P,y,G,j,J,le,he,z,se,ce,be,re,De,Ae,Ue,Oe,k,ee,ne,fe,xe,te;try{const b={alpha:!0,depth:n,stencil:a,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Ba}`),t.addEventListener("webglcontextlost",ft,!1),t.addEventListener("webglcontextrestored",je,!1),t.addEventListener("webglcontextcreationerror",qt,!1),B===null){const O="webgl2";if(B=wt(O,b),B===null)throw wt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}Re()}catch(b){throw t.removeEventListener("webglcontextlost",ft,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",qt,!1),Xe("WebGLRenderer: "+b.message),b}function Re(){Ye=new Hm(B),Ye.init(),fe=new D0(B,Ye),P=new Pm(B,Ye,e,fe),y=new L0(B,Ye),P.reversedDepthBuffer&&h&&y.buffers.depth.setReversed(!0),I=B.createFramebuffer(),D=B.createFramebuffer(),N=B.createFramebuffer(),G=new Wm(B),j=new g0,J=new P0(B,Ye,y,j,P,fe,G),le=new zm(T),he=new Xd(B),xe=new Cm(B,he),z=new Gm(B,he,G,xe),se=new qm(B,z,he,xe,G),k=new Xm(B,P,J),Ae=new Dm(j),ce=new m0(T,le,Ye,P,xe,Ae),be=new k0(T,j),re=new _0,De=new w0(Ye),Oe=new Rm(T,le,y,se,m,c),Ue=new C0(T,se,P),te=new B0(B,G,P,y),ee=new Lm(B,Ye,G),ne=new Vm(B,Ye,G),G.programs=ce.programs,T.capabilities=P,T.extensions=Ye,T.properties=j,T.renderLists=re,T.shadowMap=Ue,T.state=y,T.info=G}v!==Ht&&(R=new Ym(v,t.width,t.height,o,n,a));const ve=new F0(T,B);this.xr=ve,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const b=Ye.get("WEBGL_lose_context");b&&b.loseContext()},this.forceContextRestore=function(){const b=Ye.get("WEBGL_lose_context");b&&b.restoreContext()},this.getPixelRatio=function(){return K},this.setPixelRatio=function(b){b!==void 0&&(K=b,this.setSize(oe,Y,!1))},this.getSize=function(b){return b.set(oe,Y)},this.setSize=function(b,O,$=!0){if(ve.isPresenting){Pe("WebGLRenderer: Can't change size while VR device is presenting.");return}oe=b,Y=O,t.width=Math.floor(b*K),t.height=Math.floor(O*K),$===!0&&(t.style.width=b+"px",t.style.height=O+"px"),R!==null&&R.setSize(t.width,t.height),this.setViewport(0,0,b,O)},this.getDrawingBufferSize=function(b){return b.set(oe*K,Y*K).floor()},this.setDrawingBufferSize=function(b,O,$){oe=b,Y=O,K=$,t.width=Math.floor(b*$),t.height=Math.floor(O*$),this.setViewport(0,0,b,O)},this.setEffects=function(b){if(v===Ht){Xe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(b){for(let O=0;O<b.length;O++)if(b[O].isOutputPass===!0){Pe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}R.setEffects(b||[])},this.getCurrentViewport=function(b){return b.copy(Q)},this.getViewport=function(b){return b.copy(ge)},this.setViewport=function(b,O,$,W){b.isVector4?ge.set(b.x,b.y,b.z,b.w):ge.set(b,O,$,W),y.viewport(Q.copy(ge).multiplyScalar(K).round())},this.getScissor=function(b){return b.copy(Ee)},this.setScissor=function(b,O,$,W){b.isVector4?Ee.set(b.x,b.y,b.z,b.w):Ee.set(b,O,$,W),y.scissor(Me.copy(Ee).multiplyScalar(K).round())},this.getScissorTest=function(){return Ze},this.setScissorTest=function(b){y.setScissorTest(Ze=b)},this.setOpaqueSort=function(b){me=b},this.setTransparentSort=function(b){Ce=b},this.getClearColor=function(b){return b.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(b=!0,O=!0,$=!0){let W=0;if(b){let V=!1;if(Z!==null){const ae=Z.texture.format;V=f.has(ae)}if(V){const ae=Z.texture.type,de=g.has(ae),_e=Oe.getClearColor(),Se=Oe.getClearAlpha(),Le=_e.r,Be=_e.g,Ve=_e.b;de?(M[0]=Le,M[1]=Be,M[2]=Ve,M[3]=Se,B.clearBufferuiv(B.COLOR,0,M)):(w[0]=Le,w[1]=Be,w[2]=Ve,w[3]=Se,B.clearBufferiv(B.COLOR,0,w))}else W|=B.COLOR_BUFFER_BIT}O&&(W|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),$&&(W|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),W!==0&&B.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(b){b.setRenderer(this),L=b},this.dispose=function(){t.removeEventListener("webglcontextlost",ft,!1),t.removeEventListener("webglcontextrestored",je,!1),t.removeEventListener("webglcontextcreationerror",qt,!1),Oe.dispose(),re.dispose(),De.dispose(),j.dispose(),le.dispose(),se.dispose(),xe.dispose(),te.dispose(),ce.dispose(),ve.dispose(),ve.removeEventListener("sessionstart",Do),ve.removeEventListener("sessionend",Uo),zi.stop()};function ft(b){b.preventDefault(),Nl("WebGLRenderer: Context Lost."),C=!0}function je(){Nl("WebGLRenderer: Context Restored."),C=!1;const b=G.autoReset,O=Ue.enabled,$=Ue.autoUpdate,W=Ue.needsUpdate,V=Ue.type;Re(),G.autoReset=b,Ue.enabled=O,Ue.autoUpdate=$,Ue.needsUpdate=W,Ue.type=V}function qt(b){Xe("WebGLRenderer: A WebGL context could not be created. Reason: ",b.statusMessage)}function ii(b){const O=b.target;O.removeEventListener("dispose",ii),_h(O)}function _h(b){xh(b),j.remove(b)}function xh(b){const O=j.get(b).programs;O!==void 0&&(O.forEach(function($){ce.releaseProgram($)}),b.isShaderMaterial&&ce.releaseShaderCache(b))}this.renderBufferDirect=function(b,O,$,W,V,ae){O===null&&(O=Dt);const de=V.isMesh&&V.matrixWorld.determinantAffine()<0,_e=Sh(b,O,$,W,V);y.setMaterial(W,de);let Se=$.index,Le=1;if(W.wireframe===!0){if(Se=z.getWireframeAttribute($),Se===void 0)return;Le=2}const Be=$.drawRange,Ve=$.attributes.position;let Te=Be.start*Le,Je=(Be.start+Be.count)*Le;ae!==null&&(Te=Math.max(Te,ae.start*Le),Je=Math.min(Je,(ae.start+ae.count)*Le)),Se!==null?(Te=Math.max(Te,0),Je=Math.min(Je,Se.count)):Ve!=null&&(Te=Math.max(Te,0),Je=Math.min(Je,Ve.count));const dt=Je-Te;if(dt<0||dt===1/0)return;xe.setup(V,W,_e,$,Se);let et,tt=ee;if(Se!==null&&(et=he.get(Se),tt=ne,tt.setIndex(et)),V.isMesh)W.wireframe===!0?(y.setLineWidth(W.wireframeLinewidth*ut()),tt.setMode(B.LINES)):tt.setMode(B.TRIANGLES);else if(V.isLine){let at=W.linewidth;at===void 0&&(at=1),y.setLineWidth(at*ut()),V.isLineSegments?tt.setMode(B.LINES):V.isLineLoop?tt.setMode(B.LINE_LOOP):tt.setMode(B.LINE_STRIP)}else V.isPoints?tt.setMode(B.POINTS):V.isSprite&&tt.setMode(B.TRIANGLES);if(V.isBatchedMesh)if(Ye.get("WEBGL_multi_draw"))tt.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else{const at=V._multiDrawStarts,we=V._multiDrawCounts,Ct=V._multiDrawCount,Hi=Se?he.get(Se).bytesPerElement:1,kt=j.get(W).currentProgram.getUniforms();for(let ri=0;ri<Ct;ri++)kt.setValue(B,"_gl_DrawID",ri),tt.render(at[ri]/Hi,we[ri])}else if(V.isInstancedMesh)tt.renderInstances(Te,dt,V.count);else if($.isInstancedBufferGeometry){const at=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,we=Math.min($.instanceCount,at);tt.renderInstances(Te,dt,we)}else tt.render(Te,dt)};function Po(b,O,$,W){L!==null&&b.isNodeMaterial&&L.setObject(W,b),Fe===!0&&Ae.setState(b,$,!1),b.transparent===!0&&b.side===jt&&b.forceSinglePass===!1?(b.side=Ut,b.needsUpdate=!0,cn(b,O,W),b.side=Wi,b.needsUpdate=!0,cn(b,O,W),b.side=jt):cn(b,O,W)}this.compile=function(b,O,$=null){$===null&&($=b),L!==null&&L.renderStart(b,O,$),E=De.get($),E.init(O),_.push(E),$.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(E.pushLight(V),V.castShadow&&E.pushShadow(V))}),b!==$&&b.traverseVisible(function(V){V.isLight&&V.layers.test(O.layers)&&(E.pushLight(V),V.castShadow&&E.pushShadow(V))}),E.setupLights(),L!==null&&L.updateLights(E.state.lightsArray),vt=this.localClippingEnabled,Fe=Ae.init(this.clippingPlanes,vt),Fe===!0&&Ae.setGlobalState(this.clippingPlanes,O),L!==null&&Ue.render(E.state.shadowsArray,$,O);const W=new Set;return b.traverse(function(V){if(!(V.isMesh||V.isPoints||V.isLine||V.isSprite))return;const ae=V.material;if(ae)if(Array.isArray(ae))for(let de=0;de<ae.length;de++){const _e=ae[de];Po(_e,$,O,V),W.add(_e)}else Po(ae,$,O,V),W.add(ae)}),E=_.pop(),L!==null&&L.renderEnd(),W},this.compileAsync=function(b,O,$=null){const W=this.compile(b,O,$);return new Promise(V=>{function ae(){if(W.forEach(function(de){const _e=j.get(de).currentProgram;(_e===void 0||_e.isReady())&&W.delete(de)}),W.size===0){V(b);return}setTimeout(ae,10)}Ye.get("KHR_parallel_shader_compile")!==null?ae():setTimeout(ae,10)})};let _a=null;function yh(b){_a&&_a(b)}function Do(){zi.stop()}function Uo(){zi.start()}const zi=new xc;zi.setAnimationLoop(yh),typeof self<"u"&&zi.setContext(self),this.setAnimationLoop=function(b){_a=b,ve.setAnimationLoop(b),b===null?zi.stop():zi.start()},ve.addEventListener("sessionstart",Do),ve.addEventListener("sessionend",Uo),this.render=function(b,O){if(O!==void 0&&O.isCamera!==!0){Xe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;L!==null&&L.renderStart(b,O);const $=ve.enabled===!0&&ve.isPresenting===!0,W=R!==null&&(Z===null||$)&&R.begin(T,Z);if(b.matrixWorldAutoUpdate===!0&&b.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),ve.enabled===!0&&ve.isPresenting===!0&&(R===null||R.isCompositing()===!1)&&(ve.cameraAutoUpdate===!0&&ve.updateCamera(O),O=ve.getCamera()),b.isScene===!0&&b.onBeforeRender(T,b,O,Z),E=De.get(b,_.length),E.init(O),E.state.textureUnits=J.getTextureUnits(),_.push(E),Mt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),qe.setFromProjectionMatrix(Mt,ui,O.reversedDepth),vt=this.localClippingEnabled,Fe=Ae.init(this.clippingPlanes,vt),S=re.get(b,A.length),S.init(),A.push(S),ve.enabled===!0&&ve.isPresenting===!0){const ae=T.xr.getDepthSensingMesh();ae!==null&&xa(ae,O,-1/0,T.sortObjects)}xa(b,O,0,T.sortObjects),S.finish(),L!==null&&L.updateLights(E.state.lightsArray),T.sortObjects===!0&&S.sort(me,Ce),rt=ve.enabled===!1||ve.isPresenting===!1||ve.hasDepthSensing()===!1,rt&&Oe.addToRenderList(S,b),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Fe===!0&&Ae.beginShadows();const V=E.state.shadowsArray;if(Ue.render(V,b,O),Fe===!0&&Ae.endShadows(),(W&&R.hasRenderPass())===!1){const ae=S.opaque,de=S.transmissive;if(E.setupLights(),O.isArrayCamera){const _e=O.cameras;if(de.length>0)for(let Se=0,Le=_e.length;Se<Le;Se++){const Be=_e[Se];No(ae,de,b,Be)}rt&&Oe.render(b);for(let Se=0,Le=_e.length;Se<Le;Se++){const Be=_e[Se];Io(S,b,Be,Be.viewport)}}else de.length>0&&No(ae,de,b,O),rt&&Oe.render(b),Io(S,b,O)}Z!==null&&U===0&&(J.updateMultisampleRenderTarget(Z),J.updateRenderTargetMipmap(Z)),W&&R.end(T),b.isScene===!0&&b.onAfterRender(T,b,O),xe.resetDefaultState(),H=-1,q=null,_.pop(),_.length>0?(E=_[_.length-1],J.setTextureUnits(E.state.textureUnits),Fe===!0&&Ae.setGlobalState(T.clippingPlanes,E.state.camera)):E=null,A.pop(),A.length>0?S=A[A.length-1]:S=null,L!==null&&L.renderEnd()};function xa(b,O,$,W){if(b.visible===!1)return;if(b.layers.test(O.layers)){if(b.isGroup)$=b.renderOrder;else if(b.isLOD)b.autoUpdate===!0&&b.update(O);else if(b.isLightProbeGrid)E.pushLightProbeGrid(b);else if(b.isLight)E.pushLight(b),b.castShadow&&E.pushShadow(b);else if(b.isSprite){if(!b.frustumCulled||b.intersectsFrustum(qe)){W&&_t.setFromMatrixPosition(b.matrixWorld).applyMatrix4(Mt);const ae=se.update(b),de=b.material;de.visible&&S.push(b,ae,de,$,_t.z,null,O)}}else if((b.isMesh||b.isLine||b.isPoints)&&(!b.frustumCulled||b.intersectsFrustum(qe))){const ae=se.update(b),de=b.material;if(W&&(b.boundingSphere!==void 0?(b.boundingSphere===null&&b.computeBoundingSphere(),_t.copy(b.boundingSphere.center)):(ae.boundingSphere===null&&ae.computeBoundingSphere(),_t.copy(ae.boundingSphere.center)),_t.applyMatrix4(b.matrixWorld).applyMatrix4(Mt)),Array.isArray(de)){const _e=ae.groups;for(let Se=0,Le=_e.length;Se<Le;Se++){const Be=_e[Se],Ve=de[Be.materialIndex];Ve&&Ve.visible&&S.push(b,ae,Ve,$,_t.z,Be,O)}}else de.visible&&S.push(b,ae,de,$,_t.z,null,O)}}const V=b.children;for(let ae=0,de=V.length;ae<de;ae++)xa(V[ae],O,$,W)}function Io(b,O,$,W){const{opaque:V,transmissive:ae,transparent:de}=b;E.setupLightsView($),Fe===!0&&Ae.setGlobalState(T.clippingPlanes,$),W&&y.viewport(Q.copy(W)),V.length>0&&ln(V,O,$),ae.length>0&&ln(ae,O,$),de.length>0&&ln(de,O,$),y.buffers.depth.setTest(!0),y.buffers.depth.setMask(!0),y.buffers.color.setMask(!0),y.setPolygonOffset(!1)}function No(b,O,$,W){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;if(E.state.transmissionRenderTarget[W.id]===void 0){const Ve=Ye.has("EXT_color_buffer_half_float")||Ye.has("EXT_color_buffer_float");E.state.transmissionRenderTarget[W.id]=new $t(1,1,{generateMipmaps:!0,type:Ve?hi:Ht,minFilter:xi,samples:Math.max(4,P.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:He.workingColorSpace})}const V=E.state.transmissionRenderTarget[W.id],ae=W.viewport||Q;V.setSize(ae.z*T.transmissionResolutionScale,ae.w*T.transmissionResolutionScale);const de=T.getRenderTarget(),_e=T.getActiveCubeFace(),Se=T.getActiveMipmapLevel();T.setRenderTarget(V),T.getClearColor(Ne),ie=T.getClearAlpha(),ie<1&&T.setClearColor(16777215,.5),T.clear(),rt&&Oe.render($);const Le=T.toneMapping;T.toneMapping=oi;const Be=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),E.setupLightsView(W),Fe===!0&&Ae.setGlobalState(T.clippingPlanes,W),ln(b,$,W),J.updateMultisampleRenderTarget(V),J.updateRenderTargetMipmap(V),Ye.has("WEBGL_multisampled_render_to_texture")===!1){let Ve=!1;for(let Te=0,Je=O.length;Te<Je;Te++){const dt=O[Te],{object:et,geometry:tt,material:at,group:we}=dt;if(at.side===jt&&et.layers.test(W.layers)){const Ct=at.side;at.side=Ut,at.needsUpdate=!0,Fo(et,$,W,tt,at,we),at.side=Ct,at.needsUpdate=!0,Ve=!0}}Ve===!0&&(J.updateMultisampleRenderTarget(V),J.updateRenderTargetMipmap(V))}T.setRenderTarget(de,_e,Se),T.setClearColor(Ne,ie),Be!==void 0&&(W.viewport=Be),T.toneMapping=Le}function ln(b,O,$){const W=O.isScene===!0?O.overrideMaterial:null;for(let V=0,ae=b.length;V<ae;V++){const de=b[V],{object:_e,geometry:Se,group:Le}=de;let Be=de.material;Be.allowOverride===!0&&W!==null&&(Be=W),_e.layers.test($.layers)&&Fo(_e,O,$,Se,Be,Le)}}function Fo(b,O,$,W,V,ae){L!==null&&V.isNodeMaterial&&L.setObject(b,V),b.onBeforeRender(T,O,$,W,V,ae),b.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,b.matrixWorld),b.normalMatrix.getNormalMatrix(b.modelViewMatrix),V.onBeforeRender(T,O,$,W,b,ae),V.transparent===!0&&V.side===jt&&V.forceSinglePass===!1?(V.side=Ut,V.needsUpdate=!0,T.renderBufferDirect($,O,W,V,b,ae),V.side=Wi,V.needsUpdate=!0,T.renderBufferDirect($,O,W,V,b,ae),V.side=jt):T.renderBufferDirect($,O,W,V,b,ae),b.onAfterRender(T,O,$,W,V,ae)}function cn(b,O,$){O.isScene!==!0&&(O=Dt);const W=j.get(b),V=E.state.lights,ae=E.state.shadowsArray,de=V.state.version,_e=ce.getParameters(b,V.state,ae,O,$,E.state.lightProbeGridArray),Se=ce.getProgramCacheKey(_e);let Le=W.programs;W.environment=b.isMeshStandardMaterial||b.isMeshLambertMaterial||b.isMeshPhongMaterial?O.environment:null,W.fog=O.fog;const Be=b.isMeshStandardMaterial||b.isMeshLambertMaterial&&!b.envMap||b.isMeshPhongMaterial&&!b.envMap;W.envMap=le.get(b.envMap||W.environment,Be),W.envMapRotation=W.environment!==null&&b.envMap===null?O.environmentRotation:b.envMapRotation,Le===void 0&&(b.addEventListener("dispose",ii),Le=new Map,W.programs=Le);let Ve=Le.get(Se);if(Ve!==void 0){if(W.currentProgram===Ve&&W.lightsStateVersion===de)return ko(b,_e),Ve}else _e.uniforms=ce.getUniforms(b),L!==null&&b.isNodeMaterial&&L.build(b,$,_e),b.onBeforeCompile(_e,T),Ve=ce.acquireProgram(_e,Se),Le.set(Se,Ve),W.uniforms=_e.uniforms;const Te=W.uniforms;return(!b.isShaderMaterial&&!b.isRawShaderMaterial||b.clipping===!0)&&(Te.clippingPlanes=Ae.uniform),ko(b,_e),W.needsLights=wh(b),W.lightsStateVersion=de,W.needsLights&&(Te.ambientLightColor.value=V.state.ambient,Te.lightProbe.value=V.state.probe,Te.sunLights.value=V.state.sun,Te.sunLightShadows.value=V.state.sunShadow,Te.directionalLights.value=V.state.directional,Te.directionalLightShadows.value=V.state.directionalShadow,Te.spotLights.value=V.state.spot,Te.spotLightShadows.value=V.state.spotShadow,Te.rectAreaLights.value=V.state.rectArea,Te.ltc_1.value=V.state.rectAreaLTC1,Te.ltc_2.value=V.state.rectAreaLTC2,Te.pointLights.value=V.state.point,Te.pointLightShadows.value=V.state.pointShadow,Te.hemisphereLights.value=V.state.hemi,Te.sunShadowMatrix.value=V.state.sunShadowMatrix,Te.sunShadowCascade.value=V.state.sunShadowCascade,Te.directionalShadowMatrix.value=V.state.directionalShadowMatrix,Te.spotLightMatrix.value=V.state.spotLightMatrix,Te.spotLightMap.value=V.state.spotLightMap,Te.pointShadowMatrix.value=V.state.pointShadowMatrix),W.lightProbeGrid=E.state.lightProbeGridArray.length>0,W.currentProgram=Ve,W.uniformsList=null,Ve}function Oo(b){if(b.uniformsList===null){const O=b.currentProgram.getUniforms();b.uniformsList=la.seqWithValue(O.seq,b.uniforms)}return b.uniformsList}function ko(b,O){const $=j.get(b);$.outputColorSpace=O.outputColorSpace,$.batching=O.batching,$.batchingColor=O.batchingColor,$.instancing=O.instancing,$.instancingColor=O.instancingColor,$.instancingMorph=O.instancingMorph,$.skinning=O.skinning,$.morphTargets=O.morphTargets,$.morphNormals=O.morphNormals,$.morphColors=O.morphColors,$.morphTargetsCount=O.morphTargetsCount,$.numClippingPlanes=O.numClippingPlanes,$.numIntersection=O.numClipIntersection,$.vertexAlphas=O.vertexAlphas,$.vertexTangents=O.vertexTangents,$.toneMapping=O.toneMapping}function Mh(b,O){if(b.length===0)return null;if(b.length===1)return b[0].texture!==null?b[0]:null;x.setFromMatrixPosition(O.matrixWorld);for(let $=0,W=b.length;$<W;$++){const V=b[$];if(V.texture!==null&&V.boundingBox.containsPoint(x))return V}return null}function Sh(b,O,$,W,V){O.isScene!==!0&&(O=Dt),J.resetTextureUnits();const ae=O.fog,de=W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial?O.environment:null,_e=Z===null?T.outputColorSpace:Z.isXRRenderTarget===!0?Z.texture.colorSpace:He.workingColorSpace,Se=W.isMeshStandardMaterial||W.isMeshLambertMaterial&&!W.envMap||W.isMeshPhongMaterial&&!W.envMap,Le=le.get(W.envMap||de,Se),Be=W.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Ve=!!$.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Te=!!$.morphAttributes.position,Je=!!$.morphAttributes.normal,dt=!!$.morphAttributes.color;let et=oi;W.toneMapped&&(Z===null||Z.isXRRenderTarget===!0)&&(et=T.toneMapping);const tt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,at=tt!==void 0?tt.length:0,we=j.get(W),Ct=E.state.lights;if(Fe===!0&&(vt===!0||b!==q)){const Qe=b===q&&W.id===H;Ae.setState(W,b,Qe)}let Hi=!1;W.version===we.__version?(we.needsLights&&we.lightsStateVersion!==Ct.state.version||we.outputColorSpace!==_e||V.isBatchedMesh&&we.batching===!1||!V.isBatchedMesh&&we.batching===!0||V.isBatchedMesh&&we.batchingColor===!0&&V._colorsTexture===null||V.isBatchedMesh&&we.batchingColor===!1&&V._colorsTexture!==null||V.isInstancedMesh&&we.instancing===!1||!V.isInstancedMesh&&we.instancing===!0||V.isSkinnedMesh&&we.skinning===!1||!V.isSkinnedMesh&&we.skinning===!0||V.isInstancedMesh&&we.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&we.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&we.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&we.instancingMorph===!1&&V.morphTexture!==null||we.envMap!==Le||W.fog===!0&&we.fog!==ae||we.numClippingPlanes!==void 0&&(we.numClippingPlanes!==Ae.numPlanes||we.numIntersection!==Ae.numIntersection)||we.vertexAlphas!==Be||we.vertexTangents!==Ve||we.morphTargets!==Te||we.morphNormals!==Je||we.morphColors!==dt||we.toneMapping!==et||we.morphTargetsCount!==at||!!we.lightProbeGrid!=E.state.lightProbeGridArray.length>0)&&(Hi=!0):(Hi=!0,we.__version=W.version);let kt=we.currentProgram;Hi===!0&&(kt=cn(W,O,V),L&&W.isNodeMaterial&&L.onUpdateProgram(W,kt,we));let ri=!1,Ri=!1,rr=!1;const Ke=kt.getUniforms(),lt=we.uniforms;if(y.useProgram(kt.program)&&(ri=!0,Ri=!0,rr=!0),W.id!==H&&(H=W.id,Ri=!0),we.needsLights){const Qe=Mh(E.state.lightProbeGridArray,V);we.lightProbeGrid!==Qe&&(we.lightProbeGrid=Qe,Ri=!0)}if(ri||q!==b){y.buffers.depth.getReversed()&&b.reversedDepth!==!0&&(b._reversedDepth=!0,b.updateProjectionMatrix()),Ke.setValue(B,"projectionMatrix",b.projectionMatrix),Ke.setValue(B,"viewMatrix",b.matrixWorldInverse);const Qe=Ke.map.cameraPosition;Qe!==void 0&&Qe.setValue(B,ht.setFromMatrixPosition(b.matrixWorld)),P.logarithmicDepthBuffer&&Ke.setValue(B,"logDepthBufFC",2/(Math.log(b.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&Ke.setValue(B,"isOrthographic",b.isOrthographicCamera===!0),q!==b&&(q=b,Ri=!0,rr=!0)}if(we.needsLights&&(Ct.state.sunShadowMap.length>0&&Ke.setValue(B,"sunShadowMap",Ct.state.sunShadowMap,J),Ct.state.directionalShadowMap.length>0&&Ke.setValue(B,"directionalShadowMap",Ct.state.directionalShadowMap,J),Ct.state.spotShadowMap.length>0&&Ke.setValue(B,"spotShadowMap",Ct.state.spotShadowMap,J),Ct.state.pointShadowMap.length>0&&Ke.setValue(B,"pointShadowMap",Ct.state.pointShadowMap,J)),V.isSkinnedMesh){Ke.setOptional(B,V,"bindMatrix"),Ke.setOptional(B,V,"bindMatrixInverse");const Qe=V.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),Ke.setValue(B,"boneTexture",Qe.boneTexture,J))}V.isBatchedMesh&&(Ke.setOptional(B,V,"batchingTexture"),Ke.setValue(B,"batchingTexture",V._matricesTexture,J),Ke.setOptional(B,V,"batchingIdTexture"),Ke.setValue(B,"batchingIdTexture",V._indirectTexture,J),Ke.setOptional(B,V,"batchingColorTexture"),V._colorsTexture!==null&&Ke.setValue(B,"batchingColorTexture",V._colorsTexture,J));const Ci=$.morphAttributes;if((Ci.position!==void 0||Ci.normal!==void 0||Ci.color!==void 0)&&k.update(V,$,kt),(Ri||we.receiveShadow!==V.receiveShadow)&&(we.receiveShadow=V.receiveShadow,Ke.setValue(B,"receiveShadow",V.receiveShadow)),(W.isMeshStandardMaterial||W.isMeshLambertMaterial||W.isMeshPhongMaterial)&&W.envMap===null&&O.environment!==null&&(lt.envMapIntensity.value=O.environmentIntensity),lt.dfgLUT!==void 0&&(lt.dfgLUT.value=H0()),Ri){if(Ke.setValue(B,"toneMappingExposure",T.toneMappingExposure),we.needsLights&&bh(lt,rr),ae&&W.fog===!0&&be.refreshFogUniforms(lt,ae),be.refreshMaterialUniforms(lt,W,K,Y,E.state.transmissionRenderTarget[b.id]),we.needsLights&&we.lightProbeGrid){const Qe=we.lightProbeGrid;lt.probesSH.value=Qe.texture,lt.probesMin.value.copy(Qe.boundingBox.min),lt.probesMax.value.copy(Qe.boundingBox.max),lt.probesResolution.value.copy(Qe.resolution)}la.upload(B,Oo(we),lt,J)}if(W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(la.upload(B,Oo(we),lt,J),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&Ke.setValue(B,"center",V.center),Ke.setValue(B,"modelViewMatrix",V.modelViewMatrix),Ke.setValue(B,"normalMatrix",V.normalMatrix),Ke.setValue(B,"modelMatrix",V.matrixWorld),W.uniformsGroups!==void 0){const Qe=W.uniformsGroups;for(let Pr=0,nr=Qe.length;Pr<nr;Pr++){const zo=Qe[Pr];te.update(zo,kt),te.bind(zo,kt)}}return kt}function bh(b,O){b.ambientLightColor.needsUpdate=O,b.lightProbe.needsUpdate=O,b.sunLights.needsUpdate=O,b.sunLightShadows.needsUpdate=O,b.directionalLights.needsUpdate=O,b.directionalLightShadows.needsUpdate=O,b.pointLights.needsUpdate=O,b.pointLightShadows.needsUpdate=O,b.spotLights.needsUpdate=O,b.spotLightShadows.needsUpdate=O,b.rectAreaLights.needsUpdate=O,b.hemisphereLights.needsUpdate=O}function wh(b){return b.isMeshLambertMaterial||b.isMeshToonMaterial||b.isMeshPhongMaterial||b.isMeshStandardMaterial||b.isShadowMaterial||b.isShaderMaterial&&b.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return U},this.getRenderTarget=function(){return Z},this.setRenderTargetTextures=function(b,O,$){const W=j.get(b);W.__autoAllocateDepthBuffer=b.resolveDepthBuffer===!1,W.__autoAllocateDepthBuffer===!1&&(W.__useRenderToTexture=!1),j.get(b.texture).__webglTexture=O,j.get(b.depthTexture).__webglTexture=W.__autoAllocateDepthBuffer?void 0:$,W.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(b,O){const $=j.get(b);$.__webglFramebuffer=O,$.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(b,O=0,$=0){Z=b,F=O,U=$;let W=null,V=!1,ae=!1;if(b){const de=j.get(b);if(de.__useDefaultFramebuffer!==void 0){y.bindFramebuffer(B.FRAMEBUFFER,de.__webglFramebuffer),Q.copy(b.viewport),Me.copy(b.scissor),pe=b.scissorTest,y.viewport(Q),y.scissor(Me),y.setScissorTest(pe),H=-1;return}else if(de.__webglFramebuffer===void 0)J.setupRenderTarget(b);else if(de.__hasExternalTextures)J.rebindTextures(b,j.get(b.texture).__webglTexture,j.get(b.depthTexture).__webglTexture);else if(b.depthBuffer){const Le=b.depthTexture;if(de.__boundDepthTexture!==Le){if(Le!==null&&j.has(Le)&&(b.width!==Le.image.width||b.height!==Le.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");J.setupDepthRenderbuffer(b)}}const _e=b.texture;(_e.isData3DTexture||_e.isDataArrayTexture||_e.isCompressedArrayTexture)&&(ae=!0);const Se=j.get(b).__webglFramebuffer;b.isWebGLCubeRenderTarget?(Array.isArray(Se[O])?W=Se[O][$]:W=Se[O],V=!0):b.samples>0&&J.useMultisampledRTT(b)===!1?W=j.get(b).__webglMultisampledFramebuffer:Array.isArray(Se)?W=Se[$]:W=Se,Q.copy(b.viewport),Me.copy(b.scissor),pe=b.scissorTest}else Q.copy(ge).multiplyScalar(K).floor(),Me.copy(Ee).multiplyScalar(K).floor(),pe=Ze;if($!==0&&(W=I),y.bindFramebuffer(B.FRAMEBUFFER,W)&&y.drawBuffers(b,W),y.viewport(Q),y.scissor(Me),y.setScissorTest(pe),V){const de=j.get(b.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,de.__webglTexture,$)}else if(ae){const de=O;for(let _e=0;_e<b.textures.length;_e++){const Se=j.get(b.textures[_e]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+_e,Se.__webglTexture,$,de)}}else if(b!==null&&$!==0){const de=j.get(b.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,de.__webglTexture,$)}H=-1};function Bo(b){const O=j.get(b);return(O.__readFormat!==b.format||O.__readType!==b.type)&&(O.__readFormat=b.format,O.__readType=b.type,O.__formatReadable=P.textureFormatReadable(b.format),O.__typeReadable=P.textureTypeReadable(b.type)),O}this.readRenderTargetPixels=function(b,O,$,W,V,ae,de,_e=0){if(!(b&&b.isWebGLRenderTarget)){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Se=j.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&de!==void 0&&(Se=Se[de]),Se){y.bindFramebuffer(B.FRAMEBUFFER,Se);try{const Le=b.textures[_e],Be=Le.format,Ve=Le.type;b.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+_e);const Te=Bo(Le);if(Te.__formatReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Te.__typeReadable===!1){Xe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=b.width-W&&$>=0&&$<=b.height-V&&B.readPixels(O,$,W,V,fe.convert(Be),fe.convert(Ve),ae)}finally{const Le=Z!==null?j.get(Z).__webglFramebuffer:null;y.bindFramebuffer(B.FRAMEBUFFER,Le)}}},this.readRenderTargetPixelsAsync=async function(b,O,$,W,V,ae,de,_e=0){if(!(b&&b.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Se=j.get(b).__webglFramebuffer;if(b.isWebGLCubeRenderTarget&&de!==void 0&&(Se=Se[de]),Se)if(O>=0&&O<=b.width-W&&$>=0&&$<=b.height-V){y.bindFramebuffer(B.FRAMEBUFFER,Se);const Le=b.textures[_e],Be=Le.format,Ve=Le.type;b.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+_e);const Te=Bo(Le);if(Te.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Te.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Je=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Je),B.bufferData(B.PIXEL_PACK_BUFFER,ae.byteLength,B.STREAM_READ),B.readPixels(O,$,W,V,fe.convert(Be),fe.convert(Ve),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);const dt=Z!==null?j.get(Z).__webglFramebuffer:null;y.bindFramebuffer(B.FRAMEBUFFER,dt);const et=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await sd(B,et,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Je),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ae),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Je),B.deleteSync(et),ae}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(b,O=null,$=0){const W=Math.pow(2,-$),V=Math.floor(b.image.width*W),ae=Math.floor(b.image.height*W),de=O!==null?O.x:0,_e=O!==null?O.y:0;J.setTexture2D(b,0),B.copyTexSubImage2D(B.TEXTURE_2D,$,0,0,de,_e,V,ae),y.unbindTexture()},this.copyTextureToTexture=function(b,O,$=null,W=null,V=0,ae=0){let de,_e,Se,Le,Be,Ve,Te,Je,dt;const et=b.isCompressedTexture?b.mipmaps[ae]:b.image;if($!==null)de=$.max.x-$.min.x,_e=$.max.y-$.min.y,Se=$.isBox3?$.max.z-$.min.z:1,Le=$.min.x,Be=$.min.y,Ve=$.isBox3?$.min.z:0;else{const lt=Math.pow(2,-V);de=Math.floor(et.width*lt),_e=Math.floor(et.height*lt),b.isDataArrayTexture?Se=et.depth:b.isData3DTexture?Se=Math.floor(et.depth*lt):Se=1,Le=0,Be=0,Ve=0}W!==null?(Te=W.x,Je=W.y,dt=W.z):(Te=0,Je=0,dt=0);const tt=fe.convert(O.format),at=fe.convert(O.type);let we;O.isData3DTexture?(J.setTexture3D(O,0),we=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(J.setTexture2DArray(O,0),we=B.TEXTURE_2D_ARRAY):(J.setTexture2D(O,0),we=B.TEXTURE_2D),y.activeTexture(B.TEXTURE0),y.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),y.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),y.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);const Ct=y.getParameter(B.UNPACK_ROW_LENGTH),Hi=y.getParameter(B.UNPACK_IMAGE_HEIGHT),kt=y.getParameter(B.UNPACK_SKIP_PIXELS),ri=y.getParameter(B.UNPACK_SKIP_ROWS),Ri=y.getParameter(B.UNPACK_SKIP_IMAGES);y.pixelStorei(B.UNPACK_ROW_LENGTH,et.width),y.pixelStorei(B.UNPACK_IMAGE_HEIGHT,et.height),y.pixelStorei(B.UNPACK_SKIP_PIXELS,Le),y.pixelStorei(B.UNPACK_SKIP_ROWS,Be),y.pixelStorei(B.UNPACK_SKIP_IMAGES,Ve);const rr=b.isDataArrayTexture||b.isData3DTexture,Ke=O.isDataArrayTexture||O.isData3DTexture;if(b.isDepthTexture){const lt=j.get(b),Ci=j.get(O),Qe=j.get(lt.__renderTarget),Pr=j.get(Ci.__renderTarget);y.bindFramebuffer(B.READ_FRAMEBUFFER,Qe.__webglFramebuffer),y.bindFramebuffer(B.DRAW_FRAMEBUFFER,Pr.__webglFramebuffer);for(let nr=0;nr<Se;nr++)rr&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,j.get(b).__webglTexture,V,Ve+nr),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,j.get(O).__webglTexture,ae,dt+nr)),B.blitFramebuffer(Le,Be,de,_e,Te,Je,de,_e,B.DEPTH_BUFFER_BIT,B.NEAREST);y.bindFramebuffer(B.READ_FRAMEBUFFER,null),y.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(V!==0||b.isRenderTargetTexture||j.has(b)){const lt=j.get(b),Ci=j.get(O);y.bindFramebuffer(B.READ_FRAMEBUFFER,D),y.bindFramebuffer(B.DRAW_FRAMEBUFFER,N);for(let Qe=0;Qe<Se;Qe++)rr?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,lt.__webglTexture,V,Ve+Qe):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,lt.__webglTexture,V),Ke?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Ci.__webglTexture,ae,dt+Qe):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Ci.__webglTexture,ae),V!==0?B.blitFramebuffer(Le,Be,de,_e,Te,Je,de,_e,B.COLOR_BUFFER_BIT,B.NEAREST):Ke?B.copyTexSubImage3D(we,ae,Te,Je,dt+Qe,Le,Be,de,_e):B.copyTexSubImage2D(we,ae,Te,Je,Le,Be,de,_e);y.bindFramebuffer(B.READ_FRAMEBUFFER,null),y.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ke?b.isDataTexture||b.isData3DTexture?B.texSubImage3D(we,ae,Te,Je,dt,de,_e,Se,tt,at,et.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(we,ae,Te,Je,dt,de,_e,Se,tt,et.data):B.texSubImage3D(we,ae,Te,Je,dt,de,_e,Se,tt,at,et):b.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ae,Te,Je,de,_e,tt,at,et.data):b.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ae,Te,Je,et.width,et.height,tt,et.data):B.texSubImage2D(B.TEXTURE_2D,ae,Te,Je,de,_e,tt,at,et);y.pixelStorei(B.UNPACK_ROW_LENGTH,Ct),y.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Hi),y.pixelStorei(B.UNPACK_SKIP_PIXELS,kt),y.pixelStorei(B.UNPACK_SKIP_ROWS,ri),y.pixelStorei(B.UNPACK_SKIP_IMAGES,Ri),ae===0&&O.generateMipmaps&&B.generateMipmap(we),y.unbindTexture()},this.initRenderTarget=function(b){j.get(b).__webglFramebuffer===void 0&&J.setupRenderTarget(b)},this.initTexture=function(b){b.isCubeTexture?J.setTextureCube(b,0):b.isData3DTexture?J.setTexture3D(b,0):b.isDataArrayTexture||b.isCompressedArrayTexture?J.setTexture2DArray(b,0):J.setTexture2D(b,0),y.unbindTexture()},this.resetState=function(){F=0,U=0,Z=null,y.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=He._getDrawingBufferColorSpace(e),t.unpackColorSpace=He._getUnpackColorSpace()}}const xo=32,V0=r=>-10-r,$c=8,W0=.15,X0=34,q0=.17,j0=220;function Y0(...r){const e=[];for(const{position:t,seeds:i,spins:n}of r)for(let a=0;a*3<t.length;a++){const s=-10-i[a*3+2];if(s<0)continue;const o=e[s]??={x0:1/0,y0:1/0,x1:-1/0,y1:-1/0,h:0},[c,l,d]=[t[a*3],t[a*3+1],t[a*3+2]],[u,h,p,m]=[n[a*4],n[a*4+1],n[a*4+2],n[a*4+3]],v=m>5e5,f=m!==0&&!v,g=f?Math.hypot(c-u,l-h):0,[M,w]=f?[u,h]:[c,l];o.x0=Math.min(o.x0,M-g),o.x1=Math.max(o.x1,M+g),o.y0=Math.min(o.y0,w-g),o.y1=Math.max(o.y1,w+g),o.h=Math.max(o.h,d+(v?Math.max(0,p):0))}return e}const $0=(r,e)=>Math.max(r.x0-e.x1,e.x0-r.x1,r.y0-e.y1,e.y0-r.y1),ha=(r,e,t)=>{const i=Math.min(1,Math.max(0,(t-r)/(e-r)));return i*i*(3-2*i)},Z0=240,ua=10;class J0{shown=new Float32Array(xo).fill(1);boxes=[];wire=[];bounds=[];stays=[];taken=[];fresh=!0;set(e){this.bounds=e.slice(0,xo),this.boxes.length=this.stays.length=0,this.fresh=!0}keepClear(e){this.taken=e,this.stays.length=0}at(e,t,i,n){const a=(e.y1-e.y0)/2,s={x0:1/0,y0:1/0,x1:-1/0,y1:-1/0};for(const l of[e.x0,e.x1])for(const d of[t-a,t+a])for(const u of[0,e.h]){const h=i.project(l,d,u);s.x0=Math.min(s.x0,h.x),s.x1=Math.max(s.x1,h.x),s.y0=Math.min(s.y0,h.y),s.y1=Math.max(s.y1,h.y)}const o=Math.min(s.x0,n.width-s.x1);let c=ha(0,n.height*q0,s.y1);for(const l of this.taken){const d=l.y1-l.y0>100?n.height*W0:X0;c=Math.min(c,ha($c,$c+d,$0(s,l)))}return c*=n.width>=1024?ha(-30,4,o):ha(-2,10,o),{box:s,free:c}}plan(e,t,i){const{yaw:n,pitch:a}=e;e.yaw=e.pitch=0,e.bend(1);const s=e.top-300;this.stays=this.bounds.map(o=>{const c=[];for(let d=s;d<=e.bottom+300;d+=ua){const u=this.at(o,d,e,t);c.push(u.box.y1>0&&u.box.y0<t.height?u.free:0)}let l=[0,0];for(let d=0;d<c.length;d++){let u=d;for(;c[u]>.3;)u++;u-d>l[1]-l[0]&&(l=[d,u]),d=u}if((l[1]-l[0])*ua<Z0)return[0,0];for(;l[0]>0&&c[l[0]]>0&&c[l[0]-1]<=c[l[0]];)l[0]--;for(;l[1]<c.length-1&&c[l[1]]>0&&c[l[1]+1]<=c[l[1]];)l[1]++;return[s+l[0]*ua,s+l[1]*ua]}),Object.assign(e,{yaw:n,pitch:a}),e.bend(i)}update(e,t,i,n,a){this.stays.length!==this.bounds.length&&this.plan(e,i,n);const s=this.fresh?1:1-Math.exp(-a/j0);this.fresh=!1,this.bounds.forEach((o,c)=>{const l=(o.y0+o.y1)/2-t,[d,u]=this.stays[c];if(l<=d||l>=u){this.boxes[c]=null,this.shown[c]=0;return}const{box:h,free:p}=this.at(o,l,e,i);this.boxes[c]=h;const m=this.wire.some(v=>v.x>h.x0-10&&v.x<h.x1+10&&v.y>h.y0-10&&v.y<h.y1+10);this.shown[c]=Math.min(p,this.shown[c]+((m?0:p)-this.shown[c])*s)})}}class K0{position=[];uv=[];shade=[];seed=[];vertex(e,t,i,n,a,s,o,c){this.position.push(e,t,i),this.uv.push(n,a),this.shade.push(s,o),this.seed.push(c[0],c[1],c[2])}geometry(){const e=new Pt;return e.setAttribute("position",new nt(new Float32Array(this.position),3)),e.setAttribute("uv",new nt(new Float32Array(this.uv),2)),e.setAttribute("shade",new nt(new Float32Array(this.shade),2)),e.setAttribute("seed",new nt(new Float32Array(this.seed),3)),e}}class Q0{position=[];alpha=[];seeds=[];spins=[];spin=[0,0,0,0];seed=[-9999,0,-1];strength=1;things=0;thing(e,t){this.seed=[e,t,V0(this.things++)]}segment(e,t,i=1){const n=Math.max(1,Math.ceil(Math.abs(t[1]-e[1])/40));for(let a=0;a<n;a++)for(const s of[a/n,(a+1)/n])this.position.push(e[0]+(t[0]-e[0])*s,e[1]+(t[1]-e[1])*s,e[2]+(t[2]-e[2])*s),this.alpha.push(i*this.strength),this.seeds.push(this.seed[0],this.seed[1],this.seed[2]),this.spins.push(this.spin[0],this.spin[1],this.spin[2],this.spin[3])}path(e,t=!1,i=1){for(let n=0;n+1<e.length;n++)this.segment(e[n],e[n+1],i);t&&this.segment(e[e.length-1],e[0],i)}geometry(){const e=new Pt;return e.setAttribute("position",new nt(new Float32Array(this.position),3)),e.setAttribute("alpha",new nt(new Float32Array(this.alpha),1)),e.setAttribute("seed",new nt(new Float32Array(this.seeds),3)),e.setAttribute("spin",new nt(new Float32Array(this.spins),4)),e}}const ev=(r,e)=>.44+.2*e-.18*r;function tv(r,e){const t=[],i=e>.5?Math.max(4,Math.min(24,Math.ceil(e/3))):0;for(let s=0;s<=i&&i;s++){const o=s/i*(Math.PI/2);t.push({y:e-e*Math.cos(o),inset:e-e*Math.sin(o)})}i||t.push({y:0,inset:0});const n=r.h-2*e,a=Math.max(1,Math.ceil(n/20));if(n>.01)for(let s=1;s<=a;s++)t.push({y:e+n*s/a,inset:0});for(let s=1;s<=i;s++){const o=s/i*(Math.PI/2);t.push({y:r.h-e+e*Math.sin(o),inset:e-e*Math.cos(o)})}return t}function iv(r,e,t,i,n){const a=[t.cy,t.delay,n],s=[a[0],a[1],-1],o=tv(t,t.r),c=t.x-i,l=c+t.w,{top:d,base:u}=t,h=t.x+t.w/2,p=t.y+t.h/2,m=[...o.map(({y:g,inset:M})=>[l-M,t.y+g]),...o.toReversed().map(({y:g,inset:M})=>[c+M,t.y+g])];for(let g=0;g+1<o.length;g++){const M=o[g],w=o[g+1],x=[[c+M.inset,t.y+M.y],[c+w.inset,t.y+w.y],[l-w.inset,t.y+w.y],[l-M.inset,t.y+M.y]];for(const S of[0,1,2,0,2,3])r.vertex(x[S][0],x[S][1],d,x[S][0],x[S][1],1,1,a)}for(let g=0;g<m.length;g++){const[M,w]=m[g],[x,S]=m[(g+1)%m.length],E=Math.hypot(x-M,S-w);if(E<.01)continue;const A=ev((S-w)/E,-(x-M)/E),_=C=>C+Math.sign(h-i-C)*Math.min(3,Math.abs(h-i-C)),R=C=>C+Math.sign(p-C)*Math.min(3,Math.abs(p-C)),T=[[M,w,d],[M,w,u],[x,S,u],[x,S,d]];for(const C of[0,1,2,0,2,3]){const[L,I,D]=T[C];r.vertex(L,I,D,_(L),R(I),A*(D===u?.72:1),1,D===u?s:a)}}e.seed=a;const v=t.top-t.base>5,f=(g,M)=>e.path(m.map(([w,x])=>[w,x,g]),!0,M);if(f(d,v?.42:.3),v){e.seed=s,f(u,.2),e.seed=a;for(const g of[c+t.r*.3,l-t.r*.3])e.segment([g,t.y+t.h-t.r*.3,u],[g,t.y+t.h-t.r*.3,d],.3)}}const Zc=9,rv=.16;function nv(r,e){const t=r.map(o=>({cut:o,x:0,y:0,pad:o.op.kind==="text"?Math.ceil(o.op.h*rv)+2:2})).sort((o,c)=>c.cut.op.h-o.cut.op.h),i=Math.min(e,Math.max(256,...t.map(o=>o.cut.op.w+o.pad*2+2),Math.sqrt(t.reduce((o,c)=>o+(c.cut.op.w+c.pad*2)*(c.cut.op.h+c.pad*2),0))*1.3));let[n,a,s]=[1,1,0];for(const o of t){const[c,l]=[o.cut.op.w+o.pad*2,o.cut.op.h+o.pad*2];n+c+1>i&&n>1&&([n,a,s]=[1,a+s+1,0]),[o.x,o.y]=[n,a],n+=c+1,s=Math.max(s,l)}return{items:t,w:Math.ceil(i),h:Math.ceil(a+s+1)}}function av(r,e,t){const i=[],n=[],a=[],s=[];for(let c=-1;c<Zc;c++){const l=c<0?-1:(c+1)/Zc;for(const{cut:d,x:u,y:h,pad:p}of r.items){const{op:m}=d;if(d.lift<2.6&&c>=0&&c%3!==2)continue;const[v,f]=[m.x-p-e,m.x+m.w+p-e],g=m.h+p*2,M=Math.max(1,Math.ceil(g/22)),w=d.on?.top??0,x=t(d);for(let S=0;S<M;S++){const[E,A]=[g*S/M,g*(S+1)/M];for(const[_,R]of[[0,E],[0,A],[1,A],[0,E],[1,A],[1,E]])i.push(_?f:v,m.y-p+R,d.lift),n.push((u+(_?m.w+p*2:0))/r.w,(h+R)/r.h),a.push(d.cy,d.delay,x),s.push(w,l)}}}const o=new Pt;return o.setAttribute("position",new nt(new Float32Array(i),3)),o.setAttribute("uv",new nt(new Float32Array(n),2)),o.setAttribute("seed",new nt(new Float32Array(a),3)),o.setAttribute("slab",new nt(new Float32Array(s),2)),o}const Xt=121,da=(r,e=0,t=1)=>Math.min(t,Math.max(e,r)),yo=r=>r*r*(3-2*r);class sv{table=new Float32Array(Xt*3);start=0;step=1;distance=1;near=1;top=0;bottom=0;lead=0;yaw=0;pitch=0;lean=new Float32Array(Xt);rest={y:0,z:0};view={width:1,height:1};constructor(e,t){this.fit(e,t)}fit(e,t){this.view=e,this.near=t.near;const i=this.distance=e.height*t.distance,n=i*(1-1/t.near),a=i*(1-1/t.far),s=x=>t.lean*(1-yo(da(x)));let o=0;const c=400;for(let x=0;x<c;x++)o+=Math.sin(s((x+.5)/c))/c;const l=(n-a)/o;let d=-e.height/2*(1-n/i),u=n;const h=l/c,p=e.height*(.5-t.anchor);let m=-1,v=-1;for(let x=0;x<c*3&&v<0;x++){const S=s((x+.5)/c);d+=Math.cos(S)*h,u-=Math.sin(S)*h;const E=d*i/(i-u);m<0&&E>=p&&(m=(x+1)*h,this.rest={y:d,z:u}),E>=e.height/2&&(v=(x+1)*h)}v<0&&(v=c*3*h),this.bottom=m,this.top=m-v;const f=Math.min(this.top-160,-e.height*.7),g=Math.max(this.bottom+320,e.height*.7);this.start=f,this.step=(g-f)/(Xt-1);for(let x=0;x<Xt;x++)this.lean[x]=s((m-(f+x*this.step))/l);this.bend(1);const{yaw:M,pitch:w}=this;this.yaw=this.pitch=0,this.lead=Math.max(0,-this.unproject(e.width/2,e.height*t.head).s-e.height/2),Object.assign(this,{yaw:M,pitch:w}),this.bend(0)}get current(){return this.bottom*.16}bend(e){const{table:t,step:i,start:n}=this,a=i*(Xt-1),s=u=>{const h=u*i/a;return this.lean[u]*yo(da(e*1.35-h*.35))},o=yo(da(e)),c=Math.round(-n/i),l=c*i+n,d=s(c);t[c*3]=this.rest.y*o-Math.cos(d)*l,t[c*3+1]=this.rest.z*o+Math.sin(d)*l,t[c*3+2]=d;for(const u of[1,-1])for(let h=c+u;h>=0&&h<Xt;h+=u){const p=s(h),m=(p+t[(h-u)*3+2])/2;t[h*3]=t[(h-u)*3]-Math.cos(m)*i*u,t[h*3+1]=t[(h-u)*3+1]+Math.sin(m)*i*u,t[h*3+2]=p}}project(e,t,i=0){const n=(t-this.start)/this.step,a=Math.min(Xt-2,Math.max(0,Math.floor(n))),s=n-a,o=this.table,c=o[a*3+2]+(o[a*3+5]-o[a*3+2])*da(s),l=o[a*3]+(o[a*3+3]-o[a*3])*s+Math.sin(c)*i;let d=o[a*3+1]+(o[a*3+4]-o[a*3+1])*s+Math.cos(c)*i;const u=e*Math.cos(this.yaw)+d*Math.sin(this.yaw);d=-e*Math.sin(this.yaw)+d*Math.cos(this.yaw);const h=l*Math.cos(this.pitch)-d*Math.sin(this.pitch);d=l*Math.sin(this.pitch)+d*Math.cos(this.pitch);const p=this.distance,m=p/Math.max(1,p-d);return{x:this.view.width/2+u*m,y:this.view.height/2-h*m,scale:m}}unproject(e,t,i=0){let n=0,a=0;for(let s=0;s<3;s++){let o=this.start,c=this.start+this.step*(Xt-1);for(let u=0;u<24;u++)a=(o+c)/2,this.project(n,a,i).y<t?o=a:c=a;const l=this.project(0,a,i),d=(this.project(100,a,i).x-l.x)/100;n=(e-l.x)/(d||1)}return{x:n,s:a}}}function ov(r,e){const t=r.width>=768,i=t?Math.min(2.2,Math.max(.74,r.width*.86/e)):1.12;return{lean:(t?67:60)*(Math.PI/180),near:i,far:t?Math.min(.5,i*.46):.5,anchor:t?.5:.47,head:t?.15:.13,distance:t?1.55:1.35}}const Mo=6,er=`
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
`,lv=`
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
`,Jc=`${er}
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
`,Cr=`
  uniform vec2 uScreen;
  uniform float uOpen;
  // The near edge falls into the dark, as the floor of a stage does.
  float falloff() {
    float y = gl_FragCoord.y / uScreen.y;
    return mix(1.0, smoothstep(-0.05, 0.17, y) * mix(1.0, 0.78, smoothstep(0.72, 1.05, y)), uOpen);
  }
`,Kc=`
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
  ${Cr}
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
  ${Cr}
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
`,cv=`${er}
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
`,hv=`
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
  ${Cr}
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
`,uv=`${er}${lv}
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
`,dv=`
  precision highp float;
  uniform float uClear;
  in float vAlpha;
  in float vFloor;
  out vec4 color;
  ${Cr}
  void main() {
    float list = (1.0 - smoothstep(uClear * 0.95, uClear * 1.35, gl_FragCoord.x)) * step(1.0, uClear);
    float band = 1.0 - smoothstep(0.2, 0.34, abs(gl_FragCoord.y / uScreen.y - 0.5));
    color = vec4(vec3(1.0), vAlpha * falloff() * smoothstep(0.1, 0.6, uOpen) * (1.0 - list * band * vFloor));
  }
`,pa=12,pv=26,fv=`${er}
  in vec3 position;
  uniform float uTrack;
  out vec2 vAt;
  void main() {
    vAt = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(bend(uTrack + position.x, position.y - uScroll, 0.6), 1.0);
    gl_Position.z -= 0.00006 * gl_Position.w;
  }
`,mv=`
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
`,gv=`${er}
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
`,vv=`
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
  ${Cr}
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
`,_v=`${er}
  in vec3 position;
  out vec2 vAt;
  void main() {
    vAt = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(bend(position.x, position.y - uScroll, 0.0), 1.0);
    gl_Position.z -= 0.00005 * gl_Position.w;
  }
`,xv=`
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
  ${Cr}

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
`,Lr=Math.PI*2,tr=(r,e)=>Array.from({length:r},(t,i)=>e(i));class yv{constructor(e,t){this.lines=e,this.size=t}lines;size;labels=[];at=[0,0,0];mirror=1;place(e,t,i,n=0){this.at=[e,t,0],this.mirror=i,this.lines.thing(t,n),this.still()}turning(e,t){this.lines.spin=[this.at[0],this.at[1],e*this.mirror,t*this.size]}swaying(e,t){this.lines.spin=[this.at[0],this.at[1],e*this.mirror,-t*this.size]}still(){this.lines.spin=[0,0,0,0]}to([e,t,i]){const n=this.size;return[this.at[0]+e*n*this.mirror,this.at[1]+t*n,i*n]}line(e,t,i=.5){this.lines.segment(this.to(e),this.to(t),i)}poly(e,t=!0,i=.5){this.lines.path(e.map(n=>this.to(n)),t,i)}box(e,t,i,n,a,s,o=.5){const c=u=>[[e-n/2,t-a/2,u],[e+n/2,t-a/2,u],[e+n/2,t+a/2,u],[e-n/2,t+a/2,u]],[l,d]=[c(i),c(i+s)];this.poly(l,!0,o*.7),this.poly(d,!0,o),l.forEach((u,h)=>this.line(u,d[h],o))}circle(e,t,i,n,a=28,s=.5){this.poly(Array.from({length:a},(o,c)=>[e+Math.cos(c/a*6.28318)*n,t+Math.sin(c/a*6.28318)*n,i]),!0,s)}disc(e,t,i,n,a=28,s=.5){this.poly(Array.from({length:a},(o,c)=>[e+Math.cos(c/a*6.28318)*n,t,i+Math.sin(c/a*6.28318)*n]),!0,s)}label(e,t,i,n,a=0){const[s,o,c]=this.to([t,i,n]);this.labels.push({text:e,x:s,y:o,h:c,align:a*this.mirror,thing:-10-this.lines.seed[2]})}measure(e,t,i,n,a){this.still(),this.line([t,i,n],[t,i,a],.35);for(const s of[n,a])this.line([t-4,i,s],[t+4,i,s],.35);this.label(e,t+8,i,(n+a)/2,1)}}function Mv(r,e,t=5){return r.flatMap(([i,n],a)=>{const[s,o]=r[(a+r.length-1)%r.length],[c,l]=r[(a+1)%r.length],d=Math.hypot(s-i,o-n),u=Math.hypot(c-i,l-n),h=Math.min(e,d/2)/d,p=Math.min(e,u/2)/u;return tr(t+1,m=>{const v=m/t,f=1-v;return[i+(s-i)*h*f*f+(c-i)*p*v*v,n+(o-n)*h*f*f+(l-n)*p*v*v]})})}const Sv=(r,e)=>tr(r,t=>[Math.cos((t+.5)/r*Lr)*e,Math.sin((t+.5)/r*Lr)*e]);function Qc(r){const e=(i,n,a)=>{for(let s=0;s<n;s++){const o=s/n*6.28318+.3;r.disc(Math.cos(o)*i,0,74+Math.sin(o)*i,a,18,.55)}};r.disc(0,0,74,12,20,.8),e(24,6,12),e(47,12,12),r.disc(0,0,74,64,48,.4);const t=i=>Array.from({length:16},(n,a)=>{const s=-.9+a/15*1.8;return[Math.cos(s)*i,0,74+Math.sin(s)*i]});r.poly([...t(76),...t(84).reverse()],!0,.55),r.line([0,0,0],[0,0,10],.5),r.circle(0,0,0,26,24,.4)}function eh(r){for(let e=0;e<12;e++)for(let t=0;t<3;t++){const i=-82+e*15;e<7||e===7&&t<2?r.box(i,0,22+t*15,12,12,12,.6):r.poly([[i-6,6,22+t*15],[i+6,6,22+t*15],[i+6,6,34+t*15],[i-6,6,34+t*15]],!0,.22)}r.box(0,0,0,200,40,6,.45),r.line([-90,6,82],[17,6,82],.4);for(const e of[-90,17])r.line([e,6,78],[e,6,86],.4)}function th(r){r.turning(.12,78);for(let e=0;e<6;e++){const t=e*.13,[i,n]=[Math.cos(t),Math.sin(t)],a=76-e*5;for(let s=0;s<6;s++){const o=Mv(Sv(4,a*(1-s*.15)),24*(1-s*.12),7);r.poly(o.map(([c,l])=>[c*i-l*n,c*n+l*i,10+e*27]),!0,s?.34-s*.035:.9)}}}function ih(r,e,t){for(let i=0;i<4;i++)r.circle(e,t,i*24,30,32,i===3?.75:.45);for(let i=0;i<12;i++){const n=i/12*6.28318;r.line([e+Math.cos(n)*30,t+Math.sin(n)*30,0],[e+Math.cos(n)*30,t+Math.sin(n)*30,72],.22)}}function rh(r){r.turning(.1,72);const e=210;for(let t=0;t<e;t++){const i=1-(t+.5)/e*1.72,n=Math.sqrt(1-i*i),a=t*2.39996,s=[Math.cos(a)*n,Math.sin(a)*n,i],o=l=>[s[0]*l,s[1]*l,98+s[2]*l],c=62+7*Math.sin(t*1.7);r.line(o(30),o(c),.2),r.line(o(c),o(c+3.5),1)}r.poly(tr(30,t=>[Math.sin(t/29*2.4)*5*(t/29),0,84*(1-t/29)]),!1,.6)}function bv(r,e,t,i){r.seed=[-9999,0,-1];const n=-1400,a=e.height+1400;for(const s of[-1,1]){for(let o=0;o<=e.height;o+=50){const c=o%500===0?13:o%100===0?7:4;r.segment([s*(t+5),o,0],[s*(t+5+c),o,0],o%500===0?.7:.3)}(i?[90,230]:[360,620,980,1500]).forEach((o,c)=>{let l=n+c*170;for(;l<a;){const d=520+(l*7+c*131)%460;r.segment([s*(t+o),l,0],[s*(t+o),Math.min(a,l+d),0],.15-c*.025),l+=d+180+l*3%160}});for(let o=n;o<a;o+=100)r.segment([s*(t+34),o,0],[s*(t+(i?400:2200)),o,0],o%500===0?.085:.04)}}function nh(r){r.turning(.16,74);for(let e=0;e<13;e++){const t=e/13*Math.PI;r.poly(tr(56,i=>{const n=i/56*Lr;return[Math.cos(n)*70,Math.sin(n)*70*Math.cos(t),82+Math.sin(n)*70*Math.sin(t)]}),!0,e%4?.28:.8)}}function ah(r){r.swaying(.35,80);for(let e=0;e<16;e++){const t=(e/15-.5)*92;r.poly(tr(46,i=>{const n=(i/45-.5)*150,a=Math.exp(-((n/40)**2))*(46+30*Math.sin(n/9+e*.7)*Math.sin(e*.45+1))+4*Math.sin(n/7+e);return[n,t,12+Math.max(0,a)]}),!1,e===15?.95:.3+.02*e)}}function wv(r,e,t){const i="http://www.w3.org/2000/svg";let n=[];const a=document.createElementNS(i,"svg");if(a.style.cssText="position:fixed;width:0;height:0;visibility:hidden",/^\s*[Mm][\d\s.,-]/.test(e)){const m=document.createElementNS(i,"path");m.setAttribute("d",e),a.append(m),document.body.append(a),n=[m]}else{const m=t.querySelector(e);n=[...(m?.closest("svg")??m?.querySelector("svg"))?.querySelectorAll("path,rect,circle,ellipse,polygon,polyline")??[]].filter(v=>!v.closest("defs,clipPath,mask"))}const s=[];for(const m of n.slice(0,24)){const v=m.getTotalLength();if(!v)continue;const f=Math.min(260,Math.max(24,Math.round(v/2))),g=v/f;let M=[];for(let w=0;w<=f;w++){const x=m.getPointAtLength(w*g),S=M[M.length-1];S&&Math.hypot(x.x-S[0],x.y-S[1])>g*1.6&&(s.push(M),M=[]),M.push([x.x,x.y])}s.push(M)}a.remove();const o=s.flat();if(!o.length)return;const[c,l]=[Math.min(...o.map(m=>m[0])),Math.max(...o.map(m=>m[0]))],[d,u]=[Math.min(...o.map(m=>m[1])),Math.max(...o.map(m=>m[1]))],h=112/Math.max(l-c,u-d,.001);r.swaying(.5,66);const p=11;for(let m=0;m<p;m++){const v=(m/(p-1)-.5)*40,f=m===0||m===p-1?.85:.26;for(const g of s)g.length>2&&r.poly(g.map(([M,w])=>[(M-(c+l)/2)*h,v,(u-w)*h+14]),!0,f)}}function sh(r){r.turning(.3,40);const e=72,t=(i,n)=>{const a=i/e*Lr*1.6+n*Math.PI;return[Math.cos(a)*34,Math.sin(a)*34,8+i/e*158]};for(const i of[0,1])r.poly(tr(e+1,n=>t(n,i)),!1,.9);for(let i=2;i<e;i+=4)r.line(t(i,0),t(i,1),.3)}function oh(r){r.turning(.14,74);for(let e=0;e<7;e++){const t=e/7*Lr;r.poly(tr(150,i=>{const n=i/150*Lr,a=46+18*Math.cos(3*n)+7*Math.cos(t);return[Math.cos(2*n)*a,Math.sin(2*n)*a,62+30*Math.sin(3*n)+7*Math.sin(t)]}),!0,e?.3:.9)}}const lh=r=>{ih(r,-30,0),ih(r,44,-26)},Tv={layers:th,burst:rh,blossom:Qc,pixels:eh,rings:nh,wave:ah,drums:lh,helix:sh,knot:oh};function Ev(r,e,t,i){const n=e.width/2+e.gutter,a=n+(t?74:190);r.spin=[0,0,0,0],bv(r,e,n,t);const s=new yv(r,t?.62:1.12);if(i)return i.slice(0,24).forEach(({shape:d,at:u,side:h,from:p},m)=>{const v=e.find(u);if(!v)return void e.remarks.push(`shape "${d}": nothing matches ${u}`);const f=h==="left"||!h&&m%2===0?-1:1;s.place(f*a,v.y+Math.min(v.h/2,260),f,f>0?.3:0),d==="logo"?wv(s,p??"header svg",document):Tv[d]?.(s)}),s.labels;const o=[th,Qc,nh,lh,oh],c=[rh,ah,sh,eh],l=(d,u,h,p)=>{const m=e.height-160-h,v=Math.min(d.length,Math.floor(m/p)+1),f=Math.max(p,m/Math.max(1,d.length-.5));for(let g=0;g<v;g++){let M=h+g*f;for(;e.notes.some(w=>w.side===u&&M>w.y-90&&M<w.y+210)&&M<e.height;)M+=30;if(g&&M>e.height-100)break;s.place(u*a,M,u,u>0?.3:0),d[g](s)}};return l(o,1,460,t?900:720),l(c,-1,900,t?1100:860),s.labels}const ch=1500,Ai=6,hh=2,uh=2,Av=4,Rv=60;let dh=0;const ph=new WeakMap,Cv=r=>ph.get(r)??(ph.set(r,++dh),dh);class Lv{constructor(e,t){this.renderer=e,this.pictures=t}renderer;pictures;all=[];build(e,t,i){const n=new Map(this.all.map(c=>[c.key,c]));this.all=[];const a=e.width/2,s=new Set(e.solids),o=new Set(e.cuts.map(c=>c.op));e.ops.forEach((c,l)=>{const{mover:d}=c;if(!d)return;let u=d.on;for(;u&&!s.has(u);)u=u.on;const h=Math.max(0,d.box.x),p={...d.box,x:h,w:Math.min(e.width,d.box.x+d.box.w)-h};if(p.w<uh||p.h<uh)return;this.add(n,d,u,p,d.ops,d.masks,t,a,i);const m=e.ops.slice(l+1).filter(v=>!v.mover&&v.alpha>.02&&!o.has(v)&&Mn(v,p)&&!e.solids.some(f=>f!==u&&f.top>(u?.top??0)&&v.x>=f.x-1&&v.y>=f.y-1&&v.x+v.w<=f.x+f.w+1&&v.y+v.h<=f.y+f.h+1));m.length&&this.add(n,null,u,p,m,void 0,t,a,i)});for(const c of n.values())this.drop(c);return this.all.flatMap(c=>c.chunks.map(l=>l.mesh))}add(e,t,i,n,a,s,o,c,l){const d=t?.again,u=t&&!d?{x:Math.min(...a.map(x=>x.x)),y:Math.min(...a.map(x=>x.y)),r:Math.max(...a.map(x=>x.x+x.w)),b:Math.max(...a.map(x=>x.y+x.h))}:{x:n.x,y:n.y,r:n.x+n.w,b:n.y+n.h};t&&!d&&([u.r,u.b]=[Math.min(u.r,u.x+14e3),Math.min(u.b,u.y+6e3)]);const h=`${t?"on":"over"} ${Object.values(n)} ${JSON.stringify(s??0)} ${d?`part ${Cv(t.element)}`:l(a)}`,p=e.get(h);e.delete(h);const m={key:h,mover:t,box:n,ops:a,chunks:[],fade:p?.fade??null,stale:p?.stale??!1,next:p?.next??0,news:p?.news??0};p&&(p.fade=null),!m.fade&&s?.length&&(m.fade=this.fade(n,s));const v={...o,uBox:{value:new it(n.x-c,n.y,n.w,n.h)},uStand:{value:new it(i?.top??0,i?.cy??0,i?.delay??0,i?i.link:-1)},uShift:{value:new Ge},uFade:{value:m.fade},uFaded:{value:m.fade?1:0},uNear:{value:t?3e-5:4e-5}},[f,g]=d?[1,1]:[Math.max(1,Math.ceil((u.r-u.x)/ch)),Math.max(1,Math.ceil((u.b-u.y)/ch))],[M,w]=[(u.r-u.x)/f,(u.b-u.y)/g];for(let x=0;x<g;x++)for(let S=0;S<f;S++){const E={x:u.x+S*M,y:u.y+x*w,w:M,h:w},A=p?.chunks[m.chunks.length],_=A?.map??null;A&&(A.map=null);const R=new co({glslVersion:Dn,vertexShader:gv,fragmentShader:vv,side:jt,transparent:!0,depthWrite:!1,blending:za,blendEquation:Di,blendSrc:zr,blendDst:lr,blendSrcAlpha:zr,blendDstAlpha:lr,uniforms:{...v,uMap:{value:_},uArea:{value:new it(E.x-c,E.y,E.w,E.h)},uPad:{value:Ai}}}),T=new ei(Pv(n,c),R);T.frustumCulled=!1,T.renderOrder=t?3.5:3.6,m.chunks.push({area:E,map:_,mesh:T})}this.all.push(m)}update(e,t){for(const i of this.all){const{box:n,mover:a}=i,s=Math.max(0,e-n.y-n.h,n.y-t);if(s>500){if(s>4e3)for(const c of i.chunks)this.empty(c);for(const c of i.chunks)c.mesh.visible=!1;continue}if(a?.again){this.renew(i);continue}const o=a?.element.isConnected&&ya(a.element)||null;for(const c of i.chunks){const{area:l,mesh:d}=c,{uniforms:u}=d.material;o&&u.uShift.value.set(o.x,o.y);const h=u.uShift.value,p=m=>l.x+h.x<n.x+n.w+m&&l.x+l.w+h.x>n.x-m&&l.y+h.y<n.y+n.h+m&&l.y+l.h+h.y>n.y-m;(!c.map||i.stale)&&p(400)&&this.paint(i,c),d.visible=!!c.map&&p(0)}i.stale=!1}}renew(e){const t=e.mover,[i]=e.chunks;i.mesh.visible=!!i.map;const n=performance.now();if(n<e.next||!t.element.isConnected||i.map&&(e.news>Rv||!Yh(t.element)))return;const{ops:a,x:s,y:o}=t.again();if(a.some(v=>v.kind==="image"&&v.src&&!this.pictures.known(v.src))&&(e.news++,this.pictures.load(a,400,()=>{}).then(()=>el(t.element)),e.next=n+30,i.map))return el(t.element);const{box:c,at:l}=t,d={x:c.x-Ai,y:c.y-Ai,w:c.w+Ai*2,h:c.h+Ai*2},u=Math.min(hh,4096/d.w,4096/d.h),h=i.map?.image??wo(d,u),p=To(h,d);p.clearRect(d.x,d.y,d.w,d.h),p.translate(l.x-s,l.y-o);for(const v of a)or(p,v,u,this.pictures);i.map?i.map.needsUpdate=!0:i.mesh.material.uniforms.uMap.value=i.map=this.texture(h,!0),i.mesh.visible=!0;const m=performance.now();e.next=Math.max(e.next,m+(m-n)*Av-14)}late(e){for(const t of this.all)ar(t.ops).some(i=>i.kind==="image"&&(i.src===e||i.live===e)||i.masks?.some(n=>n.src===e))&&(t.stale=!0)}paint(e,t){this.empty(t);const{area:i}=t,n={x:i.x-Ai,y:i.y-Ai,w:i.w+Ai*2,h:i.h+Ai*2},a=Math.min(hh,4096/n.w,4096/n.h),s=wo(n,a),o=To(s,n);for(const c of e.ops)Mn(c,n)&&or(o,c,a,this.pictures);t.map=this.texture(s),t.mesh.material.uniforms.uMap.value=t.map}fade(e,t){const i=Math.min(1,700/e.w,700/e.h),n=wo(e,i),a={...e,kind:"fill",paint:"#fff",r:[0,0,0,0],clips:[],masks:t,alpha:1,turn:null,filter:"",blend:""};return or(To(n,e),a,i,this.pictures),this.texture(n)}texture(e,t=!1){const i=new hc(e);return i.generateMipmaps=!0,i.minFilter=xi,i.magFilter=xt,i.anisotropy=Math.min(8,this.renderer.capabilities.getMaxAnisotropy()),i.flipY=!1,i.premultiplyAlpha=!0,this.renderer.initTexture(i),t||(e.width=e.height=0),i}empty(e){e.map?.dispose(),e.map=null}drop(e){e.fade?.dispose();for(const t of e.chunks)this.empty(t),t.mesh.geometry.dispose(),t.mesh.material.dispose()}dispose(){this.all.forEach(e=>this.drop(e)),this.all=[]}}function wo(r,e){return Object.assign(document.createElement("canvas"),{width:Math.max(1,Math.round(r.w*e)),height:Math.max(1,Math.round(r.h*e))})}function To(r,e){const t=r.getContext("2d");return Or(t),t.setTransform(r.width/e.w,0,0,r.height/e.h,0,0),t.translate(-e.x,-e.y),t}function Pv(r,e){const t=Math.max(1,Math.ceil(r.h/16)),[i,n]=[r.x-e,r.x+r.w-e],a=new Float32Array(t*18);for(let o=0;o<t;o++){const[c,l]=[r.y+r.h*o/t,r.y+r.h*(o+1)/t];a.set([i,c,0,i,l,0,n,l,0,i,c,0,n,l,0,n,c,0],o*18)}const s=new Pt;return s.setAttribute("position",new nt(a,3)),s}const Dv=1450,Uv=1e3,Iv=85,Nv=170,Eo=1600,Ao=15,Fv=260,fh={link:-1,solid:null},Ov=r=>r<.5?4*r*r*r:1-Math.pow(-2*r+2,3)/2,kv=r=>1-Math.pow(1-r,2.6);class Bv{constructor(e,t,i,n,a,s){this.canvas=e,this.settings=t,this.scroller=i,this.pages=n,this.pictures=a,this.reduced=s,this.renderer=new G0({canvas:e,antialias:!0,alpha:!0,stencil:!0,powerPreference:"high-performance"}),this.renderer.outputColorSpace=Wr,this.renderer.setClearColor(0,0),this.scene.add(this.root),this.strips=new Lv(this.renderer,a),this.shared={uPath:{value:null},uStart:{value:0},uStep:{value:1},uScroll:{value:0},uOpen:{value:0},uRange:{value:new Ge},uHover:{value:Array.from({length:Mo},()=>new Ge(-7,0))},uScreen:{value:new Ge(1,1)},uClear:{value:0},uTime:{value:0},uDone:{value:0},uThings:{value:this.things.shown},uSince:{value:0},uTouch:{value:new X}}}canvas;settings;scroller;pages;pictures;reduced;scan;path;open=0;hit=fh;cost={frames:0,total:0,worst:0,tiles:0};onFrame=()=>{};onClosed=()=>{};position=()=>0;renderer;scene=new Sd;root=new Yr;camera=new Wt;view={width:1,height:1};shared;labels=[];things=new J0;strips;tiles=[];trash=[];frame=0;last=0;started=0;scroll=0;middle=0;done=0;arrived={value:0};track=0;wanted=0;progress=0;pointer=null;lean={x:0,y:0};hovers=[];density=2;signature="";dead=!1;get most(){return Math.max(1,this.scan.height-this.view.height)}async load(){await Promise.all([document.fonts.ready,this.pages.open(),sl(document,1500)]),lu(document);const{pictures:e}=this;let t=this.pages.read(this.scroller,e);if(!t)return!1;await e.load(ar(t.ops),Eo,this.late);const i=await $o(Eo);return this.dead||((i||ar(t.ops).some(n=>n.kind==="image"&&n.src&&!n.src.startsWith("data:")&&(e.seeThrough(n.src)||e.ground(n.src))))&&(t=this.pages.read(this.scroller,e)??t),i&&await e.load(ar(t.ops),Eo,this.late),this.dead)?!1:(this.build(t),!0)}async refresh(e=!1){let t=this.pages.read(this.scroller,this.pictures);return await $o(700)&&(t=this.pages.read(this.scroller,this.pictures)),!t||this.dead?!1:!e&&mh(t)===this.signature?(this.scan.links=t.links,!1):(await this.pictures.load(ar(t.ops),700,this.late),this.dead?!1:(this.build(t),!0))}glance(){this.pages.read(this.scroller,this.pictures)}late=e=>{this.strips.late(e);for(const t of this.tiles)t.ops.some(i=>i.kind==="image"&&(i.src===e||i.live===e)||i.masks?.some(n=>n.src===e))&&(t.stale=!0)};build(e){const t={tiles:this.tiles,trash:this.trash,objects:[...this.root.children]};this.trash=[],this.tiles=[],this.scan=e,this.signature=mh(e),this.resize();const{shared:i,pictures:n}=this,a=e.width/2,s=e.width+e.gutter*2,o={...i,uHalf:{value:a},uGutter:{value:e.gutter},uShadow:{value:0}},c=[],l=this.path.near,d=Math.min(this.renderer.capabilities.maxTextureSize,3600);this.density=Math.min(3,Math.max(1.5,this.renderer.getPixelRatio()*l),d/s);const u=Gv(e),h=({from:A,to:_},R,T)=>R+T/2>=A&&R+T/2<_,p=u.map(A=>{const _=[...e.solids,...e.cuts.map(R=>R.op)].filter(R=>h(A,R.y,R.h)&&R.h<Co);return{top:Math.min(A.from,..._.map(R=>R.y-3)),end:Math.max(A.to,..._.map(R=>R.y+R.h+3))}}),m=(A,_)=>u.some((R,T)=>h(R,A,_)&&A>=p[T].top&&A+_<=p[T].end);e.solids=e.solids.filter(A=>m(A.y,A.h));const v=new Set(e.solids);e.cuts=e.cuts.filter(A=>m(A.op.y,A.op.h)&&(!A.on||v.has(A.on)));const f=new Q0,g=new Map(t.tiles.map(A=>[A.key,A]));for(const[A,{from:_,to:R,background:T,doc:C}]of u.entries()){const{top:L,end:I}=p[A],D={x:0,y:L-gh,w:e.width,h:I-L+gh*2},N=e.ops.filter(oe=>Mn(oe,D)),F=e.cuts.filter(oe=>oe.op.y+oe.op.h/2>=_&&oe.op.y+oe.op.h/2<R),U=Hv(T,e),Z=U[0]*.3+U[1]*.59+U[2]*.11>.5,H={...o,uMap:{value:null},uCuts:{value:null},uGround:{value:new We().setRGB(...U)},uMapped:{value:0},uWas:{value:null},uMix:{value:1},uDark:{value:Z?.26:.5},uTile:{value:new X(D.w,D.y,D.h)}},q=F.length?nv(F,Math.min(2e3,d/this.density)):null,Q=`${_} ${R} ${D.y} ${D.h} ${e.width} ${this.density} ${T} ${Ro(N)} ${F.length}`,Me={...D,from:_,to:R,background:T,doc:C,ops:N,key:Q,packed:q,uniforms:H,meshes:[],map:null,cuts:null,was:null,stale:!1},pe=g.get(Q);if(pe&&!pe.stale)[Me.map,Me.cuts]=[pe.map,pe.cuts],[pe.map,pe.cuts]=[null,null],this.dress(Me);else if(!this.reduced&&this.open>.9&&!N.some(oe=>oe.mover)){const oe=t.tiles.find(Y=>Y.map&&!Y.was&&Y.from===_&&Y.to===R&&Y.w===D.w&&Y.y===D.y&&Y.h===D.h&&!Y.ops.some(K=>K.mover));oe&&([Me.was,oe.map]=[oe.map,null],H.uWas.value=Me.was,H.uMix.value=0)}const Ne=(oe,Y,K,me,Ce,ge={})=>{const Ee=this.mesh(oe,Y,K,me,Ce,ge);return c.push(Ee),Ee};Ne(sn(a+e.gutter,_,R),So,bo,H,0);const ie=new K0;for(const oe of e.solids)oe.y+oe.h/2>=_&&oe.y+oe.h/2<R&&iv(ie,f,oe,a,oe.link);if(ie.position.length){const oe=ie.geometry();Me.meshes.push(Ne(oe,Jc,Kc,H,3)),Me.meshes.push(Ne(oe,Jc,Kc,{...H,uShadow:{value:1}},1,{transparent:!0,depthWrite:!1,stencilWrite:!0,stencilFunc:$u,stencilRef:0,stencilZPass:Yu}))}if(q){const oe=av(q,a,Y=>Y.on&&Y.on.link>=0?Y.on.link:Y.link);Me.meshes.push(Ne(oe,cv,hv,H,4,{transparent:!0,depthWrite:!1,blending:za,blendEquation:Di,blendSrc:zr,blendDst:lr,blendSrcAlpha:zr,blendDstAlpha:lr}))}for(const oe of Me.meshes)oe.visible=!!Me.map;this.tiles.push(Me)}const[M,w]=[this.edgeColor(e,0),this.edgeColor(e,e.height-1)],x=A=>({...o,uMapped:{value:0},uMap:{value:null},uWas:{value:null},uMix:{value:1},uTile:{value:new X(1,0,1)},uGround:{value:new We().setRGB(...A)}});c.push(this.mesh(sn(a+e.gutter,-3200,0),So,bo,x(M),0)),c.push(this.mesh(sn(a+e.gutter,e.height,e.height+3200),So,bo,x(w),0));const S=A=>new X(...A[0]*.3+A[1]*.59+A[2]*.11>.5?[.1,.1,.12]:[1,1,1.03]);if(this.track=a+(e.gutter>=16?e.gutter/2:e.gutter),this.settings.progress!==!1){const A=e.sections.map(_=>_.y).slice(0,pa);for(;A.length<pa;)A.push(-9999);c.push(this.mesh(sn(pv,-40,e.height+40),fv,mv,{...o,uDot:{value:S(e.ground)},uTrack:{value:this.track},uStops:{value:A},uLength:{value:e.height}},6,{transparent:!0,depthWrite:!1}))}const E=this.view.width<768;if(this.settings.stars!==!1){const A=(L,I,D,N,F)=>{const U={value:e.width/Math.round(e.width/D)};c.push(this.mesh(sn(a,L,I),_v,xv,{...o,uPitch:U,uDot:{value:S(N)},...F},.5,{transparent:!0,depthWrite:!1}))},_=Math.max(1,1.2/l),R=this.path.top+this.view.height/2+this.path.lead;R<-40&&A(R-240,-4,(E?6.5:9)*_,M,{uTop:{value:R},uEnd:{value:-4}});const T=this.most+this.view.height/2+this.path.bottom,C=e.height+6;T-C>40&&A(C,T+240,(E?5:6.5)*_,w,{uTop:{value:T},uEnd:{value:C},uSince:this.arrived})}c.push(...this.strips.build(e,o,Ro)),this.labels=Ev(f,e,E,this.settings.shapes),this.things.set(Y0(f)),c.push(this.mesh(f.geometry(),uv,dv,o,5,{transparent:!0,depthWrite:!1},!0)),this.root.add(...c),this.renderer.compile(this.scene,this.camera),this.root.remove(...t.objects);for(const A of t.trash)A.dispose();for(const A of t.tiles)this.strip(A),this.fade(A);this.middleAt(),this.develop(1e9,0)}mesh(e,t,i,n,a,s={},o=!1){const c=new co({glslVersion:Dn,vertexShader:t,fragmentShader:i,uniforms:n,side:jt,...s});this.trash.push(c,e);const l=o?new Id(e,c):new ei(e,c);return l.frustumCulled=!1,l.renderOrder=a,l}edgeColor(e,t){const i=document.createElement("canvas"),n=e.width/24,a=t>0?Math.max(0,t+1-n*1.5):0;if(Oa(i,{x:0,y:a,w:e.width,h:n},24/e.width,e.ops.filter(u=>(u.kind==="fill"||u.kind==="image"&&u.alpha>.5)&&!u.mover&&u.w>e.width*.9&&u.y<=a+1&&u.y+u.h>=a+n-1),(t?e.parts.at(-1):e.parts[0]).background,this.pictures),!i.width||!i.height)return e.ground;const{data:s}=i.getContext("2d").getImageData(0,0,i.width,1),o=u=>s.reduce((h,p,m)=>m%4===u?h+p:h,0)/i.width/255,c=[o(0),o(1),o(2)],l=Math.max(...c),d=l>.12&&l<.62&&e.ops.some(u=>u.kind==="image"&&u.w>e.width*.9&&u.y<=a+1&&u.y+u.h>=a+n-1)?.2:1;return c.map(u=>u*d)}dress(e){e.uniforms.uMap.value=e.map,e.uniforms.uCuts.value=e.cuts,e.uniforms.uMapped.value=e.map?1:0;for(const t of e.meshes)t.visible=!!e.map}fade(e){e.was?.dispose(),e.was=e.uniforms.uWas.value=null,e.uniforms.uMix.value=1}strip(e){e.map?.dispose(),e.cuts?.dispose(),e.map=e.cuts=null}develop(e,t){const{path:i,middle:n,tiles:a}=this,[s,o]=[n+i.top,n+i.bottom],c=m=>Math.max(0,s-m.to,m.from-o),l=performance.now(),d=a.filter(m=>(!m.map||m.stale)&&c(m)<=t).sort((m,v)=>c(m)-c(v));for(const m of d)if(this.paint(m),performance.now()-l>e)break;const u=a.filter(m=>m.map),h=(this.view.width<768?26e6:72e6)/(this.density*this.density);let p=u.reduce((m,v)=>m+v.w*v.h,0);if(!(p<=h))for(const m of u.sort((v,f)=>c(f)-c(v))){if(p<=h||c(m)<300)break;p-=m.w*m.h,this.strip(m),this.dress(m)}}paint(e){this.strip(e),e.stale=!1,this.cost.tiles++;const{pictures:t}=this,i=Math.min(this.density,Math.min(this.renderer.capabilities.maxTextureSize,4096)/e.h),n=e.doc.createElement("canvas");if(Oa(n,e,i,e.ops,e.background,t),e.map=this.texture(n,!1),e.packed){const{items:a,w:s,h:o}=e.packed,c=e.doc.createElement("canvas");c.width=Math.ceil(s*i),c.height=Math.ceil(o*i);const l=c.getContext("2d");Or(l);for(const{cut:d,x:u,y:h,pad:p}of a){const{op:m}=d;l.setTransform(c.width/s,0,0,c.height/o,0,0),l.beginPath(),l.save(),l.rect(u,h,m.w+p*2,m.h+p*2),l.clip(),l.translate(u+p-m.x,h+p-m.y),or(l,{...m,clips:m.clips.filter(v=>!!v.path)},i,t),l.restore()}e.cuts=this.texture(c,!0)}this.dress(e)}texture(e,t){const i=new hc(e);return i.generateMipmaps=!0,i.minFilter=xi,i.magFilter=xt,i.anisotropy=Math.min(16,this.renderer.capabilities.getMaxAnisotropy()),i.flipY=!1,i.premultiplyAlpha=t,this.renderer.initTexture(i),e.width=e.height=0,i}resize(){const e={width:this.canvas.clientWidth||window.innerWidth,height:this.canvas.clientHeight||window.innerHeight};this.view=e,this.renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),this.renderer.setSize(e.width,e.height,!1),this.renderer.getDrawingBufferSize(this.shared.uScreen.value);const t=ov(e,this.scan.width+this.scan.gutter*2);this.path?this.path.fit(e,t):this.path=new sv(e,t);const{path:i,camera:n,shared:a}=this;n.fov=Math.atan(e.height/2/i.distance)*360/Math.PI,n.aspect=e.width/e.height,n.near=i.distance*.08,n.far=i.distance*6,n.position.set(0,0,i.distance),n.updateProjectionMatrix(),a.uClear.value=e.width>=1024?212/e.width*a.uScreen.value.x:0,a.uPath.value=i.table,a.uStart.value=i.start,a.uStep.value=i.step,a.uRange.value.set(i.top,i.bottom)}start(){this.wanted=1,this.scroll=this.position(),this.done=0,this.middleAt(),this.develop(1e9,0),this.frame||(this.last=this.started=performance.now(),this.frame=requestAnimationFrame(this.tick))}keepClear(e){this.things.keepClear(e)}close(){this.wanted=0}setPointer(e){this.pointer=e}scrollFor(e){const{sections:t}=this.scan,{lead:i,current:n}=this.path,a=t[e+1]?.y??1/0;return(Math.min(t[e].y+this.view.height*.3,a-n-12)-this.view.height/2-i)/(1-Math.min(.9,i/this.most))}flat(e){const{left:t,top:i,right:n,bottom:a}=e.getBoundingClientRect(),s=this.scroller.top+this.scan.parts[0].shift,o=({x:c,y:l,w:d,h:u})=>c+d>t-this.scan.left&&c<n-this.scan.left&&l+u>i+s&&l<a+s;return!this.scan.cuts.some(c=>o(c.op))&&!this.scan.solids.some(c=>o(c)&&!(c.w>n-t&&c.h>a-i))}pick(e){if(this.open<.9)return fh;const{scan:t,path:i}=this,n=t.width/2,a=l=>{const{x:d,s:u}=i.unproject(e.x,e.y,l);return{x:d+n,y:u+this.middle}},s=a(0),o=t.solids.filter(l=>Math.abs(l.y+l.h/2-s.y)<l.h/2+60),c=[...new Set(o.map(l=>l.top))].sort((l,d)=>d-l);for(const l of c){const d=a(l),u=o.find(p=>p.top===l&&d.x>=p.x&&d.x<=p.x+p.w&&d.y>=p.y&&d.y<=p.y+p.h);if(!u)continue;const h=this.linkAt(d);return{link:h>=0?h:u.link,solid:u.link>=0?u:null}}return{link:this.linkAt(s),solid:null}}linkAt(e){let t=-1,i=1/0;return this.scan.links.forEach((n,a)=>{const s=Wo(n);s.w*s.h<i&&s.w>0&&e.x>=s.x&&e.x<=s.x+s.w&&e.y>=s.y&&e.y<=s.y+s.h&&([t,i]=[a,s.w*s.h])}),t}point(e){this.hit={link:e,solid:this.scan.solids.find(t=>t.link===e&&e>=0)??null}}middleAt(){const e=Math.min(1,Math.max(0,this.scroll/this.most));return this.middle=this.scroll+this.view.height/2+this.path.lead*this.open*(1-e),e}tick=e=>{this.frame=requestAnimationFrame(this.tick);const t=performance.now(),i=Math.min(50,e-this.last);this.last=e;const n=this.reduced?1:this.wanted?i/Dv:-i/Uv;this.progress=this.reduced?this.wanted:Math.min(1,Math.max(0,this.progress+n)),this.open=this.wanted?kv(this.progress):Ov(this.progress);const a=this.position(),s=this.reduced?1:1-Math.exp(-i/Iv);this.scroll+=(a-this.scroll)*s,Math.abs(a-this.scroll)<.05&&(this.scroll=a);const o=this.middleAt();this.done+=(o-this.done)*(this.reduced?1:1-Math.exp(-i/Nv));const c=this.reduced||!this.pointer?{x:0,y:0}:{x:this.pointer.x/this.view.width-.5,y:this.pointer.y/this.view.height-.5},l=1-Math.exp(-i/260);this.lean.x+=(c.x-this.lean.x)*l,this.lean.y+=(c.y-this.lean.y)*l,this.path.yaw=-this.lean.x*.07*this.open,this.path.pitch=-this.lean.y*.035*this.open,this.root.rotation.set(this.path.pitch,this.path.yaw,0),this.path.bend(this.open),this.develop(this.progress<1?0:5,this.progress<1?0:this.view.height*1.4),this.strips.update(this.middle+this.path.top,this.middle+this.path.bottom),this.pointer&&this.wanted&&(this.hit=this.pick(this.pointer)),this.hover(i);for(const m of this.tiles)m.was&&(m.uniforms.uMix.value=Math.min(1,m.uniforms.uMix.value+i/Fv),m.uniforms.uMix.value===1&&this.fade(m));this.things.update(this.path,this.middle,this.view,this.open,this.reduced?1e6:i);const{shared:d}=this;d.uOpen.value=this.open,this.reduced||(d.uTime.value=(e-this.started)/1e3),this.open>.45&&(d.uSince.value=this.reduced?99:d.uSince.value+i/1e3),this.open>.45&&this.middle+this.path.bottom>this.scan.height+60&&(this.arrived.value=this.reduced?99:this.arrived.value+i/1e3);const u=d.uTouch.value,h=this.pointer&&!this.reduced?this.path.unproject(this.pointer.x,this.pointer.y):null;h&&u.set(h.x,h.s+this.middle,u.z),u.z+=((h?1:0)-u.z)*l,d.uDone.value=this.done*this.scan.height,d.uScroll.value=this.middle,this.renderer.render(this.scene,this.camera),this.onFrame({scan:this.scan,path:this.path,scroll:this.middle,ahead:this.path.lead*Math.max(0,1-this.scroll/(this.view.height*.1)),open:this.open,labels:this.labels,things:this.things,hit:this.hit,view:this.view,time:e-this.started,track:{x:this.track,y:this.done*this.scan.height,done:this.done}});const p=performance.now()-t;this.cost.frames++,this.cost.total+=p,this.cost.worst=Math.max(this.cost.worst,p),!this.wanted&&this.progress===0&&(cancelAnimationFrame(this.frame),this.frame=0,this.onClosed())};hover(e){const t=this.hit.link>=0?this.hit.link:-1,i=this.hovers.length<Mo;t>=0&&i&&!this.hovers.some(n=>n.id===t)&&this.hovers.push({id:t,amount:0,speed:0});for(const n of this.hovers){const a=n.id===t?1:0;if(this.reduced)n.amount=a;else for(let s=e/1e3;s>0;s-=.008){const o=Math.min(.008,s);n.speed+=((a-n.amount)*Ao*Ao-2*Ao*n.speed)*o,n.amount+=n.speed*o}}this.hovers=this.hovers.filter(n=>n.id===t||n.amount>.004),this.shared.uHover.value.forEach((n,a)=>n.set(this.hovers[a]?.id??-7,this.hovers[a]?.amount??0))}async proof(e){const{scan:t,pictures:i}=this,n=document.createElement("canvas");return Oa(n,{x:0,y:0,w:t.width,h:Math.min(t.height,16e3/e)},e,t.ops,t.background,i),n.toDataURL("image/png")}dispose(){this.dead=!0,cancelAnimationFrame(this.frame),this.root.clear();for(const e of this.tiles)this.strip(e),this.fade(e);this.strips.dispose();for(const e of this.trash)e.dispose();this.renderer.dispose(),this.renderer.forceContextLoss()}}const zv=(r,e)=>r==="mover"&&e?.again?e.at:r==="live"||r==="element"||r==="on"?void 0:e,Ro=r=>JSON.stringify(r.filter(e=>!e.idle),zv),mh=r=>`${r.width} ${r.height} ${r.links.length} ${Ro(r.ops)}`;function Hv(r,e){if(r===e.background)return e.ground;const t=Object.assign(document.createElement("canvas"),{width:1,height:1}).getContext("2d");t.fillStyle=r,t.fillRect(0,0,1,1);const{data:i}=t.getImageData(0,0,1,1);return[i[0]/255,i[1]/255,i[2]/255]}const gh=24,Co=1100;function Gv(r){const[e,t]=[260,620],i=[...r.solids.map(s=>[s.y-3,s.y+s.h+3]),...r.cuts.map(s=>[s.op.y-3,s.op.y+s.op.h+3])].sort((s,o)=>s[0]-o[0]),n=[];for(const[s,o]of i){const c=n[n.length-1];c&&s<=c[1]?c[1]=Math.max(c[1],o):n.push([s,o])}const a=[];for(const s of r.parts){let o=s.from;for(;o<s.to;){let c=Math.min(s.to,o+t);s.to-c<120&&(c=Math.min(s.to,o+Co));const l=c<s.to&&n.find(([d,u])=>c>d&&c<u);l&&(l[0]>=o+e?c=l[0]:l[1]<=o+Co&&(c=l[1])),c=Math.min(s.to,c),a.push({from:o,to:c,background:s.background,doc:s.doc}),o=c}}return a}function sn(r,e,t){const i=Math.max(1,Math.ceil((t-e)/16)),n=new Float32Array(i*18);for(let s=0;s<i;s++){const o=e+(t-e)*s/i,c=e+(t-e)*(s+1)/i;n.set([-r,o,0,-r,c,0,r,c,0,-r,o,0,r,c,0,r,o,0],s*18)}const a=new Pt;return a.setAttribute("position",new nt(n,3)),a}const Vv=`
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
`,Wv=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,fa=new mu;let ma=null;const Xv=()=>{let r=document.querySelector("[data-curved-3d-pages]");return r||(r=document.createElement("div"),r.dataset.curved3dPages="",r.setAttribute("data-curved-3d-ignore",""),r.inert=!0,document.body.append(r)),r},ga=r=>(ma?.of!==r&&(ma={of:r,is:new du(r,Xv())}),ma.is);async function qv(r){const e=ga(r);await e.open();const t=e.read(new Ia(document,r),fa);t&&await fa.load(ar(t.ops),8e3,()=>{})}class jv{constructor(e){this.settings=e;const t={back:"Back to flat",sections:"Sections",...e.text};this.scroller=new Ia(document,e);const i=this.host.attachShadow({mode:"open"}),n=new CSSStyleSheet;n.replaceSync(Vv),i.adoptedStyleSheets=[n],this.host.setAttribute("data-curved-3d-ignore",""),i.innerHTML='<div class="root" data-phase="loading"><div class="void"></div><div class="stage" aria-hidden="true"></div><canvas class="overlay" aria-hidden="true"></canvas><div class="track" tabindex="-1"><div class="length"></div></div><nav class="hud"><ul></ul></nav><div class="hud"><button type="button" class="back"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/></svg><span></span><kbd>Esc</kbd></button></div></div>';const a=s=>i.querySelector(s);this.root=a(".root"),this.track=a(".track"),this.length=a(".length"),this.list=a("ul"),this.back=a(".back"),this.back.querySelector("span").textContent=t.back,a("nav").setAttribute("aria-label",t.sections),a(".stage").append(this.canvas),this.stage=new Bv(this.canvas,e,this.scroller,ga(e),fa,this.reduced),this.overlay=new Ah(a(".overlay"),{progress:e.progress!==!1,rulers:e.rulers!==!1}),document.body.append(this.host)}settings;host=document.createElement("curved-3d");root;track;length;list;back;canvas=document.createElement("canvas");stage;overlay;scroller;abort=new AbortController;observers=[];reduced=Wv();ready=!1;timer=0;syncing=0;busy=0;address=location.href;settled=()=>{};closed=new Promise(e=>this.settled=e);async open(){const{stage:e,overlay:t,track:i,scroller:n}=this;return e.position=()=>i.scrollTop,await e.load()?this.abort.signal.aborted?!1:(this.ready=!0,this.arrange(),i.scrollTop=n.top,e.onFrame=a=>{t.draw(a),this.root.toggleAttribute("data-hot",a.hit.link>=0)},t.onActive=a=>{this.list.querySelectorAll("button").forEach((s,o)=>o===a?s.setAttribute("aria-current","true"):s.removeAttribute("aria-current"))},e.onClosed=()=>{this.root.dataset.phase="gone",setTimeout(()=>this.remove(),200)},this.listen(),e.start(),this.root.dataset.phase="open",this.track.focus({preventScroll:!0}),this.settings.onOpen?.(),this.waits.push(window.setTimeout(this.wake,this.reduced?100:1600)),!0):(this.remove(),!1)}wake=async()=>{const{scroller:e}=this,t=performance.now(),i=window.innerHeight*.85,n=e.top,a=Math.min(e.most,i*14);if(a<40)return;Ea(2e3);const s=l=>{e.to(l),this.put=e.top};this.waking=!0;const o=l=>l.getElementsByTagName("*").length,c=[...e.root.getElementsByTagName("*")].filter(l=>{const{top:d,bottom:u,width:h,height:p}=l.getBoundingClientRect();return u>0&&d<window.innerHeight&&h>80&&p>60&&o(l)>3&&o(l)<200});for(const l of[!1,!0]){if(l&&c.filter(d=>!d.isConnected||o(d)<2).length<2)break;this.waking=!l;for(let d=i;d<a+i&&!(this.abort.signal.aborted||this.root.dataset.phase!=="open"||this.stirred>t||performance.now()-t>(l?9e3:1500));d+=i)s(Math.min(d,a)),await new Promise(u=>requestAnimationFrame(()=>requestAnimationFrame(u))),l&&(await new Promise(u=>setTimeout(u,320)),this.stage.glance(),this.again(!1,!0))}if(!this.abort.signal.aborted){s(this.stirred>t?Math.min(this.track.scrollTop,e.most):n);for(const l of[500,1200])this.waits.push(window.setTimeout(()=>{this.waking=!1,this.again(!1,!0)},l))}};waking=!1;close=()=>{if(!this.ready)return this.remove();this.root.dataset.phase!=="closing"&&(this.sync(),this.root.dataset.phase="closing",this.stage.close())};remove(){this.abort.signal.aborted||(this.abort.abort(),clearTimeout(this.timer),clearTimeout(this.syncing),this.waits.forEach(clearTimeout),this.observers.forEach(e=>e.disconnect()),this.stage.dispose(),this.host.remove(),ma?.is.close(),this.settings.onClose?.(),this.settled())}arrange(){const{stage:e,list:t}=this;this.length.style.height=`${e.most+this.root.clientHeight}px`;const i=e.scan.sections.map(a=>a.name);[...t.querySelectorAll(".name")].map(a=>a.textContent).join("|")!==i.join("|")&&t.replaceChildren(...i.map((a,s)=>{const o=document.createElement("li");return o.innerHTML='<button type="button"><span class="name"></span><span class="dot"></span></button>',o.querySelector(".name").textContent=a,o.querySelector("button").addEventListener("click",()=>this.goTo(s)),s===this.overlay.active&&o.firstElementChild.setAttribute("aria-current","true"),o}));const n=[t,this.back].map(a=>a.getBoundingClientRect()).filter(a=>a.width);e.keepClear(n.map(a=>({x0:a.left,y0:a.top,x1:a.right,y1:a.bottom}))),this.overlay.dots=[...t.querySelectorAll(".dot")].map(a=>a.getBoundingClientRect()).filter(a=>a.width).map(a=>({x:a.x+a.width/2,y:a.y+a.height/2}))}goTo(e){this.overlay.picked=e;const t=e===0?0:this.stage.scrollFor(e);this.track.scrollTo({top:t,behavior:this.reduced?"instant":"smooth"})}sync=()=>{const e=Math.min(this.track.scrollTop,this.scroller.most);Math.abs(this.scroller.top-e)<=1||(this.scroller.to(e),this.put=this.scroller.top)};gliding=0;hands=0;put=-1;due=0;cost=0;lastRead=0;stirred=0;again=(e=!1,t=!1)=>{if(!this.ready||this.root.dataset.phase!=="open"||this.waking&&!e)return;const i=performance.now(),n=i+(t?Math.max(20,this.lastRead+Math.min(400,80+this.cost*4)-i):e?140:350*2**this.busy);this.timer&&this.due<=n&&!e||(clearTimeout(this.timer),this.due=n,this.timer=window.setTimeout(async()=>{if(this.timer=0,!t&&(this.syncing||!e&&performance.now()-this.stirred<450))return this.again(e);const a=performance.now(),s=this.stage.refresh(e);this.watch?.takeRecords();const o=await s;this.lastRead=performance.now(),this.cost=this.lastRead-a,this.busy=o&&!e&&!t?Math.min(5,this.busy+1):0,o&&this.arrange()},n-i))};settle(e){const t=qh(e,i=>this.stage.flat(i));return t==="found"&&this.again(!1,!0),t==="known"}answer(){Ea(1500),this.waking=!1,this.busy=0,this.again(!1,!0);for(const e of[260,700,1400])this.waits.push(window.setTimeout(()=>this.again(!1,!0),e))}waits=[];watch;listen(){const{root:e,stage:t,overlay:i,track:n,scroller:a}=this,{signal:s}=this.abort;let o=0;n.addEventListener("scroll",()=>{this.stirred=performance.now(),Ea(700),this.stirred>this.gliding&&this.stirred-o>220&&(o=this.stirred,this.sync()),clearTimeout(this.syncing),this.syncing=window.setTimeout(()=>{this.syncing=0,this.sync(),this.again()},Math.max(160,this.gliding-performance.now()))},{signal:s,passive:!0}),(a.inner?a.root:window).addEventListener("scroll",()=>{if(Math.abs(a.top-this.put)<1)return;this.put=-1;const g=performance.now(),M=Math.abs(a.top-Math.min(n.scrollTop,a.most));M<=1||g-this.hands<300||(M>140&&(this.gliding=g+900),n.scrollTo({top:a.top,behavior:g<this.gliding&&!this.reduced?"smooth":"instant"}))},{signal:s,passive:!0});const c=()=>{this.hands=performance.now(),this.gliding=0,i.picked=-1};for(const g of["wheel","touchmove"])e.addEventListener(g,c,{signal:s,passive:!0});n.addEventListener("pointerdown",c,{signal:s});let l=0,d=0;window.addEventListener("keydown",g=>{const M=this.root.getRootNode().activeElement?.matches("button");if(!/^(Arrow(Up|Down)|Page(Up|Down)|Home|End)$/.test(g.key)&&(g.key!==" "||M)||(c(),g.ctrlKey||g.metaKey||g.altKey||g.defaultPrevented))return;g.preventDefault();const w=n.scrollHeight-n.clientHeight,x=n.clientHeight*.875,S=g.timeStamp-d<400?l:n.scrollTop,E={ArrowUp:-40,ArrowDown:40,PageUp:-x,PageDown:x," ":g.shiftKey?-x:x,Home:-w,End:w}[g.key];l=Math.max(0,Math.min(w,S+(g.key==="Home"||g.key==="End"?E*2:E))),d=g.timeStamp,n.scrollTo({top:l,behavior:this.reduced?"instant":"smooth"})},{signal:s,capture:!0});const u=g=>({x:g.clientX,y:g.clientY}),h=g=>g.composedPath()[0].closest?.("button")!=null;e.addEventListener("pointermove",g=>{if(g.pointerType!=="mouse")return;this.stirred=performance.now();const M=u(g),w=i.noteAt(M);t.setPointer(h(g)||w?null:M),w?t.point(w.link):h(g)&&t.point(-1)},{signal:s}),e.addEventListener("pointerleave",()=>{t.setPointer(null),t.point(-1)},{signal:s});for(const g of["wheel","touchmove","pointerdown","pointerup","mousedown","mouseup","touchstart","touchend","click","auxclick","dblclick","focusin","focusout"])this.host.addEventListener(g,M=>M.stopPropagation(),{signal:s,passive:!0});for(const g of["click","auxclick"])e.addEventListener(g,M=>{if(h(M)||g==="auxclick"&&M.button!==1)return;const w=u(M);this.press(i.noteAt(w)?.link??t.pick(w).link,M)},{signal:s});document.addEventListener("focusin",g=>{if(this.host.contains(g.target))return;t.setPointer(null);const M=t.scan.links.findIndex(x=>x.element===g.target);t.point(M);const w=t.scan.links[M]&&Wo(t.scan.links[M]);w?.w&&n.scrollTo({top:w.y-e.clientHeight*.45,behavior:this.reduced?"instant":"smooth"})},{signal:s}),window.addEventListener("keydown",g=>{g.key==="Escape"&&!g.defaultPrevented&&this.close()},{signal:s});const p=new ResizeObserver(()=>{const g=`${e.clientWidth} ${e.clientHeight} ${a.height}`;if(g===m)return;const M=!m;m=g,ga(this.settings).resize(),M||this.again(!0)});let m="";p.observe(e),p.observe(a.root),a.inner||p.observe(document.documentElement);const v=new MutationObserver(g=>{g.filter(M=>M.attributeName!=="style"||M.target===document.documentElement?!0:this.host.contains(M.target)||Uh(M.target)?!1:Aa(M.target)?!0:(Ch(M.target)&&this.again(!1,!0),!Lh(M.target))).filter(M=>{const w=M.target.nodeType===1?M.target:M.target.parentElement;return!w||this.host.contains(w)||w===document.documentElement||w===document.body?!0:!this.settle(M.type==="childList"?w.firstElementChild??w:w)}).some(M=>!this.host.contains(M.target)&&!M.target.closest?.("[data-curved-3d-ignore]"))&&(this.address!==location.href&&(this.address=location.href,this.busy=0),this.again())});this.watch=v,v.observe(a.root,{subtree:!0,childList:!0,characterData:!0,attributes:!0,attributeFilter:["style","class","src","open","hidden","aria-expanded","data-state"]}),v.observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","data-mode","style"]});const f=window.setInterval(()=>{Ph()&&this.again(!1,!0);for(const g of document.getAnimations()){const{effect:M}=g,{target:w,pseudoElement:x}=M??{};Sa(g)&&w&&!x&&!this.host.contains(w)&&M.getComputedTiming().iterations!==1/0&&this.settle(w)}},300);for(const g of["transitionrun","transitionend","transitioncancel","animationstart","animationend"])a.root.addEventListener(g,M=>{this.host.contains(M.target)||Aa(M.target)||M instanceof TransitionEvent&&!/transform|translate|height|opacity|display/.test(M.propertyName)||this.again(!1,!0)},{signal:s,passive:!0});this.observers.push(p,v,{disconnect:()=>clearInterval(f)})}press(e,t){const i=this.stage.scan.links[e];if(!i)return t.type==="click"&&this.tap(document.body,t),this.answer();const{element:n,field:a}=i;if(a&&n.ownerDocument===document){this.close(),this.closed.then(()=>n.focus());return}const{ctrlKey:s,metaKey:o,shiftKey:c,altKey:l,button:d}=t;if(n.ownerDocument!==document){const u=n.closest("a[href]");if(!u)return n.click(),this.answer();const h=document.createElement("a");return h.href=u.href,h.target=u.target,h.rel=u.rel,document.body.append(h),h.dispatchEvent(new MouseEvent("click",{bubbles:!0,cancelable:!0,ctrlKey:s,metaKey:o,shiftKey:c,altKey:l,button:d})),h.remove()}this.tap(n,t),this.answer()}tap(e,{ctrlKey:t,metaKey:i,shiftKey:n,altKey:a,button:s}){const o=e.getBoundingClientRect(),c={bubbles:!0,cancelable:!0,composed:!0,view:window,detail:1,ctrlKey:t,metaKey:i,shiftKey:n,altKey:a,button:s,clientX:o.x+o.width/2,clientY:o.y+o.height/2},l={...c,pointerId:1,pointerType:"mouse",isPrimary:!0};e.dispatchEvent(new PointerEvent("pointerdown",{...l,buttons:1})),e.dispatchEvent(new MouseEvent("mousedown",{...c,buttons:1})),e.dispatchEvent(new PointerEvent("pointerup",l)),e.dispatchEvent(new MouseEvent("mouseup",c)),e.dispatchEvent(new MouseEvent("click",c))}report(){const{stage:e}=this,{scan:t,cost:i}=e,n={};for(const s of t.solids)n[s.kind]=(n[s.kind]??0)+1;const a=ga(this.settings).missing;return{sheet:{width:t.width,height:t.height,left:t.left},sections:t.sections.map(s=>({name:s.name,at:Math.round(s.y)})),raised:{...n,outlines:t.cuts.length},links:t.links.length,pictures:{blocked:[...fa.blocked]},notes:[...new Set(t.remarks),...a.map(s=>`page not opened: ${s}`)],frame:{average:+(i.total/Math.max(1,i.frames)).toFixed(2),worst:+i.worst.toFixed(1),frames:i.frames,painted:i.tiles}}}proof(e=1){return this.stage.proof(e)}}export{jv as View,qv as warm};
