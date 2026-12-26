/*! curved-3d 0.1.0 | MIT | includes three.js, MIT, (c) three.js authors */
/* eslint-disable */
const Or=(r,e=0,t=1)=>Math.min(t,Math.max(e,r)),Bt=(r,e,t)=>{const i=Or((r-e)/(t-e));return i*i*(3-2*i)},qh=([r,e,t])=>r+e+t>1.5,Qo=(r,e)=>{const t=r.x+(e.x-r.x)*.5;return{a:{x:t,y:r.y},b:{x:t,y:e.y}}},Yh=(r,e,t)=>{const{a:i,b:n}=Qo(r,e),a=(s,o,l,c)=>(1-t)**3*s+3*(1-t)**2*t*o+3*(1-t)*t*t*l+t**3*c;return{x:a(r.x,i.x,n.x,e.x),y:a(r.y,i.y,n.y,e.y)}};class $h{constructor(e,t){this.canvas=e,this.parts=t,this.g=e.getContext("2d");const i=getComputedStyle(e);this.sans=i.fontFamily,this.mono=i.getPropertyValue("--curve-mono").trim()||"monospace"}canvas;parts;dots=[];active=0;picked=-1;onActive=()=>{};g;strength=[];ends=new Map;last=0;areas=[];passed=[];room=new Map;head=0;readout=1;inset=0;sans="sans-serif";mono="monospace";noteAt(e){return this.areas.find(t=>e.x>=t.x&&e.x<=t.x+t.w&&e.y>=t.y&&e.y<=t.y+t.h)?.note??null}draw(e){const{canvas:t,g:i}=this,{view:n,open:a}=e,s=Math.min(2,window.devicePixelRatio||1),[o,l]=[Math.round(n.width*s),Math.round(n.height*s)];(t.width!==o||t.height!==l)&&(t.width=o,t.height=l),i.setTransform(s,0,0,s,0,0),i.clearRect(0,0,n.width,n.height);const c=Bt(a,.55,1);c<=0||(this.measures(e,c),this.passed=[],this.wires(e,c),this.areas=[],n.width>=1024&&this.notes(e,c),this.parts.progress&&this.progress(e,c),this.parts.rulers&&this.rulers(e,c))}fade(e,t){return Bt(e,-10,t*.08)*(1-Bt(e,t*.84,t*.97))}progress({scan:e,path:t,scroll:i,view:n,track:a},s){const{g:o}=this,l=e.width/2+e.gutter,c=t.project(l+25,a.y-i);this.head=c.y;const d=!this.areas.some(m=>m.note.side>0&&c.y>m.y-14&&c.y<m.y+m.h+14),u=c.x<n.width-44;this.readout+=((d&&u?1:0)-this.readout)*.16,this.inset+=((u?0:1)-this.inset)*.16,o.font=`500 ${Or(12.5*c.scale,10,16)}px ${this.mono}`,o.textBaseline="middle";const h=.95*s*Bt(c.y,-10,24)*(1-Bt(c.y,n.height*.95,n.height)),p=`${Math.round(a.done*100)}%`;for(const[m,v,g]of[[this.readout,"left",c.x],[this.inset,"right",t.project(l-22,a.y-i).x]]){if(m<.01)continue;o.textAlign=v;const f=v==="right"&&qh(e.ground)?"20,20,24":"255,255,255";o.fillStyle=`rgba(${f},${h*m})`,o.fillText(p,g,c.y)}}rulers({scan:e,path:t,scroll:i,view:n},a){const{g:s}=this,o=e.width/2+e.gutter;s.textBaseline="middle";const l=Math.max(0,Math.ceil((i+t.top)/500)*500);for(let c=l;c<=Math.min(e.height,i+t.bottom);c+=500)for(const d of[-1,1]){const u=t.project(d*(o+25),c-i);if(this.areas.some(v=>v.note.side===d&&u.y>v.y-12&&u.y<v.y+v.h+12)||d>0&&Math.abs(u.y-this.head)<20)continue;s.font=`${Or(11.5*u.scale,8,15)}px ${this.mono}`;const h=s.measureText(String(c)).width+4;if(d<0?u.x<h:u.x>n.width-h)continue;const p=this.dots,m=d<0?this.free(`${c}`,u.x-h,u.y-7,h,14)*(p.length&&u.x-h<p[0].x+12&&u.y>p[0].y-16&&u.y<p[p.length-1].y+16?0:1):1;s.textAlign=d<0?"right":"left",s.fillStyle=`rgba(255,255,255,${.5*m*a*this.fade(u.y,n.height)})`,s.fillText(String(c),u.x,u.y)}}measures({labels:e,path:t,scroll:i,view:n,things:a},s){const{g:o}=this;o.textBaseline="middle";for(const l of e){const c=a.shown[l.thing]??1,d=l.y-i;if(d<t.top-100||d>t.bottom+100)continue;const u=t.project(l.x,d,l.h),h=this.fade(u.y,n.height)*(1-Bt(d,t.bottom*.45,t.bottom*.8));h<=.01||u.x<56||u.x>n.width-56||(o.font=`${Or(12*u.scale,8.5,14)}px ${this.mono}`,o.textAlign=l.align<0?"right":l.align>0?"left":"center",o.fillStyle=`rgba(255,255,255,${.62*s*h*c*c})`,o.fillText(l.text,u.x,u.y))}}wires({scan:e,path:t,scroll:i,ahead:n,view:a,track:s,things:o},l){const{g:c,dots:d}=this,u=e.sections[0]?.y??0,h=u+(i-n+t.current-u)*Bt(s.done,0,.07),p=h+Math.max(0,e.height-h)*Bt(s.done,.8,1);let m=0;if(e.sections.forEach((_,S)=>{_.y<=p&&(m=S)}),e.sections[this.picked]&&(m=this.picked),m!==this.active&&(this.active=m,this.onActive(m)),o.wire=[],!d.length)return;e.sections.forEach((_,S)=>{this.strength[S]=(this.strength[S]??0)+((S===m?1:0)-(this.strength[S]??0))*.12});const v=-(e.width/2+e.gutter),g=performance.now(),f=1-Math.exp(-Math.min(50,g-this.last)/110);this.last=g;const y=e.sections.map(_=>({targets:this.settled(_,g,f)})).flatMap(({targets:_},S)=>_.map(b=>({target:b,i:S}))).flatMap(({target:_,i:S})=>{const b=d[S],R=this.strength[S];if(!b||R<.01)return[];const x=_.y-i;if(x<t.top||x>t.bottom)return[];const A=t.project(_.x,x,_.h),C=_.x-v>170?t.project(v,x,_.h):A,P=R*l*Bt(A.y,-10,50)*(1-Bt(A.y,a.height*.8,a.height*.95))*Bt(C.x-b.x,16,60);return P<=.01?[]:[{dot:b,rim:C,p:A,alpha:P,lit:R,pale:_.pale}]});for(const{dot:_,rim:S,alpha:b,lit:R}of y){if(b<.05)continue;const x=Array.from({length:33},(A,C)=>Yh(_,S,C/32));this.passed.push(...x),R>.4&&o.wire.push(...x)}const w=[{ink:"255,255,255"}];if(y.some(_=>_.pale)){const _=new Path2D,[S,b]=[t.top,t.bottom];for(let x=0;x<=40;x++){const A=t.project(v,S+(b-S)*x/40);_.lineTo(A.x,A.y)}_.lineTo(a.width,a.height*2),_.lineTo(a.width,-a.height);const R=new Path2D(_);R.rect(-a.width,-a.height*4,a.width*4,a.height*12),w[0].area=R,w.push({ink:"20,20,24",area:_,pale:!0},{ink:"255,255,255",area:_,pale:!1})}for(const{ink:_,area:S,pale:b}of w){c.save(),S&&c.clip(S,"evenodd"),c.lineWidth=1;for(const{dot:R,rim:x,p:A,alpha:C,lit:P,pale:I}of y){if(b!==void 0&&b!==I)continue;const{a:H,b:F}=Qo(R,x);c.strokeStyle=`rgba(${_},${.55*C})`;const V=Math.hypot(A.x-R.x,A.y-R.y)*1.3;c.setLineDash(P>.985?[]:[V*P,V*2]),c.beginPath(),c.moveTo(R.x,R.y),c.bezierCurveTo(H.x,H.y,F.x,F.y,x.x,x.y),c.lineTo(A.x,A.y),c.stroke(),c.setLineDash([]),c.fillStyle=`rgba(${_},${C})`,c.beginPath(),c.arc(A.x,A.y,2.2*P,0,6.2832),c.fill()}c.restore()}}settled({name:e,targets:t},i,n){const a=this.ends.get(e);if(!t.length&&a&&i-a.since<900)return a.at;const s=a?.at.length===t.length,o=t.map((l,c)=>{const d=s?a.at[c]:void 0;if(!d||Math.abs(d.y-l.y)>700)return{...l};const u=(h,p)=>Math.abs(p-h)<.3?p:h+(p-h)*n;return{x:u(d.x,l.x),y:u(d.y,l.y),h:u(d.h,l.h),pale:l.pale}});return this.ends.set(e,{at:o,since:i}),o}free(e,t,i,n,a){const s=this.passed.some(c=>c.x>t-8&&c.x<t+n+8&&c.y>i-6&&c.y<i+a+6),o=this.room.get(e)??(s?0:1),l=o+((s?0:1)-o)*.16;return this.room.set(e,l),l}notes({scan:e,path:t,scroll:i,view:n,hit:a},s){const{g:o}=this,l=e.width/2+e.gutter;o.textBaseline="alphabetic";for(const c of e.notes){const d=c.y-i;if(d<t.top||d>t.bottom)continue;const u=t.project(c.x,d,c.h),{side:h}=c,p=Or(17*u.scale,11,21),m=20*u.scale,v=u.y-m,g=t.project(h*l,d).x+h*22*u.scale;o.font=`500 ${p}px ${this.sans}`;const f=o.measureText(c.text).width,y=h<0?g-f-200:n.width-24-g-f,w=s*this.fade(u.y,n.height)*Bt(y,-6,14)*(h<0?this.free(`${c.text} ${c.y}`,g-f,v-p*1.7,f,p*1.7+4):1);if(w<=.01)continue;const _=a.link===c.link?1:0,S=o.createLinearGradient(g,0,g+h*(f+40),0);S.addColorStop(0,`rgba(3,3,4,${.92*w})`),S.addColorStop(.75,`rgba(3,3,4,${.92*w})`),S.addColorStop(1,"rgba(3,3,4,0)"),o.fillStyle=S,o.fillRect(h<0?g-f-40:g,v-p*1.7,f+40,p*1.7),o.strokeStyle=`rgba(255,255,255,${(.42+.4*_)*w})`,o.lineWidth=1,o.beginPath(),o.moveTo(u.x,u.y),o.lineTo(u.x+h*m,v),o.lineTo(g+h*(f+6),v),o.stroke(),o.fillStyle=`rgba(255,255,255,${w})`,o.beginPath(),o.arc(u.x,u.y,2,0,6.2832),o.fill(),o.textAlign=h<0?"right":"left",o.fillText(c.text,g,v-p*.45),this.areas.push({note:c,x:h<0?g-f:g,y:v-p*1.7,w:f,h:p*2.1})}}}const el=14,tl=r=>r.ownerDocument.defaultView;function Da(r){const{transform:e,translate:t}=tl(r).getComputedStyle(r),i={x:0,y:0};if(e&&e!=="none"){const n=/matrix(3d)?\(([^)]+)\)/.exec(e);if(!n)return null;const a=n[2].split(",").map(Number),[s,o,l,c,d,u]=n[1]?[a[0],a[1],a[4],a[5],a[12],a[13]]:a;if(Math.abs(s-1)>.001||Math.abs(c-1)>.001||Math.abs(o)>.001||Math.abs(l)>.001)return null;[i.x,i.y]=[d,u]}if(t&&t!=="none"){const{offsetWidth:n=0,offsetHeight:a=0}=r,[s,o="0"]=t.split(" "),l=(c,d)=>(parseFloat(c)||0)*(c.endsWith("%")?d/100:1);i.x+=l(s,n),i.y+=l(o,a)}return i}const Ui=new Map,Ua=new WeakMap,il=500;function Zh(r){const{transform:e,translate:t,opacity:i,filter:n,scale:a}=r.style??{},s=`${e} ${t}`,o=`${i} ${n} ${a}`,l=performance.now(),c=Ua.get(r);if(c?.at===s&&c.look===o)return!1;if(!c||l-c.since>il||c.look!==o)return Ui.delete(r),Ua.set(r,{at:s,look:o,since:l,times:1,looked:c&&c.look!==o?l:c?.looked??0}),!1;if(Object.assign(c,{at:s,since:l,times:c.times+1}),c.times<4||l-c.looked<600)return!1;const d=!Ui.has(r);return Ui.set(r,l),d}const Jh=r=>Ui.has(r)||(Ua.get(r)?.times??0)>1;function Kh(){let r=!1;for(const[e,t]of Ui)performance.now()-t<il&&e.isConnected||(Ui.delete(e),r=!0);return r}const gn=({playState:r,timeline:e})=>r==="running"&&!(e&&"source"in e)&&!(e&&"subject"in e),rl=({element:r,slides:e})=>!!e&&r.isConnected&&(Ui.has(r)||r.getAnimations().some(gn));function Qh(r){const e=new Set,t=new Set,i=new Map;for(const n of r.getAnimations?.()??[]){const a=n.effect;if(!gn(n)||!a?.target||a.pseudoElement)continue;const s=a.getKeyframes();if("transitionProperty"in n)for(const[d,u]of Object.entries(s[s.length-1]??{}))/color$|^boxShadow$/i.test(d)&&i.set(a.target,{...i.get(a.target),[d]:String(u)});const o=s.some(d=>"transform"in d||"translate"in d),l=!s.some(d=>"scale"in d||"rotate"in d||/scale|rotate|skew/.test(String(d.transform??""))),c=a.getComputedTiming().iterations===1/0;o&&l&&(c||"transitionProperty"in n)?e.add(a.target):c&&t.add(a.target)}for(const n of Ui.keys())n.ownerDocument===r&&e.add(n);return{slides:e,idle:t,ends:i}}function eu(r,e){if(e.transform==="none"&&e.translate==="none")return null;const t=tl(r);let i=r.parentElement;for(let l=0;l<3&&i&&!/hidden|clip/.test(t.getComputedStyle(i).overflow);l++)i=i.parentElement;if(!i||i.matches("body,html,main")||!/hidden|clip/.test(t.getComputedStyle(i).overflow))return null;const n=i.getBoundingClientRect();if(n.width<160||n.height<60||n.height>t.innerHeight*.95&&n.width>t.innerWidth*.95)return null;const a=l=>l.width>n.width*.8&&l.width<n.width*1.1&&l.height<n.height*1.1,s=l=>{const[c,d]=[Math.max(...l.map(u=>u.right))-Math.min(...l.map(u=>u.left)),Math.max(...l.map(u=>u.bottom))-Math.min(...l.map(u=>u.top))];return c>n.width*1.7||d>n.height*1.7&&l.every(u=>u.height>n.height*.8)},o=l=>[...l.children].filter(c=>c.getClientRects().length&&c.getBoundingClientRect().height>20);for(const[l,c]of[[r,!0],[r.parentElement,!1]]){const d=o(l);if(d.length<2||d.length>(c?24:8)||!c&&!d.every(h=>t.getComputedStyle(h).transform!=="none"))continue;const u=d.map(h=>h.getBoundingClientRect());if(u.every(a)&&s(u))return{window:i,slides:d}}return null}const gi=r=>r.some(e=>e.mover)?r.flatMap(e=>e.mover?[e,...e.mover.ops]:[e]):r;function nl(r){if(!r.mover)return r;const e=Da(r.mover.element)??{x:0,y:0},{box:t}=r.mover,[i,n]=[Math.max(t.x,r.x+e.x),Math.max(t.y,r.y+e.y)];return{x:i,y:n,w:Math.max(0,Math.min(t.x+t.w,r.x+e.x+r.w)-i),h:Math.max(0,Math.min(t.y+t.h,r.y+e.y+r.h)-n)}}const kr=new WeakMap,ur=new WeakSet,Ia=new WeakSet,tu=r=>[r,...r.children].some(e=>ur.has(e)),iu=r=>kr.get(r)??r,ru=420,nu=6e3,au=[90,700,1600,3200];let vi=null;function al(r){vi??=Object.assign(document.createElement("canvas"),{width:24,height:24}).getContext("2d",{willReadFrequently:!0}),vi.clearRect(0,0,24,24);try{return vi.drawImage(r,0,0,24,24),vi.getImageData(0,0,24,24).data.every((e,t)=>t%4!==3||e===0)}catch{return!1}}const sl=new WeakMap;function su(r,e){if(!r.width||!r.height||!r.isConnected)return!1;vi??=Object.assign(document.createElement("canvas"),{width:24,height:24}).getContext("2d",{willReadFrequently:!0}),vi.clearRect(0,0,24,24);let t;try{vi.drawImage(r,0,0,24,24),{data:t}=vi.getImageData(0,0,24,24)}catch{return vi=null,!1}if(t.every((a,s)=>s%4!==3||a===0))return!1;const i=String.fromCharCode(...t);if(sl.get(r)===i&&!e)return!1;sl.set(r,i);const n=kr.get(r)??(ur.has(r)||Ia.has(r)?document.createElement("canvas"):null);if(n){(n.width!==r.width||n.height!==r.height)&&([n.width,n.height]=[r.width,r.height]);const a=n.getContext("2d");a.clearRect(0,0,n.width,n.height),a.drawImage(r,0,0),kr.set(r,n)}return!0}function ou(r,e){return Promise.all([...new Set(r)].map(t=>{if(t?.tagName!=="CANVAS"||kr.has(t)||ur.has(t)||Ia.has(t))return;ur.add(t);const i=t;return!i.width||!i.height||!al(i)?void ur.delete(t):new Promise(n=>{const a=i.ownerDocument.defaultView;let s=!1;const o=[i,i.parentElement].filter(g=>g!==null),l=o.map(g=>g.getAttribute("style")),c=()=>o.forEach((g,f)=>l[f]===null?g.removeAttribute("style"):g.setAttribute("style",l[f])),d=()=>{s||(s=!0,ur.delete(i),p.disconnect(),c(),n())};let u=!0;const h=()=>{if(s||al(i))return;const g=document.createElement("canvas");[g.width,g.height]=[i.width,i.height],g.getContext("2d").drawImage(i,0,0),kr.set(i,g),u||e(i),d()},p=new a.ResizeObserver(()=>{h(),a.requestAnimationFrame(h)});o.forEach(g=>p.observe(g));const m=()=>{s||a.requestAnimationFrame(()=>{h(),setTimeout(m)})};m();const v=()=>{if(!s){a.dispatchEvent(new a.Event("resize"));for(const g of o)g!==i&&(g.style.width=`${g.getBoundingClientRect().width-1}px`);setTimeout(()=>!s&&c(),90)}};for(const g of au)setTimeout(v,g);setTimeout(()=>{u=!1,n()},ru),setTimeout(()=>{s||Ia.add(i),d()},nu)})}))}const vn=new WeakMap,ol=(r,e)=>{const[t,i]=[r.x+r.w/2,r.y+r.h/2];return t>e.x&&t<e.x+e.w&&i>e.y&&i<e.y+e.h},_n=(r,e)=>Math.abs(r.w-e.w)<8&&Math.abs(r.h-e.h)<8,lu=(r,e)=>{const[t,i]=[Math.max(r.y,...r.clips.map(s=>s.y)),Math.max(r.x,...r.clips.map(s=>s.x))],[n,a]=[Math.min(r.y+r.h,...r.clips.map(s=>s.y+s.h)),Math.min(r.x+r.w,...r.clips.map(s=>s.x+s.w))];return n-t>e.h*1.6||a-i>e.w*1.6},cu=(r,e)=>ol(r,e)&&!lu(r,e)&&!_n(r,e)&&r.clips.every(t=>t.x<r.x+r.w&&t.x+t.w>r.x&&t.y<Math.min(r.y+r.h,e.y+e.h)&&t.y+t.h>Math.max(r.y,e.y));function ll(r,e,t){if(!e&&!t)return r;const i=a=>({...a,x:a.x+e,y:a.y+t}),n={...i(r),clips:r.clips.map(i),masks:r.masks?.map(i)};return n.kind==="text"&&(n.over&&=i(n.over),n.baseline+=t,n.lines=n.lines.map(a=>({...a,y:a.y+t}))),n}function hu(r){const e=r.solids.filter(t=>!t.on&&(t.kind==="card"||t.kind==="tile")&&t.w>80&&t.h>60);for(const t of e){const i=f=>{for(;f;f=f.on)if(f===t)return!0;return!1},n=r.ops.filter(f=>cu(f,t)),a=r.solids.filter(f=>f!==t&&i(f)),s=r.cuts.filter(f=>i(f.on)),o=()=>({x:t.x,y:t.y,w:t.w,h:t.h,ops:n.flatMap(f=>f.mover?.again?f.mover.ops:f.mover?[]:[f]),solids:a,cuts:s,bare:0}),l=vn.get(t.element),c=performance.now(),d=n.reduce((f,y)=>f+(y.mover?y.mover.ops.length:1),0)+a.length+s.length;if(d&&(!l||!_n(l,t)||d>=(l.ops.length+l.solids.length+l.cuts.length)*.5)){vn.set(t.element,o());continue}if(!l||!_n(l,t))continue;const u=t.element.getBoundingClientRect();if(!(u.bottom>0&&u.top<(t.element.ownerDocument.defaultView?.innerHeight??0)))l.bare=0;else if(c-(l.bare||=c)>1200){d?vn.set(t.element,o()):vn.delete(t.element);continue}if(d){const[f,y,w]=[new Set(n),new Set(a),new Set(s)];r.ops=r.ops.filter(_=>!f.has(_)),r.solids=r.solids.filter(_=>!y.has(_)),r.cuts=r.cuts.filter(_=>!w.has(_))}const[h,p]=[t.x-l.x,t.y-l.y],m=new Map;for(const f of l.solids)m.set(f,{...f,x:f.x+h,y:f.y+p,cy:f.cy+p,link:t.link});for(const f of m.values())f&&(f.on=m.get(f.on)??t);let v=-1;r.ops.forEach((f,y)=>{ol(f,t)&&_n(f,t)&&(v=y)});const g=new Map(l.ops.map(f=>[f,ll(f,h,p)]));r.ops.splice(v+1||r.ops.length,0,...g.values()),r.solids.push(...m.values()),r.cuts.push(...l.cuts.map(f=>({...f,op:g.get(f.op)??ll(f.op,h,p),cy:f.cy+p,link:t.link,on:m.get(f.on)??t})))}}const cl=({ops:r,solids:e})=>r.flatMap(t=>{if(t.kind!=="fill"||!t.pane)return[];const i=e.filter(n=>t.x>=n.x-1&&t.y>=n.y-1&&t.x+t.w<=n.x+n.w+1&&t.y+t.h<=n.y+n.h+1);return[{frame:t.pane,box:t,h:Math.max(0,...i.map(n=>n.top))}]}),xn=new WeakMap,yn=new WeakSet,uu=r=>xn.get(r),du=r=>yn.has(r),pu=(r,{w:e,h:t})=>r.ownerDocument===document&&"showPopover"in r&&!r.hasAttribute("popover")&&e>=160&&t>=90,fu=r=>1-(1-r)**3,hl=(r,e,t)=>{const i=Math.min(1,Math.max(0,(t-r)/(e-r)));return i*i*(3-2*i)},mu=r=>1-hl(-.05,.17,r)*(1+(.78-1)*hl(.72,1.05,r)),gu=`linear-gradient(to top, ${Array.from({length:21},(r,e)=>`rgb(0 0 0 / ${mu(e/20).toFixed(3)}) ${e*5}%`).join(", ")})`;function vu(r,e,t,[i,n,a,s]){const[o,l,c,d]=[n.x-a.x,s.x-a.x,n.y-a.y,s.y-a.y],[u,h]=[i.x-n.x+a.x-s.x,i.y-n.y+a.y-s.y],p=o*d-l*c||1e-9,m=(u*d-l*h)/p,v=(o*h-u*c)/p,[g,f,y]=[(n.x-i.x+m*n.x)/r,(n.y-i.y+m*n.y)/r,m/r],[w,_,S]=[(s.x-i.x+v*s.x)/t,(s.y-i.y+v*s.y)/t,v/t];return`matrix3d(${[g,f,0,y,w,_,0,S,0,0,1,0,i.x-w*e,i.y-_*e,0,1-S*e].map(b=>b.toFixed(9)).join(",")})`}class _u{constructor(e,t,i){this.root=e,this.hud=t,this.reduced=i,this.shade=this.layer("shade"),this.shade.innerHTML='<button type="button" class="done">Back to the page</button>',this.shade.addEventListener("click",()=>this.release()),this.shade.addEventListener("wheel",()=>this.release(),{passive:!0})}root;hud;reduced;panes=new Map;front=null;near=0;last=0;shade;layer(e){const t=document.createElement("div");return t.className=e,t.setAttribute("popover","manual"),this.root.append(t),t}get inFront(){return!!this.front}own(e){if(yn.has(e.target)||xn.has(e.target))return!0;const t=[...e.addedNodes,...e.removedNodes];return t.length>0&&t.every(i=>xn.has(i))}set(e,t,i){const{style:n}=e.frame,a=e.ours.get(t);a?a.mine=i:e.ours.set(t,{value:n.getPropertyValue(t),priority:n.getPropertyPriority(t),mine:i}),n.setProperty(t,i,"important"),e.ours.get(t).mine=n.getPropertyValue(t)}lift(e,t){const i=getComputedStyle(e),[n,a]=[e.offsetWidth,e.offsetHeight],s=document.createElement("div");for(const d of["position","top","right","bottom","left","float","margin","flex","align-self","justify-self","order","grid-area","vertical-align","border-radius","transform","translate","scale","rotate","z-index","opacity"])s.style.setProperty(d,i.getPropertyValue(d));Object.assign(s.style,{display:i.display==="inline"?"inline-block":i.display,boxSizing:"border-box",width:`${n}px`,height:`${a}px`,maxWidth:"100%",pointerEvents:"none"}),s.setAttribute("aria-hidden","true");const o=["border-top","border-right","border-bottom","border-left","padding","background","border-radius","color","color-scheme","display"].map(d=>[d,i.getPropertyValue(d)]),l={frame:e,place:s,box:t,w:n,h:a,ours:new Map,quad:[],seen:0,veil:this.layer("veil"),watch:new ResizeObserver(()=>this.measure(l))};xn.set(s,e),yn.add(e);for(const[d,u]of o)u&&this.set(l,d,u);const c={position:"fixed",top:"0",left:"0",right:"auto",bottom:"auto",margin:"0","box-sizing":"border-box",width:`${n}px`,height:`${a}px`,"min-width":"0","max-width":"none","min-height":"0","max-height":"none","transform-origin":"0 0",translate:"none",scale:"none",rotate:"none",transition:"none",animation:"none","pointer-events":"none",opacity:"0"};for(const[d,u]of Object.entries(c))this.set(l,d,u);e.after(s),e.setAttribute("popover","manual");try{e.showPopover()}catch{return this.lower(l)}l.veil.showPopover(),this.raise(),l.watch.observe(e),this.panes.set(e,l)}raise(){this.hud.matches(":popover-open")&&this.hud.hidePopover(),this.hud.hasAttribute("popover")||this.hud.setAttribute("popover","manual"),this.hud.showPopover()}measure(e){const{offsetWidth:t,offsetHeight:i}=e.frame;this.front===e||!t||!i||t===e.w&&i===e.h||([e.w,e.h]=[t,i],e.place.style.width=`${t}px`,e.place.style.height=`${i}px`)}lower(e){const{frame:t,place:i,veil:n,ours:a,watch:s}=e;s.disconnect(),n.remove(),t.matches(":popover-open")&&t.hidePopover(),t.removeAttribute("popover");for(const[o,{value:l,priority:c,mine:d}]of a)t.style.getPropertyValue(o)!==d||!t.style.getPropertyPriority(o)||(l?t.style.setProperty(o,l,c):t.style.removeProperty(o));i.remove(),yn.delete(t),this.panes.delete(t)}at({x:e,y:t}){for(const[i,{quad:n,seen:a}]of this.panes)if(!(a<.5||n.length<4)&&n.every((s,o)=>(n[(o+1)%4].x-s.x)*(t-s.y)-(n[(o+1)%4].y-s.y)*(e-s.x)>=0))return i;return null}bring(e,t={width:window.innerWidth,height:window.innerHeight}){const i=this.panes.get(e);if(!i||this.front)return;this.front=i,this.shade.showPopover(),this.shade.classList.add("on"),e.hidePopover(),e.showPopover(),this.set(i,"pointer-events","auto");const n=this.fit(i,t);i.h*n>t.height-88&&this.set(i,"height",`${(t.height-88)/n}px`)}fit({w:e,h:t},i){const n=Math.min(1.15,(i.width-(i.width<768?16:96))/e);return Math.max(Math.min(n,(i.height-150)/t),i.width<768?n:Math.min(n,.8))}release(){this.front&&(this.set(this.front,"height",`${this.front.h}px`),this.set(this.front,"pointer-events","none"),this.shade.classList.remove("on"),this.leaving=!0)}leaving=!1;draw({scan:e,path:t,scroll:i,open:n,view:a},s){const o=performance.now(),l=Math.min(50,o-this.last);if(this.last=o,!s.length&&!this.panes.size)return;const c=new Map(s.map(d=>[d.frame,d]));for(const d of[...this.panes.values()])(!d.frame.isConnected||!d.place.isConnected||!c.has(d.frame))&&(this.front===d&&(this.front=null,this.leaving=!1,this.near=0,this.shade.classList.remove("on"),this.shade.hidePopover()),this.lower(d));this.front&&(this.near=this.reduced?this.leaving?0:1:Math.min(1,Math.max(0,this.near+(this.leaving?-l/260:l/380))),this.leaving&&this.near===0&&(this.front=null,this.leaving=!1,this.shade.hidePopover()));for(const[d,{box:u,h}]of c){n===1&&!this.panes.has(d)&&d.isConnected&&this.lift(d,u);const p=this.panes.get(d);if(!p)continue;p.box=u;const m=this.front===p,v=Math.max(u.y,i+t.top-60),g=Math.min(u.y+u.h,i+t.bottom+60),f=g-v>8,y=m||f&&n>.98?1:0;if(p.seen=this.reduced?y:y>p.seen?Math.min(1,p.seen+l/260):n<1?Math.max(0,p.seen-l/120):y,this.set(p,"opacity",p.seen.toFixed(3)),this.set(p,"visibility",p.seen>0?"visible":"hidden"),p.veil.style.visibility=p.seen>0&&!m?"visible":"hidden",!f&&!m)continue;const[w,_]=f?[v,g]:[u.y,u.y+u.h],S=(A,C)=>t.project(A-e.width/2,C-i,h);let b=[S(u.x,w),S(u.x+u.w,w),S(u.x+u.w,_),S(u.x,_)];const[R,x]=[(w-u.y)/u.h*p.h,(_-w)/u.h*p.h];if(m){const A=this.fit(p,a),[C,P]=[(a.width-p.w*A)/2,Math.max(72,(a.height-p.h*A)/2+22)],I=[[0,R],[p.w,R],[p.w,R+x],[0,R+x]],H=fu(this.near);b=b.map((F,V)=>({x:F.x+(C+I[V][0]*A-F.x)*H,y:F.y+(P+I[V][1]*A-F.y)*H}))}p.quad=b,this.set(p,"transform",vu(p.w,R,x,b)),p.veil.style.clipPath=`polygon(${b.map(A=>`${A.x.toFixed(1)}px ${A.y.toFixed(1)}px`).join(",")})`,p.veil.style.opacity=p.seen.toFixed(3)}}dispose(){for(const e of[...this.panes.values()])this.lower(e);this.front=null,this.leaving=!1,this.near=0,this.shade.classList.remove("on"),this.shade.matches(":popover-open")&&this.shade.hidePopover()}}const Mn=new Map,Sn=new Set;function Na(r){if(!Mn.has(r)){Mn.set(r,null);const e=xu(r).then(t=>{Mn.set(r,t)},()=>{});Sn.add(e),e.finally(()=>Sn.delete(e))}return Mn.get(r)}async function ul(r){return Sn.size?(await Promise.race([Promise.all(Sn),new Promise(e=>setTimeout(e,r))]),!0):!1}async function xu(r){const e=await fetch(r,{mode:"cors",credentials:"same-origin"});if(!e.ok)return null;const t=await e.blob();return new Promise((i,n)=>{const a=new FileReader;a.onload=()=>i(a.result),a.onerror=n,a.readAsDataURL(t)})}const Tt=new Map,dl=new WeakMap,Fa=new WeakSet,yu=8,pl=260,fl=2e4;let Oa=0;const ka=r=>Oa=Math.max(Oa,performance.now()+r),ml=(r,e)=>r.width>=4&&r.height>=4&&r.height<=420&&r.width*r.height<=Math.min(42e4,e.innerWidth*e.innerHeight*.35);function Mu(r){const e=r.ownerDocument.defaultView;let t=(r.closest("svg")?.parentElement??r).parentElement;for(;t&&(t.matches("span,b,i,em,strong,small,a,button")||Fa.has(t)||!t.getClientRects().length);)t=t.parentElement;if(!t||t.matches("body,html,main"))return null;let i=t.getBoundingClientRect();if(!ml(i,e))return null;for(let n=t.parentElement;n&&!n.matches("body,html,main,header,nav,section,article,footer,li,a,button");n=n.parentElement){const a=n.getBoundingClientRect(),{backgroundColor:s,borderTopWidth:o,boxShadow:l}=e.getComputedStyle(n);if(!ml(a,e)||a.height>i.height*1.25+8||l!=="none"||o!=="0px"||!/transparent|, 0\)$/.test(s))break;[t,i]=[n,a]}return t}const Ba=r=>{for(let e=r;e&&Tt.size;e=e.parentElement)if(Tt.has(e))return e;return null},Su=r=>Tt.has(r);function wu(r,e){if(!r?.isConnected)return null;const t=performance.now(),i=Ba(r);if(i){const l=Tt.get(i),{width:c,height:d}=i.getBoundingClientRect();return Math.abs(c-l.w)<1.5&&Math.abs(d-l.h)<1.5?(t-l.last>pl&&l.bursts++,Object.assign(l,{dirty:!0,last:t}),"known"):(Tt.delete(i),Fa.add(i),"found")}if(t<Oa)return null;const n=Mu(r);if(!n)return null;const{width:a,height:s}=n.getBoundingClientRect(),o=dl.get(n);if(!o)return dl.set(n,{since:t,last:t,bursts:1,w:a,h:s}),null;if(Math.abs(o.w-a)>1.5||Math.abs(o.h-s)>1.5)return o.bursts>1&&Fa.add(n),Object.assign(o,{w:a,h:s,last:t}),null;if(t-o.last>pl&&Object.assign(o,{bursts:o.bursts+1,since:t}),o.last=t,o.bursts<2&&!(t-o.since>200&&e(n)))return null;if(Tt.size>=yu){const[l]=[...Tt].sort((c,d)=>c[1].last-d[1].last)[0];if(t-Tt.get(l).last<fl/2)return null;Tt.delete(l)}for(const l of Tt.keys())n.contains(l)&&Tt.delete(l);return Tt.set(n,{dirty:!0,w:a,h:s,last:t,bursts:o.bursts}),"found"}function bu(){for(const[r,{last:e,bursts:t}]of Tt)(!r.isConnected||t<3&&performance.now()-e>fl)&&Tt.delete(r)}function Tu(r){const e=Tt.get(r),t=!e||e.dirty;return e&&(e.dirty=!1),t||r.getAnimations({subtree:!0}).some(gn)}const gl=r=>{const e=Tt.get(r);e&&(e.dirty=!0)},Eu="html,body,main,table,thead,tbody,tr,td,th,option,optgroup,br,hr,path,code:not(pre code),mark,colgroup,iframe,li:has(>ul)";class Au{constructor(e,t,i){this.view=t,this.k=e.height??1;for(const{at:n,by:a}of e.raise??[])for(const s of i.querySelectorAll(n))this.raised.set(s,a);this.flat=e.flat?`${e.flat},[data-curved-3d-flat]`:"[data-curved-3d-flat]"}view;raised=new Map;flat;k;asked(e){return this.raised.has(e)}title(e,t){if(e.matches(this.flat))return 0;const i=parseFloat(t.fontSize),n=this.raised.has(e)&&/^(H\d|P|SPAN|STRONG|B|A|DIV)$/.test(e.tagName)&&t.backgroundColor==="rgba(0, 0, 0, 0)",a=/^H[12]$/.test(e.tagName)||/^H[3-6]$/.test(e.tagName)&&i>=22||e.getAttribute("role")==="heading",s=i>=34&&[...e.childNodes].some(o=>o.nodeType===3&&o.data.trim().length>1);return!n&&!(a&&i>=15||s)?0:(this.raised.get(e)??Math.min(8,Math.max(3,i*.13)))*this.k}link(e){return this.raised.has(e)||!e.closest(this.flat)?1.7*this.k:0}cell(e,t){return e<.05?0:(.15+e*.85)*Math.min(6,t*.5)*this.k}kind(e,t,i,n,a){if(e.matches(Eu)||e.matches(this.flat)||e.closest(this.flat))return null;if(this.raised.has(e))return!n.filled&&!n.lined&&!n.shadow&&/^(H\d|P|SPAN|STRONG|B|A|DIV)$/.test(e.tagName)&&!e.querySelector("img,svg")?null:["set",(this.raised.get(e)??6)*this.k];const s=this.guess(e,t,i,n,a);if(!s||a&&Math.abs(a.w-i.w)<6&&Math.abs(a.h-i.h)<6)return null;let o=0;for(let l=a;l;l=l.on)o++;return o>2?null:[s[0],s[1]*this.k]}guess(e,t,i,{filled:n,lined:a,shadow:s},o){const{w:l,h:c}=i,d=n||a||s,u=!(this.view<600&&parseFloat(t.borderTopLeftRadius)>3&&l<this.view-10)&&l>this.view*.86;if(c>640||u||l<10||c<10)return null;const h=e.matches("a,button,[role=button],summary,input[type=submit],input[type=button],input[type=reset]");return e.matches("img,video,canvas,picture>img")?l<40||c<40?null:["image",parseFloat(t.borderTopLeftRadius)>=Math.min(l,c)*.4||t.borderTopLeftRadius==="50%"?7:o?4:6]:e.matches("input:not([type=checkbox],[type=radio],[type=range],[type=hidden]),textarea,select")?d?["field",3]:null:!d||t.display==="inline"?null:h&&c<=84&&l<=460?["button",c<26?3:5]:c<=34&&l<=260?e.childElementCount>6||[...e.parentElement?.childNodes??[]].some(p=>p.nodeType===3&&p.data.trim().length>2)?null:["tag",3]:l<=96&&c<=96?Math.abs(l-c)<16?["tile",4]:null:l>=90&&c>=40?l/c>24?null:["card",o?4:6]:null}stands(e,t,i,n){return this.raised.has(e)?(this.raised.get(e)??5)*this.k:e.matches(this.flat)||e.closest(this.flat)||i.w>this.view*.6||i.h>520||t.position==="absolute"||i.w<26||i.h<26?0:(n?3:4.5)*this.k}}const Ii=[0,0,0,0],Ru="script,style,template,noscript,link,meta,title,head,object,embed,[data-curved-3d-ignore]",Cu='input:not([type=button],[type=submit],[type=reset],[type=checkbox],[type=radio]),textarea,select,[contenteditable=""],[contenteditable=true]',za="a[href],button,summary,[role=button],[role=link],[role=tab],[onclick],input,textarea,select,label",nt=r=>!r||r==="transparent"||/(?:\/|^\w+\((?:[^,]+,){3})\s*0(\.0+)?%?\s*\)$/.test(r);function $t(r){const e=[];let t=0,i=0,n="";for(let a=0;a<r.length;a++){const s=r[a];s==="\\"?a++:n?n=s===n?"":n:s==='"'||s==="'"?n=s:s==="("?t++:s===")"?t--:s===","&&!t&&(e.push(r.slice(i,a).trim()),i=a+1)}return e.push(r.slice(i).trim()),e}const wn=/(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^)]*\)|#[0-9a-f]{3,8}\b/i,bn=r=>/^url\((["']?)(.*)\1\)$/s.exec(r)?.[2]?.replace(/\\(?:([\da-f]{1,6})\s?|([^]))/gi,(e,t,i)=>t?String.fromCodePoint(parseInt(t,16)):i)??null;function vl(r,e){const t=r&&(r.on?fe.doc.querySelector(r.on):fe.doc.documentElement);if(!r||!t)return e();const i={cls:t.getAttribute("class"),attr:r.attribute&&t.getAttribute(r.attribute[0])},n=new CSSStyleSheet;n.replaceSync("*,*::before,*::after{transition:none!important}"),fe.doc.adoptedStyleSheets=[...fe.doc.adoptedStyleSheets,n],r.remove&&t.classList.remove(...r.remove.split(/\s+/)),r.add&&t.classList.add(...r.add.split(/\s+/)),r.attribute&&t.setAttribute(...r.attribute);try{return e()}finally{i.cls===null?t.removeAttribute("class"):t.setAttribute("class",i.cls),r.attribute&&(i.attr==null?t.removeAttribute(r.attribute[0]):t.setAttribute(r.attribute[0],i.attr)),fe.win.getComputedStyle(t).color,fe.doc.adoptedStyleSheets=fe.doc.adoptedStyleSheets.filter(a=>a!==n)}}function Lu(r,e,t){const i=Math.min(...r.map(c=>c.reach.from)),n=Math.max(...r.map(c=>c.reach.to)),a=r.some(c=>c.anchor()),s=Math.abs(i+n-e)/2,o=!a&&s<e*.12?e/2:(i+n)/2;if(t)return{left:Math.round(o-Math.min(e,t)/2),width:Math.min(e,t)};if(e<768)return{left:a?Math.round(o-e/2):0,width:e};const l=Math.min(e,Math.max(360,Math.ceil(Math.max(o-i,n-o)+40)*2));return{left:Math.round(a?o-l/2:Math.min(e-l,Math.max(0,o-l/2))),width:l}}function Pu(r,e){const t=[],i=new Map;bu();for(const p of r){Hr(p.doc);const{dark:m}=p.settings,v=Qh(p.doc),g=vl(m,()=>{const f=Du(p.scroller),y=_l(f);try{const w=new Vo(p,e,v);return i.set(w,f),w.collect()?w:null}finally{y()}});if(g)t.push(g);else if(p.first)return null}const n=r[0].scroller.width,{left:a,width:s}=Lu(t,n,r[0].settings.width);let o=0;const l=t.map(p=>{Hr(p.source.doc);const m=_l(i.get(p));try{const v=p.finish(s,a,o);return o=v.to,v}finally{m()}}),c=p=>l.flatMap(m=>m[p]),d=[];for(const p of l){const m=d.length;d.push(...p.links);for(const v of[...p.solids,...p.cuts,...p.notes])v.link>=0&&(v.link+=m)}const u={ops:c("ops"),solids:c("solids"),cuts:c("cuts")};hu(u);let h=c("sections");for(;h.length>16;)h=h.filter((p,m)=>m%3!==2);return{left:a+t[0].anchor(),width:s,height:o,gutter:n>=768?24:8,parts:l.map(({from:p,to:m,background:v,doc:g,shift:f})=>({from:p,to:m,background:v,doc:g,shift:f})),background:l[0].background,ground:l[0].ground,...u,links:d,sections:h,notes:c("notes"),find:p=>{for(const m of l){const v=m.find(p);if(v)return v}return null},remarks:c("remarks")}}function Du(r){const e=r.top<1;return[...r.root.querySelectorAll("*")].filter(t=>{const i=fe.win.getComputedStyle(t);return i.position==="sticky"&&!(e&&i.bottom==="auto")})}function _l(r){const e=[];for(const t of r){const i=t.getAttribute("style");t.style.setProperty("position","relative","important"),t.style.setProperty("inset","auto","important"),e.push(()=>i===null?t.removeAttribute("style"):t.setAttribute("style",i))}return()=>e.forEach(t=>t())}const xl=new WeakMap;class Ni{constructor(e){this.z=e}z;own=[];flow=[];under=[];over=[];flat(e){e.push(...this.own);const t=i=>i.map((n,a)=>[n,a]).sort((n,a)=>n[0].z-a[0].z||n[1]-a[1]);for(const[i]of t(this.under))i.flat(e);e.push(...this.flow);for(const[i]of t(this.over))i.flat(e);return e}}const Uu=6,Tn={most:110,kept:84,titleMost:52,titleKept:36};class Vo{constructor(e,t,i){this.source=e,this.pictures=t,this.moving=i,this.settings=e.settings,this.scroller=e.scroller,this.offset={x:0,y:this.scroller.top},this.pieces=new Au(this.settings,this.scroller.width,e.doc),this.scope=this.settings.content&&e.doc.querySelector(this.settings.content)||this.scroller.root}source;pictures;moving;left=0;links=[];solids=[];cuts=[];solidOf=new Map;remarks=[];pieces;offset;settings;scroller;scope;page=new Ni(0);raw=[];background="";reach={from:0,to:0};boxOf(e){const t=e.top-this.slid.y+this.offset.y,i=this.folded(t);return{x:e.left-this.slid.x-this.left,y:i,w:e.width,h:this.folded(t+e.height)-i}}mover=null;slid={x:0,y:0};movers=0;slide(e,t,i,n=null){if(this.mover||i.turn||this.movers>=el||t.position==="fixed")return!1;const a=Da(e),s=e.getBoundingClientRect();if(!a||s.width<24||s.height<8)return!1;const o=(t.position==="absolute"?i.held:i.clips).filter(f=>!f.turn),[l,c]=[Math.max(-1e4,...o.map(f=>f.x)),Math.max(-1e4,...o.map(f=>f.y))],d={x:l,y:c,w:Math.min(1e6,...o.map(f=>f.x+f.w))-l,h:Math.min(1e6,...o.map(f=>f.y+f.h))-c};if(d.w<8||d.h<8)return!1;const u={element:e,box:d,masks:i.masks,ops:[],on:i.solid};n&&(u.slides=n.slides,this.paged.push(u),this.plates.has(n.window)||this.plates.set(n.window,this.plate(n.slides,d,i)),u.on=this.plates.get(n.window)??i.solid);const h=new Ni(0);this.mover=u,this.slid=a,this.place(e,t,this.boxOf(s),{...i,clips:[],held:[],masks:void 0,context:h,layer:h},{...i,context:h,layer:h},t.position!=="static",!1),this.mover=null,this.slid={x:0,y:0},u.ops=h.flat([]).filter(f=>f.alpha>.02);const p=f=>Math.round(f*64)/64,m=new Set;for(const f of u.ops)for(const y of[f,...f.clips,...f.masks??[],...f.kind==="text"?[...f.lines,f.over]:[]])if(!(!y||m.has(y))){m.add(y);for(const w of["x","y","w","h","baseline"])typeof y[w]=="number"&&(y[w]=p(y[w]))}if(!u.ops.length)return!0;if(d.h>this.scroller.view*1.6){const[f,y]=[Math.min(...u.ops.map(_=>_.y)),Math.max(...u.ops.map(_=>_.y+_.h))],w=Math.max(d.y,f+a.y-160);[d.h,d.y]=[Math.min(d.y+d.h,y+a.y+160)-w,w]}this.movers++;const v=parseInt(t.zIndex),g=new Ni(Number.isNaN(v)?0:v);return(g.z<0?i.context.under:i.context.over).push(g),g.flow.push({...this.common(d,{...i,clips:[],masks:void 0,alpha:1}),kind:"fill",paint:"rgba(0, 0, 0, 0)",r:Ii,mover:u}),!0}paged=[];plates=new Map;faces=new Set;plate(e,t,i){const n=e[0].getBoundingClientRect(),a=p=>{for(let m=p;m;){const[v,g]=[m.getBoundingClientRect(),fe.win.getComputedStyle(m)];if(v.width<n.width*.85||v.height<t.h*.8)return null;const f=this.surface(g,i.behind);if(f.filled||f.lined||f.shadow)return m;const y=[...m.children].filter(w=>w.getClientRects().length);m=y.length===1?y[0]:void 0}return null},s=e.map(a);if(!s[0])return null;const o=p=>{if(!p)return"";const m=fe.win.getComputedStyle(p),{width:v,height:g}=p.getBoundingClientRect();return[Math.round(v),Math.round(g),m.backgroundColor,m.backgroundImage,m.border,m.borderRadius,m.boxShadow,m.opacity].join("|")};if(s.some(p=>o(p)!==o(s[0])))return null;const[l,c]=[fe.win.getComputedStyle(s[0]),s[0].getBoundingClientRect()],d={x:t.x+c.left-n.left,y:t.y+c.top-n.top,w:c.width,h:c.height},[u,h]=[{...i},An(l,d)];this.raise(s[0],l,d,h,u,this.surface(l,i.behind)),this.paintBox(i.layer.flow,l,d,h,u,s[0]);for(const p of s)this.faces.add(p);return u.solid===i.solid?null:u.solid}lies(e){const t=this.boxOf(e.getBoundingClientRect()),i=this.paged.find(s=>s.element.contains(e)),n=i?.slides.find(s=>s.contains(e));if(!i||!n)return t;const a=this.boxOf(n.getBoundingClientRect());return{...t,x:i.box.x+t.x-a.x,y:i.box.y+t.y-a.y}}beats(e){if(this.mover||this.movers>=Uu||!this.moving.idle.has(e)||e.querySelector("svg *,canvas,video")?.getAnimations?.().length)return!1;const{width:t,height:i}=e.getBoundingClientRect();return t*i>3&&t*i<4e4}patch(e,t,i){if(this.mover||i.turn||this.movers>=el||t.position==="fixed")return!1;const n=this.boxOf(e.getBoundingClientRect());if(n.w<2||n.h<2)return!1;const a=Math.min(40,10+n.h*.5),s=[...t.position==="absolute"?i.held:i.clips].filter(w=>!w.turn),[o,l]=[Math.max(n.x-a,...s.map(w=>w.x)),Math.max(n.y-a,...s.map(w=>w.y))],c={x:o,y:l,w:Math.min(n.x+n.w+a,...s.map(w=>w.x+w.w))-o,h:Math.min(n.y+n.h+a,...s.map(w=>w.y+w.h))-l};if(c.w<4||c.h<4)return!1;const{source:d,pictures:u,moving:h}=this,p={...i,clips:[],held:[],masks:void 0,link:-1,solid:null};let m=null;const v={element:e,box:c,at:{...n},masks:i.masks,ops:[],on:i.solid,again:()=>(Hr(d.doc),m??=new Vo(d,u,h),vl(d.settings.dark,()=>m.part(e,p)))},g=new Ni(0);this.mover=v,this.place(e,t,{...n},{...i,clips:[],held:[],masks:void 0,context:g,layer:g},{...i,context:g,layer:g},t.position!=="static",!1),this.mover=null,v.ops=g.flat([]),this.movers++;const f=parseInt(t.zIndex),y=new Ni(Number.isNaN(f)?0:f);return(y.z<0?i.context.under:i.context.over).push(y),y.flow.push({...this.common(c,{...i,clips:[],masks:void 0,alpha:1}),kind:"fill",paint:"rgba(0, 0, 0, 0)",r:Ii,mover:v}),!0}drawing(e,t){if(!this.drawn)return Sl(e,t);const i=`${fe.win.getComputedStyle(e).color} ${Math.round(t.w)} ${Math.round(t.h)} ${e.outerHTML}`,n=this.drawn.get(e);if(n?.as===i)return n.src;const a=Sl(e,t);return this.drawn.set(e,{as:i,src:a}),a}drawn=null;part(e,t){this.offset.y=this.scroller.top,this.links=[],this.drawn??=new WeakMap;const i=fe.win.getComputedStyle(e),n=this.boxOf(e.getBoundingClientRect()),a=new Ni(0);return this.mover={element:e,box:n,ops:[],on:null,again:()=>({ops:[],x:0,y:0})},this.place(e,i,{...n},{...t,context:a,layer:a},{...t,context:a,layer:a},i.position!=="static",!1),{ops:a.flat([]).filter(s=>s.alpha>.004),x:n.x,y:n.y}}collect(){this.background=this.ground(this.scope);const e={clips:[],held:[],alpha:1,turn:null,filter:"",blend:"",context:this.page,layer:this.page,link:-1,solid:null,title:0,behind:this.background,deco:null,ink:null};this.walk(this.scope,e),this.scroller.inner&&this.scope===this.scroller.root&&this.source.first&&this.around(e),this.raw=this.page.flat([]),this.reach=this.across();const{width:t,height:i}=this.scroller;for(const n of this.raw)n.kind!=="fill"||n.paint.includes("gradient(")||n.masks||n.alpha<1||n.turn||n.w<t*.97||n.h<i*.92||n.clips.some(a=>a.h<i*.92)||(this.background=_i(n.paint,this.background));return this.raw.length>0}around(e){const t=this.offset.y;this.offset.y=0;for(let i=this.scope;i.parentElement&&i!==fe.doc.body;i=i.parentElement)for(const n of i.parentElement.children){const a=n.getBoundingClientRect();n!==i&&a.top<60&&a.height>8&&a.height<180&&a.width>200&&(this.offset.y=this.tucked(n,a),this.walk(n,e),this.offset.y=0)}this.offset.y=t}banner=[];finish(e,t,i){const{settings:n,scroller:a,scope:s,source:o}=this,l=this.boxOf(s.getBoundingClientRect());let c=Math.round(s===a.root?a.height:l.y+l.h),d=o.first||s===a.root?0:l.y;const u=o.first&&!o.last&&a.most<4;if(!o.first||!o.last){const _=this.raw.filter(R=>R.alpha>.1&&(R.kind==="text"||R.kind==="ring"||R.kind==="image"&&R.h<a.view*.9)),[S,b]=[Math.min(..._.map(R=>R.y)),Math.max(..._.map(R=>R.y+R.h))];(!o.first||u)&&Number.isFinite(S)&&(d=Math.max(d,S-72)),Number.isFinite(b)&&(c=Math.min(c,Math.round(b+(o.last?48:72))))}const h=i-Math.round(d);this.shift(this.raw,Math.round(t+this.anchor()),h);const p=o.first&&!u?c+h:this.fold(i,c+h);for(const _ of this.banner){if(_.w<=e)continue;const S=(e-24)/_.w;Object.assign(_,{x:12,w:_.w*S,h:_.h*S})}const[m,v]=[this.reach.from+this.anchor()-this.left,this.reach.to+this.anchor()-this.left],g=this.raw.filter(_=>a.width>=768&&_.kind!=="fill"&&_.w<220&&_.h<220&&(_.x+_.w<=m+1||_.x>=v-1)),f=new Set(g.filter(_=>_.x<-2||_.x+_.w>e+2)),y=[...f];for(const _ of f)for(const S of g)Math.max(_.x-S.x-S.w,S.x-_.x-_.w)<30&&Math.max(_.y-S.y-S.h,S.y-_.y-_.h)<24&&f.add(S);if(f.size>y.length*2)for(const _ of[...f])y.includes(_)||f.delete(_);const w=this.raw.filter(_=>_.x<e&&_.x+_.w>0&&_.y<p&&_.y+_.h>i&&!f.has(_));if(this.cuts=this.cuts.filter(_=>!f.has(_.op)),!o.first||!o.last){const _={x:-10,y:i,w:e+20,h:p-i,r:Ii,turn:null};for(const S of w)(S.y<i||S.y+S.h>p)&&(S.clips=[...S.clips,_])}return this.level(e,i,p),{from:i,to:p,shift:h,doc:o.doc,background:this.background,ground:Zt(this.background),ops:w,solids:this.solids,cuts:this.cuts,links:this.links,sections:this.sections(s,e,i,p),notes:n.names===!1?[]:this.notes(s,e),find:_=>{const S=o.doc.querySelector(_),b=S&&this.boxOf(S.getBoundingClientRect());return b&&b.w>0?b:null},remarks:this.remarks}}ground(e){for(let i=e;i;i=i.parentElement){const n=fe.win.getComputedStyle(i).backgroundColor;if(!nt(n))return n}const t=fe.win.getComputedStyle(fe.doc.body).backgroundColor;return nt(t)?fe.win.getComputedStyle(fe.doc.documentElement).colorScheme.includes("dark")&&matchMedia("(prefers-color-scheme: dark)").matches?"rgb(18, 18, 18)":"rgb(255, 255, 255)":t}across(){const e=this.scroller.width;if(this.scroller.most<4&&this.onScreen)return{from:0,to:e};const t=[];for(const h of this.raw){if(h.alpha<.25||h.w>e*.9||h.y+h.h<=0||h.kind!=="text"&&h.kind!=="image"&&h.kind!=="ring"&&!h.mover)continue;let[p,m]=[h.x,h.x+h.w];for(const g of h.clips)[p,m]=[Math.max(p,g.x),Math.min(m,g.x+g.w)];if(m-p<2)continue;const v=h.kind==="ring"||h.clips.some(g=>this.frames.has(g))?0:Math.min(h.h,400)*(m-p);t.push({from:p,to:m,y:h.y,much:v,text:h.kind==="text"})}if(!t.length)return{from:0,to:e};const i=(h,p)=>{let m=0;const v=h.reduce((f,y)=>f+y.much,0),g=[...h].sort((f,y)=>p(f)-p(y));return p(g.find(f=>(m+=f.much)>v*.02)??g[0])},n=t.filter(h=>h.text),a=n.length?-i(n,h=>-h.to)-i(n,h=>h.from):e;this.banner=this.raw.filter(h=>h.kind==="image"&&h.y>this.scroller.height-this.scroller.view&&h.w>a*1.35&&Math.abs(h.x+h.w/2-e/2)<20);for(const h of this.banner){const p=t.findIndex(m=>!m.text&&m.y===h.y&&m.to-m.from>a);p>=0&&t.splice(p,1)}let[s,o]=[i(t,h=>h.from),-i(t,h=>-h.to)];for(let h=0;h<3;h++)for(const p of t)p.from<s&&p.to>s+20&&(s=p.from),p.to>o&&p.from<o-20&&(o=p.to);const[l,c]=[s,o],d=h=>h<160?e*.06:4;for(const h of t)h.from<s&&h.from>l-d(h.y)&&(s=h.from),h.to>o&&h.to<c+d(h.y)&&(o=h.to);for(const h of this.raw)h.kind!=="fill"||h.alpha<.5||h.w<160||h.h<160||h.w>e*.5||h.x>=s&&h.x+h.w<=o||h.paint.includes("gradient(")||_i(h.paint,this.background)===_i(this.background,this.background)||t.filter(p=>p.text&&p.from>=h.x&&p.to<=h.x+h.w&&p.y>=h.y&&p.y<=h.y+h.h).length>3&&([s,o]=[Math.min(s,h.x),Math.max(o,h.x+h.w)]);const u=this.anchor();return{from:Math.max(0,s)-u,to:Math.min(e,o)-u}}get onScreen(){return this.desk??=[...this.scope.querySelectorAll("*")].slice(0,60).some(e=>{const{width:t,height:i}=e.getBoundingClientRect();return t<this.scroller.width*.97||i<this.scroller.view*.9?!1:e.matches("img,video")||/url\(/.test(fe.win.getComputedStyle(e).backgroundImage)})}desk;anchor(){return this.settings.content?this.scope.getBoundingClientRect().left:0}shift(e,t,i){this.each(e,n=>{n.x-=t,n.y+=i},n=>n+i),this.left=t,this.offset.y+=i}each(e,t,i){const n=new Set,a=s=>{!s||n.has(s)||(n.add(s),t(s))};for(const s of e.flatMap(o=>o.mover?[o,...o.mover.ops]:[o]))if(a(s),s.mover&&(a(s.mover.box),a(s.mover.at??null),s.mover.masks?.forEach(a)),s.clips.forEach(a),s.masks?.forEach(a),s.kind==="text"){a(s.over),s.baseline=i(s.baseline);for(const o of s.lines)o.y=i(o.y)}this.solids.forEach(a),this.links.forEach(a);for(const s of this.cuts)a(s.op),s.cy=s.op.y+s.op.h/2}fold(e,t){const i=new Set(this.cuts.filter(l=>l.lift>=3).map(l=>l.op)),n=this.raw.filter(l=>l.alpha>.1&&l.y<t&&l.y+l.h>e&&(l.kind==="text"||l.h<this.scroller.view*.5||l.kind==="image"&&l.w<this.scroller.width*.9)).map(l=>({top:l.y,bottom:l.y+l.h,title:i.has(l)})).sort((l,c)=>l.top-c.top),a=[];let s=e,o=!1;for(const l of n){const[c,d]=o?[Tn.titleMost,Tn.titleKept]:[Tn.most,Tn.kept];l.top-s>c&&a.push({at:s+d/2,by:l.top-s-d}),l.bottom>s&&([s,o]=[l.bottom,l.title])}return a.length?(this.folded=l=>a.reduce((c,{at:d,by:u})=>c-Math.min(u,Math.max(0,l-d)),l),this.each(this.raw,l=>{const c=this.folded(l.y);l.h=this.folded(l.y+l.h)-c,l.y=c},this.folded),this.folded(t)):t}folded=e=>e;level(e,t,i){const n=u=>u.x>=-1&&u.x+u.w<=e+1&&u.y>=t-1&&u.y+u.h<=i+1;this.links=this.links.map(u=>u.y+u.h>t&&u.y<i?u:{...u,w:0,h:0});const a=Math.min(1.3,Math.max(1,e/820)),s=this.solids.filter(u=>u.kind==="cell"),[o,l]=[Math.min(...s.map(u=>u.lift)),Math.max(...s.map(u=>u.lift))];for(const u of this.solids)u.kind==="cell"&&(u.lift=l-o<.02?0:this.pieces.cell((u.lift-o)/(l-o),u.w)),u.lift*=a;for(const u of this.cuts)u.lift*=a;this.solids=this.solids.filter(u=>u.lift>.3&&n(u));const c=new Set(this.solids),d=u=>{for(;u&&!c.has(u);)u=u.on;return u};for(const u of this.solids){const h=u.on=d(u.on);u.base=h?.top??0,u.top=Math.round((u.base+u.lift)*4)/4,u.cy=h?.cy??u.y+u.h/2,u.delay=h?.delay??u.x/e*.8}this.cuts=this.cuts.filter(u=>n(u.op));for(const u of this.cuts)u.on=d(u.on),u.on?Object.assign(u,{cy:u.on.cy,delay:u.on.delay}):u.delay=u.op.x/e*1.1}styleOf(e){const t=fe.win.getComputedStyle(e),i=this.moving.ends.get(e);return i?new Proxy(t,{get:(n,a)=>{if(typeof a=="string"&&a in i)return i[a];if(a==="webkitTextFillColor"&&i.color&&n.webkitTextFillColor===n.color)return i.color;const s=Reflect.get(n,a,n);return typeof s=="function"?s.bind(n):s}}):t}walk(e,t){if(du(e)||e.matches(Ru)||this.settings.skip&&e.matches(this.settings.skip)||!(this.source.first&&this.source.last)&&this.furniture(e))return;const i=this.styleOf(e);if(i.display==="none")return;if(i.display==="contents")return this.inside(e,i,t);const n=this.mover?null:eu(e,i);if((n||this.moving.slides.has(e))&&this.slide(e,i,t,n)||(Su(e)||this.beats(e))&&this.patch(e,i,t))return;const a={...t};(this.moving.idle.has(e)||Wa(e)&&[...this.moving.idle,...this.moving.slides].some(u=>e.contains(u)))&&(a.idle=!0);const s=e.getBoundingClientRect(),o=this.boxOf(s),{position:l}=i,c=l!=="static",d=l==="absolute"||l==="fixed";if(l==="fixed"&&!(this.source.first&&this.source.last&&this.scroller.most<4&&this.onScreen)){if(s.top+this.tucked(e,s)>60||s.height>180||s.width<200||i.visibility==="hidden"||!this.source.first)return;const u=this.offset.y;this.offset.y=this.tucked(e,s),o.y=s.top+this.offset.y,this.place(e,i,o,a,t,c,d),this.offset.y=u;return}this.place(e,i,o,a,t,c,d)}tucked(e,t){return this.scroller.top<8&&xl.set(e,t.top),Math.max(0,(xl.get(e)??t.top)-t.top)}furniture(e){const{first:t,last:i}=this.source;if(e.tagName==="HEADER"&&e.querySelector("h1")&&e.getBoundingClientRect().height>140)return!1;if(!t&&/^(HEADER|NAV)$/.test(e.tagName)&&!e.closest("main,article"))return!0;if(i||e.tagName!=="FOOTER"||e.closest("article,blockquote"))return!1;for(let n=e;n.tagName!=="MAIN";n=n.parentElement){if(n.nextElementSibling&&n.closest("main"))return!1;if(!n.parentElement)break}return!0}place(e,t,i,n,a,s,o){let l=parseFloat(t.opacity);const c=l<.98&&this.arriving(e,t,l,o);if(c&&(l=1),l<.02||o&&i.w<=1&&i.h<=1||o&&/rect\((0(px)?[ ,]*){4}\)/.test(t.clip))return;n.alpha*=l;const d=yl(t);d&&(n.turn=n.turn?En(n.turn,d):d);const u=c?t.filter.replace(/blur\([^)]*\)/g,"").trim()||"none":t.filter;u!=="none"&&(n.filter=`${n.filter} ${u}`.trim()),t.mixBlendMode!=="normal"&&(n.blend=t.mixBlendMode),o&&(n.clips=n.held);const h=parseInt(t.zIndex),p=s||/flex|grid/.test(e.parentElement?fe.win.getComputedStyle(e.parentElement).display:""),m=p&&!Number.isNaN(h)||l<1||t.transform!=="none"||t.filter!=="none"||t.isolation==="isolate"||t.mixBlendMode!=="normal"||Fu(t)||t.translate!=="none"||t.scale!=="none"||t.rotate!=="none";if(s||m){const b=new Ni(p&&!Number.isNaN(h)?h:0);(b.z<0?a.context.under:a.context.over).push(b),n.layer=b,m&&(n.context=b)}t.textDecorationLine!=="none"&&t.textDecorationLine?n.deco=t:(o||/^inline-/.test(t.display)||t.float!=="none")&&(n.deco=null);const v=n.turn?this.sizeOf(e,t,i,n.turn):i,g=t.visibility==="visible",f=An(t,v),y=this.linkOf(e,t,i,g);y>=0&&(n.link=y);const w=c||v.w<=0||v.h<=0?[]:this.masksOf(t,v,f,n.turn);w.length&&(n.masks=[...n.masks??[],...w]);const _=this.surface(t,n.behind);if(g&&i.w>2&&i.h>2&&!n.turn&&this.raise(e,t,i,f,n,_),nt(t.backgroundColor)||(n.behind=_i(t.backgroundColor,n.behind)),t.clipPath!=="none"&&!t.clipPath.startsWith("url")&&t.display!=="inline"&&(n.clips=[...n.clips,{...v,r:Ii,turn:n.turn,path:t.clipPath}]),g&&v.w>0&&v.h>0&&e!==fe.doc.documentElement&&!this.faces.has(e)){const b=e===fe.doc.body&&!m?this.page.own:n.layer.own.length||!(s||m)?n.layer.flow:n.layer.own,R=t.display==="inline"&&!n.turn&&!t.backgroundClip.includes("text")?[...e.getClientRects()].filter(x=>x.width>.5):[];if(R.length>1)for(const[x,A]of R.entries()){const[C,P]=[x===0,x===R.length-1],I=f.map((H,F)=>(F===0||F===3?C:P)?H:0);this.paintBox(b,t,this.boxOf(A),I,n,e)}else this.paintBox(b,t,v,f,n,e)}const S=e===this.scroller.root?null:this.clipOf(t,v,f,n.turn);S&&(n.clips=[...n.clips,S]),(s||d)&&(n.held=n.clips),!(g&&this.replaced(e,t,v,f,n))&&this.inside(e,t,n)}arriving(e,t,i,n){if(this.settings.reveal&&e.matches(this.settings.reveal)||ht(e,"IMG")||ht(e,"PICTURE"))return!0;if(i>=.9||e.closest("[inert],[aria-hidden=true]"))return!1;const a=e.style?.opacity;if(n&&this.covers(e))return!1;if(a)return t.pointerEvents!=="none"||!n;if(n||this.doubled(e))return!1;const s=t.transform!=="none"||t.translate!=="none"||t.animationName!=="none"||/opacity|all/.test(t.transitionProperty)&&t.transitionDuration!=="0s";return i<.05&&s}covers(e){const t=e.getBoundingClientRect();return[...e.parentElement?.querySelectorAll("img,video,picture")??[]].some(i=>{if(e.contains(i))return!1;const n=i.getBoundingClientRect();return n.width>40&&t.left<n.left+8&&t.right>n.right-8&&t.bottom>n.bottom-8&&t.top<n.bottom})}doubled(e){const t=e.getBoundingClientRect();return[...e.parentElement?.children??[]].some(i=>{if(i===e)return!1;const n=fe.win.getComputedStyle(i);if(n.position!=="absolute"||parseFloat(n.opacity)<.3||n.visibility!=="visible"||i.textContent!==e.textContent)return!1;const a=i.getBoundingClientRect();return a.width>=t.width*.9&&a.height>=t.height*.9})}framed(e,t,i,n){let a=null;try{a=e.contentDocument}catch{}if(!a?.defaultView||!a.body?.childElementCount||this.framing||t.w<40||t.h<40)return!1;const[s,o,l]=[fe.doc,this.slid,n.layer.flow.length],c=e.getBoundingClientRect(),[d,u]=[c.left+e.clientLeft,c.top+e.clientTop];this.framing=!0,Hr(a),this.slid={x:o.x-d,y:o.y-u};try{const h=fe.win.getComputedStyle(a.body),p={...t,r:i,turn:null};this.frames.add(p);const m=[...n.clips,p],v={...n,clips:m,held:m,title:0};for(const g of[fe.win.getComputedStyle(a.documentElement).backgroundColor,h.backgroundColor])nt(g)||(n.layer.flow.push({...this.common(t,n),kind:"fill",paint:g,r:i}),v.behind=_i(g,v.behind));this.inside(a.body,h,v)}finally{this.slid=o,this.framing=!1,Hr(s)}return n.layer.flow.length>l||n.layer.over.length>0}framing=!1;frames=new Set;inside(e,t,i){if(e.tagName==="IFRAME")return;const n=e.tagName==="DETAILS"&&!e.open,a=e.shadowRoot;this.pseudo(e,"::before",t,i),t.display==="list-item"&&this.marker(e,t,i);const s=ht(e,"SLOT")&&e.assignedNodes().length?e.assignedNodes({flatten:!0}):(a??e).childNodes;for(const o of s)n&&o.tagName!=="SUMMARY"||(o.nodeType===3?t.visibility==="visible"&&this.text(o,e,t,i):o.nodeType===1&&this.walk(o,i));this.pseudo(e,"::after",t,i)}common(e,t){return{x:e.x,y:e.y,w:e.w,h:e.h,clips:t.clips,masks:t.masks,alpha:t.alpha,turn:t.turn,filter:t.filter,blend:t.blend,idle:t.idle}}sizeOf(e,t,i,n){const a="offsetWidth"in e;let s=a?e.offsetWidth:parseFloat(t.width),o=a?e.offsetHeight:parseFloat(t.height);return(!s||!o)&&([s,o]=[i.w/(Math.hypot(n[0],n[1])||1),i.h/(Math.hypot(n[2],n[3])||1)]),{x:i.x+(i.w-s)/2,y:i.y+(i.h-o)/2,w:s,h:o}}linkOf(e,t,i,n){if(!e.matches(za)||t.pointerEvents==="none"||!n)return-1;let a=i;for(const s of e.querySelectorAll(":scope > span")){if(fe.win.getComputedStyle(s).position!=="absolute")continue;const o=this.boxOf(s.getBoundingClientRect());o.w*o.h>a.w*a.h&&(a=o)}for(const s of["::before","::after"]){const o=fe.win.getComputedStyle(e,s);if(o.content!=="none"&&o.position==="absolute"&&o.top==="0px"&&o.left==="0px"&&o.right==="0px"&&o.bottom==="0px"){const l=Ha(e),c=l&&this.boxOf(l.getBoundingClientRect());c&&c.w*c.h>a.w*a.h&&(a=c)}}return a.w<2||a.h<2?-1:this.links.push({x:a.x,y:a.y,w:a.w,h:a.h,element:e,field:e.matches(Cu),mover:this.mover?.again?void 0:this.mover??void 0})-1}worded(e,t){const{element:i,field:n}=this.links[t.link];if(n||t.solid?.link===t.link)return 0;const[a,s]=[this.links[t.link],t.solid];return s&&a.w*a.h>s.w*s.h*.8?(s.link<0&&(s.link=t.link),0):(i.textContent?.trim().length??0)>70&&!e.closest("h1,h2,h3,h4,h5,h6,strong,b")?0:this.pieces.link(i)}surface(e,t){const i=!nt(e.backgroundColor)&&_i(e.backgroundColor,t)!==_i(t,t)||e.backgroundImage!=="none"&&!e.backgroundClip.includes("text"),n=["Top","Right","Bottom","Left"].filter(s=>parseFloat(e[`border${s}Width`])>0&&e[`border${s}Style`]!=="none"&&!nt(e[`border${s}Color`])).length,a=e.boxShadow!=="none"&&$t(e.boxShadow).some(s=>!nt(wn.exec(s)?.[0]??"")&&Iu(s));return{filled:i,lined:n===4,shadow:a}}raise(e,t,i,n,a,s){if(this.mover)return;const o=this.pieces.title(e,t);if(o&&a.solid?.kind!=="button"&&(a.title=o),s.filled&&i.w<=22&&i.h<=22&&i.w>=5&&Math.abs(i.w-i.h)<3&&this.inGrid(e))return this.cell(e,i,t.backgroundColor,a.alpha,a);const l=this.pieces.kind(e,t,i,s,a.solid);if(!l||!this.whole(i,a)||/blur/.test(a.filter)||!this.pieces.asked(e)&&!e.childElementCount&&!e.textContent?.trim()&&!e.matches(za)&&!/^(IMG|VIDEO|CANVAS)$/.test(e.tagName)&&(a.layer.z<0||/absolute|fixed/.test(t.position)))return;const[c,d]=l,u=y=>!y.childElementCount&&!y.textContent?.trim()&&!y.matches(za);if(c==="tile"&&!this.pieces.asked(e)&&u(e)&&[...e.parentElement?.children??[]].filter(u).length>5||c==="image"&&this.seeThrough(e,s.filled)||c==="image"&&a.solid&&Math.abs(a.solid.y-i.y)<3&&Math.abs(a.solid.h-i.h)<5)return;const h=!s.lined&&!s.shadow&&nt(t.backgroundColor),p=c!=="image"&&h?bn($t(t.backgroundImage)[0]):null;if(p&&this.pictures.seeThrough(this.address(p)))return;const m=p?this.address(p):c==="image"&&ht(e,"IMG")&&!s.lined&&!s.shadow?this.address(this.sourceOf(e)):"",v=ht(e,"VIDEO")&&!s.lined&&!s.shadow?this.pictures.filmGround(e):m&&this.pictures.ground(m);if(v&&Zt(a.behind).every((y,w)=>Math.abs(y-v[w])<.035)||c==="card"&&!s.shadow&&!this.pieces.asked(e)&&this.ruled(e,t)||c==="card"&&!s.filled&&!s.shadow&&Math.max(...n)<2&&i.w>560&&i.h>260&&!this.pieces.asked(e))return;const g=Math.min(Math.max(...n),i.w/2,i.h/2),f={...i,r:g,lift:d,top:d,base:0,cy:i.y+i.h/2,delay:0,kind:c,link:a.link,on:a.solid,element:e};this.solids.push(f),this.solidOf.set(e,f),a.solid=f}ruled(e,t){if(nt(t.backgroundColor)||parseFloat(t.borderTopLeftRadius)>2||Zt(t.backgroundColor,"#fff").some((n,a)=>Math.abs(n-Zt(this.background,"#fff")[a])>.01))return!1;const i=e.getBoundingClientRect();return[e.previousElementSibling,e.nextElementSibling].some(n=>{const a=n?.getBoundingClientRect();if(!a?.width)return!1;const s=Math.max(a.left-i.right,i.left-a.right,a.top-i.bottom,i.top-a.bottom);return s>-1.5&&s<2.5})}whole(e,t){if(t.masks)return!1;let[i,n,a,s]=[e.x,e.y,e.x+e.w,e.y+e.h];for(const o of t.clips)o.turn||([i,n,a,s]=[Math.max(i,o.x),Math.max(n,o.y),Math.min(a,o.x+o.w),Math.min(s,o.y+o.h)]);return Math.max(0,a-i)*Math.max(0,s-n)>e.w*e.h*.9}inGrid(e){const t=e.parentElement;return t?t.childElementCount>=60||t.childElementCount>=5&&(t.parentElement?.childElementCount??0)>=7&&t.childElementCount*t.parentElement.childElementCount>=60:!1}seeThrough(e,t){return t?!1:Wa(e)?!0:ht(e,"IMG")?this.pictures.seeThrough(this.sourceOf(e)):ht(e,"CANVAS")}sourceOf(e){return(!e.currentSrc||/^data:image\/(gif|svg)/.test(e.currentSrc))&&(e.dataset.src||e.dataset.lazySrc)||e.currentSrc||e.src}clipOf(e,t,i,n){if(e.overflowX==="visible"&&e.overflowY==="visible"||e.display==="inline")return null;const a=u=>parseFloat(e[`border${u}Width`])||0,[s,o,l,c]=[a("Top"),a("Right"),a("Bottom"),a("Left")],d={x:t.x+c,y:t.y+s,w:t.w-c-o,h:t.h-s-l};return e.overflowX==="clip"&&e.overflowY==="visible"&&Object.assign(d,{y:d.y-1e4,h:d.h+2e4}),e.overflowY==="clip"&&e.overflowX==="visible"&&Object.assign(d,{x:d.x-1e4,w:d.w+2e4}),{...d,r:i.map(u=>Math.max(0,u-Math.max(s,c))),turn:n}}paintBox(e,t,i,n,a,s){const o=this.common(i,a),l=t.boxShadow==="none"?[]:$t(t.boxShadow).reverse(),c=(u,h)=>{if(u.includes("inset")!==h)return;const p=wn.exec(u)?.[0]??"",[m=0,v=0,g=0,f=0]=(u.replace(p,"").match(/-?[\d.]+(?=px)/g)??[]).map(Number);nt(p)||!m&&!v&&!g&&!f||e.push({...o,kind:"shadow",color:p,r:n,dx:m,dy:v,blur:g,spread:f,inset:h})};if(l.forEach(u=>c(u,!1)),t.backgroundClip.includes("text")||t.webkitBackgroundClip==="text"){const u=$t(t.backgroundImage)[0];u.includes("gradient(")?a.ink={paint:u,box:{...i}}:nt(t.backgroundColor)||(a.ink={paint:t.backgroundColor,box:{...i}})}else nt(t.backgroundColor)||e.push({...o,kind:"fill",paint:t.backgroundColor,r:n}),t.backgroundImage!=="none"&&this.backgrounds(e,t,i,n,o,s);l.forEach(u=>c(u,!0)),this.borders(e,t,o,n);const d=parseFloat(t.outlineWidth);if(d&&t.outlineStyle!=="none"&&t.outlineStyle!=="auto"&&!nt(t.outlineColor)){const u=d+(parseFloat(t.outlineOffset)||0);e.push({...o,...Ou(i,u),kind:"ring",color:t.outlineColor,r:n.map(h=>h?h+u:0),width:d})}}masksOf(e,t,i,n){const a=e,s=$t(e.maskImage||a.webkitMaskImage||"none").filter(u=>u!=="none");if(!s.length)return[];const o={...t,r:i,turn:n},l=(u,h)=>{const p=$t(u);return p[h%p.length]},c=`${e.maskComposite} ${a.webkitMaskComposite}`;if(s.length>1&&/exclude|subtract|xor/.test(c)){const u=h=>(/content/.test(`${e.maskClip} ${e.maskOrigin}`)&&parseFloat(a[`padding${h}`])||0)+(parseFloat(a[`border${h}Width`])||0);return[{...o,fit:{size:"auto",position:"0% 0%",repeat:"repeat"},hole:{t:u("Top"),r:u("Right"),b:u("Bottom"),l:u("Left")}}]}const d=s.flatMap((u,h)=>{const p={size:l(e.maskSize||"auto",h),position:l(e.maskPosition||"0% 0%",h),repeat:l(e.maskRepeat||"repeat",h)},m=bn(u);return m?[{...o,src:this.address(m),fit:p}]:u.includes("gradient(")?[{...o,paint:u,fit:p}]:[]});return/intersect|source-in/.test(c)?d:d.slice(0,1)}address(e){try{const t=/^(data|blob):/.test(e)?e:new URL(e,fe.doc.baseURI).href;return this.settings.picture&&!/^(data|blob):/.test(t)?new URL(this.settings.picture(t),fe.doc.baseURI).href:t}catch{return e}}backgrounds(e,t,i,n,a,s){const o=$t(t.backgroundImage),l=(c,d)=>{const u=$t(c);return u[d%u.length]};for(let c=o.length-1;c>=0;c--){const d=o[c];if(d==="none")continue;const u={size:l(t.backgroundSize,c),position:l(t.backgroundPosition,c),repeat:l(t.backgroundRepeat,c)},h=l(t.backgroundBlendMode,c),p=h==="normal"?a:{...a,blend:h};l(t.backgroundAttachment,c)==="fixed"&&u.size==="auto"&&(u.size="cover");const m=bn(d);m?e.push({...p,kind:"image",src:this.address(m),fit:u,r:n}):d.includes("gradient(")?e.push({...p,kind:"fill",paint:d,r:n,fit:u}):s&&!this.remarks.includes(`background ${d.slice(0,24)}`)&&this.remarks.push(`background ${d.slice(0,24)}`)}}borders(e,t,i,n){const a=l=>{const[c,d]=[t[`border${l}Color`],t[`border${l}Style`]];return{width:d==="none"||d==="hidden"||nt(c)?0:parseFloat(t[`border${l}Width`]),color:c,style:d}},s=[a("Top"),a("Right"),a("Bottom"),a("Left")],[o]=s;if(s.every(l=>l.width===o.width&&l.color===o.color&&l.style===o.style)&&o.width&&(o.style==="solid"||n.some(l=>l>0)))e.push({...i,kind:"ring",color:o.color,r:n,width:o.width});else if(s.some(l=>l.width)){const l=n.some(c=>c>0)?[...i.clips,{x:i.x,y:i.y,w:i.w,h:i.h,r:n,turn:i.turn}]:i.clips;e.push({...i,clips:l,kind:"sides",sides:s})}}replaced(e,t,i,n,a){const s=a.layer.flow,o=()=>{const u=g=>parseFloat(t.getPropertyValue(g))||0,[h,p,m,v]=["top","right","bottom","left"].map(g=>u(`border-${g}-width`)+u(`padding-${g}`));return{x:i.x+v,y:i.y+h,w:i.w-v-p,h:i.h-h-m}},l=u=>{s.push(u),this.pieces.stands(e,t,i,a.solid)&&a.alpha>.5&&!a.turn&&this.cut(u,this.pieces.stands(e,t,i,a.solid),a)},c={size:{cover:"cover",contain:"contain",none:"auto","scale-down":"contain",fill:"100% 100%"}[t.objectFit]??"100% 100%",position:t.objectPosition,repeat:"no-repeat"};if(ht(e,"IMG")){const u=this.sourceOf(e),h=o();if(!u||h.w<1||h.h<1)return!0;const p={...this.common(h,a),kind:"image",src:this.address(u),fit:c,r:n};return this.solidOf.has(e)||!this.pictures.seeThrough(p.src)?s.push(p):l(p),!0}if(Wa(e)){const u=this.cells(e,a),h=o();return h.w>0&&h.h>0&&(u?p=>s.push(p):l)({...this.common(h,a),kind:"image",src:this.drawing(e,h),fit:{size:"100% 100%",position:"0 0",repeat:"no-repeat"},r:Ii}),!0}if(ht(e,"CANVAS")||ht(e,"VIDEO")){const u=ht(e,"VIDEO")&&(e.readyState<2||e.currentTime===0&&e.poster)?e.poster:"",h={...this.common(o(),a),kind:"image",src:u?this.address(u):"",fit:c,r:n};return u||(h.live=e),s.push(h),!0}const d=uu(e);if(d||ht(e,"IFRAME")){if(!d&&this.framed(e,o(),n,a))return!0;const u=d??e,h=!!d||!a.turn&&a.alpha>.5&&pu(u,i);return s.push({...this.common(h?i:o(),a),kind:"fill",paint:h?"transparent":"rgba(127, 127, 127, 0.18)",r:n,...h&&{pane:u}}),this.remarks.push(`iframe ${u.src.slice(0,80)}`),!0}return ht(e,"INPUT")||ht(e,"TEXTAREA")||ht(e,"SELECT")?(this.field(e,t,o(),a),!0):!1}cells(e,t){const i=e.querySelectorAll("rect");if(i.length<60||t.turn)return!1;const n=i[Math.floor(i.length/2)].getBoundingClientRect();if(n.width<3||n.width>26||Math.abs(n.width-n.height)>3)return!1;for(const a of i){const s=fe.win.getComputedStyle(a),o=this.boxOf(a.getBoundingClientRect());Math.abs(o.w-n.width)>1||Math.abs(o.h-n.height)>1||this.cell(a,o,s.fill,parseFloat(s.fillOpacity)*parseFloat(s.opacity),t)}return!0}cell(e,t,i,n,a){if(this.mover||a.clips.some(o=>t.x+t.w>o.x+o.w+1||t.x<o.x-1))return;const s=Nu(i,a.behind)*n;this.solids.push({...t,r:0,lift:s,top:s,base:0,cy:t.y+t.h/2,delay:0,kind:"cell",link:-1,on:a.solid,element:e})}cut(e,t,i){if(this.mover||e.w*e.h>6e5||e.w<2||e.h<2||!this.whole(e,i)||/blur/.test(i.filter))return;const n=s=>Zt(s,i.behind).reduce((o,l)=>o+l,0),a=e.kind==="text"&&(t<2.6||e.h<40&&!e.paint.includes("gradient(")&&n(e.paint)<n(i.behind));this.cuts.push({op:e,lift:t,low:a,on:i.solid,cy:e.y+e.h/2,delay:0,link:i.link})}field(e,t,i,n){if(ht(e,"INPUT")&&/^(checkbox|radio|range|color|file|hidden|image)$/.test(e.type)){if(t.appearance==="none"||e.type==="hidden")return;const S=e.type==="radio",b=S?[50,50,50,50]:[2,2,2,2],R=this.common(i,n);if(e.type==="range")n.layer.flow.push({...R,y:i.y+i.h/2-3,h:6,kind:"fill",paint:"rgb(170, 170, 170)",r:[3,3,3,3]});else{const x=(e.type==="checkbox"||S)&&e.checked;n.layer.flow.push({...R,kind:"fill",paint:x?"rgb(0, 117, 255)":"rgb(255, 255, 255)",r:b}),n.layer.flow.push({...R,kind:"ring",color:x?"rgb(0, 117, 255)":"rgb(118, 118, 118)",r:b,width:1})}return}const a=ht(e,"SELECT")?e.selectedOptions[0]?.text??"":e.value,s=!a&&!ht(e,"SELECT"),o=ht(e,"INPUT")&&e.type==="password",l=s?e.placeholder:o?"\u2022".repeat(a.length):a;if(!l)return;const c=zr(l,s?fe.win.getComputedStyle(e,"::placeholder").textTransform:t.textTransform),d=s?fe.win.getComputedStyle(e,"::placeholder").letterSpacing:t.letterSpacing,u=s?fe.win.getComputedStyle(e,"::placeholder").color:t.color,h=s&&parseFloat(fe.win.getComputedStyle(e,"::placeholder").opacity)||1,p=Rn(t),m=Cn(p),v=ht(e,"INPUT")&&/^(button|submit|reset)$/.test(e.type),g=qi(c,p,d),f=parseFloat(t.lineHeight)||m.ascent+m.descent,y=ht(e,"TEXTAREA")?i.y+f/2:i.y+i.h/2,w=v||t.textAlign==="center"?i.x+(i.w-g)/2:i.x,_={...i,r:Ii,turn:n.turn};n.layer.flow.push({...this.common({x:w,y:y-f/2,w:g,h:f},n),alpha:n.alpha*h,clips:[...n.clips,_],kind:"text",text:c,font:p,paint:u,over:null,spacing:d==="normal"?"0px":d,baseline:y+(m.ascent-m.descent)/2,lines:[],rtl:t.direction==="rtl"})}marker(e,t,i){const n=t.listStyleType;if(n==="none"||t.visibility!=="visible")return;const a=/^disclosure-(open|closed)$/.exec(n)?.[1],s=fe.doc.createRange();s.selectNodeContents(e);const o=s.getClientRects()[0];if(!o)return;const l=t.listStylePosition==="inside",c=fe.win.getComputedStyle(e,"::marker"),d=Rn(c.fontSize?c:t),u=Cn(d),h=this.boxOf(e.getBoundingClientRect()),p=[...e.parentElement?.children??[]].filter(x=>x.tagName==="LI").indexOf(e),m=e.parentElement?.start??1,v=e.value||m+p,g=String.fromCharCode(97+(v-1)%26),f=a?a==="open"?"\u25BE":"\u25B8":{disc:"\u2022",circle:"\u25E6",square:"\u25AA","lower-alpha":`${g}.`,"upper-alpha":`${g.toUpperCase()}.`}[n]??(/^["']/.test(n)?n.slice(1,-1):`${v}.`),y=parseFloat(t.fontSize),w=f==="\u2022"||f==="\u25E6"||f==="\u25AA",_=parseFloat(t.lineHeight)||u.ascent+u.descent,S=w?y*.36:qi(f,d),b=this.boxOf(o).y,R=l?this.boxOf(o).x-S-y*(a?.12:.3):h.x-S-y*.3;if(w){const x=u.ascent*2/3,A=(x+1)/4,C=l?this.boxOf(o).x-A*2-8:h.x-x-8,[P,I]=[C+A,b+(o.height-u.ascent-u.descent)/2+(u.ascent-x)*1.5+A];i.layer.flow.push({...this.common({x:P-A,y:I-A,w:A*2,h:A*2},i),kind:"fill",paint:c.color||t.color,r:f==="\u25AA"?Ii:[A,A,A,A]});return}i.layer.flow.push({...this.common({x:R,y:b,w:S,h:o.height},i),kind:"text",text:f,font:d,paint:c.color||t.color,over:null,spacing:"0px",baseline:b+(Math.min(_,o.height)-u.ascent-u.descent)/2+u.ascent,lines:[],rtl:!1})}pseudo(e,t,i,n){const a=fe.win.getComputedStyle(e,t),{content:s}=a;if(s==="none"||s==="normal"||a.display==="none"||a.visibility!=="visible")return;let o=parseFloat(a.opacity);if(o<.02)return;const l=[...s.matchAll(/"((?:[^"\\]|\\.)*)"/g)].map(E=>E[1].replace(/\\(.)/g,"$1")).join(""),c=bn(s.split(" / ")[0]),d=Rn(a),u=Cn(d),h=yl(a),p={...n,alpha:n.alpha*o};a.filter!=="none"&&(p.filter=`${p.filter} ${a.filter}`.trim()),a.mixBlendMode!=="normal"&&(p.blend=a.mixBlendMode);const m=E=>parseFloat(E)||0,v={t:m(a.paddingTop)+m(a.borderTopWidth),r:m(a.paddingRight)+m(a.borderRightWidth),b:m(a.paddingBottom)+m(a.borderBottomWidth),l:m(a.paddingLeft)+m(a.borderLeftWidth)},g=parseFloat(a.lineHeight)||u.ascent+u.descent,f=a.boxSizing==="border-box";let y=m(a.width)+(f?0:v.l+v.r),w=m(a.height)+(f?0:v.t+v.b);(a.width==="auto"||a.display==="inline")&&(y=(l?qi(l,d,a.letterSpacing):0)+v.l+v.r),(a.height==="auto"||a.display==="inline")&&(w=(l?g:0)+v.t+v.b);let _,S;const b=a.position==="absolute"||a.position==="fixed";if(b){if(a.position==="fixed")return;const E=Ha(e)??fe.doc.documentElement,N=this.boxOf(E.getBoundingClientRect()),D=fe.win.getComputedStyle(E),U={x:N.x+m(D.borderLeftWidth),y:N.y+m(D.borderTopWidth)};E===fe.doc.documentElement&&Object.assign(U,{x:-this.left,y:0}),_=U.x+m(a.left)+m(a.marginLeft),S=U.y+m(a.top)+m(a.marginTop)}else{const E=this.boxOf(e.getBoundingClientRect()),N={x:E.x+m(i.borderLeftWidth)+m(i.paddingLeft),y:E.y+m(i.borderTopWidth)+m(i.paddingTop)},D={x:E.x+E.w-m(i.borderRightWidth)-m(i.paddingRight),y:E.y+E.h-m(i.borderBottomWidth)-m(i.paddingBottom)},U=i.display.includes("flex")||i.display.includes("grid"),X=a.display.startsWith("inline")||U,te=fe.doc.createRange();te.selectNodeContents(e);const ee=[...te.getClientRects()].filter(Me=>Me.width>0),se=t==="::before"?ee[0]:ee.at(-1),re=se&&this.boxOf(se),[me,Y,Q,ne]=[m(a.marginLeft),m(a.marginRight),m(a.marginTop),m(a.marginBottom)];if(X&&!(U&&i.flexDirection.startsWith("column"))){const Me=U?m(i.columnGap):0;re?_=t==="::before"?re.x-y-Y-Me:re.x+re.w+me+Me:_=i.textAlign==="center"||U&&i.justifyContent==="center"?N.x+(D.x-N.x-y)/2:N.x+me,S=(re&&!U?re.y+re.h/2:(N.y+D.y)/2)-w/2+(Q-ne)/2}else _=N.x+me,S=t==="::before"?N.y+Q:D.y-w-ne}const R=/matrix(3d)?\(([^)]+)\)/.exec(a.transform);if(R){const E=R[2].split(",").map(Number),[N,D]=R[1]?[E[12],E[13]]:[E[4],E[5]],[U,X]=a.transformOrigin.split(" ").map(parseFloat),te=h??[1,0,0,1],[ee,se]=[y/2-U,w/2-X];_+=N+U+te[0]*ee+te[2]*se-y/2,S+=D+X+te[1]*ee+te[3]*se-w/2}if(a.translate&&a.translate!=="none"){const[E,N="0"]=a.translate.split(" "),D=(U,X)=>m(U)*(U.endsWith("%")?X/100:1);_+=D(E,y),S+=D(N,w)}h&&(p.turn=p.turn?En(p.turn,h):h);const x={x:_,y:S,w:y,h:w};if(y<=0||w<=0)return;const A=parseInt(a.zIndex),C=b||a.position==="relative"?new Ni(Number.isNaN(A)?0:A):null;C&&(C.z<0?n.context.under:n.context.over).push(C),b&&(p.clips=Ha(e)===e?n.clips:n.held);const P=C?C.flow:n.layer.flow,I=this.masksOf(a,x,An(a,x),p.turn);if(I.length&&(p.masks=[...p.masks??[],...I]),this.paintBox(P,a,x,An(a,x),p,null),c&&P.push({...this.common(x,p),kind:"image",src:this.address(c),fit:{size:"100% 100%",position:"0 0",repeat:"no-repeat"},r:Ii}),!l.trim())return;const H=S+v.t+(w-v.t-v.b)/2,F=qi(l,d,a.letterSpacing),V=y-v.l-v.r,K=_+v.l+(a.textAlign==="center"||/flex|grid/.test(a.display)&&a.justifyContent==="center"?(V-F)/2:0);P.push({...this.common({x:K,y:H-g/2,w:F,h:g},p),kind:"text",text:zr(l,a.textTransform),font:d,paint:Va(a),over:null,spacing:a.letterSpacing==="normal"?"0px":a.letterSpacing,baseline:H+(u.ascent-u.descent)/2,lines:[],rtl:!1})}text(e,t,i,n){const{data:a}=e;if(!a.trim()||i.fontSize==="0px")return;const s=Rn(i),o=Cn(s),l=fe.doc.createRange(),c=i.letterSpacing==="normal"?"0px":i.letterSpacing,d=n.ink&&nt(Va(i))?n.ink:null,u=d?.paint??Va(i),{webkitTextStrokeWidth:h,webkitTextStrokeColor:p}=i,m=parseFloat(h)>0&&!nt(p)?{color:p,width:parseFloat(h)}:void 0;if(nt(u)&&!m)return;const v=parseFloat(i.fontSize),g=i.direction==="rtl",f=i.textOverflow==="ellipsis"&&i.overflowX!=="visible"&&t.scrollWidth>t.clientWidth+1?this.boxOf(t.getBoundingClientRect()).x+t.clientWidth-(parseFloat(i.paddingRight)||0):1/0,y=n.title||n.link<0||v<9?0:this.worded(t,n);let w=null;const _=(S,b)=>{const R=this.boxOf(b);let x=R;if(n.turn){const I=qi(zr(S,i.textTransform),s,c),H=o.ascent+o.descent;x={x:R.x+(R.w-I)/2,y:R.y+(R.h-H)/2,w:I,h:H}}const A=x.y+(x.h-o.ascent-o.descent)/2+o.ascent;if(x.x+x.w>f){const I=f-x.x;for(;S&&qi(`${S}\u2026`,s,c)>I;)S=S.slice(0,-1);S+="\u2026",x={...x,w:qi(S,s,c)}}const C={...this.common(x,n),kind:"text",text:zr(S,i.textTransform),font:s,paint:u,over:d?.box??null,stroke:m,spacing:c,baseline:A,lines:ku(n.deco??i,A,v),rtl:g};if(w?.lines.length&&C.lines.length&&Math.abs(w.baseline-A)<1&&x.x>w.x)for(const I of w.lines)I.w=x.x-w.x;w=C,n.layer.flow.push(C);const P=n.title||y;return P&&!n.turn&&!nt(u)&&n.alpha>.4&&this.cut(C,P,n),x.x+x.w<f};for(const S of a.matchAll(/\S+/gu)){l.setStart(e,S.index),l.setEnd(e,S.index+S[0].length);const b=l.getClientRects();if(!b.length)continue;if(b.length===1){if(b[0].width>0&&!_(S[0],b[0]))break;continue}let R="",x=null,A=S.index;for(const C of S[0]){l.setStart(e,A),l.setEnd(e,A+=C.length);const P=l.getClientRects()[0];if(!P)continue;x&&Math.abs(P.top-x.top)>2&&(_(R,x),R="",x=null),R+=C;const I=x??P;x=new DOMRect(Math.min(I.left,P.left),I.top,Math.max(I.right,P.right)-Math.min(I.left,P.left),I.height)}R&&x&&_(R,x)}}sections(e,t,i,n){const{settings:a}=this;let s=[];const o=E=>this.lies(E).y,l=E=>{if(!/\p{L}/u.test(E))return"";const N=E.replace(/[\u200b#¶]/g,"").replace(/\s+/g," ").trim();if(N.length<=18)return N;const D=N.slice(0,18);return`${(D.lastIndexOf(" ")>7?D.slice(0,D.lastIndexOf(" ")):D).trim()}\u2026`};a.sections&&(s=a.sections.flatMap(({name:E,at:N})=>{const D=fe.doc.querySelector(N);return D||this.remarks.push(`section "${E}": nothing matches ${N}`),D?[{name:E,y:o(D),at:D}]:[]}));const c=E=>{const N=fe.win.getComputedStyle(E);return E.getClientRects().length&&N.visibility==="visible"&&E.getBoundingClientRect().height>8&&!E.closest("nav,footer,dialog,aside")},d=E=>{const N=E.closest('a,button,[role="button"]')??E.querySelector('a,button,[role="button"]');return!N||N.getBoundingClientRect().height>72||ji(N).trim()!==ji(E).trim()?!1:[N,...N.querySelectorAll("*")].some(D=>{const[U,X]=[N.getBoundingClientRect(),D.getBoundingClientRect()];if(X.width<U.width*.9||X.height<U.height*.9)return!1;const te=fe.win.getComputedStyle(D);return!nt(te.backgroundColor)||te.backgroundImage!=="none"||te.boxShadow!=="none"||parseFloat(te.borderTopWidth)>0&&parseFloat(te.borderLeftWidth)>0})},u=E=>{const N=[...fe.doc.querySelectorAll('header a[href*="#"], nav a[href*="#"]')];if(N.some(E))return N;const D=[...fe.doc.querySelectorAll('a[href*="#"]')].filter(U=>U.getClientRects().length&&U.getBoundingClientRect().height<72&&E(U)&&ji(U).trim());for(const U of D)for(let X=U.parentElement;X&&X!==fe.doc.body;X=X.parentElement){const te=D.filter(ee=>X.contains(ee));if(!(new Set(te.map(E)).size<3)){if(te.reduce((ee,se)=>ee+ji(se).trim().length,0)>ji(X).trim().length*.7)return te;break}}return N},h=(E,N)=>{const[D,U]=[E.getBoundingClientRect(),N.getBoundingClientRect()];return D.top>U.top-8&&D.bottom<U.bottom+8&&(D.right<=U.left+4||D.left>=U.right-4)},p=[...e.querySelectorAll("h1,h2")].filter(E=>c(E)&&!d(E)),m=[...e.querySelectorAll("h3,h4,h5,h6")].filter(E=>c(E)&&!d(E));if(!a.sections){const E=new Set,N=D=>D.pathname===fe.doc.location.pathname&&D.hash.length>1?fe.doc.getElementById(decodeURIComponent(D.hash.slice(1))):null;for(const D of u(N)){const U=N(D);if(!U||E.has(U)||!e.contains(U)||!U.getClientRects().length)continue;E.add(U);const X=U.contains(e)||U.getBoundingClientRect().height>this.scroller.height*.8,te=X&&e.querySelector("h1"),ee=X?te&&ji(te).trim().length<=18&&l(Br(te))||"Top":l(Br(D));ee&&s.push({name:ee,y:o(U),at:U})}if(s.length>=3){const D=new Set([...E].map(U=>(U.matches("h1,h2")?U:U.querySelector("h1,h2"))?.tagName));for(const U of p){const X=o(U)-24,te=l(Br(U));te&&D.has(U.tagName)&&![...E].some(ee=>ee.contains(U)||U.contains(ee)||h(U,ee))&&!s.some(ee=>Math.abs(ee.y-X)<90)&&s.push({name:te,y:X,at:U})}}else{s=p.map(te=>({name:l(Br(te)),y:o(te)-24,at:te})).filter(te=>te.name);let D=[];const U=te=>te.length?te[te.length-1].y-te[0].y+1:0,X=[];for(const te of s.length>2?[]:["H3","H4","H5","H6"]){const ee=m.filter(re=>re.tagName===te),se=[];for(const re of ee.sort((me,Y)=>o(me)-o(Y))){const me=l(Br(re));me&&(!se.length||o(re)-24-se[se.length-1].y>60)&&se.push({name:me,y:o(re)-24,at:re})}!se.length||ee.length/se.length>2||new Set(se.map(re=>re.name)).size<se.length||(s.length+X.length<3&&X.push(...se.filter(re=>parseFloat(fe.win.getComputedStyle(re.at).fontSize)>=19&&!X.some(me=>Math.abs(me.y-re.y)<90))),U(se)>U(D)*1.3&&(D=se))}s.push(...(X.length?X:D).filter(te=>!s.some(ee=>Math.abs(ee.y-te.y)<90)))}if(s.sort((D,U)=>D.y-U.y),s=s.filter((D,U)=>U===0||D.y-s[U-1].y>(s[U-1].at?.matches("h1")?90:60)),s=s.filter((D,U)=>D.y>=i-40&&D.y<n&&s.findIndex(X=>X.name===D.name)===U),this.source.name&&!(this.source.first&&this.source.last)?s=[{name:this.source.name,y:i}]:(!s.length||s[0].y-i>500||s[0].y-i>100&&!s[0].at?.matches("h1")&&!s[0].at?.querySelector("h1"))&&s.unshift({name:this.source.name??"Top",y:i}),s.length>16){const D=(s.length-1)/15;s=Array.from({length:16},(U,X)=>s[Math.round(X*D)])}}s.sort((E,N)=>E.y-N.y);const v=E=>E.clips.every(N=>E.y+E.h/2>N.y&&E.y+E.h/2<N.y+N.h&&E.x+E.w>N.x&&E.x<N.x+N.w),g=[...this.raw,...this.cuts.map(E=>E.op)].filter(E=>E.kind==="text"&&E.alpha>.2&&v(E)),f=new Map(this.cuts.map(E=>[E.op,E.lift])),y=(E,N)=>E.x+E.w>N.x-2&&E.x<N.x+N.w+2&&E.y+E.h/2>N.y&&E.y+E.h/2<N.y+N.h,w=E=>E.reduce((N,D)=>!N||D.y+D.h/2<N.y||D.x<N.x&&D.y<N.y+N.h/2?D:N,null),_=[...g.map(E=>({x:E.x,y:E.y,w:E.w,h:E.h,top:f.get(E)??0,solid:!1})),...this.raw.filter(E=>E.kind!=="text"&&E.kind!=="shadow"&&E.alpha>.2&&v(E)&&E.w>3&&E.h>3&&Math.max(E.w,E.h)<(E.kind==="image"?240:48)).map(E=>({x:E.x,y:E.y,w:E.w,h:E.h,top:0,solid:!1})),...this.cuts.filter(E=>E.op.kind==="image"&&!E.on&&(E.op.w>=48||E.op.h>=48)).map(({op:E,lift:N})=>({x:E.x,y:E.y,w:E.w,h:E.h,top:N,solid:!0})),...this.solids.filter(E=>!E.on).map(E=>({x:E.x,y:E.y,w:E.w,h:E.h,top:E.top,solid:!0})),...this.raw.filter(E=>E.kind==="fill"&&E.pane&&v(E)).map(E=>({x:E.x,y:E.y,w:E.w,h:E.h,top:0,solid:!0}))],S=new Map([...new Map(this.paged.map(E=>[Object.values(E.box).join(),E.box])).values()].map(E=>{const N=this.solids.find(U=>!U.on&&U.x<E.x+8&&U.y<E.y+8&&U.x+U.w>E.x+E.w-8&&U.y+U.h>E.y+E.h-8),D=N&&_.find(U=>U.solid&&U.x===N.x&&U.y===N.y&&U.w===N.w)||{x:E.x,y:E.y,w:E.w,h:E.h,top:N?.top??0,solid:!0};return _.includes(D)||_.push(D),[D,E]})),b=(E,N)=>{const D=(ee,se)=>Zt(ee,se).reduce((re,me)=>re+me,0)>1.5;let U=this.background,X=!1;for(const ee of this.raw)ee.kind!=="fill"&&ee.kind!=="image"||ee.alpha<.6||ee.turn||ee.w<60||ee.h<30||ee.x>E||ee.x+ee.w<E||ee.y>N||ee.y+ee.h<N||ee.clips.some(se=>E<se.x||E>se.x+se.w||N<se.y||N>se.y+se.h)||(ee.kind==="image"?X=!0:ee.paint.includes("gradient(")?[U,X]=[_i(wn.exec(ee.paint)?.[0]??U,U),!1]:[U,X]=[_i(ee.paint,U),X&&Zt(ee.paint,"#000").join()!==Zt(ee.paint,"#fff").join()]);if(!X)return D(U,"#fff");const te=g.reduce((ee,se)=>Math.abs(se.y+se.h/2-N)<60&&se.x>E-20&&(!ee||se.x<ee.x)?se:ee,null);return te?.kind==="text"&&!te.paint.includes("gradient(")?!D(te.paint,U):D(U,"#fff")},R=E=>{const N=E.y+Math.min(E.h/2,150);let D=E;for(const U of _)U.x<D.x-1&&U.y+2<N&&U.y+U.h-2>N&&(D=U);return{x:D.x-(D.solid?0:10)-t/2,y:N,h:D.top/(D.solid?1:2),pale:b(D.x-14,N)}},x=E=>E.reduce((N,D)=>!N||D.x<N.x?D:N,null),A=(E,N)=>E.x+E.w/2>N.x-4&&E.x+E.w/2<N.x+N.w+4&&E.y+E.h/2>N.y&&E.y+E.h/2<N.y+N.h,C=E=>{const N=_.filter(te=>A(te,E)),D=N.reduce((te,ee)=>!te||ee.y+ee.h/2<te.y?ee:te,null);if(!D)return null;const U=x(N.filter(te=>te.y<D.y+D.h&&te.y+te.h>D.y)),X=N.find(te=>S.has(te))??x(N.filter(te=>te.solid));return X&&S.has(X)?R(X):R(X&&X.x<U.x-6?X:U)},P=E=>this.lies(E),I=E=>!E.getClientRects().length&&fe.win.getComputedStyle(E).display==="contents",H=E=>{const N=[...E.children];return N.filter(I).length>2?N.flatMap(D=>I(D)?[...D.children]:[D]):N},F=(E,N,D)=>{const U=new Map,X=H(E);for(const se of X){if(se.matches("nav,footer,dialog,aside,p,br,script,style,svg,code,span")||E.matches("pre,code")||!se.getClientRects().length)continue;const re=P(se);if(re.h<12||re.w<60||re.y<N||re.y+re.h>D+30||!_.some(Y=>A(Y,re)))continue;const me=`${se.tagName} ${E.matches("ul,ol,dl")?"":se.getAttribute("class")??""}`;U.set(me,[...U.get(me)??[],re])}const te=[...U].filter(([,se])=>se.length===1);for(const[se,[re]]of te){const me=te.find(([Y,[Q]])=>Y!==se&&U.has(Y)&&Y.split(" ")[0]===se.split(" ")[0]&&Math.abs(Q.x-re.x)<6&&Math.abs(Q.w-re.w)<6&&Math.abs(Q.h-re.h)<re.h*.3);me&&(U.get(me[0]).push(...U.get(se)),U.delete(se))}const ee=[];for(const se of U.values()){const re=[];for(const me of se.sort((Y,Q)=>Y.y-Q.y||Y.x-Q.x)){const Y=re[re.length-1];Y&&me.y<Y.y+Y.h-4?me.x<Y.x&&(re[re.length-1]=me):re.push(me)}re.length>1&&Math.max(...re.map(me=>me.x))-Math.min(...re.map(me=>me.x))<40&&ee.push(re)}return ee.length?ee:X.flatMap(se=>{if(se.matches("nav,footer,dialog,aside,svg,pre")||!se.getClientRects().length&&!I(se))return[];if(I(se))return F(se,N,D);const re=P(se);return re.y+re.h<N||re.y>D?[]:F(se,N,D)})},V=E=>!p.some(N=>o(N)>o(E)-90&&o(N)<o(E)+200&&!h(N,E)),K=(E,N,D,U)=>{const X=E&&(E.matches("h1,h2,h3,h4,h5,h6")?E:E.querySelector("h1,h2,h3,h4,h5,h6")),te=p.filter(ce=>o(ce)>N-30&&o(ce)<D).sort((ce,Pe)=>o(ce)-o(Pe)),ee=X?[X]:E&&!E.contains(e)&&V(E)?[]:[te.find(ce=>ce.matches("h1")),...te].filter(ce=>ce!==void 0);let se=null,re=null;for(const ce of ee)if(se=w(g.filter(Pe=>y(Pe,P(ce)))),se){re=ce;break}if(U&&se&&re?.matches("h1"))return[R({...se,top:f.get(se)??0,solid:!1})];const me=se?se.y+se.h:N,Y=F(e,me-2,D),Q=Math.max(1,Math.max(..._.filter(ce=>ce.y>=me-2&&ce.y+ce.h<=D).map(ce=>ce.y+ce.h),me)-me),ne=ce=>ce[ce.length-1].y+ce[ce.length-1].h-ce[0].y,Me=Math.min(..._.filter(ce=>ce.y>=me-2&&ce.y+ce.h<=D).map(ce=>ce.x)),_e=Y.filter(ce=>ne(ce)>Q*.2).flat().flatMap(ce=>C(ce)??[]).filter(ce=>ce.x+t/2<Me+t*.2),Re=X||!E||!V(E)?null:Y.filter(ce=>ne(ce)>Q*.2).map(ce=>ce.flatMap(Pe=>{const Ue=_.some(st=>st.solid&&st.h>120&&A(st,Pe))?C(Pe):null;return Ue&&Ue.x+t/2>Pe.x-20?[Ue]:[]})).find(ce=>ce.length>2&&ce.length>_e.length);if(Re)return Re;if(!_e.length){const ce=this.raw.find(Pe=>Pe.kind==="image"&&Pe.w>t*.4&&Pe.h>120&&Pe.x<t*.2&&Pe.y>=me-2&&Pe.y+Pe.h<=D+30);if(ce)return[{x:ce.x-4-t/2,y:ce.y+ce.h/2,h:0,pale:b(ce.x-14,ce.y+ce.h/2)}]}return(_e.length?_e:[C({x:0,y:me-2,w:t,h:D-me})].filter(ce=>ce!==null)).sort((ce,Pe)=>ce.y-Pe.y).filter((ce,Pe,Ue)=>Pe===0||ce.y-Ue[Pe-1].y>8)};return s.map(({name:E,y:N,at:D},U)=>{const X=U===0?i:Math.max(i,N),te=s[U+1]?.y??n;return{name:E,x:0,y:X,w:t,h:te-X,targets:K(D,X,te,this.source.first&&U===0)}})}notes(e,t){const{names:i}=this.settings,n=[],a=(s,o,l,c)=>{const d=(o??"").replace(/\s+/g," ").trim();if(!d||d.length>28||n.length>=40)return;const u=s.x+s.w/2<t/2-20?-1:1,h=u<0?s.x:s.x+s.w;(u<0?h>t*.2:h<t*.8)||n.some(p=>p.side===u&&Math.abs(p.y-s.y)<40)||n.push({text:d,x:h-t/2,y:s.y,h:c,side:u,link:l})};if(i){for(const s of e.querySelectorAll(i.at)){const o=this.solidOf.get(s),l=o&&this.solids.includes(o)?o:null,c=this.links.findIndex(d=>s.contains(d.element)||d.element.contains(s));a(l??this.boxOf(s.getBoundingClientRect()),(s.querySelector(i.name)??s).textContent,c,l?.top??0)}return n}for(const s of this.solids){if(s.kind!=="image"||s.w<140||s.w>t*.62)continue;let o=s.element.parentElement;for(let c=0;c<5&&o&&!o.querySelector("h1,h2,h3,h4,h5,h6");c++)o=o.parentElement;const l=o?.querySelectorAll("h2,h3,h4,h5,h6");!o||l?.length!==1||a(s,l[0].textContent,s.link>=0?s.link:this.links.findIndex(c=>o.contains(c.element)),s.top)}return n}}const _i=(r,e)=>`rgb(${Zt(r,e).map(t=>Math.round(t*255)).join(", ")})`;function ji(r){const e=fe.doc.createTreeWalker(r,4),t=fe.doc.createRange();let i="",n=null;for(;e.nextNode();){const a=e.currentNode;if(!a.data.trim()){i+=" ";continue}t.selectNodeContents(a);const s=t.getBoundingClientRect();n&&(s.left-n.right>2||s.top>=n.bottom-2)&&(i+=" "),i+=a.data,n=s}return i}const Br=r=>zr(ji(r),fe.win.getComputedStyle(r).textTransform==="capitalize"?"capitalize":"none");function Iu(r){const[,,e=0,t=0]=r.replace(wn,"").match(/-?[\d.]+px/g)?.map(parseFloat)??[];return e>0||t>0}function Nu(r,e){const[t,i]=[Zt(r,e),Zt(e)];return Math.abs(t[0]-i[0])*.35+Math.abs(t[1]-i[1])*.45+Math.abs(t[2]-i[2])*.2}const Fu=r=>r.position==="fixed"||r.position==="sticky"||/transform|opacity/.test(r.willChange)||r.perspective!=="none",Ou=(r,e)=>({x:r.x-e,y:r.y-e,w:r.w+e*2,h:r.h+e*2}),En=(r,e)=>[r[0]*e[0]+r[2]*e[1],r[1]*e[0]+r[3]*e[1],r[0]*e[2]+r[2]*e[3],r[1]*e[2]+r[3]*e[3]];function yl(r){let e=[1,0,0,1];if(r.rotate&&r.rotate!=="none"){const i=parseFloat(r.rotate.split(" ").at(-1))*Math.PI/180;e=[Math.cos(i),Math.sin(i),-Math.sin(i),Math.cos(i)]}if(r.scale&&r.scale!=="none"){const[i,n=i]=r.scale.split(" ").map(Number);e=En(e,[i,0,0,n])}const t=/matrix(3d)?\(([^)]+)\)/.exec(r.transform);if(t){const i=t[2].split(",").map(Number);e=En(e,t[1]?[i[0],i[1],i[4],i[5]]:[i[0],i[1],i[2],i[3]])}return Math.abs(e[0]-1)+Math.abs(e[1])+Math.abs(e[2])+Math.abs(e[3]-1)<.002?null:e}function An(r,e){const t=["borderTopLeftRadius","borderTopRightRadius","borderBottomRightRadius","borderBottomLeftRadius"].map(l=>{const c=r[l],d=parseFloat(c)||0;return c.includes("%")?d/100*Math.min(e.w,e.h):d}),[i,n,a,s]=t,o=Math.min(1,e.w/(i+n||1),e.w/(a+s||1),e.h/(i+s||1),e.h/(n+a||1));return t.map(l=>l*o)}function Ha(r){for(let e=r;e;e=e.parentElement){const t=fe.win.getComputedStyle(e);if(t.position!=="static"||t.transform!=="none"||t.filter!=="none"||t.contain.includes("paint")||t.contain.includes("layout"))return e}return null}const Rn=r=>{const e={"75%":"condensed","87.5%":"semi-condensed","112.5%":"semi-expanded","125%":"expanded"}[r.fontStretch]??"",t=r.fontVariantCaps==="small-caps"?"small-caps ":"";return`${r.fontStyle} ${t}${r.fontWeight} ${e} ${r.fontSize} ${r.fontFamily}`},Va=r=>r.webkitTextFillColor||r.color,zr=(r,e)=>e==="uppercase"?r.toUpperCase():e==="lowercase"?r.toLowerCase():e==="capitalize"?r.replace(/(^|[\s\-–—(["'])(\p{L})/gu,(t,i,n)=>i+n.toUpperCase()):r;function ku(r,e,t){const i=r.textDecorationLine;if(i==="none"||!i)return[];const n=parseFloat(r.textDecorationThickness)||Math.max(1,t/16),a=parseFloat(r.textUnderlineOffset)||t*.12,s=[],o=r.textDecorationColor||r.color;return nt(o)?[]:(i.includes("underline")&&s.push({y:e+a,h:n,color:o}),i.includes("line-through")&&s.push({y:e-t*.28,h:n,color:o}),s)}const Ga=new WeakMap;let fe;function Hr(r){let e=Ga.get(r);if(!e){const t=r.createElement("canvas");t.width=t.height=1,e={doc:r,win:r.defaultView,g:t.getContext("2d",{willReadFrequently:!0}),metrics:new Map},Ga.set(r,e)}fe=e}const Bu=r=>Ga.get(r)?.metrics.clear(),ht=(r,e)=>r.tagName===e,Wa=r=>r.tagName==="svg";function Cn(r){let e=fe.metrics.get(r);if(!e){fe.g.font=r;const t=fe.g.measureText("Hg");e={ascent:t.fontBoundingBoxAscent,descent:t.fontBoundingBoxDescent},fe.metrics.set(r,e)}return e}function qi(r,e,t="0px"){const{g:i}=fe;i.font=e,"letterSpacing"in i&&(i.letterSpacing=t==="normal"?"0px":t);const{width:n}=i.measureText(r);return"letterSpacing"in i&&(i.letterSpacing="0px"),n}const Ml=new Map;function Zt(r,e="#fff"){const t=`${r} ${e}`,i=Ml.get(t);if(i)return i;const{g:n}=fe;n.fillStyle=e,n.fillRect(0,0,1,1),n.fillStyle=r,n.fillRect(0,0,1,1);const{data:a}=n.getImageData(0,0,1,1),s=[a[0]/255,a[1]/255,a[2]/255];return Ml.set(t,s),s}const zu=["fill","fill-opacity","fill-rule","stroke","stroke-width","stroke-opacity","stroke-linecap","stroke-linejoin","stroke-dasharray","stroke-dashoffset","opacity","visibility","display","stop-color","stop-opacity","font-family","font-size","font-weight","font-style","text-anchor","dominant-baseline","letter-spacing","transform","transform-origin","transform-box","mix-blend-mode","clip-path","filter"],Hu={"fill-opacity":"1","fill-rule":"nonzero","stroke-width":"1px","stroke-opacity":"1","stroke-linecap":"butt","stroke-linejoin":"miter","stroke-dasharray":"none","stroke-dashoffset":"0px",opacity:"1",visibility:"visible",transform:"none","mix-blend-mode":"normal",stroke:"none","clip-path":"none",filter:"none","dominant-baseline":"auto","text-anchor":"start","letter-spacing":"normal","font-style":"normal"};function Vu(r){const e=fe.win.getComputedStyle(r),t=o=>o.trim().replace(/^["']|["']$/g,"").toLowerCase(),i=$t(e.fontFamily).map(t),n=[...r.textContent??""].map(o=>o.codePointAt(0));if(!n.length)return[];const a=[],s=(o,l)=>{for(const c of o){if("cssRules"in c&&s(c.cssRules,l),c.constructor.name!=="CSSFontFaceRule"||a.length>3)continue;const d=c.style,u=f=>d.getPropertyValue(f);if(!i.includes(t(u("font-family")))||/italic|oblique/.test(u("font-style"))!==/italic|oblique/.test(e.fontStyle))continue;const h=(u("font-weight")||"400").replace("normal","400").replace("bold","700").split(" ").map(Number),p=Number(e.fontWeight);if(h.length>1?p<h[0]||p>h[1]:p!==h[0])continue;const m=u("unicode-range").split(",").flatMap(f=>/U\+([\da-f]+)(?:-([\da-f]+))?/i.exec(f)?.slice(1).map(y=>y&&parseInt(y,16))??[]);if(m.length&&!n.some(f=>m.some((y,w)=>w%2===0&&f>=y&&f<=(m[w+1]??y))))continue;const v=/url\((["']?)(.*?)\1\)/.exec(u("src"))?.[2],g=v&&(v.startsWith("data:")?v:Na(new URL(v,l).href));g&&a.push(`@font-face{font-family:${u("font-family")};font-style:${u("font-style")||"normal"};font-weight:${u("font-weight")||"400"};src:url(${g})}`)}};for(const o of fe.doc.styleSheets)try{s(o.cssRules,o.href??fe.doc.baseURI)}catch{}return a}function Gu(r){if(!Xa.has(r)){const e=Na(r);if(!e)return null;const t=new TextDecoder().decode(Uint8Array.from(atob(e.split(",")[1]),i=>i.charCodeAt(0)));Xa.set(r,new DOMParser().parseFromString(t,"image/svg+xml"))}return Xa.get(r)}const Xa=new Map;function Sl(r,e){const t=r.cloneNode(!0),i=[r,...r.querySelectorAll("*")],n=[t,...t.querySelectorAll("*")];i.forEach((d,u)=>{const h=fe.win.getComputedStyle(d),p=d.closest("defs,symbol")&&d.parentElement?fe.win.getComputedStyle(d.parentElement):null,m=u>0&&h.display==="none"?[]:zu;n[u].removeAttribute("class"),n[u].setAttribute("style",m.map(v=>[v,h.getPropertyValue(v)]).filter(([v,g])=>g&&!(p&&/^(fill|stroke)/.test(v)&&p.getPropertyValue(v)===g&&!d.hasAttribute(v))&&Hu[v]!==g&&!(u===0&&/^(transform|opacity|display|visibility|mix|clip|filter)/.test(v))&&!(v.startsWith("transform-")&&h.transform==="none")&&!(/^(font|text|letter|dominant)/.test(v)&&!/^t(ext|span)$/i.test(d.tagName))&&!(v.startsWith("stop")&&d.tagName!=="stop")).map(([v,g])=>`${v}:${g.replace(/url\("[^"#]*#/g,'url("#')}`).join(";"))}),i.forEach((d,u)=>{if(!/^(animate|animateTransform|animateMotion|set)$/.test(d.tagName))return;const h=d.parentElement,p=d.getAttribute("attributeName")??"",m=h?.[p]?.animVal,v=n[i.indexOf(h)];m&&typeof m.value=="number"&&v?.setAttribute(p,String(m.value)),n[u].remove()});const a=document.createElementNS("http://www.w3.org/2000/svg","defs"),s=new Set,o=d=>{for(const u of d.querySelectorAll("use")){const[h,p]=(u.getAttribute("href")??u.getAttribute("xlink:href")??"").split("#");if(!p)continue;const m=h?Gu(new URL(h,fe.doc.baseURI).href):null;if(h&&u.setAttribute("href",`#${p}`),s.has(p)||t.querySelector(`[id="${CSS.escape(p)}"]`))continue;const v=(h&&new URL(h,fe.doc.baseURI).pathname!==fe.doc.location.pathname?m:fe.doc)?.getElementById(p);if(!v)continue;s.add(p);const g=v.cloneNode(!0);a.append(g),o(g)}};o(t);for(const d of t.querySelectorAll("image")){const u=d.getAttribute("href")??d.getAttribute("xlink:href")??"";if(!u||u.startsWith("data:"))continue;const h=Na(new URL(u,fe.doc.baseURI).href);h&&d.setAttribute("href",h)}a.childNodes.length&&t.prepend(a);const l=[...r.querySelectorAll("text,tspan")].flatMap(d=>Vu(d));l.length&&t.prepend(Object.assign(document.createElementNS("http://www.w3.org/2000/svg","style"),{textContent:[...new Set(l)].join("")})),t.hasAttribute("viewBox")||t.setAttribute("viewBox",`0 0 ${e.w} ${e.h}`);const c=Math.max(1,Math.min(4,1600/Math.max(e.w,e.h)));return t.setAttribute("width",String(e.w*c)),t.setAttribute("height",String(e.h*c)),t.setAttribute("xmlns","http://www.w3.org/2000/svg"),t.style.color=fe.win.getComputedStyle(r).color,`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(t))}`}class ja{constructor(e,t){this.doc=e,this.win=e.defaultView,this.page=e.documentElement;const i=(t.scroller?e.querySelector(t.scroller):null)??this.find();this.inner=!!i&&i!==e.documentElement&&i!==e.body,this.root=this.inner?i:e.body}doc;root;inner;win;page;find(){const{page:e,doc:t,win:i}=this;if(e.scrollHeight>e.clientHeight+40)return null;let n=null;for(const a of t.body.querySelectorAll("*"))a.scrollHeight<a.clientHeight+200||a.clientHeight<i.innerHeight*.6||a.clientWidth<i.innerWidth*.5||/auto|scroll/.test(i.getComputedStyle(a).overflowY)&&(!n||a.scrollHeight>n.scrollHeight)&&(n=a);return n}get top(){return this.inner?this.root.scrollTop:this.win.scrollY}get width(){return this.page.clientWidth}get view(){return this.win.innerHeight}get height(){return this.inner?this.root.getBoundingClientRect().top+this.root.scrollHeight:Math.max(this.page.scrollHeight,200)}get most(){return Math.max(0,this.inner?this.root.scrollHeight-this.root.clientHeight:this.page.scrollHeight-this.win.innerHeight)}to(e){(this.inner?this.root:this.win).scrollTo({top:e,behavior:"instant"})}}async function wl(r,e){const t=[...r.images].filter(i=>i.loading==="lazy"&&!i.naturalWidth&&!(i.getAttribute("width")&&i.getAttribute("height"))&&i.getClientRects().length);if(t.length){for(const i of t)i.loading="eager";await Promise.race([Promise.all(t.map(i=>i.decode().catch(()=>{}))),dr(e)])}}const dr=r=>new Promise(e=>setTimeout(e,r));function Wu(r,e){const{innerWidth:t,innerHeight:i}=r.defaultView;let n=0;for(const a of(e&&r.querySelector(e)||r.body).querySelectorAll("*")){const s=a.scrollHeight-a.clientHeight;s<=n||a.clientWidth<t*.4||a.clientHeight<i*.3||/auto|scroll/.test(r.defaultView.getComputedStyle(a).overflowY)&&(n=s)}return n}class Xu{constructor(e,t){this.settings=e,this.host=t}settings;host;missing=[];joined=[];ready=null;open(){return this.ready??=this.load()}async load(){const{pages:e=[],dark:t,width:i,picture:n}=this.settings,a=await Promise.all(e.map(async s=>{const{at:o,name:l,open:c,settings:d={}}=typeof s=="string"?{at:s}:s,u=document.createElement("iframe");u.setAttribute("scrolling","no"),u.setAttribute("aria-hidden","true"),u.tabIndex=-1,u.dataset.curved3dPage="",u.style.cssText=`position:fixed;left:0;top:0;border:0;visibility:hidden;pointer-events:none;z-index:-1;width:${document.documentElement.clientWidth}px;height:${window.innerHeight}px`;const h=new Promise(v=>u.addEventListener("load",v,{once:!0}));u.src=o,this.host.append(u),await Promise.race([h,dr(9e3)]);const p=u.contentDocument;if(!p?.body?.childElementCount)return this.missing.push(o),u.remove(),null;if(await Promise.race([p.fonts.ready,dr(1500)]),await Promise.all([dr(350),wl(p,2500)]),c){const v=p.querySelector(c);v?v.click():this.missing.push(`${o} ${c}`),await dr(1400)}let m=0;for(let v=0;v<3;v++){const g=Wu(p,d.content);if(g<8||m>6e3)break;m+=g,u.style.height=`${window.innerHeight+m}px`,await dr(500)}return{frame:u,more:m,name:l??(p.querySelector("h1")?.textContent?.trim()||p.title),settings:{dark:t,width:i,picture:n,...d}}}));this.joined=a.filter(s=>s!==null)}resize(){for(const{frame:e,more:t}of this.joined)e.style.width=`${document.documentElement.clientWidth}px`,e.style.height=`${window.innerHeight+t}px`}read(e,t){const{settings:i,joined:n}=this,a=[{doc:document,scroller:e,settings:i,first:!0,last:!n.length,name:i.name}];return n.forEach(({frame:s,name:o,settings:l},c)=>{const d=s.contentDocument;a.push({doc:d,scroller:new ja(d,l),settings:l,first:!1,last:c===n.length-1,name:o})}),Pu(a,t)}close(){for(const{frame:e}of this.joined)e.remove();this.joined=[],this.ready=null}}const bl=33,ju=300,Tl=4,qa=8,qu=24e6,Ya=()=>window.ImageDecoder;class Yu{canvas=document.createElement("canvas");decoder=null;count=0;at=0;due=0;busy=!1;fresh=!1;dead=!1;constructor(e){this.busy=!0,this.load(e).catch(()=>this.dead=!0)}async load(e){const t=await fetch(e,{mode:"cors",credentials:"omit"}),i=t.ok?await t.arrayBuffer():null;if(!i||i.byteLength>qu)throw new Error;const n=this.decoder=new(Ya())({data:i,type:"image/gif"});if(await Promise.all([n.tracks.ready,n.completed]),this.count=n.tracks.selectedTrack?.frameCount??1,this.count<2)throw new Error;this.at=Math.floor((this.count-1)*.6),this.busy=!1}turn(e){!this.busy&&e>=this.due&&(this.busy=!0,this.decoder.decode({frameIndex:this.at}).then(({image:i})=>{const{canvas:n}=this;n.width!==i.displayWidth&&([n.width,n.height]=[i.displayWidth,i.displayHeight]);const a=n.getContext("2d");a.clearRect(0,0,n.width,n.height),a.drawImage(i,0,0);const s=(i.duration??0)/1e3;this.due=performance.now()+(s>10?s:100)-8,i.close(),this.at=(this.at+1)%this.count,this.fresh=!0,this.busy=!1}).catch(()=>this.dead=!0));const{fresh:t}=this;return this.fresh=!1,t}}class $u{constructor(e){this.pictures=e}pictures;reels=new Map;asked=!1;moves(e){return e.kind!=="image"||e.blend||e.w<24||e.h<24||e.alpha<.05?!1:e.live?!0:/^https?:.*\.gif($|[?#])/i.test(e.src)&&!!Ya()&&!!this.pictures.get(e.src)&&!this.reels.get(e.src)?.dead}solid(e){return e.live?e.live.tagName==="VIDEO":!this.pictures.seeThrough(e.src)}fine(e){const t=e.live?{w:e.live.videoWidth||e.live.width,h:e.live.videoHeight||e.live.height}:{w:this.pictures.get(e.src)?.naturalWidth??0,h:this.pictures.get(e.src)?.naturalHeight??0};return t.w&&t.h?Math.max(t.w/e.w,t.h/e.h):1}update(e,t){const i=performance.now(),n=[];for(const a of e.filter(s=>s.next<=t).sort((s,o)=>s.next-o.next)){if(performance.now()-i>Tl)break;const{op:s}=a;if(!s.live){let l=this.reels.get(s.src);l||this.reels.set(s.src,l=new Yu(s.src)),l.dead?a.next=1/0:l.turn(t)&&(a.time=t,a.paint({...s,src:"",live:l.canvas}),a.next=t+a.cost*qa);continue}if(s.live.tagName==="CANVAS"){n.push(a);continue}const o=s.live;a.next=t+Math.max(bl,a.cost*qa),!(o.readyState<2||a.ready&&o.currentTime===a.time)&&(a.time=o.currentTime,a.paint(s))}!n.length||this.asked||(this.asked=!0,setTimeout(()=>requestAnimationFrame(()=>{this.asked=!1;const a=performance.now();for(const s of n){if(performance.now()-a>Tl)break;const o=performance.now(),l=su(s.op.live,!s.ready);s.rest=l?0:s.rest+1,s.next=o+(s.rest>6?ju:Math.max(bl,s.cost*qa)),l&&s.paint(s.op)}})))}}async function $a(r,e){const t=new Image;e&&(t.crossOrigin="anonymous"),t.src=r;try{await t.decode()}catch{if(!t.complete||!t.naturalWidth)return null}return t}async function Zu(r){try{const e=await fetch(r,{mode:"cors",credentials:"omit",cache:"reload"});return e.ok?await $a(URL.createObjectURL(await e.blob()),!1):null}catch{return null}}async function Ju(r){const e=Ya();if(!e)return null;try{const t=await fetch(r,{mode:"cors",credentials:"omit"});if(!t.ok)return null;const i=new e({data:await t.arrayBuffer(),type:t.headers.get("content-type")?.split(";")[0]??"image/gif"});await Promise.all([i.tracks.ready,i.completed]);const n=i.tracks.selectedTrack?.frameCount??1,{image:a}=await i.decode({frameIndex:Math.floor((n-1)*.6)}),s=Object.assign(document.createElement("canvas"),{width:a.displayWidth,height:a.displayHeight});s.getContext("2d").drawImage(a,0,0),a.close(),i.close();const o=await new Promise(l=>s.toBlob(l));return o&&await $a(URL.createObjectURL(o),!1)}catch{return null}}class Ku{blocked=new Set;found=new Map;clear=new Map;coming=new Map;async load(e,t,i){const n=ou(e.map(l=>l.kind==="image"?l.live:void 0),i),a=new Set;for(const l of e){l.kind==="image"&&l.src&&!this.found.has(l.src)&&a.add(l.src);for(const c of l.masks??[])c.src&&!this.found.has(c.src)&&a.add(c.src)}if(!a.size)return void await n;let s=!0;const o=Promise.all([...a].map(l=>{let c=this.coming.get(l);return c||this.coming.set(l,c=this.fetch(l)),c.then(()=>{s||i(l)})}));await Promise.race([o,new Promise(l=>setTimeout(l,t))]),s=!1,await n}async fetch(e){const t=/^https?:/.test(e)&&new URL(e).origin!==location.origin,i=(/\.gif($|[?#&])/i.test(e)?await Ju(e):null)??await $a(e,t)??(t?await Zu(e):null);i&&await sd(e,i)&&Ll.add(i),this.found.set(e,i),i||this.blocked.add(e.slice(0,160))}known(e){return this.found.has(e)}get(e){return this.found.get(e)??null}has(e){return this.found.has(e)}ground(e){return this.seeThrough(e),this.grounds.get(e)??null}grounds=new Map;films=new WeakMap;filmGround(e){const t=this.films.get(e);if(t!==void 0)return t;if(e.readyState<2)return null;const i=Object.assign(document.createElement("canvas"),{width:24,height:24}).getContext("2d",{willReadFrequently:!0});let n=null;try{i.drawImage(e,0,0,24,24);const[a,...s]=[[1,1],[22,1],[1,22],[22,22]].map(([o,l])=>[...i.getImageData(o,l,1,1).data]);s.every(o=>o.every((l,c)=>Math.abs(l-a[c])<8))&&(n=[a[0]/255,a[1]/255,a[2]/255])}catch{}return this.films.set(e,n),n}seeThrough(e){const t=this.clear.get(e);if(t!==void 0)return t;const i=this.found.get(e);if(!i)return/\.svg([?#]|$)/.test(e);const n=24,a=document.createElement("canvas");a.width=a.height=n;const s=a.getContext("2d",{willReadFrequently:!0});let o=!1;try{s.drawImage(i,0,0,n,n);const{data:l}=s.getImageData(0,0,n,n),c=(u,h)=>l[(h*n+u)*4+3]<128,d=[0,n-1].flatMap(u=>[0,n-1].map(h=>[...l.slice((u*n+h)*4,(u*n+h)*4+4)]));d.every(u=>u[3]>250&&u.every((h,p)=>Math.abs(h-d[0][p])<5))&&this.grounds.set(e,[d[0][0]/255,d[0][1]/255,d[0][2]/255]),o=[c(1,1),c(n-2,1),c(1,n-2),c(n-2,n-2)].filter(Boolean).length>=2}catch{this.found.set(e,null),this.blocked.add(e.slice(0,160))}return this.clear.set(e,o),o}}const Za=r=>{const e=/blur\(([\d.]+)px\)/.exec(r.filter),t=e?Number(e[1])*3:0,i=r.turn?Math.max(r.w,r.h):0;return t+i+(r.kind==="shadow"?r.blur*1.5+Math.abs(r.spread)+Math.max(Math.abs(r.dx),Math.abs(r.dy)):0)},Vr=(r,e)=>{const t=Za(r);return r.x-t>e.x+e.w||r.x+r.w+t<e.x||r.y-t>e.y+e.h||r.y+r.h+t<e.y?!1:!r.clips.some(i=>!i.turn&&(i.x>e.x+e.w||i.x+i.w<e.x||i.y>e.y+e.h||i.y+i.h<e.y||r.x-t>=i.x+i.w||r.x+r.w+t<=i.x||r.y-t>=i.y+i.h||r.y+r.h+t<=i.y))};function Ja(r,e,t,i,n,a){r.width=Math.round(e.w*t),r.height=Math.round(e.h*t);const s=r.getContext("2d",{alpha:!1});s.fillStyle=n,s.fillRect(0,0,r.width,r.height),s.setTransform(r.width/e.w,0,0,r.height/e.h,0,0),s.translate(-e.x,-e.y),Gr(s);for(const o of i)Vr(o,e)&&Yi(s,o,t,a)}function Gr(r){r.imageSmoothingQuality="high",r.textBaseline="alphabetic"}function Qu(r,e,t,i){const n=r.getTransform(),a=Za(e)+1,[s,o]=[Math.max(0,Math.floor(n.a*(e.x-a)+n.e)),Math.max(0,Math.floor(n.d*(e.y-a)+n.f))],l=Math.min(r.canvas.width,Math.ceil(n.a*(e.x+e.w+a)+n.e))-s,c=Math.min(r.canvas.height,Math.ceil(n.d*(e.y+e.h+a)+n.f))-o;if(l<=0||c<=0)return;const d=()=>{const h=Object.assign(document.createElement("canvas"),{width:l,height:c}).getContext("2d");return Gr(h),h.setTransform(n.a,0,0,n.d,n.e-s,n.f-o),h},u=d();Yi(u,{...e,masks:void 0,blend:""},t,i);for(const h of e.masks){const p=d();h.turn&&El(p,h,h.turn),p.beginPath(),zt(p,h,h.r);const{hole:m}=h;if(m){const v={x:h.x+m.l,y:h.y+m.t,w:h.w-m.l-m.r,h:h.h-m.t-m.b};zt(p,v,h.r.map(g=>Math.max(0,g-m.t))),p.fill("evenodd")}else{p.clip();const v=h.src?i.get(h.src):null;if(h.src&&!v)return;try{Ka(p,h,v?Cl(v,h):null,h.fit,t,(g,f)=>v?g.drawImage(v,f.x,f.y,f.w,f.h):Rl(g,h.paint,f,f))}catch{continue}}u.setTransform(1,0,0,1,0,0),u.globalCompositeOperation="destination-in",u.drawImage(p.canvas,0,0)}r.save(),r.setTransform(1,0,0,1,0,0),e.blend&&(r.globalCompositeOperation=e.blend),r.drawImage(u.canvas,s,o),r.restore()}function Yi(r,e,t,i){if(e.masks?.length)return Qu(r,e,t,i);r.save();try{for(const n of e.clips){const a=Za(e);!n.path&&!n.turn&&n.r.every(s=>!s)&&e.x-a>=n.x-.5&&e.y-a>=n.y-.5&&e.x+e.w+a<=n.x+n.w+.5&&e.y+e.h+a<=n.y+n.h+.5||r.clip(ed(n))}r.globalAlpha=e.alpha,e.blend&&(r.globalCompositeOperation=e.blend),e.filter&&"filter"in r&&(r.filter=e.filter.replace(/(-?[\d.]+)px/g,(n,a)=>`${Number(a)*t}px`)),e.turn&&El(r,e,e.turn),ad(r,e,t,i)}catch{}r.restore()}function El(r,e,[t,i,n,a]){const[s,o]=[e.x+e.w/2,e.y+e.h/2];r.transform(t,i,n,a,s-t*s-n*o,o-i*s-a*o)}function zt(r,{x:e,y:t,w:i,h:n},a){a.every(s=>s<=0)?r.rect(e,t,i,n):r.roundRect(e,t,Math.max(0,i),Math.max(0,n),a.map(s=>Math.max(0,s)))}function ed(r){const e=new Path2D;if(r.path?td(e,r):zt(e,r,r.r),!r.turn)return e;const[t,i,n,a]=r.turn,[s,o]=[r.x+r.w/2,r.y+r.h/2],l=new Path2D;return l.addPath(e,new DOMMatrix([t,i,n,a,s-t*s-n*o,o-i*s-a*o])),l}const St=(r,e)=>{let t=0,i=!1;for(const[,n,a,s]of r.matchAll(/([+-]\s+|)(-?[\d.]+(?:e-?\d+)?)(px|%|)/g)){const o=s==="%"?Number(a)/100*e:Number(a);t+=n.startsWith("-")?-o:o,i=!0}return i?t:e/2};function td(r,e){const[,t,i]=/^(\w+)\((.*)\)/s.exec(e.path)??[];if(t==="polygon")$t(i.replace(/^(nonzero|evenodd)\s*,/,"")).forEach((n,a)=>{const[s,o]=si(n),l=[e.x+St(s,e.w),e.y+St(o,e.h)];a?r.lineTo(...l):r.moveTo(...l)}),r.closePath();else if(t==="circle"||t==="ellipse"){const[n,a="50% 50%"]=i.split(/\s*at\s*/),[s,o="50%"]=si(a),[l,c]=[e.x+St(s,e.w),e.y+St(o,e.h)],[d,u=d]=si(n),h=Math.min(l-e.x,e.x+e.w-l,c-e.y,e.y+e.h-c),p=(v,g)=>!v||/closest|farthest/.test(v)?h:St(v,g),m=t==="circle"?Math.hypot(e.w,e.h)/Math.SQRT2:0;r.ellipse(l,c,p(d,m||e.w),p(u,m||e.h),0,0,Math.PI*2)}else if(t==="inset"){const[n,a]=i.split(/\s*round\s*/),[s,o=s,l=s,c=o]=si(n),d={x:e.x+St(c,e.w),y:e.y+St(s,e.h),w:0,h:0};d.w=e.x+e.w-St(o,e.w)-d.x,d.h=e.y+e.h-St(l,e.h)-d.y;const u=a?Math.min(St(si(a)[0],Math.min(e.w,e.h)),d.w/2,d.h/2):0;zt(r,d,[u,u,u,u])}else t==="path"?r.addPath(new Path2D(/["'](.*)["']/s.exec(i)?.[1]??""),new DOMMatrix([1,0,0,1,e.x,e.y])):r.rect(e.x,e.y,e.w,e.h)}function si(r){const e=[];let t=0,i="";for(const n of r.trim())n==="("&&t++,n===")"&&t--,/\s/.test(n)&&!t?(i&&e.push(i),i=""):i+=n;return i&&e.push(i),e}function id(r,e,t){let[i,n]=[r.w,r.h];const a=e&&e.h?e.w/e.h:0;if(t.size==="cover"||t.size==="contain"){if(a){const u=t.size==="cover"?Math.max(r.w/e.w,r.h/e.h):Math.min(r.w/e.w,r.h/e.h);[i,n]=[e.w*u,e.h*u]}}else{const[u,h="auto"]=si(t.size||"auto"),[p,m]=[u==="auto",h==="auto"];i=p?e?.w??r.w:St(u,r.w),n=m?e?.h??r.h:St(h,r.h),p&&!m&&a&&(i=n*a),m&&!p&&a&&(n=i/a)}const s=(u,h,p)=>{const m={left:"0%",top:"0%",center:"50%",right:"100%",bottom:"100%"}[u]??u;let v=0;for(const[,g,f,y]of m.matchAll(/([+-]\s+|)(-?[\d.]+(?:e-?\d+)?)(px|%|)/g)){const w=y==="%"?Number(f)/100*(h-p):Number(f);v+=g.startsWith("-")?-w:w}return v},[o,l="center"]=si(t.position||"0% 0%"),[c,d=c]=t.repeat==="repeat-x"?["repeat","no-repeat"]:t.repeat==="repeat-y"?["no-repeat","repeat"]:t.repeat.split(" ");return{x:r.x+s(o,r.w,i),y:r.y+s(l,r.h,n),w:i,h:n,rx:c!=="no-repeat",ry:d!=="no-repeat"}}function Ka(r,e,t,i,n,a){const s=id(e,t,i);if(s.w<.5||s.h<.5)return;if(s.x<=e.x+.5&&s.y<=e.y+.5&&s.x+s.w>=e.x+e.w-.5&&s.y+s.h>=e.y+e.h-.5||!s.rx&&!s.ry)return a(r,s);const o=document.createElement("canvas");o.width=Math.max(1,Math.min(4096,Math.round(s.w*n))),o.height=Math.max(1,Math.min(4096,Math.round(s.h*n)));const l=o.getContext("2d");Gr(l),l.scale(o.width/s.w,o.height/s.h),a(l,{x:0,y:0,w:s.w,h:s.h});const c=r.createPattern(o,s.rx&&s.ry?"repeat":s.rx?"repeat-x":"repeat-y");c.setTransform(new DOMMatrix([s.w/o.width,0,0,s.h/o.height,s.x,s.y])),r.fillStyle=c,r.fillRect(e.x,e.y,e.w,e.h)}function Al(r,e,{x:t,y:i,w:n,h:a}){const[,s,o,l]=/^(repeating-)?(linear|radial|conic)-gradient\((.*)\)$/s.exec(e)??[];if(!o)return e;const c=$t(l),d=/^(rgba?|hsla?|hwb|lab|lch|oklab|oklch|color|color-mix)\(|^#|^transparent|^[a-z]+(\s|$)(?!at|in)/i;let u="";(/^(to |from |at |in |circle|ellipse|closest|farthest|[-\d.]+(deg|turn|rad|px|%))/.test(c[0])||!d.test(c[0]))&&(u=c.shift()),u=u.replace(/\s*\bin (srgb|srgb-linear|oklab|oklch|lab|lch|hsl|hwb|display-p3|xyz\S*)( (shorter|longer|increasing|decreasing) hue)?/,"").trim();let h,p;if(o==="linear"){let w=Math.PI;const _=/(-?[\d.]+)(deg|turn|rad)/.exec(u);if(_)w=Number(_[1])*{deg:Math.PI/180,turn:Math.PI*2,rad:1}[_[2]];else if(u.startsWith("to ")){const[A,C,P,I]=["right","left","top","bottom"].map(K=>u.includes(K)),H=A||C,F=P||I,V=H&&F?Math.atan2(a,n):0;H&&F?w=P?A?V:-V:A?Math.PI-V:Math.PI+V:w=A?Math.PI/2:C?-Math.PI/2:P?0:Math.PI}const[S,b]=[Math.sin(w),-Math.cos(w)];p=Math.abs(n*S)+Math.abs(a*b)||1;const[R,x]=[t+n/2,i+a/2];h=A=>r.createLinearGradient(R-S*p/2,x-b*p/2,R+S*p*(A-.5),x+b*p*(A-.5))}else{const[w,_="50% 50%"]=u.replace(/^from [^ ]+\s*/,"").split(/\s*\bat\s+/),S=C=>({left:"0%",top:"0%",center:"50%",right:"100%",bottom:"100%"})[C]??C,[b,R="50%"]=si(_).map(S),[x,A]=[t+St(b,n),i+St(R,a)];if(o==="conic"){const C=/from (-?[\d.]+)(deg|turn|rad)/.exec(u),P=C?Number(C[1])*{deg:Math.PI/180,turn:Math.PI*2,rad:1}[C[2]]:0;p=360,h=()=>r.createConicGradient(P-Math.PI/2,x,A)}else{const[C,P,I,H]=[x-t,t+n-x,A-i,i+a-A].map(Math.abs),F=/circle/.test(w)||/^[\d.]+px$/.test(w.trim())&&!/ellipse/.test(w);let[V,K]=[0,0];const E=w.includes("closest")?Math.min:Math.max;if(/side/.test(w))[V,K]=F?[E(C,P,I,H),E(C,P,I,H)]:[E(C,P),E(I,H)];else if(/\d/.test(w)){const[D,U=D]=si(w.replace(/circle|ellipse/,""));[V,K]=[St(D,n),St(U,F?n:a)]}else{const[D,U]=[E(C,P),E(I,H)];[V,K]=F?[Math.hypot(D,U),Math.hypot(D,U)]:[D*Math.SQRT2,U*Math.SQRT2]}p=V||1;const N=K/(V||1);h=D=>Object.assign(r.createRadialGradient(x,A,0,x,A,Math.max(.01,p*D)),{squash:{cy:A,by:N}})}}const m=[];for(const w of c){const _=si(w),S=_.filter(R=>/^(-?[\d.]+(px|%|deg|turn|rad)|calc\(.*\)|0)$/.test(R)).map(R=>{const x=/(-?[\d.]+)(turn|rad)/.exec(R);return x?Number(x[1])*(x[2]==="turn"?1:1/(Math.PI*2)):St(R.replace("deg","px"),p)/p}),b=_.find(R=>!/^(-?[\d.]+(px|%|deg|turn|rad)|calc\(.*\)|0)$/.test(R));if(b){S.length||m.push({color:b,at:null});for(const R of S)m.push({color:b,at:R})}}if(!m.length)return"transparent";m[0].at??=0,m[m.length-1].at??=1;let v=-1/0;for(const w of m)w.at!==null&&(v=w.at=Math.max(w.at,v));for(let w=1;w<m.length;w++){if(m[w].at!==null)continue;let _=w;for(;m[_].at===null;)_++;const[S,b]=[m[w-1].at,m[_].at];for(let R=w;R<_;R++)m[R].at=S+(b-S)*(R-w+1)/(_-w+1)}let g=m;if(s){const w=g[g.length-1].at-g[0].at;if(w>5e-4){const _=g;g=[];for(let S=Math.floor(-_[0].at/w)-1;S*w<=1+w&&g.length<3e3;S++)for(const b of _)g.push({color:b.color,at:b.at+S*w});g=g.filter((S,b)=>(g[b+1]?.at??1)>=0&&(g[b-1]?.at??0)<=1)}}const f=o==="conic"?1:Math.max(1,g[g.length-1].at),y=h(f);return g.forEach((w,_)=>{let{color:S}=w;if(nt(S)){const b=g[_-1]&&!nt(g[_-1].color)?g[_-1]:g.slice(_+1).find(R=>!nt(R.color));S=b?rd(b.color):"rgba(0,0,0,0)"}y.addColorStop(Math.min(1,Math.max(0,w.at/f)),S)}),y}const rd=r=>{const e=/^rgba?\(([\d.]+)[, ]+([\d.]+)[, ]+([\d.]+)/.exec(r);return e?`rgba(${e[1]},${e[2]},${e[3]},0)`:`rgb(from ${r} r g b / 0)`};function Rl(r,e,t,i){const n=Al(r,e,t),a=n.squash;if(r.fillStyle=n,!a||Math.abs(a.by-1)<.001)return r.fillRect(i.x,i.y,i.w,i.h);const{cy:s,by:o}=a;o<5e-4||(r.save(),r.beginPath(),r.rect(i.x,i.y,i.w,i.h),r.clip(),r.transform(1,0,0,o,0,s-o*s),r.fillRect(i.x,s+(i.y-s)/o,i.w,i.h/o),r.restore())}function nd(r,e){if(r.turn||r.kind!=="fill"&&r.kind!=="image"||r.w<24||r.h<24||r.r.some(a=>a>0))return r;const t=a=>Math.round(a*e)/e,[i,n]=[t(r.x),t(r.y)];return{...r,x:i,y:n,w:t(r.x+r.w)-i,h:t(r.y+r.h)-n}}function ad(r,e,t,i){const n=nd(e,t),{x:a,y:s,w:o,h:l}=n;switch(n.kind){case"fill":return n.paint.includes("gradient(")?(r.beginPath(),zt(r,n,n.r),r.clip(),Ka(r,n,null,n.fit??{size:"auto",position:"0 0",repeat:"repeat"},t,(c,d)=>Rl(c,n.paint,d,d))):(r.fillStyle=n.paint,r.beginPath(),zt(r,n,n.r),r.fill());case"shadow":{const{spread:c,inset:d}=n,u=n.blur*2+Math.abs(n.dx)+Math.abs(n.dy)+Math.abs(c)+40,h=Math.ceil(n.w+u*4);r.shadowColor=n.color,r.shadowBlur=n.blur*t;const p=r.getTransform();r.shadowOffsetX=p.a*(n.dx+h)+p.c*n.dy,r.shadowOffsetY=p.b*(n.dx+h)+p.d*n.dy,r.fillStyle="#000";const m=new Path2D,v=x=>n.blur?x:Math.round(x*t)/t,[g,f]=[v(n.x),v(n.y)],[y,w]=[v(n.x+n.w)-g,v(n.y+n.h)-f];zt(m,{x:g,y:f,w:y,h:w},n.r);const _=new Path2D,S=d?-c:c,b={x:g-S-h,y:f-S,w:y+S*2,h:w+S*2};if(b.w<=0||b.h<=0)return;const R=n.r.map(x=>x>0?Math.max(0,x+S):0);return d?(r.clip(m),_.rect(b.x-u,b.y-u,b.w+u*2,b.h+u*2),zt(_,b,R),r.fill(_,"evenodd")):(m.rect(g-u,f-u,y+u*2,w+u*2),r.clip(m,"evenodd"),zt(_,b,R),r.fill(_))}case"ring":{const c=new Path2D;zt(c,n,n.r);const d=n.width;return o>d*2&&l>d*2&&zt(c,{x:a+d,y:s+d,w:o-d*2,h:l-d*2},n.r.map(u=>Math.max(0,u-d))),r.fillStyle=n.color,r.fill(c,"evenodd")}case"sides":{const[c,d,u,h]=n.sides.map(g=>g.width),[p,m]=[a+o,s+l],v=[[[a,s],[p,s],[p-d,s+c],[a+h,s+c]],[[p,s],[p,m],[p-d,m-u],[p-d,s+c]],[[p,m],[a,m],[a+h,m-u],[p-d,m-u]],[[a,m],[a,s],[a+h,s+c],[a+h,m-u]]];n.sides.forEach((g,f)=>{if(g.width){if(g.style==="dashed"||g.style==="dotted"){const y=g.width/2,w=[[a,s+y,p,s+y],[p-y,s,p-y,m],[a,m-y,p,m-y],[a+y,s,a+y,m]][f];return r.strokeStyle=g.color,r.lineWidth=g.width,r.lineCap=g.style==="dotted"&&g.width>1.5?"round":"butt",r.setLineDash(g.style==="dotted"?g.width>1.5?[.01,g.width*2]:[g.width,g.width]:[Math.max(3,g.width*2),Math.max(3,g.width*2)]),r.beginPath(),r.moveTo(w[0],w[1]),r.lineTo(w[2],w[3]),r.stroke()}r.fillStyle=g.color,r.beginPath(),v[f].forEach(([y,w],_)=>_?r.lineTo(y,w):r.moveTo(y,w)),r.fill()}});return}case"image":{const c=n.live?iu(n.live):i.get(n.src);if(!c||n.live&&!Dl(n.live))return;r.beginPath(),zt(r,n,n.r),r.clip();const d=n.live?{w:n.live.videoWidth||n.live.width,h:n.live.videoHeight||n.live.height}:Cl(c,n);return Ka(r,n,d,n.fit,t,(u,h)=>u.drawImage(c,h.x,h.y,h.w,h.h))}case"text":{if(r.font=n.font,"letterSpacing"in r&&(r.letterSpacing=n.spacing),r.direction=n.rtl?"rtl":"ltr",r.textAlign="left",r.fillStyle=n.over?Al(r,n.paint,n.over):n.paint,n.stroke&&(r.strokeStyle=n.stroke.color,r.lineWidth=n.stroke.width,r.lineJoin="miter",r.miterLimit=4,r.strokeText(n.text,a,n.baseline)),"letterSpacing"in r||n.spacing==="0px")r.fillText(n.text,a,n.baseline);else{let c=a;for(const d of n.text)r.fillText(d,c,n.baseline),c+=r.measureText(d).width+parseFloat(n.spacing)}for(const c of n.lines)r.fillStyle=c.color,r.fillRect(a,c.y,c.w??o,c.h)}}}const Cl=(r,e)=>{const{naturalWidth:t,naturalHeight:i}=r;if(!t)return{w:e.w,h:e.h};const n=Ll.has(r)?Math.min(e.w/t,e.h/i):1;return{w:t*n,h:i*n}},Ll=new WeakSet;async function sd(r,e){if(e.naturalWidth!==300&&e.naturalHeight!==150||!/^data:image\/svg|\.svg([?#]|$)|^https?:(?!.*\.(png|jpe?g|webp|avif|gif)([?#]|$))/i.test(r))return!1;const[t,...i]=r.startsWith("data:")?r.split(","):[];let n=null;try{n=t?/;base64/i.test(t)?atob(i.join(",")):decodeURIComponent(i.join(",")):await fetch(r).then(s=>s.ok?s.text():null)}catch{n=t?i.join(","):null}const a=n&&/<svg\b(?:"[^"]*"|'[^']*'|[^>"'])*>/i.exec(n)?.[0];return!!a&&/\sviewBox\s*=/.test(a)&&!/\s(?:width|height)\s*=\s*["']?\s*[\d.]+(?!\s*[\d.]*%)/i.test(a)}const Pl=new WeakMap;function Dl(r){let e=Pl.get(r);if(e===void 0){const t=document.createElement("canvas");t.width=t.height=1;const i=t.getContext("2d",{willReadFrequently:!0});try{i.drawImage(r,0,0,1,1),i.getImageData(0,0,1,1),e=!0}catch{e=!1}(!("readyState"in r)||r.readyState>1)&&Pl.set(r,e)}return e}const Qa="186",od=0,Ul=1,ld=2,Ln=1,cd=2,Wr=3,$i=0,Ut=1,Ht=2,xi=0,Xr=1,Il=2,Nl=3,Fl=4,Pn=5,yi=100,hd=101,ud=102,dd=103,pd=104,fd=200,Zi=201,md=202,gd=203,Ol=204,Fi=205,vd=206,_d=207,xd=208,yd=209,Md=210,Sd=211,wd=212,bd=213,Td=214,es=0,ts=1,is=2,jr=3,rs=4,ns=5,as=6,ss=7,kl=0,Ed=1,Ad=2,oi=0,Bl=1,zl=2,Hl=3,Vl=4,Gl=5,Wl=6,Xl=7,jl=300,Ji=301,pr=302,os=303,ls=304,Dn=306,cs=1e3,Mi=1001,hs=1002,wt=1003,Rd=1004,Un=1005,xt=1006,us=1007,Si=1008,Vt=1009,ql=1010,Yl=1011,qr=1012,ds=1013,li=1014,ci=1015,hi=1016,ps=1017,fs=1018,Yr=1020,$l=35902,Zl=35899,Jl=1021,Kl=1022,Jt=1023,wi=1026,Ki=1027,Ql=1028,ms=1029,Qi=1030,gs=1031,vs=1033,In=33776,Nn=33777,Fn=33778,On=33779,_s=35840,xs=35841,ys=35842,Ms=35843,Ss=36196,ws=37492,bs=37496,Ts=37488,Es=37489,kn=37490,As=37491,Rs=37808,Cs=37809,Ls=37810,Ps=37811,Ds=37812,Us=37813,Is=37814,Ns=37815,Fs=37816,Os=37817,ks=37818,Bs=37819,zs=37820,Hs=37821,Vs=36492,Gs=36494,Ws=36495,Xs=36283,js=36284,Bn=36285,qs=36286,Cd=3200,ec=0,Ld=1,Oi="",Gt="srgb",$r="srgb-linear",zn="linear",Ze="srgb",Ys=7680,Pd=7682,Dd=514,Ud=519,Id=512,Nd=513,Fd=514,$s=515,Od=516,kd=517,Zs=518,Bd=519,zd=35044,Zr="300 es",ui=2e3,Hn=2001;function Hd(r){for(let e=r.length-1;e>=0;--e)if(r[e]>=65535)return!0;return!1}function Vn(r){return document.createElementNS("http://www.w3.org/1999/xhtml",r)}function Vd(){const r=Vn("canvas");return r.style.display="block",r}const tc={};function ic(...r){const e="THREE."+r.shift();console.log(e,...r)}function rc(r){const e=r[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=r[1];t&&t.isStackTrace?r[0]+=" "+t.getLocation():r[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return r}function Ne(...r){r=rc(r);const e="THREE."+r.shift();{const t=r[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...r)}}function qe(...r){r=rc(r);const e="THREE."+r.shift();{const t=r[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...r)}}function fr(...r){const e=r.join(" ");e in tc||(tc[e]=!0,Ne(...r))}function Gd(r,e,t){return new Promise(function(i,n){function a(){switch(r.clientWaitSync(e,r.SYNC_FLUSH_COMMANDS_BIT,0)){case r.WAIT_FAILED:n();break;case r.TIMEOUT_EXPIRED:setTimeout(a,t);break;default:i()}}setTimeout(a,t)})}const Wd={[es]:ts,[is]:as,[rs]:ss,[jr]:ns,[ts]:es,[as]:is,[ss]:rs,[ns]:jr};class er{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const n=i[e];if(n!==void 0){const a=n.indexOf(t);a!==-1&&n.splice(a,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const n=i.slice(0);for(let a=0,s=n.length;a<s;a++)n[a].call(this,e);e.target=null}}}const Et=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Js=Math.PI/180,Ks=180/Math.PI;function Jr(){const r=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Et[r&255]+Et[r>>8&255]+Et[r>>16&255]+Et[r>>24&255]+"-"+Et[e&255]+Et[e>>8&255]+"-"+Et[e>>16&15|64]+Et[e>>24&255]+"-"+Et[t&63|128]+Et[t>>8&255]+"-"+Et[t>>16&255]+Et[t>>24&255]+Et[i&255]+Et[i>>8&255]+Et[i>>16&255]+Et[i>>24&255]).toLowerCase()}function Ge(r,e,t){return Math.max(e,Math.min(t,r))}function Xd(r,e){return(r%e+e)%e}function Qs(r,e,t){return(1-t)*r+t*e}function Kr(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return r/4294967295;case Uint16Array:return r/65535;case Uint8Array:case Uint8ClampedArray:return r/255;case Int32Array:return Math.max(r/2147483647,-1);case Int16Array:return Math.max(r/32767,-1);case Int8Array:return Math.max(r/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function It(r,e){switch(e.constructor){case Float32Array:return r;case Uint32Array:return Math.round(r*4294967295);case Uint16Array:return Math.round(r*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(r*255);case Int32Array:return Math.round(r*2147483647);case Int16Array:return Math.round(r*32767);case Int8Array:return Math.round(r*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}class Ve{static{Ve.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,n=e.elements;return this.x=n[0]*t+n[3]*i+n[6],this.y=n[1]*t+n[4]*i+n[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ge(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ge(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),n=Math.sin(t),a=this.x-e.x,s=this.y-e.y;return this.x=a*i-s*n+e.x,this.y=a*n+s*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class mr{constructor(e=0,t=0,i=0,n=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=n}static slerpFlat(e,t,i,n,a,s,o){let l=i[n+0],c=i[n+1],d=i[n+2],u=i[n+3],h=a[s+0],p=a[s+1],m=a[s+2],v=a[s+3];if(u!==v||l!==h||c!==p||d!==m){let g=l*h+c*p+d*m+u*v;g<0&&(h=-h,p=-p,m=-m,v=-v,g=-g);let f=1-o;if(g<.9995){const y=Math.acos(g),w=Math.sin(y);f=Math.sin(f*y)/w,o=Math.sin(o*y)/w,l=l*f+h*o,c=c*f+p*o,d=d*f+m*o,u=u*f+v*o}else{l=l*f+h*o,c=c*f+p*o,d=d*f+m*o,u=u*f+v*o;const y=1/Math.sqrt(l*l+c*c+d*d+u*u);l*=y,c*=y,d*=y,u*=y}}e[t]=l,e[t+1]=c,e[t+2]=d,e[t+3]=u}static multiplyQuaternionsFlat(e,t,i,n,a,s){const o=i[n],l=i[n+1],c=i[n+2],d=i[n+3],u=a[s],h=a[s+1],p=a[s+2],m=a[s+3];return e[t]=o*m+d*u+l*p-c*h,e[t+1]=l*m+d*h+c*u-o*p,e[t+2]=c*m+d*p+o*h-l*u,e[t+3]=d*m-o*u-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,n){return this._x=e,this._y=t,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,n=e._y,a=e._z,s=e._order,o=Math.cos,l=Math.sin,c=o(i/2),d=o(n/2),u=o(a/2),h=l(i/2),p=l(n/2),m=l(a/2);switch(s){case"XYZ":this._x=h*d*u+c*p*m,this._y=c*p*u-h*d*m,this._z=c*d*m+h*p*u,this._w=c*d*u-h*p*m;break;case"YXZ":this._x=h*d*u+c*p*m,this._y=c*p*u-h*d*m,this._z=c*d*m-h*p*u,this._w=c*d*u+h*p*m;break;case"ZXY":this._x=h*d*u-c*p*m,this._y=c*p*u+h*d*m,this._z=c*d*m+h*p*u,this._w=c*d*u-h*p*m;break;case"ZYX":this._x=h*d*u-c*p*m,this._y=c*p*u+h*d*m,this._z=c*d*m-h*p*u,this._w=c*d*u+h*p*m;break;case"YZX":this._x=h*d*u+c*p*m,this._y=c*p*u+h*d*m,this._z=c*d*m-h*p*u,this._w=c*d*u-h*p*m;break;case"XZY":this._x=h*d*u-c*p*m,this._y=c*p*u-h*d*m,this._z=c*d*m+h*p*u,this._w=c*d*u+h*p*m;break;default:Ne("Quaternion: .setFromEuler() encountered an unknown order: "+s)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,n=Math.sin(i);return this._x=e.x*n,this._y=e.y*n,this._z=e.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],n=t[4],a=t[8],s=t[1],o=t[5],l=t[9],c=t[2],d=t[6],u=t[10],h=i+o+u;if(h>0){const p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(d-l)*p,this._y=(a-c)*p,this._z=(s-n)*p}else if(i>o&&i>u){const p=2*Math.sqrt(1+i-o-u);this._w=(d-l)/p,this._x=.25*p,this._y=(n+s)/p,this._z=(a+c)/p}else if(o>u){const p=2*Math.sqrt(1+o-i-u);this._w=(a-c)/p,this._x=(n+s)/p,this._y=.25*p,this._z=(l+d)/p}else{const p=2*Math.sqrt(1+u-i-o);this._w=(s-n)/p,this._x=(a+c)/p,this._y=(l+d)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ge(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const n=Math.min(1,t/i);return this.slerp(e,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,n=e._y,a=e._z,s=e._w,o=t._x,l=t._y,c=t._z,d=t._w;return this._x=i*d+s*o+n*c-a*l,this._y=n*d+s*l+a*o-i*c,this._z=a*d+s*c+i*l-n*o,this._w=s*d-i*o-n*l-a*c,this._onChangeCallback(),this}slerp(e,t){let i=e._x,n=e._y,a=e._z,s=e._w,o=this.dot(e);o<0&&(i=-i,n=-n,a=-a,s=-s,o=-o);let l=1-t;if(o<.9995){const c=Math.acos(o),d=Math.sin(c);l=Math.sin(l*c)/d,t=Math.sin(t*c)/d,this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+a*t,this._w=this._w*l+s*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+n*t,this._z=this._z*l+a*t,this._w=this._w*l+s*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(n*Math.sin(e),n*Math.cos(e),a*Math.sin(t),a*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class q{static{q.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(nc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(nc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,n=this.z,a=e.elements;return this.x=a[0]*t+a[3]*i+a[6]*n,this.y=a[1]*t+a[4]*i+a[7]*n,this.z=a[2]*t+a[5]*i+a[8]*n,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,a=e.elements,s=1/(a[3]*t+a[7]*i+a[11]*n+a[15]);return this.x=(a[0]*t+a[4]*i+a[8]*n+a[12])*s,this.y=(a[1]*t+a[5]*i+a[9]*n+a[13])*s,this.z=(a[2]*t+a[6]*i+a[10]*n+a[14])*s,this}applyQuaternion(e){const t=this.x,i=this.y,n=this.z,a=e.x,s=e.y,o=e.z,l=e.w,c=2*(s*n-o*i),d=2*(o*t-a*n),u=2*(a*i-s*t);return this.x=t+l*c+s*u-o*d,this.y=i+l*d+o*c-a*u,this.z=n+l*u+a*d-s*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,n=this.z,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*n,this.y=a[1]*t+a[5]*i+a[9]*n,this.z=a[2]*t+a[6]*i+a[10]*n,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this.z=Ge(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this.z=Ge(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ge(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,n=e.y,a=e.z,s=t.x,o=t.y,l=t.z;return this.x=n*l-a*o,this.y=a*s-i*l,this.z=i*o-n*s,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return eo.copy(this).projectOnVector(e),this.sub(eo)}reflect(e){return this.sub(eo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ge(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,n=this.z-e.z;return t*t+i*i+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const n=Math.sin(t)*e;return this.x=n*Math.sin(i),this.y=Math.cos(t)*e,this.z=n*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),n=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=n,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const eo=new q,nc=new mr;class ke{static{ke.prototype.isMatrix3=!0}constructor(e,t,i,n,a,s,o,l,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,n,a,s,o,l,c)}set(e,t,i,n,a,s,o,l,c){const d=this.elements;return d[0]=e,d[1]=n,d[2]=o,d[3]=t,d[4]=a,d[5]=l,d[6]=i,d[7]=s,d[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,a=this.elements,s=i[0],o=i[3],l=i[6],c=i[1],d=i[4],u=i[7],h=i[2],p=i[5],m=i[8],v=n[0],g=n[3],f=n[6],y=n[1],w=n[4],_=n[7],S=n[2],b=n[5],R=n[8];return a[0]=s*v+o*y+l*S,a[3]=s*g+o*w+l*b,a[6]=s*f+o*_+l*R,a[1]=c*v+d*y+u*S,a[4]=c*g+d*w+u*b,a[7]=c*f+d*_+u*R,a[2]=h*v+p*y+m*S,a[5]=h*g+p*w+m*b,a[8]=h*f+p*_+m*R,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],n=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],d=e[8];return t*s*d-t*o*c-i*a*d+i*o*l+n*a*c-n*s*l}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=d*s-o*c,h=o*l-d*a,p=c*a-s*l,m=t*u+i*h+n*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/m;return e[0]=u*v,e[1]=(n*c-d*i)*v,e[2]=(o*i-n*s)*v,e[3]=h*v,e[4]=(d*t-n*l)*v,e[5]=(n*a-o*t)*v,e[6]=p*v,e[7]=(i*l-c*t)*v,e[8]=(s*t-i*a)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,n,a,s,o){const l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*s+c*o)+s+e,-n*c,n*l,-n*(-c*s+l*o)+o+t,0,0,1),this}scale(e,t){return fr("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(to.makeScale(e,t)),this}rotate(e){return fr("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(to.makeRotation(-e)),this}translate(e,t){return fr("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(to.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<9;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const to=new ke,ac=new ke().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),sc=new ke().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function jd(){const r={enabled:!0,workingColorSpace:$r,spaces:{},convert:function(n,a,s){return this.enabled===!1||a===s||!a||!s||(this.spaces[a].transfer===Ze&&(n.r=bi(n.r),n.g=bi(n.g),n.b=bi(n.b)),this.spaces[a].primaries!==this.spaces[s].primaries&&(n.applyMatrix3(this.spaces[a].toXYZ),n.applyMatrix3(this.spaces[s].fromXYZ)),this.spaces[s].transfer===Ze&&(n.r=gr(n.r),n.g=gr(n.g),n.b=gr(n.b))),n},workingToColorSpace:function(n,a){return this.convert(n,this.workingColorSpace,a)},colorSpaceToWorking:function(n,a){return this.convert(n,a,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Oi?zn:this.spaces[n].transfer},getToneMappingMode:function(n){return this.spaces[n].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(n,a=this.workingColorSpace){return n.fromArray(this.spaces[a].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,a,s){return n.copy(this.spaces[a].toXYZ).multiply(this.spaces[s].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(n,a){return fr("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),r.workingToColorSpace(n,a)},toWorkingColorSpace:function(n,a){return fr("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),r.colorSpaceToWorking(n,a)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return r.define({[$r]:{primaries:e,whitePoint:i,transfer:zn,toXYZ:ac,fromXYZ:sc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Gt},outputColorSpaceConfig:{drawingBufferColorSpace:Gt}},[Gt]:{primaries:e,whitePoint:i,transfer:Ze,toXYZ:ac,fromXYZ:sc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Gt}}}),r}const We=jd();function bi(r){return r<.04045?r*.0773993808:Math.pow(r*.9478672986+.0521327014,2.4)}function gr(r){return r<.0031308?r*12.92:1.055*Math.pow(r,.41666)-.055}let vr;class qd{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{vr===void 0&&(vr=Vn("canvas")),vr.width=e.width,vr.height=e.height;const n=vr.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),i=vr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=Vn("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const n=i.getImageData(0,0,e.width,e.height),a=n.data;for(let s=0;s<a.length;s++)a[s]=bi(a[s]/255)*255;return i.putImageData(n,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(bi(t[i]/255)*255):t[i]=bi(t[i]);return{data:t,width:e.width,height:e.height}}else return Ne("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Yd=0;class io{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Jr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let a;if(Array.isArray(n)){a=[];for(let s=0,o=n.length;s<o;s++)n[s].isDataTexture?a.push(ro(n[s].image)):a.push(ro(n[s]))}else a=ro(n);i.url=a}return t||(e.images[this.uuid]=i),i}}function ro(r){return typeof HTMLImageElement<"u"&&r instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&r instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&r instanceof ImageBitmap?qd.getDataURL(r):r.data?{data:Array.from(r.data),width:r.width,height:r.height,type:r.data.constructor.name}:(Ne("Texture: Unable to serialize Texture."),{})}let $d=0;const no=new q;class Rt extends er{constructor(e=Rt.DEFAULT_IMAGE,t=Rt.DEFAULT_MAPPING,i=Mi,n=Mi,a=xt,s=Si,o=Jt,l=Vt,c=Rt.DEFAULT_ANISOTROPY,d=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$d++}),this.uuid=Jr(),this.name="",this.source=new io(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=a,this.minFilter=s,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Ve(0,0),this.repeat=new Ve(1,1),this.center=new Ve(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ke,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(no).x}get height(){return this.source.getSize(no).y}get depth(){return this.source.getSize(no).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){Ne(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const n=this[t];if(n===void 0){Ne(`Texture.setValues(): property '${t}' does not exist.`);continue}n&&i&&n.isVector2&&i.isVector2||n&&i&&n.isVector3&&i.isVector3||n&&i&&n.isMatrix3&&i.isMatrix3?n.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==jl)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case cs:e.x=e.x-Math.floor(e.x);break;case Mi:e.x=e.x<0?0:1;break;case hs:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case cs:e.y=e.y-Math.floor(e.y);break;case Mi:e.y=e.y<0?0:1;break;case hs:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Rt.DEFAULT_IMAGE=null,Rt.DEFAULT_MAPPING=jl,Rt.DEFAULT_ANISOTROPY=1;class et{static{et.prototype.isVector4=!0}constructor(e=0,t=0,i=0,n=1){this.x=e,this.y=t,this.z=i,this.w=n}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,n){return this.x=e,this.y=t,this.z=i,this.w=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,n=this.z,a=this.w,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*n+s[12]*a,this.y=s[1]*t+s[5]*i+s[9]*n+s[13]*a,this.z=s[2]*t+s[6]*i+s[10]*n+s[14]*a,this.w=s[3]*t+s[7]*i+s[11]*n+s[15]*a,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,n,a;const s=e.elements,o=s[0],l=s[4],c=s[8],d=s[1],u=s[5],h=s[9],p=s[2],m=s[6],v=s[10];if(Math.abs(l-d)<.01&&Math.abs(c-p)<.01&&Math.abs(h-m)<.01){if(Math.abs(l+d)<.1&&Math.abs(c+p)<.1&&Math.abs(h+m)<.1&&Math.abs(o+u+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const f=(o+1)/2,y=(u+1)/2,w=(v+1)/2,_=(l+d)/4,S=(c+p)/4,b=(h+m)/4;return f>y&&f>w?f<.01?(i=0,n=.707106781,a=.707106781):(i=Math.sqrt(f),n=_/i,a=S/i):y>w?y<.01?(i=.707106781,n=0,a=.707106781):(n=Math.sqrt(y),i=_/n,a=b/n):w<.01?(i=.707106781,n=.707106781,a=0):(a=Math.sqrt(w),i=S/a,n=b/a),this.set(i,n,a,t),this}let g=Math.sqrt((m-h)*(m-h)+(c-p)*(c-p)+(d-l)*(d-l));return Math.abs(g)<.001&&(g=1),this.x=(m-h)/g,this.y=(c-p)/g,this.z=(d-l)/g,this.w=Math.acos((o+u+v-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ge(this.x,e.x,t.x),this.y=Ge(this.y,e.y,t.y),this.z=Ge(this.z,e.z,t.z),this.w=Ge(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ge(this.x,e,t),this.y=Ge(this.y,e,t),this.z=Ge(this.z,e,t),this.w=Ge(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ge(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class Zd extends er{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new et(0,0,e,t),this.scissorTest=!1,this.viewport=new et(0,0,e,t),this.textures=[];const n={width:e,height:t,depth:i.depth},a=new Rt(n),s=i.count;for(let o=0;o<s;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let n=0,a=this.textures.length;n<a;n++)this.textures[n].image.width=e,this.textures[n].image.height=t,this.textures[n].image.depth=i,this.textures[n].isData3DTexture!==!0&&(this.textures[n].isArrayTexture=this.textures[n].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const n=Object.assign({},e.textures[t].image);this.textures[t].source=new io(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Kt extends Zd{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class oc extends Rt{constructor(e=null,t=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=wt,this.minFilter=wt,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Jd extends Rt{constructor(e=null,t=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:n},this.magFilter=wt,this.minFilter=wt,this.wrapR=Mi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class lt{static{lt.prototype.isMatrix4=!0}constructor(e,t,i,n,a,s,o,l,c,d,u,h,p,m,v,g){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,n,a,s,o,l,c,d,u,h,p,m,v,g)}set(e,t,i,n,a,s,o,l,c,d,u,h,p,m,v,g){const f=this.elements;return f[0]=e,f[4]=t,f[8]=i,f[12]=n,f[1]=a,f[5]=s,f[9]=o,f[13]=l,f[2]=c,f[6]=d,f[10]=u,f[14]=h,f[3]=p,f[7]=m,f[11]=v,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new lt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,n=1/_r.setFromMatrixColumn(e,0).length(),a=1/_r.setFromMatrixColumn(e,1).length(),s=1/_r.setFromMatrixColumn(e,2).length();return t[0]=i[0]*n,t[1]=i[1]*n,t[2]=i[2]*n,t[3]=0,t[4]=i[4]*a,t[5]=i[5]*a,t[6]=i[6]*a,t[7]=0,t[8]=i[8]*s,t[9]=i[9]*s,t[10]=i[10]*s,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,n=e.y,a=e.z,s=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),d=Math.cos(a),u=Math.sin(a);if(e.order==="XYZ"){const h=s*d,p=s*u,m=o*d,v=o*u;t[0]=l*d,t[4]=-l*u,t[8]=c,t[1]=p+m*c,t[5]=h-v*c,t[9]=-o*l,t[2]=v-h*c,t[6]=m+p*c,t[10]=s*l}else if(e.order==="YXZ"){const h=l*d,p=l*u,m=c*d,v=c*u;t[0]=h+v*o,t[4]=m*o-p,t[8]=s*c,t[1]=s*u,t[5]=s*d,t[9]=-o,t[2]=p*o-m,t[6]=v+h*o,t[10]=s*l}else if(e.order==="ZXY"){const h=l*d,p=l*u,m=c*d,v=c*u;t[0]=h-v*o,t[4]=-s*u,t[8]=m+p*o,t[1]=p+m*o,t[5]=s*d,t[9]=v-h*o,t[2]=-s*c,t[6]=o,t[10]=s*l}else if(e.order==="ZYX"){const h=s*d,p=s*u,m=o*d,v=o*u;t[0]=l*d,t[4]=m*c-p,t[8]=h*c+v,t[1]=l*u,t[5]=v*c+h,t[9]=p*c-m,t[2]=-c,t[6]=o*l,t[10]=s*l}else if(e.order==="YZX"){const h=s*l,p=s*c,m=o*l,v=o*c;t[0]=l*d,t[4]=v-h*u,t[8]=m*u+p,t[1]=u,t[5]=s*d,t[9]=-o*d,t[2]=-c*d,t[6]=p*u+m,t[10]=h-v*u}else if(e.order==="XZY"){const h=s*l,p=s*c,m=o*l,v=o*c;t[0]=l*d,t[4]=-u,t[8]=c*d,t[1]=h*u+v,t[5]=s*d,t[9]=p*u-m,t[2]=m*u-p,t[6]=o*d,t[10]=v*u+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Kd,e,Qd)}lookAt(e,t,i){const n=this.elements;return Ft.subVectors(e,t),Ft.lengthSq()===0&&(Ft.z=1),Ft.normalize(),ki.crossVectors(i,Ft),ki.lengthSq()===0&&(Math.abs(i.z)===1?Ft.x+=1e-4:Ft.z+=1e-4,Ft.normalize(),ki.crossVectors(i,Ft)),ki.normalize(),Gn.crossVectors(Ft,ki),n[0]=ki.x,n[4]=Gn.x,n[8]=Ft.x,n[1]=ki.y,n[5]=Gn.y,n[9]=Ft.y,n[2]=ki.z,n[6]=Gn.z,n[10]=Ft.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,n=t.elements,a=this.elements,s=i[0],o=i[4],l=i[8],c=i[12],d=i[1],u=i[5],h=i[9],p=i[13],m=i[2],v=i[6],g=i[10],f=i[14],y=i[3],w=i[7],_=i[11],S=i[15],b=n[0],R=n[4],x=n[8],A=n[12],C=n[1],P=n[5],I=n[9],H=n[13],F=n[2],V=n[6],K=n[10],E=n[14],N=n[3],D=n[7],U=n[11],X=n[15];return a[0]=s*b+o*C+l*F+c*N,a[4]=s*R+o*P+l*V+c*D,a[8]=s*x+o*I+l*K+c*U,a[12]=s*A+o*H+l*E+c*X,a[1]=d*b+u*C+h*F+p*N,a[5]=d*R+u*P+h*V+p*D,a[9]=d*x+u*I+h*K+p*U,a[13]=d*A+u*H+h*E+p*X,a[2]=m*b+v*C+g*F+f*N,a[6]=m*R+v*P+g*V+f*D,a[10]=m*x+v*I+g*K+f*U,a[14]=m*A+v*H+g*E+f*X,a[3]=y*b+w*C+_*F+S*N,a[7]=y*R+w*P+_*V+S*D,a[11]=y*x+w*I+_*K+S*U,a[15]=y*A+w*H+_*E+S*X,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],n=e[8],a=e[12],s=e[1],o=e[5],l=e[9],c=e[13],d=e[2],u=e[6],h=e[10],p=e[14],m=e[3],v=e[7],g=e[11],f=e[15],y=l*p-c*h,w=o*p-c*u,_=o*h-l*u,S=s*p-c*d,b=s*h-l*d,R=s*u-o*d;return t*(v*y-g*w+f*_)-i*(m*y-g*S+f*b)+n*(m*w-v*S+f*R)-a*(m*_-v*b+g*R)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],n=e[8],a=e[1],s=e[5],o=e[9],l=e[2],c=e[6],d=e[10];return t*(s*d-o*c)-i*(a*d-o*l)+n*(a*c-s*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const n=this.elements;return e.isVector3?(n[12]=e.x,n[13]=e.y,n[14]=e.z):(n[12]=e,n[13]=t,n[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],n=e[2],a=e[3],s=e[4],o=e[5],l=e[6],c=e[7],d=e[8],u=e[9],h=e[10],p=e[11],m=e[12],v=e[13],g=e[14],f=e[15],y=t*o-i*s,w=t*l-n*s,_=t*c-a*s,S=i*l-n*o,b=i*c-a*o,R=n*c-a*l,x=d*v-u*m,A=d*g-h*m,C=d*f-p*m,P=u*g-h*v,I=u*f-p*v,H=h*f-p*g,F=y*H-w*I+_*P+S*C-b*A+R*x;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const V=1/F;return e[0]=(o*H-l*I+c*P)*V,e[1]=(n*I-i*H-a*P)*V,e[2]=(v*R-g*b+f*S)*V,e[3]=(h*b-u*R-p*S)*V,e[4]=(l*C-s*H-c*A)*V,e[5]=(t*H-n*C+a*A)*V,e[6]=(g*_-m*R-f*w)*V,e[7]=(d*R-h*_+p*w)*V,e[8]=(s*I-o*C+c*x)*V,e[9]=(i*C-t*I-a*x)*V,e[10]=(m*b-v*_+f*y)*V,e[11]=(u*_-d*b-p*y)*V,e[12]=(o*A-s*P-l*x)*V,e[13]=(t*P-i*A+n*x)*V,e[14]=(v*w-m*S-g*y)*V,e[15]=(d*S-u*w+h*y)*V,this}scale(e){const t=this.elements,i=e.x,n=e.y,a=e.z;return t[0]*=i,t[4]*=n,t[8]*=a,t[1]*=i,t[5]*=n,t[9]*=a,t[2]*=i,t[6]*=n,t[10]*=a,t[3]*=i,t[7]*=n,t[11]*=a,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],n=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,n))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),n=Math.sin(t),a=1-i,s=e.x,o=e.y,l=e.z,c=a*s,d=a*o;return this.set(c*s+i,c*o-n*l,c*l+n*o,0,c*o+n*l,d*o+i,d*l-n*s,0,c*l-n*o,d*l+n*s,a*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,n,a,s){return this.set(1,i,a,0,e,1,s,0,t,n,1,0,0,0,0,1),this}compose(e,t,i){const n=this.elements,a=t._x,s=t._y,o=t._z,l=t._w,c=a+a,d=s+s,u=o+o,h=a*c,p=a*d,m=a*u,v=s*d,g=s*u,f=o*u,y=l*c,w=l*d,_=l*u,S=i.x,b=i.y,R=i.z;return n[0]=(1-(v+f))*S,n[1]=(p+_)*S,n[2]=(m-w)*S,n[3]=0,n[4]=(p-_)*b,n[5]=(1-(h+f))*b,n[6]=(g+y)*b,n[7]=0,n[8]=(m+w)*R,n[9]=(g-y)*R,n[10]=(1-(h+v))*R,n[11]=0,n[12]=e.x,n[13]=e.y,n[14]=e.z,n[15]=1,this}decompose(e,t,i){const n=this.elements;e.x=n[12],e.y=n[13],e.z=n[14];const a=this.determinantAffine();if(a===0)return i.set(1,1,1),t.identity(),this;let s=_r.set(n[0],n[1],n[2]).length();const o=_r.set(n[4],n[5],n[6]).length(),l=_r.set(n[8],n[9],n[10]).length();a<0&&(s=-s),Qt.copy(this);const c=1/s,d=1/o,u=1/l;return Qt.elements[0]*=c,Qt.elements[1]*=c,Qt.elements[2]*=c,Qt.elements[4]*=d,Qt.elements[5]*=d,Qt.elements[6]*=d,Qt.elements[8]*=u,Qt.elements[9]*=u,Qt.elements[10]*=u,t.setFromRotationMatrix(Qt),i.x=s,i.y=o,i.z=l,this}makePerspective(e,t,i,n,a,s,o=ui,l=!1){const c=this.elements,d=2*a/(t-e),u=2*a/(i-n),h=(t+e)/(t-e),p=(i+n)/(i-n);let m,v;if(l)m=a/(s-a),v=s*a/(s-a);else if(o===ui)m=-(s+a)/(s-a),v=-2*s*a/(s-a);else if(o===Hn)m=-s/(s-a),v=-s*a/(s-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=u,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,n,a,s,o=ui,l=!1){const c=this.elements,d=2/(t-e),u=2/(i-n),h=-(t+e)/(t-e),p=-(i+n)/(i-n);let m,v;if(l)m=1/(s-a),v=s/(s-a);else if(o===ui)m=-2/(s-a),v=-(s+a)/(s-a);else if(o===Hn)m=-1/(s-a),v=-a/(s-a);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=d,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=u,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=m,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let n=0;n<16;n++)if(t[n]!==i[n])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const _r=new q,Qt=new lt,Kd=new q(0,0,0),Qd=new q(1,1,1),ki=new q,Gn=new q,Ft=new q,lc=new lt,cc=new mr;class lr{constructor(e=0,t=0,i=0,n=lr.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=n}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,n=this._order){return this._x=e,this._y=t,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const n=e.elements,a=n[0],s=n[4],o=n[8],l=n[1],c=n[5],d=n[9],u=n[2],h=n[6],p=n[10];switch(t){case"XYZ":this._y=Math.asin(Ge(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-d,p),this._z=Math.atan2(-s,a)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ge(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(Ge(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-s,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Ge(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-s,c));break;case"YZX":this._z=Math.asin(Ge(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-d,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ge(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-d,p),this._y=0);break;default:Ne("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return lc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(lc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return cc.setFromEuler(this),this.setFromQuaternion(cc,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}lr.DEFAULT_ORDER="XYZ";class hc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let ep=0;const uc=new q,xr=new mr,Ti=new lt,Wn=new q,Qr=new q,tp=new q,ip=new mr,dc=new q(1,0,0),pc=new q(0,1,0),fc=new q(0,0,1),mc={type:"added"},rp={type:"removed"},yr={type:"childadded",child:null},ao={type:"childremoved",child:null};class Nt extends er{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ep++}),this.uuid=Jr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Nt.DEFAULT_UP.clone();const e=new q,t=new lr,i=new mr,n=new q(1,1,1);function a(){i.setFromEuler(t,!1)}function s(){t.setFromQuaternion(i,void 0,!1)}t._onChange(a),i._onChange(s),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new lt},normalMatrix:{value:new ke}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=Nt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new hc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.multiply(xr),this}rotateOnWorldAxis(e,t){return xr.setFromAxisAngle(e,t),this.quaternion.premultiply(xr),this}rotateX(e){return this.rotateOnAxis(dc,e)}rotateY(e){return this.rotateOnAxis(pc,e)}rotateZ(e){return this.rotateOnAxis(fc,e)}translateOnAxis(e,t){return uc.copy(e).applyQuaternion(this.quaternion),this.position.add(uc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(dc,e)}translateY(e){return this.translateOnAxis(pc,e)}translateZ(e){return this.translateOnAxis(fc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ti.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Wn.copy(e):Wn.set(e,t,i);const n=this.parent;this.updateWorldMatrix(!0,!1),Qr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ti.lookAt(Qr,Wn,this.up):Ti.lookAt(Wn,Qr,this.up),this.quaternion.setFromRotationMatrix(Ti),n&&(Ti.extractRotation(n.matrixWorld),xr.setFromRotationMatrix(Ti),this.quaternion.premultiply(xr.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(qe("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(mc),yr.child=e,this.dispatchEvent(yr),yr.child=null):qe("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(rp),ao.child=e,this.dispatchEvent(ao),ao.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ti.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ti.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ti),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(mc),yr.child=e,this.dispatchEvent(yr),yr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,n=this.children.length;i<n;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const n=this.children;for(let a=0,s=n.length;a<s;a++)n[a].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,e,tp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qr,ip,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,n=e.z,a=this.matrix.elements;a[12]+=t-a[0]*t-a[4]*i-a[8]*n,a[13]+=i-a[1]*t-a[5]*i-a[9]*n,a[14]+=n-a[2]*t-a[6]*i-a[10]*n}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,n=t.length;i<n;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const a=this.children;for(let s=0,o=a.length;s<o;s++)a[s].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,n.name=this.name,n.castShadow=this.castShadow,n.receiveShadow=this.receiveShadow,n.visible=this.visible,n.frustumCulled=this.frustumCulled,n.renderOrder=this.renderOrder,n.static=this.static,n.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.pivot!==null&&(n.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(n.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(n.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),n.instanceInfo=this._instanceInfo.map(o=>({...o})),n.availableInstanceIds=this._availableInstanceIds.slice(),n.availableGeometryIds=this._availableGeometryIds.slice(),n.nextIndexStart=this._nextIndexStart,n.nextVertexStart=this._nextVertexStart,n.geometryCount=this._geometryCount,n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.matricesTexture=this._matricesTexture.toJSON(e),n.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(n.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(n.boundingBox=this.boundingBox.toJSON()));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=a(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,d=l.length;c<d;c++){const u=l[c];a(e.shapes,u)}else a(e.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(e.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(e.materials,this.material[l]));n.material=o}else n.material=a(e.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];n.animations.push(a(e.animations,l))}}if(t){const o=s(e.geometries),l=s(e.materials),c=s(e.textures),d=s(e.images),u=s(e.shapes),h=s(e.skeletons),p=s(e.animations),m=s(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),d.length>0&&(i.images=d),u.length>0&&(i.shapes=u),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=n,i;function s(o){const l=[];for(const c in o){const d=o[c];delete d.metadata,l.push(d)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const n=e.children[i];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Nt.DEFAULT_UP=new q(0,1,0),Nt.DEFAULT_MATRIX_AUTO_UPDATE=!0,Nt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class en extends Nt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const np={type:"move"};class so{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new en,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new en,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new q,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new q),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new en,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new q,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new q,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let n=null,a=null,s=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){s=!0;for(const v of e.hand.values()){const g=t.getJointPose(v,i),f=this._getHandJoint(c,v);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}const d=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],h=d.position.distanceTo(u.position),p=.02,m=.005;c.inputState.pinching&&h>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(a=t.getPose(e.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(n=t.getPose(e.targetRaySpace,i),n===null&&a!==null&&(n=a),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(np)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=s!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new en;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const gc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Bi={h:0,s:0,l:0},Xn={h:0,s:0,l:0};function oo(r,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?r+(e-r)*6*t:t<1/2?e:t<2/3?r+(e-r)*6*(2/3-t):r}class je{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const n=e;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Gt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,We.colorSpaceToWorking(this,t),this}setRGB(e,t,i,n=We.workingColorSpace){return this.r=e,this.g=t,this.b=i,We.colorSpaceToWorking(this,n),this}setHSL(e,t,i,n=We.workingColorSpace){if(e=Xd(e,1),t=Ge(t,0,1),i=Ge(i,0,1),t===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+t):i+t-i*t,s=2*i-a;this.r=oo(s,a,e+1/3),this.g=oo(s,a,e),this.b=oo(s,a,e-1/3)}return We.colorSpaceToWorking(this,n),this}setStyle(e,t=Gt){function i(a){a!==void 0&&parseFloat(a)<1&&Ne("Color: Alpha component of "+e+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(e)){let a;const s=n[1],o=n[2];switch(s){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,t);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,t);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,t);break;default:Ne("Color: Unknown color model "+e)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(e)){const a=n[1],s=a.length;if(s===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,t);if(s===6)return this.setHex(parseInt(a,16),t);Ne("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Gt){const i=gc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):Ne("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=bi(e.r),this.g=bi(e.g),this.b=bi(e.b),this}copyLinearToSRGB(e){return this.r=gr(e.r),this.g=gr(e.g),this.b=gr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Gt){return We.workingToColorSpace(At.copy(this),e),Math.round(Ge(At.r*255,0,255))*65536+Math.round(Ge(At.g*255,0,255))*256+Math.round(Ge(At.b*255,0,255))}getHexString(e=Gt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=We.workingColorSpace){We.workingToColorSpace(At.copy(this),t);const i=At.r,n=At.g,a=At.b,s=Math.max(i,n,a),o=Math.min(i,n,a);let l,c;const d=(o+s)/2;if(o===s)l=0,c=0;else{const u=s-o;switch(c=d<=.5?u/(s+o):u/(2-s-o),s){case i:l=(n-a)/u+(n<a?6:0);break;case n:l=(a-i)/u+2;break;case a:l=(i-n)/u+4;break}l/=6}return e.h=l,e.s=c,e.l=d,e}getRGB(e,t=We.workingColorSpace){return We.workingToColorSpace(At.copy(this),t),e.r=At.r,e.g=At.g,e.b=At.b,e}getStyle(e=Gt){We.workingToColorSpace(At.copy(this),e);const t=At.r,i=At.g,n=At.b;return e!==Gt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(e,t,i){return this.getHSL(Bi),this.setHSL(Bi.h+e,Bi.s+t,Bi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Bi),e.getHSL(Xn);const i=Qs(Bi.h,Xn.h,t),n=Qs(Bi.s,Xn.s,t),a=Qs(Bi.l,Xn.l,t);return this.setHSL(i,n,a),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,n=this.b,a=e.elements;return this.r=a[0]*t+a[3]*i+a[6]*n,this.g=a[1]*t+a[4]*i+a[7]*n,this.b=a[2]*t+a[5]*i+a[8]*n,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const At=new je;je.NAMES=gc;class ap extends Nt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new lr,this.environmentIntensity=1,this.environmentRotation=new lr,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const ei=new q,Ei=new q,lo=new q,Ai=new q,Mr=new q,Sr=new q,vc=new q,co=new q,ho=new q,uo=new q,po=new et,fo=new et,mo=new et;class ri{constructor(e=new q,t=new q,i=new q){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,n){n.subVectors(i,t),ei.subVectors(e,t),n.cross(ei);const a=n.lengthSq();return a>0?n.multiplyScalar(1/Math.sqrt(a)):n.set(0,0,0)}static getBarycoord(e,t,i,n,a){ei.subVectors(n,t),Ei.subVectors(i,t),lo.subVectors(e,t);const s=ei.dot(ei),o=ei.dot(Ei),l=ei.dot(lo),c=Ei.dot(Ei),d=Ei.dot(lo),u=s*c-o*o;if(u===0)return a.set(0,0,0),null;const h=1/u,p=(c*l-o*d)*h,m=(s*d-o*l)*h;return a.set(1-p-m,m,p)}static containsPoint(e,t,i,n){return this.getBarycoord(e,t,i,n,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(e,t,i,n,a,s,o,l){return this.getBarycoord(e,t,i,n,Ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Ai.x),l.addScaledVector(s,Ai.y),l.addScaledVector(o,Ai.z),l)}static getInterpolatedAttribute(e,t,i,n,a,s){return po.setScalar(0),fo.setScalar(0),mo.setScalar(0),po.fromBufferAttribute(e,t),fo.fromBufferAttribute(e,i),mo.fromBufferAttribute(e,n),s.setScalar(0),s.addScaledVector(po,a.x),s.addScaledVector(fo,a.y),s.addScaledVector(mo,a.z),s}static isFrontFacing(e,t,i,n){return ei.subVectors(i,t),Ei.subVectors(e,t),ei.cross(Ei).dot(n)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,n){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[n]),this}setFromAttributeAndIndices(e,t,i,n){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,n),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return ei.subVectors(this.c,this.b),Ei.subVectors(this.a,this.b),ei.cross(Ei).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return ri.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return ri.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,n,a){return ri.getInterpolation(e,this.a,this.b,this.c,t,i,n,a)}containsPoint(e){return ri.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return ri.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,n=this.b,a=this.c;let s,o;Mr.subVectors(n,i),Sr.subVectors(a,i),co.subVectors(e,i);const l=Mr.dot(co),c=Sr.dot(co);if(l<=0&&c<=0)return t.copy(i);ho.subVectors(e,n);const d=Mr.dot(ho),u=Sr.dot(ho);if(d>=0&&u<=d)return t.copy(n);const h=l*u-d*c;if(h<=0&&l>=0&&d<=0)return s=l/(l-d),t.copy(i).addScaledVector(Mr,s);uo.subVectors(e,a);const p=Mr.dot(uo),m=Sr.dot(uo);if(m>=0&&p<=m)return t.copy(a);const v=p*c-l*m;if(v<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(Sr,o);const g=d*m-p*u;if(g<=0&&u-d>=0&&p-m>=0)return vc.subVectors(a,n),o=(u-d)/(u-d+(p-m)),t.copy(n).addScaledVector(vc,o);const f=1/(g+v+h);return s=v*f,o=h*f,t.copy(i).addScaledVector(Mr,s).addScaledVector(Sr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class tn{constructor(e=new q(1/0,1/0,1/0),t=new q(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const a=i.getAttribute("position");if(t===!0&&a!==void 0&&e.isInstancedMesh!==!0)for(let s=0,o=a.count;s<o;s++)e.isMesh===!0?e.getVertexPosition(s,ti):ti.fromBufferAttribute(a,s),ti.applyMatrix4(e.matrixWorld),this.expandByPoint(ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),jn.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),jn.copy(i.boundingBox)),jn.applyMatrix4(e.matrixWorld),this.union(jn)}const n=e.children;for(let a=0,s=n.length;a<s;a++)this.expandByObject(n[a],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,ti),ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(rn),qn.subVectors(this.max,rn),wr.subVectors(e.a,rn),br.subVectors(e.b,rn),Tr.subVectors(e.c,rn),zi.subVectors(br,wr),Hi.subVectors(Tr,br),tr.subVectors(wr,Tr);let t=[0,-zi.z,zi.y,0,-Hi.z,Hi.y,0,-tr.z,tr.y,zi.z,0,-zi.x,Hi.z,0,-Hi.x,tr.z,0,-tr.x,-zi.y,zi.x,0,-Hi.y,Hi.x,0,-tr.y,tr.x,0];return!go(t,wr,br,Tr,qn)||(t=[1,0,0,0,1,0,0,0,1],!go(t,wr,br,Tr,qn))?!1:(Yn.crossVectors(zi,Hi),t=[Yn.x,Yn.y,Yn.z],go(t,wr,br,Tr,qn))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ri[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ri[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ri[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ri[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ri[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ri[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ri[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ri[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ri),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Ri=[new q,new q,new q,new q,new q,new q,new q,new q],ti=new q,jn=new tn,wr=new q,br=new q,Tr=new q,zi=new q,Hi=new q,tr=new q,rn=new q,qn=new q,Yn=new q,ir=new q;function go(r,e,t,i,n){for(let a=0,s=r.length-3;a<=s;a+=3){ir.fromArray(r,a);const o=n.x*Math.abs(ir.x)+n.y*Math.abs(ir.y)+n.z*Math.abs(ir.z),l=e.dot(ir),c=t.dot(ir),d=i.dot(ir);if(Math.max(-Math.max(l,c,d),Math.min(l,c,d))>o)return!1}return!0}const ft=new q,$n=new Ve;let sp=0;class at extends er{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:sp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=zd,this.updateRanges=[],this.gpuType=ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let n=0,a=this.itemSize;n<a;n++)this.array[e+n]=t.array[i+n];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)$n.fromBufferAttribute(this,t),$n.applyMatrix3(e),this.setXY(t,$n.x,$n.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix3(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)ft.fromBufferAttribute(this,t),ft.applyMatrix4(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)ft.fromBufferAttribute(this,t),ft.applyNormalMatrix(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)ft.fromBufferAttribute(this,t),ft.transformDirection(e),this.setXYZ(t,ft.x,ft.y,ft.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Kr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=It(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Kr(t,this.array)),t}setX(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Kr(t,this.array)),t}setY(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Kr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Kr(t,this.array)),t}setW(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),i=It(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,n){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),i=It(i,this.array),n=It(n,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this}setXYZW(e,t,i,n,a){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),i=It(i,this.array),n=It(n,this.array),a=It(a,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=n,this.array[e+3]=a,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class _c extends at{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class xc extends at{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class ii extends at{constructor(e,t,i){super(new Float32Array(e),t,i)}}const op=new tn,nn=new q,vo=new q;class Zn{constructor(e=new q,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):op.setFromPoints(e).getCenter(i);let n=0;for(let a=0,s=e.length;a<s;a++)n=Math.max(n,i.distanceToSquared(e[a]));return this.radius=Math.sqrt(n),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;nn.subVectors(e,this.center);const t=nn.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),n=(i-this.radius)*.5;this.center.addScaledVector(nn,n/i),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(vo.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(nn.copy(e.center).add(vo)),this.expandByPoint(nn.copy(e.center).sub(vo))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let lp=0;const Wt=new lt,_o=new Nt,Er=new q,Ot=new tn,an=new tn,yt=new q;class Pt extends er{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lp++}),this.uuid=Jr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Hd(e)?xc:_c)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new ke().getNormalMatrix(e);i.applyNormalMatrix(a),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(e),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Wt.makeRotationFromQuaternion(e),this.applyMatrix4(Wt),this}rotateX(e){return Wt.makeRotationX(e),this.applyMatrix4(Wt),this}rotateY(e){return Wt.makeRotationY(e),this.applyMatrix4(Wt),this}rotateZ(e){return Wt.makeRotationZ(e),this.applyMatrix4(Wt),this}translate(e,t,i){return Wt.makeTranslation(e,t,i),this.applyMatrix4(Wt),this}scale(e,t,i){return Wt.makeScale(e,t,i),this.applyMatrix4(Wt),this}lookAt(e){return _o.lookAt(e),_o.updateMatrix(),this.applyMatrix4(_o.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Er).negate(),this.translate(Er.x,Er.y,Er.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let n=0,a=e.length;n<a;n++){const s=e[n];i.push(s.x,s.y,s.z||0)}this.setAttribute("position",new ii(i,3))}else{const i=Math.min(e.length,t.count);for(let n=0;n<i;n++){const a=e[n];t.setXYZ(n,a.x,a.y,a.z||0)}e.length>t.count&&Ne("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new tn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new q(-1/0,-1/0,-1/0),new q(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,n=t.length;i<n;i++){const a=t[i];Ot.setFromBufferAttribute(a),this.morphTargetsRelative?(yt.addVectors(this.boundingBox.min,Ot.min),this.boundingBox.expandByPoint(yt),yt.addVectors(this.boundingBox.max,Ot.max),this.boundingBox.expandByPoint(yt)):(this.boundingBox.expandByPoint(Ot.min),this.boundingBox.expandByPoint(Ot.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&qe('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Zn);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){qe("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new q,1/0);return}if(e){const i=this.boundingSphere.center;if(Ot.setFromBufferAttribute(e),t)for(let a=0,s=t.length;a<s;a++){const o=t[a];an.setFromBufferAttribute(o),this.morphTargetsRelative?(yt.addVectors(Ot.min,an.min),Ot.expandByPoint(yt),yt.addVectors(Ot.max,an.max),Ot.expandByPoint(yt)):(Ot.expandByPoint(an.min),Ot.expandByPoint(an.max))}Ot.getCenter(i);let n=0;for(let a=0,s=e.count;a<s;a++)yt.fromBufferAttribute(e,a),n=Math.max(n,i.distanceToSquared(yt));if(t)for(let a=0,s=t.length;a<s;a++){const o=t[a],l=this.morphTargetsRelative;for(let c=0,d=o.count;c<d;c++)yt.fromBufferAttribute(o,c),l&&(Er.fromBufferAttribute(e,c),yt.add(Er)),n=Math.max(n,i.distanceToSquared(yt))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&qe('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){qe("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,n=t.normal,a=t.uv;let s=this.getAttribute("tangent");(s===void 0||s.count!==i.count)&&(s=new at(new Float32Array(4*i.count),4),this.setAttribute("tangent",s));const o=[],l=[];for(let x=0;x<i.count;x++)o[x]=new q,l[x]=new q;const c=new q,d=new q,u=new q,h=new Ve,p=new Ve,m=new Ve,v=new q,g=new q;function f(x,A,C){c.fromBufferAttribute(i,x),d.fromBufferAttribute(i,A),u.fromBufferAttribute(i,C),h.fromBufferAttribute(a,x),p.fromBufferAttribute(a,A),m.fromBufferAttribute(a,C),d.sub(c),u.sub(c),p.sub(h),m.sub(h);const P=1/(p.x*m.y-m.x*p.y);isFinite(P)&&(v.copy(d).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(P),g.copy(u).multiplyScalar(p.x).addScaledVector(d,-m.x).multiplyScalar(P),o[x].add(v),o[A].add(v),o[C].add(v),l[x].add(g),l[A].add(g),l[C].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let x=0,A=y.length;x<A;++x){const C=y[x],P=C.start,I=C.count;for(let H=P,F=P+I;H<F;H+=3)f(e.getX(H+0),e.getX(H+1),e.getX(H+2))}const w=new q,_=new q,S=new q,b=new q;function R(x){S.fromBufferAttribute(n,x),b.copy(S);const A=o[x];w.copy(A),w.sub(S.multiplyScalar(S.dot(A))).normalize(),_.crossVectors(b,A);const C=_.dot(l[x])<0?-1:1;s.setXYZW(x,w.x,w.y,w.z,C)}for(let x=0,A=y.length;x<A;++x){const C=y[x],P=C.start,I=C.count;for(let H=P,F=P+I;H<F;H+=3)R(e.getX(H+0)),R(e.getX(H+1)),R(e.getX(H+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new at(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);const n=new q,a=new q,s=new q,o=new q,l=new q,c=new q,d=new q,u=new q;if(e)for(let h=0,p=e.count;h<p;h+=3){const m=e.getX(h+0),v=e.getX(h+1),g=e.getX(h+2);n.fromBufferAttribute(t,m),a.fromBufferAttribute(t,v),s.fromBufferAttribute(t,g),d.subVectors(s,a),u.subVectors(n,a),d.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),o.add(d),l.add(d),c.add(d),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)n.fromBufferAttribute(t,h+0),a.fromBufferAttribute(t,h+1),s.fromBufferAttribute(t,h+2),d.subVectors(s,a),u.subVectors(n,a),d.cross(u),i.setXYZ(h+0,d.x,d.y,d.z),i.setXYZ(h+1,d.x,d.y,d.z),i.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)yt.fromBufferAttribute(e,t),yt.normalize(),e.setXYZ(t,yt.x,yt.y,yt.z)}toNonIndexed(){function e(o,l){const c=o.array,d=o.itemSize,u=o.normalized,h=new c.constructor(l.length*d);let p=0,m=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*d;for(let f=0;f<d;f++)h[m++]=c[p++]}return new at(h,d,u)}if(this.index===null)return Ne("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Pt,i=this.index.array,n=this.attributes;for(const o in n){const l=n[o],c=e(l,i);t.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let d=0,u=c.length;d<u;d++){const h=c[d],p=e(h,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const s=this.groups;for(let o=0,l=s.length;o<l;o++){const c=s[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const n={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],d=[];for(let u=0,h=c.length;u<h;u++){const p=c[u];d.push(p.toJSON(e.data))}d.length>0&&(n[l]=d,a=!0)}a&&(e.data.morphAttributes=n,e.data.morphTargetsRelative=this.morphTargetsRelative);const s=this.groups;s.length>0&&(e.data.groups=JSON.parse(JSON.stringify(s)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const n=e.attributes;for(const c in n){const d=n[c];this.setAttribute(c,d.clone(t))}const a=e.morphAttributes;for(const c in a){const d=[],u=a[c];for(let h=0,p=u.length;h<p;h++)d.push(u[h].clone(t));this.morphAttributes[c]=d}this.morphTargetsRelative=e.morphTargetsRelative;const s=e.groups;for(let c=0,d=s.length;c<d;c++){const u=s[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const xo=new q,cp=new q,hp=new ke;class Vi{constructor(e=new q(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,n){return this.normal.set(e,t,i),this.constant=n,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const n=xo.subVectors(i,t).cross(cp.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(n,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const n=e.delta(xo),a=this.normal.dot(n);if(a===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/a;return i===!0&&(s<0||s>1)?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||hp.getNormalMatrix(e),n=this.coplanarPoint(xo).applyMatrix4(e),a=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(a),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let up=0;class sn extends er{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:up++}),this.uuid=Jr(),this.name="",this.type="Material",this.blending=Xr,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ol,this.blendDst=Fi,this.blendEquation=yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new je(0,0,0),this.blendAlpha=0,this.depthFunc=jr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ud,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ys,this.stencilZFail=Ys,this.stencilZPass=Ys,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){Ne(`Material: parameter '${t}' has value of undefined.`);continue}const n=this[t];if(n===void 0){Ne(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector2&&i&&i.isVector2||n&&n.isEuler&&i&&i.isEuler||n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(a=>a.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(a){const s=[];for(const o in a){const l=a[o];delete l.metadata,s.push(l)}return s}if(t){const a=n(e.textures),s=n(e.images);a.length>0&&(i.textures=a),s.length>0&&(i.images=s)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new je().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Vi().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Ve().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Ve().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const n=t.length;i=new Array(n);for(let a=0;a!==n;++a)i[a]=t[a].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const Ci=new q,yo=new q,Jn=new q,Kn=new q;class yc{constructor(e=new q,t=new q(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Ci)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Ci.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Ci.copy(this.origin).addScaledVector(this.direction,t),Ci.distanceToSquared(e))}distanceSqToSegment(e,t,i,n){yo.copy(e).add(t).multiplyScalar(.5),Jn.copy(t).sub(e).normalize(),Kn.copy(this.origin).sub(yo);const a=e.distanceTo(t)*.5,s=-this.direction.dot(Jn),o=Kn.dot(this.direction),l=-Kn.dot(Jn),c=Kn.lengthSq(),d=Math.abs(1-s*s);let u,h,p,m;if(d>0)if(u=s*l-o,h=s*o-l,m=a*d,u>=0)if(h>=-m)if(h<=m){const v=1/d;u*=v,h*=v,p=u*(u+s*h+2*o)+h*(s*u+h+2*l)+c}else h=a,u=Math.max(0,-(s*h+o)),p=-u*u+h*(h+2*l)+c;else h=-a,u=Math.max(0,-(s*h+o)),p=-u*u+h*(h+2*l)+c;else h<=-m?(u=Math.max(0,-(-s*a+o)),h=u>0?-a:Math.min(Math.max(-a,-l),a),p=-u*u+h*(h+2*l)+c):h<=m?(u=0,h=Math.min(Math.max(-a,-l),a),p=h*(h+2*l)+c):(u=Math.max(0,-(s*a+o)),h=u>0?a:Math.min(Math.max(-a,-l),a),p=-u*u+h*(h+2*l)+c);else h=s>0?-a:a,u=Math.max(0,-(s*h+o)),p=-u*u+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(yo).addScaledVector(Jn,h),p}intersectSphere(e,t){if(e.radius<0)return null;Ci.subVectors(e.center,this.origin);const i=Ci.dot(this.direction),n=Ci.dot(Ci)-i*i,a=e.radius*e.radius;if(n>a)return null;const s=Math.sqrt(a-n),o=i-s,l=i+s;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,n,a,s,o,l;const c=1/this.direction.x,d=1/this.direction.y,u=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,n=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,n=(e.min.x-h.x)*c),d>=0?(a=(e.min.y-h.y)*d,s=(e.max.y-h.y)*d):(a=(e.max.y-h.y)*d,s=(e.min.y-h.y)*d),i>s||a>n||((a>i||isNaN(i))&&(i=a),(s<n||isNaN(n))&&(n=s),u>=0?(o=(e.min.z-h.z)*u,l=(e.max.z-h.z)*u):(o=(e.max.z-h.z)*u,l=(e.min.z-h.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,t)}intersectsBox(e){return this.intersectBox(e,Ci)!==null}intersectTriangle(e,t,i,n,a){const s=this.origin,o=this.direction,l=o.x,c=o.y,d=o.z,u=e.x-s.x,h=e.y-s.y,p=e.z-s.z,m=t.x-s.x,v=t.y-s.y,g=t.z-s.z,f=i.x-s.x,y=i.y-s.y,w=i.z-s.z,_=Math.abs(l),S=Math.abs(c),b=Math.abs(d);let R,x,A,C,P,I,H,F,V,K,E,N;if(_>=S&&_>=b?(A=l,I=u,V=m,N=f,l>=0?(R=c,x=d,C=h,P=p,H=v,F=g,K=y,E=w):(R=d,x=c,C=p,P=h,H=g,F=v,K=w,E=y)):S>=b?(A=c,I=h,V=v,N=y,c>=0?(R=d,x=l,C=p,P=u,H=g,F=m,K=w,E=f):(R=l,x=d,C=u,P=p,H=m,F=g,K=f,E=w)):(A=d,I=p,V=g,N=w,d>=0?(R=l,x=c,C=u,P=h,H=m,F=v,K=f,E=y):(R=c,x=l,C=h,P=u,H=v,F=m,K=y,E=f)),A===0)return null;const D=R/A,U=x/A,X=1/A,te=C-D*I,ee=P-U*I,se=H-D*V,re=F-U*V,me=K-D*N,Y=E-U*N,Q=me*re-Y*se,ne=te*Y-ee*me,Me=se*ee-re*te;if(n){if(Q<0||ne<0||Me<0)return null}else if((Q<0||ne<0||Me<0)&&(Q>0||ne>0||Me>0))return null;const _e=Q+ne+Me;if(_e===0)return null;const Re=X*(Q*I+ne*V+Me*N);return(_e>0?Re<0:Re>0)?null:this.at(Re/_e,a)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Mc extends sn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new je(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new lr,this.combine=kl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Sc=new lt,rr=new yc,Qn=new Zn,wc=new q,ea=new q,ta=new q,ia=new q,Mo=new q,ra=new q,bc=new q,na=new q;class Xt extends Nt{constructor(e=new Pt,t=new Mc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){const i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,a=i.length;n<a;n++){const s=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=n}}}}getVertexPosition(e,t){const i=this.geometry,n=i.attributes.position,a=i.morphAttributes.position,s=i.morphTargetsRelative;t.fromBufferAttribute(n,e);const o=this.morphTargetInfluences;if(a&&o){ra.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const d=o[l],u=a[l];d!==0&&(Mo.fromBufferAttribute(u,e),s?ra.addScaledVector(Mo,d):ra.addScaledVector(Mo.sub(t),d))}t.add(ra)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,n=this.material,a=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Qn.copy(i.boundingSphere),Qn.applyMatrix4(a),rr.copy(e.ray).recast(e.near),!(Qn.containsPoint(rr.origin)===!1&&(rr.intersectSphere(Qn,wc)===null||rr.origin.distanceToSquared(wc)>(e.far-e.near)**2))&&(Sc.copy(a).invert(),rr.copy(e.ray).applyMatrix4(Sc),!(i.boundingBox!==null&&rr.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,rr)))}_computeIntersections(e,t,i){let n;const a=this.geometry,s=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,d=a.attributes.uv1,u=a.attributes.normal,h=a.groups,p=a.drawRange;if(o!==null)if(Array.isArray(s))for(let m=0,v=h.length;m<v;m++){const g=h[m],f=s[g.materialIndex],y=Math.max(g.start,p.start),w=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let _=y,S=w;_<S;_+=3){const b=o.getX(_),R=o.getX(_+1),x=o.getX(_+2);n=aa(this,f,e,i,c,d,u,b,R,x),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=g.materialIndex,t.push(n))}}else{const m=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let g=m,f=v;g<f;g+=3){const y=o.getX(g),w=o.getX(g+1),_=o.getX(g+2);n=aa(this,s,e,i,c,d,u,y,w,_),n&&(n.faceIndex=Math.floor(g/3),t.push(n))}}else if(l!==void 0)if(Array.isArray(s))for(let m=0,v=h.length;m<v;m++){const g=h[m],f=s[g.materialIndex],y=Math.max(g.start,p.start),w=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let _=y,S=w;_<S;_+=3){const b=_,R=_+1,x=_+2;n=aa(this,f,e,i,c,d,u,b,R,x),n&&(n.faceIndex=Math.floor(_/3),n.face.materialIndex=g.materialIndex,t.push(n))}}else{const m=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let g=m,f=v;g<f;g+=3){const y=g,w=g+1,_=g+2;n=aa(this,s,e,i,c,d,u,y,w,_),n&&(n.faceIndex=Math.floor(g/3),t.push(n))}}}}function dp(r,e,t,i,n,a,s,o){let l;if(e.side===Ut?l=i.intersectTriangle(s,a,n,!0,o):l=i.intersectTriangle(n,a,s,e.side===$i,o),l===null)return null;na.copy(o),na.applyMatrix4(r.matrixWorld);const c=t.ray.origin.distanceTo(na);return c<t.near||c>t.far?null:{distance:c,point:na.clone(),object:r}}function aa(r,e,t,i,n,a,s,o,l,c){r.getVertexPosition(o,ea),r.getVertexPosition(l,ta),r.getVertexPosition(c,ia);const d=dp(r,e,t,i,ea,ta,ia,bc);if(d){const u=new q;ri.getBarycoord(bc,ea,ta,ia,u),n&&(d.uv=ri.getInterpolatedAttribute(n,o,l,c,u,new Ve)),a&&(d.uv1=ri.getInterpolatedAttribute(a,o,l,c,u,new Ve)),s&&(d.normal=ri.getInterpolatedAttribute(s,o,l,c,u,new q),d.normal.dot(i.direction)>0&&d.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new q,materialIndex:0};ri.getNormal(ea,ta,ia,h.normal),d.face=h,d.barycoord=u}return d}class pp extends Rt{constructor(e=null,t=1,i=1,n,a,s,o,l,c=wt,d=wt,u,h){super(null,s,o,l,c,d,n,a,u,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const nr=new Zn,fp=new Ve(.5,.5),sa=new q;class Tc{constructor(e=new Vi,t=new Vi,i=new Vi,n=new Vi,a=new Vi,s=new Vi){this.planes=[e,t,i,n,a,s]}set(e,t,i,n,a,s){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(n),o[4].copy(a),o[5].copy(s),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=ui,i=!1){const n=this.planes,a=e.elements,s=a[0],o=a[1],l=a[2],c=a[3],d=a[4],u=a[5],h=a[6],p=a[7],m=a[8],v=a[9],g=a[10],f=a[11],y=a[12],w=a[13],_=a[14],S=a[15];if(n[0].setComponents(c-s,p-d,f-m,S-y).normalize(),n[1].setComponents(c+s,p+d,f+m,S+y).normalize(),n[2].setComponents(c+o,p+u,f+v,S+w).normalize(),n[3].setComponents(c-o,p-u,f-v,S-w).normalize(),i)n[4].setComponents(l,h,g,_).normalize(),n[5].setComponents(c-l,p-h,f-g,S-_).normalize();else if(n[4].setComponents(c-l,p-h,f-g,S-_).normalize(),t===ui)n[5].setComponents(c+l,p+h,f+g,S+_).normalize();else if(t===Hn)n[5].setComponents(l,h,g,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),nr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),nr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(nr)}intersectsSprite(e){nr.center.set(0,0,0);const t=fp.distanceTo(e.center);return nr.radius=.7071067811865476+t,nr.applyMatrix4(e.matrixWorld),this.intersectsSphere(nr)}intersectsSphere(e){const t=this.planes,i=e.center,n=-e.radius;for(let a=0;a<6;a++)if(t[a].distanceToPoint(i)<n)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const n=t[i];if(sa.x=n.normal.x>0?e.max.x:e.min.x,sa.y=n.normal.y>0?e.max.y:e.min.y,sa.z=n.normal.z>0?e.max.z:e.min.z,n.distanceToPoint(sa)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class mp extends sn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new je(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const oa=new q,la=new q,Ec=new lt,on=new yc,ca=new Zn,So=new q,Ac=new q;class gp extends Nt{constructor(e=new Pt,t=new mp){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let n=1,a=t.count;n<a;n++)oa.fromBufferAttribute(t,n-1),la.fromBufferAttribute(t,n),i[n]=i[n-1],i[n]+=oa.distanceTo(la);e.setAttribute("lineDistance",new ii(i,1))}else Ne("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,n=this.matrixWorld,a=e.params.Line.threshold,s=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ca.copy(i.boundingSphere),ca.applyMatrix4(n),ca.radius+=a,e.ray.intersectsSphere(ca)===!1)return;Ec.copy(n).invert(),on.copy(e.ray).applyMatrix4(Ec);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,d=i.index,u=i.attributes.position;if(d!==null){const h=Math.max(0,s.start),p=Math.min(d.count,s.start+s.count);for(let m=h,v=p-1;m<v;m+=c){const g=d.getX(m),f=d.getX(m+1),y=ha(this,e,on,l,g,f,m);y&&t.push(y)}if(this.isLineLoop){const m=d.getX(p-1),v=d.getX(h),g=ha(this,e,on,l,m,v,p-1);g&&t.push(g)}}else{const h=Math.max(0,s.start),p=Math.min(u.count,s.start+s.count);for(let m=h,v=p-1;m<v;m+=c){const g=ha(this,e,on,l,m,m+1,m);g&&t.push(g)}if(this.isLineLoop){const m=ha(this,e,on,l,p-1,h,p-1);m&&t.push(m)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){const i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let n=0,a=i.length;n<a;n++){const s=i[n].name||String(n);this.morphTargetInfluences.push(0),this.morphTargetDictionary[s]=n}}}}}function ha(r,e,t,i,n,a,s){const o=r.geometry.attributes.position;if(oa.fromBufferAttribute(o,n),la.fromBufferAttribute(o,a),t.distanceSqToSegment(oa,la,So,Ac)>i)return;So.applyMatrix4(r.matrixWorld);const l=e.ray.origin.distanceTo(So);if(!(l<e.near||l>e.far))return{distance:l,point:Ac.clone().applyMatrix4(r.matrixWorld),index:s,face:null,faceIndex:null,barycoord:null,object:r}}const Rc=new q,Cc=new q;class vp extends gp{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let n=0,a=t.count;n<a;n+=2)Rc.fromBufferAttribute(t,n),Cc.fromBufferAttribute(t,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Rc.distanceTo(Cc);e.setAttribute("lineDistance",new ii(i,1))}else Ne("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Lc extends Rt{constructor(e=[],t=Ji,i,n,a,s,o,l,c,d){super(e,t,i,n,a,s,o,l,c,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class Pc extends Rt{constructor(e,t,i,n,a,s,o,l,c){super(e,t,i,n,a,s,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class ln extends Rt{constructor(e,t,i=li,n,a,s,o=wt,l=wt,c,d=wi,u=1){if(d!==wi&&d!==Ki)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const h={width:e,height:t,depth:u};super(h,n,a,s,o,l,d,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new io(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class _p extends ln{constructor(e,t=li,i=Ji,n,a,s=wt,o=wt,l,c=wi){const d={width:e,height:e,depth:1},u=[d,d,d,d,d,d];super(e,e,t,i,n,a,s,o,l,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class Dc extends Rt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class pn extends Pt{constructor(e=1,t=1,i=1,n=1,a=1,s=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:n,heightSegments:a,depthSegments:s};const o=this;n=Math.floor(n),a=Math.floor(a),s=Math.floor(s);const l=[],c=[],d=[],u=[];let h=0,p=0;m("z","y","x",-1,-1,i,t,e,s,a,0),m("z","y","x",1,-1,i,t,-e,s,a,1),m("x","z","y",1,1,e,i,t,n,s,2),m("x","z","y",1,-1,e,i,-t,n,s,3),m("x","y","z",1,-1,e,t,i,n,a,4),m("x","y","z",-1,-1,e,t,-i,n,a,5),this.setIndex(l),this.setAttribute("position",new ii(c,3)),this.setAttribute("normal",new ii(d,3)),this.setAttribute("uv",new ii(u,2));function m(v,g,f,y,w,_,S,b,R,x,A){const C=_/R,P=S/x,I=_/2,H=S/2,F=b/2,V=R+1,K=x+1;let E=0,N=0;const D=new q;for(let U=0;U<K;U++){const X=U*P-H;for(let te=0;te<V;te++){const ee=te*C-I;D[v]=ee*y,D[g]=X*w,D[f]=F,c.push(D.x,D.y,D.z),D[v]=0,D[g]=0,D[f]=b>0?1:-1,d.push(D.x,D.y,D.z),u.push(te/R),u.push(1-U/x),E+=1}}for(let U=0;U<x;U++)for(let X=0;X<R;X++){const te=h+X+V*U,ee=h+X+V*(U+1),se=h+(X+1)+V*(U+1),re=h+(X+1)+V*U;l.push(te,ee,re),l.push(ee,se,re),N+=6}o.addGroup(p,N,A),p+=N,h+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new pn(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ca extends Pt{constructor(e=1,t=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:n};const a=e/2,s=t/2,o=Math.floor(i),l=Math.floor(n),c=o+1,d=l+1,u=e/o,h=t/l,p=[],m=[],v=[],g=[];for(let f=0;f<d;f++){const y=f*h-s;for(let w=0;w<c;w++){const _=w*u-a;m.push(_,-y,0),v.push(0,0,1),g.push(w/o),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let y=0;y<o;y++){const w=y+c*f,_=y+c*(f+1),S=y+1+c*(f+1),b=y+1+c*f;p.push(w,_,b),p.push(_,S,b)}this.setIndex(p),this.setAttribute("position",new ii(m,3)),this.setAttribute("normal",new ii(v,3)),this.setAttribute("uv",new ii(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ca(e.width,e.height,e.widthSegments,e.heightSegments)}}function Ar(r){const e={};for(const t in r){e[t]={};for(const i in r[t]){const n=r[t][i];if(Uc(n))n.isRenderTargetTexture?(Ne("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=n.clone();else if(Array.isArray(n))if(Uc(n[0])){const a=[];for(let s=0,o=n.length;s<o;s++)a[s]=n[s].clone();e[t][i]=a}else e[t][i]=n.slice();else e[t][i]=n}}return e}function Lt(r){const e={};for(let t=0;t<r.length;t++){const i=Ar(r[t]);for(const n in i)e[n]=i[n]}return e}function Uc(r){return r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)}function xp(r){const e=[];for(let t=0;t<r.length;t++)e.push(r[t].clone());return e}function Ic(r){const e=r.getRenderTarget();return e===null?r.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:We.workingColorSpace}const yp={clone:Ar,merge:Lt};var Mp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class di extends sn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mp,this.fragmentShader=Sp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Ar(e.uniforms),this.uniformsGroups=xp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const n in this.uniforms){const a=this.uniforms[n].value;a&&a.isTexture?t.uniforms[n]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[n]={type:"m4",value:a.toArray()}:t.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const n=e.uniforms[i];switch(this.uniforms[i]={},n.type){case"t":this.uniforms[i].value=t[n.value]||null;break;case"c":this.uniforms[i].value=new je().setHex(n.value);break;case"v2":this.uniforms[i].value=new Ve().fromArray(n.value);break;case"v3":this.uniforms[i].value=new q().fromArray(n.value);break;case"v4":this.uniforms[i].value=new et().fromArray(n.value);break;case"m3":this.uniforms[i].value=new ke().fromArray(n.value);break;case"m4":this.uniforms[i].value=new lt().fromArray(n.value);break;default:this.uniforms[i].value=n.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class ua extends di{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class wp extends sn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class bp extends sn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const da=new q,pa=new mr,pi=new q;class Nc extends Nt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=ui,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(da,pa,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(da,pa,pi.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(da,pa,pi),pi.x===1&&pi.y===1&&pi.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(da,pa,pi.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Gi=new q,Fc=new Ve,Oc=new Ve;class jt extends Nc{constructor(e=50,t=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Ks*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Js*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Ks*2*Math.atan(Math.tan(Js*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Gi.x,Gi.y).multiplyScalar(-e/Gi.z)}getViewSize(e,t){return this.getViewBounds(e,Fc,Oc),t.subVectors(Oc,Fc)}setViewOffset(e,t,i,n,a,s){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Js*.5*this.fov)/this.zoom,i=2*t,n=this.aspect*i,a=-.5*n;const s=this.view;if(this.view!==null&&this.view.enabled){const l=s.fullWidth,c=s.fullHeight;a+=s.offsetX*n/l,t-=s.offsetY*i/c,n*=s.width/l,i*=s.height/c}const o=this.filmOffset;o!==0&&(a+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+n,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class kc extends Nc{constructor(e=-1,t=1,i=1,n=-1,a=.1,s=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=n,this.near=a,this.far=s,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,n,a,s){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=s,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let a=i-e,s=i+e,o=n+t,l=n-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,s=a+c*this.view.width,o-=d*this.view.offsetY,l=o-d*this.view.height}this.projectionMatrix.makeOrthographic(a,s,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Rr=-90,Cr=1;class Tp extends Nt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new jt(Rr,Cr,e,t);n.layers=this.layers,this.add(n);const a=new jt(Rr,Cr,e,t);a.layers=this.layers,this.add(a);const s=new jt(Rr,Cr,e,t);s.layers=this.layers,this.add(s);const o=new jt(Rr,Cr,e,t);o.layers=this.layers,this.add(o);const l=new jt(Rr,Cr,e,t);l.layers=this.layers,this.add(l);const c=new jt(Rr,Cr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,n,a,s,o,l]=t;for(const c of t)this.remove(c);if(e===ui)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),s.up.set(0,0,1),s.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Hn)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),s.up.set(0,0,-1),s.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[a,s,o,l,c,d]=this.children,u=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let g=!1;e.isWebGLRenderer===!0?g=e.state.buffers.depth.getReversed():g=e.reversedDepthBuffer,e.setRenderTarget(i,0,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,1,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,2,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,n),g&&e.autoClear===!1&&e.clearDepth(),e.render(t,d),e.setRenderTarget(u,h,p),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class Ep extends jt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Bh{static{Bh.prototype.isMatrix2=!0}constructor(e,t,i,n){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,n)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,n){const a=this.elements;return a[0]=e,a[2]=t,a[1]=i,a[3]=n,this}}function Bc(r,e,t,i){const n=Ap(i);switch(t){case Jl:return r*e;case Ql:return r*e/n.components*n.byteLength;case ms:return r*e/n.components*n.byteLength;case Qi:return r*e*2/n.components*n.byteLength;case gs:return r*e*2/n.components*n.byteLength;case Kl:return r*e*3/n.components*n.byteLength;case Jt:return r*e*4/n.components*n.byteLength;case vs:return r*e*4/n.components*n.byteLength;case In:case Nn:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case Fn:case On:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case xs:case Ms:return Math.max(r,16)*Math.max(e,8)/4;case _s:case ys:return Math.max(r,8)*Math.max(e,8)/2;case Ss:case ws:case Ts:case Es:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*8;case bs:case kn:case As:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Rs:return Math.floor((r+3)/4)*Math.floor((e+3)/4)*16;case Cs:return Math.floor((r+4)/5)*Math.floor((e+3)/4)*16;case Ls:return Math.floor((r+4)/5)*Math.floor((e+4)/5)*16;case Ps:return Math.floor((r+5)/6)*Math.floor((e+4)/5)*16;case Ds:return Math.floor((r+5)/6)*Math.floor((e+5)/6)*16;case Us:return Math.floor((r+7)/8)*Math.floor((e+4)/5)*16;case Is:return Math.floor((r+7)/8)*Math.floor((e+5)/6)*16;case Ns:return Math.floor((r+7)/8)*Math.floor((e+7)/8)*16;case Fs:return Math.floor((r+9)/10)*Math.floor((e+4)/5)*16;case Os:return Math.floor((r+9)/10)*Math.floor((e+5)/6)*16;case ks:return Math.floor((r+9)/10)*Math.floor((e+7)/8)*16;case Bs:return Math.floor((r+9)/10)*Math.floor((e+9)/10)*16;case zs:return Math.floor((r+11)/12)*Math.floor((e+9)/10)*16;case Hs:return Math.floor((r+11)/12)*Math.floor((e+11)/12)*16;case Vs:case Gs:case Ws:return Math.ceil(r/4)*Math.ceil(e/4)*16;case Xs:case js:return Math.ceil(r/4)*Math.ceil(e/4)*8;case Bn:case qs:return Math.ceil(r/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Ap(r){switch(r){case Vt:case ql:return{byteLength:1,components:1};case qr:case Yl:case hi:return{byteLength:2,components:1};case ps:case fs:return{byteLength:2,components:4};case li:case ds:case ci:return{byteLength:4,components:1};case $l:case Zl:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${r}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Qa}})),typeof window<"u"&&(window.__THREE__?Ne("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Qa);function zc(){let r=null,e=!1,t=null,i=null;function n(a,s){i=r.requestAnimationFrame(n),t(a,s)}return{start:function(){e!==!0&&t!==null&&r!==null&&(i=r.requestAnimationFrame(n),e=!0)},stop:function(){r!==null&&r.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(a){t=a},setContext:function(a){r=a}}}function Rp(r){const e=new WeakMap;function t(o,l){const c=o.array,d=o.usage,u=c.byteLength,h=r.createBuffer();r.bindBuffer(l,h),r.bufferData(l,c,d),o.onUploadCallback();let p;if(c instanceof Float32Array)p=r.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=r.HALF_FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=r.HALF_FLOAT:p=r.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=r.SHORT;else if(c instanceof Uint32Array)p=r.UNSIGNED_INT;else if(c instanceof Int32Array)p=r.INT;else if(c instanceof Int8Array)p=r.BYTE;else if(c instanceof Uint8Array)p=r.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=r.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){const d=l.array,u=l.updateRanges;if(r.bindBuffer(c,o),u.length===0)r.bufferSubData(c,0,d);else{u.sort((p,m)=>p.start-m.start);let h=0;for(let p=1;p<u.length;p++){const m=u[h],v=u[p];v.start<=m.start+m.count+1?m.count=Math.max(m.count,v.start+v.count-m.start):(++h,u[h]=v)}u.length=h+1;for(let p=0,m=u.length;p<m;p++){const v=u[p];r.bufferSubData(c,v.start*d.BYTES_PER_ELEMENT,d,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(r.deleteBuffer(l.buffer),e.delete(o))}function s(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const d=e.get(o);(!d||d.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:a,update:s}}var Cp=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lp=`#ifdef USE_ALPHAHASH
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
#endif`,Pp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Dp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Up=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Ip=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Np=`#ifdef USE_AOMAP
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
#endif`,Fp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Op=`#ifdef USE_BATCHING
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
#endif`,kp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Hp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Vp=`#ifdef USE_IRIDESCENCE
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
#endif`,Gp=`#ifdef USE_BUMPMAP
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
#endif`,Wp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,qp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,$p=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,Zp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,Jp=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,Kp=`#define PI 3.141592653589793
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
} // validated`,Qp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ef=`vec3 transformedNormal = objectNormal;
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
#endif`,tf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,rf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,nf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,af=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,sf="gl_FragColor = linearToOutputTexel( gl_FragColor );",of=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lf=`#ifdef USE_ENVMAP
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
#endif`,cf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,hf=`#ifdef USE_ENVMAP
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
#endif`,uf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,df=`#ifdef USE_ENVMAP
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
#endif`,pf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ff=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,vf=`#ifdef USE_GRADIENTMAP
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
}`,_f=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,yf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Mf=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Sf=`#ifdef USE_ENVMAP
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
#endif`,wf=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tf=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ef=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Af=`PhysicalMaterial material;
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
#endif`,Rf=`uniform sampler2D dfgLUT;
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
}`,Cf=`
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
#endif`,Lf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Pf=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Df=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Uf=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,If=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Nf=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ff=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Of=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Bf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zf=`#if defined( USE_POINTS_UV )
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
#endif`,Hf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Wf=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Xf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jf=`#ifdef USE_MORPHTARGETS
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
#endif`,qf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$f=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Jf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,Qf=`#ifdef USE_NORMALMAP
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
#endif`,em=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,im=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,am=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,om=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,lm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,cm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,um=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,pm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,fm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,mm=`float getShadowMask() {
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
}`,gm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vm=`#ifdef USE_SKINNING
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
#endif`,_m=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,xm=`#ifdef USE_SKINNING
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
#endif`,ym=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,bm=`#ifdef USE_TRANSMISSION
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
#endif`,Tm=`#ifdef USE_TRANSMISSION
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
#endif`,Em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Am=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Lm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Pm=`uniform sampler2D t2D;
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
}`,Dm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Um=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Im=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fm=`#include <common>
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
}`,Om=`#if DEPTH_PACKING == 3200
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
}`,km=`#define DISTANCE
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
}`,Bm=`#define DISTANCE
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
}`,zm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vm=`uniform float scale;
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
}`,Gm=`uniform vec3 diffuse;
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
}`,Wm=`#include <common>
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
}`,Xm=`uniform vec3 diffuse;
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
}`,jm=`#define LAMBERT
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
}`,qm=`#define LAMBERT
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
}`,Ym=`#define MATCAP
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
}`,$m=`#define MATCAP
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
}`,Zm=`#define NORMAL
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
}`,Jm=`#define NORMAL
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
}`,Km=`#define PHONG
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
}`,Qm=`#define PHONG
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
}`,eg=`#define STANDARD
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
}`,tg=`#define STANDARD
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
}`,ig=`#define TOON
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
}`,rg=`#define TOON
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
}`,ng=`uniform float size;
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
}`,ag=`uniform vec3 diffuse;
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
}`,sg=`#include <common>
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
}`,og=`uniform vec3 color;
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
}`,lg=`uniform float rotation;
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
}`,cg=`uniform vec3 diffuse;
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
}`,ze={alphahash_fragment:Cp,alphahash_pars_fragment:Lp,alphamap_fragment:Pp,alphamap_pars_fragment:Dp,alphatest_fragment:Up,alphatest_pars_fragment:Ip,aomap_fragment:Np,aomap_pars_fragment:Fp,batching_pars_vertex:Op,batching_vertex:kp,begin_vertex:Bp,beginnormal_vertex:zp,bsdfs:Hp,iridescence_fragment:Vp,bumpmap_pars_fragment:Gp,clipping_planes_fragment:Wp,clipping_planes_pars_fragment:Xp,clipping_planes_pars_vertex:jp,clipping_planes_vertex:qp,color_fragment:Yp,color_pars_fragment:$p,color_pars_vertex:Zp,color_vertex:Jp,common:Kp,cube_uv_reflection_fragment:Qp,defaultnormal_vertex:ef,displacementmap_pars_vertex:tf,displacementmap_vertex:rf,emissivemap_fragment:nf,emissivemap_pars_fragment:af,colorspace_fragment:sf,colorspace_pars_fragment:of,envmap_fragment:lf,envmap_common_pars_fragment:cf,envmap_pars_fragment:hf,envmap_pars_vertex:uf,envmap_physical_pars_fragment:Sf,envmap_vertex:df,fog_vertex:pf,fog_pars_vertex:ff,fog_fragment:mf,fog_pars_fragment:gf,gradientmap_pars_fragment:vf,lightmap_pars_fragment:_f,lights_lambert_fragment:xf,lights_lambert_pars_fragment:yf,lights_pars_begin:Mf,lights_toon_fragment:wf,lights_toon_pars_fragment:bf,lights_phong_fragment:Tf,lights_phong_pars_fragment:Ef,lights_physical_fragment:Af,lights_physical_pars_fragment:Rf,lights_fragment_begin:Cf,lights_fragment_maps:Lf,lights_fragment_end:Pf,lightprobes_pars_fragment:Df,logdepthbuf_fragment:Uf,logdepthbuf_pars_fragment:If,logdepthbuf_pars_vertex:Nf,logdepthbuf_vertex:Ff,map_fragment:Of,map_pars_fragment:kf,map_particle_fragment:Bf,map_particle_pars_fragment:zf,metalnessmap_fragment:Hf,metalnessmap_pars_fragment:Vf,morphinstance_vertex:Gf,morphcolor_vertex:Wf,morphnormal_vertex:Xf,morphtarget_pars_vertex:jf,morphtarget_vertex:qf,normal_fragment_begin:Yf,normal_fragment_maps:$f,normal_pars_fragment:Zf,normal_pars_vertex:Jf,normal_vertex:Kf,normalmap_pars_fragment:Qf,clearcoat_normal_fragment_begin:em,clearcoat_normal_fragment_maps:tm,clearcoat_pars_fragment:im,iridescence_pars_fragment:rm,opaque_fragment:nm,packing:am,premultiplied_alpha_fragment:sm,project_vertex:om,dithering_fragment:lm,dithering_pars_fragment:cm,roughnessmap_fragment:hm,roughnessmap_pars_fragment:um,shadowmap_pars_fragment:dm,shadowmap_pars_vertex:pm,shadowmap_vertex:fm,shadowmask_pars_fragment:mm,skinbase_vertex:gm,skinning_pars_vertex:vm,skinning_vertex:_m,skinnormal_vertex:xm,specularmap_fragment:ym,specularmap_pars_fragment:Mm,tonemapping_fragment:Sm,tonemapping_pars_fragment:wm,transmission_fragment:bm,transmission_pars_fragment:Tm,uv_pars_fragment:Em,uv_pars_vertex:Am,uv_vertex:Rm,worldpos_vertex:Cm,background_vert:Lm,background_frag:Pm,backgroundCube_vert:Dm,backgroundCube_frag:Um,cube_vert:Im,cube_frag:Nm,depth_vert:Fm,depth_frag:Om,distance_vert:km,distance_frag:Bm,equirect_vert:zm,equirect_frag:Hm,linedashed_vert:Vm,linedashed_frag:Gm,meshbasic_vert:Wm,meshbasic_frag:Xm,meshlambert_vert:jm,meshlambert_frag:qm,meshmatcap_vert:Ym,meshmatcap_frag:$m,meshnormal_vert:Zm,meshnormal_frag:Jm,meshphong_vert:Km,meshphong_frag:Qm,meshphysical_vert:eg,meshphysical_frag:tg,meshtoon_vert:ig,meshtoon_frag:rg,points_vert:ng,points_frag:ag,shadow_vert:sg,shadow_frag:og,sprite_vert:lg,sprite_frag:cg},ve={common:{diffuse:{value:new je(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ke}},envmap:{envMap:{value:null},envMapRotation:{value:new ke},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ke}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ke}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ke},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ke},normalScale:{value:new Ve(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ke},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ke}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ke}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ke}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new je(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new q},probesMax:{value:new q},probesResolution:{value:new q}},points:{diffuse:{value:new je(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0},uvTransform:{value:new ke}},sprite:{diffuse:{value:new je(16777215)},opacity:{value:1},center:{value:new Ve(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ke},alphaMap:{value:null},alphaMapTransform:{value:new ke},alphaTest:{value:0}}},fi={basic:{uniforms:Lt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.fog]),vertexShader:ze.meshbasic_vert,fragmentShader:ze.meshbasic_frag},lambert:{uniforms:Lt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new je(0)},envMapIntensity:{value:1}}]),vertexShader:ze.meshlambert_vert,fragmentShader:ze.meshlambert_frag},phong:{uniforms:Lt([ve.common,ve.specularmap,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,ve.lights,{emissive:{value:new je(0)},specular:{value:new je(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:ze.meshphong_vert,fragmentShader:ze.meshphong_frag},standard:{uniforms:Lt([ve.common,ve.envmap,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.roughnessmap,ve.metalnessmap,ve.fog,ve.lights,{emissive:{value:new je(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag},toon:{uniforms:Lt([ve.common,ve.aomap,ve.lightmap,ve.emissivemap,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.gradientmap,ve.fog,ve.lights,{emissive:{value:new je(0)}}]),vertexShader:ze.meshtoon_vert,fragmentShader:ze.meshtoon_frag},matcap:{uniforms:Lt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,ve.fog,{matcap:{value:null}}]),vertexShader:ze.meshmatcap_vert,fragmentShader:ze.meshmatcap_frag},points:{uniforms:Lt([ve.points,ve.fog]),vertexShader:ze.points_vert,fragmentShader:ze.points_frag},dashed:{uniforms:Lt([ve.common,ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ze.linedashed_vert,fragmentShader:ze.linedashed_frag},depth:{uniforms:Lt([ve.common,ve.displacementmap]),vertexShader:ze.depth_vert,fragmentShader:ze.depth_frag},normal:{uniforms:Lt([ve.common,ve.bumpmap,ve.normalmap,ve.displacementmap,{opacity:{value:1}}]),vertexShader:ze.meshnormal_vert,fragmentShader:ze.meshnormal_frag},sprite:{uniforms:Lt([ve.sprite,ve.fog]),vertexShader:ze.sprite_vert,fragmentShader:ze.sprite_frag},background:{uniforms:{uvTransform:{value:new ke},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ze.background_vert,fragmentShader:ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ke}},vertexShader:ze.backgroundCube_vert,fragmentShader:ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ze.cube_vert,fragmentShader:ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ze.equirect_vert,fragmentShader:ze.equirect_frag},distance:{uniforms:Lt([ve.common,ve.displacementmap,{referencePosition:{value:new q},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ze.distance_vert,fragmentShader:ze.distance_frag},shadow:{uniforms:Lt([ve.lights,ve.fog,{color:{value:new je(0)},opacity:{value:1}}]),vertexShader:ze.shadow_vert,fragmentShader:ze.shadow_frag}};fi.physical={uniforms:Lt([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ke},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ke},clearcoatNormalScale:{value:new Ve(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ke},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ke},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ke},sheen:{value:0},sheenColor:{value:new je(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ke},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ke},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ke},transmissionSamplerSize:{value:new Ve},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ke},attenuationDistance:{value:0},attenuationColor:{value:new je(0)},specularColor:{value:new je(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ke},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ke},anisotropyVector:{value:new Ve},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ke}}]),vertexShader:ze.meshphysical_vert,fragmentShader:ze.meshphysical_frag};const fa={r:0,b:0,g:0},hg=new lt,Hc=new ke;Hc.set(-1,0,0,0,1,0,0,0,1);function ug(r,e,t,i,n,a){const s=new je(0);let o=n===!0?0:1,l,c,d=null,u=0,h=null;function p(y){let w=y.isScene===!0?y.background:null;if(w&&w.isTexture){const _=y.backgroundBlurriness>0;w=e.get(w,_)}return w}function m(y){let w=!1;const _=p(y);_===null?g(s,o):_&&_.isColor&&(g(_,1),w=!0);const S=r.xr.getEnvironmentBlendMode();S==="additive"?t.buffers.color.setClear(0,0,0,1,a):S==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,a),(r.autoClear||w)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),r.clear(r.autoClearColor,r.autoClearDepth,r.autoClearStencil))}function v(y,w){const _=p(w);_&&(_.isCubeTexture||_.mapping===Dn)?(c===void 0&&(c=new Xt(new pn(1,1,1),new di({name:"BackgroundCubeMaterial",uniforms:Ar(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:Ut,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(S,b,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(c)),c.material.uniforms.envMap.value=_,c.material.uniforms.backgroundBlurriness.value=w.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(hg.makeRotationFromEuler(w.backgroundRotation)).transpose(),_.isCubeTexture&&_.isRenderTargetTexture===!1&&c.material.uniforms.backgroundRotation.value.premultiply(Hc),c.material.toneMapped=We.getTransfer(_.colorSpace)!==Ze,(d!==_||u!==_.version||h!==r.toneMapping)&&(c.material.needsUpdate=!0,d=_,u=_.version,h=r.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):_&&_.isTexture&&(l===void 0&&(l=new Xt(new Ca(2,2),new di({name:"BackgroundMaterial",uniforms:Ar(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=_,l.material.uniforms.backgroundIntensity.value=w.backgroundIntensity,l.material.toneMapped=We.getTransfer(_.colorSpace)!==Ze,_.matrixAutoUpdate===!0&&_.updateMatrix(),l.material.uniforms.uvTransform.value.copy(_.matrix),(d!==_||u!==_.version||h!==r.toneMapping)&&(l.material.needsUpdate=!0,d=_,u=_.version,h=r.toneMapping),l.layers.enableAll(),y.unshift(l,l.geometry,l.material,0,0,null))}function g(y,w){y.getRGB(fa,Ic(r)),t.buffers.color.setClear(fa.r,fa.g,fa.b,w,a)}function f(){c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return s},setClearColor:function(y,w=1){s.set(y),o=w,g(s,o)},getClearAlpha:function(){return o},setClearAlpha:function(y){o=y,g(s,o)},render:m,addToRenderList:v,dispose:f}}function dg(r,e){const t=r.getParameter(r.MAX_VERTEX_ATTRIBS),i={},n=h(null);let a=n,s=!1;function o(P,I,H,F,V){let K=!1;const E=u(P,F,H,I);a!==E&&(a=E,c(a.object)),K=p(P,F,H,V),K&&m(P,F,H,V),V!==null&&e.update(V,r.ELEMENT_ARRAY_BUFFER),(K||s)&&(s=!1,_(P,I,H,F),V!==null&&r.bindBuffer(r.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return r.createVertexArray()}function c(P){return r.bindVertexArray(P)}function d(P){return r.deleteVertexArray(P)}function u(P,I,H,F){const V=F.wireframe===!0;let K=i[I.id];K===void 0&&(K={},i[I.id]=K);const E=P.isInstancedMesh===!0?P.id:0;let N=K[E];N===void 0&&(N={},K[E]=N);let D=N[H.id];D===void 0&&(D={},N[H.id]=D);let U=D[V];return U===void 0&&(U=h(l()),D[V]=U),U}function h(P){const I=[],H=[],F=[];for(let V=0;V<t;V++)I[V]=0,H[V]=0,F[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:H,attributeDivisors:F,object:P,attributes:{},index:null}}function p(P,I,H,F){const V=a.attributes,K=I.attributes;let E=0;const N=H.getAttributes();for(const D in N)if(N[D].location>=0){const U=V[D];let X=K[D];if(X===void 0&&(D==="instanceMatrix"&&P.instanceMatrix&&(X=P.instanceMatrix),D==="instanceColor"&&P.instanceColor&&(X=P.instanceColor)),U===void 0||U.attribute!==X||X&&U.data!==X.data)return!0;E++}return a.attributesNum!==E||a.index!==F}function m(P,I,H,F){const V={},K=I.attributes;let E=0;const N=H.getAttributes();for(const D in N)if(N[D].location>=0){let U=K[D];U===void 0&&(D==="instanceMatrix"&&P.instanceMatrix&&(U=P.instanceMatrix),D==="instanceColor"&&P.instanceColor&&(U=P.instanceColor));const X={};X.attribute=U,U&&U.data&&(X.data=U.data),V[D]=X,E++}a.attributes=V,a.attributesNum=E,a.index=F}function v(){const P=a.newAttributes;for(let I=0,H=P.length;I<H;I++)P[I]=0}function g(P){f(P,0)}function f(P,I){const H=a.newAttributes,F=a.enabledAttributes,V=a.attributeDivisors;H[P]=1,F[P]===0&&(r.enableVertexAttribArray(P),F[P]=1),V[P]!==I&&(r.vertexAttribDivisor(P,I),V[P]=I)}function y(){const P=a.newAttributes,I=a.enabledAttributes;for(let H=0,F=I.length;H<F;H++)I[H]!==P[H]&&(r.disableVertexAttribArray(H),I[H]=0)}function w(P,I,H,F,V,K,E){E===!0?r.vertexAttribIPointer(P,I,H,V,K):r.vertexAttribPointer(P,I,H,F,V,K)}function _(P,I,H,F){v();const V=F.attributes,K=H.getAttributes(),E=I.defaultAttributeValues;for(const N in K){const D=K[N];if(D.location>=0){let U=V[N];if(U===void 0&&(N==="instanceMatrix"&&P.instanceMatrix&&(U=P.instanceMatrix),N==="instanceColor"&&P.instanceColor&&(U=P.instanceColor)),U!==void 0){const X=U.normalized,te=U.itemSize,ee=e.get(U);if(ee===void 0)continue;const se=ee.buffer,re=ee.type,me=ee.bytesPerElement,Y=re===r.INT||re===r.UNSIGNED_INT||U.gpuType===ds;if(U.isInterleavedBufferAttribute){const Q=U.data,ne=Q.stride,Me=U.offset;if(Q.isInstancedInterleavedBuffer){for(let _e=0;_e<D.locationSize;_e++)f(D.location+_e,Q.meshPerAttribute);P.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let _e=0;_e<D.locationSize;_e++)g(D.location+_e);r.bindBuffer(r.ARRAY_BUFFER,se);for(let _e=0;_e<D.locationSize;_e++)w(D.location+_e,te/D.locationSize,re,X,ne*me,(Me+te/D.locationSize*_e)*me,Y)}else{if(U.isInstancedBufferAttribute){for(let Q=0;Q<D.locationSize;Q++)f(D.location+Q,U.meshPerAttribute);P.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=U.meshPerAttribute*U.count)}else for(let Q=0;Q<D.locationSize;Q++)g(D.location+Q);r.bindBuffer(r.ARRAY_BUFFER,se);for(let Q=0;Q<D.locationSize;Q++)w(D.location+Q,te/D.locationSize,re,X,te*me,te/D.locationSize*Q*me,Y)}}else if(E!==void 0){const X=E[N];if(X!==void 0)switch(X.length){case 2:r.vertexAttrib2fv(D.location,X);break;case 3:r.vertexAttrib3fv(D.location,X);break;case 4:r.vertexAttrib4fv(D.location,X);break;default:r.vertexAttrib1fv(D.location,X)}}}}y()}function S(){A();for(const P in i){const I=i[P];for(const H in I){const F=I[H];for(const V in F){const K=F[V];for(const E in K)d(K[E].object),delete K[E];delete F[V]}}delete i[P]}}function b(P){if(i[P.id]===void 0)return;const I=i[P.id];for(const H in I){const F=I[H];for(const V in F){const K=F[V];for(const E in K)d(K[E].object),delete K[E];delete F[V]}}delete i[P.id]}function R(P){for(const I in i){const H=i[I];for(const F in H){const V=H[F];if(V[P.id]===void 0)continue;const K=V[P.id];for(const E in K)d(K[E].object),delete K[E];delete V[P.id]}}}function x(P){for(const I in i){const H=i[I],F=P.isInstancedMesh===!0?P.id:0,V=H[F];if(V!==void 0){for(const K in V){const E=V[K];for(const N in E)d(E[N].object),delete E[N];delete V[K]}delete H[F],Object.keys(H).length===0&&delete i[I]}}}function A(){C(),s=!0,a!==n&&(a=n,c(a.object))}function C(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:A,resetDefaultState:C,dispose:S,releaseStatesOfGeometry:b,releaseStatesOfObject:x,releaseStatesOfProgram:R,initAttributes:v,enableAttribute:g,disableUnusedAttributes:y}}function pg(r,e,t){let i;function n(l){i=l}function a(l,c){r.drawArrays(i,l,c),t.update(c,i,1)}function s(l,c,d){d!==0&&(r.drawArraysInstanced(i,l,c,d),t.update(c,i,d))}function o(l,c,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,c,0,d);let u=0;for(let h=0;h<d;h++)u+=c[h];t.update(u,i,1)}this.setMode=n,this.render=a,this.renderInstances=s,this.renderMultiDraw=o}function fg(r,e,t,i){let n;function a(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){const R=e.get("EXT_texture_filter_anisotropic");n=r.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function s(R){return!(R!==Jt&&i.convert(R)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){const x=R===hi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(R!==Vt&&R!==ci&&!x&&i.convert(R)!==r.getParameter(r.IMPLEMENTATION_COLOR_READ_TYPE))}function l(R){if(R==="highp"){if(r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.HIGH_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&r.getShaderPrecisionFormat(r.VERTEX_SHADER,r.MEDIUM_FLOAT).precision>0&&r.getShaderPrecisionFormat(r.FRAGMENT_SHADER,r.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const d=l(c);d!==c&&(Ne("WebGLRenderer:",c,"not supported, using",d,"instead."),c=d);const u=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&h===!1&&Ne("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const p=r.getParameter(r.MAX_TEXTURE_IMAGE_UNITS),m=r.getParameter(r.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=r.getParameter(r.MAX_TEXTURE_SIZE),g=r.getParameter(r.MAX_CUBE_MAP_TEXTURE_SIZE),f=r.getParameter(r.MAX_VERTEX_ATTRIBS),y=r.getParameter(r.MAX_VERTEX_UNIFORM_VECTORS),w=r.getParameter(r.MAX_VARYING_VECTORS),_=r.getParameter(r.MAX_FRAGMENT_UNIFORM_VECTORS),S=r.getParameter(r.MAX_SAMPLES),b=r.getParameter(r.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:s,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:m,maxTextureSize:v,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:y,maxVaryings:w,maxFragmentUniforms:_,maxSamples:S,samples:b}}function mg(r){const e=this;let t=null,i=0,n=!1,a=!1;const s=new Vi,o=new ke,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,h){const p=u.length!==0||h||i!==0||n;return n=h,i=u.length,p},this.beginShadows=function(){a=!0,d(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,h){t=d(u,h,0)},this.setState=function(u,h,p){const m=u.clippingPlanes,v=u.clipIntersection,g=u.clipShadows,f=r.get(u);if(!n||m===null||m.length===0||a&&!g)a?d(null):c();else{const y=a?0:i,w=y*4;let _=f.clippingState||null;l.value=_,_=d(m,h,w,p);for(let S=0;S!==w;++S)_[S]=t[S];f.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function d(u,h,p,m){const v=u!==null?u.length:0;let g=null;if(v!==0){if(g=l.value,m!==!0||g===null){const f=p+v*4,y=h.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<f)&&(g=new Float32Array(f));for(let w=0,_=p;w!==v;++w,_+=4)s.copy(u[w]).applyMatrix4(y,o),s.normal.toArray(g,_),g[_+3]=s.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,g}}const Lr=4,gg=6,vg=20,_g=256,cn=new kc,Vc=new je;let wo=null,bo=0,To=0,Eo=!1;const xg=new q,ar=new q;class Gc{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,n=100,a={}){const{size:s=256,position:o=xg}=a;wo=this._renderer.getRenderTarget(),bo=this._renderer.getActiveCubeFace(),To=this._renderer.getActiveMipmapLevel(),Eo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(s);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,n,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Xc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(wo,bo,To),this._renderer.xr.enabled=Eo,e.scissorTest=!1,Pr(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ji||e.mapping===pr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),wo=this._renderer.getRenderTarget(),bo=this._renderer.getActiveCubeFace(),To=this._renderer.getActiveMipmapLevel(),Eo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:xt,minFilter:xt,generateMipmaps:!1,type:hi,format:Jt,colorSpace:$r,depthBuffer:!1},n=Wc(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Wc(e,t,i);const{_lodMax:a}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=yg(a)),this._blurMaterial=Sg(a,e,t),this._ggxMaterial=Mg(a,e,t)}return n}_compileMaterial(e){const t=new Xt(new Pt,e);this._renderer.compile(t,cn)}_sceneToCubeUV(e,t,i,n,a){const s=new jt(90,1,t,i),o=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],c=this._renderer,d=c.autoClear,u=c.toneMapping;c.getClearColor(Vc),c.toneMapping=oi,c.autoClear=!1,c.state.buffers.depth.getReversed()&&(c.setRenderTarget(n),c.clearDepth(),c.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new Xt(new pn,new Mc({name:"PMREM.Background",side:Ut,depthWrite:!1,depthTest:!1})));const h=this._backgroundBox,p=h.material;let m=!1;const v=e.background;v?v.isColor&&(p.color.copy(v),e.background=null,m=!0):(p.color.copy(Vc),m=!0);for(let g=0;g<6;g++){const f=g%3;f===0?(s.up.set(0,o[g],0),s.position.set(a.x,a.y,a.z),s.lookAt(a.x+l[g],a.y,a.z)):f===1?(s.up.set(0,0,o[g]),s.position.set(a.x,a.y,a.z),s.lookAt(a.x,a.y+l[g],a.z)):(s.up.set(0,o[g],0),s.position.set(a.x,a.y,a.z),s.lookAt(a.x,a.y,a.z+l[g]));const y=this._cubeSize;Pr(n,f*y,g>2?y:0,y,y),c.setRenderTarget(n),m&&c.render(h,s),c.render(e,s)}c.toneMapping=u,c.autoClear=d,e.background=v}_textureToCubeUV(e,t){const i=this._renderer,n=e.mapping===Ji||e.mapping===pr;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=jc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Xc());const a=n?this._cubemapMaterial:this._equirectMaterial,s=this._lodMeshes[0];s.material=a;const o=a.uniforms;o.envMap.value=e;const l=this._cubeSize;Pr(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(s,cn)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const n=this._lodMeshes.length;for(let a=1;a<n;a++)this._applyGGXFilter(e,a-1,a);t.autoClear=i}_applyGGXFilter(e,t,i){const n=this._renderer,a=this._pingPongRenderTarget,s=this._ggxMaterial,o=this._lodMeshes[i];o.material=s;const l=s.uniforms,c=i/(this._lodMeshes.length-1),d=t/(this._lodMeshes.length-1),u=Math.sqrt(c*c-d*d),h=c*1.25,p=u*h,{_lodMax:m}=this,v=this._sizeLods[i],g=3*v*(i>m-Lr?i-m+Lr:0),f=4*(this._cubeSize-v);l.envMap.value=e.texture,l.roughness.value=p,l.mipInt.value=m-t,Pr(a,g,f,3*v,2*v),n.setRenderTarget(a),n.render(o,cn),l.envMap.value=a.texture,l.roughness.value=0,l.mipInt.value=m-i,Pr(e,g,f,3*v,2*v),n.setRenderTarget(e),n.render(o,cn)}_blur(e,t,i,n){const a=this._pingPongRenderTarget,s=Math.min(n,Math.PI)/Math.SQRT2;this._blurPass(e,a,t,i,s),this._blurPass(a,e,i,i,s)}_blurPass(e,t,i,n,a){const s=this._renderer,o=this._blurMaterial,l=this._lodMeshes[n];l.material=o;const c=o.uniforms;c.envMap.value=e.texture,c.sigma.value=a,c.mipInt.value=this._lodMax-i;const d=this._sizeLods[n],u=3*d*(n>this._lodMax-Lr?n-this._lodMax+Lr:0),h=4*(this._cubeSize-d);Pr(t,u,h,3*d,2*d),s.setRenderTarget(t),s.render(l,cn)}}function yg(r){const e=[],t=[];let i=r;const n=r-Lr+1+gg;for(let a=0;a<n;a++){const s=Math.pow(2,i);e.push(s);const o=1/(s-2),l=-o,c=1+o,d=[l,l,c,l,c,c,l,l,c,c,l,c],u=6,h=6,p=3,m=new Float32Array(p*h*u),v=new Float32Array(p*h*u);for(let f=0;f<u;f++){const y=f%3*2/3-1,w=f>2?0:-1,_=[y,w,0,y+2/3,w,0,y+2/3,w+1,0,y,w,0,y+2/3,w+1,0,y,w+1,0];m.set(_,p*h*f);for(let S=0;S<h;S++){const b=d[S*2]*2-1,R=d[S*2+1]*2-1;f===0?ar.set(1,R,b):f===1?ar.set(-b,1,-R):f===2?ar.set(-b,R,1):f===3?ar.set(-1,R,-b):f===4?ar.set(-b,-1,R):ar.set(b,R,-1),ar.toArray(v,(f*h+S)*p)}}const g=new Pt;g.setAttribute("position",new at(m,p)),g.setAttribute("outputDirection",new at(v,p)),t.push(new Xt(g,null)),i>Lr&&i--}return{lodMeshes:t,sizeLods:e}}function Wc(r,e,t){const i=new Kt(r,e,t);return i.texture.mapping=Dn,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Pr(r,e,t,i,n){r.viewport.set(e,t,i,n),r.scissor.set(e,t,i,n)}function Mg(r,e,t){return new di({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:_g,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:ma(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Sg(r,e,t){return new di({name:"SphericalGaussianBlur",defines:{SAMPLES:vg,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${r}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:ma(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function Xc(){return new di({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:ma(),fragmentShader:`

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
		`,blending:xi,depthTest:!1,depthWrite:!1})}function jc(){return new di({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:ma(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:xi,depthTest:!1,depthWrite:!1})}function ma(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class qc extends Kt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},n=[i,i,i,i,i,i];this.texture=new Lc(n),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new pn(5,5,5),a=new di({name:"CubemapFromEquirect",uniforms:Ar(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ut,blending:xi});a.uniforms.tEquirect.value=t;const s=new Xt(n,a),o=t.minFilter;return t.minFilter===Si&&(t.minFilter=xt),new Tp(1,10,this).update(e,s),t.minFilter=o,s.geometry.dispose(),s.material.dispose(),this}clear(e,t=!0,i=!0,n=!0){const a=e.getRenderTarget();for(let s=0;s<6;s++)e.setRenderTarget(this,s),e.clear(t,i,n);e.setRenderTarget(a)}}function wg(r){let e=new WeakMap,t=new WeakMap,i=null;function n(h,p=!1){return h==null?null:p?s(h):a(h)}function a(h){if(h&&h.isTexture){const p=h.mapping;if(p===os||p===ls)if(e.has(h)){const m=e.get(h).texture;return o(m,h.mapping)}else{const m=h.image;if(m&&m.height>0){const v=new qc(m.height);return v.fromEquirectangularTexture(r,h),e.set(h,v),h.addEventListener("dispose",c),o(v.texture,h.mapping)}else return null}}return h}function s(h){if(h&&h.isTexture){const p=h.mapping,m=p===os||p===ls,v=p===Ji||p===pr;if(m||v){let g=t.get(h);const f=g!==void 0?g.texture.pmremVersion:0;if(h.isRenderTargetTexture&&h.pmremVersion!==f)return i===null&&(i=new Gc(r)),g=m?i.fromEquirectangular(h,g):i.fromCubemap(h,g),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),g.texture;if(g!==void 0)return g.texture;{const y=h.image;return m&&y&&y.height>0||v&&y&&l(y)?(i===null&&(i=new Gc(r)),g=m?i.fromEquirectangular(h):i.fromCubemap(h),g.texture.pmremVersion=h.pmremVersion,t.set(h,g),h.addEventListener("dispose",d),g.texture):null}}}return h}function o(h,p){return p===os?h.mapping=Ji:p===ls&&(h.mapping=pr),h}function l(h){let p=0;const m=6;for(let v=0;v<m;v++)h[v]!==void 0&&p++;return p===m}function c(h){const p=h.target;p.removeEventListener("dispose",c);const m=e.get(p);m!==void 0&&(e.delete(p),m.dispose())}function d(h){const p=h.target;p.removeEventListener("dispose",d);const m=t.get(p);m!==void 0&&(t.delete(p),m.dispose())}function u(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:n,dispose:u}}function bg(r){const e={};function t(i){if(e[i]!==void 0)return e[i];const n=r.getExtension(i);return e[i]=n,n}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const n=t(i);return n===null&&fr("WebGLRenderer: "+i+" extension not supported."),n}}}function Tg(r,e,t,i){const n={},a=new WeakMap;function s(u){const h=u.target;h.index!==null&&e.remove(h.index);for(const m in h.attributes)e.remove(h.attributes[m]);h.removeEventListener("dispose",s),delete n[h.id];const p=a.get(h);p&&(e.remove(p),a.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(u,h){return n[h.id]===!0||(h.addEventListener("dispose",s),n[h.id]=!0,t.memory.geometries++),h}function l(u){const h=u.attributes;for(const p in h)e.update(h[p],r.ARRAY_BUFFER)}function c(u){const h=[],p=u.index,m=u.attributes.position;let v=0;if(m===void 0)return;if(p!==null){const y=p.array;v=p.version;for(let w=0,_=y.length;w<_;w+=3){const S=y[w+0],b=y[w+1],R=y[w+2];h.push(S,b,b,R,R,S)}}else{const y=m.array;v=m.version;for(let w=0,_=y.length/3-1;w<_;w+=3){const S=w+0,b=w+1,R=w+2;h.push(S,b,b,R,R,S)}}const g=new(m.count>=65535?xc:_c)(h,1);g.version=v;const f=a.get(u);f&&e.remove(f),a.set(u,g)}function d(u){const h=a.get(u);if(h){const p=u.index;p!==null&&h.version<p.version&&c(u)}else c(u);return a.get(u)}return{get:o,update:l,getWireframeAttribute:d}}function Eg(r,e,t){let i;function n(u){i=u}let a,s;function o(u){a=u.type,s=u.bytesPerElement}function l(u,h){r.drawElements(i,h,a,u*s),t.update(h,i,1)}function c(u,h,p){p!==0&&(r.drawElementsInstanced(i,h,a,u*s,p),t.update(h,i,p))}function d(u,h,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,h,0,a,u,0,p);let m=0;for(let v=0;v<p;v++)m+=h[v];t.update(m,i,1)}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=d}function Ag(r){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,s,o){switch(t.calls++,s){case r.TRIANGLES:t.triangles+=o*(a/3);break;case r.LINES:t.lines+=o*(a/2);break;case r.LINE_STRIP:t.lines+=o*(a-1);break;case r.LINE_LOOP:t.lines+=o*a;break;case r.POINTS:t.points+=o*a;break;default:qe("WebGLInfo: Unknown draw mode:",s);break}}function n(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:n,update:i}}function Rg(r,e,t){const i=new WeakMap,n=new et;function a(s,o,l){const c=s.morphTargetInfluences,d=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=d!==void 0?d.length:0;let h=i.get(o);if(h===void 0||h.count!==u){let p=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",p)};h!==void 0&&h.texture.dispose();const m=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,g=o.morphAttributes.color!==void 0,f=o.morphAttributes.position||[],y=o.morphAttributes.normal||[],w=o.morphAttributes.color||[];let _=0;m===!0&&(_=1),v===!0&&(_=2),g===!0&&(_=3);let S=o.attributes.position.count*_,b=1;S>e.maxTextureSize&&(b=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);const R=new Float32Array(S*b*4*u),x=new oc(R,S,b,u);x.type=ci,x.needsUpdate=!0;const A=_*4;for(let C=0;C<u;C++){const P=f[C],I=y[C],H=w[C],F=S*b*4*C;for(let V=0;V<P.count;V++){const K=V*A;m===!0&&(n.fromBufferAttribute(P,V),R[F+K+0]=n.x,R[F+K+1]=n.y,R[F+K+2]=n.z,R[F+K+3]=0),v===!0&&(n.fromBufferAttribute(I,V),R[F+K+4]=n.x,R[F+K+5]=n.y,R[F+K+6]=n.z,R[F+K+7]=0),g===!0&&(n.fromBufferAttribute(H,V),R[F+K+8]=n.x,R[F+K+9]=n.y,R[F+K+10]=n.z,R[F+K+11]=H.itemSize===4?n.w:1)}}h={count:u,texture:x,size:new Ve(S,b)},i.set(o,h),o.addEventListener("dispose",p)}if(s.isInstancedMesh===!0&&s.morphTexture!==null)l.getUniforms().setValue(r,"morphTexture",s.morphTexture,t);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];const m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(r,"morphTargetBaseInfluence",m),l.getUniforms().setValue(r,"morphTargetInfluences",c)}l.getUniforms().setValue(r,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(r,"morphTargetsTextureSize",h.size)}return{update:a}}function Cg(r,e,t,i,n){let a=new WeakMap;function s(c){const d=n.render.frame,u=c.geometry,h=e.get(c,u);if(a.get(h)!==d&&(e.update(h),a.set(h,d)),c.isInstancedMesh&&(c.hasEventListener("dispose",l)===!1&&c.addEventListener("dispose",l),a.get(c)!==d&&(t.update(c.instanceMatrix,r.ARRAY_BUFFER),c.instanceColor!==null&&t.update(c.instanceColor,r.ARRAY_BUFFER),a.set(c,d))),c.isSkinnedMesh){const p=c.skeleton;a.get(p)!==d&&(p.update(),a.set(p,d))}return h}function o(){a=new WeakMap}function l(c){const d=c.target;d.removeEventListener("dispose",l),i.releaseStatesOfObject(d),t.remove(d.instanceMatrix),d.instanceColor!==null&&t.remove(d.instanceColor)}return{update:s,dispose:o}}const Lg={[Bl]:"LINEAR_TONE_MAPPING",[zl]:"REINHARD_TONE_MAPPING",[Hl]:"CINEON_TONE_MAPPING",[Vl]:"ACES_FILMIC_TONE_MAPPING",[Wl]:"AGX_TONE_MAPPING",[Xl]:"NEUTRAL_TONE_MAPPING",[Gl]:"CUSTOM_TONE_MAPPING"};function Pg(r,e,t,i,n,a){const s=new Kt(e,t,{type:r,depthBuffer:n,stencilBuffer:a,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null;const c=new Pt;c.setAttribute("position",new ii([-1,3,0,-1,-1,0,3,-1,0],3)),c.setAttribute("uv",new ii([0,2,0,0,2,0],2));const d=new ua({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),u=new Xt(c,d),h=new kc(-1,1,1,-1,0,1);let p=null,m=null,v=!1,g,f=null,y=[],w=!1;this.setSize=function(_,S){s.setSize(_,S),o!==null&&o.setSize(_,S),l!==null&&l.setSize(_,S);for(let b=0;b<y.length;b++){const R=y[b];R.setSize&&R.setSize(_,S)}},this.setEffects=function(_){y=_,w=y.length>0&&y[0].isRenderPass===!0;const S=s.width,b=s.height;y.length>0&&o===null&&(o=new Kt(S,b,{type:hi,depthBuffer:!1,stencilBuffer:!1}),l=new Kt(S,b,{type:hi,depthBuffer:!1,stencilBuffer:!1}));for(let R=0;R<y.length;R++){const x=y[R];x.setSize&&x.setSize(S,b)}},this.begin=function(_,S){if(v||_.toneMapping===oi&&y.length===0)return!1;if(f=S,S!==null){const b=S.width,R=S.height;(s.width!==b||s.height!==R)&&this.setSize(b,R)}return w===!1&&_.setRenderTarget(s),g=_.toneMapping,_.toneMapping=oi,!0},this.hasRenderPass=function(){return w},this.end=function(_,S){_.toneMapping=g,v=!0;let b=s,R=o;for(let x=0;x<y.length;x++){const A=y[x];A.enabled!==!1&&(A.render(_,R,b,S),A.needsSwap!==!1&&(b=R,R=R===o?l:o))}if(p!==_.outputColorSpace||m!==_.toneMapping){p=_.outputColorSpace,m=_.toneMapping,d.defines={},We.getTransfer(p)===Ze&&(d.defines.SRGB_TRANSFER="");const x=Lg[m];x&&(d.defines[x]=""),d.needsUpdate=!0}d.uniforms.tDiffuse.value=b.texture,_.setRenderTarget(f),_.render(u,h),f=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){s.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),c.dispose(),d.dispose()}}const Yc=new Rt,Ao=new ln(1,1),$c=new oc,Zc=new Jd,Jc=new Lc,Kc=[],Qc=[],eh=new Float32Array(16),th=new Float32Array(9),ih=new Float32Array(4);function Dr(r,e,t){const i=r[0];if(i<=0||i>0)return r;const n=e*t;let a=Kc[n];if(a===void 0&&(a=new Float32Array(n),Kc[n]=a),e!==0){i.toArray(a,0);for(let s=1,o=0;s!==e;++s)o+=t,r[s].toArray(a,o)}return a}function gt(r,e){if(r.length!==e.length)return!1;for(let t=0,i=r.length;t<i;t++)if(r[t]!==e[t])return!1;return!0}function vt(r,e){for(let t=0,i=e.length;t<i;t++)r[t]=e[t]}function ga(r,e){let t=Qc[e];t===void 0&&(t=new Int32Array(e),Qc[e]=t);for(let i=0;i!==e;++i)t[i]=r.allocateTextureUnit();return t}function Dg(r,e){const t=this.cache;t[0]!==e&&(r.uniform1f(this.addr,e),t[0]=e)}function Ug(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gt(t,e))return;r.uniform2fv(this.addr,e),vt(t,e)}}function Ig(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(r.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(gt(t,e))return;r.uniform3fv(this.addr,e),vt(t,e)}}function Ng(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gt(t,e))return;r.uniform4fv(this.addr,e),vt(t,e)}}function Fg(r,e){const t=this.cache,i=e.elements;if(i===void 0){if(gt(t,e))return;r.uniformMatrix2fv(this.addr,!1,e),vt(t,e)}else{if(gt(t,i))return;ih.set(i),r.uniformMatrix2fv(this.addr,!1,ih),vt(t,i)}}function Og(r,e){const t=this.cache,i=e.elements;if(i===void 0){if(gt(t,e))return;r.uniformMatrix3fv(this.addr,!1,e),vt(t,e)}else{if(gt(t,i))return;th.set(i),r.uniformMatrix3fv(this.addr,!1,th),vt(t,i)}}function kg(r,e){const t=this.cache,i=e.elements;if(i===void 0){if(gt(t,e))return;r.uniformMatrix4fv(this.addr,!1,e),vt(t,e)}else{if(gt(t,i))return;eh.set(i),r.uniformMatrix4fv(this.addr,!1,eh),vt(t,i)}}function Bg(r,e){const t=this.cache;t[0]!==e&&(r.uniform1i(this.addr,e),t[0]=e)}function zg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gt(t,e))return;r.uniform2iv(this.addr,e),vt(t,e)}}function Hg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gt(t,e))return;r.uniform3iv(this.addr,e),vt(t,e)}}function Vg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gt(t,e))return;r.uniform4iv(this.addr,e),vt(t,e)}}function Gg(r,e){const t=this.cache;t[0]!==e&&(r.uniform1ui(this.addr,e),t[0]=e)}function Wg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(r.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(gt(t,e))return;r.uniform2uiv(this.addr,e),vt(t,e)}}function Xg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(r.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(gt(t,e))return;r.uniform3uiv(this.addr,e),vt(t,e)}}function jg(r,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(r.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(gt(t,e))return;r.uniform4uiv(this.addr,e),vt(t,e)}}function qg(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n);let a;this.type===r.SAMPLER_2D_SHADOW?(Ao.compareFunction=t.isReversedDepthBuffer()?Zs:$s,a=Ao):a=Yc,t.setTexture2D(e||a,n)}function Yg(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture3D(e||Zc,n)}function $g(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTextureCube(e||Jc,n)}function Zg(r,e,t){const i=this.cache,n=t.allocateTextureUnit();i[0]!==n&&(r.uniform1i(this.addr,n),i[0]=n),t.setTexture2DArray(e||$c,n)}function Jg(r){switch(r){case 5126:return Dg;case 35664:return Ug;case 35665:return Ig;case 35666:return Ng;case 35674:return Fg;case 35675:return Og;case 35676:return kg;case 5124:case 35670:return Bg;case 35667:case 35671:return zg;case 35668:case 35672:return Hg;case 35669:case 35673:return Vg;case 5125:return Gg;case 36294:return Wg;case 36295:return Xg;case 36296:return jg;case 35678:case 36198:case 36298:case 36306:case 35682:return qg;case 35679:case 36299:case 36307:return Yg;case 35680:case 36300:case 36308:case 36293:return $g;case 36289:case 36303:case 36311:case 36292:return Zg}}function Kg(r,e){r.uniform1fv(this.addr,e)}function Qg(r,e){const t=Dr(e,this.size,2);r.uniform2fv(this.addr,t)}function e0(r,e){const t=Dr(e,this.size,3);r.uniform3fv(this.addr,t)}function t0(r,e){const t=Dr(e,this.size,4);r.uniform4fv(this.addr,t)}function i0(r,e){const t=Dr(e,this.size,4);r.uniformMatrix2fv(this.addr,!1,t)}function r0(r,e){const t=Dr(e,this.size,9);r.uniformMatrix3fv(this.addr,!1,t)}function n0(r,e){const t=Dr(e,this.size,16);r.uniformMatrix4fv(this.addr,!1,t)}function a0(r,e){r.uniform1iv(this.addr,e)}function s0(r,e){r.uniform2iv(this.addr,e)}function o0(r,e){r.uniform3iv(this.addr,e)}function l0(r,e){r.uniform4iv(this.addr,e)}function c0(r,e){r.uniform1uiv(this.addr,e)}function h0(r,e){r.uniform2uiv(this.addr,e)}function u0(r,e){r.uniform3uiv(this.addr,e)}function d0(r,e){r.uniform4uiv(this.addr,e)}function p0(r,e,t){const i=this.cache,n=e.length,a=ga(t,n);gt(i,a)||(r.uniform1iv(this.addr,a),vt(i,a));let s;this.type===r.SAMPLER_2D_SHADOW?s=Ao:s=Yc;for(let o=0;o!==n;++o)t.setTexture2D(e[o]||s,a[o])}function f0(r,e,t){const i=this.cache,n=e.length,a=ga(t,n);gt(i,a)||(r.uniform1iv(this.addr,a),vt(i,a));for(let s=0;s!==n;++s)t.setTexture3D(e[s]||Zc,a[s])}function m0(r,e,t){const i=this.cache,n=e.length,a=ga(t,n);gt(i,a)||(r.uniform1iv(this.addr,a),vt(i,a));for(let s=0;s!==n;++s)t.setTextureCube(e[s]||Jc,a[s])}function g0(r,e,t){const i=this.cache,n=e.length,a=ga(t,n);gt(i,a)||(r.uniform1iv(this.addr,a),vt(i,a));for(let s=0;s!==n;++s)t.setTexture2DArray(e[s]||$c,a[s])}function v0(r){switch(r){case 5126:return Kg;case 35664:return Qg;case 35665:return e0;case 35666:return t0;case 35674:return i0;case 35675:return r0;case 35676:return n0;case 5124:case 35670:return a0;case 35667:case 35671:return s0;case 35668:case 35672:return o0;case 35669:case 35673:return l0;case 5125:return c0;case 36294:return h0;case 36295:return u0;case 36296:return d0;case 35678:case 36198:case 36298:case 36306:case 35682:return p0;case 35679:case 36299:case 36307:return f0;case 35680:case 36300:case 36308:case 36293:return m0;case 36289:case 36303:case 36311:case 36292:return g0}}class _0{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Jg(t.type)}}class x0{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=v0(t.type)}}class y0{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const n=this.seq;for(let a=0,s=n.length;a!==s;++a){const o=n[a];o.setValue(e,t[o.id],i)}}}const Ro=/(\w+)(\])?(\[|\.)?/g;function rh(r,e){r.seq.push(e),r.map[e.id]=e}function M0(r,e,t){const i=r.name,n=i.length;for(Ro.lastIndex=0;;){const a=Ro.exec(i),s=Ro.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&s+2===n){rh(t,c===void 0?new _0(o,r,e):new x0(o,r,e));break}else{let d=t.map[o];d===void 0&&(d=new y0(o),rh(t,d)),t=d}}}class va{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){const o=e.getActiveUniform(t,s),l=e.getUniformLocation(t,o.name);M0(o,l,this)}const n=[],a=[];for(const s of this.seq)s.type===e.SAMPLER_2D_SHADOW||s.type===e.SAMPLER_CUBE_SHADOW||s.type===e.SAMPLER_2D_ARRAY_SHADOW?n.push(s):a.push(s);n.length>0&&(this.seq=n.concat(a))}setValue(e,t,i,n){const a=this.map[t];a!==void 0&&a.setValue(e,i,n)}setOptional(e,t,i){const n=t[i];n!==void 0&&this.setValue(e,i,n)}static upload(e,t,i,n){for(let a=0,s=t.length;a!==s;++a){const o=t[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,n)}}static seqWithValue(e,t){const i=[];for(let n=0,a=e.length;n!==a;++n){const s=e[n];s.id in t&&i.push(s)}return i}}function nh(r,e,t){const i=r.createShader(e);return r.shaderSource(i,t),r.compileShader(i),i}const S0=37297;let w0=0;function b0(r,e){const t=r.split(`
`),i=[],n=Math.max(e-6,0),a=Math.min(e+6,t.length);for(let s=n;s<a;s++){const o=s+1;i.push(`${o===e?">":" "} ${o}: ${t[s]}`)}return i.join(`
`)}const ah=new ke;function T0(r){We._getMatrix(ah,We.workingColorSpace,r);const e=`mat3( ${ah.elements.map(t=>t.toFixed(4))} )`;switch(We.getTransfer(r)){case zn:return[e,"LinearTransferOETF"];case Ze:return[e,"sRGBTransferOETF"];default:return Ne("WebGLProgram: Unsupported color space: ",r),[e,"LinearTransferOETF"]}}function sh(r,e,t){const i=r.getShaderParameter(e,r.COMPILE_STATUS),n=(r.getShaderInfoLog(e)||"").trim();if(i&&n==="")return"";const a=/ERROR: 0:(\d+)/.exec(n);if(a){const s=parseInt(a[1]);return t.toUpperCase()+`

`+n+`

`+b0(r.getShaderSource(e),s)}else return n}function E0(r,e){const t=T0(e);return[`vec4 ${r}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const A0={[Bl]:"Linear",[zl]:"Reinhard",[Hl]:"Cineon",[Vl]:"ACESFilmic",[Wl]:"AgX",[Xl]:"Neutral",[Gl]:"Custom"};function R0(r,e){const t=A0[e];return t===void 0?(Ne("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+r+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+r+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const _a=new q;function C0(){We.getLuminanceCoefficients(_a);const r=_a.x.toFixed(4),e=_a.y.toFixed(4),t=_a.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${r}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function L0(r){return[r.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",r.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(hn).join(`
`)}function P0(r){const e=[];for(const t in r){const i=r[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function D0(r,e){const t={},i=r.getProgramParameter(e,r.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const a=r.getActiveAttrib(e,n),s=a.name;let o=1;a.type===r.FLOAT_MAT2&&(o=2),a.type===r.FLOAT_MAT3&&(o=3),a.type===r.FLOAT_MAT4&&(o=4),t[s]={type:a.type,location:r.getAttribLocation(e,s),locationSize:o}}return t}function hn(r){return r!==""}function oh(r,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return r.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function lh(r,e){return r.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const U0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Co(r){return r.replace(U0,N0)}const I0=new Map;function N0(r,e){let t=ze[e];if(t===void 0){const i=I0.get(e);if(i!==void 0)t=ze[i],Ne('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return Co(t)}const F0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ch(r){return r.replace(F0,O0)}function O0(r,e,t,i){let n="";for(let a=parseInt(e);a<parseInt(t);a++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return n}function hh(r){let e=`precision ${r.precision} float;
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
#define LOW_PRECISION`),e}const k0={[Ln]:"SHADOWMAP_TYPE_PCF",[Wr]:"SHADOWMAP_TYPE_VSM"};function B0(r){return k0[r.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const z0={[Ji]:"ENVMAP_TYPE_CUBE",[pr]:"ENVMAP_TYPE_CUBE",[Dn]:"ENVMAP_TYPE_CUBE_UV"};function H0(r){return r.envMap===!1?"ENVMAP_TYPE_CUBE":z0[r.envMapMode]||"ENVMAP_TYPE_CUBE"}const V0={[pr]:"ENVMAP_MODE_REFRACTION"};function G0(r){return r.envMap===!1?"ENVMAP_MODE_REFLECTION":V0[r.envMapMode]||"ENVMAP_MODE_REFLECTION"}const W0={[kl]:"ENVMAP_BLENDING_MULTIPLY",[Ed]:"ENVMAP_BLENDING_MIX",[Ad]:"ENVMAP_BLENDING_ADD"};function X0(r){return r.envMap===!1?"ENVMAP_BLENDING_NONE":W0[r.combine]||"ENVMAP_BLENDING_NONE"}function j0(r){const e=r.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function q0(r,e,t,i){const n=r.getContext(),a=t.defines;let s=t.vertexShader,o=t.fragmentShader;const l=B0(t),c=H0(t),d=G0(t),u=X0(t),h=j0(t),p=L0(t),m=P0(a),v=n.createProgram();let g,f,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(hn).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(hn).join(`
`),f.length>0&&(f+=`
`)):(g=[hh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+d:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(hn).join(`
`),f=[hh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+d:"",t.envMap?"#define "+u:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==oi?"#define TONE_MAPPING":"",t.toneMapping!==oi?ze.tonemapping_pars_fragment:"",t.toneMapping!==oi?R0("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ze.colorspace_pars_fragment,E0("linearToOutputTexel",t.outputColorSpace),C0(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(hn).join(`
`)),s=Co(s),s=oh(s,t),s=lh(s,t),o=Co(o),o=oh(o,t),o=lh(o,t),s=ch(s),o=ch(o),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",t.glslVersion===Zr?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Zr?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);const w=y+g+s,_=y+f+o,S=nh(n,n.VERTEX_SHADER,w),b=nh(n,n.FRAGMENT_SHADER,_);n.attachShader(v,S),n.attachShader(v,b),t.index0AttributeName!==void 0?n.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v);function R(P){if(r.debug.checkShaderErrors){const I=n.getProgramInfoLog(v)||"",H=n.getShaderInfoLog(S)||"",F=n.getShaderInfoLog(b)||"",V=I.trim(),K=H.trim(),E=F.trim();let N=!0,D=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(N=!1,typeof r.debug.onShaderError=="function")r.debug.onShaderError(n,v,S,b);else{const U=sh(n,S,"vertex"),X=sh(n,b,"fragment");qe("WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+V+`
`+U+`
`+X)}else V!==""?Ne("WebGLProgram: Program Info Log:",V):(K===""||E==="")&&(D=!1);D&&(P.diagnostics={runnable:N,programLog:V,vertexShader:{log:K,prefix:g},fragmentShader:{log:E,prefix:f}})}n.deleteShader(S),n.deleteShader(b),x=new va(n,v),A=D0(n,v)}let x;this.getUniforms=function(){return x===void 0&&R(this),x};let A;this.getAttributes=function(){return A===void 0&&R(this),A};let C=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=n.getProgramParameter(v,S0)),C},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=w0++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=S,this.fragmentShader=b,this}let Y0=0;class $0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const n=this._getShaderCacheForMaterial(e);return n.has(t)===!1&&(n.add(t),t.usedTimes++),n.has(i)===!1&&(n.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new Z0(e),t.set(e,i)),i}}class Z0{constructor(e){this.id=Y0++,this.code=e,this.usedTimes=0}}function J0(r){return r===Qi||r===kn||r===Bn}function K0(r,e,t,i,n,a){const s=new hc,o=new $0,l=new Set,c=[],d=new Map,u=i.logarithmicDepthBuffer;let h=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(x){return l.add(x),x===0?"uv":`uv${x}`}function v(x,A,C,P,I,H){const F=P.fog,V=I.geometry,K=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?P.environment:null,E=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,N=e.get(x.envMap||K,E),D=N&&N.mapping===Dn?N.image.height:null,U=p[x.type];x.precision!==null&&(h=i.getMaxPrecision(x.precision),h!==x.precision&&Ne("WebGLProgram.getParameters:",x.precision,"not supported, using",h,"instead."));const X=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,te=X!==void 0?X.length:0;let ee=0;V.morphAttributes.position!==void 0&&(ee=1),V.morphAttributes.normal!==void 0&&(ee=2),V.morphAttributes.color!==void 0&&(ee=3);let se,re,me,Y;if(U){const mt=fi[U];se=mt.vertexShader,re=mt.fragmentShader}else{se=x.vertexShader,re=x.fragmentShader;const mt=o.getVertexShaderStage(x),Ye=o.getFragmentShaderStage(x);o.update(x,mt,Ye),me=mt.id,Y=Ye.id}const Q=r.getRenderTarget(),ne=r.state.buffers.depth.getReversed(),Me=I.isInstancedMesh===!0,_e=I.isBatchedMesh===!0,Re=!!x.map,ce=!!x.matcap,Pe=!!N,Ue=!!x.aoMap,st=!!x.lightMap,Mt=!!x.bumpMap&&x.wireframe===!1,ut=!!x.normalMap,_t=!!x.displacementMap,Dt=!!x.emissiveMap,rt=!!x.metalnessMap,dt=!!x.roughnessMap,B=x.anisotropy>0,bt=x.clearcoat>0,$e=x.dispersion>0,L=x.retroreflectivity>0,M=x.iridescence>0,G=x.sheen>0,$=x.transmission>0,J=B&&!!x.anisotropyMap,de=bt&&!!x.clearcoatMap,ge=bt&&!!x.clearcoatNormalMap,z=bt&&!!x.clearcoatRoughnessMap,ue=M&&!!x.iridescenceMap,pe=M&&!!x.iridescenceThicknessMap,Ee=G&&!!x.sheenColorMap,oe=G&&!!x.sheenRoughnessMap,Fe=!!x.specularMap,Le=!!x.specularColorMap,Oe=!!x.specularIntensityMap,Be=$&&!!x.transmissionMap,k=$&&!!x.thicknessMap,ie=!!x.gradientMap,le=!!x.alphaMap,ye=x.alphaTest>0,be=!!x.alphaHash,ae=!!x.extensions;let De=oi;x.toneMapped&&(Q===null||Q.isXRRenderTarget===!0)&&(De=r.toneMapping);const Se={shaderID:U,shaderType:x.type,shaderName:x.name,vertexShader:se,fragmentShader:re,defines:x.defines,customVertexShaderID:me,customFragmentShaderID:Y,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:h,batching:_e,batchingColor:_e&&I._colorsTexture!==null,instancing:Me,instancingColor:Me&&I.instanceColor!==null,instancingMorph:Me&&I.morphTexture!==null,outputColorSpace:Q===null?r.outputColorSpace:Q.isXRRenderTarget===!0?Q.texture.colorSpace:We.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:Re,matcap:ce,envMap:Pe,envMapMode:Pe&&N.mapping,envMapCubeUVHeight:D,aoMap:Ue,lightMap:st,bumpMap:Mt,normalMap:ut,displacementMap:_t,emissiveMap:Dt,normalMapObjectSpace:ut&&x.normalMapType===Ld,normalMapTangentSpace:ut&&x.normalMapType===ec,packedNormalMap:ut&&x.normalMapType===ec&&J0(x.normalMap.format),metalnessMap:rt,roughnessMap:dt,anisotropy:B,anisotropyMap:J,clearcoat:bt,clearcoatMap:de,clearcoatNormalMap:ge,clearcoatRoughnessMap:z,dispersion:$e,retroreflection:L,iridescence:M,iridescenceMap:ue,iridescenceThicknessMap:pe,sheen:G,sheenColorMap:Ee,sheenRoughnessMap:oe,specularMap:Fe,specularColorMap:Le,specularIntensityMap:Oe,transmission:$,transmissionMap:Be,thicknessMap:k,gradientMap:ie,opaque:x.transparent===!1&&x.blending===Xr&&x.alphaToCoverage===!1,alphaMap:le,alphaTest:ye,alphaHash:be,combine:x.combine,mapUv:Re&&m(x.map.channel),aoMapUv:Ue&&m(x.aoMap.channel),lightMapUv:st&&m(x.lightMap.channel),bumpMapUv:Mt&&m(x.bumpMap.channel),normalMapUv:ut&&m(x.normalMap.channel),displacementMapUv:_t&&m(x.displacementMap.channel),emissiveMapUv:Dt&&m(x.emissiveMap.channel),metalnessMapUv:rt&&m(x.metalnessMap.channel),roughnessMapUv:dt&&m(x.roughnessMap.channel),anisotropyMapUv:J&&m(x.anisotropyMap.channel),clearcoatMapUv:de&&m(x.clearcoatMap.channel),clearcoatNormalMapUv:ge&&m(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:z&&m(x.clearcoatRoughnessMap.channel),iridescenceMapUv:ue&&m(x.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&m(x.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&m(x.sheenColorMap.channel),sheenRoughnessMapUv:oe&&m(x.sheenRoughnessMap.channel),specularMapUv:Fe&&m(x.specularMap.channel),specularColorMapUv:Le&&m(x.specularColorMap.channel),specularIntensityMapUv:Oe&&m(x.specularIntensityMap.channel),transmissionMapUv:Be&&m(x.transmissionMap.channel),thicknessMapUv:k&&m(x.thicknessMap.channel),alphaMapUv:le&&m(x.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(ut||B),vertexNormals:!!V.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:I.isPoints===!0&&!!V.attributes.uv&&(Re||le),fog:!!F,useFog:x.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||V.attributes.normal===void 0&&ut===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:u,reversedDepthBuffer:ne,skinning:I.isSkinnedMesh===!0,hasPositionAttribute:V.attributes.position!==void 0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:te,morphTextureStride:ee,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:H.length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:x.dithering,shadowMapEnabled:r.shadowMap.enabled&&C.length>0,shadowMapType:r.shadowMap.type,toneMapping:De,decodeVideoTexture:Re&&x.map.isVideoTexture===!0&&We.getTransfer(x.map.colorSpace)===Ze,decodeVideoTextureEmissive:Dt&&x.emissiveMap.isVideoTexture===!0&&We.getTransfer(x.emissiveMap.colorSpace)===Ze,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ht,flipSided:x.side===Ut,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:ae&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ae&&x.extensions.multiDraw===!0||_e)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Se.vertexUv1s=l.has(1),Se.vertexUv2s=l.has(2),Se.vertexUv3s=l.has(3),l.clear(),Se}function g(x){const A=[];if(x.shaderID?A.push(x.shaderID):(A.push(x.customVertexShaderID),A.push(x.customFragmentShaderID)),x.defines!==void 0)for(const C in x.defines)A.push(C),A.push(x.defines[C]);return x.isRawShaderMaterial===!1&&(f(A,x),y(A,x),A.push(r.outputColorSpace)),A.push(x.customProgramCacheKey),A.join()}function f(x,A){x.push(A.precision),x.push(A.outputColorSpace),x.push(A.envMapMode),x.push(A.envMapCubeUVHeight),x.push(A.mapUv),x.push(A.alphaMapUv),x.push(A.lightMapUv),x.push(A.aoMapUv),x.push(A.bumpMapUv),x.push(A.normalMapUv),x.push(A.displacementMapUv),x.push(A.emissiveMapUv),x.push(A.metalnessMapUv),x.push(A.roughnessMapUv),x.push(A.anisotropyMapUv),x.push(A.clearcoatMapUv),x.push(A.clearcoatNormalMapUv),x.push(A.clearcoatRoughnessMapUv),x.push(A.iridescenceMapUv),x.push(A.iridescenceThicknessMapUv),x.push(A.sheenColorMapUv),x.push(A.sheenRoughnessMapUv),x.push(A.specularMapUv),x.push(A.specularColorMapUv),x.push(A.specularIntensityMapUv),x.push(A.transmissionMapUv),x.push(A.thicknessMapUv),x.push(A.combine),x.push(A.fogExp2),x.push(A.sizeAttenuation),x.push(A.morphTargetsCount),x.push(A.morphAttributeCount),x.push(A.numSunLights),x.push(A.numDirLights),x.push(A.numPointLights),x.push(A.numSpotLights),x.push(A.numSpotLightMaps),x.push(A.numHemiLights),x.push(A.numRectAreaLights),x.push(A.numSunLightShadows),x.push(A.numDirLightShadows),x.push(A.numPointLightShadows),x.push(A.numSpotLightShadows),x.push(A.numSpotLightShadowsWithMaps),x.push(A.numLightProbes),x.push(A.shadowMapType),x.push(A.toneMapping),x.push(A.numClippingPlanes),x.push(A.numClipIntersection),x.push(A.depthPacking)}function y(x,A){s.disableAll(),A.instancing&&s.enable(0),A.instancingColor&&s.enable(1),A.instancingMorph&&s.enable(2),A.matcap&&s.enable(3),A.envMap&&s.enable(4),A.normalMapObjectSpace&&s.enable(5),A.normalMapTangentSpace&&s.enable(6),A.clearcoat&&s.enable(7),A.iridescence&&s.enable(8),A.alphaTest&&s.enable(9),A.vertexColors&&s.enable(10),A.vertexAlphas&&s.enable(11),A.vertexUv1s&&s.enable(12),A.vertexUv2s&&s.enable(13),A.vertexUv3s&&s.enable(14),A.vertexTangents&&s.enable(15),A.anisotropy&&s.enable(16),A.alphaHash&&s.enable(17),A.batching&&s.enable(18),A.dispersion&&s.enable(19),A.retroreflection&&s.enable(24),A.batchingColor&&s.enable(20),A.gradientMap&&s.enable(21),A.packedNormalMap&&s.enable(22),A.vertexNormals&&s.enable(23),x.push(s.mask),s.disableAll(),A.fog&&s.enable(0),A.useFog&&s.enable(1),A.flatShading&&s.enable(2),A.logarithmicDepthBuffer&&s.enable(3),A.reversedDepthBuffer&&s.enable(4),A.skinning&&s.enable(5),A.morphTargets&&s.enable(6),A.morphNormals&&s.enable(7),A.morphColors&&s.enable(8),A.premultipliedAlpha&&s.enable(9),A.shadowMapEnabled&&s.enable(10),A.doubleSided&&s.enable(11),A.flipSided&&s.enable(12),A.useDepthPacking&&s.enable(13),A.dithering&&s.enable(14),A.transmission&&s.enable(15),A.sheen&&s.enable(16),A.opaque&&s.enable(17),A.pointsUvs&&s.enable(18),A.decodeVideoTexture&&s.enable(19),A.decodeVideoTextureEmissive&&s.enable(20),A.alphaToCoverage&&s.enable(21),A.numLightProbeGrids>0&&s.enable(22),A.hasPositionAttribute&&s.enable(23),x.push(s.mask)}function w(x){const A=p[x.type];let C;if(A){const P=fi[A];C=yp.clone(P.uniforms)}else C=x.uniforms;return C}function _(x,A){let C=d.get(A);return C!==void 0?++C.usedTimes:(C=new q0(r,A,x,n),c.push(C),d.set(A,C)),C}function S(x){if(--x.usedTimes===0){const A=c.indexOf(x);c[A]=c[c.length-1],c.pop(),d.delete(x.cacheKey),x.destroy()}}function b(x){o.remove(x)}function R(){o.dispose()}return{getParameters:v,getProgramCacheKey:g,getUniforms:w,acquireProgram:_,releaseProgram:S,releaseShaderCache:b,programs:c,dispose:R}}function Q0(){let r=new WeakMap;function e(s){return r.has(s)}function t(s){let o=r.get(s);return o===void 0&&(o={},r.set(s,o)),o}function i(s){r.delete(s)}function n(s,o,l){r.get(s)[o]=l}function a(){r=new WeakMap}return{has:e,get:t,remove:i,update:n,dispose:a}}function ev(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.material.id!==e.material.id?r.material.id-e.material.id:r.materialVariant!==e.materialVariant?r.materialVariant-e.materialVariant:r.z!==e.z?r.z-e.z:r.id-e.id}function uh(r,e){return r.groupOrder!==e.groupOrder?r.groupOrder-e.groupOrder:r.renderOrder!==e.renderOrder?r.renderOrder-e.renderOrder:r.z!==e.z?e.z-r.z:r.id-e.id}function dh(){const r=[];let e=0;const t=[],i=[],n=[];function a(){e=0,t.length=0,i.length=0,n.length=0}function s(h){let p=0;return h.isInstancedMesh&&(p+=2),h.isSkinnedMesh&&(p+=1),p}function o(h,p,m,v,g,f){let y=r[e];return y===void 0?(y={id:h.id,object:h,geometry:p,material:m,materialVariant:s(h),groupOrder:v,renderOrder:h.renderOrder,z:g,group:f},r[e]=y):(y.id=h.id,y.object=h,y.geometry=p,y.material=m,y.materialVariant=s(h),y.groupOrder=v,y.renderOrder=h.renderOrder,y.z=g,y.group=f),e++,y}function l(h,p,m,v,g,f,y){y.reversedDepth===!0&&(g=-g);const w=o(h,p,m,v,g,f);m.transmission>0?i.push(w):m.transparent===!0?n.push(w):t.push(w)}function c(h,p,m,v,g,f){const y=o(h,p,m,v,g,f);m.transmission>0?i.unshift(y):m.transparent===!0?n.unshift(y):t.unshift(y)}function d(h,p){t.length>1&&t.sort(h||ev),i.length>1&&i.sort(p||uh),n.length>1&&n.sort(p||uh)}function u(){for(let h=e,p=r.length;h<p;h++){const m=r[h];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:n,init:a,push:l,unshift:c,finish:u,sort:d}}function tv(){let r=new WeakMap;function e(i,n){const a=r.get(i);let s;return a===void 0?(s=new dh,r.set(i,[s])):n>=a.length?(s=new dh,a.push(s)):s=a[n],s}function t(){r=new WeakMap}return{get:e,dispose:t}}function iv(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new q,color:new je};break;case"SpotLight":t={position:new q,direction:new q,color:new je,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new q,color:new je,distance:0,decay:0};break;case"HemisphereLight":t={direction:new q,skyColor:new je,groundColor:new je};break;case"RectAreaLight":t={color:new je,position:new q,halfWidth:new q,halfHeight:new q};break}return r[e.id]=t,t}}}function rv(){const r={};return{get:function(e){if(r[e.id]!==void 0)return r[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ve,shadowCameraNear:1,shadowCameraFar:1e3};break}return r[e.id]=t,t}}}let nv=0;function av(r,e){return(e.castShadow?2:0)-(r.castShadow?2:0)+(e.map?1:0)-(r.map?1:0)}function sv(r){const e=new iv,t=rv(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new q);const n=new q,a=new lt,s=new lt;function o(c){let d=0,u=0,h=0;for(let I=0;I<9;I++)i.probe[I].set(0,0,0);let p=0,m=0,v=0,g=0,f=0,y=0,w=0,_=0,S=0,b=0,R=0,x=0,A=0,C=0;c.sort(av);for(let I=0,H=c.length;I<H;I++){const F=c[I],V=F.color,K=F.intensity,E=F.distance;let N=null;if(F.shadow&&F.shadow.map&&(F.shadow.map.texture.format===Qi?N=F.shadow.map.texture:N=F.shadow.map.depthTexture||F.shadow.map.texture),F.isAmbientLight)d+=V.r*K,u+=V.g*K,h+=V.b*K;else if(F.isLightProbe){for(let D=0;D<9;D++)i.probe[D].addScaledVector(F.sh.coefficients[D],K);C++}else if(F.isSunLight){const D=e.get(F);if(D.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const U=F.shadow,X=t.get(F);X.shadowIntensity=U.intensity,X.shadowBias=U.bias,X.shadowNormalBias=U.normalBias,X.shadowRadius=U.radius,X.shadowMapSize.copy(U.mapSize).multiply(U.getFrameExtents()),i.sunShadow[m]=X,i.sunShadowMap[m]=N;const te=U.getViewportCount();for(let ee=0;ee<te;ee++)i.sunShadowMatrix[v+ee]=U.getMatrix(ee),i.sunShadowCascade[v+ee]=U._cascadeData[ee];v+=te,m++}i.sun[p]=D,p++}else if(F.isDirectionalLight){const D=e.get(F);if(D.color.copy(F.color).multiplyScalar(F.intensity),F.castShadow){const U=F.shadow,X=t.get(F);X.shadowIntensity=U.intensity,X.shadowBias=U.bias,X.shadowNormalBias=U.normalBias,X.shadowRadius=U.radius,X.shadowMapSize=U.mapSize,i.directionalShadow[g]=X,i.directionalShadowMap[g]=N,i.directionalShadowMatrix[g]=F.shadow.matrix,S++}i.directional[g]=D,g++}else if(F.isSpotLight){const D=e.get(F);D.position.setFromMatrixPosition(F.matrixWorld),D.color.copy(V).multiplyScalar(K),D.distance=E,D.coneCos=Math.cos(F.angle),D.penumbraCos=Math.cos(F.angle*(1-F.penumbra)),D.decay=F.decay,i.spot[y]=D;const U=F.shadow;if(F.map&&(i.spotLightMap[x]=F.map,x++,U.updateMatrices(F),F.castShadow&&A++),i.spotLightMatrix[y]=U.matrix,F.castShadow){const X=t.get(F);X.shadowIntensity=U.intensity,X.shadowBias=U.bias,X.shadowNormalBias=U.normalBias,X.shadowRadius=U.radius,X.shadowMapSize=U.mapSize,i.spotShadow[y]=X,i.spotShadowMap[y]=N,R++}y++}else if(F.isRectAreaLight){const D=e.get(F);D.color.copy(V).multiplyScalar(K),D.halfWidth.set(F.width*.5,0,0),D.halfHeight.set(0,F.height*.5,0),i.rectArea[w]=D,w++}else if(F.isPointLight){const D=e.get(F);if(D.color.copy(F.color).multiplyScalar(F.intensity),D.distance=F.distance,D.decay=F.decay,F.castShadow){const U=F.shadow,X=t.get(F);X.shadowIntensity=U.intensity,X.shadowBias=U.bias,X.shadowNormalBias=U.normalBias,X.shadowRadius=U.radius,X.shadowMapSize=U.mapSize,X.shadowCameraNear=U.camera.near,X.shadowCameraFar=U.camera.far,i.pointShadow[f]=X,i.pointShadowMap[f]=N,i.pointShadowMatrix[f]=F.shadow.matrix,b++}i.point[f]=D,f++}else if(F.isHemisphereLight){const D=e.get(F);D.skyColor.copy(F.color).multiplyScalar(K),D.groundColor.copy(F.groundColor).multiplyScalar(K),i.hemi[_]=D,_++}}w>0&&(r.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ve.LTC_FLOAT_1,i.rectAreaLTC2=ve.LTC_FLOAT_2):(i.rectAreaLTC1=ve.LTC_HALF_1,i.rectAreaLTC2=ve.LTC_HALF_2)),i.ambient[0]=d,i.ambient[1]=u,i.ambient[2]=h;const P=i.hash;(P.sunLength!==p||P.directionalLength!==g||P.pointLength!==f||P.spotLength!==y||P.rectAreaLength!==w||P.hemiLength!==_||P.numSunShadows!==m||P.numDirectionalShadows!==S||P.numPointShadows!==b||P.numSpotShadows!==R||P.numSpotMaps!==x||P.numLightProbes!==C)&&(i.sun.length=p,i.directional.length=g,i.spot.length=y,i.rectArea.length=w,i.point.length=f,i.hemi.length=_,i.sunShadow.length=m,i.sunShadowMap.length=m,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=S,i.directionalShadowMap.length=S,i.directionalShadowMatrix.length=S,i.pointShadow.length=b,i.pointShadowMap.length=b,i.pointShadowMatrix.length=b,i.spotShadow.length=R,i.spotShadowMap.length=R,i.spotLightMatrix.length=R+x-A,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=C,P.sunLength=p,P.directionalLength=g,P.pointLength=f,P.spotLength=y,P.rectAreaLength=w,P.hemiLength=_,P.numSunShadows=m,P.numDirectionalShadows=S,P.numPointShadows=b,P.numSpotShadows=R,P.numSpotMaps=x,P.numLightProbes=C,i.version=nv++)}function l(c,d){let u=0,h=0,p=0,m=0,v=0,g=0;const f=d.matrixWorldInverse;for(let y=0,w=c.length;y<w;y++){const _=c[y];if(_.isSunLight){const S=i.sun[u];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(f),u++}else if(_.isDirectionalLight){const S=i.directional[h];S.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(f),h++}else if(_.isSpotLight){const S=i.spot[m];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(f),S.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),S.direction.sub(n),S.direction.transformDirection(f),m++}else if(_.isRectAreaLight){const S=i.rectArea[v];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(f),s.identity(),a.copy(_.matrixWorld),a.premultiply(f),s.extractRotation(a),S.halfWidth.set(_.width*.5,0,0),S.halfHeight.set(0,_.height*.5,0),S.halfWidth.applyMatrix4(s),S.halfHeight.applyMatrix4(s),v++}else if(_.isPointLight){const S=i.point[p];S.position.setFromMatrixPosition(_.matrixWorld),S.position.applyMatrix4(f),p++}else if(_.isHemisphereLight){const S=i.hemi[g];S.direction.setFromMatrixPosition(_.matrixWorld),S.direction.transformDirection(f),g++}}}return{setup:o,setupView:l,state:i}}function ph(r){const e=new sv(r),t=[],i=[],n=[];function a(h){u.camera=h,t.length=0,i.length=0,n.length=0}function s(h){t.push(h)}function o(h){i.push(h)}function l(h){n.push(h)}function c(){e.setup(t)}function d(h){e.setupView(t,h)}const u={lightsArray:t,shadowsArray:i,lightProbeGridArray:n,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:d,pushLight:s,pushShadow:o,pushLightProbeGrid:l}}function ov(r){let e=new WeakMap;function t(n,a=0){const s=e.get(n);let o;return s===void 0?(o=new ph(r),e.set(n,[o])):a>=s.length?(o=new ph(r),s.push(o)):o=s[a],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const lv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cv=`uniform sampler2D shadow_pass;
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
}`,hv=[new q(1,0,0),new q(-1,0,0),new q(0,1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1)],uv=[new q(0,-1,0),new q(0,-1,0),new q(0,0,1),new q(0,0,-1),new q(0,-1,0),new q(0,-1,0)],fh=new lt,un=new q,Lo=new q;function dv(r,e,t){let i=new Tc;const n=new Ve,a=new Ve,s=new et,o=new wp,l=new bp,c={},d=t.maxTextureSize,u={[$i]:Ut,[Ut]:$i,[Ht]:Ht},h=new di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ve},radius:{value:4}},vertexShader:lv,fragmentShader:cv}),p=h.clone();p.defines.HORIZONTAL_PASS=1;const m=new Pt;m.setAttribute("position",new at(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new Xt(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ln;let f=this.type;this.render=function(b,R,x){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;this.type===cd&&(Ne("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=Ln);const A=r.getRenderTarget(),C=r.getActiveCubeFace(),P=r.getActiveMipmapLevel(),I=r.state;I.setBlending(xi),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);const H=f!==this.type;H&&R.traverse(function(F){F.material&&(Array.isArray(F.material)?F.material.forEach(V=>V.needsUpdate=!0):F.material.needsUpdate=!0)});for(let F=0,V=b.length;F<V;F++){const K=b[F],E=K.shadow;if(E===void 0){Ne("WebGLShadowMap:",K,"has no shadow.");continue}if(E.autoUpdate===!1&&E.needsUpdate===!1)continue;n.copy(E.mapSize);const N=E.getFrameExtents();n.multiply(N),a.copy(E.mapSize),(n.x>d||n.y>d)&&(n.x>d&&(a.x=Math.floor(d/N.x),n.x=a.x*N.x,E.mapSize.x=a.x),n.y>d&&(a.y=Math.floor(d/N.y),n.y=a.y*N.y,E.mapSize.y=a.y));const D=r.state.buffers.depth.getReversed();if(E.camera._reversedDepth=D,E.map===null||H===!0){if(E.map!==null&&(E.map.depthTexture!==null&&(E.map.depthTexture.dispose(),E.map.depthTexture=null),E.map.dispose()),this.type===Wr){if(K.isPointLight){Ne("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}E.map=new Kt(n.x,n.y,{format:Qi,type:hi,minFilter:xt,magFilter:xt,generateMipmaps:!1}),E.map.texture.name=K.name+".shadowMap",E.map.depthTexture=new ln(n.x,n.y,ci),E.map.depthTexture.name=K.name+".shadowMapDepth",E.map.depthTexture.format=wi,E.map.depthTexture.compareFunction=null,E.map.depthTexture.minFilter=wt,E.map.depthTexture.magFilter=wt}else K.isPointLight?(E.map=new qc(n.x),E.map.depthTexture=new _p(n.x,li)):(E.map=new Kt(n.x,n.y),E.map.depthTexture=new ln(n.x,n.y,li)),E.map.depthTexture.name=K.name+".shadowMap",E.map.depthTexture.format=wi,this.type===Ln?(E.map.depthTexture.compareFunction=D?Zs:$s,E.map.depthTexture.minFilter=xt,E.map.depthTexture.magFilter=xt):(E.map.depthTexture.compareFunction=null,E.map.depthTexture.minFilter=wt,E.map.depthTexture.magFilter=wt);E.camera.updateProjectionMatrix()}E.map.isWebGLCubeRenderTarget!==!0&&(E.map.width!==n.x||E.map.height!==n.y)&&E.map.setSize(n.x,n.y);const U=E.map.isWebGLCubeRenderTarget?6:E.getViewportCount();K.isPointLight!==!0&&E.updateMatrices(K,x);for(let X=0;X<U;X++){const te=E.getCamera(X);if(K.isPointLight){const ee=E.camera,se=E.matrix,re=K.distance||ee.far;re!==ee.far&&(ee.far=re,ee.updateProjectionMatrix()),un.setFromMatrixPosition(K.matrixWorld),ee.position.copy(un),Lo.copy(ee.position),Lo.add(hv[X]),ee.up.copy(uv[X]),ee.lookAt(Lo),ee.updateMatrixWorld(),se.makeTranslation(-un.x,-un.y,-un.z),fh.multiplyMatrices(ee.projectionMatrix,ee.matrixWorldInverse),E._frustum.setFromProjectionMatrix(fh,ee.coordinateSystem,ee.reversedDepth)}if(E.map.isWebGLCubeRenderTarget)r.setRenderTarget(E.map,X),r.clear();else{X===0&&(r.setRenderTarget(E.map),r.clear());const ee=E.getViewport(X);s.set(a.x*ee.x,a.y*ee.y,a.x*ee.z,a.y*ee.w),I.viewport(s)}i=E.getFrustum(X),_(R,x,te,K,this.type)}E.isPointLightShadow!==!0&&this.type===Wr&&y(E,x),E.needsUpdate=!1}f=this.type,g.needsUpdate=!1,r.setRenderTarget(A,C,P)};function y(b,R){const x=e.update(v);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null?b.mapPass=new Kt(n.x,n.y,{format:Qi,type:hi}):(b.mapPass.width!==b.map.width||b.mapPass.height!==b.map.height)&&b.mapPass.setSize(b.map.width,b.map.height),h.uniforms.shadow_pass.value=b.map.depthTexture,h.uniforms.resolution.value.set(b.map.width,b.map.height),h.uniforms.radius.value=b.radius,r.setRenderTarget(b.mapPass),r.clear(),r.renderBufferDirect(R,null,x,h,v,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value.set(b.map.width,b.map.height),p.uniforms.radius.value=b.radius,r.setRenderTarget(b.map),r.clear(),r.renderBufferDirect(R,null,x,p,v,null)}function w(b,R,x,A){let C=null;const P=x.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(P!==void 0)C=P;else if(C=x.isPointLight===!0?l:o,r.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0||R.alphaToCoverage===!0){const I=C.uuid,H=R.uuid;let F=c[I];F===void 0&&(F={},c[I]=F);let V=F[H];V===void 0&&(V=C.clone(),F[H]=V,R.addEventListener("dispose",S)),C=V}if(C.visible=R.visible,C.wireframe=R.wireframe,A===Wr?C.side=R.shadowSide!==null?R.shadowSide:R.side:C.side=R.shadowSide!==null?R.shadowSide:u[R.side],C.alphaMap=R.alphaMap,C.alphaTest=R.alphaToCoverage===!0?.5:R.alphaTest,C.map=R.map,C.clipShadows=R.clipShadows,C.clippingPlanes=R.clippingPlanes,C.clipIntersection=R.clipIntersection,C.displacementMap=R.displacementMap,C.displacementScale=R.displacementScale,C.displacementBias=R.displacementBias,C.wireframeLinewidth=R.wireframeLinewidth,C.linewidth=R.linewidth,x.isPointLight===!0&&C.isMeshDistanceMaterial===!0){const I=r.properties.get(C);I.light=x}return C}function _(b,R,x,A,C){if(b.visible===!1)return;if(b.layers.test(R.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&C===Wr)&&(!b.frustumCulled||b.intersectsFrustum(i))){b.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,b.matrixWorld);const I=e.update(b),H=b.material;if(Array.isArray(H)){const F=I.groups;for(let V=0,K=F.length;V<K;V++){const E=F[V],N=H[E.materialIndex];if(N&&N.visible){const D=w(b,N,A,C);b.onBeforeShadow(r,b,R,x,I,D,E),r.renderBufferDirect(x,null,I,D,b,E),b.onAfterShadow(r,b,R,x,I,D,E)}}}else if(H.visible){const F=w(b,H,A,C);b.onBeforeShadow(r,b,R,x,I,F,null),r.renderBufferDirect(x,null,I,F,b,null),b.onAfterShadow(r,b,R,x,I,F,null)}}const P=b.children;for(let I=0,H=P.length;I<H;I++)_(P[I],R,x,A,C)}function S(b){b.target.removeEventListener("dispose",S);for(const R in c){const x=c[R],A=b.target.uuid;A in x&&(x[A].dispose(),delete x[A])}}}function pv(r,e){function t(){let k=!1;const ie=new et;let le=null;const ye=new et(0,0,0,0);return{setMask:function(be){le!==be&&!k&&(r.colorMask(be,be,be,be),le=be)},setLocked:function(be){k=be},setClear:function(be,ae,De,Se,mt){mt===!0&&(be*=Se,ae*=Se,De*=Se),ie.set(be,ae,De,Se),ye.equals(ie)===!1&&(r.clearColor(be,ae,De,Se),ye.copy(ie))},reset:function(){k=!1,le=null,ye.set(-1,0,0,0)}}}function i(){let k=!1,ie=!1,le=null,ye=null,be=null;return{setReversed:function(ae){if(ie!==ae){const De=e.get("EXT_clip_control");ae?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),ie=ae;const Se=be;be=null,this.setClear(Se)}},getReversed:function(){return ie},setTest:function(ae){ae?Q(r.DEPTH_TEST):ne(r.DEPTH_TEST)},setMask:function(ae){le!==ae&&!k&&(r.depthMask(ae),le=ae)},setFunc:function(ae){if(ie&&(ae=Wd[ae]),ye!==ae){switch(ae){case es:r.depthFunc(r.NEVER);break;case ts:r.depthFunc(r.ALWAYS);break;case is:r.depthFunc(r.LESS);break;case jr:r.depthFunc(r.LEQUAL);break;case rs:r.depthFunc(r.EQUAL);break;case ns:r.depthFunc(r.GEQUAL);break;case as:r.depthFunc(r.GREATER);break;case ss:r.depthFunc(r.NOTEQUAL);break;default:r.depthFunc(r.LEQUAL)}ye=ae}},setLocked:function(ae){k=ae},setClear:function(ae){be!==ae&&(be=ae,ie&&(ae=1-ae),r.clearDepth(ae))},reset:function(){k=!1,le=null,ye=null,be=null,ie=!1}}}function n(){let k=!1,ie=null,le=null,ye=null,be=null,ae=null,De=null,Se=null,mt=null;return{setTest:function(Ye){k||(Ye?Q(r.STENCIL_TEST):ne(r.STENCIL_TEST))},setMask:function(Ye){ie!==Ye&&!k&&(r.stencilMask(Ye),ie=Ye)},setFunc:function(Ye,Yt,ni){(le!==Ye||ye!==Yt||be!==ni)&&(r.stencilFunc(Ye,Yt,ni),le=Ye,ye=Yt,be=ni)},setOp:function(Ye,Yt,ni){(ae!==Ye||De!==Yt||Se!==ni)&&(r.stencilOp(Ye,Yt,ni),ae=Ye,De=Yt,Se=ni)},setLocked:function(Ye){k=Ye},setClear:function(Ye){mt!==Ye&&(r.clearStencil(Ye),mt=Ye)},reset:function(){k=!1,ie=null,le=null,ye=null,be=null,ae=null,De=null,Se=null,mt=null}}}const a=new t,s=new i,o=new n,l=new WeakMap,c=new WeakMap;let d={},u={},h={},p=new WeakMap,m=[],v=null,g=!1,f=null,y=null,w=null,_=null,S=null,b=null,R=null,x=new je(0,0,0),A=0,C=!1,P=null,I=null,H=null,F=null,V=null;const K=r.getParameter(r.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let E=!1,N=0;const D=r.getParameter(r.VERSION);D.indexOf("WebGL")!==-1?(N=parseFloat(/^WebGL (\d)/.exec(D)[1]),E=N>=1):D.indexOf("OpenGL ES")!==-1&&(N=parseFloat(/^OpenGL ES (\d)/.exec(D)[1]),E=N>=2);let U=null,X={};const te=r.getParameter(r.SCISSOR_BOX),ee=r.getParameter(r.VIEWPORT),se=new et().fromArray(te),re=new et().fromArray(ee);function me(k,ie,le,ye){const be=new Uint8Array(4),ae=r.createTexture();r.bindTexture(k,ae),r.texParameteri(k,r.TEXTURE_MIN_FILTER,r.NEAREST),r.texParameteri(k,r.TEXTURE_MAG_FILTER,r.NEAREST);for(let De=0;De<le;De++)k===r.TEXTURE_3D||k===r.TEXTURE_2D_ARRAY?r.texImage3D(ie,0,r.RGBA,1,1,ye,0,r.RGBA,r.UNSIGNED_BYTE,be):r.texImage2D(ie+De,0,r.RGBA,1,1,0,r.RGBA,r.UNSIGNED_BYTE,be);return ae}const Y={};Y[r.TEXTURE_2D]=me(r.TEXTURE_2D,r.TEXTURE_2D,1),Y[r.TEXTURE_CUBE_MAP]=me(r.TEXTURE_CUBE_MAP,r.TEXTURE_CUBE_MAP_POSITIVE_X,6),Y[r.TEXTURE_2D_ARRAY]=me(r.TEXTURE_2D_ARRAY,r.TEXTURE_2D_ARRAY,1,1),Y[r.TEXTURE_3D]=me(r.TEXTURE_3D,r.TEXTURE_3D,1,1),a.setClear(0,0,0,1),s.setClear(1),o.setClear(0),Q(r.DEPTH_TEST),s.setFunc(jr),Mt(!1),ut(Ul),Q(r.CULL_FACE),Ue(xi);function Q(k){d[k]!==!0&&(r.enable(k),d[k]=!0)}function ne(k){d[k]!==!1&&(r.disable(k),d[k]=!1)}function Me(k,ie){return h[k]!==ie?(r.bindFramebuffer(k,ie),h[k]=ie,k===r.DRAW_FRAMEBUFFER&&(h[r.FRAMEBUFFER]=ie),k===r.FRAMEBUFFER&&(h[r.DRAW_FRAMEBUFFER]=ie),!0):!1}function _e(k,ie){let le=m,ye=!1;if(k){le=p.get(ie),le===void 0&&(le=[],p.set(ie,le));const be=k.textures;if(le.length!==be.length||le[0]!==r.COLOR_ATTACHMENT0){for(let ae=0,De=be.length;ae<De;ae++)le[ae]=r.COLOR_ATTACHMENT0+ae;le.length=be.length,ye=!0}}else le[0]!==r.BACK&&(le[0]=r.BACK,ye=!0);ye&&r.drawBuffers(le)}function Re(k){return v!==k?(r.useProgram(k),v=k,!0):!1}const ce={[yi]:r.FUNC_ADD,[hd]:r.FUNC_SUBTRACT,[ud]:r.FUNC_REVERSE_SUBTRACT};ce[dd]=r.MIN,ce[pd]=r.MAX;const Pe={[fd]:r.ZERO,[Zi]:r.ONE,[md]:r.SRC_COLOR,[Ol]:r.SRC_ALPHA,[Md]:r.SRC_ALPHA_SATURATE,[xd]:r.DST_COLOR,[vd]:r.DST_ALPHA,[gd]:r.ONE_MINUS_SRC_COLOR,[Fi]:r.ONE_MINUS_SRC_ALPHA,[yd]:r.ONE_MINUS_DST_COLOR,[_d]:r.ONE_MINUS_DST_ALPHA,[Sd]:r.CONSTANT_COLOR,[wd]:r.ONE_MINUS_CONSTANT_COLOR,[bd]:r.CONSTANT_ALPHA,[Td]:r.ONE_MINUS_CONSTANT_ALPHA};function Ue(k,ie,le,ye,be,ae,De,Se,mt,Ye){if(k===xi){g===!0&&(ne(r.BLEND),g=!1);return}if(g===!1&&(Q(r.BLEND),g=!0),k!==Pn){if(k!==f||Ye!==C){if((y!==yi||S!==yi)&&(r.blendEquation(r.FUNC_ADD),y=yi,S=yi),Ye)switch(k){case Xr:r.blendFuncSeparate(r.ONE,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Il:r.blendFunc(r.ONE,r.ONE);break;case Nl:r.blendFuncSeparate(r.ZERO,r.ONE_MINUS_SRC_COLOR,r.ZERO,r.ONE);break;case Fl:r.blendFuncSeparate(r.DST_COLOR,r.ONE_MINUS_SRC_ALPHA,r.ZERO,r.ONE);break;default:qe("WebGLState: Invalid blending: ",k);break}else switch(k){case Xr:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE_MINUS_SRC_ALPHA,r.ONE,r.ONE_MINUS_SRC_ALPHA);break;case Il:r.blendFuncSeparate(r.SRC_ALPHA,r.ONE,r.ONE,r.ONE);break;case Nl:qe("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Fl:qe("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:qe("WebGLState: Invalid blending: ",k);break}w=null,_=null,b=null,R=null,x.set(0,0,0),A=0,f=k,C=Ye}return}be=be||ie,ae=ae||le,De=De||ye,(ie!==y||be!==S)&&(r.blendEquationSeparate(ce[ie],ce[be]),y=ie,S=be),(le!==w||ye!==_||ae!==b||De!==R)&&(r.blendFuncSeparate(Pe[le],Pe[ye],Pe[ae],Pe[De]),w=le,_=ye,b=ae,R=De),(Se.equals(x)===!1||mt!==A)&&(r.blendColor(Se.r,Se.g,Se.b,mt),x.copy(Se),A=mt),f=k,C=!1}function st(k,ie){k.side===Ht?ne(r.CULL_FACE):Q(r.CULL_FACE);let le=k.side===Ut;ie&&(le=!le),Mt(le),k.blending===Xr&&k.transparent===!1?Ue(xi):Ue(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),s.setFunc(k.depthFunc),s.setTest(k.depthTest),s.setMask(k.depthWrite),a.setMask(k.colorWrite);const ye=k.stencilWrite;o.setTest(ye),ye&&(o.setMask(k.stencilWriteMask),o.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),o.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Dt(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?Q(r.SAMPLE_ALPHA_TO_COVERAGE):ne(r.SAMPLE_ALPHA_TO_COVERAGE)}function Mt(k){P!==k&&(k?r.frontFace(r.CW):r.frontFace(r.CCW),P=k)}function ut(k){k!==od?(Q(r.CULL_FACE),k!==I&&(k===Ul?r.cullFace(r.BACK):k===ld?r.cullFace(r.FRONT):r.cullFace(r.FRONT_AND_BACK))):ne(r.CULL_FACE),I=k}function _t(k){k!==H&&(E&&r.lineWidth(k),H=k)}function Dt(k,ie,le){k?(Q(r.POLYGON_OFFSET_FILL),(F!==ie||V!==le)&&(F=ie,V=le,s.getReversed()&&(ie=-ie),r.polygonOffset(ie,le))):ne(r.POLYGON_OFFSET_FILL)}function rt(k){k?Q(r.SCISSOR_TEST):ne(r.SCISSOR_TEST)}function dt(k){k===void 0&&(k=r.TEXTURE0+K-1),U!==k&&(r.activeTexture(k),U=k)}function B(k,ie,le){le===void 0&&(U===null?le=r.TEXTURE0+K-1:le=U);let ye=X[le];ye===void 0&&(ye={type:void 0,texture:void 0},X[le]=ye),(ye.type!==k||ye.texture!==ie)&&(U!==le&&(r.activeTexture(le),U=le),r.bindTexture(k,ie||Y[k]),ye.type=k,ye.texture=ie)}function bt(){const k=X[U];k!==void 0&&k.type!==void 0&&(r.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function $e(){try{r.compressedTexImage2D(...arguments)}catch(k){qe("WebGLState:",k)}}function L(){try{r.compressedTexImage3D(...arguments)}catch(k){qe("WebGLState:",k)}}function M(){try{r.texSubImage2D(...arguments)}catch(k){qe("WebGLState:",k)}}function G(){try{r.texSubImage3D(...arguments)}catch(k){qe("WebGLState:",k)}}function $(){try{r.compressedTexSubImage2D(...arguments)}catch(k){qe("WebGLState:",k)}}function J(){try{r.compressedTexSubImage3D(...arguments)}catch(k){qe("WebGLState:",k)}}function de(){try{r.texStorage2D(...arguments)}catch(k){qe("WebGLState:",k)}}function ge(){try{r.texStorage3D(...arguments)}catch(k){qe("WebGLState:",k)}}function z(){try{r.texImage2D(...arguments)}catch(k){qe("WebGLState:",k)}}function ue(){try{r.texImage3D(...arguments)}catch(k){qe("WebGLState:",k)}}function pe(k){return u[k]!==void 0?u[k]:r.getParameter(k)}function Ee(k,ie){u[k]!==ie&&(r.pixelStorei(k,ie),u[k]=ie)}function oe(k){se.equals(k)===!1&&(r.scissor(k.x,k.y,k.z,k.w),se.copy(k))}function Fe(k){re.equals(k)===!1&&(r.viewport(k.x,k.y,k.z,k.w),re.copy(k))}function Le(k,ie){let le=c.get(ie);le===void 0&&(le=new WeakMap,c.set(ie,le));let ye=le.get(k);ye===void 0&&(ye=r.getUniformBlockIndex(ie,k.name),le.set(k,ye))}function Oe(k,ie){const le=c.get(ie).get(k);l.get(ie)!==le&&(r.uniformBlockBinding(ie,le,k.__bindingPointIndex),l.set(ie,le))}function Be(){r.disable(r.BLEND),r.disable(r.CULL_FACE),r.disable(r.DEPTH_TEST),r.disable(r.POLYGON_OFFSET_FILL),r.disable(r.SCISSOR_TEST),r.disable(r.STENCIL_TEST),r.disable(r.SAMPLE_ALPHA_TO_COVERAGE),r.blendEquation(r.FUNC_ADD),r.blendFunc(r.ONE,r.ZERO),r.blendFuncSeparate(r.ONE,r.ZERO,r.ONE,r.ZERO),r.blendColor(0,0,0,0),r.colorMask(!0,!0,!0,!0),r.clearColor(0,0,0,0),r.depthMask(!0),r.depthFunc(r.LESS),s.setReversed(!1),r.clearDepth(1),r.stencilMask(4294967295),r.stencilFunc(r.ALWAYS,0,4294967295),r.stencilOp(r.KEEP,r.KEEP,r.KEEP),r.clearStencil(0),r.cullFace(r.BACK),r.frontFace(r.CCW),r.polygonOffset(0,0),r.activeTexture(r.TEXTURE0),r.bindFramebuffer(r.FRAMEBUFFER,null),r.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),r.bindFramebuffer(r.READ_FRAMEBUFFER,null),r.useProgram(null),r.lineWidth(1),r.scissor(0,0,r.canvas.width,r.canvas.height),r.viewport(0,0,r.canvas.width,r.canvas.height),r.pixelStorei(r.PACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_ALIGNMENT,4),r.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,!1),r.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),r.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,r.BROWSER_DEFAULT_WEBGL),r.pixelStorei(r.PACK_ROW_LENGTH,0),r.pixelStorei(r.PACK_SKIP_PIXELS,0),r.pixelStorei(r.PACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_ROW_LENGTH,0),r.pixelStorei(r.UNPACK_IMAGE_HEIGHT,0),r.pixelStorei(r.UNPACK_SKIP_PIXELS,0),r.pixelStorei(r.UNPACK_SKIP_ROWS,0),r.pixelStorei(r.UNPACK_SKIP_IMAGES,0),d={},u={},U=null,X={},h={},p=new WeakMap,m=[],v=null,g=!1,f=null,y=null,w=null,_=null,S=null,b=null,R=null,x=new je(0,0,0),A=0,C=!1,P=null,I=null,H=null,F=null,V=null,se.set(0,0,r.canvas.width,r.canvas.height),re.set(0,0,r.canvas.width,r.canvas.height),a.reset(),s.reset(),o.reset()}return{buffers:{color:a,depth:s,stencil:o},enable:Q,disable:ne,bindFramebuffer:Me,drawBuffers:_e,useProgram:Re,setBlending:Ue,setMaterial:st,setFlipSided:Mt,setCullFace:ut,setLineWidth:_t,setPolygonOffset:Dt,setScissorTest:rt,activeTexture:dt,bindTexture:B,unbindTexture:bt,compressedTexImage2D:$e,compressedTexImage3D:L,texImage2D:z,texImage3D:ue,pixelStorei:Ee,getParameter:pe,updateUBOMapping:Le,uniformBlockBinding:Oe,texStorage2D:de,texStorage3D:ge,texSubImage2D:M,texSubImage3D:G,compressedTexSubImage2D:$,compressedTexSubImage3D:J,scissor:oe,viewport:Fe,reset:Be}}function fv(r,e,t,i,n,a,s){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ve,d=new WeakMap,u=new Set;let h;const p=new WeakMap;let m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(L,M){return m?new OffscreenCanvas(L,M):Vn("canvas")}function g(L,M,G){let $=1;const J=$e(L);if((J.width>G||J.height>G)&&($=G/Math.max(J.width,J.height)),$<1)if(typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&L instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&L instanceof ImageBitmap||typeof VideoFrame<"u"&&L instanceof VideoFrame){const de=Math.floor($*J.width),ge=Math.floor($*J.height);h===void 0&&(h=v(de,ge));const z=M?v(de,ge):h;return z.width=de,z.height=ge,z.getContext("2d").drawImage(L,0,0,de,ge),Ne("WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+de+"x"+ge+")."),z}else return"data"in L&&Ne("WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),L;return L}function f(L){return L.generateMipmaps}function y(L){r.generateMipmap(L)}function w(L){return L.isWebGLCubeRenderTarget?r.TEXTURE_CUBE_MAP:L.isWebGL3DRenderTarget?r.TEXTURE_3D:L.isWebGLArrayRenderTarget||L.isCompressedArrayTexture?r.TEXTURE_2D_ARRAY:r.TEXTURE_2D}function _(L,M,G,$,J,de=!1){if(L!==null){if(r[L]!==void 0)return r[L];Ne("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ge;$&&(ge=e.get("EXT_texture_norm16"),ge||Ne("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let z=M;if(M===r.RED&&(G===r.FLOAT&&(z=r.R32F),G===r.HALF_FLOAT&&(z=r.R16F),G===r.UNSIGNED_BYTE&&(z=r.R8),G===r.UNSIGNED_SHORT&&ge&&(z=ge.R16_EXT),G===r.SHORT&&ge&&(z=ge.R16_SNORM_EXT)),M===r.RED_INTEGER&&(G===r.UNSIGNED_BYTE&&(z=r.R8UI),G===r.UNSIGNED_SHORT&&(z=r.R16UI),G===r.UNSIGNED_INT&&(z=r.R32UI),G===r.BYTE&&(z=r.R8I),G===r.SHORT&&(z=r.R16I),G===r.INT&&(z=r.R32I)),M===r.RG&&(G===r.FLOAT&&(z=r.RG32F),G===r.HALF_FLOAT&&(z=r.RG16F),G===r.UNSIGNED_BYTE&&(z=r.RG8),G===r.UNSIGNED_SHORT&&ge&&(z=ge.RG16_EXT),G===r.SHORT&&ge&&(z=ge.RG16_SNORM_EXT)),M===r.RG_INTEGER&&(G===r.UNSIGNED_BYTE&&(z=r.RG8UI),G===r.UNSIGNED_SHORT&&(z=r.RG16UI),G===r.UNSIGNED_INT&&(z=r.RG32UI),G===r.BYTE&&(z=r.RG8I),G===r.SHORT&&(z=r.RG16I),G===r.INT&&(z=r.RG32I)),M===r.RGB_INTEGER&&(G===r.UNSIGNED_BYTE&&(z=r.RGB8UI),G===r.UNSIGNED_SHORT&&(z=r.RGB16UI),G===r.UNSIGNED_INT&&(z=r.RGB32UI),G===r.BYTE&&(z=r.RGB8I),G===r.SHORT&&(z=r.RGB16I),G===r.INT&&(z=r.RGB32I)),M===r.RGBA_INTEGER&&(G===r.UNSIGNED_BYTE&&(z=r.RGBA8UI),G===r.UNSIGNED_SHORT&&(z=r.RGBA16UI),G===r.UNSIGNED_INT&&(z=r.RGBA32UI),G===r.BYTE&&(z=r.RGBA8I),G===r.SHORT&&(z=r.RGBA16I),G===r.INT&&(z=r.RGBA32I)),M===r.RGB&&(G===r.UNSIGNED_SHORT&&ge&&(z=ge.RGB16_EXT),G===r.SHORT&&ge&&(z=ge.RGB16_SNORM_EXT),G===r.UNSIGNED_INT_5_9_9_9_REV&&(z=r.RGB9_E5),G===r.UNSIGNED_INT_10F_11F_11F_REV&&(z=r.R11F_G11F_B10F)),M===r.RGBA){const ue=de?zn:We.getTransfer(J);G===r.FLOAT&&(z=r.RGBA32F),G===r.HALF_FLOAT&&(z=r.RGBA16F),G===r.UNSIGNED_BYTE&&(z=ue===Ze?r.SRGB8_ALPHA8:r.RGBA8),G===r.UNSIGNED_SHORT&&ge&&(z=ge.RGBA16_EXT),G===r.SHORT&&ge&&(z=ge.RGBA16_SNORM_EXT),G===r.UNSIGNED_SHORT_4_4_4_4&&(z=r.RGBA4),G===r.UNSIGNED_SHORT_5_5_5_1&&(z=r.RGB5_A1)}return(z===r.R16F||z===r.R32F||z===r.RG16F||z===r.RG32F||z===r.RGBA16F||z===r.RGBA32F)&&e.get("EXT_color_buffer_float"),z}function S(L,M){let G;return L?M===null||M===li||M===Yr?G=r.DEPTH24_STENCIL8:M===ci?G=r.DEPTH32F_STENCIL8:M===qr&&(G=r.DEPTH24_STENCIL8,Ne("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===li||M===Yr?G=r.DEPTH_COMPONENT24:M===ci?G=r.DEPTH_COMPONENT32F:M===qr&&(G=r.DEPTH_COMPONENT16),G}function b(L,M){return f(L)===!0||L.isFramebufferTexture&&L.minFilter!==wt&&L.minFilter!==xt?Math.log2(Math.max(M.width,M.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?M.mipmaps.length:1}function R(L){const M=L.target;M.removeEventListener("dispose",R),A(M),M.isVideoTexture&&d.delete(M),M.isHTMLTexture&&u.delete(M)}function x(L){const M=L.target;M.removeEventListener("dispose",x),P(M)}function A(L){const M=i.get(L);if(M.__webglInit===void 0)return;const G=L.source,$=p.get(G);if($){const J=$[M.__cacheKey];J.usedTimes--,J.usedTimes===0&&C(L),Object.keys($).length===0&&p.delete(G)}i.remove(L)}function C(L){const M=i.get(L);r.deleteTexture(M.__webglTexture);const G=L.source,$=p.get(G);delete $[M.__cacheKey],s.memory.textures--}function P(L){const M=i.get(L);if(L.depthTexture&&(L.depthTexture.dispose(),i.remove(L.depthTexture)),L.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(M.__webglFramebuffer[$]))for(let J=0;J<M.__webglFramebuffer[$].length;J++)r.deleteFramebuffer(M.__webglFramebuffer[$][J]);else r.deleteFramebuffer(M.__webglFramebuffer[$]);M.__webglDepthbuffer&&r.deleteRenderbuffer(M.__webglDepthbuffer[$])}else{if(Array.isArray(M.__webglFramebuffer))for(let $=0;$<M.__webglFramebuffer.length;$++)r.deleteFramebuffer(M.__webglFramebuffer[$]);else r.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&r.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&r.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let $=0;$<M.__webglColorRenderbuffer.length;$++)M.__webglColorRenderbuffer[$]&&r.deleteRenderbuffer(M.__webglColorRenderbuffer[$]);M.__webglDepthRenderbuffer&&r.deleteRenderbuffer(M.__webglDepthRenderbuffer)}const G=L.textures;for(let $=0,J=G.length;$<J;$++){const de=i.get(G[$]);de.__webglTexture&&(r.deleteTexture(de.__webglTexture),s.memory.textures--),i.remove(G[$])}i.remove(L)}let I=0;function H(){I=0}function F(){return I}function V(L){I=L}function K(){const L=I;return L>=n.maxTextures&&Ne("WebGLTextures: Trying to use "+(L+1)+" texture units while this GPU supports only "+n.maxTextures),I+=1,L}function E(L){const M=[];return M.push(L.wrapS),M.push(L.wrapT),M.push(L.wrapR||0),M.push(L.magFilter),M.push(L.minFilter),M.push(L.anisotropy),M.push(L.internalFormat),M.push(L.format),M.push(L.type),M.push(L.generateMipmaps),M.push(L.premultiplyAlpha),M.push(L.flipY),M.push(L.unpackAlignment),M.push(L.colorSpace),M.join()}function N(L,M){const G=i.get(L);if(L.isVideoTexture&&B(L),L.isRenderTargetTexture===!1&&L.isExternalTexture!==!0&&L.version>0&&G.__version!==L.version){const $=L.image;if($===null)Ne("WebGLRenderer: Texture marked for update but no image data found.");else if($.complete===!1)Ne("WebGLRenderer: Texture marked for update but image is incomplete");else{ne(G,L,M);return}}else L.isExternalTexture&&(G.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(r.TEXTURE_2D,G.__webglTexture,r.TEXTURE0+M)}function D(L,M){const G=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&G.__version!==L.version){ne(G,L,M);return}else L.isExternalTexture&&(G.__webglTexture=L.sourceTexture?L.sourceTexture:null);t.bindTexture(r.TEXTURE_2D_ARRAY,G.__webglTexture,r.TEXTURE0+M)}function U(L,M){const G=i.get(L);if(L.isRenderTargetTexture===!1&&L.version>0&&G.__version!==L.version){ne(G,L,M);return}t.bindTexture(r.TEXTURE_3D,G.__webglTexture,r.TEXTURE0+M)}function X(L,M){const G=i.get(L);if(L.isCubeDepthTexture!==!0&&L.version>0&&G.__version!==L.version){Me(G,L,M);return}t.bindTexture(r.TEXTURE_CUBE_MAP,G.__webglTexture,r.TEXTURE0+M)}const te={[cs]:r.REPEAT,[Mi]:r.CLAMP_TO_EDGE,[hs]:r.MIRRORED_REPEAT},ee={[wt]:r.NEAREST,[Rd]:r.NEAREST_MIPMAP_NEAREST,[Un]:r.NEAREST_MIPMAP_LINEAR,[xt]:r.LINEAR,[us]:r.LINEAR_MIPMAP_NEAREST,[Si]:r.LINEAR_MIPMAP_LINEAR},se={[Id]:r.NEVER,[Bd]:r.ALWAYS,[Nd]:r.LESS,[$s]:r.LEQUAL,[Fd]:r.EQUAL,[Zs]:r.GEQUAL,[Od]:r.GREATER,[kd]:r.NOTEQUAL};function re(L,M){if(M.type===ci&&e.has("OES_texture_float_linear")===!1&&(M.magFilter===xt||M.magFilter===us||M.magFilter===Un||M.magFilter===Si||M.minFilter===xt||M.minFilter===us||M.minFilter===Un||M.minFilter===Si)&&Ne("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),r.texParameteri(L,r.TEXTURE_WRAP_S,te[M.wrapS]),r.texParameteri(L,r.TEXTURE_WRAP_T,te[M.wrapT]),(L===r.TEXTURE_3D||L===r.TEXTURE_2D_ARRAY)&&r.texParameteri(L,r.TEXTURE_WRAP_R,te[M.wrapR]),r.texParameteri(L,r.TEXTURE_MAG_FILTER,ee[M.magFilter]),r.texParameteri(L,r.TEXTURE_MIN_FILTER,ee[M.minFilter]),M.compareFunction&&(r.texParameteri(L,r.TEXTURE_COMPARE_MODE,r.COMPARE_REF_TO_TEXTURE),r.texParameteri(L,r.TEXTURE_COMPARE_FUNC,se[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===wt||M.minFilter!==Un&&M.minFilter!==Si||M.type===ci&&e.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||i.get(M).__currentAnisotropy){const G=e.get("EXT_texture_filter_anisotropic");r.texParameterf(L,G.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,n.getMaxAnisotropy())),i.get(M).__currentAnisotropy=M.anisotropy}}}function me(L,M){let G=!1;L.__webglInit===void 0&&(L.__webglInit=!0,M.addEventListener("dispose",R));const $=M.source;let J=p.get($);J===void 0&&(J={},p.set($,J));const de=E(M);if(de!==L.__cacheKey){J[de]===void 0&&(J[de]={texture:r.createTexture(),usedTimes:0},s.memory.textures++,G=!0),J[de].usedTimes++;const ge=J[L.__cacheKey];ge!==void 0&&(J[L.__cacheKey].usedTimes--,ge.usedTimes===0&&C(M)),L.__cacheKey=de,L.__webglTexture=J[de].texture}return G}function Y(L,M,G){return Math.floor(Math.floor(L/G)/M)}function Q(L,M,G,$){const J=L.updateRanges;if(J.length===0)t.texSubImage2D(r.TEXTURE_2D,0,0,0,M.width,M.height,G,$,M.data);else{J.sort((pe,Ee)=>pe.start-Ee.start);let de=0;for(let pe=1;pe<J.length;pe++){const Ee=J[de],oe=J[pe],Fe=Ee.start+Ee.count,Le=Y(oe.start,M.width,4),Oe=Y(Ee.start,M.width,4);oe.start<=Fe+1&&Le===Oe&&Y(oe.start+oe.count-1,M.width,4)===Le?Ee.count=Math.max(Ee.count,oe.start+oe.count-Ee.start):(++de,J[de]=oe)}J.length=de+1;const ge=t.getParameter(r.UNPACK_ROW_LENGTH),z=t.getParameter(r.UNPACK_SKIP_PIXELS),ue=t.getParameter(r.UNPACK_SKIP_ROWS);t.pixelStorei(r.UNPACK_ROW_LENGTH,M.width);for(let pe=0,Ee=J.length;pe<Ee;pe++){const oe=J[pe],Fe=Math.floor(oe.start/4),Le=Math.ceil(oe.count/4),Oe=Fe%M.width,Be=Math.floor(Fe/M.width),k=Le;t.pixelStorei(r.UNPACK_SKIP_PIXELS,Oe),t.pixelStorei(r.UNPACK_SKIP_ROWS,Be),t.texSubImage2D(r.TEXTURE_2D,0,Oe,Be,k,1,G,$,M.data)}L.clearUpdateRanges(),t.pixelStorei(r.UNPACK_ROW_LENGTH,ge),t.pixelStorei(r.UNPACK_SKIP_PIXELS,z),t.pixelStorei(r.UNPACK_SKIP_ROWS,ue)}}function ne(L,M,G){let $=r.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&($=r.TEXTURE_2D_ARRAY),M.isData3DTexture&&($=r.TEXTURE_3D);const J=me(L,M),de=M.source;t.bindTexture($,L.__webglTexture,r.TEXTURE0+G);const ge=i.get(de);if(de.version!==ge.__version||J===!0){if(t.activeTexture(r.TEXTURE0+G),!(typeof ImageBitmap<"u"&&M.image instanceof ImageBitmap)){const ie=We.getPrimaries(We.workingColorSpace),le=M.colorSpace===Oi?null:We.getPrimaries(M.colorSpace),ye=M.colorSpace===Oi||ie===le?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ye)}t.pixelStorei(r.UNPACK_ALIGNMENT,M.unpackAlignment);let z=g(M.image,!1,n.maxTextureSize);z=bt(M,z);const ue=a.convert(M.format,M.colorSpace),pe=a.convert(M.type);let Ee=_(M.internalFormat,ue,pe,M.normalized,M.colorSpace,M.isVideoTexture);re($,M);let oe;const Fe=M.mipmaps,Le=M.isVideoTexture!==!0,Oe=ge.__version===void 0||J===!0,Be=de.dataReady,k=b(M,z);if(M.isDepthTexture)Ee=S(M.format===Ki,M.type),Oe&&(Le?t.texStorage2D(r.TEXTURE_2D,1,Ee,z.width,z.height):t.texImage2D(r.TEXTURE_2D,0,Ee,z.width,z.height,0,ue,pe,null));else if(M.isDataTexture)if(Fe.length>0){Le&&Oe&&t.texStorage2D(r.TEXTURE_2D,k,Ee,Fe[0].width,Fe[0].height);for(let ie=0,le=Fe.length;ie<le;ie++)oe=Fe[ie],Le?Be&&t.texSubImage2D(r.TEXTURE_2D,ie,0,0,oe.width,oe.height,ue,pe,oe.data):t.texImage2D(r.TEXTURE_2D,ie,Ee,oe.width,oe.height,0,ue,pe,oe.data);M.generateMipmaps=!1}else Le?(Oe&&t.texStorage2D(r.TEXTURE_2D,k,Ee,z.width,z.height),Be&&Q(M,z,ue,pe)):t.texImage2D(r.TEXTURE_2D,0,Ee,z.width,z.height,0,ue,pe,z.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Le&&Oe&&t.texStorage3D(r.TEXTURE_2D_ARRAY,k,Ee,Fe[0].width,Fe[0].height,z.depth);for(let ie=0,le=Fe.length;ie<le;ie++)if(oe=Fe[ie],M.format!==Jt)if(ue!==null)if(Le){if(Be)if(M.layerUpdates.size>0){const ye=Bc(oe.width,oe.height,M.format,M.type);for(const be of M.layerUpdates){const ae=oe.data.subarray(be*ye/oe.data.BYTES_PER_ELEMENT,(be+1)*ye/oe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ie,0,0,be,oe.width,oe.height,1,ue,ae)}}else t.compressedTexSubImage3D(r.TEXTURE_2D_ARRAY,ie,0,0,0,oe.width,oe.height,z.depth,ue,oe.data)}else t.compressedTexImage3D(r.TEXTURE_2D_ARRAY,ie,Ee,oe.width,oe.height,z.depth,0,oe.data,0,0);else Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Le?Be&&t.texSubImage3D(r.TEXTURE_2D_ARRAY,ie,0,0,0,oe.width,oe.height,z.depth,ue,pe,oe.data):t.texImage3D(r.TEXTURE_2D_ARRAY,ie,Ee,oe.width,oe.height,z.depth,0,ue,pe,oe.data);M.layerUpdates.size>0&&M.clearLayerUpdates()}else{Le&&Oe&&t.texStorage2D(r.TEXTURE_2D,k,Ee,Fe[0].width,Fe[0].height);for(let ie=0,le=Fe.length;ie<le;ie++)oe=Fe[ie],M.format!==Jt?ue!==null?Le?Be&&t.compressedTexSubImage2D(r.TEXTURE_2D,ie,0,0,oe.width,oe.height,ue,oe.data):t.compressedTexImage2D(r.TEXTURE_2D,ie,Ee,oe.width,oe.height,0,oe.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Le?Be&&t.texSubImage2D(r.TEXTURE_2D,ie,0,0,oe.width,oe.height,ue,pe,oe.data):t.texImage2D(r.TEXTURE_2D,ie,Ee,oe.width,oe.height,0,ue,pe,oe.data)}else if(M.isDataArrayTexture)if(Le){if(Oe&&t.texStorage3D(r.TEXTURE_2D_ARRAY,k,Ee,z.width,z.height,z.depth),Be)if(M.layerUpdates.size>0){const ie=Bc(z.width,z.height,M.format,M.type);for(const le of M.layerUpdates){const ye=z.data.subarray(le*ie/z.data.BYTES_PER_ELEMENT,(le+1)*ie/z.data.BYTES_PER_ELEMENT);t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,le,z.width,z.height,1,ue,pe,ye)}M.clearLayerUpdates()}else t.texSubImage3D(r.TEXTURE_2D_ARRAY,0,0,0,0,z.width,z.height,z.depth,ue,pe,z.data)}else t.texImage3D(r.TEXTURE_2D_ARRAY,0,Ee,z.width,z.height,z.depth,0,ue,pe,z.data);else if(M.isData3DTexture)Le?(Oe&&t.texStorage3D(r.TEXTURE_3D,k,Ee,z.width,z.height,z.depth),Be&&t.texSubImage3D(r.TEXTURE_3D,0,0,0,0,z.width,z.height,z.depth,ue,pe,z.data)):t.texImage3D(r.TEXTURE_3D,0,Ee,z.width,z.height,z.depth,0,ue,pe,z.data);else if(M.isFramebufferTexture){if(Oe)if(Le)t.texStorage2D(r.TEXTURE_2D,k,Ee,z.width,z.height);else{let ie=z.width,le=z.height;for(let ye=0;ye<k;ye++)t.texImage2D(r.TEXTURE_2D,ye,Ee,ie,le,0,ue,pe,null),ie>>=1,le>>=1}}else if(M.isHTMLTexture){if("texElementImage2D"in r){const ie=r.canvas;if(ie.hasAttribute("layoutsubtree")||ie.setAttribute("layoutsubtree","true"),z.parentNode!==ie){ie.appendChild(z),u.add(M),ie.onpaint=le=>{const ye=le.changedElements;for(const be of u)ye.includes(be.image)&&(be.needsUpdate=!0)},ie.requestPaint();return}if(r.texElementImage2D.length===3)r.texElementImage2D(r.TEXTURE_2D,r.RGBA8,z);else{const le=r.RGBA,ye=r.RGBA,be=r.UNSIGNED_BYTE;r.texElementImage2D(r.TEXTURE_2D,0,le,ye,be,z)}r.texParameteri(r.TEXTURE_2D,r.TEXTURE_MIN_FILTER,r.LINEAR),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_S,r.CLAMP_TO_EDGE),r.texParameteri(r.TEXTURE_2D,r.TEXTURE_WRAP_T,r.CLAMP_TO_EDGE)}}else if(Fe.length>0){if(Le&&Oe){const ie=$e(Fe[0]);t.texStorage2D(r.TEXTURE_2D,k,Ee,ie.width,ie.height)}for(let ie=0,le=Fe.length;ie<le;ie++)oe=Fe[ie],Le?Be&&t.texSubImage2D(r.TEXTURE_2D,ie,0,0,ue,pe,oe):t.texImage2D(r.TEXTURE_2D,ie,Ee,ue,pe,oe);M.generateMipmaps=!1}else if(Le){if(Oe){const ie=$e(z);t.texStorage2D(r.TEXTURE_2D,k,Ee,ie.width,ie.height)}Be&&t.texSubImage2D(r.TEXTURE_2D,0,0,0,ue,pe,z)}else t.texImage2D(r.TEXTURE_2D,0,Ee,ue,pe,z);f(M)&&y($),ge.__version=de.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function Me(L,M,G){if(M.image.length!==6)return;const $=me(L,M),J=M.source;t.bindTexture(r.TEXTURE_CUBE_MAP,L.__webglTexture,r.TEXTURE0+G);const de=i.get(J);if(J.version!==de.__version||$===!0){t.activeTexture(r.TEXTURE0+G);const ge=We.getPrimaries(We.workingColorSpace),z=M.colorSpace===Oi?null:We.getPrimaries(M.colorSpace),ue=M.colorSpace===Oi||ge===z?r.NONE:r.BROWSER_DEFAULT_WEBGL;t.pixelStorei(r.UNPACK_FLIP_Y_WEBGL,M.flipY),t.pixelStorei(r.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),t.pixelStorei(r.UNPACK_ALIGNMENT,M.unpackAlignment),t.pixelStorei(r.UNPACK_COLORSPACE_CONVERSION_WEBGL,ue);const pe=M.isCompressedTexture||M.image[0].isCompressedTexture,Ee=M.image[0]&&M.image[0].isDataTexture,oe=[];for(let ae=0;ae<6;ae++)!pe&&!Ee?oe[ae]=g(M.image[ae],!0,n.maxCubemapSize):oe[ae]=Ee?M.image[ae].image:M.image[ae],oe[ae]=bt(M,oe[ae]);const Fe=oe[0],Le=a.convert(M.format,M.colorSpace),Oe=a.convert(M.type),Be=_(M.internalFormat,Le,Oe,M.normalized,M.colorSpace),k=M.isVideoTexture!==!0,ie=de.__version===void 0||$===!0,le=J.dataReady;let ye=b(M,Fe);re(r.TEXTURE_CUBE_MAP,M);let be;if(pe){k&&ie&&t.texStorage2D(r.TEXTURE_CUBE_MAP,ye,Be,Fe.width,Fe.height);for(let ae=0;ae<6;ae++){be=oe[ae].mipmaps;for(let De=0;De<be.length;De++){const Se=be[De];M.format!==Jt?Le!==null?k?le&&t.compressedTexSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De,0,0,Se.width,Se.height,Le,Se.data):t.compressedTexImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De,Be,Se.width,Se.height,0,Se.data):Ne("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?le&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De,0,0,Se.width,Se.height,Le,Oe,Se.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De,Be,Se.width,Se.height,0,Le,Oe,Se.data)}}}else{if(be=M.mipmaps,k&&ie){be.length>0&&ye++;const ae=$e(oe[0]);t.texStorage2D(r.TEXTURE_CUBE_MAP,ye,Be,ae.width,ae.height)}for(let ae=0;ae<6;ae++)if(Ee){k?le&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,oe[ae].width,oe[ae].height,Le,Oe,oe[ae].data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Be,oe[ae].width,oe[ae].height,0,Le,Oe,oe[ae].data);for(let De=0;De<be.length;De++){const Se=be[De].image[ae].image;k?le&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De+1,0,0,Se.width,Se.height,Le,Oe,Se.data):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De+1,Be,Se.width,Se.height,0,Le,Oe,Se.data)}}else{k?le&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,0,0,Le,Oe,oe[ae]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,0,Be,Le,Oe,oe[ae]);for(let De=0;De<be.length;De++){const Se=be[De];k?le&&t.texSubImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De+1,0,0,Le,Oe,Se.image[ae]):t.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+ae,De+1,Be,Le,Oe,Se.image[ae])}}}f(M)&&y(r.TEXTURE_CUBE_MAP),de.__version=J.version,M.onUpdate&&M.onUpdate(M)}L.__version=M.version}function _e(L,M,G,$,J,de){const ge=a.convert(G.format,G.colorSpace),z=a.convert(G.type),ue=_(G.internalFormat,ge,z,G.normalized,G.colorSpace),pe=i.get(M),Ee=i.get(G);if(Ee.__renderTarget=M,!pe.__hasExternalTextures){const oe=Math.max(1,M.width>>de),Fe=Math.max(1,M.height>>de);J===r.TEXTURE_3D||J===r.TEXTURE_2D_ARRAY?t.texImage3D(J,de,ue,oe,Fe,M.depth,0,ge,z,null):t.texImage2D(J,de,ue,oe,Fe,0,ge,z,null)}t.bindFramebuffer(r.FRAMEBUFFER,L),dt(M)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,$,J,Ee.__webglTexture,0,rt(M)):(J===r.TEXTURE_2D||J>=r.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=r.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&r.framebufferTexture2D(r.FRAMEBUFFER,$,J,Ee.__webglTexture,de),t.bindFramebuffer(r.FRAMEBUFFER,null)}function Re(L,M,G){if(r.bindRenderbuffer(r.RENDERBUFFER,L),M.depthBuffer){const $=M.depthTexture,J=$&&$.isDepthTexture?$.type:null,de=S(M.stencilBuffer,J),ge=M.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;dt(M)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,rt(M),de,M.width,M.height):G?r.renderbufferStorageMultisample(r.RENDERBUFFER,rt(M),de,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,de,M.width,M.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,ge,r.RENDERBUFFER,L)}else{const $=M.textures;for(let J=0;J<$.length;J++){const de=$[J],ge=a.convert(de.format,de.colorSpace),z=a.convert(de.type),ue=_(de.internalFormat,ge,z,de.normalized,de.colorSpace);dt(M)?o.renderbufferStorageMultisampleEXT(r.RENDERBUFFER,rt(M),ue,M.width,M.height):G?r.renderbufferStorageMultisample(r.RENDERBUFFER,rt(M),ue,M.width,M.height):r.renderbufferStorage(r.RENDERBUFFER,ue,M.width,M.height)}}r.bindRenderbuffer(r.RENDERBUFFER,null)}function ce(L,M,G){const $=M.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(r.FRAMEBUFFER,L),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const J=i.get(M.depthTexture);if(J.__renderTarget=M,(!J.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),$){if(J.__webglInit===void 0&&(J.__webglInit=!0,M.depthTexture.addEventListener("dispose",R)),J.__webglTexture===void 0){J.__webglTexture=r.createTexture(),t.bindTexture(r.TEXTURE_CUBE_MAP,J.__webglTexture),re(r.TEXTURE_CUBE_MAP,M.depthTexture);const pe=a.convert(M.depthTexture.format),Ee=a.convert(M.depthTexture.type);let oe;M.depthTexture.format===wi?oe=r.DEPTH_COMPONENT24:M.depthTexture.format===Ki&&(oe=r.DEPTH24_STENCIL8);for(let Fe=0;Fe<6;Fe++)r.texImage2D(r.TEXTURE_CUBE_MAP_POSITIVE_X+Fe,0,oe,M.width,M.height,0,pe,Ee,null)}}else N(M.depthTexture,0);const de=J.__webglTexture,ge=rt(M),z=$?r.TEXTURE_CUBE_MAP_POSITIVE_X+G:r.TEXTURE_2D,ue=M.depthTexture.format===Ki?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;if(M.depthTexture.format===wi)dt(M)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ue,z,de,0,ge):r.framebufferTexture2D(r.FRAMEBUFFER,ue,z,de,0);else if(M.depthTexture.format===Ki)dt(M)?o.framebufferTexture2DMultisampleEXT(r.FRAMEBUFFER,ue,z,de,0,ge):r.framebufferTexture2D(r.FRAMEBUFFER,ue,z,de,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Pe(L){const M=i.get(L),G=L.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==L.depthTexture){const $=L.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),$){const J=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,$.removeEventListener("dispose",J)};$.addEventListener("dispose",J),M.__depthDisposeCallback=J}M.__boundDepthTexture=$}if(L.depthTexture&&!M.__autoAllocateDepthBuffer)if(G)for(let $=0;$<6;$++)ce(M.__webglFramebuffer[$],L,$);else{const $=L.texture.mipmaps;$&&$.length>0?ce(M.__webglFramebuffer[0],L,0):ce(M.__webglFramebuffer,L,0)}else if(G){M.__webglDepthbuffer=[];for(let $=0;$<6;$++)if(t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer[$]),M.__webglDepthbuffer[$]===void 0)M.__webglDepthbuffer[$]=r.createRenderbuffer(),Re(M.__webglDepthbuffer[$],L,!1);else{const J=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,de=M.__webglDepthbuffer[$];r.bindRenderbuffer(r.RENDERBUFFER,de),r.framebufferRenderbuffer(r.FRAMEBUFFER,J,r.RENDERBUFFER,de)}}else{const $=L.texture.mipmaps;if($&&$.length>0?t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer[0]):t.bindFramebuffer(r.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=r.createRenderbuffer(),Re(M.__webglDepthbuffer,L,!1);else{const J=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,de=M.__webglDepthbuffer;r.bindRenderbuffer(r.RENDERBUFFER,de),r.framebufferRenderbuffer(r.FRAMEBUFFER,J,r.RENDERBUFFER,de)}}t.bindFramebuffer(r.FRAMEBUFFER,null)}function Ue(L,M,G){const $=i.get(L);M!==void 0&&_e($.__webglFramebuffer,L,L.texture,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,0),G!==void 0&&Pe(L)}function st(L){const M=L.texture,G=i.get(L),$=i.get(M);L.addEventListener("dispose",x);const J=L.textures,de=L.isWebGLCubeRenderTarget===!0,ge=J.length>1;if(ge||($.__webglTexture===void 0&&($.__webglTexture=r.createTexture()),$.__version=M.version,s.memory.textures++),de){G.__webglFramebuffer=[];for(let z=0;z<6;z++)if(M.mipmaps&&M.mipmaps.length>0){G.__webglFramebuffer[z]=[];for(let ue=0;ue<M.mipmaps.length;ue++)G.__webglFramebuffer[z][ue]=r.createFramebuffer()}else G.__webglFramebuffer[z]=r.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){G.__webglFramebuffer=[];for(let z=0;z<M.mipmaps.length;z++)G.__webglFramebuffer[z]=r.createFramebuffer()}else G.__webglFramebuffer=r.createFramebuffer();if(ge)for(let z=0,ue=J.length;z<ue;z++){const pe=i.get(J[z]);pe.__webglTexture===void 0&&(pe.__webglTexture=r.createTexture(),s.memory.textures++)}if(L.samples>0&&dt(L)===!1){G.__webglMultisampledFramebuffer=r.createFramebuffer(),G.__webglColorRenderbuffer=[],t.bindFramebuffer(r.FRAMEBUFFER,G.__webglMultisampledFramebuffer);for(let z=0;z<J.length;z++){const ue=J[z];G.__webglColorRenderbuffer[z]=r.createRenderbuffer(),r.bindRenderbuffer(r.RENDERBUFFER,G.__webglColorRenderbuffer[z]);const pe=a.convert(ue.format,ue.colorSpace),Ee=a.convert(ue.type),oe=_(ue.internalFormat,pe,Ee,ue.normalized,ue.colorSpace,L.isXRRenderTarget===!0),Fe=rt(L);r.renderbufferStorageMultisample(r.RENDERBUFFER,Fe,oe,L.width,L.height),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+z,r.RENDERBUFFER,G.__webglColorRenderbuffer[z])}r.bindRenderbuffer(r.RENDERBUFFER,null),L.depthBuffer&&(G.__webglDepthRenderbuffer=r.createRenderbuffer(),Re(G.__webglDepthRenderbuffer,L,!0)),t.bindFramebuffer(r.FRAMEBUFFER,null)}}if(de){t.bindTexture(r.TEXTURE_CUBE_MAP,$.__webglTexture),re(r.TEXTURE_CUBE_MAP,M);for(let z=0;z<6;z++)if(M.mipmaps&&M.mipmaps.length>0)for(let ue=0;ue<M.mipmaps.length;ue++)_e(G.__webglFramebuffer[z][ue],L,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+z,ue);else _e(G.__webglFramebuffer[z],L,M,r.COLOR_ATTACHMENT0,r.TEXTURE_CUBE_MAP_POSITIVE_X+z,0);f(M)&&y(r.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ge){for(let z=0,ue=J.length;z<ue;z++){const pe=J[z],Ee=i.get(pe);let oe=r.TEXTURE_2D;(L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(oe=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(oe,Ee.__webglTexture),re(oe,pe),_e(G.__webglFramebuffer,L,pe,r.COLOR_ATTACHMENT0+z,oe,0),f(pe)&&y(oe)}t.unbindTexture()}else{let z=r.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(z=L.isWebGL3DRenderTarget?r.TEXTURE_3D:r.TEXTURE_2D_ARRAY),t.bindTexture(z,$.__webglTexture),re(z,M),M.mipmaps&&M.mipmaps.length>0)for(let ue=0;ue<M.mipmaps.length;ue++)_e(G.__webglFramebuffer[ue],L,M,r.COLOR_ATTACHMENT0,z,ue);else _e(G.__webglFramebuffer,L,M,r.COLOR_ATTACHMENT0,z,0);f(M)&&y(z),t.unbindTexture()}L.depthBuffer&&Pe(L)}function Mt(L){const M=L.textures;for(let G=0,$=M.length;G<$;G++){const J=M[G];if(f(J)){const de=w(L),ge=i.get(J).__webglTexture;t.bindTexture(de,ge),y(de),t.unbindTexture()}}}const ut=[],_t=[];function Dt(L){if(L.samples>0){if(dt(L)===!1){const M=L.textures,G=L.width,$=L.height;let J=r.COLOR_BUFFER_BIT;const de=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT,ge=i.get(L),z=M.length>1;if(z)for(let pe=0;pe<M.length;pe++)t.bindFramebuffer(r.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+pe,r.RENDERBUFFER,null),t.bindFramebuffer(r.FRAMEBUFFER,ge.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+pe,r.TEXTURE_2D,null,0);t.bindFramebuffer(r.READ_FRAMEBUFFER,ge.__webglMultisampledFramebuffer);const ue=L.texture.mipmaps;ue&&ue.length>0?t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ge.__webglFramebuffer[0]):t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ge.__webglFramebuffer);for(let pe=0;pe<M.length;pe++){if(L.resolveDepthBuffer&&(L.depthBuffer&&(J|=r.DEPTH_BUFFER_BIT),L.stencilBuffer&&L.resolveStencilBuffer&&(J|=r.STENCIL_BUFFER_BIT)),z){r.framebufferRenderbuffer(r.READ_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.RENDERBUFFER,ge.__webglColorRenderbuffer[pe]);const Ee=i.get(M[pe]).__webglTexture;r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0,r.TEXTURE_2D,Ee,0)}r.blitFramebuffer(0,0,G,$,0,0,G,$,J,r.NEAREST),l===!0&&(ut.length=0,_t.length=0,ut.push(r.COLOR_ATTACHMENT0+pe),L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&(ut.push(de),_t.push(de),r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,_t)),r.invalidateFramebuffer(r.READ_FRAMEBUFFER,ut))}if(t.bindFramebuffer(r.READ_FRAMEBUFFER,null),t.bindFramebuffer(r.DRAW_FRAMEBUFFER,null),z)for(let pe=0;pe<M.length;pe++){t.bindFramebuffer(r.FRAMEBUFFER,ge.__webglMultisampledFramebuffer),r.framebufferRenderbuffer(r.FRAMEBUFFER,r.COLOR_ATTACHMENT0+pe,r.RENDERBUFFER,ge.__webglColorRenderbuffer[pe]);const Ee=i.get(M[pe]).__webglTexture;t.bindFramebuffer(r.FRAMEBUFFER,ge.__webglFramebuffer),r.framebufferTexture2D(r.DRAW_FRAMEBUFFER,r.COLOR_ATTACHMENT0+pe,r.TEXTURE_2D,Ee,0)}t.bindFramebuffer(r.DRAW_FRAMEBUFFER,ge.__webglMultisampledFramebuffer)}else if(L.depthBuffer&&L.storeMultisampledDepthBuffer===!1&&l){const M=L.stencilBuffer?r.DEPTH_STENCIL_ATTACHMENT:r.DEPTH_ATTACHMENT;r.invalidateFramebuffer(r.DRAW_FRAMEBUFFER,[M])}}}function rt(L){return Math.min(n.maxSamples,L.samples)}function dt(L){const M=i.get(L);return L.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function B(L){const M=s.render.frame;d.get(L)!==M&&(d.set(L,M),L.update())}function bt(L,M){const G=L.colorSpace,$=L.format,J=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||G!==$r&&G!==Oi&&(We.getTransfer(G)===Ze?($!==Jt||J!==Vt)&&Ne("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):qe("WebGLTextures: Unsupported texture color space:",G)),M}function $e(L){return typeof HTMLImageElement<"u"&&L instanceof HTMLImageElement?(c.width=L.naturalWidth||L.width,c.height=L.naturalHeight||L.height):typeof VideoFrame<"u"&&L instanceof VideoFrame?(c.width=L.displayWidth,c.height=L.displayHeight):(c.width=L.width,c.height=L.height),c}this.allocateTextureUnit=K,this.resetTextureUnits=H,this.getTextureUnits=F,this.setTextureUnits=V,this.setTexture2D=N,this.setTexture2DArray=D,this.setTexture3D=U,this.setTextureCube=X,this.rebindTextures=Ue,this.setupRenderTarget=st,this.updateRenderTargetMipmap=Mt,this.updateMultisampleRenderTarget=Dt,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=_e,this.useMultisampledRTT=dt,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function mv(r,e){function t(i,n=Oi){let a;const s=We.getTransfer(n);if(i===Vt)return r.UNSIGNED_BYTE;if(i===ps)return r.UNSIGNED_SHORT_4_4_4_4;if(i===fs)return r.UNSIGNED_SHORT_5_5_5_1;if(i===$l)return r.UNSIGNED_INT_5_9_9_9_REV;if(i===Zl)return r.UNSIGNED_INT_10F_11F_11F_REV;if(i===ql)return r.BYTE;if(i===Yl)return r.SHORT;if(i===qr)return r.UNSIGNED_SHORT;if(i===ds)return r.INT;if(i===li)return r.UNSIGNED_INT;if(i===ci)return r.FLOAT;if(i===hi)return r.HALF_FLOAT;if(i===Jl)return r.ALPHA;if(i===Kl)return r.RGB;if(i===Jt)return r.RGBA;if(i===wi)return r.DEPTH_COMPONENT;if(i===Ki)return r.DEPTH_STENCIL;if(i===Ql)return r.RED;if(i===ms)return r.RED_INTEGER;if(i===Qi)return r.RG;if(i===gs)return r.RG_INTEGER;if(i===vs)return r.RGBA_INTEGER;if(i===In||i===Nn||i===Fn||i===On)if(s===Ze)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===In)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Nn)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Fn)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===On)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===In)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Nn)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Fn)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===On)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_s||i===xs||i===ys||i===Ms)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===_s)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===xs)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===ys)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ms)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ss||i===ws||i===bs||i===Ts||i===Es||i===kn||i===As)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(i===Ss||i===ws)return s===Ze?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===bs)return s===Ze?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC;if(i===Ts)return a.COMPRESSED_R11_EAC;if(i===Es)return a.COMPRESSED_SIGNED_R11_EAC;if(i===kn)return a.COMPRESSED_RG11_EAC;if(i===As)return a.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===Rs||i===Cs||i===Ls||i===Ps||i===Ds||i===Us||i===Is||i===Ns||i===Fs||i===Os||i===ks||i===Bs||i===zs||i===Hs)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Rs)return s===Ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Cs)return s===Ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ls)return s===Ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Ps)return s===Ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ds)return s===Ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Us)return s===Ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Is)return s===Ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ns)return s===Ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Fs)return s===Ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Os)return s===Ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ks)return s===Ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Bs)return s===Ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===zs)return s===Ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Hs)return s===Ze?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Vs||i===Gs||i===Ws)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(i===Vs)return s===Ze?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Gs)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ws)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Xs||i===js||i===Bn||i===qs)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(i===Xs)return a.COMPRESSED_RED_RGTC1_EXT;if(i===js)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Bn)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===qs)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Yr?r.UNSIGNED_INT_24_8:r[i]!==void 0?r[i]:null}return{convert:t}}const gv=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,vv=`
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

}`;class _v{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new Dc(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new di({vertexShader:gv,fragmentShader:vv,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Xt(new Ca(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class xv extends er{constructor(e,t){super();const i=this;let n=null,a=1,s=null,o="local-floor",l=1,c=null,d=null,u=null,h=null,p=null,m=null;const v=typeof XRWebGLBinding<"u",g=new _v,f={},y=t.getContextAttributes();let w=null,_=null;const S=[],b=[],R=new Ve;let x=null,A=null;const C=new jt;C.viewport=new et;const P=new jt;P.viewport=new et;const I=[C,P],H=new Ep;let F=null,V=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let Q=S[Y];return Q===void 0&&(Q=new so,S[Y]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(Y){let Q=S[Y];return Q===void 0&&(Q=new so,S[Y]=Q),Q.getGripSpace()},this.getHand=function(Y){let Q=S[Y];return Q===void 0&&(Q=new so,S[Y]=Q),Q.getHandSpace()};function K(Y){const Q=b.indexOf(Y.inputSource);if(Q===-1)return;const ne=S[Q];ne!==void 0&&(ne.update(Y.inputSource,Y.frame,c||s),ne.dispatchEvent({type:Y.type,data:Y.inputSource}))}function E(){n.removeEventListener("select",K),n.removeEventListener("selectstart",K),n.removeEventListener("selectend",K),n.removeEventListener("squeeze",K),n.removeEventListener("squeezestart",K),n.removeEventListener("squeezeend",K),n.removeEventListener("end",E),n.removeEventListener("inputsourceschange",N);for(let Y=0;Y<S.length;Y++){const Q=b[Y];Q!==null&&(b[Y]=null,S[Y].disconnect(Q))}F=null,V=null,g.reset();for(const Y in f)delete f[Y];if(e.setRenderTarget(w),p=null,h=null,u=null,n=null,_=null,me.stop(),i.isPresenting=!1,e.setPixelRatio(x),e.setSize(R.width,R.height,!1),A!==null){const Y=A.camera;Y.fov=A.fov,Y.zoom=A.zoom,Y.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){a=Y,i.isPresenting===!0&&Ne("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&Ne("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||s},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return u===null&&v&&(u=new XRWebGLBinding(n,t)),u},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(Y){if(n=Y,n!==null){if(w=e.getRenderTarget(),n.addEventListener("select",K),n.addEventListener("selectstart",K),n.addEventListener("selectend",K),n.addEventListener("squeeze",K),n.addEventListener("squeezestart",K),n.addEventListener("squeezeend",K),n.addEventListener("end",E),n.addEventListener("inputsourceschange",N),y.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(R),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let Q=null,ne=null,Me=null;y.depth&&(Me=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,Q=y.stencil?Ki:wi,ne=y.stencil?Yr:li);const _e={colorFormat:t.RGBA8,depthFormat:Me,scaleFactor:a};u=this.getBinding(),h=u.createProjectionLayer(_e),n.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),_=new Kt(h.textureWidth,h.textureHeight,{format:Jt,type:Vt,depthTexture:new ln(h.textureWidth,h.textureHeight,ne,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1,storeMultisampledDepthBuffer:h.ignoreDepthValues===!1,storeMultisampledStencilBuffer:h.ignoreDepthValues===!1})}else{const Q={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:a};p=new XRWebGLLayer(n,t,Q),n.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new Kt(p.framebufferWidth,p.framebufferHeight,{format:Jt,type:Vt,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(l),c=null,s=await n.requestReferenceSpace(o),me.setContext(n),me.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function N(Y){for(let Q=0;Q<Y.removed.length;Q++){const ne=Y.removed[Q],Me=b.indexOf(ne);Me>=0&&(b[Me]=null,S[Me].disconnect(ne))}for(let Q=0;Q<Y.added.length;Q++){const ne=Y.added[Q];let Me=b.indexOf(ne);if(Me===-1){for(let Re=0;Re<S.length;Re++)if(Re>=b.length){b.push(ne),Me=Re;break}else if(b[Re]===null){b[Re]=ne,Me=Re;break}if(Me===-1)break}const _e=S[Me];_e&&_e.connect(ne)}}const D=new q,U=new q;function X(Y,Q,ne){D.setFromMatrixPosition(Q.matrixWorld),U.setFromMatrixPosition(ne.matrixWorld);const Me=D.distanceTo(U),_e=Q.projectionMatrix.elements,Re=ne.projectionMatrix.elements,ce=_e[14]/(_e[10]-1),Pe=_e[14]/(_e[10]+1),Ue=(_e[9]+1)/_e[5],st=(_e[9]-1)/_e[5],Mt=(_e[8]-1)/_e[0],ut=(Re[8]+1)/Re[0],_t=ce*Mt,Dt=ce*ut,rt=Me/(-Mt+ut),dt=rt*-Mt;if(Q.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(dt),Y.translateZ(rt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),_e[10]===-1)Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{const B=ce+rt,bt=Pe+rt,$e=_t-dt,L=Dt+(Me-dt),M=Ue*Pe/bt*B,G=st*Pe/bt*B;Y.projectionMatrix.makePerspective($e,L,M,G,B,bt),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function te(Y,Q){Q===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(Q.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(n===null)return;let Q=Y.near,ne=Y.far;g.texture!==null&&(g.depthNear>0&&(Q=g.depthNear),g.depthFar>0&&(ne=g.depthFar)),H.near=P.near=C.near=Q,H.far=P.far=C.far=ne,(F!==H.near||V!==H.far)&&(n.updateRenderState({depthNear:H.near,depthFar:H.far}),F=H.near,V=H.far),H.layers.mask=Y.layers.mask|6,C.layers.mask=H.layers.mask&-5,P.layers.mask=H.layers.mask&-3;const Me=Y.parent,_e=H.cameras;te(H,Me);for(let Re=0;Re<_e.length;Re++)te(_e[Re],Me);_e.length===2?X(H,C,P):H.projectionMatrix.copy(C.projectionMatrix),A===null&&Y.isPerspectiveCamera&&(A={camera:Y,fov:Y.fov,zoom:Y.zoom}),ee(Y,H,Me)};function ee(Y,Q,ne){ne===null?Y.matrix.copy(Q.matrixWorld):(Y.matrix.copy(ne.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(Q.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(Q.projectionMatrix),Y.projectionMatrixInverse.copy(Q.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=Ks*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return H},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(Y){l=Y,h!==null&&(h.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(H)},this.getCameraTexture=function(Y){return f[Y]};let se=null;function re(Y,Q){if(d=Q.getViewerPose(c||s),m=Q,d!==null){const ne=d.views;p!==null&&(e.setRenderTargetFramebuffer(_,p.framebuffer),e.setRenderTarget(_));let Me=!1;ne.length!==H.cameras.length&&(H.cameras.length=0,Me=!0);for(let Re=0;Re<ne.length;Re++){const ce=ne[Re];let Pe=null;if(p!==null)Pe=p.getViewport(ce);else{const st=u.getViewSubImage(h,ce);Pe=st.viewport,Re===0&&(e.setRenderTargetTextures(_,st.colorTexture,st.depthStencilTexture),e.setRenderTarget(_))}let Ue=I[Re];Ue===void 0&&(Ue=new jt,Ue.layers.enable(Re),Ue.viewport=new et,I[Re]=Ue),Ue.matrix.fromArray(ce.transform.matrix),Ue.matrix.decompose(Ue.position,Ue.quaternion,Ue.scale),Ue.projectionMatrix.fromArray(ce.projectionMatrix),Ue.projectionMatrixInverse.copy(Ue.projectionMatrix).invert(),Ue.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),Re===0&&(H.matrix.copy(Ue.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale)),Me===!0&&H.cameras.push(Ue)}const _e=n.enabledFeatures;if(_e&&_e.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&v){u=i.getBinding();const Re=u.getDepthInformation(ne[0]);Re&&Re.isValid&&Re.texture&&g.init(Re,n.renderState)}if(_e&&_e.includes("camera-access")&&v){e.state.unbindTexture(),u=i.getBinding();for(let Re=0;Re<ne.length;Re++){const ce=ne[Re].camera;if(ce){let Pe=f[ce];Pe||(Pe=new Dc,f[ce]=Pe);const Ue=u.getCameraImage(ce);Pe.sourceTexture=Ue}}}}for(let ne=0;ne<S.length;ne++){const Me=b[ne],_e=S[ne];Me!==null&&_e!==void 0&&_e.update(Me,Q,c||s)}se&&se(Y,Q),Q.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:Q}),m=null}const me=new zc;me.setAnimationLoop(re),this.setAnimationLoop=function(Y){se=Y},this.dispose=function(){}}}const yv=new lt,mh=new ke;mh.set(-1,0,0,0,1,0,0,0,1);function Mv(r,e){function t(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,Ic(r)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function n(g,f,y,w,_){f.isNodeMaterial?f.uniformsNeedUpdate=!1:f.isMeshBasicMaterial?a(g,f):f.isMeshLambertMaterial?(a(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshToonMaterial?(a(g,f),u(g,f)):f.isMeshPhongMaterial?(a(g,f),d(g,f),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)):f.isMeshStandardMaterial?(a(g,f),h(g,f),f.isMeshPhysicalMaterial&&p(g,f,_)):f.isMeshMatcapMaterial?(a(g,f),m(g,f)):f.isMeshDepthMaterial?a(g,f):f.isMeshDistanceMaterial?(a(g,f),v(g,f)):f.isMeshNormalMaterial?a(g,f):f.isLineBasicMaterial?(s(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?l(g,f,y,w):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function a(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,t(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Ut&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,t(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Ut&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,t(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,t(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,t(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);const y=e.get(f),w=y.envMap,_=y.envMapRotation;w&&(g.envMap.value=w,g.envMapRotation.value.setFromMatrix4(yv.makeRotationFromEuler(_)).transpose(),w.isCubeTexture&&w.isRenderTargetTexture===!1&&g.envMapRotation.value.premultiply(mh),g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,t(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,t(f.aoMap,g.aoMapTransform))}function s(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,y,w){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*y,g.scale.value=w*.5,f.map&&(g.map.value=f.map,t(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,t(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,t(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function d(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function u(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function h(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,t(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,t(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,y){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,t(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,t(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,t(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,t(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,t(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Ut&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.retroreflectivity>0&&(g.retroreflectivity.value=f.retroreflectivity),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,t(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,t(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,t(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,t(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,t(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,t(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,t(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function v(g,f){const y=e.get(f).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Sv(r,e,t,i){let n={},a={},s=[];const o=r.getParameter(r.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,S){const b=S.program;i.uniformBlockBinding(_,b)}function c(_,S){let b=n[_.id];b===void 0&&(g(_),b=d(_),n[_.id]=b,_.addEventListener("dispose",y));const R=S.program;i.updateUBOMapping(_,R);const x=e.render.frame;a[_.id]!==x&&(h(_),a[_.id]=x)}function d(_){const S=u();_.__bindingPointIndex=S;const b=r.createBuffer(),R=_.__size,x=_.usage;return r.bindBuffer(r.UNIFORM_BUFFER,b),r.bufferData(r.UNIFORM_BUFFER,R,x),r.bindBuffer(r.UNIFORM_BUFFER,null),r.bindBufferBase(r.UNIFORM_BUFFER,S,b),b}function u(){for(let _=0;_<o;_++)if(s.indexOf(_)===-1)return s.push(_),_;return qe("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(_){const S=n[_.id],b=_.uniforms,R=_.__cache;r.bindBuffer(r.UNIFORM_BUFFER,S);for(let x=0,A=b.length;x<A;x++){const C=b[x];if(Array.isArray(C))for(let P=0,I=C.length;P<I;P++)p(C[P],x,P,R);else p(C,x,0,R)}r.bindBuffer(r.UNIFORM_BUFFER,null)}function p(_,S,b,R){if(v(_,S,b,R)===!0){const x=_.__offset,A=_.value;if(Array.isArray(A)){let C=0;for(let P=0;P<A.length;P++){const I=A[P],H=f(I);m(I,_.__data,C),typeof I!="number"&&typeof I!="boolean"&&!I.isMatrix3&&!ArrayBuffer.isView(I)&&(C+=H.storage/Float32Array.BYTES_PER_ELEMENT)}}else m(A,_.__data,0);r.bufferSubData(r.UNIFORM_BUFFER,x,_.__data)}}function m(_,S,b){typeof _=="number"||typeof _=="boolean"?S[0]=_:_.isMatrix3?(S[0]=_.elements[0],S[1]=_.elements[1],S[2]=_.elements[2],S[3]=0,S[4]=_.elements[3],S[5]=_.elements[4],S[6]=_.elements[5],S[7]=0,S[8]=_.elements[6],S[9]=_.elements[7],S[10]=_.elements[8],S[11]=0):ArrayBuffer.isView(_)?S.set(new _.constructor(_.buffer,_.byteOffset,S.length)):_.toArray(S,b)}function v(_,S,b,R){const x=_.value,A=S+"_"+b;if(R[A]===void 0)return typeof x=="number"||typeof x=="boolean"?R[A]=x:ArrayBuffer.isView(x)?R[A]=x.slice():R[A]=x.clone(),!0;{const C=R[A];if(typeof x=="number"||typeof x=="boolean"){if(C!==x)return R[A]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(C.equals(x)===!1)return C.copy(x),!0}}return!1}function g(_){const S=_.uniforms;let b=0;const R=16;for(let A=0,C=S.length;A<C;A++){const P=Array.isArray(S[A])?S[A]:[S[A]];for(let I=0,H=P.length;I<H;I++){const F=P[I],V=Array.isArray(F.value)?F.value:[F.value];for(let K=0,E=V.length;K<E;K++){const N=V[K],D=f(N),U=b%R,X=U%D.boundary,te=U+X;b+=X,te!==0&&R-te<D.storage&&(b+=R-te),F.__data=new Float32Array(D.storage/Float32Array.BYTES_PER_ELEMENT),F.__offset=b,b+=D.storage}}}const x=b%R;return x>0&&(b+=R-x),_.__size=b,_.__cache={},this}function f(_){const S={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(S.boundary=4,S.storage=4):_.isVector2?(S.boundary=8,S.storage=8):_.isVector3||_.isColor?(S.boundary=16,S.storage=12):_.isVector4?(S.boundary=16,S.storage=16):_.isMatrix3?(S.boundary=48,S.storage=48):_.isMatrix4?(S.boundary=64,S.storage=64):_.isTexture?Ne("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(_)?(S.boundary=16,S.storage=_.byteLength):Ne("WebGLRenderer: Unsupported uniform value type.",_),S}function y(_){const S=_.target;S.removeEventListener("dispose",y);const b=s.indexOf(S.__bindingPointIndex);s.splice(b,1),r.deleteBuffer(n[S.id]),delete n[S.id],delete a[S.id]}function w(){for(const _ in n)r.deleteBuffer(n[_]);s=[],n={},a={}}return{bind:l,update:c,dispose:w}}const wv=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let mi=null;function bv(){return mi===null&&(mi=new pp(wv,16,16,Qi,hi),mi.name="DFG_LUT",mi.minFilter=xt,mi.magFilter=xt,mi.wrapS=Mi,mi.wrapT=Mi,mi.generateMipmaps=!1,mi.needsUpdate=!0),mi}class Tv{constructor(e={}){const{canvas:t=Vd(),context:i=null,depth:n=!0,stencil:a=!1,alpha:s=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:h=!1,outputBufferType:p=Vt}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=s;const v=p,g=new Set([vs,gs,ms]),f=new Set([Vt,li,qr,Yr,ps,fs]),y=new Uint32Array(4),w=new Int32Array(4),_=new q;let S=null,b=null;const R=[],x=[];let A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=oi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const C=this;let P=!1,I=null,H=null,F=null,V=null;this._outputColorSpace=Gt;let K=0,E=0,N=null,D=-1,U=null;const X=new et,te=new et;let ee=null;const se=new je(0);let re=0,me=t.width,Y=t.height,Q=1,ne=null,Me=null;const _e=new et(0,0,me,Y),Re=new et(0,0,me,Y);let ce=!1;const Pe=new Tc;let Ue=!1,st=!1;const Mt=new lt,ut=new q,_t=new et,Dt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let rt=!1;function dt(){return N===null?Q:1}let B=i;function bt(T,O){return t.getContext(T,O)}let $e,L,M,G,$,J,de,ge,z,ue,pe,Ee,oe,Fe,Le,Oe,Be,k,ie,le,ye,be,ae;try{const T={alpha:!0,depth:n,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:d,failIfMajorPerformanceCaveat:u};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Qa}`),t.addEventListener("webglcontextlost",mt,!1),t.addEventListener("webglcontextrestored",Ye,!1),t.addEventListener("webglcontextcreationerror",Yt,!1),B===null){const O="webgl2";if(B=bt(O,T),B===null)throw bt(O)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}De()}catch(T){throw t.removeEventListener("webglcontextlost",mt,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Yt,!1),qe("WebGLRenderer: "+T.message),T}function De(){$e=new bg(B),$e.init(),ye=new mv(B,$e),L=new fg(B,$e,e,ye),M=new pv(B,$e),L.reversedDepthBuffer&&h&&M.buffers.depth.setReversed(!0),H=B.createFramebuffer(),F=B.createFramebuffer(),V=B.createFramebuffer(),G=new Ag(B),$=new Q0,J=new fv(B,$e,M,$,L,ye,G),de=new wg(C),ge=new Rp(B),be=new dg(B,ge),z=new Tg(B,ge,G,be),ue=new Cg(B,z,ge,be,G),k=new Rg(B,L,J),Le=new mg($),pe=new K0(C,de,$e,L,be,Le),Ee=new Mv(C,$),oe=new tv,Fe=new ov($e),Be=new ug(C,de,M,ue,m,l),Oe=new dv(C,ue,L),ae=new Sv(B,G,L,M),ie=new pg(B,$e,G),le=new Eg(B,$e,G),G.programs=pe.programs,C.capabilities=L,C.extensions=$e,C.properties=$,C.renderLists=oe,C.shadowMap=Oe,C.state=M,C.info=G}v!==Vt&&(A=new Pg(v,t.width,t.height,o,n,a));const Se=new xv(C,B);this.xr=Se,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){const T=$e.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=$e.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(T){T!==void 0&&(Q=T,this.setSize(me,Y,!1))},this.getSize=function(T){return T.set(me,Y)},this.setSize=function(T,O,Z=!0){if(Se.isPresenting){Ne("WebGLRenderer: Can't change size while VR device is presenting.");return}me=T,Y=O,t.width=Math.floor(T*Q),t.height=Math.floor(O*Q),Z===!0&&(t.style.width=T+"px",t.style.height=O+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(me*Q,Y*Q).floor()},this.setDrawingBufferSize=function(T,O,Z){me=T,Y=O,Q=Z,t.width=Math.floor(T*Z),t.height=Math.floor(O*Z),this.setViewport(0,0,T,O)},this.setEffects=function(T){if(v===Vt){qe("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(T){for(let O=0;O<T.length;O++)if(T[O].isOutputPass===!0){Ne("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(T||[])},this.getCurrentViewport=function(T){return T.copy(X)},this.getViewport=function(T){return T.copy(_e)},this.setViewport=function(T,O,Z,j){T.isVector4?_e.set(T.x,T.y,T.z,T.w):_e.set(T,O,Z,j),M.viewport(X.copy(_e).multiplyScalar(Q).round())},this.getScissor=function(T){return T.copy(Re)},this.setScissor=function(T,O,Z,j){T.isVector4?Re.set(T.x,T.y,T.z,T.w):Re.set(T,O,Z,j),M.scissor(te.copy(Re).multiplyScalar(Q).round())},this.getScissorTest=function(){return ce},this.setScissorTest=function(T){M.setScissorTest(ce=T)},this.setOpaqueSort=function(T){ne=T},this.setTransparentSort=function(T){Me=T},this.getClearColor=function(T){return T.copy(Be.getClearColor())},this.setClearColor=function(){Be.setClearColor(...arguments)},this.getClearAlpha=function(){return Be.getClearAlpha()},this.setClearAlpha=function(){Be.setClearAlpha(...arguments)},this.clear=function(T=!0,O=!0,Z=!0){let j=0;if(T){let W=!1;if(N!==null){const he=N.texture.format;W=g.has(he)}if(W){const he=N.texture.type,xe=f.has(he),we=Be.getClearColor(),Te=Be.getClearAlpha(),Ie=we.r,He=we.g,Xe=we.b;xe?(y[0]=Ie,y[1]=He,y[2]=Xe,y[3]=Te,B.clearBufferuiv(B.COLOR,0,y)):(w[0]=Ie,w[1]=He,w[2]=Xe,w[3]=Te,B.clearBufferiv(B.COLOR,0,w))}else j|=B.COLOR_BUFFER_BIT}O&&(j|=B.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),Z&&(j|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),j!==0&&B.clear(j)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(T){T.setRenderer(this),I=T},this.dispose=function(){t.removeEventListener("webglcontextlost",mt,!1),t.removeEventListener("webglcontextrestored",Ye,!1),t.removeEventListener("webglcontextcreationerror",Yt,!1),Be.dispose(),oe.dispose(),Fe.dispose(),$.dispose(),de.dispose(),ue.dispose(),be.dispose(),ae.dispose(),pe.dispose(),Se.dispose(),Se.removeEventListener("sessionstart",Wo),Se.removeEventListener("sessionend",Xo),Wi.stop()};function mt(T){T.preventDefault(),ic("WebGLRenderer: Context Lost."),P=!0}function Ye(){ic("WebGLRenderer: Context Restored."),P=!1;const T=G.autoReset,O=Oe.enabled,Z=Oe.autoUpdate,j=Oe.needsUpdate,W=Oe.type;De(),G.autoReset=T,Oe.enabled=O,Oe.autoUpdate=Z,Oe.needsUpdate=j,Oe.type=W}function Yt(T){qe("WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function ni(T){const O=T.target;O.removeEventListener("dispose",ni),zh(O)}function zh(T){Hh(T),$.remove(T)}function Hh(T){const O=$.get(T).programs;O!==void 0&&(O.forEach(function(Z){pe.releaseProgram(Z)}),T.isShaderMaterial&&pe.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,Z,j,W,he){O===null&&(O=Dt);const xe=W.isMesh&&W.matrixWorld.determinantAffine()<0,we=Wh(T,O,Z,j,W);M.setMaterial(j,xe);let Te=Z.index,Ie=1;if(j.wireframe===!0){if(Te=z.getWireframeAttribute(Z),Te===void 0)return;Ie=2}const He=Z.drawRange,Xe=Z.attributes.position;let Ce=He.start*Ie,Je=(He.start+He.count)*Ie;he!==null&&(Ce=Math.max(Ce,he.start*Ie),Je=Math.min(Je,(he.start+he.count)*Ie)),Te!==null?(Ce=Math.max(Ce,0),Je=Math.min(Je,Te.count)):Xe!=null&&(Ce=Math.max(Ce,0),Je=Math.min(Je,Xe.count));const pt=Je-Ce;if(pt<0||pt===1/0)return;be.setup(W,j,we,Z,Te);let tt,it=ie;if(Te!==null&&(tt=ge.get(Te),it=le,it.setIndex(tt)),W.isMesh)j.wireframe===!0?(M.setLineWidth(j.wireframeLinewidth*dt()),it.setMode(B.LINES)):it.setMode(B.TRIANGLES);else if(W.isLine){let ot=j.linewidth;ot===void 0&&(ot=1),M.setLineWidth(ot*dt()),W.isLineSegments?it.setMode(B.LINES):W.isLineLoop?it.setMode(B.LINE_LOOP):it.setMode(B.LINE_STRIP)}else W.isPoints?it.setMode(B.POINTS):W.isSprite&&it.setMode(B.TRIANGLES);if(W.isBatchedMesh)if($e.get("WEBGL_multi_draw"))it.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{const ot=W._multiDrawStarts,Ae=W._multiDrawCounts,Ct=W._multiDrawCount,Xi=Te?ge.get(Te).bytesPerElement:1,kt=$.get(j).currentProgram.getUniforms();for(let ai=0;ai<Ct;ai++)kt.setValue(B,"_gl_DrawID",ai),it.render(ot[ai]/Xi,Ae[ai])}else if(W.isInstancedMesh)it.renderInstances(Ce,pt,W.count);else if(Z.isInstancedBufferGeometry){const ot=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,Ae=Math.min(Z.instanceCount,ot);it.renderInstances(Ce,pt,Ae)}else it.render(Ce,pt)};function Go(T,O,Z,j){I!==null&&T.isNodeMaterial&&I.setObject(j,T),Ue===!0&&Le.setState(T,Z,!1),T.transparent===!0&&T.side===Ht&&T.forceSinglePass===!1?(T.side=Ut,T.needsUpdate=!0,mn(T,O,j),T.side=$i,T.needsUpdate=!0,mn(T,O,j),T.side=Ht):mn(T,O,j)}this.compile=function(T,O,Z=null){Z===null&&(Z=T),I!==null&&I.renderStart(T,O,Z),b=Fe.get(Z),b.init(O),x.push(b),Z.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(b.pushLight(W),W.castShadow&&b.pushShadow(W))}),T!==Z&&T.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(b.pushLight(W),W.castShadow&&b.pushShadow(W))}),b.setupLights(),I!==null&&I.updateLights(b.state.lightsArray),st=this.localClippingEnabled,Ue=Le.init(this.clippingPlanes,st),Ue===!0&&Le.setGlobalState(this.clippingPlanes,O),I!==null&&Oe.render(b.state.shadowsArray,Z,O);const j=new Set;return T.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;const he=W.material;if(he)if(Array.isArray(he))for(let xe=0;xe<he.length;xe++){const we=he[xe];Go(we,Z,O,W),j.add(we)}else Go(he,Z,O,W),j.add(he)}),b=x.pop(),I!==null&&I.renderEnd(),j},this.compileAsync=function(T,O,Z=null){const j=this.compile(T,O,Z);return new Promise(W=>{function he(){if(j.forEach(function(xe){const we=$.get(xe).currentProgram;(we===void 0||we.isReady())&&j.delete(xe)}),j.size===0){W(T);return}setTimeout(he,10)}$e.get("KHR_parallel_shader_compile")!==null?he():setTimeout(he,10)})};let La=null;function Vh(T){La&&La(T)}function Wo(){Wi.stop()}function Xo(){Wi.start()}const Wi=new zc;Wi.setAnimationLoop(Vh),typeof self<"u"&&Wi.setContext(self),this.setAnimationLoop=function(T){La=T,Se.setAnimationLoop(T),T===null?Wi.stop():Wi.start()},Se.addEventListener("sessionstart",Wo),Se.addEventListener("sessionend",Xo),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){qe("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;I!==null&&I.renderStart(T,O);const Z=Se.enabled===!0&&Se.isPresenting===!0,j=A!==null&&(N===null||Z)&&A.begin(C,N);if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Se.enabled===!0&&Se.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Se.cameraAutoUpdate===!0&&Se.updateCamera(O),O=Se.getCamera()),T.isScene===!0&&T.onBeforeRender(C,T,O,N),b=Fe.get(T,x.length),b.init(O),b.state.textureUnits=J.getTextureUnits(),x.push(b),Mt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Pe.setFromProjectionMatrix(Mt,ui,O.reversedDepth),st=this.localClippingEnabled,Ue=Le.init(this.clippingPlanes,st),S=oe.get(T,R.length),S.init(),R.push(S),Se.enabled===!0&&Se.isPresenting===!0){const he=C.xr.getDepthSensingMesh();he!==null&&Pa(he,O,-1/0,C.sortObjects)}Pa(T,O,0,C.sortObjects),S.finish(),I!==null&&I.updateLights(b.state.lightsArray),C.sortObjects===!0&&S.sort(ne,Me),rt=Se.enabled===!1||Se.isPresenting===!1||Se.hasDepthSensing()===!1,rt&&Be.addToRenderList(S,T),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Ue===!0&&Le.beginShadows();const W=b.state.shadowsArray;if(Oe.render(W,T,O),Ue===!0&&Le.endShadows(),(j&&A.hasRenderPass())===!1){const he=S.opaque,xe=S.transmissive;if(b.setupLights(),O.isArrayCamera){const we=O.cameras;if(xe.length>0)for(let Te=0,Ie=we.length;Te<Ie;Te++){const He=we[Te];qo(he,xe,T,He)}rt&&Be.render(T);for(let Te=0,Ie=we.length;Te<Ie;Te++){const He=we[Te];jo(S,T,He,He.viewport)}}else xe.length>0&&qo(he,xe,T,O),rt&&Be.render(T),jo(S,T,O)}N!==null&&E===0&&(J.updateMultisampleRenderTarget(N),J.updateRenderTargetMipmap(N)),j&&A.end(C),T.isScene===!0&&T.onAfterRender(C,T,O),be.resetDefaultState(),D=-1,U=null,x.pop(),x.length>0?(b=x[x.length-1],J.setTextureUnits(b.state.textureUnits),Ue===!0&&Le.setGlobalState(C.clippingPlanes,b.state.camera)):b=null,R.pop(),R.length>0?S=R[R.length-1]:S=null,I!==null&&I.renderEnd()};function Pa(T,O,Z,j){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)Z=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLightProbeGrid)b.pushLightProbeGrid(T);else if(T.isLight)b.pushLight(T),T.castShadow&&b.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||T.intersectsFrustum(Pe)){j&&_t.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Mt);const he=ue.update(T),xe=T.material;xe.visible&&S.push(T,he,xe,Z,_t.z,null,O)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||T.intersectsFrustum(Pe))){const he=ue.update(T),xe=T.material;if(j&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),_t.copy(T.boundingSphere.center)):(he.boundingSphere===null&&he.computeBoundingSphere(),_t.copy(he.boundingSphere.center)),_t.applyMatrix4(T.matrixWorld).applyMatrix4(Mt)),Array.isArray(xe)){const we=he.groups;for(let Te=0,Ie=we.length;Te<Ie;Te++){const He=we[Te],Xe=xe[He.materialIndex];Xe&&Xe.visible&&S.push(T,he,Xe,Z,_t.z,He,O)}}else xe.visible&&S.push(T,he,xe,Z,_t.z,null,O)}}const W=T.children;for(let he=0,xe=W.length;he<xe;he++)Pa(W[he],O,Z,j)}function jo(T,O,Z,j){const{opaque:W,transmissive:he,transparent:xe}=T;b.setupLightsView(Z),Ue===!0&&Le.setGlobalState(C.clippingPlanes,Z),j&&M.viewport(X.copy(j)),W.length>0&&fn(W,O,Z),he.length>0&&fn(he,O,Z),xe.length>0&&fn(xe,O,Z),M.buffers.depth.setTest(!0),M.buffers.depth.setMask(!0),M.buffers.color.setMask(!0),M.setPolygonOffset(!1)}function qo(T,O,Z,j){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;if(b.state.transmissionRenderTarget[j.id]===void 0){const Xe=$e.has("EXT_color_buffer_half_float")||$e.has("EXT_color_buffer_float");b.state.transmissionRenderTarget[j.id]=new Kt(1,1,{generateMipmaps:!0,type:Xe?hi:Vt,minFilter:Si,samples:Math.max(4,L.samples),stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:We.workingColorSpace})}const W=b.state.transmissionRenderTarget[j.id],he=j.viewport||X;W.setSize(he.z*C.transmissionResolutionScale,he.w*C.transmissionResolutionScale);const xe=C.getRenderTarget(),we=C.getActiveCubeFace(),Te=C.getActiveMipmapLevel();C.setRenderTarget(W),C.getClearColor(se),re=C.getClearAlpha(),re<1&&C.setClearColor(16777215,.5),C.clear(),rt&&Be.render(Z);const Ie=C.toneMapping;C.toneMapping=oi;const He=j.viewport;if(j.viewport!==void 0&&(j.viewport=void 0),b.setupLightsView(j),Ue===!0&&Le.setGlobalState(C.clippingPlanes,j),fn(T,Z,j),J.updateMultisampleRenderTarget(W),J.updateRenderTargetMipmap(W),$e.has("WEBGL_multisampled_render_to_texture")===!1){let Xe=!1;for(let Ce=0,Je=O.length;Ce<Je;Ce++){const pt=O[Ce],{object:tt,geometry:it,material:ot,group:Ae}=pt;if(ot.side===Ht&&tt.layers.test(j.layers)){const Ct=ot.side;ot.side=Ut,ot.needsUpdate=!0,Yo(tt,Z,j,it,ot,Ae),ot.side=Ct,ot.needsUpdate=!0,Xe=!0}}Xe===!0&&(J.updateMultisampleRenderTarget(W),J.updateRenderTargetMipmap(W))}C.setRenderTarget(xe,we,Te),C.setClearColor(se,re),He!==void 0&&(j.viewport=He),C.toneMapping=Ie}function fn(T,O,Z){const j=O.isScene===!0?O.overrideMaterial:null;for(let W=0,he=T.length;W<he;W++){const xe=T[W],{object:we,geometry:Te,group:Ie}=xe;let He=xe.material;He.allowOverride===!0&&j!==null&&(He=j),we.layers.test(Z.layers)&&Yo(we,O,Z,Te,He,Ie)}}function Yo(T,O,Z,j,W,he){I!==null&&W.isNodeMaterial&&I.setObject(T,W),T.onBeforeRender(C,O,Z,j,W,he),T.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),W.onBeforeRender(C,O,Z,j,T,he),W.transparent===!0&&W.side===Ht&&W.forceSinglePass===!1?(W.side=Ut,W.needsUpdate=!0,C.renderBufferDirect(Z,O,j,W,T,he),W.side=$i,W.needsUpdate=!0,C.renderBufferDirect(Z,O,j,W,T,he),W.side=Ht):C.renderBufferDirect(Z,O,j,W,T,he),T.onAfterRender(C,O,Z,j,W,he)}function mn(T,O,Z){O.isScene!==!0&&(O=Dt);const j=$.get(T),W=b.state.lights,he=b.state.shadowsArray,xe=W.state.version,we=pe.getParameters(T,W.state,he,O,Z,b.state.lightProbeGridArray),Te=pe.getProgramCacheKey(we);let Ie=j.programs;j.environment=T.isMeshStandardMaterial||T.isMeshLambertMaterial||T.isMeshPhongMaterial?O.environment:null,j.fog=O.fog;const He=T.isMeshStandardMaterial||T.isMeshLambertMaterial&&!T.envMap||T.isMeshPhongMaterial&&!T.envMap;j.envMap=de.get(T.envMap||j.environment,He),j.envMapRotation=j.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Ie===void 0&&(T.addEventListener("dispose",ni),Ie=new Map,j.programs=Ie);let Xe=Ie.get(Te);if(Xe!==void 0){if(j.currentProgram===Xe&&j.lightsStateVersion===xe)return Zo(T,we),Xe}else we.uniforms=pe.getUniforms(T),I!==null&&T.isNodeMaterial&&I.build(T,Z,we),T.onBeforeCompile(we,C),Xe=pe.acquireProgram(we,Te),Ie.set(Te,Xe),j.uniforms=we.uniforms;const Ce=j.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Ce.clippingPlanes=Le.uniform),Zo(T,we),j.needsLights=jh(T),j.lightsStateVersion=xe,j.needsLights&&(Ce.ambientLightColor.value=W.state.ambient,Ce.lightProbe.value=W.state.probe,Ce.sunLights.value=W.state.sun,Ce.sunLightShadows.value=W.state.sunShadow,Ce.directionalLights.value=W.state.directional,Ce.directionalLightShadows.value=W.state.directionalShadow,Ce.spotLights.value=W.state.spot,Ce.spotLightShadows.value=W.state.spotShadow,Ce.rectAreaLights.value=W.state.rectArea,Ce.ltc_1.value=W.state.rectAreaLTC1,Ce.ltc_2.value=W.state.rectAreaLTC2,Ce.pointLights.value=W.state.point,Ce.pointLightShadows.value=W.state.pointShadow,Ce.hemisphereLights.value=W.state.hemi,Ce.sunShadowMatrix.value=W.state.sunShadowMatrix,Ce.sunShadowCascade.value=W.state.sunShadowCascade,Ce.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ce.spotLightMatrix.value=W.state.spotLightMatrix,Ce.spotLightMap.value=W.state.spotLightMap,Ce.pointShadowMatrix.value=W.state.pointShadowMatrix),j.lightProbeGrid=b.state.lightProbeGridArray.length>0,j.currentProgram=Xe,j.uniformsList=null,Xe}function $o(T){if(T.uniformsList===null){const O=T.currentProgram.getUniforms();T.uniformsList=va.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function Zo(T,O){const Z=$.get(T);Z.outputColorSpace=O.outputColorSpace,Z.batching=O.batching,Z.batchingColor=O.batchingColor,Z.instancing=O.instancing,Z.instancingColor=O.instancingColor,Z.instancingMorph=O.instancingMorph,Z.skinning=O.skinning,Z.morphTargets=O.morphTargets,Z.morphNormals=O.morphNormals,Z.morphColors=O.morphColors,Z.morphTargetsCount=O.morphTargetsCount,Z.numClippingPlanes=O.numClippingPlanes,Z.numIntersection=O.numClipIntersection,Z.vertexAlphas=O.vertexAlphas,Z.vertexTangents=O.vertexTangents,Z.toneMapping=O.toneMapping}function Gh(T,O){if(T.length===0)return null;if(T.length===1)return T[0].texture!==null?T[0]:null;_.setFromMatrixPosition(O.matrixWorld);for(let Z=0,j=T.length;Z<j;Z++){const W=T[Z];if(W.texture!==null&&W.boundingBox.containsPoint(_))return W}return null}function Wh(T,O,Z,j,W){O.isScene!==!0&&(O=Dt),J.resetTextureUnits();const he=O.fog,xe=j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial?O.environment:null,we=N===null?C.outputColorSpace:N.isXRRenderTarget===!0?N.texture.colorSpace:We.workingColorSpace,Te=j.isMeshStandardMaterial||j.isMeshLambertMaterial&&!j.envMap||j.isMeshPhongMaterial&&!j.envMap,Ie=de.get(j.envMap||xe,Te),He=j.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Xe=!!Z.attributes.tangent&&(!!j.normalMap||j.anisotropy>0),Ce=!!Z.morphAttributes.position,Je=!!Z.morphAttributes.normal,pt=!!Z.morphAttributes.color;let tt=oi;j.toneMapped&&(N===null||N.isXRRenderTarget===!0)&&(tt=C.toneMapping);const it=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,ot=it!==void 0?it.length:0,Ae=$.get(j),Ct=b.state.lights;if(Ue===!0&&(st===!0||T!==U)){const Qe=T===U&&j.id===D;Le.setState(j,T,Qe)}let Xi=!1;j.version===Ae.__version?(Ae.needsLights&&Ae.lightsStateVersion!==Ct.state.version||Ae.outputColorSpace!==we||W.isBatchedMesh&&Ae.batching===!1||!W.isBatchedMesh&&Ae.batching===!0||W.isBatchedMesh&&Ae.batchingColor===!0&&W._colorsTexture===null||W.isBatchedMesh&&Ae.batchingColor===!1&&W._colorsTexture!==null||W.isInstancedMesh&&Ae.instancing===!1||!W.isInstancedMesh&&Ae.instancing===!0||W.isSkinnedMesh&&Ae.skinning===!1||!W.isSkinnedMesh&&Ae.skinning===!0||W.isInstancedMesh&&Ae.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ae.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ae.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ae.instancingMorph===!1&&W.morphTexture!==null||Ae.envMap!==Ie||j.fog===!0&&Ae.fog!==he||Ae.numClippingPlanes!==void 0&&(Ae.numClippingPlanes!==Le.numPlanes||Ae.numIntersection!==Le.numIntersection)||Ae.vertexAlphas!==He||Ae.vertexTangents!==Xe||Ae.morphTargets!==Ce||Ae.morphNormals!==Je||Ae.morphColors!==pt||Ae.toneMapping!==tt||Ae.morphTargetsCount!==ot||!!Ae.lightProbeGrid!=b.state.lightProbeGridArray.length>0)&&(Xi=!0):(Xi=!0,Ae.__version=j.version);let kt=Ae.currentProgram;Xi===!0&&(kt=mn(j,O,W),I&&j.isNodeMaterial&&I.onUpdateProgram(j,kt,Ae));let ai=!1,Pi=!1,cr=!1;const Ke=kt.getUniforms(),ct=Ae.uniforms;if(M.useProgram(kt.program)&&(ai=!0,Pi=!0,cr=!0),j.id!==D&&(D=j.id,Pi=!0),Ae.needsLights){const Qe=Gh(b.state.lightProbeGridArray,W);Ae.lightProbeGrid!==Qe&&(Ae.lightProbeGrid=Qe,Pi=!0)}if(ai||U!==T){M.buffers.depth.getReversed()&&T.reversedDepth!==!0&&(T._reversedDepth=!0,T.updateProjectionMatrix()),Ke.setValue(B,"projectionMatrix",T.projectionMatrix),Ke.setValue(B,"viewMatrix",T.matrixWorldInverse);const Qe=Ke.map.cameraPosition;Qe!==void 0&&Qe.setValue(B,ut.setFromMatrixPosition(T.matrixWorld)),L.logarithmicDepthBuffer&&Ke.setValue(B,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(j.isMeshPhongMaterial||j.isMeshToonMaterial||j.isMeshLambertMaterial||j.isMeshBasicMaterial||j.isMeshStandardMaterial||j.isShaderMaterial)&&Ke.setValue(B,"isOrthographic",T.isOrthographicCamera===!0),U!==T&&(U=T,Pi=!0,cr=!0)}if(Ae.needsLights&&(Ct.state.sunShadowMap.length>0&&Ke.setValue(B,"sunShadowMap",Ct.state.sunShadowMap,J),Ct.state.directionalShadowMap.length>0&&Ke.setValue(B,"directionalShadowMap",Ct.state.directionalShadowMap,J),Ct.state.spotShadowMap.length>0&&Ke.setValue(B,"spotShadowMap",Ct.state.spotShadowMap,J),Ct.state.pointShadowMap.length>0&&Ke.setValue(B,"pointShadowMap",Ct.state.pointShadowMap,J)),W.isSkinnedMesh){Ke.setOptional(B,W,"bindMatrix"),Ke.setOptional(B,W,"bindMatrixInverse");const Qe=W.skeleton;Qe&&(Qe.boneTexture===null&&Qe.computeBoneTexture(),Ke.setValue(B,"boneTexture",Qe.boneTexture,J))}W.isBatchedMesh&&(Ke.setOptional(B,W,"batchingTexture"),Ke.setValue(B,"batchingTexture",W._matricesTexture,J),Ke.setOptional(B,W,"batchingIdTexture"),Ke.setValue(B,"batchingIdTexture",W._indirectTexture,J),Ke.setOptional(B,W,"batchingColorTexture"),W._colorsTexture!==null&&Ke.setValue(B,"batchingColorTexture",W._colorsTexture,J));const Di=Z.morphAttributes;if((Di.position!==void 0||Di.normal!==void 0||Di.color!==void 0)&&k.update(W,Z,kt),(Pi||Ae.receiveShadow!==W.receiveShadow)&&(Ae.receiveShadow=W.receiveShadow,Ke.setValue(B,"receiveShadow",W.receiveShadow)),(j.isMeshStandardMaterial||j.isMeshLambertMaterial||j.isMeshPhongMaterial)&&j.envMap===null&&O.environment!==null&&(ct.envMapIntensity.value=O.environmentIntensity),ct.dfgLUT!==void 0&&(ct.dfgLUT.value=bv()),Pi){if(Ke.setValue(B,"toneMappingExposure",C.toneMappingExposure),Ae.needsLights&&Xh(ct,cr),he&&j.fog===!0&&Ee.refreshFogUniforms(ct,he),Ee.refreshMaterialUniforms(ct,j,Q,Y,b.state.transmissionRenderTarget[T.id]),Ae.needsLights&&Ae.lightProbeGrid){const Qe=Ae.lightProbeGrid;ct.probesSH.value=Qe.texture,ct.probesMin.value.copy(Qe.boundingBox.min),ct.probesMax.value.copy(Qe.boundingBox.max),ct.probesResolution.value.copy(Qe.resolution)}va.upload(B,$o(Ae),ct,J)}if(j.isShaderMaterial&&j.uniformsNeedUpdate===!0&&(va.upload(B,$o(Ae),ct,J),j.uniformsNeedUpdate=!1),j.isSpriteMaterial&&Ke.setValue(B,"center",W.center),Ke.setValue(B,"modelViewMatrix",W.modelViewMatrix),Ke.setValue(B,"normalMatrix",W.normalMatrix),Ke.setValue(B,"modelMatrix",W.matrixWorld),j.uniformsGroups!==void 0){const Qe=j.uniformsGroups;for(let Fr=0,hr=Qe.length;Fr<hr;Fr++){const Ko=Qe[Fr];ae.update(Ko,kt),ae.bind(Ko,kt)}}return kt}function Xh(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.sunLights.needsUpdate=O,T.sunLightShadows.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function jh(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return K},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return N},this.setRenderTargetTextures=function(T,O,Z){const j=$.get(T);j.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,j.__autoAllocateDepthBuffer===!1&&(j.__useRenderToTexture=!1),$.get(T.texture).__webglTexture=O,$.get(T.depthTexture).__webglTexture=j.__autoAllocateDepthBuffer?void 0:Z,j.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,O){const Z=$.get(T);Z.__webglFramebuffer=O,Z.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,Z=0){N=T,K=O,E=Z;let j=null,W=!1,he=!1;if(T){const xe=$.get(T);if(xe.__useDefaultFramebuffer!==void 0){M.bindFramebuffer(B.FRAMEBUFFER,xe.__webglFramebuffer),X.copy(T.viewport),te.copy(T.scissor),ee=T.scissorTest,M.viewport(X),M.scissor(te),M.setScissorTest(ee),D=-1;return}else if(xe.__webglFramebuffer===void 0)J.setupRenderTarget(T);else if(xe.__hasExternalTextures)J.rebindTextures(T,$.get(T.texture).__webglTexture,$.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const Ie=T.depthTexture;if(xe.__boundDepthTexture!==Ie){if(Ie!==null&&$.has(Ie)&&(T.width!==Ie.image.width||T.height!==Ie.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");J.setupDepthRenderbuffer(T)}}const we=T.texture;(we.isData3DTexture||we.isDataArrayTexture||we.isCompressedArrayTexture)&&(he=!0);const Te=$.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Te[O])?j=Te[O][Z]:j=Te[O],W=!0):T.samples>0&&J.useMultisampledRTT(T)===!1?j=$.get(T).__webglMultisampledFramebuffer:Array.isArray(Te)?j=Te[Z]:j=Te,X.copy(T.viewport),te.copy(T.scissor),ee=T.scissorTest}else X.copy(_e).multiplyScalar(Q).floor(),te.copy(Re).multiplyScalar(Q).floor(),ee=ce;if(Z!==0&&(j=H),M.bindFramebuffer(B.FRAMEBUFFER,j)&&M.drawBuffers(T,j),M.viewport(X),M.scissor(te),M.setScissorTest(ee),W){const xe=$.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+O,xe.__webglTexture,Z)}else if(he){const xe=O;for(let we=0;we<T.textures.length;we++){const Te=$.get(T.textures[we]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+we,Te.__webglTexture,Z,xe)}}else if(T!==null&&Z!==0){const xe=$.get(T.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,xe.__webglTexture,Z)}D=-1};function Jo(T){const O=$.get(T);return(O.__readFormat!==T.format||O.__readType!==T.type)&&(O.__readFormat=T.format,O.__readType=T.type,O.__formatReadable=L.textureFormatReadable(T.format),O.__typeReadable=L.textureTypeReadable(T.type)),O}this.readRenderTargetPixels=function(T,O,Z,j,W,he,xe,we=0){if(!(T&&T.isWebGLRenderTarget)){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Te=$.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&xe!==void 0&&(Te=Te[xe]),Te){M.bindFramebuffer(B.FRAMEBUFFER,Te);try{const Ie=T.textures[we],He=Ie.format,Xe=Ie.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+we);const Ce=Jo(Ie);if(Ce.__formatReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(Ce.__typeReadable===!1){qe("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-j&&Z>=0&&Z<=T.height-W&&B.readPixels(O,Z,j,W,ye.convert(He),ye.convert(Xe),he)}finally{const Ie=N!==null?$.get(N).__webglFramebuffer:null;M.bindFramebuffer(B.FRAMEBUFFER,Ie)}}},this.readRenderTargetPixelsAsync=async function(T,O,Z,j,W,he,xe,we=0){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Te=$.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&xe!==void 0&&(Te=Te[xe]),Te)if(O>=0&&O<=T.width-j&&Z>=0&&Z<=T.height-W){M.bindFramebuffer(B.FRAMEBUFFER,Te);const Ie=T.textures[we],He=Ie.format,Xe=Ie.type;T.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+we);const Ce=Jo(Ie);if(Ce.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(Ce.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const Je=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,Je),B.bufferData(B.PIXEL_PACK_BUFFER,he.byteLength,B.STREAM_READ),B.readPixels(O,Z,j,W,ye.convert(He),ye.convert(Xe),0),B.bindBuffer(B.PIXEL_PACK_BUFFER,null);const pt=N!==null?$.get(N).__webglFramebuffer:null;M.bindFramebuffer(B.FRAMEBUFFER,pt);const tt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await Gd(B,tt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,Je),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,he),B.bindBuffer(B.PIXEL_PACK_BUFFER,null),B.deleteBuffer(Je),B.deleteSync(tt),he}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,O=null,Z=0){const j=Math.pow(2,-Z),W=Math.floor(T.image.width*j),he=Math.floor(T.image.height*j),xe=O!==null?O.x:0,we=O!==null?O.y:0;J.setTexture2D(T,0),B.copyTexSubImage2D(B.TEXTURE_2D,Z,0,0,xe,we,W,he),M.unbindTexture()},this.copyTextureToTexture=function(T,O,Z=null,j=null,W=0,he=0){let xe,we,Te,Ie,He,Xe,Ce,Je,pt;const tt=T.isCompressedTexture?T.mipmaps[he]:T.image;if(Z!==null)xe=Z.max.x-Z.min.x,we=Z.max.y-Z.min.y,Te=Z.isBox3?Z.max.z-Z.min.z:1,Ie=Z.min.x,He=Z.min.y,Xe=Z.isBox3?Z.min.z:0;else{const ct=Math.pow(2,-W);xe=Math.floor(tt.width*ct),we=Math.floor(tt.height*ct),T.isDataArrayTexture?Te=tt.depth:T.isData3DTexture?Te=Math.floor(tt.depth*ct):Te=1,Ie=0,He=0,Xe=0}j!==null?(Ce=j.x,Je=j.y,pt=j.z):(Ce=0,Je=0,pt=0);const it=ye.convert(O.format),ot=ye.convert(O.type);let Ae;O.isData3DTexture?(J.setTexture3D(O,0),Ae=B.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(J.setTexture2DArray(O,0),Ae=B.TEXTURE_2D_ARRAY):(J.setTexture2D(O,0),Ae=B.TEXTURE_2D),M.activeTexture(B.TEXTURE0),M.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,O.flipY),M.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),M.pixelStorei(B.UNPACK_ALIGNMENT,O.unpackAlignment);const Ct=M.getParameter(B.UNPACK_ROW_LENGTH),Xi=M.getParameter(B.UNPACK_IMAGE_HEIGHT),kt=M.getParameter(B.UNPACK_SKIP_PIXELS),ai=M.getParameter(B.UNPACK_SKIP_ROWS),Pi=M.getParameter(B.UNPACK_SKIP_IMAGES);M.pixelStorei(B.UNPACK_ROW_LENGTH,tt.width),M.pixelStorei(B.UNPACK_IMAGE_HEIGHT,tt.height),M.pixelStorei(B.UNPACK_SKIP_PIXELS,Ie),M.pixelStorei(B.UNPACK_SKIP_ROWS,He),M.pixelStorei(B.UNPACK_SKIP_IMAGES,Xe);const cr=T.isDataArrayTexture||T.isData3DTexture,Ke=O.isDataArrayTexture||O.isData3DTexture;if(T.isDepthTexture){const ct=$.get(T),Di=$.get(O),Qe=$.get(ct.__renderTarget),Fr=$.get(Di.__renderTarget);M.bindFramebuffer(B.READ_FRAMEBUFFER,Qe.__webglFramebuffer),M.bindFramebuffer(B.DRAW_FRAMEBUFFER,Fr.__webglFramebuffer);for(let hr=0;hr<Te;hr++)cr&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,$.get(T).__webglTexture,W,Xe+hr),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,$.get(O).__webglTexture,he,pt+hr)),B.blitFramebuffer(Ie,He,xe,we,Ce,Je,xe,we,B.DEPTH_BUFFER_BIT,B.NEAREST);M.bindFramebuffer(B.READ_FRAMEBUFFER,null),M.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(W!==0||T.isRenderTargetTexture||$.has(T)){const ct=$.get(T),Di=$.get(O);M.bindFramebuffer(B.READ_FRAMEBUFFER,F),M.bindFramebuffer(B.DRAW_FRAMEBUFFER,V);for(let Qe=0;Qe<Te;Qe++)cr?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,ct.__webglTexture,W,Xe+Qe):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,ct.__webglTexture,W),Ke?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,Di.__webglTexture,he,pt+Qe):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Di.__webglTexture,he),W!==0?B.blitFramebuffer(Ie,He,xe,we,Ce,Je,xe,we,B.COLOR_BUFFER_BIT,B.NEAREST):Ke?B.copyTexSubImage3D(Ae,he,Ce,Je,pt+Qe,Ie,He,xe,we):B.copyTexSubImage2D(Ae,he,Ce,Je,Ie,He,xe,we);M.bindFramebuffer(B.READ_FRAMEBUFFER,null),M.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else Ke?T.isDataTexture||T.isData3DTexture?B.texSubImage3D(Ae,he,Ce,Je,pt,xe,we,Te,it,ot,tt.data):O.isCompressedArrayTexture?B.compressedTexSubImage3D(Ae,he,Ce,Je,pt,xe,we,Te,it,tt.data):B.texSubImage3D(Ae,he,Ce,Je,pt,xe,we,Te,it,ot,tt):T.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,he,Ce,Je,xe,we,it,ot,tt.data):T.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,he,Ce,Je,tt.width,tt.height,it,tt.data):B.texSubImage2D(B.TEXTURE_2D,he,Ce,Je,xe,we,it,ot,tt);M.pixelStorei(B.UNPACK_ROW_LENGTH,Ct),M.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Xi),M.pixelStorei(B.UNPACK_SKIP_PIXELS,kt),M.pixelStorei(B.UNPACK_SKIP_ROWS,ai),M.pixelStorei(B.UNPACK_SKIP_IMAGES,Pi),he===0&&O.generateMipmaps&&B.generateMipmap(Ae),M.unbindTexture()},this.initRenderTarget=function(T){$.get(T).__webglFramebuffer===void 0&&J.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?J.setTextureCube(T,0):T.isData3DTexture?J.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?J.setTexture2DArray(T,0):J.setTexture2D(T,0),M.unbindTexture()},this.resetState=function(){K=0,E=0,N=null,M.reset(),be.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=We._getDrawingBufferColorSpace(e),t.unpackColorSpace=We._getUnpackColorSpace()}}const Po=32,Ev=r=>-10-r,gh=8,Av=.15,Rv=34,Cv=.17,Lv=220;function Pv(...r){const e=[];for(const{position:t,seeds:i,spins:n}of r)for(let a=0;a*3<t.length;a++){const s=-10-i[a*3+2];if(s<0)continue;const o=e[s]??={x0:1/0,y0:1/0,x1:-1/0,y1:-1/0,h:0},[l,c,d]=[t[a*3],t[a*3+1],t[a*3+2]],[u,h,p,m]=[n[a*4],n[a*4+1],n[a*4+2],n[a*4+3]],v=m>5e5,g=m!==0&&!v,f=g?Math.hypot(l-u,c-h):0,[y,w]=g?[u,h]:[l,c];o.x0=Math.min(o.x0,y-f),o.x1=Math.max(o.x1,y+f),o.y0=Math.min(o.y0,w-f),o.y1=Math.max(o.y1,w+f),o.h=Math.max(o.h,d+(v?Math.max(0,p):0))}return e}const Dv=(r,e)=>Math.max(r.x0-e.x1,e.x0-r.x1,r.y0-e.y1,e.y0-r.y1),xa=(r,e,t)=>{const i=Math.min(1,Math.max(0,(t-r)/(e-r)));return i*i*(3-2*i)},Uv=240,ya=10;class Iv{shown=new Float32Array(Po).fill(1);boxes=[];wire=[];bounds=[];stays=[];taken=[];fresh=!0;set(e){this.bounds=e.slice(0,Po),this.boxes.length=this.stays.length=0,this.fresh=!0}keepClear(e){this.taken=e,this.stays.length=0}at(e,t,i,n){const a=(e.y1-e.y0)/2,s={x0:1/0,y0:1/0,x1:-1/0,y1:-1/0};for(const c of[e.x0,e.x1])for(const d of[t-a,t+a])for(const u of[0,e.h]){const h=i.project(c,d,u);s.x0=Math.min(s.x0,h.x),s.x1=Math.max(s.x1,h.x),s.y0=Math.min(s.y0,h.y),s.y1=Math.max(s.y1,h.y)}const o=Math.min(s.x0,n.width-s.x1);let l=xa(0,n.height*Cv,s.y1);for(const c of this.taken){const d=c.y1-c.y0>100?n.height*Av:Rv;l=Math.min(l,xa(gh,gh+d,Dv(s,c)))}return l*=n.width>=1024?xa(-30,4,o):xa(-2,10,o),{box:s,free:l}}plan(e,t,i){const{yaw:n,pitch:a}=e;e.yaw=e.pitch=0,e.bend(1);const s=e.top-300;this.stays=this.bounds.map(o=>{const l=[];for(let d=s;d<=e.bottom+300;d+=ya){const u=this.at(o,d,e,t);l.push(u.box.y1>0&&u.box.y0<t.height?u.free:0)}let c=[0,0];for(let d=0;d<l.length;d++){let u=d;for(;l[u]>.3;)u++;u-d>c[1]-c[0]&&(c=[d,u]),d=u}if((c[1]-c[0])*ya<Uv)return[0,0];for(;c[0]>0&&l[c[0]]>0&&l[c[0]-1]<=l[c[0]];)c[0]--;for(;c[1]<l.length-1&&l[c[1]]>0&&l[c[1]+1]<=l[c[1]];)c[1]++;return[s+c[0]*ya,s+c[1]*ya]}),Object.assign(e,{yaw:n,pitch:a}),e.bend(i)}update(e,t,i,n,a){this.stays.length!==this.bounds.length&&this.plan(e,i,n);const s=this.fresh?1:1-Math.exp(-a/Lv);this.fresh=!1,this.bounds.forEach((o,l)=>{const c=(o.y0+o.y1)/2-t,[d,u]=this.stays[l];if(c<=d||c>=u){this.boxes[l]=null,this.shown[l]=0;return}const{box:h,free:p}=this.at(o,c,e,i);this.boxes[l]=h;const m=this.wire.some(v=>v.x>h.x0-10&&v.x<h.x1+10&&v.y>h.y0-10&&v.y<h.y1+10);this.shown[l]=Math.min(p,this.shown[l]+((m?0:p)-this.shown[l])*s)})}}class Nv{position=[];uv=[];shade=[];seed=[];vertex(e,t,i,n,a,s,o,l){this.position.push(e,t,i),this.uv.push(n,a),this.shade.push(s,o),this.seed.push(l[0],l[1],l[2])}geometry(){const e=new Pt;return e.setAttribute("position",new at(new Float32Array(this.position),3)),e.setAttribute("uv",new at(new Float32Array(this.uv),2)),e.setAttribute("shade",new at(new Float32Array(this.shade),2)),e.setAttribute("seed",new at(new Float32Array(this.seed),3)),e}}class Fv{position=[];alpha=[];seeds=[];spins=[];spin=[0,0,0,0];seed=[-9999,0,-1];strength=1;things=0;thing(e,t){this.seed=[e,t,Ev(this.things++)]}segment(e,t,i=1){const n=Math.max(1,Math.ceil(Math.abs(t[1]-e[1])/40));for(let a=0;a<n;a++)for(const s of[a/n,(a+1)/n])this.position.push(e[0]+(t[0]-e[0])*s,e[1]+(t[1]-e[1])*s,e[2]+(t[2]-e[2])*s),this.alpha.push(i*this.strength),this.seeds.push(this.seed[0],this.seed[1],this.seed[2]),this.spins.push(this.spin[0],this.spin[1],this.spin[2],this.spin[3])}path(e,t=!1,i=1){for(let n=0;n+1<e.length;n++)this.segment(e[n],e[n+1],i);t&&this.segment(e[e.length-1],e[0],i)}geometry(){const e=new Pt;return e.setAttribute("position",new at(new Float32Array(this.position),3)),e.setAttribute("alpha",new at(new Float32Array(this.alpha),1)),e.setAttribute("seed",new at(new Float32Array(this.seeds),3)),e.setAttribute("spin",new at(new Float32Array(this.spins),4)),e}}const Ov=(r,e)=>.44+.2*e-.18*r;function kv(r,e){const t=[],i=e>.5?Math.max(4,Math.min(24,Math.ceil(e/3))):0;for(let s=0;s<=i&&i;s++){const o=s/i*(Math.PI/2);t.push({y:e-e*Math.cos(o),inset:e-e*Math.sin(o)})}i||t.push({y:0,inset:0});const n=r.h-2*e,a=Math.max(1,Math.ceil(n/20));if(n>.01)for(let s=1;s<=a;s++)t.push({y:e+n*s/a,inset:0});for(let s=1;s<=i;s++){const o=s/i*(Math.PI/2);t.push({y:r.h-e+e*Math.sin(o),inset:e-e*Math.cos(o)})}return t}function Bv(r,e,t,i,n){const a=[t.cy,t.delay,n],s=[a[0],a[1],-1],o=kv(t,t.r),l=t.x-i,c=l+t.w,{top:d,base:u}=t,h=t.x+t.w/2,p=t.y+t.h/2,m=[...o.map(({y:f,inset:y})=>[c-y,t.y+f]),...o.toReversed().map(({y:f,inset:y})=>[l+y,t.y+f])];for(let f=0;f+1<o.length;f++){const y=o[f],w=o[f+1],_=[[l+y.inset,t.y+y.y],[l+w.inset,t.y+w.y],[c-w.inset,t.y+w.y],[c-y.inset,t.y+y.y]];for(const S of[0,1,2,0,2,3])r.vertex(_[S][0],_[S][1],d,_[S][0],_[S][1],1,1,a)}for(let f=0;f<m.length;f++){const[y,w]=m[f],[_,S]=m[(f+1)%m.length],b=Math.hypot(_-y,S-w);if(b<.01)continue;const R=Ov((S-w)/b,-(_-y)/b),x=P=>P+Math.sign(h-i-P)*Math.min(3,Math.abs(h-i-P)),A=P=>P+Math.sign(p-P)*Math.min(3,Math.abs(p-P)),C=[[y,w,d],[y,w,u],[_,S,u],[_,S,d]];for(const P of[0,1,2,0,2,3]){const[I,H,F]=C[P];r.vertex(I,H,F,x(I),A(H),R*(F===u?.72:1),1,F===u?s:a)}}e.seed=a;const v=t.top-t.base>5,g=(f,y)=>e.path(m.map(([w,_])=>[w,_,f]),!0,y);if(g(d,v?.42:.3),v){e.seed=s,g(u,.2),e.seed=a;for(const f of[l+t.r*.3,c-t.r*.3])e.segment([f,t.y+t.h-t.r*.3,u],[f,t.y+t.h-t.r*.3,d],.3)}}const Do=9,zv=.16;function Hv(r,e){const t=r.map(o=>({cut:o,x:0,y:0,pad:o.op.kind==="text"?Math.ceil(o.op.h*zv)+2:2})).sort((o,l)=>l.cut.op.h-o.cut.op.h),i=Math.min(e,Math.max(256,...t.map(o=>o.cut.op.w+o.pad*2+2),Math.sqrt(t.reduce((o,l)=>o+(l.cut.op.w+l.pad*2)*(l.cut.op.h+l.pad*2),0))*1.3));let[n,a,s]=[1,1,0];for(const o of t){const[l,c]=[o.cut.op.w+o.pad*2,o.cut.op.h+o.pad*2];n+l+1>i&&n>1&&([n,a,s]=[1,a+s+1,0]),[o.x,o.y]=[n,a],n+=l+1,s=Math.max(s,c)}return{items:t,w:Math.ceil(i),h:Math.ceil(a+s+1)}}function Vv(r,e,t){const i=[],n=[],a=[],s=[];for(let l=-1;l<Do;l++){const c=l<0?-1:(l+1)/Do;for(const{cut:d,x:u,y:h,pad:p}of r.items){const{op:m}=d,v=d.low;if(d.lift<2.6&&!v&&l>=0&&l%3!==2||v&&l>=0&&l<Do-1)continue;const[g,f]=[m.x-p-e,m.x+m.w+p-e],y=m.h+p*2,w=Math.max(1,Math.ceil(y/22)),_=d.on?.top??0,S=t(d);for(let b=0;b<w;b++){const[R,x]=[y*b/w,y*(b+1)/w];for(const[A,C]of[[0,R],[0,x],[1,x],[0,R],[1,x],[1,R]])i.push(A?f:g,m.y-p+C,d.lift),n.push((u+(A?m.w+p*2:0))/r.w,(h+C)/r.h),a.push(d.cy,d.delay,S),s.push(_,v?l<0?-2:2:c)}}}const o=new Pt;return o.setAttribute("position",new at(new Float32Array(i),3)),o.setAttribute("uv",new at(new Float32Array(n),2)),o.setAttribute("seed",new at(new Float32Array(a),3)),o.setAttribute("slab",new at(new Float32Array(s),2)),o}const qt=121,Ur=(r,e=0,t=1)=>Math.min(t,Math.max(e,r)),Uo=r=>r*r*(3-2*r);class Gv{table=new Float32Array(qt*3);start=0;step=1;distance=1;near=1;top=0;bottom=0;lead=0;yaw=0;pitch=0;lean=new Float32Array(qt);rest={y:0,z:0};view={width:1,height:1};constructor(e,t){this.fit(e,t)}fit(e,t){this.view=e,this.near=t.near;const i=this.distance=e.height*t.distance,n=i*(1-1/t.near),a=i*(1-1/t.far),s=_=>t.lean*(1-Uo(Ur(_)));let o=0;const l=400;for(let _=0;_<l;_++)o+=Math.sin(s((_+.5)/l))/l;const c=(n-a)/o;let d=-e.height/2*(1-n/i),u=n;const h=c/l,p=e.height*(.5-t.anchor);let m=-1,v=-1;for(let _=0;_<l*3&&v<0;_++){const S=s((_+.5)/l);d+=Math.cos(S)*h,u-=Math.sin(S)*h;const b=d*i/(i-u);m<0&&b>=p&&(m=(_+1)*h,this.rest={y:d,z:u}),b>=e.height/2&&(v=(_+1)*h)}v<0&&(v=l*3*h),this.bottom=m,this.top=m-v;const g=Math.min(this.top-160,-e.height*.7),f=Math.max(this.bottom+320,e.height*.7);this.start=g,this.step=(f-g)/(qt-1);for(let _=0;_<qt;_++)this.lean[_]=s((m-(g+_*this.step))/c);this.bend(1);const{yaw:y,pitch:w}=this;this.yaw=this.pitch=0,this.lead=Math.max(0,-this.unproject(e.width/2,e.height*t.head).s-e.height/2),Object.assign(this,{yaw:y,pitch:w}),this.bend(0)}get current(){return this.bottom*.16}bend(e){const{table:t,step:i,start:n}=this,a=i*(qt-1),s=u=>{const h=u*i/a;return this.lean[u]*Uo(Ur(e*1.35-h*.35))},o=Uo(Ur(e)),l=Math.round(-n/i),c=l*i+n,d=s(l);t[l*3]=this.rest.y*o-Math.cos(d)*c,t[l*3+1]=this.rest.z*o+Math.sin(d)*c,t[l*3+2]=d;for(const u of[1,-1])for(let h=l+u;h>=0&&h<qt;h+=u){const p=s(h),m=(p+t[(h-u)*3+2])/2;t[h*3]=t[(h-u)*3]-Math.cos(m)*i*u,t[h*3+1]=t[(h-u)*3+1]+Math.sin(m)*i*u,t[h*3+2]=p}}project(e,t,i=0){const n=(t-this.start)/this.step,a=Math.min(qt-2,Math.max(0,Math.floor(n))),s=n-a,o=this.table,l=o[a*3+2]+(o[a*3+5]-o[a*3+2])*Ur(s),c=o[a*3]+(o[a*3+3]-o[a*3])*s+Math.sin(l)*i;let d=o[a*3+1]+(o[a*3+4]-o[a*3+1])*s+Math.cos(l)*i;const u=e*Math.cos(this.yaw)+d*Math.sin(this.yaw);d=-e*Math.sin(this.yaw)+d*Math.cos(this.yaw);const h=c*Math.cos(this.pitch)-d*Math.sin(this.pitch);d=c*Math.sin(this.pitch)+d*Math.cos(this.pitch);const p=this.distance,m=p/Math.max(1,p-d);return{x:this.view.width/2+u*m,y:this.view.height/2-h*m,scale:m}}unproject(e,t,i=0){let n=0,a=0;for(let s=0;s<3;s++){let o=this.start,l=this.start+this.step*(qt-1);for(let u=0;u<24;u++)a=(o+l)/2,this.project(n,a,i).y<t?o=a:l=a;const c=this.project(0,a,i),d=(this.project(100,a,i).x-c.x)/100;n=(e-c.x)/(d||1)}return{x:n,s:a}}}function Wv(r,e){const t=r.width>=768,i=t?Math.min(1.75,Math.max(.74,r.width*.86/e)):1.12;return{lean:(t?69+5*Ur((i-1.1)/.65):60)*(Math.PI/180),near:i,far:t?Math.min(.5,i*.46)+.08*Ur((i-1.1)/.65):.5,anchor:t?.5:.47,head:t?.15:.13,distance:t?1.55:1.35}}const Io=6,sr=`
  #define HOVER 2.2
  #define HOVERS ${Io}
  precision highp float;
  uniform mat4 modelViewMatrix;
  uniform mat4 projectionMatrix;
  uniform vec3 uPath[${qt}];
  uniform float uStart;
  uniform float uStep;
  uniform float uScroll;
  uniform float uOpen;
  uniform vec2 uRange;
  uniform vec2 uHover[HOVERS];

  float leanAt(float s) {
    float at = clamp((s - uStart) / uStep, 0.0, ${(qt-1).toFixed(1)});
    int i = min(int(at), ${qt-2});
    return mix(uPath[i].z, uPath[i + 1].z, at - float(i));
  }

  vec3 bend(float x, float s, float h) {
    float at = (s - uStart) / uStep;
    int i = int(clamp(floor(at), 0.0, ${(qt-2).toFixed(1)}));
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
`,Xv=`
  uniform float uTime;
  uniform float uThings[${Po}];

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
`,vh=`${sr}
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
`,Ir=`
  uniform vec2 uScreen;
  uniform float uOpen;
  // The near edge falls into the dark, as the floor of a stage does.
  float falloff() {
    float y = gl_FragCoord.y / uScreen.y;
    return mix(1.0, smoothstep(-0.05, 0.17, y) * mix(1.0, 0.78, smoothstep(0.72, 1.05, y)), uOpen);
  }
`,_h=`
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
  ${Ir}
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
`,No=`${sr}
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
`,Fo=`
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
  ${Ir}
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
`,jv=`${sr}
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
    float part = clamp(slab.y, 0.0, 1.0);
    float h = (slab.x + lift * part) * up + (slab.x > 0.0 ? 1.0 : part) * over * HOVER;
    vec2 p = position.xy;
    if (slab.y < 0.0) {
      // That of a low one falls further off as it is lifted, and softens.
      p += slab.y < -1.5 ? vec2(0.4, 0.7) * (lift * up + over * HOVER) : vec2(0.62, 0.2) * lift * up;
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
`,qv=`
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
  ${Ir}
  void main() {
    // Its colours come already multiplied by how solid they are.
    vec4 ink = texture(uCuts, vUv);
    if (ink.a < 0.004 && vLayer > 0.0) discard;
    // The topmost is the only print of its words, so it is there from the start.
    float there = vLayer > 0.99 ? 1.0 : smoothstep(0.0, 0.3, vUp);
    if (vLayer < 0.0) {
      // So soft that no line of it can be made out, least of all an underline.
      vec2 off = vec2(5.0, 7.0) / vec2(textureSize(uCuts, 0));
      float soft = 0.0;
      for (int i = -1; i < 2; i++) for (int j = -1; j < 2; j++) soft += textureLod(uCuts, vUv + off * vec2(i, j), 3.0).a / 9.0;
      color = vec4(0.0, 0.0, 0.0, soft * uDark * (vLayer < -1.5 ? 0.8 : 1.1) * there * uOpen);
      return;
    }
    vec3 ground = textureLod(uMap, vPrint, 6.0).rgb * ink.a;
    vec3 wall = (ink.rgb * 0.36 + ground * 0.34) * (0.72 + 0.4 * vLayer) + 0.03 * ink.a;
    // Dark letters on a light page have light sides, or the two would run into one another.
    float light = dot(ground, vec3(0.333)) - dot(ink.rgb, vec3(0.333));
    wall = mix(wall, mix(ink.rgb, ground, 0.6 - 0.12 * vLayer), smoothstep(0.2, 0.45, light / max(ink.a, 0.01)));
    vec3 c = mix(wall, ink.rgb, step(0.99, vLayer)) * (1.0 + 0.12 * vGlow);
    color = vec4(c * falloff(), ink.a) * there;
  }
`,Yv=`${sr}${Xv}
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
`,$v=`
  precision highp float;
  uniform float uClear;
  in float vAlpha;
  in float vFloor;
  out vec4 color;
  ${Ir}
  void main() {
    float list = (1.0 - smoothstep(uClear * 0.95, uClear * 1.35, gl_FragCoord.x)) * step(1.0, uClear);
    float band = 1.0 - smoothstep(0.2, 0.34, abs(gl_FragCoord.y / uScreen.y - 0.5));
    color = vec4(vec3(1.0), vAlpha * falloff() * smoothstep(0.1, 0.6, uOpen) * (1.0 - list * band * vFloor));
  }
`,Ma=12,Zv=26,Jv=`${sr}
  in vec3 position;
  uniform float uTrack;
  out vec2 vAt;
  void main() {
    vAt = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(bend(uTrack + position.x, position.y - uScroll, 0.6), 1.0);
    gl_Position.z -= 0.00006 * gl_Position.w;
  }
`,Kv=`
  precision highp float;
  uniform vec2 uScreen;
  uniform float uOpen;
  uniform float uDone;
  uniform vec3 uDot;
  uniform float uLength;
  uniform float uStops[${Ma}];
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
    for (int i = 0; i < ${Ma}; i++) {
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
`,xh=`${sr}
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
`,yh=`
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
  ${Ir}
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
`,Qv=`${sr}
  in vec3 position;
  out vec2 vAt;
  void main() {
    vAt = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(bend(position.x, position.y - uScroll, 0.0), 1.0);
    gl_Position.z -= 0.00005 * gl_Position.w;
  }
`,e_=`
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
  ${Ir}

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
`,Nr=Math.PI*2,or=(r,e)=>Array.from({length:r},(t,i)=>e(i));class t_{constructor(e,t){this.lines=e,this.size=t}lines;size;labels=[];at=[0,0,0];mirror=1;place(e,t,i,n=0){this.at=[e,t,0],this.mirror=i,this.lines.thing(t,n),this.still()}turning(e,t){this.lines.spin=[this.at[0],this.at[1],e*this.mirror,t*this.size]}swaying(e,t){this.lines.spin=[this.at[0],this.at[1],e*this.mirror,-t*this.size]}still(){this.lines.spin=[0,0,0,0]}to([e,t,i]){const n=this.size;return[this.at[0]+e*n*this.mirror,this.at[1]+t*n,i*n]}line(e,t,i=.5){this.lines.segment(this.to(e),this.to(t),i)}poly(e,t=!0,i=.5){this.lines.path(e.map(n=>this.to(n)),t,i)}box(e,t,i,n,a,s,o=.5){const l=u=>[[e-n/2,t-a/2,u],[e+n/2,t-a/2,u],[e+n/2,t+a/2,u],[e-n/2,t+a/2,u]],[c,d]=[l(i),l(i+s)];this.poly(c,!0,o*.7),this.poly(d,!0,o),c.forEach((u,h)=>this.line(u,d[h],o))}circle(e,t,i,n,a=28,s=.5){this.poly(Array.from({length:a},(o,l)=>[e+Math.cos(l/a*6.28318)*n,t+Math.sin(l/a*6.28318)*n,i]),!0,s)}disc(e,t,i,n,a=28,s=.5){this.poly(Array.from({length:a},(o,l)=>[e+Math.cos(l/a*6.28318)*n,t,i+Math.sin(l/a*6.28318)*n]),!0,s)}label(e,t,i,n,a=0){const[s,o,l]=this.to([t,i,n]);this.labels.push({text:e,x:s,y:o,h:l,align:a*this.mirror,thing:-10-this.lines.seed[2]})}measure(e,t,i,n,a){this.still(),this.line([t,i,n],[t,i,a],.35);for(const s of[n,a])this.line([t-4,i,s],[t+4,i,s],.35);this.label(e,t+8,i,(n+a)/2,1)}}function i_(r,e,t=5){return r.flatMap(([i,n],a)=>{const[s,o]=r[(a+r.length-1)%r.length],[l,c]=r[(a+1)%r.length],d=Math.hypot(s-i,o-n),u=Math.hypot(l-i,c-n),h=Math.min(e,d/2)/d,p=Math.min(e,u/2)/u;return or(t+1,m=>{const v=m/t,g=1-v;return[i+(s-i)*h*g*g+(l-i)*p*v*v,n+(o-n)*h*g*g+(c-n)*p*v*v]})})}const r_=(r,e)=>or(r,t=>[Math.cos((t+.5)/r*Nr)*e,Math.sin((t+.5)/r*Nr)*e]);function Mh(r){const e=(i,n,a)=>{for(let s=0;s<n;s++){const o=s/n*6.28318+.3;r.disc(Math.cos(o)*i,0,74+Math.sin(o)*i,a,18,.55)}};r.disc(0,0,74,12,20,.8),e(24,6,12),e(47,12,12),r.disc(0,0,74,64,48,.4);const t=i=>Array.from({length:16},(n,a)=>{const s=-.9+a/15*1.8;return[Math.cos(s)*i,0,74+Math.sin(s)*i]});r.poly([...t(76),...t(84).reverse()],!0,.55),r.line([0,0,0],[0,0,10],.5),r.circle(0,0,0,26,24,.4)}function Sh(r){for(let e=0;e<12;e++)for(let t=0;t<3;t++){const i=-82+e*15;e<7||e===7&&t<2?r.box(i,0,22+t*15,12,12,12,.6):r.poly([[i-6,6,22+t*15],[i+6,6,22+t*15],[i+6,6,34+t*15],[i-6,6,34+t*15]],!0,.22)}r.box(0,0,0,200,40,6,.45),r.line([-90,6,82],[17,6,82],.4);for(const e of[-90,17])r.line([e,6,78],[e,6,86],.4)}function wh(r){r.turning(.12,78);for(let e=0;e<6;e++){const t=e*.13,[i,n]=[Math.cos(t),Math.sin(t)],a=76-e*5;for(let s=0;s<6;s++){const o=i_(r_(4,a*(1-s*.15)),24*(1-s*.12),7);r.poly(o.map(([l,c])=>[l*i-c*n,l*n+c*i,10+e*27]),!0,s?.34-s*.035:.9)}}}function bh(r,e,t){for(let i=0;i<4;i++)r.circle(e,t,i*24,30,32,i===3?.75:.45);for(let i=0;i<12;i++){const n=i/12*6.28318;r.line([e+Math.cos(n)*30,t+Math.sin(n)*30,0],[e+Math.cos(n)*30,t+Math.sin(n)*30,72],.22)}}function Th(r){r.turning(.1,72);const e=210;for(let t=0;t<e;t++){const i=1-(t+.5)/e*1.72,n=Math.sqrt(1-i*i),a=t*2.39996,s=[Math.cos(a)*n,Math.sin(a)*n,i],o=c=>[s[0]*c,s[1]*c,98+s[2]*c],l=62+7*Math.sin(t*1.7);r.line(o(30),o(l),.2),r.line(o(l),o(l+3.5),1)}r.poly(or(30,t=>[Math.sin(t/29*2.4)*5*(t/29),0,84*(1-t/29)]),!1,.6)}function n_(r,e,t,i){r.seed=[-9999,0,-1];const n=-1400,a=e.height+1400;for(const s of[-1,1]){for(let o=0;o<=e.height;o+=50){const l=o%500===0?13:o%100===0?7:4;r.segment([s*(t+5),o,0],[s*(t+5+l),o,0],o%500===0?.7:.3)}(i?[90,230]:[360,620,980,1500]).forEach((o,l)=>{let c=n+l*170;for(;c<a;){const d=520+(c*7+l*131)%460;r.segment([s*(t+o),c,0],[s*(t+o),Math.min(a,c+d),0],.15-l*.025),c+=d+180+c*3%160}});for(let o=n;o<a;o+=100)r.segment([s*(t+34),o,0],[s*(t+(i?400:2200)),o,0],o%500===0?.085:.04)}}function Eh(r){r.turning(.16,74);for(let e=0;e<13;e++){const t=e/13*Math.PI;r.poly(or(56,i=>{const n=i/56*Nr;return[Math.cos(n)*70,Math.sin(n)*70*Math.cos(t),82+Math.sin(n)*70*Math.sin(t)]}),!0,e%4?.28:.8)}}function Ah(r){r.swaying(.35,80);for(let e=0;e<16;e++){const t=(e/15-.5)*92;r.poly(or(46,i=>{const n=(i/45-.5)*150,a=Math.exp(-((n/40)**2))*(46+30*Math.sin(n/9+e*.7)*Math.sin(e*.45+1))+4*Math.sin(n/7+e);return[n,t,12+Math.max(0,a)]}),!1,e===15?.95:.3+.02*e)}}function a_(r,e,t){const i="http://www.w3.org/2000/svg";let n=[];const a=document.createElementNS(i,"svg");if(a.style.cssText="position:fixed;width:0;height:0;visibility:hidden",/^\s*[Mm][\d\s.,-]/.test(e)){const m=document.createElementNS(i,"path");m.setAttribute("d",e),a.append(m),document.body.append(a),n=[m]}else{const m=t.querySelector(e);n=[...(m?.closest("svg")??m?.querySelector("svg"))?.querySelectorAll("path,rect,circle,ellipse,polygon,polyline")??[]].filter(v=>!v.closest("defs,clipPath,mask"))}const s=[];for(const m of n.slice(0,24)){const v=m.getTotalLength();if(!v)continue;const g=Math.min(260,Math.max(24,Math.round(v/2))),f=v/g;let y=[];for(let w=0;w<=g;w++){const _=m.getPointAtLength(w*f),S=y[y.length-1];S&&Math.hypot(_.x-S[0],_.y-S[1])>f*1.6&&(s.push(y),y=[]),y.push([_.x,_.y])}s.push(y)}a.remove();const o=s.flat();if(!o.length)return;const[l,c]=[Math.min(...o.map(m=>m[0])),Math.max(...o.map(m=>m[0]))],[d,u]=[Math.min(...o.map(m=>m[1])),Math.max(...o.map(m=>m[1]))],h=112/Math.max(c-l,u-d,.001);r.swaying(.5,66);const p=11;for(let m=0;m<p;m++){const v=(m/(p-1)-.5)*40,g=m===0||m===p-1?.85:.26;for(const f of s)f.length>2&&r.poly(f.map(([y,w])=>[(y-(l+c)/2)*h,v,(u-w)*h+14]),!0,g)}}function Rh(r){r.turning(.3,40);const e=72,t=(i,n)=>{const a=i/e*Nr*1.6+n*Math.PI;return[Math.cos(a)*34,Math.sin(a)*34,8+i/e*158]};for(const i of[0,1])r.poly(or(e+1,n=>t(n,i)),!1,.9);for(let i=2;i<e;i+=4)r.line(t(i,0),t(i,1),.3)}function Ch(r){r.turning(.14,74);for(let e=0;e<7;e++){const t=e/7*Nr;r.poly(or(150,i=>{const n=i/150*Nr,a=46+18*Math.cos(3*n)+7*Math.cos(t);return[Math.cos(2*n)*a,Math.sin(2*n)*a,62+30*Math.sin(3*n)+7*Math.sin(t)]}),!0,e?.3:.9)}}const Lh=r=>{bh(r,-30,0),bh(r,44,-26)},s_={layers:wh,burst:Th,blossom:Mh,pixels:Sh,rings:Eh,wave:Ah,drums:Lh,helix:Rh,knot:Ch};function o_(r,e,t,i){const n=e.width/2+e.gutter,a=n+(t?74:190);r.spin=[0,0,0,0],n_(r,e,n,t);const s=new t_(r,t?.62:1.12);if(i)return i.slice(0,24).forEach(({shape:d,at:u,side:h,from:p},m)=>{const v=e.find(u);if(!v)return void e.remarks.push(`shape "${d}": nothing matches ${u}`);const g=h==="left"||!h&&m%2===0?-1:1;s.place(g*a,v.y+Math.min(v.h/2,260),g,g>0?.3:0),d==="logo"?a_(s,p??"header svg",document):s_[d]?.(s)}),s.labels;const o=[wh,Mh,Eh,Lh,Ch],l=[Th,Ah,Rh,Sh],c=(d,u,h,p)=>{const m=e.height-160-h,v=Math.min(d.length,Math.floor(m/p)+1),g=Math.max(p,m/Math.max(1,d.length-.5));for(let f=0;f<v;f++){let y=h+f*g;for(;e.notes.some(w=>w.side===u&&y>w.y-90&&y<w.y+210)&&y<e.height;)y+=30;if(f&&y>e.height-100)break;s.place(u*a,y,u,u>0?.3:0),d[f](s)}};return c(o,1,460,t?900:720),c(l,-1,900,t?1100:860),s.labels}const Ph=1500,Li=6,Sa=2,Dh=2,l_=4,c_=60,h_=40,u_=14e5;let Uh=0;const Ih=new WeakMap,wa=r=>Ih.get(r)??(Ih.set(r,++Uh),Uh);class d_{constructor(e,t,i,n){this.renderer=e,this.pictures=t,this.view=i,this.quiet=n,this.films=new $u(t)}renderer;pictures;view;quiet;all=[];films;density=Sa;pick(e){const t=new Map;if(this.quiet)return t;const{width:i,height:n}=this.view();for(const a of gi(e.ops.filter(s=>!s.mover?.again)))t.size>=h_||a.w*a.h>i*n*1.5||!this.films.moves(a)||a.live&&!Dl(a.live)||t.set(a,{bare:!this.films.solid(a)});return t}build(e,t,i,n,a){const s=new Map(this.all.map(d=>[d.key,d]));this.all=[];const o=e.width/2,l=new Set(e.solids),c=new Set(e.cuts.map(d=>d.op));e.ops.forEach((d,u)=>{const{mover:h}=d,p=(y,w)=>e.ops.slice(u+1).filter(_=>!_.mover&&!n.has(_)&&_.alpha>.02&&!c.has(_)&&Vr(_,y)&&!e.solids.some(S=>S!==w&&S.top>(w?.top??0)&&_.x>=S.x-1&&_.y>=S.y-1&&_.x+_.w<=S.x+S.w+1&&_.y+_.h<=S.y+S.h+1));if(!h){if(!n.has(d))return;const y=a.get(d)??e.solids.reduce((S,b)=>b.top>(S?.top??0)&&d.x>b.x-2&&d.y>b.y-2&&d.x+d.w<b.x+b.w+2&&d.y+d.h<b.y+b.h+2?b:S,null),w=this.film(s,d,null,y,t,o,e.width),_=w?p(w,y):[];_.length&&this.add(s,null,y,w,_,void 0,t,o,i);return}let m=h.on;for(;m&&!l.has(m);)m=m.on;const v=Math.max(0,h.box.x),g={...h.box,x:v,w:Math.min(e.width,h.box.x+h.box.w)-v};if(g.w<Dh||g.h<Dh)return;this.add(s,h,m,g,h.ops.filter(y=>!n.get(y)?.bare),h.masks,t,o,i),h.ops.forEach((y,w)=>{if(!n.has(y))return;const _=this.film(s,y,h,m,t,o,e.width)?h.ops.slice(w+1).filter(S=>!n.has(S)&&S.alpha>.02&&Vr(S,y)):[];_.length&&this.add(s,null,m,g,_,h.masks,t,o,i,h)});const f=p(g,m);f.length&&this.add(s,null,m,g,f,void 0,t,o,i)});for(const d of s.values())this.drop(d);return this.all.flatMap(d=>d.chunks.map(u=>u.mesh))}add(e,t,i,n,a,s,o,l,c,d=t){if(!a.length)return;const u=t?.again,h=d&&!u?{x:Math.min(...a.map(S=>S.x)),y:Math.min(...a.map(S=>S.y)),r:Math.max(...a.map(S=>S.x+S.w)),b:Math.max(...a.map(S=>S.y+S.h))}:{x:n.x,y:n.y,r:n.x+n.w,b:n.y+n.h};d&&!u&&([h.r,h.b]=[Math.min(h.r,h.x+14e3),Math.min(h.b,h.y+6e3)]);const p=`${t?"on":d?`along ${wa(d.element)}`:"over"} ${Object.values(n)} ${JSON.stringify(s??0)} ${u?`part ${wa(t.element)}`:c(a)}`,m=e.get(p);e.delete(p);const v={key:p,mover:t,rides:d,film:null,box:n,ops:a,chunks:[],fade:m?.fade??null,stale:m?.stale??!1,next:m?.next??0,news:m?.news??0};m&&(m.fade=null),!v.fade&&s?.length&&(v.fade=this.fade(n,s));const g={...o,uBox:{value:new et(n.x-l,n.y,n.w,n.h)},uStand:{value:new et(i?.top??0,i?.cy??0,i?.delay??0,i?i.link:-1)},uShift:{value:new Ve},uFade:{value:v.fade},uFaded:{value:v.fade?1:0},uNear:{value:t?3e-5:4e-5}},[f,y]=u?[1,1]:[Math.max(1,Math.ceil((h.r-h.x)/Ph)),Math.max(1,Math.ceil((h.b-h.y)/Ph))],[w,_]=[(h.r-h.x)/f,(h.b-h.y)/y];for(let S=0;S<y;S++)for(let b=0;b<f;b++){const R={x:h.x+b*w,y:h.y+S*_,w,h:_},x=m?.chunks[v.chunks.length],A=x?.map??null;x&&(x.map=null);const C=new ua({glslVersion:Zr,vertexShader:xh,fragmentShader:yh,side:Ht,transparent:!0,depthWrite:!1,blending:Pn,blendEquation:yi,blendSrc:Zi,blendDst:Fi,blendSrcAlpha:Zi,blendDstAlpha:Fi,uniforms:{...g,uMap:{value:A},uArea:{value:new et(R.x-l,R.y,R.w,R.h)},uPad:{value:Li}}}),P=new Xt(Nh(n,l),C);P.frustumCulled=!1,P.renderOrder=3.5+Math.min(.4,this.all.length*.002),v.chunks.push({area:R,map:A,mesh:P})}this.all.push(v)}film(e,t,i,n,a,s,o){const l=(S,b)=>{const[R,x]=[Math.max(S.x,b.x),Math.max(S.y,b.y)];return{x:R,y:x,w:Math.min(S.x+S.w,b.x+b.w)-R,h:Math.min(S.y+S.h,b.y+b.h)-x}},c=t.turn?{x:t.x-t.w/4,y:t.y-t.h/4,w:t.w*1.5,h:t.h*1.5}:t.clips.filter(S=>!S.turn).reduce(l,{x:t.x,y:t.y,w:t.w,h:t.h}),d=l(i?i.box:c,{x:0,y:-1e6,w:o,h:2e6});if(c.w<8||c.h<8||d.w<8||d.h<8)return null;const u=`plays ${t.live?`film ${wa(t.live)}`:t.src} ${i?wa(i.element):""} ${Object.values(c)} ${Object.values(d)} ${JSON.stringify([t.r,t.clips,t.masks??0,t.fit,t.filter,t.alpha,t.turn])} ${n?n.top:0}`,h=e.get(u);e.delete(u);const p=h?.film??{op:t,next:0,rest:0,time:-1,ready:!1,cost:0,paint:()=>{}};p.op=t;const m=i?.masks,v={key:u,mover:null,rides:i,film:p,box:d,ops:[t],chunks:[],fade:h?.fade??null,stale:!1,next:0,news:0};h&&(h.fade=null),!v.fade&&m?.length&&(v.fade=this.fade(d,m));const g=h?.chunks[0].map??null;h&&(h.chunks[0].map=null);const f=new ua({glslVersion:Zr,vertexShader:xh,fragmentShader:yh,side:Ht,transparent:!0,depthWrite:!1,blending:Pn,blendEquation:yi,blendSrc:Zi,blendDst:Fi,blendSrcAlpha:Zi,blendDstAlpha:Fi,uniforms:{...a,uBox:{value:new et(d.x-s,d.y,d.w,d.h)},uStand:{value:new et(n?.top??0,n?.cy??0,n?.delay??0,n?n.link:-1)},uShift:{value:new Ve},uFade:{value:v.fade},uFaded:{value:v.fade?1:0},uNear:{value:4e-5},uMap:{value:g},uArea:{value:new et(c.x-s,c.y,c.w,c.h)},uPad:{value:0}}}),y=new Xt(Nh(d,s),f);y.frustumCulled=!1,y.renderOrder=3.5+Math.min(.4,this.all.length*.002);const w={area:c,map:g,mesh:y};v.chunks.push(w);const _=Math.min(Sa,Math.max(1,this.films.fine(t)),Math.sqrt(u_/(c.w*c.h)));return p.paint=S=>{const b=performance.now(),R=w.map?.image??ba(c,_),x=Ta(R,c);x.clearRect(c.x,c.y,c.w,c.h),Yi(x,S,_,this.pictures),w.map?w.map.needsUpdate=!0:f.uniforms.uMap.value=w.map=this.texture(R,!0),p.ready=!0;const A=performance.now()-b;p.cost=p.cost?p.cost*.7+A*.3:Math.min(A,6)},g||p.paint(t),this.all.push(v),d}update(e,t,i){const n=[];let a=!i;for(const s of this.all){const{box:o,mover:l,rides:c}=s,d=Math.max(0,e-o.y-o.h,o.y-t);if(d>500){if(d>4e3&&!s.film)for(const h of s.chunks)this.empty(h);for(const h of s.chunks)h.mesh.visible=!1;continue}if(l?.again){i&&s.chunks[0].map?s.chunks[0].mesh.visible=!0:this.renew(s);continue}const u=c?.element.isConnected&&Da(c.element)||null;for(const h of s.chunks){const{area:p,mesh:m}=h,{uniforms:v}=m.material;u&&v.uShift.value.set(u.x,u.y);const g=v.uShift.value,f=w=>p.x+g.x<o.x+o.w+w&&p.x+p.w+g.x>o.x-w&&p.y+g.y<o.y+o.h+w&&p.y+p.h+g.y>o.y-w;if(s.film){s.stale&&s.film.time<0&&s.film.paint(s.film.op),m.visible=!!h.map&&f(0),f(0)&&!d&&n.push(s.film);continue}const y=!h.map||s.stale;y&&f(400)?this.paint(s,h):y&&a&&c?.slides&&(a=!1,this.paint(s,h)),m.visible=!!h.map&&f(0)}s.stale=!1}!i&&n.length&&this.films.update(n,performance.now())}renew(e){const t=e.mover,[i]=e.chunks;i.mesh.visible=!!i.map;const n=performance.now();if(n<e.next||!t.element.isConnected||i.map&&(e.news>c_||!Tu(t.element)))return;const{ops:a,x:s,y:o}=t.again();if(a.some(v=>v.kind==="image"&&v.src&&!this.pictures.known(v.src))&&(e.news++,this.pictures.load(a,400,()=>{}).then(()=>gl(t.element)),e.next=n+30,i.map))return gl(t.element);const{box:l,at:c}=t,d={x:l.x-Li,y:l.y-Li,w:l.w+Li*2,h:l.h+Li*2},u=Math.min(Sa,4096/d.w,4096/d.h),h=i.map?.image??ba(d,u),p=Ta(h,d);p.clearRect(d.x,d.y,d.w,d.h),p.translate(c.x-s,c.y-o);for(const v of a)Yi(p,v,u,this.pictures);i.map?i.map.needsUpdate=!0:i.mesh.material.uniforms.uMap.value=i.map=this.texture(h,!0),i.mesh.visible=!0;const m=performance.now();e.next=Math.max(e.next,m+(m-n)*l_-14)}late(e){for(const t of this.all)gi(t.ops).some(i=>i.kind==="image"&&(i.src===e||i.live===e)||i.masks?.some(n=>n.src===e))&&(t.stale=!0)}paint(e,t){this.empty(t);const{area:i}=t,n={x:i.x-Li,y:i.y-Li,w:i.w+Li*2,h:i.h+Li*2},a=Math.min(e.rides?.slides?this.density:Sa,4096/n.w,4096/n.h),s=ba(n,a),o=Ta(s,n);for(const l of e.ops)Vr(l,n)&&Yi(o,l,a,this.pictures);t.map=this.texture(s),t.mesh.material.uniforms.uMap.value=t.map}fade(e,t){const i=Math.min(1,700/e.w,700/e.h),n=ba(e,i),a={...e,kind:"fill",paint:"#fff",r:[0,0,0,0],clips:[],masks:t,alpha:1,turn:null,filter:"",blend:""};return Yi(Ta(n,e),a,i,this.pictures),this.texture(n)}texture(e,t=!1){const i=new Pc(e);return i.generateMipmaps=!0,i.minFilter=Si,i.magFilter=xt,i.anisotropy=Math.min(16,this.renderer.capabilities.getMaxAnisotropy()),i.flipY=!1,i.premultiplyAlpha=!0,this.renderer.initTexture(i),t||(e.width=e.height=0),i}empty(e){e.map?.dispose(),e.map=null}drop(e){e.fade?.dispose();for(const t of e.chunks)this.empty(t),t.mesh.geometry.dispose(),t.mesh.material.dispose()}dispose(){this.all.forEach(e=>this.drop(e)),this.all=[]}}function ba(r,e){return Object.assign(document.createElement("canvas"),{width:Math.max(1,Math.round(r.w*e)),height:Math.max(1,Math.round(r.h*e))})}function Ta(r,e){const t=r.getContext("2d");return Gr(t),t.setTransform(r.width/e.w,0,0,r.height/e.h,0,0),t.translate(-e.x,-e.y),t}function Nh(r,e){const t=Math.max(1,Math.ceil(r.h/16)),[i,n]=[r.x-e,r.x+r.w-e],a=new Float32Array(t*18);for(let o=0;o<t;o++){const[l,c]=[r.y+r.h*o/t,r.y+r.h*(o+1)/t];a.set([i,l,0,i,c,0,n,c,0,i,l,0,n,c,0,n,l,0],o*18)}const s=new Pt;return s.setAttribute("position",new at(a,3)),s}const p_=1450,f_=1e3,m_=85,g_=170,Oo=1600,ko=15,v_=260,Bo={link:-1,solid:null},__=r=>r<.5?4*r*r*r:1-Math.pow(-2*r+2,3)/2,x_=r=>1-Math.pow(1-r,2.6);class y_{constructor(e,t,i,n,a,s){this.canvas=e,this.settings=t,this.scroller=i,this.pages=n,this.pictures=a,this.reduced=s,this.renderer=new Tv({canvas:e,antialias:!0,alpha:!0,stencil:!0,powerPreference:"high-performance"}),this.renderer.outputColorSpace=$r,this.renderer.setClearColor(0,0),this.scene.add(this.root),this.strips=new d_(this.renderer,a,()=>this.view,s),this.shared={uPath:{value:null},uStart:{value:0},uStep:{value:1},uScroll:{value:0},uOpen:{value:0},uRange:{value:new Ve},uHover:{value:Array.from({length:Io},()=>new Ve(-7,0))},uScreen:{value:new Ve(1,1)},uClear:{value:0},uTime:{value:0},uDone:{value:0},uThings:{value:this.things.shown},uSince:{value:0},uTouch:{value:new q}}}canvas;settings;scroller;pages;pictures;reduced;scan;path;open=0;hit=Bo;cost={frames:0,total:0,worst:0,tiles:0};onFrame=()=>{};onClosed=()=>{};position=()=>0;renderer;scene=new ap;root=new en;camera=new jt;view={width:1,height:1};shared;labels=[];things=new Iv;strips;tiles=[];trash=[];frame=0;last=0;started=0;scroll=0;middle=0;done=0;arrived={value:0};track=0;wanted=0;progress=0;pointer=null;lean={x:0,y:0};hovers=[];density=2;signature="";dead=!1;get most(){return Math.max(1,this.scan.height-this.view.height)}async load(){await Promise.all([document.fonts.ready,this.pages.open(),wl(document,1500)]),Bu(document);const{pictures:e}=this;let t=this.pages.read(this.scroller,e);if(!t)return!1;await e.load(gi(t.ops),Oo,this.late);const i=await ul(Oo);return this.dead||((i||gi(t.ops).some(n=>n.kind==="image"&&n.src&&!n.src.startsWith("data:")&&(e.seeThrough(n.src)||e.ground(n.src))))&&(t=this.pages.read(this.scroller,e)??t),i&&await e.load(gi(t.ops),Oo,this.late),this.dead)?!1:(this.build(t),!0)}async refresh(e=!1,t=()=>!1){let i=this.pages.read(this.scroller,this.pictures);if(await ul(700)){if(t())return null;i=this.pages.read(this.scroller,this.pictures)}return!i||this.dead?!1:!e&&Fh(i)===this.signature?(this.scan.links=i.links,this.frames=cl(i),!1):(await this.pictures.load(gi(i.ops),700,this.late),this.dead?!1:t()?null:(this.build(i),!0))}glance(){this.pages.read(this.scroller,this.pictures)}late=e=>{this.strips.late(e);for(const t of this.tiles)t.ops.some(i=>i.kind==="image"&&(i.src===e||i.live===e)||i.masks?.some(n=>n.src===e))&&(t.stale=!0)};build(e){const t={tiles:this.tiles,trash:this.trash,objects:[...this.root.children]};this.trash=[],this.tiles=[],this.scan=e,this.signature=Fh(e),this.frames=cl(e),this.resize();const{shared:i,pictures:n}=this,a=e.width/2,s=e.width+e.gutter*2,o={...i,uHalf:{value:a},uGutter:{value:e.gutter},uShadow:{value:0}},l=[],c=this.path.near,d=Math.min(this.renderer.capabilities.maxTextureSize,3600);this.density=Math.min(3,Math.max(1.5,this.renderer.getPixelRatio()*c),d/s),this.strips.density=this.density;const u=b_(e),h=({from:C,to:P},I,H)=>I+H/2>=C&&I+H/2<P,p=u.map(C=>{const P=[...e.solids,...e.cuts.map(I=>I.op)].filter(I=>h(C,I.y,I.h)&&I.h<Ho);return{top:Math.min(C.from,...P.map(I=>I.y-3)),end:Math.max(C.to,...P.map(I=>I.y+I.h+3))}}),m=(C,P)=>u.some((I,H)=>h(I,C,P)&&C>=p[H].top&&C+P<=p[H].end);e.solids=e.solids.filter(C=>m(C.y,C.h));const v=new Set(e.solids);e.cuts=e.cuts.filter(C=>m(C.op.y,C.op.h)&&(!C.on||v.has(C.on)));const g=new Fv,f=new Map(t.tiles.map(C=>[C.key,C])),y=new Set(e.cuts.filter(C=>C.op.kind==="text").map(C=>C.op)),w=this.strips.pick(e),_=new Map;for(const{op:C,on:P,lift:I,cy:H,delay:F,link:V}of e.cuts)w.has(C)&&_.set(C,{...C,r:0,lift:I,base:P?.top??0,top:(P?.top??0)+I,cy:H,delay:F,link:V,kind:"image",on:P,element:document.body});e.cuts=e.cuts.filter(C=>!_.has(C.op));for(const[C,{bare:P}]of w)(P||_.has(C))&&y.add(C);for(const[C,{from:P,to:I,background:H,doc:F}]of u.entries()){const{top:V,end:K}=p[C],E={x:0,y:V-Oh,w:e.width,h:K-V+Oh*2},N=e.ops.filter(ne=>Vr(ne,E)&&!y.has(ne)),D=e.cuts.filter(ne=>ne.op.y+ne.op.h/2>=P&&ne.op.y+ne.op.h/2<I),U=w_(H,e),X=U[0]*.3+U[1]*.59+U[2]*.11>.5,te={...o,uMap:{value:null},uCuts:{value:null},uGround:{value:new je().setRGB(...U)},uMapped:{value:0},uWas:{value:null},uMix:{value:1},uDark:{value:X?.26:.5},uTile:{value:new q(E.w,E.y,E.h)}},ee=D.length?Hv(D,Math.min(2e3,d/this.density)):null,se=`${P} ${I} ${E.y} ${E.h} ${e.width} ${this.density} ${H} ${zo(N)} ${D.length}`,re={...E,from:P,to:I,background:H,doc:F,ops:N,key:se,packed:ee,uniforms:te,meshes:[],map:null,cuts:null,was:null,stale:!1},me=f.get(se);if(me&&!me.stale)[re.map,re.cuts]=[me.map,me.cuts],[me.map,me.cuts]=[null,null],this.dress(re);else if(!this.reduced&&this.open>.9&&!N.some(ne=>ne.mover)){const ne=t.tiles.find(Me=>Me.map&&!Me.was&&Me.from===P&&Me.to===I&&Me.w===E.w&&Me.y===E.y&&Me.h===E.h&&!Me.ops.some(_e=>_e.mover));ne&&([re.was,ne.map]=[ne.map,null],te.uWas.value=re.was,te.uMix.value=0)}const Y=(ne,Me,_e,Re,ce,Pe={})=>{const Ue=this.mesh(ne,Me,_e,Re,ce,Pe);return l.push(Ue),Ue};Y(dn(a+e.gutter,P,I),No,Fo,te,0);const Q=new Nv;for(const ne of e.solids)ne.y+ne.h/2>=P&&ne.y+ne.h/2<I&&Bv(Q,g,ne,a,ne.link);if(Q.position.length){const ne=Q.geometry();re.meshes.push(Y(ne,vh,_h,te,3)),re.meshes.push(Y(ne,vh,_h,{...te,uShadow:{value:1}},1,{transparent:!0,depthWrite:!1,stencilWrite:!0,stencilFunc:Dd,stencilRef:0,stencilZPass:Pd}))}if(ee){const ne=Vv(ee,a,Me=>Me.on&&Me.on.link>=0?Me.on.link:Me.link);re.meshes.push(Y(ne,jv,qv,te,4,{transparent:!0,depthWrite:!1,blending:Pn,blendEquation:yi,blendSrc:Zi,blendDst:Fi,blendSrcAlpha:Zi,blendDstAlpha:Fi}))}for(const ne of re.meshes)ne.visible=!!re.map;this.tiles.push(re)}const[S,b]=[this.edgeColor(e,0),this.edgeColor(e,e.height-1)],R=C=>({...o,uMapped:{value:0},uMap:{value:null},uWas:{value:null},uMix:{value:1},uTile:{value:new q(1,0,1)},uGround:{value:new je().setRGB(...C)}});l.push(this.mesh(dn(a+e.gutter,-3200,0),No,Fo,R(S),0)),l.push(this.mesh(dn(a+e.gutter,e.height,e.height+3200),No,Fo,R(b),0));const x=C=>new q(...C[0]*.3+C[1]*.59+C[2]*.11>.5?[.1,.1,.12]:[1,1,1.03]);if(this.track=a+(e.gutter>=16?e.gutter/2:e.gutter),this.settings.progress!==!1){const C=e.sections.map(P=>P.y).slice(0,Ma);for(;C.length<Ma;)C.push(-9999);l.push(this.mesh(dn(Zv,-40,e.height+40),Jv,Kv,{...o,uDot:{value:x(e.ground)},uTrack:{value:this.track},uStops:{value:C},uLength:{value:e.height}},6,{transparent:!0,depthWrite:!1}))}const A=this.view.width<768;if(this.settings.stars!==!1){const C=(V,K,E,N,D)=>{const U={value:e.width/Math.round(e.width/E)};l.push(this.mesh(dn(a,V,K),Qv,e_,{...o,uPitch:U,uDot:{value:x(N)},...D},.5,{transparent:!0,depthWrite:!1}))},P=Math.max(1,1.2/c),I=this.path.top+this.view.height/2+this.path.lead;I<-40&&C(I-240,-4,(A?6.5:9)*P,S,{uTop:{value:I},uEnd:{value:-4}});const H=this.most+this.view.height/2+this.path.bottom,F=e.height+6;H-F>40&&C(F,H+240,(A?5:6.5)*P,b,{uTop:{value:H},uEnd:{value:F},uSince:this.arrived})}l.push(...this.strips.build(e,o,zo,w,_)),this.labels=o_(g,e,A,this.settings.shapes),this.things.set(Pv(g)),l.push(this.mesh(g.geometry(),Yv,$v,o,5,{transparent:!0,depthWrite:!1},!0)),this.root.add(...l),this.renderer.compile(this.scene,this.camera),this.root.remove(...t.objects);for(const C of t.trash)C.dispose();for(const C of t.tiles)this.strip(C),this.fade(C);this.middleAt(),this.develop(1e9,0)}mesh(e,t,i,n,a,s={},o=!1){const l=new ua({glslVersion:Zr,vertexShader:t,fragmentShader:i,uniforms:n,side:Ht,...s});this.trash.push(l,e);const c=o?new vp(e,l):new Xt(e,l);return c.frustumCulled=!1,c.renderOrder=a,c}edgeColor(e,t){const i=document.createElement("canvas"),n=e.width/24,a=t>0?Math.max(0,t+1-n*1.5):0;if(Ja(i,{x:0,y:a,w:e.width,h:n},24/e.width,e.ops.filter(u=>(u.kind==="fill"||u.kind==="image"&&u.alpha>.5)&&!u.mover&&u.w>e.width*.9&&u.y<=a+1&&u.y+u.h>=a+n-1),(t?e.parts.at(-1):e.parts[0]).background,this.pictures),!i.width||!i.height)return e.ground;const{data:s}=i.getContext("2d").getImageData(0,0,i.width,1),o=u=>s.reduce((h,p,m)=>m%4===u?h+p:h,0)/i.width/255,l=[o(0),o(1),o(2)],c=Math.max(...l),d=c>.12&&c<.62&&e.ops.some(u=>u.kind==="image"&&u.w>e.width*.9&&u.y<=a+1&&u.y+u.h>=a+n-1)?.2:1;return l.map(u=>u*d)}dress(e){e.uniforms.uMap.value=e.map,e.uniforms.uCuts.value=e.cuts,e.uniforms.uMapped.value=e.map?1:0;for(const t of e.meshes)t.visible=!!e.map}fade(e){e.was?.dispose(),e.was=e.uniforms.uWas.value=null,e.uniforms.uMix.value=1}strip(e){e.map?.dispose(),e.cuts?.dispose(),e.map=e.cuts=null}develop(e,t,i=!1){const{path:n,middle:a,tiles:s}=this,[o,l]=[a+n.top,a+n.bottom],c=v=>Math.max(0,o-v.to,v.from-l),d=performance.now(),u=s.filter(v=>(!v.map||v.stale)&&c(v)<=t).sort((v,g)=>c(v)-c(g));for(const v of u)if(this.paint(v),this.painted=performance.now(),this.painted-d>e)break;const h=s.filter(v=>v.map),p=(this.view.width<768?26e6:72e6)/(this.density*this.density);let m=h.reduce((v,g)=>v+g.w*g.h,0);if(i&&!u.length){const v=s.filter(g=>!g.map||g.stale).sort((g,f)=>c(g)-c(f))[0];v&&m+v.w*v.h<p*.9&&(this.paint(v),this.painted=performance.now())}if(!(m<=p))for(const v of h.sort((g,f)=>c(f)-c(g))){if(m<=p||c(v)<300)break;m-=v.w*v.h,this.strip(v),this.dress(v)}}paint(e){this.strip(e),e.stale=!1,this.cost.tiles++;const{pictures:t}=this,i=Math.min(this.density,Math.min(this.renderer.capabilities.maxTextureSize,4096)/e.h),n=e.doc.createElement("canvas");if(Ja(n,e,i,e.ops,e.background,t),e.map=this.texture(n,!1),e.packed){const{items:a,w:s,h:o}=e.packed,l=e.doc.createElement("canvas");l.width=Math.ceil(s*i),l.height=Math.ceil(o*i);const c=l.getContext("2d");Gr(c);for(const{cut:d,x:u,y:h,pad:p}of a){const{op:m}=d;c.setTransform(l.width/s,0,0,l.height/o,0,0),c.beginPath(),c.save(),c.rect(u,h,m.w+p*2,m.h+p*2),c.clip(),c.translate(u+p-m.x,h+p-m.y),Yi(c,{...m,clips:m.clips.filter(v=>!!v.path)},i,t),c.restore()}e.cuts=this.texture(l,!0)}this.dress(e)}texture(e,t){const i=new Pc(e);return i.generateMipmaps=!0,i.minFilter=Si,i.magFilter=xt,i.anisotropy=Math.min(16,this.renderer.capabilities.getMaxAnisotropy()),i.flipY=!1,i.premultiplyAlpha=t,this.renderer.initTexture(i),e.width=e.height=0,i}resize(){const e={width:this.canvas.clientWidth||window.innerWidth,height:this.canvas.clientHeight||window.innerHeight};this.view=e,this.renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),this.renderer.setSize(e.width,e.height,!1),this.renderer.getDrawingBufferSize(this.shared.uScreen.value);const t=Wv(e,this.scan.width+this.scan.gutter*2);this.path?this.path.fit(e,t):this.path=new Gv(e,t);const{path:i,camera:n,shared:a}=this;n.fov=Math.atan(e.height/2/i.distance)*360/Math.PI,n.aspect=e.width/e.height,n.near=i.distance*.08,n.far=i.distance*6,n.position.set(0,0,i.distance),n.updateProjectionMatrix(),a.uClear.value=e.width>=1024?212/e.width*a.uScreen.value.x:0,a.uPath.value=i.table,a.uStart.value=i.start,a.uStep.value=i.step,a.uRange.value.set(i.top,i.bottom)}frames=[];painted=0;moved=-1e4;start(){this.wanted=1,this.scroll=this.position(),this.done=0,this.middleAt(),this.develop(1e9,0),this.frame||(this.last=this.started=performance.now(),this.frame=requestAnimationFrame(this.tick))}keepClear(e){this.things.keepClear(e)}close(){this.wanted=0}setPointer(e){this.pointer=e}scrollFor(e){const{sections:t}=this.scan,{lead:i,current:n}=this.path,a=t[e+1]?.y??1/0;return(Math.min(t[e].y+this.view.height*.3,a-n-12)-this.view.height/2-i)/(1-Math.min(.9,i/this.most))}flat(e){const{left:t,top:i,right:n,bottom:a}=e.getBoundingClientRect(),s=this.scroller.top+this.scan.parts[0].shift,o=({x:l,y:c,w:d,h:u})=>l+d>t-this.scan.left&&l<n-this.scan.left&&c+u>i+s&&c<a+s;return!this.scan.cuts.some(l=>o(l.op))&&!this.scan.solids.some(l=>o(l)&&!(l.w>n-t&&l.h>a-i))}pick(e){if(this.open<.9)return Bo;const{scan:t,path:i}=this,n=t.width/2,a=c=>{const{x:d,s:u}=i.unproject(e.x,e.y,c);return{x:d+n,y:u+this.middle}},s=a(0),o=t.solids.filter(c=>Math.abs(c.y+c.h/2-s.y)<c.h/2+60),l=[...new Set(o.map(c=>c.top))].sort((c,d)=>d-c);for(const c of l){const d=a(c),u=o.find(p=>p.top===c&&d.x>=p.x&&d.x<=p.x+p.w&&d.y>=p.y&&d.y<=p.y+p.h);if(!u)continue;const h=this.linkAt(d);return{link:h>=0?h:u.link,solid:u.link>=0?u:null}}return{link:this.linkAt(s),solid:null}}linkAt(e){let t=-1,i=1/0;return this.scan.links.forEach((n,a)=>{const s=nl(n);s.w*s.h<i&&s.w>0&&e.x>=s.x&&e.x<=s.x+s.w&&e.y>=s.y&&e.y<=s.y+s.h&&([t,i]=[a,s.w*s.h])}),t}point(e){this.hit={link:e,solid:this.scan.solids.find(t=>t.link===e&&e>=0)??null}}middleAt(){const e=Math.min(1,Math.max(0,this.scroll/this.most));return this.middle=this.scroll+this.view.height/2+this.path.lead*this.open*(1-e),e}tick=e=>{this.frame=requestAnimationFrame(this.tick);const t=performance.now(),i=Math.min(50,e-this.last);this.last=e;const n=this.reduced?1:this.wanted?i/p_:-i/f_;this.progress=this.reduced?this.wanted:Math.min(1,Math.max(0,this.progress+n)),this.open=this.wanted?x_(this.progress):__(this.progress);const a=this.position(),s=this.reduced?1:1-Math.exp(-i/m_);this.scroll+=(a-this.scroll)*s,Math.abs(a-this.scroll)<.05&&(this.scroll=a);const o=this.middleAt();this.done+=(o-this.done)*(this.reduced?1:1-Math.exp(-i/g_));const l=this.reduced||!this.pointer?{x:0,y:0}:{x:this.pointer.x/this.view.width-.5,y:this.pointer.y/this.view.height-.5},c=1-Math.exp(-i/260);this.lean.x+=(l.x-this.lean.x)*c,this.lean.y+=(l.y-this.lean.y)*c,this.path.yaw=-this.lean.x*.07*this.open,this.path.pitch=-this.lean.y*.035*this.open,this.root.rotation.set(this.path.pitch,this.path.yaw,0),this.path.bend(this.open);const d=e-this.moved<140,u=M_(this.scan),h=this.progress===1&&!u&&e-this.moved>350&&e-this.painted>90;this.develop(this.progress<1?0:5,this.progress<1||u?0:this.view.height*(d?.6:1.4),h),this.strips.update(this.middle+this.path.top,this.middle+this.path.bottom,e-this.moved<300),this.pointer&&this.wanted&&(this.hit=d?Bo:this.pick(this.pointer)),this.hover(i);for(const f of this.tiles)f.was&&(f.uniforms.uMix.value=Math.min(1,f.uniforms.uMix.value+i/v_),f.uniforms.uMix.value===1&&this.fade(f));this.things.update(this.path,this.middle,this.view,this.open,this.reduced?1e6:i);const{shared:p}=this;p.uOpen.value=this.open,this.reduced||(p.uTime.value=(e-this.started)/1e3),this.open>.45&&(p.uSince.value=this.reduced?99:p.uSince.value+i/1e3),this.open>.45&&this.middle+this.path.bottom>this.scan.height+60&&(this.arrived.value=this.reduced?99:this.arrived.value+i/1e3);const m=p.uTouch.value,v=this.pointer&&!this.reduced?this.path.unproject(this.pointer.x,this.pointer.y):null;v&&m.set(v.x,v.s+this.middle,m.z),m.z+=((v?1:0)-m.z)*c,p.uDone.value=this.done*this.scan.height,p.uScroll.value=this.middle,this.renderer.render(this.scene,this.camera),this.onFrame({scan:this.scan,path:this.path,scroll:this.middle,ahead:this.path.lead*Math.max(0,1-this.scroll/(this.view.height*.1)),open:this.open,labels:this.labels,things:this.things,hit:this.hit,view:this.view,time:e-this.started,track:{x:this.track,y:this.done*this.scan.height,done:this.done}});const g=performance.now()-t;this.cost.frames++,this.cost.total+=g,this.cost.worst=Math.max(this.cost.worst,g),!this.wanted&&this.progress===0&&(cancelAnimationFrame(this.frame),this.frame=0,this.onClosed())};hover(e){const t=this.hit.link>=0?this.hit.link:-1,i=this.hovers.length<Io;t>=0&&i&&!this.hovers.some(n=>n.id===t)&&this.hovers.push({id:t,amount:0,speed:0});for(const n of this.hovers){const a=n.id===t?1:0;if(this.reduced)n.amount=a;else for(let s=e/1e3;s>0;s-=.008){const o=Math.min(.008,s);n.speed+=((a-n.amount)*ko*ko-2*ko*n.speed)*o,n.amount+=n.speed*o}}this.hovers=this.hovers.filter(n=>n.id===t||n.amount>.004),this.shared.uHover.value.forEach((n,a)=>n.set(this.hovers[a]?.id??-7,this.hovers[a]?.amount??0))}async proof(e){const{scan:t,pictures:i}=this,n=document.createElement("canvas");return Ja(n,{x:0,y:0,w:t.width,h:Math.min(t.height,16e3/e)},e,gi(t.ops).filter(a=>!a.mover),t.background,i),n.toDataURL("image/png")}dispose(){this.dead=!0,cancelAnimationFrame(this.frame),this.root.clear();for(const e of this.tiles)this.strip(e),this.fade(e);this.strips.dispose();for(const e of this.trash)e.dispose();this.renderer.dispose(),this.renderer.forceContextLoss()}}const M_=r=>r.ops.some(e=>e.mover&&rl(e.mover)),S_=(r,e)=>r==="mover"&&e?.again?e.at:r==="live"||r==="pane"||r==="slides"||r==="element"||r==="on"?void 0:r==="turn"&&e?e.map(t=>Math.round(t*100)):e,zo=r=>JSON.stringify(r.filter(e=>!e.idle),S_),Fh=r=>`${r.width} ${r.height} ${r.links.length} ${zo(r.ops)}`;function w_(r,e){if(r===e.background)return e.ground;const t=Object.assign(document.createElement("canvas"),{width:1,height:1}).getContext("2d");t.fillStyle=r,t.fillRect(0,0,1,1);const{data:i}=t.getImageData(0,0,1,1);return[i[0]/255,i[1]/255,i[2]/255]}const Oh=24,Ho=1100;function b_(r){const[e,t]=[260,620],i=[...r.solids.map(s=>[s.y-3,s.y+s.h+3]),...r.cuts.map(s=>[s.op.y-3,s.op.y+s.op.h+3])].sort((s,o)=>s[0]-o[0]),n=[];for(const[s,o]of i){const l=n[n.length-1];l&&s<=l[1]?l[1]=Math.max(l[1],o):n.push([s,o])}const a=[];for(const s of r.parts){let o=s.from;for(;o<s.to;){let l=Math.min(s.to,o+t);s.to-l<120&&(l=Math.min(s.to,o+Ho));const c=l<s.to&&n.find(([d,u])=>l>d&&l<u);c&&(c[0]>=o+e?l=c[0]:c[1]<=o+Ho&&(l=c[1])),l=Math.min(s.to,l),a.push({from:o,to:l,background:s.background,doc:s.doc}),o=l}}return a}function dn(r,e,t){const i=Math.max(1,Math.ceil((t-e)/16)),n=new Float32Array(i*18);for(let s=0;s<i;s++){const o=e+(t-e)*s/i,l=e+(t-e)*(s+1)/i;n.set([-r,o,0,-r,l,0,r,l,0,-r,o,0,r,l,0,r,o,0],s*18)}const a=new Pt;return a.setAttribute("position",new at(n,3)),a}const T_=`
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
[popover].hud { position: fixed; inset: 0; width: 100%; height: 100%; max-width: none; max-height: none; margin: 0; padding: 0; border: 0; overflow: hidden; background: none; pointer-events: none; }
.root[data-phase='open'] [popover].hud button { pointer-events: auto; }
.veil, .shade { position: fixed; inset: 0; width: 100%; height: 100%; max-width: none; max-height: none; margin: 0; padding: 0; border: 0; overflow: hidden; background: ${gu}; pointer-events: none; }
.shade { background: rgb(3 3 4 / 0.72); opacity: 0; transition: opacity 260ms ease-out; }
.shade.on { opacity: 1; pointer-events: auto; }
.done { position: absolute; left: 50%; top: 1rem; height: 2.5rem; padding: 0 1rem; border: 1px solid rgb(255 255 255 / 0.16); border-radius: 999px; background: rgb(12 12 14 / 0.86); color: #fafafa; font: 400 0.875rem / 1 ui-sans-serif, system-ui, sans-serif; transform: translateX(-50%); }
@media print { .root { display: none; } }
`,kh=420,E_=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,Ea=new Ku;let Aa=null;const A_=()=>{let r=document.querySelector("[data-curved-3d-pages]");return r||(r=document.createElement("div"),r.dataset.curved3dPages="",r.setAttribute("data-curved-3d-ignore",""),r.inert=!0,document.body.append(r)),r},Ra=r=>(Aa?.of!==r&&(Aa={of:r,is:new Xu(r,A_())}),Aa.is);async function R_(r){const e=Ra(r);await e.open();const t=e.read(new ja(document,r),Ea);t&&await Ea.load(gi(t.ops),8e3,()=>{})}class C_{constructor(e){this.settings=e;const t={back:"Back to flat",sections:"Sections",...e.text};this.scroller=new ja(document,e);const i=this.host.attachShadow({mode:"open"}),n=new CSSStyleSheet;n.replaceSync(T_),i.adoptedStyleSheets=[n],this.host.setAttribute("data-curved-3d-ignore",""),i.innerHTML='<div class="root" data-phase="loading"><div class="void"></div><div class="stage" aria-hidden="true"></div><canvas class="overlay" aria-hidden="true"></canvas><div class="track" tabindex="-1"><div class="length"></div></div><nav class="hud"><ul></ul></nav><div class="hud"><button type="button" class="back"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/></svg><span></span><kbd>Esc</kbd></button></div></div>';const a=s=>i.querySelector(s);this.root=a(".root"),this.track=a(".track"),this.length=a(".length"),this.list=a("ul"),this.back=a(".back"),this.back.querySelector("span").textContent=t.back,a("nav").setAttribute("aria-label",t.sections),a(".stage").append(this.canvas),this.stage=new y_(this.canvas,e,this.scroller,Ra(e),Ea,this.reduced),this.overlay=new $h(a(".overlay"),{progress:e.progress!==!1,rulers:e.rulers!==!1}),this.panes=new _u(i,this.back.parentElement,this.reduced),document.body.append(this.host)}settings;host=document.createElement("curved-3d");root;track;length;list;back;canvas=document.createElement("canvas");stage;overlay;panes;scroller;abort=new AbortController;observers=[];reduced=E_();ready=!1;timer=0;syncing=0;busy=0;address=location.href;settled=()=>{};closed=new Promise(e=>this.settled=e);async open(){const{stage:e,overlay:t,track:i,scroller:n}=this;return e.position=()=>i.scrollTop,await e.load()?this.abort.signal.aborted?!1:(this.ready=!0,this.arrange(),i.scrollTop=n.top,e.onFrame=a=>{t.draw(a),this.panes.draw(a,e.frames),this.root.toggleAttribute("data-hot",a.hit.link>=0||!!this.over&&!!this.panes.at(this.over))},t.onActive=a=>{this.list.querySelectorAll("button").forEach((s,o)=>o===a?s.setAttribute("aria-current","true"):s.removeAttribute("aria-current"))},e.onClosed=()=>{this.root.dataset.phase="gone",setTimeout(()=>this.remove(),200)},this.listen(),e.start(),this.root.dataset.phase="open",this.track.focus({preventScroll:!0}),this.settings.onOpen?.(),this.waits.push(window.setTimeout(this.wake,this.reduced?100:1600)),!0):(this.remove(),!1)}woken=0;walked=-1e4;wake=async()=>{const{scroller:e}=this,t=performance.now();if(t-this.moved<900||t-this.pressed<2500){this.waits.push(window.setTimeout(this.wake,1e3));return}const i=window.innerHeight*.85,n=e.top,a=Math.min(e.most,i*14);if(a<40)return;ka(2e3);const s=c=>{e.to(c),this.put=e.top,this.walked=performance.now()};this.waking=!0,n>i/2&&(s(0),await new Promise(c=>setTimeout(c,400)));const o=c=>c.getElementsByTagName("*").length,l=[...e.root.getElementsByTagName("*")].filter(c=>{const{top:d,bottom:u,width:h,height:p}=c.getBoundingClientRect();return u>0&&d<window.innerHeight&&h>80&&p>60&&o(c)>3&&o(c)<200});for(const c of[!1,!0]){if(c&&l.filter(d=>!d.isConnected||o(d)<2).length<2)break;this.waking=!c;for(let d=i;d<a+i&&!(this.abort.signal.aborted||this.root.dataset.phase!=="open"||this.stirred>t||performance.now()-t>(c?9e3:1500));d+=i)if(s(Math.min(d,a)),await new Promise(u=>requestAnimationFrame(()=>requestAnimationFrame(u))),!!c){if(await new Promise(u=>setTimeout(u,320)),this.stirred>t)break;this.stage.glance(),this.again(!1,!0)}}if(!this.abort.signal.aborted){this.moved>t&&++this.woken<4&&this.waits.push(window.setTimeout(this.wake,1500)),s(this.stirred>t?Math.min(this.track.scrollTop,e.most):n);for(const c of[500,1200])this.waits.push(window.setTimeout(()=>{this.waking=!1,this.again(!1,!0)},c))}};waking=!1;close=()=>{if(!this.ready)return this.remove();this.root.dataset.phase!=="closing"&&(this.sync(),this.root.dataset.phase="closing",this.stage.close())};remove(){this.abort.signal.aborted||(this.abort.abort(),clearTimeout(this.timer),clearTimeout(this.syncing),this.waits.forEach(clearTimeout),this.observers.forEach(e=>e.disconnect()),this.panes.dispose(),this.stage.dispose(),this.host.remove(),Aa?.is.close(),this.settings.onClose?.(),this.settled())}arrange(){const{stage:e,list:t}=this;this.length.style.height=`${e.most+this.root.clientHeight}px`;const i=e.scan.sections.map(a=>a.name);[...t.querySelectorAll(".name")].map(a=>a.textContent).join("|")!==i.join("|")&&t.replaceChildren(...i.map((a,s)=>{const o=document.createElement("li");return o.innerHTML='<button type="button"><span class="name"></span><span class="dot"></span></button>',o.querySelector(".name").textContent=a,o.querySelector("button").addEventListener("click",()=>this.goTo(s)),s===this.overlay.active&&o.firstElementChild.setAttribute("aria-current","true"),o}));const n=[t,this.back].map(a=>a.getBoundingClientRect()).filter(a=>a.width);e.keepClear(n.map(a=>({x0:a.left,y0:a.top,x1:a.right,y1:a.bottom}))),this.overlay.dots=[...t.querySelectorAll(".dot")].map(a=>a.getBoundingClientRect()).filter(a=>a.width).map(a=>({x:a.x+a.width/2,y:a.y+a.height/2}))}goTo(e){this.overlay.picked=e;const t=e===0?0:this.stage.scrollFor(e);this.track.scrollTo({top:t,behavior:this.reduced?"instant":"smooth"})}sync=()=>{const e=Math.min(this.track.scrollTop,this.scroller.most);Math.abs(this.scroller.top-e)<=1||(this.scroller.to(e),this.put=this.scroller.top)};gliding=0;hands=0;put=-1;due=0;cost=0;lastRead=0;stirred=0;moved=0;pressed=-1e4;changed=!1;over=null;again=(e=!1,t=!1,i=0)=>{if(!this.ready||this.root.dataset.phase!=="open"||this.waking&&!e)return;const n=performance.now(),a=n+(i||(t?Math.max(20,this.lastRead+Math.min(400,80+this.cost*4)-n):e?140:350*2**this.busy));this.timer&&this.due<=a&&!e||(clearTimeout(this.timer),this.due=a,this.timer=window.setTimeout(async()=>{if(this.timer=0,!e&&this.held<12&&this.turns())return this.held++,this.again(e,t,70);this.held=0;const s=performance.now()-this.moved,o=()=>performance.now()-this.pressed>1500&&performance.now()-this.moved<kh;if(o()||performance.now()-this.pressed>1500&&!t&&!e&&performance.now()-this.stirred<450){this.changed=!0,this.due=performance.now()+Math.max(60,kh-s),this.timer=window.setTimeout(()=>{this.timer=0,this.again(e,t)},this.due-performance.now());return}this.changed=!1;const l=performance.now(),c=this.stage.refresh(e,o);this.watch?.takeRecords();const d=await c;if(d===null)return this.changed=!0,this.again(e,t);this.lastRead=performance.now(),this.cost=this.lastRead-l,this.busy=d&&!e&&!t?Math.min(5,this.busy+1):0,d&&this.arrange()},a-n))};settle(e){const t=wu(e,i=>this.stage.flat(i));return t==="found"&&this.again(!1,!0),t==="known"}answer(){ka(1500),this.pressed=performance.now(),this.waking=!1,this.busy=0,this.root.dataset.phase==="open"&&this.turns()&&this.now(),this.again(!1,!0);for(const e of[260,700,1400])this.waits.push(window.setTimeout(()=>this.again(!1,!0),e))}waits=[];turns=()=>this.stage.scan.ops.some(e=>e.mover&&rl(e.mover));now(){this.stage.refresh().then(e=>{this.watch?.takeRecords(),this.lastRead=performance.now(),e&&this.arrange()}),this.watch?.takeRecords()}held=0;watch;listen(){const{root:e,stage:t,overlay:i,track:n,scroller:a}=this,{signal:s}=this.abort;n.addEventListener("scroll",()=>{this.stirred=this.moved=performance.now(),t.moved=this.moved,ka(700),clearTimeout(this.syncing),this.syncing=window.setTimeout(()=>{this.syncing=0,this.sync(),(this.changed||document.getAnimations().some(f=>f.timeline!==document.timeline))&&this.again()},Math.max(160,this.gliding-performance.now()))},{signal:s,passive:!0}),(a.inner?a.root:window).addEventListener("scroll",()=>{if(Math.abs(a.top-this.put)<1||performance.now()-this.walked<500)return;this.put=-1;const f=performance.now(),y=Math.abs(a.top-Math.min(n.scrollTop,a.most));y<=1||f-this.hands<300||(y>140&&(this.gliding=f+900),n.scrollTo({top:a.top,behavior:f<this.gliding&&!this.reduced?"smooth":"instant"}))},{signal:s,passive:!0});const o=()=>{this.hands=performance.now(),this.gliding=0,i.picked=-1};for(const f of["wheel","touchmove"])e.addEventListener(f,o,{signal:s,passive:!0});n.addEventListener("pointerdown",o,{signal:s});let l=0,c=0;window.addEventListener("keydown",f=>{const y=this.root.getRootNode().activeElement?.matches("button");if(!/^(Arrow(Up|Down)|Page(Up|Down)|Home|End)$/.test(f.key)&&(f.key!==" "||y)||(o(),f.ctrlKey||f.metaKey||f.altKey||f.defaultPrevented))return;f.preventDefault();const w=n.scrollHeight-n.clientHeight,_=n.clientHeight*.875,S=f.timeStamp-c<400?l:n.scrollTop,b={ArrowUp:-40,ArrowDown:40,PageUp:-_,PageDown:_," ":f.shiftKey?-_:_,Home:-w,End:w}[f.key];l=Math.max(0,Math.min(w,S+(f.key==="Home"||f.key==="End"?b*2:b))),c=f.timeStamp,n.scrollTo({top:l,behavior:this.reduced?"instant":"smooth"})},{signal:s,capture:!0});const d=f=>({x:f.clientX,y:f.clientY}),u=f=>f.composedPath()[0].closest?.("button")!=null;e.addEventListener("pointermove",f=>{if(f.pointerType!=="mouse")return;this.stirred=performance.now();const y=d(f),w=i.noteAt(y);this.over=u(f)?null:y,t.setPointer(u(f)||w?null:y),w?t.point(w.link):u(f)&&t.point(-1)},{signal:s}),e.addEventListener("pointerleave",()=>{this.over=null,t.setPointer(null),t.point(-1)},{signal:s});for(const f of["wheel","touchmove","pointerdown","pointerup","mousedown","mouseup","touchstart","touchend","click","auxclick","dblclick","focusin","focusout"])this.host.addEventListener(f,y=>y.stopPropagation(),{signal:s,passive:!0});for(const f of["click","auxclick"])e.addEventListener(f,y=>{if(u(y)||f==="auxclick"&&y.button!==1)return;const w=d(y),_=f==="click"&&this.panes.at(w);if(_)return this.panes.bring(_);this.press(i.noteAt(w)?.link??t.pick(w).link,y)},{signal:s});document.addEventListener("focusin",f=>{if(this.host.contains(f.target))return;t.setPointer(null);const y=t.scan.links.findIndex(_=>_.element===f.target);t.point(y);const w=t.scan.links[y]&&nl(t.scan.links[y]);w?.w&&n.scrollTo({top:w.y-e.clientHeight*.45,behavior:this.reduced?"instant":"smooth"})},{signal:s}),window.addEventListener("keydown",f=>{f.key!=="Escape"||f.defaultPrevented||(this.panes.inFront?this.panes.release():this.close())},{signal:s});const h=new ResizeObserver(()=>{const f=`${e.clientWidth} ${e.clientHeight} ${a.height}`;if(f===p)return;const y=!p;p=f;const w=`${e.clientWidth} ${e.clientHeight}`;!y&&w!==m&&this.panes.dispose(),m=w,Ra(this.settings).resize(),y||this.again(!0)});let p="",m="";h.observe(e),h.observe(a.root),a.inner||h.observe(document.documentElement);const v=new MutationObserver(f=>{f.filter(y=>this.panes.own(y)?!1:y.attributeName!=="style"||y.target===document.documentElement?!0:this.host.contains(y.target)||tu(y.target)?!1:Ba(y.target)?!0:(Zh(y.target)&&this.again(!1,!0),!Jh(y.target))).filter(y=>{const w=y.target.nodeType===1?y.target:y.target.parentElement;return!w||this.host.contains(w)||w===document.documentElement||w===document.body?!0:!this.settle(y.type==="childList"?w.firstElementChild??w:w)}).some(y=>!this.host.contains(y.target)&&!y.target.closest?.("[data-curved-3d-ignore]"))&&(this.address!==location.href&&(this.address=location.href,this.busy=0),this.again())});this.watch=v,v.observe(a.root,{subtree:!0,childList:!0,characterData:!0,attributes:!0,attributeFilter:["style","class","src","open","hidden","aria-expanded","data-state"]}),v.observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","data-mode","style"]});const g=window.setInterval(()=>{Kh()&&this.again(!1,!0);for(const f of document.getAnimations()){const{effect:y}=f,{target:w,pseudoElement:_}=y??{};gn(f)&&w&&!_&&!this.host.contains(w)&&y.getComputedTiming().iterations!==1/0&&this.settle(w)}},300);for(const f of["transitionrun","transitionend","transitioncancel","animationstart","animationend"])a.root.addEventListener(f,y=>{this.host.contains(y.target)||Ba(y.target)||y instanceof TransitionEvent&&!/transform|translate|height|opacity|display/.test(y.propertyName)||this.again(!1,!0)},{signal:s,passive:!0});a.root.addEventListener("playing",f=>{!this.host.contains(f.target)&&!gi(t.scan.ops).some(y=>y.kind==="image"&&y.live===f.target)&&this.again(!1,!0)},{signal:s,capture:!0}),this.observers.push(h,v,{disconnect:()=>clearInterval(g)})}press(e,t){const i=this.stage.scan.links[e];if(!i)return t.type==="click"&&this.tap(document.body,t),this.answer();const{element:n,field:a}=i;if(a&&n.ownerDocument===document){this.close(),this.closed.then(()=>n.focus());return}const{ctrlKey:s,metaKey:o,shiftKey:l,altKey:c,button:d}=t;if(n.ownerDocument!==document){const u=n.closest("a[href]");if(!u)return n.click(),this.answer();const h=document.createElement("a");return h.href=u.href,h.target=u.target,h.rel=u.rel,document.body.append(h),h.dispatchEvent(new MouseEvent("click",{bubbles:!0,cancelable:!0,ctrlKey:s,metaKey:o,shiftKey:l,altKey:c,button:d})),h.remove()}this.tap(n,t),this.answer()}tap(e,{ctrlKey:t,metaKey:i,shiftKey:n,altKey:a,button:s}){const o=e.getBoundingClientRect(),l={bubbles:!0,cancelable:!0,composed:!0,view:window,detail:1,ctrlKey:t,metaKey:i,shiftKey:n,altKey:a,button:s,clientX:o.x+o.width/2,clientY:o.y+o.height/2},c={...l,pointerId:1,pointerType:"mouse",isPrimary:!0};e.dispatchEvent(new PointerEvent("pointerdown",{...c,buttons:1})),e.dispatchEvent(new MouseEvent("mousedown",{...l,buttons:1})),e.dispatchEvent(new PointerEvent("pointerup",c)),e.dispatchEvent(new MouseEvent("mouseup",l)),e.dispatchEvent(new MouseEvent("click",l))}report(){const{stage:e}=this,{scan:t,cost:i}=e,n={};for(const s of t.solids)n[s.kind]=(n[s.kind]??0)+1;const a=Ra(this.settings).missing;return{sheet:{width:t.width,height:t.height,left:t.left},sections:t.sections.map(s=>({name:s.name,at:Math.round(s.y),lines:s.targets.map(o=>[Math.round(o.x),Math.round(o.y)])})),raised:{...n,outlines:t.cuts.length},links:t.links.length,pictures:{blocked:[...Ea.blocked]},notes:[...new Set(t.remarks),...a.map(s=>`page not opened: ${s}`)],frame:{average:+(i.total/Math.max(1,i.frames)).toFixed(2),worst:+i.worst.toFixed(1),frames:i.frames,painted:i.tiles}}}proof(e=1){return this.stage.proof(e)}}export{C_ as View,R_ as warm};
