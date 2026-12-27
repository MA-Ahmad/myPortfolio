/*! curved-3d 0.1.0 | MIT | includes three.js, MIT, (c) three.js authors */
/* eslint-disable */
const Nh=({start:n,by:e},t)=>Math.min(e,Math.max(0,t-n)),Uh=({element:n,from:e},t)=>Math.max(0,n.getBoundingClientRect().top+t-e),Xp=(n,e)=>n.reduce((t,{to:i,by:r})=>t-Math.min(r,Math.max(0,e-i)),e),rs=(n,e)=>n.reduce((t,i)=>t-Nh(i,e),e),Oh=(n,e)=>n.reduce((t,{start:i,by:r})=>t>i?t+r:t,e),kh=(n,e)=>n.find(({start:t,by:i})=>e>=t&&e<=t+i)??null;function $p(n,e,t){for(const i of n){if(e<i.from)break;if(e<=i.to)return e+Nh(i,t)-t;e+=i.by}return e-t}const Fh=new WeakMap,Bh=n=>{const{width:e,height:t}=n.getBoundingClientRect();return n.matches("script,style,template,noscript")?!1:n.matches("img,video,canvas,svg,iframe")||[...n.childNodes].some(i=>i.nodeType===3&&i.data.trim())?e>4&&t>4:[...n.children].some(Bh)};function Fa(n,e,t){const i=n.parentElement,r=`${Math.round(i.getBoundingClientRect().height)} ${n.offsetHeight} ${t}`,s=Fh.get(n),a=i.getBoundingClientRect().top+e;if(s?.size===r)return s.hold&&{...s.hold,...Yp(s.hold,a)};const{getComputedStyle:o}=i.ownerDocument.defaultView,l=o(n),h=parseFloat(l.top);let u=null;if(Number.isFinite(h)&&Math.abs(h)<t*.3){const c=n.getAttribute("style");n.style.setProperty("position","relative","important"),n.style.setProperty("inset","auto","important");const d=n.getBoundingClientRect();c===null?n.removeAttribute("style"):n.setAttribute("style",c);const p=o(i),f=i.getBoundingClientRect().bottom-parseFloat(p.paddingBottom)-parseFloat(p.borderBottomWidth)-Math.max(0,parseFloat(l.marginBottom)),v=Math.round(f-d.bottom);v>t*.5&&![...i.children].some(m=>m!==n&&m.getBoundingClientRect().bottom>d.bottom+4&&Bh(m))&&(u={element:n,start:d.top+e-h,by:v,from:d.top+e,to:d.bottom+e})}return Fh.set(n,{size:r,hold:u}),u&&zh.set(n,a),u}const zh=new WeakMap,Yp=({element:n,start:e,from:t,to:i},r)=>{const s=r-(zh.get(n)??r);return{start:e+s,from:t+s,to:i+s}},Un=new WeakMap,pn=new WeakSet,Ba=new WeakMap,Kp=9e3,Zp=n=>performance.now()-(Ba.get(n)??-1e6)<Kp,Jp=n=>[n,...n.children].some(e=>pn.has(e)),Qp=n=>{const e=za.get(n);return Un.get(n)??(e&&wr(n)?e:n)},ef=420,tf=6e3,nf=[90,700,1600,3200];let Li=null;function Hh(n,e){if(e.every((i,r)=>r%4!==3||i===0))return!0;if(n.tagName!=="CANVAS"||!e.every((i,r)=>i===(r%4===3?255:0)))return!1;const t=n;try{return t.getContext("2d")?!1:!(t.getContext("webgl2")??t.getContext("webgl"))?.getContextAttributes()?.preserveDrawingBuffer}catch{return!1}}function wr(n){Li??=Object.assign(document.createElement("canvas"),{width:24,height:24}).getContext("2d",{willReadFrequently:!0}),Li.clearRect(0,0,24,24);try{return Li.drawImage(n,0,0,24,24),Hh(n,Li.getImageData(0,0,24,24).data)}catch{return!1}}const za=new WeakMap;function rf(n,e){const t=n.width*n.height;if(!t||Un.has(n)||pn.has(n))return n;const i=za.get(n);if(!e)return i&&wr(n)?i:n;if(t>4e6||wr(n))return n;const r=i&&i.width===n.width&&i.height===n.height?i:Object.assign(document.createElement("canvas"),{width:n.width,height:n.height}),s=r.getContext("2d");return s.clearRect(0,0,r.width,r.height),s.drawImage(n,0,0),za.set(n,r),n}const Vh=new WeakMap;function sf(n,e){if(!n.width||!n.height||!n.isConnected)return!1;Li??=Object.assign(document.createElement("canvas"),{width:24,height:24}).getContext("2d",{willReadFrequently:!0}),Li.clearRect(0,0,24,24);let t;try{Li.drawImage(n,0,0,24,24),{data:t}=Li.getImageData(0,0,24,24)}catch{return Li=null,!1}if(Hh(n,t))return!1;const i=String.fromCharCode(...t);return Vh.get(n)===i&&!e?!1:(Vh.set(n,i),Wh(n),!0)}function af(n){return!n.width||!n.height||!n.isConnected?!1:(Wh(n),!0)}function Wh(n){const e=Un.get(n)??(pn.has(n)||Ba.has(n)?document.createElement("canvas"):null);if(e){(e.width!==n.width||e.height!==n.height)&&([e.width,e.height]=[n.width,n.height]);const t=e.getContext("2d");t.clearRect(0,0,e.width,e.height),t.drawImage(n,0,0),Un.set(n,e)}}function of(n,e){return Promise.all([...new Set(n)].map(t=>{if(t?.tagName!=="CANVAS"||Un.has(t)||pn.has(t)||Zp(t))return;pn.add(t);const i=t;return!i.width||!i.height||!wr(i)?void pn.delete(t):new Promise(r=>{const s=i.ownerDocument.defaultView;let a=!1;const o=[i,i.parentElement].filter(m=>m!==null),l=o.map(m=>m.getAttribute("style")),h=()=>o.forEach((m,g)=>l[g]===null?m.removeAttribute("style"):m.setAttribute("style",l[g])),u=()=>{a||(a=!0,pn.delete(i),p.disconnect(),h(),r())};let c=!0;const d=()=>{if(a||wr(i))return;const m=document.createElement("canvas");[m.width,m.height]=[i.width,i.height],m.getContext("2d").drawImage(i,0,0),Un.set(i,m),c||e(i),u()},p=new s.ResizeObserver(()=>{d(),s.requestAnimationFrame(d)});o.forEach(m=>p.observe(m));const f=()=>{a||s.requestAnimationFrame(()=>{d(),setTimeout(f)})};f();const v=()=>{if(!a){s.dispatchEvent(new s.Event("resize"));for(const m of o)m!==i&&(m.style.width=`${m.getBoundingClientRect().width-1}px`);setTimeout(()=>!a&&h(),90)}};for(const m of nf)setTimeout(v,m);setTimeout(()=>{c=!1,r()},ef),setTimeout(()=>{a||Ba.set(i,performance.now()),u()},tf)})}))}const Gh=12,lf=900,hf=300,qh=4,Ha=8,cf=24e6,Va=()=>window.ImageDecoder;class uf{canvas=document.createElement("canvas");decoder=null;count=0;at=0;due=0;busy=!1;fresh=!1;dead=!1;constructor(e){this.busy=!0,this.load(e).catch(()=>this.dead=!0)}async load(e){const t=await fetch(e,{mode:"cors",credentials:"omit"}),i=t.ok?await t.arrayBuffer():null;if(!i||i.byteLength>cf)throw new Error;const r=this.decoder=new(Va())({data:i,type:"image/gif"});if(await Promise.all([r.tracks.ready,r.completed]),this.count=r.tracks.selectedTrack?.frameCount??1,this.count<2)throw new Error;this.at=Math.floor((this.count-1)*.6),this.busy=!1}turn(e){!this.busy&&e>=this.due&&(this.busy=!0,this.decoder.decode({frameIndex:this.at}).then(({image:i})=>{const{canvas:r}=this;r.width!==i.displayWidth&&([r.width,r.height]=[i.displayWidth,i.displayHeight]);const s=r.getContext("2d");s.clearRect(0,0,r.width,r.height),s.drawImage(i,0,0);const a=(i.duration??0)/1e3;this.due=performance.now()+(a>10?a:100)-8,i.close(),this.at=(this.at+1)%this.count,this.fresh=!0,this.busy=!1}).catch(()=>this.dead=!0));const{fresh:t}=this;return this.fresh=!1,t}}class df{constructor(e){this.pictures=e}pictures;reels=new Map;asked=!1;moves(e){return e.kind!=="image"||e.blend||e.group||e.w<24||e.h<24||e.alpha<.05?!1:e.live?e.live.tagName!=="VIDEO"||e.live.readyState<2||on(e.live):/^https?:.*\.gif($|[?#])/i.test(e.src)&&!!Va()&&!!this.pictures.get(e.src)&&!this.reels.get(e.src)?.dead}solid(e){return e.live?e.live.tagName==="VIDEO":!this.pictures.seeThrough(e.src)}fine(e){const t=e.live?{w:e.live.videoWidth||e.live.width,h:e.live.videoHeight||e.live.height}:{w:this.pictures.get(e.src)?.naturalWidth??0,h:this.pictures.get(e.src)?.naturalHeight??0};return t.w&&t.h?Math.max(t.w/e.w,t.h/e.h):1}update(e,t){const i=performance.now(),r=[];for(const s of e.filter(a=>a.next<=t).sort((a,o)=>a.next-o.next)){if(performance.now()-i>qh)break;const{op:a}=s;if(!a.live){let l=this.reels.get(a.src);l||this.reels.set(a.src,l=new uf(a.src)),l.dead?s.next=1/0:l.turn(t)&&(s.time=t,s.paint({...a,src:"",live:l.canvas}),s.next=t+s.cost*Ha);continue}if(a.live.tagName==="CANVAS"){r.push(s);continue}const o=a.live;S1(o),s.next=t+Math.max(Gh,s.cost*Ha),!(o.readyState<2||s.ready&&o.currentTime===s.time)&&(s.time=o.currentTime,s.paint(a))}this.waiting=r,r.length&&this.copy()}waiting=[];copy(){this.asked||(this.asked=!0,setTimeout(()=>requestAnimationFrame(()=>{this.asked=!1;const e=performance.now(),t=this.waiting;this.waiting=[];for(const i of t){const r=performance.now();if(r-e>qh)break;const s=i.ready&&i.rest===0&&r-(i.looked??0)<lf,a=s?af(i.op.live):sf(i.op.live,!i.ready);s||(i.looked=r),i.rest=a?0:i.rest+1,i.next=r+(i.rest>6?hf:Math.max(Gh,i.cost*Ha)),a&&i.paint(i.op)}t.length&&this.copy()})))}}const ss=new WeakMap,jh=(n,e)=>{const[t,i]=[n.x+n.w/2,n.y+n.h/2];return t>e.x&&t<e.x+e.w&&i>e.y&&i<e.y+e.h},as=(n,e)=>Math.abs(n.w-e.w)<8&&Math.abs(n.h-e.h)<8,pf=(n,e)=>{const[t,i]=[Math.max(n.y,...n.clips.map(a=>a.y)),Math.max(n.x,...n.clips.map(a=>a.x))],[r,s]=[Math.min(n.y+n.h,...n.clips.map(a=>a.y+a.h)),Math.min(n.x+n.w,...n.clips.map(a=>a.x+a.w))];return r-t>e.h*1.6||s-i>e.w*1.6},ff=(n,e)=>{const t=n.mover?.element??n.element;return!t||e.contains(t)||t.contains(e)},mf=(n,e)=>jh(n,e)&&!pf(n,e)&&!as(n,e)&&n.clips.every(t=>t.x<n.x+n.w&&t.x+t.w>n.x&&t.y<Math.min(n.y+n.h,e.y+e.h)&&t.y+t.h>Math.max(n.y,e.y));function Xh(n,e,t){if(!e&&!t)return n;const i=s=>({...s,x:s.x+e,y:s.y+t}),r={...i(n),clips:n.clips.map(i),masks:n.masks?.map(i)};return r.kind==="text"&&(r.over&&=i(r.over),r.baseline+=t,r.lines=r.lines.map(s=>({...s,y:s.y+t}))),r}function gf(n){const e=n.solids.filter(t=>!t.on&&(t.kind==="card"||t.kind==="tile")&&t.w>80&&t.h>60);for(const t of e){const i=g=>{for(;g;g=g.on)if(g===t)return!0;return!1},r=n.ops.filter(g=>mf(g,t)&&ff(g,t.element)),s=n.solids.filter(g=>g!==t&&i(g)),a=n.cuts.filter(g=>i(g.on)),o=()=>({x:t.x,y:t.y,w:t.w,h:t.h,ops:r.flatMap(g=>g.mover?.again?g.mover.ops:g.mover?[]:[g]),solids:s,cuts:a,bare:0}),l=ss.get(t.element),h=performance.now(),u=r.reduce((g,w)=>g+(w.mover?w.mover.ops.length:1),0)+s.length+a.length;if(u&&(!l||!as(l,t)||u>=(l.ops.length+l.solids.length+l.cuts.length)*.5)){ss.set(t.element,o());continue}if(!l||!as(l,t))continue;const c=t.element.getBoundingClientRect();if(!(c.bottom>0&&c.top<(t.element.ownerDocument.defaultView?.innerHeight??0)))l.bare=0;else if(h-(l.bare||=h)>1200){u?ss.set(t.element,o()):ss.delete(t.element);continue}if(u){const[g,w,S]=[new Set(r),new Set(s),new Set(a)];n.ops=n.ops.filter(y=>!g.has(y)),n.solids=n.solids.filter(y=>!w.has(y)),n.cuts=n.cuts.filter(y=>!S.has(y))}const[d,p]=[t.x-l.x,t.y-l.y],f=new Map;for(const g of l.solids)f.set(g,{...g,x:g.x+d,y:g.y+p,cy:g.cy+p,link:t.link});for(const g of f.values())g&&(g.on=f.get(g.on)??t);let v=-1;n.ops.forEach((g,w)=>{jh(g,t)&&as(g,t)&&(v=w)});const m=new Map(l.ops.map(g=>[g,Xh(g,d,p)]));n.ops.splice(v+1||n.ops.length,0,...m.values()),n.solids.push(...f.values()),n.cuts.push(...l.cuts.map(g=>({...g,op:m.get(g.op)??Xh(g.op,d,p),cy:g.cy+p,link:t.link,on:f.get(g.on)??t})))}}const Vt=n=>n?.currentCSSZoom||1;function ve(n,e){const t=n.ownerDocument.defaultView.getComputedStyle(n,e),i=Vt(n);if(i===1||n.ownerSVGElement)return t;const r=s=>s.includes("px")?s.replace(/(-?[\d.]+(?:e-?\d+)?)px/g,(a,o)=>`${parseFloat(o)*i}px`):s;return new Proxy(t,{get:(s,a)=>{const o=Reflect.get(s,a,s);return typeof o=="string"?r(o):a==="getPropertyValue"?l=>r(s.getPropertyValue(l)):typeof o=="function"?o.bind(s):o}})}const $h=({ops:n,solids:e})=>n.flatMap(t=>{if(t.kind!=="fill"||!t.pane)return[];const i=e.filter(r=>t.x>=r.x-1&&t.y>=r.y-1&&t.x+t.w<=r.x+r.w+1&&t.y+t.h<=r.y+r.h+1);return[{frame:t.pane,box:t,h:Math.max(0,...i.map(r=>r.top))}]}),os=new WeakMap,ls=new WeakSet,vf=n=>os.get(n),xf=n=>ls.has(n),yf=(n,{w:e,h:t})=>n.ownerDocument===document&&"showPopover"in n&&!n.hasAttribute("popover")&&e>=160&&t>=90,_f=n=>1-(1-n)**3,Yh=(n,e,t)=>{const i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)},Kh=n=>1-Yh(-.05,.17,n)*(1+(.78-1)*Yh(.72,1.05,n)),wf=`linear-gradient(to top, ${Array.from({length:21},(n,e)=>`rgb(0 0 0 / ${Kh(e/20).toFixed(3)}) ${e*5}%`).join(", ")})`,Mf=`linear-gradient(to top, ${Array.from({length:21},(n,e)=>`rgb(0 0 0 / ${(1-Kh(e/20)).toFixed(3)}) ${e*5}%`).join(", ")})`;function Zh(n,e,t,[i,r,s,a]){const[o,l,h,u]=[r.x-s.x,a.x-s.x,r.y-s.y,a.y-s.y],[c,d]=[i.x-r.x+s.x-a.x,i.y-r.y+s.y-a.y],p=o*u-l*h||1e-9,f=(c*u-l*d)/p,v=(o*d-c*h)/p,[m,g,w]=[(r.x-i.x+f*r.x)/n,(r.y-i.y+f*r.y)/n,f/n],[S,y,_]=[(a.x-i.x+v*a.x)/t,(a.y-i.y+v*a.y)/t,v/t];return`matrix3d(${[m,g,0,w,S,y,0,_,0,0,1,0,i.x-S*e,i.y-y*e,0,1-_*e].map(T=>T.toFixed(9)).join(",")})`}class bf{constructor(e,t,i){this.root=e,this.hud=t,this.reduced=i,this.shade=this.layer("shade"),this.shade.innerHTML='<button type="button" class="done">Back to the page</button>',this.shade.addEventListener("click",()=>this.release()),this.shade.addEventListener("wheel",()=>this.release(),{passive:!0})}root;hud;reduced;panes=new Map;front=null;near=0;last=0;shade;layer(e){const t=document.createElement("div");return t.className=e,t.setAttribute("popover","manual"),this.root.append(t),t}get inFront(){return!!this.front}own(e){if(ls.has(e.target)||os.has(e.target))return!0;const t=[...e.addedNodes,...e.removedNodes];return t.length>0&&t.every(i=>os.has(i))}set(e,t,i){const{style:r}=e.frame,s=e.ours.get(t);s?s.mine=i:e.ours.set(t,{value:r.getPropertyValue(t),priority:r.getPropertyPriority(t),mine:i}),r.setProperty(t,i,"important"),e.ours.get(t).mine=r.getPropertyValue(t)}lift(e,t){const i=getComputedStyle(e),[r,s]=[e.offsetWidth,e.offsetHeight],a=document.createElement("div");for(const u of["position","top","right","bottom","left","float","margin","flex","align-self","justify-self","order","grid-area","vertical-align","border-radius","transform","translate","scale","rotate","z-index","opacity"])a.style.setProperty(u,i.getPropertyValue(u));Object.assign(a.style,{display:i.display==="inline"?"inline-block":i.display,boxSizing:"border-box",width:`${r}px`,height:`${s}px`,maxWidth:"100%",pointerEvents:"none"}),a.setAttribute("aria-hidden","true");const o=["border-top","border-right","border-bottom","border-left","padding","background","border-radius","color","color-scheme","display"].map(u=>[u,i.getPropertyValue(u)]),l={frame:e,place:a,box:t,w:r,h:s,ours:new Map,quad:[],seen:0,veil:this.layer("veil"),watch:new ResizeObserver(()=>this.measure(l))};os.set(a,e),ls.add(e);for(const[u,c]of o)c&&this.set(l,u,c);const h={position:"fixed",top:"0",left:"0",right:"auto",bottom:"auto",margin:"0","box-sizing":"border-box",width:`${r}px`,height:`${s}px`,"min-width":"0","max-width":"none","min-height":"0","max-height":"none","transform-origin":"0 0",translate:"none",scale:"none",rotate:"none",transition:"none",animation:"none","pointer-events":"none",opacity:"0"};for(const[u,c]of Object.entries(h))this.set(l,u,c);e.after(a),e.setAttribute("popover","manual");try{e.showPopover()}catch{return this.lower(l)}l.veil.showPopover(),this.raise(),l.watch.observe(e),this.panes.set(e,l)}raise(){this.hud.matches(":popover-open")&&this.hud.hidePopover(),this.hud.hasAttribute("popover")||this.hud.setAttribute("popover","manual"),this.hud.showPopover()}measure(e){const{offsetWidth:t,offsetHeight:i}=e.frame;this.front===e||!t||!i||t===e.w&&i===e.h||([e.w,e.h]=[t,i],e.place.style.width=`${t}px`,e.place.style.height=`${i}px`)}lower(e){const{frame:t,place:i,veil:r,ours:s,watch:a}=e;a.disconnect(),r.remove(),t.matches(":popover-open")&&t.hidePopover(),t.removeAttribute("popover");for(const[o,{value:l,priority:h,mine:u}]of s)t.style.getPropertyValue(o)!==u||!t.style.getPropertyPriority(o)||(l?t.style.setProperty(o,l,h):t.style.removeProperty(o));i.remove(),ls.delete(t),this.panes.delete(t)}at({x:e,y:t}){for(const[i,{quad:r,seen:s}]of this.panes)if(!(s<.5||r.length<4)&&r.every((a,o)=>(r[(o+1)%4].x-a.x)*(t-a.y)-(r[(o+1)%4].y-a.y)*(e-a.x)>=0))return i;return null}bring(e,t={width:window.innerWidth,height:window.innerHeight}){const i=this.panes.get(e);if(!i||this.front)return;this.front=i,this.shade.showPopover(),this.shade.classList.add("on"),e.hidePopover(),e.showPopover(),this.set(i,"pointer-events","auto");const r=this.fit(i,t);i.h*r>t.height-88&&this.set(i,"height",`${(t.height-88)/r}px`)}fit({w:e,h:t},i){const r=Math.min(1.15,(i.width-(i.width<768?16:96))/e);return Math.max(Math.min(r,(i.height-150)/t),i.width<768?r:Math.min(r,.8))}release(){this.front&&(this.set(this.front,"height",`${this.front.h}px`),this.set(this.front,"pointer-events","none"),this.shade.classList.remove("on"),this.leaving=!0)}leaving=!1;draw({scan:e,path:t,scroll:i,open:r,view:s},a){const o=performance.now(),l=Math.min(50,o-this.last);if(this.last=o,!a.length&&!this.panes.size)return;const h=new Map(a.map(u=>[u.frame,u]));for(const u of[...this.panes.values()])(!u.frame.isConnected||!u.place.isConnected||!h.has(u.frame))&&(this.front===u&&(this.front=null,this.leaving=!1,this.near=0,this.shade.classList.remove("on"),this.shade.hidePopover()),this.lower(u));this.front&&(this.near=this.reduced?this.leaving?0:1:Math.min(1,Math.max(0,this.near+(this.leaving?-l/260:l/380))),this.leaving&&this.near===0&&(this.front=null,this.leaving=!1,this.shade.hidePopover()));for(const[u,{box:c,h:d}]of h){r===1&&!this.panes.has(u)&&u.isConnected&&this.lift(u,c);const p=this.panes.get(u);if(!p)continue;p.box=c;const f=this.front===p,v=Math.max(c.y,i+t.top-60),m=Math.min(c.y+c.h,i+t.bottom+60),g=m-v>8,w=f||g&&r>.98?1:0;if(p.seen=this.reduced?w:w>p.seen?Math.min(1,p.seen+l/260):r<1?Math.max(0,p.seen-l/120):w,this.set(p,"opacity",p.seen.toFixed(3)),this.set(p,"visibility",p.seen>0?"visible":"hidden"),p.veil.style.visibility=p.seen>0&&!f?"visible":"hidden",!g&&!f)continue;const[S,y]=g?[v,m]:[c.y,c.y+c.h],_=(A,P)=>t.project(A-e.width/2,P-i,d);let T=[_(c.x,S),_(c.x+c.w,S),_(c.x+c.w,y),_(c.x,y)];const[M,x]=[(S-c.y)/c.h*p.h,(y-S)/c.h*p.h];if(f){const A=this.fit(p,s),[P,E]=[(s.width-p.w*A)/2,Math.max(72,(s.height-p.h*A)/2+22)],L=[[0,M],[p.w,M],[p.w,M+x],[0,M+x]],D=_f(this.near);T=T.map((N,O)=>({x:N.x+(P+L[O][0]*A-N.x)*D,y:N.y+(E+L[O][1]*A-N.y)*D}))}p.quad=T,this.set(p,"transform",Zh(p.w,M,x,T)),p.veil.style.clipPath=`polygon(${T.map(A=>`${A.x.toFixed(1)}px ${A.y.toFixed(1)}px`).join(",")})`,p.veil.style.opacity=p.seen.toFixed(3)}}dispose(){for(const e of[...this.panes.values()])this.lower(e);this.front=null,this.leaving=!1,this.near=0,this.shade.classList.remove("on"),this.shade.matches(":popover-open")&&this.shade.hidePopover()}}const Wa="186",Sf=0,Jh=1,Ef=2,hs=1,Tf=2,Mr=3,fn=0,kt=1,Ft=2,Pi=0,br=1,Qh=2,ec=3,tc=4,On=5,hi=100,Af=101,Rf=102,Cf=103,Lf=104,ic=200,Zt=201,Pf=202,nc=203,rc=204,Jt=205,Df=206,If=207,Nf=208,sc=209,Uf=210,Of=211,kf=212,Ff=213,Bf=214,Ga=0,qa=1,ja=2,Sr=3,Xa=4,$a=5,Ya=6,Ka=7,ac=0,zf=1,Hf=2,_i=0,oc=1,lc=2,hc=3,cc=4,uc=5,dc=6,pc=7,fc=300,mn=301,kn=302,Za=303,Ja=304,cs=306,Qa=1e3,Di=1001,eo=1002,Et=1003,Vf=1004,us=1005,Tt=1006,to=1007,Ii=1008,Qt=1009,mc=1010,gc=1011,Er=1012,io=1013,wi=1014,ci=1015,Mi=1016,no=1017,ro=1018,Tr=1020,vc=35902,xc=35899,yc=1021,_c=1022,ei=1023,Ni=1026,gn=1027,wc=1028,so=1029,vn=1030,ao=1031,oo=1033,ds=33776,ps=33777,fs=33778,ms=33779,lo=35840,ho=35841,co=35842,uo=35843,po=36196,fo=37492,mo=37496,go=37488,vo=37489,gs=37490,xo=37491,yo=37808,_o=37809,wo=37810,Mo=37811,bo=37812,So=37813,Eo=37814,To=37815,Ao=37816,Ro=37817,Co=37818,Lo=37819,Po=37820,Do=37821,Io=36492,No=36494,Uo=36495,Oo=36283,ko=36284,vs=36285,Fo=36286,Wf=3200,Mc=0,Gf=1,Xi="",ti="srgb",Ar="srgb-linear",xs="linear",ot="srgb",Bo=7680,bc=7682,Sc=514,qf=519,jf=512,Xf=513,$f=514,zo=515,Yf=516,Kf=517,Ho=518,Zf=519,Jf=35044,xn="300 es",bi=2e3,ys=2001;function Qf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function _s(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function em(){const n=_s("canvas");return n.style.display="block",n}const Ec={};function Tc(...n){const e="THREE."+n.shift();console.log(e,...n)}function Ac(n){const e=n[0];if(typeof e=="string"&&e.startsWith("TSL:")){const t=n[1];t&&t.isStackTrace?n[0]+=" "+t.getLocation():n[1]='Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.'}return n}function qe(...n){n=Ac(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.warn(t.getError(e)):console.warn(e,...n)}}function it(...n){n=Ac(n);const e="THREE."+n.shift();{const t=n[0];t&&t.isStackTrace?console.error(t.getError(e)):console.error(e,...n)}}function Fn(...n){const e=n.join(" ");e in Ec||(Ec[e]=!0,qe(...n))}function tm(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}const im={[Ga]:qa,[ja]:Ya,[Xa]:Ka,[Sr]:$a,[qa]:Ga,[Ya]:ja,[Ka]:Xa,[$a]:Sr};class yn{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){const i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){const i=this._listeners;if(i===void 0)return;const r=i[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){const t=this._listeners;if(t===void 0)return;const i=t[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const Rt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Vo=Math.PI/180,Wo=180/Math.PI;function Rr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Rt[n&255]+Rt[n>>8&255]+Rt[n>>16&255]+Rt[n>>24&255]+"-"+Rt[e&255]+Rt[e>>8&255]+"-"+Rt[e>>16&15|64]+Rt[e>>24&255]+"-"+Rt[t&63|128]+Rt[t>>8&255]+"-"+Rt[t>>16&255]+Rt[t>>24&255]+Rt[i&255]+Rt[i>>8&255]+Rt[i>>16&255]+Rt[i>>24&255]).toLowerCase()}function Ke(n,e,t){return Math.max(e,Math.min(t,n))}function nm(n,e){return(n%e+e)%e}function Go(n,e,t){return(1-t)*n+t*e}function Cr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:case Uint8ClampedArray:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("THREE.MathUtils: Invalid component type.")}}function Bt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:case Uint8ClampedArray:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("THREE.MathUtils: Invalid component type.")}}class Je{static{Je.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("THREE.Vector2: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("THREE.Vector2: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Bn{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],h=i[r+1],u=i[r+2],c=i[r+3],d=s[a+0],p=s[a+1],f=s[a+2],v=s[a+3];if(c!==v||l!==d||h!==p||u!==f){let m=l*d+h*p+u*f+c*v;m<0&&(d=-d,p=-p,f=-f,v=-v,m=-m);let g=1-o;if(m<.9995){const w=Math.acos(m),S=Math.sin(w);g=Math.sin(g*w)/S,o=Math.sin(o*w)/S,l=l*g+d*o,h=h*g+p*o,u=u*g+f*o,c=c*g+v*o}else{l=l*g+d*o,h=h*g+p*o,u=u*g+f*o,c=c*g+v*o;const w=1/Math.sqrt(l*l+h*h+u*u+c*c);l*=w,h*=w,u*=w,c*=w}}e[t]=l,e[t+1]=h,e[t+2]=u,e[t+3]=c}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],l=i[r+1],h=i[r+2],u=i[r+3],c=s[a],d=s[a+1],p=s[a+2],f=s[a+3];return e[t]=o*f+u*c+l*p-h*d,e[t+1]=l*f+u*d+h*c-o*p,e[t+2]=h*f+u*p+o*d-l*c,e[t+3]=u*f-o*c-l*d-h*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,h=o(i/2),u=o(r/2),c=o(s/2),d=l(i/2),p=l(r/2),f=l(s/2);switch(a){case"XYZ":this._x=d*u*c+h*p*f,this._y=h*p*c-d*u*f,this._z=h*u*f+d*p*c,this._w=h*u*c-d*p*f;break;case"YXZ":this._x=d*u*c+h*p*f,this._y=h*p*c-d*u*f,this._z=h*u*f-d*p*c,this._w=h*u*c+d*p*f;break;case"ZXY":this._x=d*u*c-h*p*f,this._y=h*p*c+d*u*f,this._z=h*u*f+d*p*c,this._w=h*u*c-d*p*f;break;case"ZYX":this._x=d*u*c-h*p*f,this._y=h*p*c+d*u*f,this._z=h*u*f-d*p*c,this._w=h*u*c+d*p*f;break;case"YZX":this._x=d*u*c+h*p*f,this._y=h*p*c+d*u*f,this._z=h*u*f-d*p*c,this._w=h*u*c-d*p*f;break;case"XZY":this._x=d*u*c-h*p*f,this._y=h*p*c-d*u*f,this._z=h*u*f+d*p*c,this._w=h*u*c+d*p*f;break;default:qe("Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],h=t[2],u=t[6],c=t[10],d=i+o+c;if(d>0){const p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-h)*p,this._z=(a-r)*p}else if(i>o&&i>c){const p=2*Math.sqrt(1+i-o-c);this._w=(u-l)/p,this._x=.25*p,this._y=(r+a)/p,this._z=(s+h)/p}else if(o>c){const p=2*Math.sqrt(1+o-i-c);this._w=(s-h)/p,this._x=(r+a)/p,this._y=.25*p,this._z=(l+u)/p}else{const p=2*Math.sqrt(1+c-i-o);this._w=(a-r)/p,this._x=(s+h)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Ke(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,h=t._z,u=t._w;return this._x=i*u+a*o+r*h-s*l,this._y=r*u+a*l+s*o-i*h,this._z=s*u+a*h+i*l-r*o,this._w=a*u-i*o-r*l-s*h,this._onChangeCallback(),this}slerp(e,t){let i=e._x,r=e._y,s=e._z,a=e._w,o=this.dot(e);o<0&&(i=-i,r=-r,s=-s,a=-a,o=-o);let l=1-t;if(o<.9995){const h=Math.acos(o),u=Math.sin(h);l=Math.sin(l*h)/u,t=Math.sin(t*h)/u,this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this._onChangeCallback()}else this._x=this._x*l+i*t,this._y=this._y*l+r*t,this._z=this._z*l+s*t,this._w=this._w*l+a*t,this.normalize();return this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class te{static{te.prototype.isVector3=!0}constructor(e=0,t=0,i=0){this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("THREE.Vector3: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("THREE.Vector3: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Rc.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Rc.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,h=2*(a*r-o*i),u=2*(o*t-s*r),c=2*(s*i-a*t);return this.x=t+l*h+a*c-o*u,this.y=i+l*u+o*h-s*c,this.z=r+l*c+s*u-a*h,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return qo.copy(this).projectOnVector(e),this.sub(qo)}reflect(e){return this.sub(qo.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(Ke(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const qo=new te,Rc=new Bn;class je{static{je.prototype.isMatrix3=!0}constructor(e,t,i,r,s,a,o,l,h){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,h)}set(e,t,i,r,s,a,o,l,h){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],h=i[1],u=i[4],c=i[7],d=i[2],p=i[5],f=i[8],v=r[0],m=r[3],g=r[6],w=r[1],S=r[4],y=r[7],_=r[2],T=r[5],M=r[8];return s[0]=a*v+o*w+l*_,s[3]=a*m+o*S+l*T,s[6]=a*g+o*y+l*M,s[1]=h*v+u*w+c*_,s[4]=h*m+u*S+c*T,s[7]=h*g+u*y+c*M,s[2]=d*v+p*w+f*_,s[5]=d*m+p*S+f*T,s[8]=d*g+p*y+f*M,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],u=e[8];return t*a*u-t*o*h-i*s*u+i*o*l+r*s*h-r*a*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],u=e[8],c=u*a-o*h,d=o*l-u*s,p=h*s-a*l,f=t*c+i*d+r*p;if(f===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/f;return e[0]=c*v,e[1]=(r*h-u*i)*v,e[2]=(o*i-r*a)*v,e[3]=d*v,e[4]=(u*t-r*l)*v,e[5]=(r*s-o*t)*v,e[6]=p*v,e[7]=(i*l-h*t)*v,e[8]=(a*t-i*s)*v,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const l=Math.cos(s),h=Math.sin(s);return this.set(i*l,i*h,-i*(l*a+h*o)+a+e,-r*h,r*l,-r*(-h*a+l*o)+o+t,0,0,1),this}scale(e,t){return Fn("Matrix3: .scale() is deprecated. Use .makeScale() instead."),this.premultiply(jo.makeScale(e,t)),this}rotate(e){return Fn("Matrix3: .rotate() is deprecated. Use .makeRotation() instead."),this.premultiply(jo.makeRotation(-e)),this}translate(e,t){return Fn("Matrix3: .translate() is deprecated. Use .makeTranslation() instead."),this.premultiply(jo.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const jo=new je,Cc=new je().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Lc=new je().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function rm(){const n={enabled:!0,workingColorSpace:Ar,spaces:{},convert:function(r,s,a){return this.enabled===!1||s===a||!s||!a||(this.spaces[s].transfer===ot&&(r.r=Ui(r.r),r.g=Ui(r.g),r.b=Ui(r.b)),this.spaces[s].primaries!==this.spaces[a].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[a].fromXYZ)),this.spaces[a].transfer===ot&&(r.r=zn(r.r),r.g=zn(r.g),r.b=zn(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Xi?xs:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,a){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[a].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Fn("ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Fn("ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[Ar]:{primaries:e,whitePoint:i,transfer:xs,toXYZ:Cc,fromXYZ:Lc,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:ti},outputColorSpaceConfig:{drawingBufferColorSpace:ti}},[ti]:{primaries:e,whitePoint:i,transfer:ot,toXYZ:Cc,fromXYZ:Lc,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:ti}}}),n}const Ze=rm();function Ui(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function zn(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}let Hn;class sm{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Hn===void 0&&(Hn=_s("canvas")),Hn.width=e.width,Hn.height=e.height;const r=Hn.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Hn}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=_s("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=Ui(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(Ui(t[i]/255)*255):t[i]=Ui(t[i]);return{data:t,width:e.width,height:e.height}}else return qe("ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let am=0;class Xo{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:am++}),this.uuid=Rr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){const t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<"u"&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push($o(r[a].image)):s.push($o(r[a]))}else s=$o(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function $o(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?sm.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(qe("Texture: Unable to serialize Texture."),{})}let om=0;const Yo=new te;class Dt extends yn{constructor(e=Dt.DEFAULT_IMAGE,t=Dt.DEFAULT_MAPPING,i=Di,r=Di,s=Tt,a=Ii,o=ei,l=Qt,h=Dt.DEFAULT_ANISOTROPY,u=Xi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:om++}),this.uuid=Rr(),this.name="",this.source=new Xo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new je,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0,this.normalized=!1}get width(){return this.source.getSize(Yo).x}get height(){return this.source.getSize(Yo).y}get depth(){return this.source.getSize(Yo).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(const t in e){const i=e[t];if(i===void 0){qe(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){qe(`Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==fc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Qa:e.x=e.x-Math.floor(e.x);break;case Di:e.x=e.x<0?0:1;break;case eo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Qa:e.y=e.y-Math.floor(e.y);break;case Di:e.y=e.y<0?0:1;break;case eo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Dt.DEFAULT_IMAGE=null,Dt.DEFAULT_MAPPING=fc,Dt.DEFAULT_ANISOTROPY=1;class st{static{st.prototype.isVector4=!0}constructor(e=0,t=0,i=0,r=1){this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("THREE.Vector4: index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("THREE.Vector4: index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const a=e.elements,o=a[0],l=a[4],h=a[8],u=a[1],c=a[5],d=a[9],p=a[2],f=a[6],v=a[10];if(Math.abs(l-u)<.01&&Math.abs(h-p)<.01&&Math.abs(d-f)<.01){if(Math.abs(l+u)<.1&&Math.abs(h+p)<.1&&Math.abs(d+f)<.1&&Math.abs(o+c+v-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const g=(o+1)/2,w=(c+1)/2,S=(v+1)/2,y=(l+u)/4,_=(h+p)/4,T=(d+f)/4;return g>w&&g>S?g<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(g),r=y/i,s=_/i):w>S?w<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(w),i=y/r,s=T/r):S<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(S),i=_/s,r=T/s),this.set(i,r,s,t),this}let m=Math.sqrt((f-d)*(f-d)+(h-p)*(h-p)+(u-l)*(u-l));return Math.abs(m)<.001&&(m=1),this.x=(f-d)/m,this.y=(h-p)/m,this.z=(u-l)/m,this.w=Math.acos((o+c+v-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Ke(this.x,e.x,t.x),this.y=Ke(this.y,e.y,t.y),this.z=Ke(this.z,e.z,t.z),this.w=Ke(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=Ke(this.x,e,t),this.y=Ke(this.y,e,t),this.z=Ke(this.z,e,t),this.w=Ke(this.w,e,t),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Ke(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class lm extends yn{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tt,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new st(0,0,e,t),this.scissorTest=!1,this.viewport=new st(0,0,e,t),this.textures=[];const r={width:e,height:t,depth:i.depth},s=new Dt(r),a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveColorBuffer=i.resolveColorBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.storeMultisampledColorBuffer=i.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=i.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=i.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview,this.useArrayDepthTexture=i.useArrayDepthTexture}_setTextureOptions(e={}){const t={minFilter:Tt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isData3DTexture!==!0&&(this.textures[r].isArrayTexture=this.textures[r].image.depth>1);this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;const r=Object.assign({},e.textures[t].image);this.textures[t].source=new Xo(r)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null)if(e.depthTexture.renderTarget===e){const t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ui extends lm{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Pc extends Dt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Et,this.minFilter=Et,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class hm extends Dt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Et,this.minFilter=Et,this.wrapR=Di,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}}class vt{static{vt.prototype.isMatrix4=!0}constructor(e,t,i,r,s,a,o,l,h,u,c,d,p,f,v,m){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,h,u,c,d,p,f,v,m)}set(e,t,i,r,s,a,o,l,h,u,c,d,p,f,v,m){const g=this.elements;return g[0]=e,g[4]=t,g[8]=i,g[12]=r,g[1]=s,g[5]=a,g[9]=o,g[13]=l,g[2]=h,g[6]=u,g[10]=c,g[14]=d,g[3]=p,g[7]=f,g[11]=v,g[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new vt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),i.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this)}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();const t=this.elements,i=e.elements,r=1/Vn.setFromMatrixColumn(e,0).length(),s=1/Vn.setFromMatrixColumn(e,1).length(),a=1/Vn.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),h=Math.sin(r),u=Math.cos(s),c=Math.sin(s);if(e.order==="XYZ"){const d=a*u,p=a*c,f=o*u,v=o*c;t[0]=l*u,t[4]=-l*c,t[8]=h,t[1]=p+f*h,t[5]=d-v*h,t[9]=-o*l,t[2]=v-d*h,t[6]=f+p*h,t[10]=a*l}else if(e.order==="YXZ"){const d=l*u,p=l*c,f=h*u,v=h*c;t[0]=d+v*o,t[4]=f*o-p,t[8]=a*h,t[1]=a*c,t[5]=a*u,t[9]=-o,t[2]=p*o-f,t[6]=v+d*o,t[10]=a*l}else if(e.order==="ZXY"){const d=l*u,p=l*c,f=h*u,v=h*c;t[0]=d-v*o,t[4]=-a*c,t[8]=f+p*o,t[1]=p+f*o,t[5]=a*u,t[9]=v-d*o,t[2]=-a*h,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const d=a*u,p=a*c,f=o*u,v=o*c;t[0]=l*u,t[4]=f*h-p,t[8]=d*h+v,t[1]=l*c,t[5]=v*h+d,t[9]=p*h-f,t[2]=-h,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const d=a*l,p=a*h,f=o*l,v=o*h;t[0]=l*u,t[4]=v-d*c,t[8]=f*c+p,t[1]=c,t[5]=a*u,t[9]=-o*u,t[2]=-h*u,t[6]=p*c+f,t[10]=d-v*c}else if(e.order==="XZY"){const d=a*l,p=a*h,f=o*l,v=o*h;t[0]=l*u,t[4]=-c,t[8]=h*u,t[1]=d*c+v,t[5]=a*u,t[9]=p*c-f,t[2]=f*c-p,t[6]=o*u,t[10]=v*c+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(cm,e,um)}lookAt(e,t,i){const r=this.elements;return Wt.subVectors(e,t),Wt.lengthSq()===0&&(Wt.z=1),Wt.normalize(),$i.crossVectors(i,Wt),$i.lengthSq()===0&&(Math.abs(i.z)===1?Wt.x+=1e-4:Wt.z+=1e-4,Wt.normalize(),$i.crossVectors(i,Wt)),$i.normalize(),ws.crossVectors(Wt,$i),r[0]=$i.x,r[4]=ws.x,r[8]=Wt.x,r[1]=$i.y,r[5]=ws.y,r[9]=Wt.y,r[2]=$i.z,r[6]=ws.z,r[10]=Wt.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],h=i[12],u=i[1],c=i[5],d=i[9],p=i[13],f=i[2],v=i[6],m=i[10],g=i[14],w=i[3],S=i[7],y=i[11],_=i[15],T=r[0],M=r[4],x=r[8],A=r[12],P=r[1],E=r[5],L=r[9],D=r[13],N=r[2],O=r[6],F=r[10],B=r[14],Y=r[3],$=r[7],Q=r[11],ae=r[15];return s[0]=a*T+o*P+l*N+h*Y,s[4]=a*M+o*E+l*O+h*$,s[8]=a*x+o*L+l*F+h*Q,s[12]=a*A+o*D+l*B+h*ae,s[1]=u*T+c*P+d*N+p*Y,s[5]=u*M+c*E+d*O+p*$,s[9]=u*x+c*L+d*F+p*Q,s[13]=u*A+c*D+d*B+p*ae,s[2]=f*T+v*P+m*N+g*Y,s[6]=f*M+v*E+m*O+g*$,s[10]=f*x+v*L+m*F+g*Q,s[14]=f*A+v*D+m*B+g*ae,s[3]=w*T+S*P+y*N+_*Y,s[7]=w*M+S*E+y*O+_*$,s[11]=w*x+S*L+y*F+_*Q,s[15]=w*A+S*D+y*B+_*ae,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],h=e[13],u=e[2],c=e[6],d=e[10],p=e[14],f=e[3],v=e[7],m=e[11],g=e[15],w=l*p-h*d,S=o*p-h*c,y=o*d-l*c,_=a*p-h*u,T=a*d-l*u,M=a*c-o*u;return t*(v*w-m*S+g*y)-i*(f*w-m*_+g*T)+r*(f*S-v*_+g*M)-s*(f*y-v*T+m*M)}determinantAffine(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[1],a=e[5],o=e[9],l=e[2],h=e[6],u=e[10];return t*(a*u-o*h)-i*(s*u-o*l)+r*(s*h-a*l)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],h=e[7],u=e[8],c=e[9],d=e[10],p=e[11],f=e[12],v=e[13],m=e[14],g=e[15],w=t*o-i*a,S=t*l-r*a,y=t*h-s*a,_=i*l-r*o,T=i*h-s*o,M=r*h-s*l,x=u*v-c*f,A=u*m-d*f,P=u*g-p*f,E=c*m-d*v,L=c*g-p*v,D=d*g-p*m,N=w*D-S*L+y*E+_*P-T*A+M*x;if(N===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const O=1/N;return e[0]=(o*D-l*L+h*E)*O,e[1]=(r*L-i*D-s*E)*O,e[2]=(v*M-m*T+g*_)*O,e[3]=(d*T-c*M-p*_)*O,e[4]=(l*P-a*D-h*A)*O,e[5]=(t*D-r*P+s*A)*O,e[6]=(m*y-f*M-g*S)*O,e[7]=(u*M-d*y+p*S)*O,e[8]=(a*L-o*P+h*x)*O,e[9]=(i*P-t*L-s*x)*O,e[10]=(f*T-v*y+g*w)*O,e[11]=(c*y-u*T-p*w)*O,e[12]=(o*A-a*E-l*x)*O,e[13]=(t*E-i*A+r*x)*O,e[14]=(v*S-f*_-m*w)*O,e[15]=(u*_-c*S+d*w)*O,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,h=s*a,u=s*o;return this.set(h*a+i,h*o-r*l,h*l+r*o,0,h*o+r*l,u*o+i,u*l-r*a,0,h*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,h=s+s,u=a+a,c=o+o,d=s*h,p=s*u,f=s*c,v=a*u,m=a*c,g=o*c,w=l*h,S=l*u,y=l*c,_=i.x,T=i.y,M=i.z;return r[0]=(1-(v+g))*_,r[1]=(p+y)*_,r[2]=(f-S)*_,r[3]=0,r[4]=(p-y)*T,r[5]=(1-(d+g))*T,r[6]=(m+w)*T,r[7]=0,r[8]=(f+S)*M,r[9]=(m-w)*M,r[10]=(1-(d+v))*M,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];const s=this.determinantAffine();if(s===0)return i.set(1,1,1),t.identity(),this;let a=Vn.set(r[0],r[1],r[2]).length();const o=Vn.set(r[4],r[5],r[6]).length(),l=Vn.set(r[8],r[9],r[10]).length();s<0&&(a=-a),di.copy(this);const h=1/a,u=1/o,c=1/l;return di.elements[0]*=h,di.elements[1]*=h,di.elements[2]*=h,di.elements[4]*=u,di.elements[5]*=u,di.elements[6]*=u,di.elements[8]*=c,di.elements[9]*=c,di.elements[10]*=c,t.setFromRotationMatrix(di),i.x=a,i.y=o,i.z=l,this}makePerspective(e,t,i,r,s,a,o=bi,l=!1){const h=this.elements,u=2*s/(t-e),c=2*s/(i-r),d=(t+e)/(t-e),p=(i+r)/(i-r);let f,v;if(l)f=s/(a-s),v=a*s/(a-s);else if(o===bi)f=-(a+s)/(a-s),v=-2*a*s/(a-s);else if(o===ys)f=-a/(a-s),v=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=c,h[9]=p,h[13]=0,h[2]=0,h[6]=0,h[10]=f,h[14]=v,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=bi,l=!1){const h=this.elements,u=2/(t-e),c=2/(i-r),d=-(t+e)/(t-e),p=-(i+r)/(i-r);let f,v;if(l)f=1/(a-s),v=a/(a-s);else if(o===bi)f=-2/(a-s),v=-(a+s)/(a-s);else if(o===ys)f=-1/(a-s),v=-s/(a-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=u,h[4]=0,h[8]=0,h[12]=d,h[1]=0,h[5]=c,h[9]=0,h[13]=p,h[2]=0,h[6]=0,h[10]=f,h[14]=v,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Vn=new te,di=new vt,cm=new te(0,0,0),um=new te(1,1,1),$i=new te,ws=new te,Wt=new te,Dc=new vt,Ic=new Bn;class Dn{constructor(e=0,t=0,i=0,r=Dn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],h=r[5],u=r[9],c=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(Ke(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Ke(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-c,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ke(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-c,p),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ke(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Ke(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-c,s)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ke(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:qe("Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Dc.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Dc,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ic.setFromEuler(this),this.setFromQuaternion(Ic,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Dn.DEFAULT_ORDER="XYZ";class Nc{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let dm=0;const Uc=new te,Wn=new Bn,Oi=new vt,Ms=new te,Lr=new te,pm=new te,fm=new Bn,Oc=new te(1,0,0),kc=new te(0,1,0),Fc=new te(0,0,1),Bc={type:"added"},mm={type:"removed"},Gn={type:"childadded",child:null},Ko={type:"childremoved",child:null};class Ht extends yn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:dm++}),this.uuid=Rr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=Ht.DEFAULT_UP.clone();const e=new te,t=new Dn,i=new Bn,r=new te(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new vt},normalMatrix:{value:new je}}),this.matrix=new vt,this.matrixWorld=new vt,this.matrixAutoUpdate=Ht.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nc,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Wn.setFromAxisAngle(e,t),this.quaternion.multiply(Wn),this}rotateOnWorldAxis(e,t){return Wn.setFromAxisAngle(e,t),this.quaternion.premultiply(Wn),this}rotateX(e){return this.rotateOnAxis(Oc,e)}rotateY(e){return this.rotateOnAxis(kc,e)}rotateZ(e){return this.rotateOnAxis(Fc,e)}translateOnAxis(e,t){return Uc.copy(e).applyQuaternion(this.quaternion),this.position.add(Uc.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Oc,e)}translateY(e){return this.translateOnAxis(kc,e)}translateZ(e){return this.translateOnAxis(Fc,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Oi.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ms.copy(e):Ms.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Lr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Oi.lookAt(Lr,Ms,this.up):Oi.lookAt(Ms,Lr,this.up),this.quaternion.setFromRotationMatrix(Oi),r&&(Oi.extractRotation(r.matrixWorld),Wn.setFromRotationMatrix(Oi),this.quaternion.premultiply(Wn.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(it("Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Bc),Gn.child=e,this.dispatchEvent(Gn),Gn.child=null):it("Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(mm),Ko.child=e,this.dispatchEvent(Ko),Ko.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Oi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Oi.multiply(e.parent.matrixWorld)),e.applyMatrix4(Oi),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Bc),Gn.child=e,this.dispatchEvent(Gn),Gn.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const s=this.children[i].getObjectByProperty(e,t);if(s!==void 0)return s}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,e,pm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Lr,fm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);const e=this.pivot;if(e!==null){const t=e.x,i=e.y,r=e.z,s=this.matrix.elements;s[12]+=t-s[0]*t-s[4]*i-s[8]*r,s[13]+=i-s[1]*t-s[5]*i-s[9]*r,s[14]+=r-s[2]*t-s[6]*i-s[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t,i=!1){const r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||i)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,i=!0),t===!0){const s=this.children;for(let a=0,o=s.length;a<o;a++)s[a].updateWorldMatrix(!1,!0,i)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(o=>({...o,boundingBox:o.boundingBox?o.boundingBox.toJSON():void 0,boundingSphere:o.boundingSphere?o.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(o=>({...o})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){const c=l[h];s(e.shapes,c)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),h=a(e.textures),u=a(e.images),c=a(e.shapes),d=a(e.skeletons),p=a(e.animations),f=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),u.length>0&&(i.images=u),c.length>0&&(i.shapes=c),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),f.length>0&&(i.nodes=f)}return i.object=r,i;function a(o){const l=[];for(const h in o){const u=o[h];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot!==null?e.pivot.clone():null,this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}dispose(){this.dispatchEvent({type:"dispose"})}}Ht.DEFAULT_UP=new te(0,1,0),Ht.DEFAULT_MATRIX_AUTO_UPDATE=!0,Ht.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;class Pr extends Ht{constructor(){super(),this.isGroup=!0,this.type="Group"}}const gm={type:"move"};class Zo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new te,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new te),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new te,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new te,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,h=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(h&&e.hand){a=!0;for(const v of e.hand.values()){const m=t.getJointPose(v,i),g=this._getHandJoint(h,v);m!==null&&(g.matrix.fromArray(m.transform.matrix),g.matrix.decompose(g.position,g.rotation,g.scale),g.matrixWorldNeedsUpdate=!0,g.jointRadius=m.radius),g.visible=m!==null}const u=h.joints["index-finger-tip"],c=h.joints["thumb-tip"],d=u.position.distanceTo(c.position),p=.02,f=.005;h.inputState.pinching&&d>p+f?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!h.inputState.pinching&&d<=p-f&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1,l.eventsEnabled&&l.dispatchEvent({type:"gripUpdated",data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gm)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new Pr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const zc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Yi={h:0,s:0,l:0},bs={h:0,s:0,l:0};function Jo(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class tt{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=ti){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Ze.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=Ze.workingColorSpace){return this.r=e,this.g=t,this.b=i,Ze.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=Ze.workingColorSpace){if(e=nm(e,1),t=Ke(t,0,1),i=Ke(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=Jo(a,s,e+1/3),this.g=Jo(a,s,e),this.b=Jo(a,s,e-1/3)}return Ze.colorSpaceToWorking(this,r),this}setStyle(e,t=ti){function i(s){s!==void 0&&parseFloat(s)<1&&qe("Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:qe("Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);qe("Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=ti){const i=zc[e.toLowerCase()];return i!==void 0?this.setHex(i,t):qe("Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=Ui(e.r),this.g=Ui(e.g),this.b=Ui(e.b),this}copyLinearToSRGB(e){return this.r=zn(e.r),this.g=zn(e.g),this.b=zn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=ti){return Ze.workingToColorSpace(Ct.copy(this),e),Math.round(Ke(Ct.r*255,0,255))*65536+Math.round(Ke(Ct.g*255,0,255))*256+Math.round(Ke(Ct.b*255,0,255))}getHexString(e=ti){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Ze.workingColorSpace){Ze.workingToColorSpace(Ct.copy(this),t);const i=Ct.r,r=Ct.g,s=Ct.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,h;const u=(o+a)/2;if(o===a)l=0,h=0;else{const c=a-o;switch(h=u<=.5?c/(a+o):c/(2-a-o),a){case i:l=(r-s)/c+(r<s?6:0);break;case r:l=(s-i)/c+2;break;case s:l=(i-r)/c+4;break}l/=6}return e.h=l,e.s=h,e.l=u,e}getRGB(e,t=Ze.workingColorSpace){return Ze.workingToColorSpace(Ct.copy(this),t),e.r=Ct.r,e.g=Ct.g,e.b=Ct.b,e}getStyle(e=ti){Ze.workingToColorSpace(Ct.copy(this),e);const t=Ct.r,i=Ct.g,r=Ct.b;return e!==ti?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Yi),this.setHSL(Yi.h+e,Yi.s+t,Yi.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Yi),e.getHSL(bs);const i=Go(Yi.h,bs.h,t),r=Go(Yi.s,bs.s,t),s=Go(Yi.l,bs.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ct=new tt;tt.NAMES=zc;class vm extends Ht{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Dn,this.environmentIntensity=1,this.environmentRotation=new Dn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}}const pi=new te,ki=new te,Qo=new te,Fi=new te,qn=new te,jn=new te,Hc=new te,el=new te,tl=new te,il=new te,nl=new st,rl=new st,sl=new st;class vi{constructor(e=new te,t=new te,i=new te){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),pi.subVectors(e,t),r.cross(pi);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){pi.subVectors(r,t),ki.subVectors(i,t),Qo.subVectors(e,t);const a=pi.dot(pi),o=pi.dot(ki),l=pi.dot(Qo),h=ki.dot(ki),u=ki.dot(Qo),c=a*h-o*o;if(c===0)return s.set(0,0,0),null;const d=1/c,p=(h*l-o*u)*d,f=(a*u-o*l)*d;return s.set(1-p-f,f,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Fi)===null?!1:Fi.x>=0&&Fi.y>=0&&Fi.x+Fi.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,Fi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Fi.x),l.addScaledVector(a,Fi.y),l.addScaledVector(o,Fi.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return nl.setScalar(0),rl.setScalar(0),sl.setScalar(0),nl.fromBufferAttribute(e,t),rl.fromBufferAttribute(e,i),sl.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(nl,s.x),a.addScaledVector(rl,s.y),a.addScaledVector(sl,s.z),a}static isFrontFacing(e,t,i,r){return pi.subVectors(i,t),ki.subVectors(e,t),pi.cross(ki).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return pi.subVectors(this.c,this.b),ki.subVectors(this.a,this.b),pi.cross(ki).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return vi.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return vi.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return vi.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return vi.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return vi.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;qn.subVectors(r,i),jn.subVectors(s,i),el.subVectors(e,i);const l=qn.dot(el),h=jn.dot(el);if(l<=0&&h<=0)return t.copy(i);tl.subVectors(e,r);const u=qn.dot(tl),c=jn.dot(tl);if(u>=0&&c<=u)return t.copy(r);const d=l*c-u*h;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(i).addScaledVector(qn,a);il.subVectors(e,s);const p=qn.dot(il),f=jn.dot(il);if(f>=0&&p<=f)return t.copy(s);const v=p*h-l*f;if(v<=0&&h>=0&&f<=0)return o=h/(h-f),t.copy(i).addScaledVector(jn,o);const m=u*f-p*c;if(m<=0&&c-u>=0&&p-f>=0)return Hc.subVectors(s,r),o=(c-u)/(c-u+(p-f)),t.copy(r).addScaledVector(Hc,o);const g=1/(m+v+d);return a=v*g,o=d*g,t.copy(i).addScaledVector(qn,a).addScaledVector(jn,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}class Dr{constructor(e=new te(1/0,1/0,1/0),t=new te(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(fi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(fi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=fi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,fi):fi.fromBufferAttribute(s,a),fi.applyMatrix4(e.matrixWorld),this.expandByPoint(fi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Ss.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ss.copy(i.boundingBox)),Ss.applyMatrix4(e.matrixWorld),this.union(Ss)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,fi),fi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ir),Es.subVectors(this.max,Ir),Xn.subVectors(e.a,Ir),$n.subVectors(e.b,Ir),Yn.subVectors(e.c,Ir),Ki.subVectors($n,Xn),Zi.subVectors(Yn,$n),_n.subVectors(Xn,Yn);let t=[0,-Ki.z,Ki.y,0,-Zi.z,Zi.y,0,-_n.z,_n.y,Ki.z,0,-Ki.x,Zi.z,0,-Zi.x,_n.z,0,-_n.x,-Ki.y,Ki.x,0,-Zi.y,Zi.x,0,-_n.y,_n.x,0];return!al(t,Xn,$n,Yn,Es)||(t=[1,0,0,0,1,0,0,0,1],!al(t,Xn,$n,Yn,Es))?!1:(Ts.crossVectors(Ki,Zi),t=[Ts.x,Ts.y,Ts.z],al(t,Xn,$n,Yn,Es))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,fi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(fi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Bi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Bi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Bi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Bi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Bi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Bi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Bi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Bi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Bi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}}const Bi=[new te,new te,new te,new te,new te,new te,new te,new te],fi=new te,Ss=new Dr,Xn=new te,$n=new te,Yn=new te,Ki=new te,Zi=new te,_n=new te,Ir=new te,Es=new te,Ts=new te,wn=new te;function al(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){wn.fromArray(n,s);const o=r.x*Math.abs(wn.x)+r.y*Math.abs(wn.y)+r.z*Math.abs(wn.z),l=e.dot(wn),h=t.dot(wn),u=i.dot(wn);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>o)return!1}return!0}const _t=new te,As=new Je;let xm=0;class mt extends yn{constructor(e,t,i=!1){if(super(),Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:xm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=Jf,this.updateRanges=[],this.gpuType=ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)As.fromBufferAttribute(this,t),As.applyMatrix3(e),this.setXY(t,As.x,As.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix3(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyMatrix4(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.applyNormalMatrix(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)_t.fromBufferAttribute(this,t),_t.transformDirection(e),this.setXYZ(t,_t.x,_t.y,_t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Cr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Bt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Cr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Cr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Cr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Cr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array),r=Bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Bt(t,this.array),i=Bt(i,this.array),r=Bt(r,this.array),s=Bt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:"dispose"})}}class Vc extends mt{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Wc extends mt{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class mi extends mt{constructor(e,t,i){super(new Float32Array(e),t,i)}}const ym=new Dr,Nr=new te,ol=new te;class Rs{constructor(e=new te,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):ym.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Nr.subVectors(e,this.center);const t=Nr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Nr,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ol.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Nr.copy(e.center).add(ol)),this.expandByPoint(Nr.copy(e.center).sub(ol))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}}let _m=0;const ii=new vt,ll=new Ht,Kn=new te,Gt=new Dr,Ur=new Dr,At=new te;class Ot extends yn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_m++}),this.uuid=Rr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Qf(e)?Wc:Vc)(e,1):this.index=e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new je().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return ii.makeRotationFromQuaternion(e),this.applyMatrix4(ii),this}rotateX(e){return ii.makeRotationX(e),this.applyMatrix4(ii),this}rotateY(e){return ii.makeRotationY(e),this.applyMatrix4(ii),this}rotateZ(e){return ii.makeRotationZ(e),this.applyMatrix4(ii),this}translate(e,t,i){return ii.makeTranslation(e,t,i),this.applyMatrix4(ii),this}scale(e,t,i){return ii.makeScale(e,t,i),this.applyMatrix4(ii),this}lookAt(e){return ll.lookAt(e),ll.updateMatrix(),this.applyMatrix4(ll.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Kn).negate(),this.translate(Kn.x,Kn.y,Kn.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new mi(i,3))}else{const i=Math.min(e.length,t.count);for(let r=0;r<i;r++){const s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&qe("BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Dr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new te(-1/0,-1/0,-1/0),new te(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];Gt.setFromBufferAttribute(s),this.morphTargetsRelative?(At.addVectors(this.boundingBox.min,Gt.min),this.boundingBox.expandByPoint(At),At.addVectors(this.boundingBox.max,Gt.max),this.boundingBox.expandByPoint(At)):(this.boundingBox.expandByPoint(Gt.min),this.boundingBox.expandByPoint(Gt.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&it('BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Rs);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){it("BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new te,1/0);return}if(e){const i=this.boundingSphere.center;if(Gt.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Ur.setFromBufferAttribute(o),this.morphTargetsRelative?(At.addVectors(Gt.min,Ur.min),Gt.expandByPoint(At),At.addVectors(Gt.max,Ur.max),Gt.expandByPoint(At)):(Gt.expandByPoint(Ur.min),Gt.expandByPoint(Ur.max))}Gt.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)At.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(At));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)At.fromBufferAttribute(o,h),l&&(Kn.fromBufferAttribute(e,h),At.add(Kn)),r=Math.max(r,i.distanceToSquared(At))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&it('BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){it("BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;let a=this.getAttribute("tangent");(a===void 0||a.count!==i.count)&&(a=new mt(new Float32Array(4*i.count),4),this.setAttribute("tangent",a));const o=[],l=[];for(let x=0;x<i.count;x++)o[x]=new te,l[x]=new te;const h=new te,u=new te,c=new te,d=new Je,p=new Je,f=new Je,v=new te,m=new te;function g(x,A,P){h.fromBufferAttribute(i,x),u.fromBufferAttribute(i,A),c.fromBufferAttribute(i,P),d.fromBufferAttribute(s,x),p.fromBufferAttribute(s,A),f.fromBufferAttribute(s,P),u.sub(h),c.sub(h),p.sub(d),f.sub(d);const E=1/(p.x*f.y-f.x*p.y);isFinite(E)&&(v.copy(u).multiplyScalar(f.y).addScaledVector(c,-p.y).multiplyScalar(E),m.copy(c).multiplyScalar(p.x).addScaledVector(u,-f.x).multiplyScalar(E),o[x].add(v),o[A].add(v),o[P].add(v),l[x].add(m),l[A].add(m),l[P].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:e.count}]);for(let x=0,A=w.length;x<A;++x){const P=w[x],E=P.start,L=P.count;for(let D=E,N=E+L;D<N;D+=3)g(e.getX(D+0),e.getX(D+1),e.getX(D+2))}const S=new te,y=new te,_=new te,T=new te;function M(x){_.fromBufferAttribute(r,x),T.copy(_);const A=o[x];S.copy(A),S.sub(_.multiplyScalar(_.dot(A))).normalize(),y.crossVectors(T,A);const P=y.dot(l[x])<0?-1:1;a.setXYZW(x,S.x,S.y,S.z,P)}for(let x=0,A=w.length;x<A;++x){const P=w[x],E=P.start,L=P.count;for(let D=E,N=E+L;D<N;D+=3)M(e.getX(D+0)),M(e.getX(D+1)),M(e.getX(D+2))}this._transformed=!0}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0||i.count!==t.count)i=new mt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);const r=new te,s=new te,a=new te,o=new te,l=new te,h=new te,u=new te,c=new te;if(e)for(let d=0,p=e.count;d<p;d+=3){const f=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),s.fromBufferAttribute(t,v),a.fromBufferAttribute(t,m),u.subVectors(a,s),c.subVectors(r,s),u.cross(c),o.fromBufferAttribute(i,f),l.fromBufferAttribute(i,v),h.fromBufferAttribute(i,m),o.add(u),l.add(u),h.add(u),i.setXYZ(f,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,h.x,h.y,h.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),a.fromBufferAttribute(t,d+2),u.subVectors(a,s),c.subVectors(r,s),u.cross(c),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)At.fromBufferAttribute(e,t),At.normalize(),e.setXYZ(t,At.x,At.y,At.z)}toNonIndexed(){function e(o,l){const h=o.array,u=o.itemSize,c=o.normalized,d=new h.constructor(l.length*u);let p=0,f=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*u;for(let g=0;g<u;g++)d[f++]=h[p++]}return new mt(d,u,c)}if(this.index===null)return qe("BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Ot,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],h=e(l,i);t.setAttribute(o,h)}const s=this.morphAttributes;for(const o in s){const l=[],h=s[o];for(let u=0,c=h.length;u<c;u++){const d=h[u],p=e(d,i);l.push(p)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const h=a[o];t.addGroup(h.start,h.count,h.materialIndex)}return t}toJSON(){const e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?"BufferGeometry":this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){const l=this.parameters;for(const h in l)l[h]!==void 0&&(e[h]=l[h]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const h=i[l];e.data.attributes[l]=h.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const h=this.morphAttributes[l],u=[];for(let c=0,d=h.length;c<d;c++){const p=h[c];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone());const r=e.attributes;for(const h in r){const u=r[h];this.setAttribute(h,u.clone(t))}const s=e.morphAttributes;for(const h in s){const u=[],c=s[h];for(let d=0,p=c.length;d<p;d++)u.push(c[d].clone(t));this.morphAttributes[h]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let h=0,u=a.length;h<u;h++){const c=a[h];this.addGroup(c.start,c.count,c.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:"dispose"})}}const hl=new te,wm=new te,Mm=new je;class Ji{constructor(e=new te(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=hl.subVectors(i,t).cross(wm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,i=!0){const r=e.delta(hl),s=this.normal.dot(r);if(s===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const a=-(e.start.dot(this.normal)+this.constant)/s;return i===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||Mm.getNormalMatrix(e),r=this.coplanarPoint(hl).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}}let bm=0;class Or extends yn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:bm++}),this.uuid=Rr(),this.name="",this.type="Material",this.blending=br,this.side=fn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=rc,this.blendDst=Jt,this.blendEquation=hi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new tt(0,0,0),this.blendAlpha=0,this.depthFunc=Sr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=qf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Bo,this.stencilZFail=Bo,this.stencilZPass=Bo,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){qe(`Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){qe(`Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector2&&i&&i.isVector2||r&&r.isEuler&&i&&i.isEuler||r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,i.blending=this.blending,i.side=this.side,i.shadowSide=this.shadowSide,i.vertexColors=this.vertexColors,i.opacity=this.opacity,i.transparent=this.transparent,i.blendSrc=this.blendSrc,i.blendDst=this.blendDst,i.blendEquation=this.blendEquation,i.blendSrcAlpha=this.blendSrcAlpha,i.blendDstAlpha=this.blendDstAlpha,i.blendEquationAlpha=this.blendEquationAlpha,i.blendColor=this.blendColor.getHex(),i.blendAlpha=this.blendAlpha,i.depthFunc=this.depthFunc,i.depthTest=this.depthTest,i.depthWrite=this.depthWrite,i.colorWrite=this.colorWrite,i.clipIntersection=this.clipIntersection,i.clipShadows=this.clipShadows,i.stencilWriteMask=this.stencilWriteMask,i.stencilFunc=this.stencilFunc,i.stencilRef=this.stencilRef,i.stencilFuncMask=this.stencilFuncMask,i.stencilFail=this.stencilFail,i.stencilZFail=this.stencilZFail,i.stencilZPass=this.stencilZPass,i.stencilWrite=this.stencilWrite,i.polygonOffset=this.polygonOffset,i.polygonOffsetFactor=this.polygonOffsetFactor,i.polygonOffsetUnits=this.polygonOffsetUnits,i.dithering=this.dithering,i.alphaTest=this.alphaTest,i.alphaHash=this.alphaHash,i.alphaToCoverage=this.alphaToCoverage,i.premultipliedAlpha=this.premultipliedAlpha,i.forceSinglePass=this.forceSinglePass,i.allowOverride=this.allowOverride,i.visible=this.visible,i.toneMapped=this.toneMapped,i.name=this.name,this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(i.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(i.clippingPlanes=this.clippingPlanes.map(s=>s.toJSON())),this.rotation!==void 0&&(i.rotation=this.rotation),this.depthPacking!==void 0&&(i.depthPacking=this.depthPacking),this.linewidth!==void 0&&(i.linewidth=this.linewidth),this.linecap!==void 0&&(i.linecap=this.linecap),this.linejoin!==void 0&&(i.linejoin=this.linejoin),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.wireframe!==void 0&&(i.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(i.flatShading=this.flatShading),this.fog!==void 0&&(i.fog=this.fog),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new tt().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessRange=e.iridescenceThicknessRange),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(i=>new Ji().fromJSON(i))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(typeof e.vertexColors=="number"?this.vertexColors=e.vertexColors>0:this.vertexColors=e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let i=e.normalScale;Array.isArray(i)===!1&&(i=[i,i]),this.normalScale=new Je().fromArray(i)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new Je().fromArray(e.clearcoatNormalScale)),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}}const zi=new te,cl=new te,Cs=new te,Ls=new te;class Gc{constructor(e=new te,t=new te(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,zi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=zi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(zi.copy(this.origin).addScaledVector(this.direction,t),zi.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){cl.copy(e).add(t).multiplyScalar(.5),Cs.copy(t).sub(e).normalize(),Ls.copy(this.origin).sub(cl);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Cs),o=Ls.dot(this.direction),l=-Ls.dot(Cs),h=Ls.lengthSq(),u=Math.abs(1-a*a);let c,d,p,f;if(u>0)if(c=a*l-o,d=a*o-l,f=s*u,c>=0)if(d>=-f)if(d<=f){const v=1/u;c*=v,d*=v,p=c*(c+a*d+2*o)+d*(a*c+d+2*l)+h}else d=s,c=Math.max(0,-(a*d+o)),p=-c*c+d*(d+2*l)+h;else d=-s,c=Math.max(0,-(a*d+o)),p=-c*c+d*(d+2*l)+h;else d<=-f?(c=Math.max(0,-(-a*s+o)),d=c>0?-s:Math.min(Math.max(-s,-l),s),p=-c*c+d*(d+2*l)+h):d<=f?(c=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+h):(c=Math.max(0,-(a*s+o)),d=c>0?s:Math.min(Math.max(-s,-l),s),p=-c*c+d*(d+2*l)+h);else d=a>0?-s:s,c=Math.max(0,-(a*d+o)),p=-c*c+d*(d+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,c),r&&r.copy(cl).addScaledVector(Cs,d),p}intersectSphere(e,t){if(e.radius<0)return null;zi.subVectors(e.center,this.origin);const i=zi.dot(this.direction),r=zi.dot(zi)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l;const h=1/this.direction.x,u=1/this.direction.y,c=1/this.direction.z,d=this.origin;return h>=0?(i=(e.min.x-d.x)*h,r=(e.max.x-d.x)*h):(i=(e.max.x-d.x)*h,r=(e.min.x-d.x)*h),u>=0?(s=(e.min.y-d.y)*u,a=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,a=(e.min.y-d.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),c>=0?(o=(e.min.z-d.z)*c,l=(e.max.z-d.z)*c):(o=(e.max.z-d.z)*c,l=(e.min.z-d.z)*c),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,zi)!==null}intersectTriangle(e,t,i,r,s){const a=this.origin,o=this.direction,l=o.x,h=o.y,u=o.z,c=e.x-a.x,d=e.y-a.y,p=e.z-a.z,f=t.x-a.x,v=t.y-a.y,m=t.z-a.z,g=i.x-a.x,w=i.y-a.y,S=i.z-a.z,y=Math.abs(l),_=Math.abs(h),T=Math.abs(u);let M,x,A,P,E,L,D,N,O,F,B,Y;if(y>=_&&y>=T?(A=l,L=c,O=f,Y=g,l>=0?(M=h,x=u,P=d,E=p,D=v,N=m,F=w,B=S):(M=u,x=h,P=p,E=d,D=m,N=v,F=S,B=w)):_>=T?(A=h,L=d,O=v,Y=w,h>=0?(M=u,x=l,P=p,E=c,D=m,N=f,F=S,B=g):(M=l,x=u,P=c,E=p,D=f,N=m,F=g,B=S)):(A=u,L=p,O=m,Y=S,u>=0?(M=l,x=h,P=c,E=d,D=f,N=v,F=g,B=w):(M=h,x=l,P=d,E=c,D=v,N=f,F=w,B=g)),A===0)return null;const $=M/A,Q=x/A,ae=1/A,we=P-$*L,Me=E-Q*L,Be=D-$*O,He=N-Q*O,Xe=F-$*Y,re=B-Q*Y,ce=Xe*He-re*Be,Te=we*re-Me*Xe,Ne=Be*Me-He*we;if(r){if(ce<0||Te<0||Ne<0)return null}else if((ce<0||Te<0||Ne<0)&&(ce>0||Te>0||Ne>0))return null;const Ee=ce+Te+Ne;if(Ee===0)return null;const ke=ae*(ce*L+Te*O+Ne*Y);return(Ee>0?ke<0:ke>0)?null:this.at(ke/Ee,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class qc extends Or{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new tt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Dn,this.combine=ac,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const jc=new vt,Mn=new Gc,Ps=new Rs,Xc=new te,Ds=new te,Is=new te,Ns=new te,ul=new te,Us=new te,$c=new te,Os=new te;class zt extends Ht{constructor(e=new Ot,t=new qc){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){const i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Us.set(0,0,0);for(let l=0,h=s.length;l<h;l++){const u=o[l],c=s[l];u!==0&&(ul.fromBufferAttribute(c,e),a?Us.addScaledVector(ul,u):Us.addScaledVector(ul.sub(t),u))}t.add(Us)}return t}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ps.copy(i.boundingSphere),Ps.applyMatrix4(s),Mn.copy(e.ray).recast(e.near),!(Ps.containsPoint(Mn.origin)===!1&&(Mn.intersectSphere(Ps,Xc)===null||Mn.origin.distanceToSquared(Xc)>(e.far-e.near)**2))&&(jc.copy(s).invert(),Mn.copy(e.ray).applyMatrix4(jc),!(i.boundingBox!==null&&Mn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Mn)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,h=s.attributes.uv,u=s.attributes.uv1,c=s.attributes.normal,d=s.groups,p=s.drawRange;if(o!==null)if(Array.isArray(a))for(let f=0,v=d.length;f<v;f++){const m=d[f],g=a[m.materialIndex],w=Math.max(m.start,p.start),S=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let y=w,_=S;y<_;y+=3){const T=o.getX(y),M=o.getX(y+1),x=o.getX(y+2);r=ks(this,g,e,i,h,u,c,T,M,x),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const f=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=f,g=v;m<g;m+=3){const w=o.getX(m),S=o.getX(m+1),y=o.getX(m+2);r=ks(this,a,e,i,h,u,c,w,S,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let f=0,v=d.length;f<v;f++){const m=d[f],g=a[m.materialIndex],w=Math.max(m.start,p.start),S=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let y=w,_=S;y<_;y+=3){const T=y,M=y+1,x=y+2;r=ks(this,g,e,i,h,u,c,T,M,x),r&&(r.faceIndex=Math.floor(y/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{const f=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=f,g=v;m<g;m+=3){const w=m,S=m+1,y=m+2;r=ks(this,a,e,i,h,u,c,w,S,y),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}}function Sm(n,e,t,i,r,s,a,o){let l;if(e.side===kt?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===fn,o),l===null)return null;Os.copy(o),Os.applyMatrix4(n.matrixWorld);const h=t.ray.origin.distanceTo(Os);return h<t.near||h>t.far?null:{distance:h,point:Os.clone(),object:n}}function ks(n,e,t,i,r,s,a,o,l,h){n.getVertexPosition(o,Ds),n.getVertexPosition(l,Is),n.getVertexPosition(h,Ns);const u=Sm(n,e,t,i,Ds,Is,Ns,$c);if(u){const c=new te;vi.getBarycoord($c,Ds,Is,Ns,c),r&&(u.uv=vi.getInterpolatedAttribute(r,o,l,h,c,new Je)),s&&(u.uv1=vi.getInterpolatedAttribute(s,o,l,h,c,new Je)),a&&(u.normal=vi.getInterpolatedAttribute(a,o,l,h,c,new te),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const d={a:o,b:l,c:h,normal:new te,materialIndex:0};vi.getNormal(Ds,Is,Ns,d.normal),u.face=d,u.barycoord=c}return u}class Yc extends Dt{constructor(e=null,t=1,i=1,r,s,a,o,l,h=Et,u=Et,c,d){super(null,a,o,l,h,u,r,s,c,d),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const bn=new Rs,Em=new Je(.5,.5),Fs=new te;class Kc{constructor(e=new Ji,t=new Ji,i=new Ji,r=new Ji,s=new Ji,a=new Ji){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=bi,i=!1){const r=this.planes,s=e.elements,a=s[0],o=s[1],l=s[2],h=s[3],u=s[4],c=s[5],d=s[6],p=s[7],f=s[8],v=s[9],m=s[10],g=s[11],w=s[12],S=s[13],y=s[14],_=s[15];if(r[0].setComponents(h-a,p-u,g-f,_-w).normalize(),r[1].setComponents(h+a,p+u,g+f,_+w).normalize(),r[2].setComponents(h+o,p+c,g+v,_+S).normalize(),r[3].setComponents(h-o,p-c,g-v,_-S).normalize(),i)r[4].setComponents(l,d,m,y).normalize(),r[5].setComponents(h-l,p-d,g-m,_-y).normalize();else if(r[4].setComponents(h-l,p-d,g-m,_-y).normalize(),t===bi)r[5].setComponents(h+l,p+d,g+m,_+y).normalize();else if(t===ys)r[5].setComponents(l,d,m,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),bn.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),bn.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(bn)}intersectsSprite(e){bn.center.set(0,0,0);const t=Em.distanceTo(e.center);return bn.radius=.7071067811865476+t,bn.applyMatrix4(e.matrixWorld),this.intersectsSphere(bn)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Fs.x=r.normal.x>0?e.max.x:e.min.x,Fs.y=r.normal.y>0?e.max.y:e.min.y,Fs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Fs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class Tm extends Or{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new tt(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}}const Bs=new te,zs=new te,Zc=new vt,kr=new Gc,Hs=new Rs,dl=new te,Jc=new te;class Am extends Ht{constructor(e=new Ot,t=new Tm){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Bs.fromBufferAttribute(t,r-1),zs.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Bs.distanceTo(zs);e.setAttribute("lineDistance",new mi(i,1))}else qe("Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Hs.copy(i.boundingSphere),Hs.applyMatrix4(r),Hs.radius+=s,e.ray.intersectsSphere(Hs)===!1)return;Zc.copy(r).invert(),kr.copy(e.ray).applyMatrix4(Zc);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,h=this.isLineSegments?2:1,u=i.index,c=i.attributes.position;if(u!==null){const d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let f=d,v=p-1;f<v;f+=h){const m=u.getX(f),g=u.getX(f+1),w=Vs(this,e,kr,l,m,g,f);w&&t.push(w)}if(this.isLineLoop){const f=u.getX(p-1),v=u.getX(d),m=Vs(this,e,kr,l,f,v,p-1);m&&t.push(m)}}else{const d=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let f=d,v=p-1;f<v;f+=h){const m=Vs(this,e,kr,l,f,f+1,f);m&&t.push(m)}if(this.isLineLoop){const f=Vs(this,e,kr,l,p-1,d,p-1);f&&t.push(f)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){const i=e[t[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,s=i.length;r<s;r++){const a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}}function Vs(n,e,t,i,r,s,a){const o=n.geometry.attributes.position;if(Bs.fromBufferAttribute(o,r),zs.fromBufferAttribute(o,s),t.distanceSqToSegment(Bs,zs,dl,Jc)>i)return;dl.applyMatrix4(n.matrixWorld);const l=e.ray.origin.distanceTo(dl);if(!(l<e.near||l>e.far))return{distance:l,point:Jc.clone().applyMatrix4(n.matrixWorld),index:a,face:null,faceIndex:null,barycoord:null,object:n}}const Qc=new te,eu=new te;class tu extends Am{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const e=this.geometry;if(e.index===null){const t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Qc.fromBufferAttribute(t,r),eu.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Qc.distanceTo(eu);e.setAttribute("lineDistance",new mi(i,1))}else qe("LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class iu extends Dt{constructor(e=[],t=mn,i,r,s,a,o,l,h,u){super(e,t,i,r,s,a,o,l,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class nu extends Dt{constructor(e,t,i,r,s,a,o,l,h){super(e,t,i,r,s,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}}class Fr extends Dt{constructor(e,t,i=wi,r,s,a,o=Et,l=Et,h,u=Ni,c=1){if(u!==Ni&&u!==gn)throw new Error("THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat");const d={width:e,height:t,depth:c};super(d,r,s,a,o,l,u,i,h),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Xo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}}class Rm extends Fr{constructor(e,t=wi,i=mn,r,s,a=Et,o=Et,l,h=Ni){const u={width:e,height:e,depth:1},c=[u,u,u,u,u,u];super(e,e,t,i,r,s,a,o,l,h),this.image=c,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}}class ru extends Dt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}}class ts extends Ot{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],h=[],u=[],c=[];let d=0,p=0;f("z","y","x",-1,-1,i,t,e,a,s,0),f("z","y","x",1,-1,i,t,-e,a,s,1),f("x","z","y",1,1,e,i,t,r,a,2),f("x","z","y",1,-1,e,i,-t,r,a,3),f("x","y","z",1,-1,e,t,i,r,s,4),f("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new mi(h,3)),this.setAttribute("normal",new mi(u,3)),this.setAttribute("uv",new mi(c,2));function f(v,m,g,w,S,y,_,T,M,x,A){const P=y/M,E=_/x,L=y/2,D=_/2,N=T/2,O=M+1,F=x+1;let B=0,Y=0;const $=new te;for(let Q=0;Q<F;Q++){const ae=Q*E-D;for(let we=0;we<O;we++){const Me=we*P-L;$[v]=Me*w,$[m]=ae*S,$[g]=N,h.push($.x,$.y,$.z),$[v]=0,$[m]=0,$[g]=T>0?1:-1,u.push($.x,$.y,$.z),c.push(we/M),c.push(1-Q/x),B+=1}}for(let Q=0;Q<x;Q++)for(let ae=0;ae<M;ae++){const we=d+ae+O*Q,Me=d+ae+O*(Q+1),Be=d+(ae+1)+O*(Q+1),He=d+(ae+1)+O*Q;l.push(we,Me,He),l.push(Me,Be,He),Y+=6}o.addGroup(p,Y,A),p+=Y,d+=B}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ts(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}class Ua extends Ot{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),h=o+1,u=l+1,c=e/o,d=t/l,p=[],f=[],v=[],m=[];for(let g=0;g<u;g++){const w=g*d-a;for(let S=0;S<h;S++){const y=S*c-s;f.push(y,-w,0),v.push(0,0,1),m.push(S/o),m.push(1-g/l)}}for(let g=0;g<l;g++)for(let w=0;w<o;w++){const S=w+h*g,y=w+h*(g+1),_=w+1+h*(g+1),T=w+1+h*g;p.push(S,y,T),p.push(y,_,T)}this.setIndex(p),this.setAttribute("position",new mi(f,3)),this.setAttribute("normal",new mi(v,3)),this.setAttribute("uv",new mi(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Ua(e.width,e.height,e.widthSegments,e.heightSegments)}}function Zn(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];if(su(r))r.isRenderTargetTexture?(qe("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone();else if(Array.isArray(r))if(su(r[0])){const s=[];for(let a=0,o=r.length;a<o;a++)s[a]=r[a].clone();e[t][i]=s}else e[t][i]=r.slice();else e[t][i]=r}}return e}function Nt(n){const e={};for(let t=0;t<n.length;t++){const i=Zn(n[t]);for(const r in i)e[r]=i[r]}return e}function su(n){return n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)}function Cm(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function au(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Ze.workingColorSpace}const Lm={clone:Zn,merge:Nt};var Pm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Dm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Si extends Or{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Pm,this.fragmentShader=Dm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Zn(e.uniforms),this.uniformsGroups=Cm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const s=this.uniforms[r].value;s&&s.isTexture?t.uniforms[r]={type:"t",value:s.toJSON(e).uuid}:s&&s.isColor?t.uniforms[r]={type:"c",value:s.getHex()}:s&&s.isVector2?t.uniforms[r]={type:"v2",value:s.toArray()}:s&&s.isVector3?t.uniforms[r]={type:"v3",value:s.toArray()}:s&&s.isVector4?t.uniforms[r]={type:"v4",value:s.toArray()}:s&&s.isMatrix3?t.uniforms[r]={type:"m3",value:s.toArray()}:s&&s.isMatrix4?t.uniforms[r]={type:"m4",value:s.toArray()}:t.uniforms[r]={value:s}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(const i in e.uniforms){const r=e.uniforms[i];switch(this.uniforms[i]={},r.type){case"t":this.uniforms[i].value=t[r.value]||null;break;case"c":this.uniforms[i].value=new tt().setHex(r.value);break;case"v2":this.uniforms[i].value=new Je().fromArray(r.value);break;case"v3":this.uniforms[i].value=new te().fromArray(r.value);break;case"v4":this.uniforms[i].value=new st().fromArray(r.value);break;case"m3":this.uniforms[i].value=new je().fromArray(r.value);break;case"m4":this.uniforms[i].value=new vt().fromArray(r.value);break;default:this.uniforms[i].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(const i in e.extensions)this.extensions[i]=e.extensions[i];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}}class Jn extends Si{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Im extends Or{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Wf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class Nm extends Or{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const Ws=new te,Gs=new Bn,Ei=new te;class ou extends Ht{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new vt,this.projectionMatrix=new vt,this.projectionMatrixInverse=new vt,this.coordinateSystem=bi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Ws,Gs,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ws,Gs,Ei.set(1,1,1)).invert()}updateWorldMatrix(e,t,i=!1){super.updateWorldMatrix(e,t,i),this.matrixWorld.decompose(Ws,Gs,Ei),Ei.x===1&&Ei.y===1&&Ei.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Ws,Gs,Ei.set(1,1,1)).invert()}clone(){return new this.constructor().copy(this)}}const Qi=new te,lu=new Je,hu=new Je;class ni extends ou{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=Wo*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(Vo*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Wo*2*Math.atan(Math.tan(Vo*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z),Qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Qi.x,Qi.y).multiplyScalar(-e/Qi.z)}getViewSize(e,t){return this.getViewBounds(e,lu,hu),t.subVectors(hu,lu)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(Vo*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,h=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/h,r*=a.width/l,i*=a.height/h}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}class cu extends ou{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=h*this.view.offsetX,a=s+h*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const Qn=-90,er=1;class Um extends Ht{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new ni(Qn,er,e,t);r.layers=this.layers,this.add(r);const s=new ni(Qn,er,e,t);s.layers=this.layers,this.add(s);const a=new ni(Qn,er,e,t);a.layers=this.layers,this.add(a);const o=new ni(Qn,er,e,t);o.layers=this.layers,this.add(o);const l=new ni(Qn,er,e,t);l.layers=this.layers,this.add(l);const h=new ni(Qn,er,e,t);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(const h of t)this.remove(h);if(e===bi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ys)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const h of t)this.add(h),h.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,h,u]=this.children,c=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),f=e.xr.enabled;e.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1;let m=!1;e.isWebGLRenderer===!0?m=e.state.buffers.depth.getReversed():m=e.reversedDepthBuffer,e.setRenderTarget(i,0,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(i,1,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(i,2,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(i,3,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(i,4,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,h),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),m&&e.autoClear===!1&&e.clearDepth(),e.render(t,u),e.setRenderTarget(c,d,p),e.xr.enabled=f,i.texture.needsPMREMUpdate=!0}}class Om extends ni{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}}class Bp{static{Bp.prototype.isMatrix2=!0}constructor(e,t,i,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,i,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let i=0;i<4;i++)this.elements[i]=e[i+t];return this}set(e,t,i,r){const s=this.elements;return s[0]=e,s[2]=t,s[1]=i,s[3]=r,this}}function uu(n,e,t,i){const r=km(i);switch(t){case yc:return n*e;case wc:return n*e/r.components*r.byteLength;case so:return n*e/r.components*r.byteLength;case vn:return n*e*2/r.components*r.byteLength;case ao:return n*e*2/r.components*r.byteLength;case _c:return n*e*3/r.components*r.byteLength;case ei:return n*e*4/r.components*r.byteLength;case oo:return n*e*4/r.components*r.byteLength;case ds:case ps:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case fs:case ms:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case ho:case uo:return Math.max(n,16)*Math.max(e,8)/4;case lo:case co:return Math.max(n,8)*Math.max(e,8)/2;case po:case fo:case go:case vo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case mo:case gs:case xo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case yo:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case _o:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case wo:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Mo:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case bo:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case So:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Eo:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case To:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Ao:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Ro:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Co:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Lo:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Po:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Do:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Io:case No:case Uo:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Oo:case ko:return Math.ceil(n/4)*Math.ceil(e/4)*8;case vs:case Fo:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function km(n){switch(n){case Qt:case mc:return{byteLength:1,components:1};case Er:case gc:case Mi:return{byteLength:2,components:1};case no:case ro:return{byteLength:2,components:4};case wi:case io:case ci:return{byteLength:4,components:1};case vc:case xc:return{byteLength:4,components:3}}throw new Error(`THREE.TextureUtils: Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Wa}})),typeof window<"u"&&(window.__THREE__?qe("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Wa);function du(){let n=null,e=!1,t=null,i=null;function r(s,a){i=n.requestAnimationFrame(r),t(s,a)}return{start:function(){e!==!0&&t!==null&&n!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n!==null&&n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Fm(n){const e=new WeakMap;function t(o,l){const h=o.array,u=o.usage,c=h.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,h,u),o.onUploadCallback();let p;if(h instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&h instanceof Float16Array)p=n.HALF_FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=n.SHORT;else if(h instanceof Uint32Array)p=n.UNSIGNED_INT;else if(h instanceof Int32Array)p=n.INT;else if(h instanceof Int8Array)p=n.BYTE;else if(h instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:c}}function i(o,l,h){const u=l.array,c=l.updateRanges;if(n.bindBuffer(h,o),c.length===0)n.bufferSubData(h,0,u);else{c.sort((p,f)=>p.start-f.start);let d=0;for(let p=1;p<c.length;p++){const f=c[d],v=c[p];v.start<=f.start+f.count+1?f.count=Math.max(f.count,v.start+v.count-f.start):(++d,c[d]=v)}c.length=d+1;for(let p=0,f=c.length;p<f;p++){const v=c[p];n.bufferSubData(h,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const h=e.get(o);if(h===void 0)e.set(o,t(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(h.buffer,o,l),h.version=o.version}}return{get:r,remove:s,update:a}}var Bm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,zm=`#ifdef USE_ALPHAHASH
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
#endif`,Hm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Vm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Wm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,qm=`#ifdef USE_AOMAP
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
#endif`,jm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xm=`#ifdef USE_BATCHING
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
#endif`,$m=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ym=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Km=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Zm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jm=`#ifdef USE_IRIDESCENCE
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
#endif`,Qm=`#ifdef USE_BUMPMAP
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
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ig=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ng=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,rg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,sg=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,ag=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,og=`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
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
#endif`,lg=`#define PI 3.141592653589793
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
} // validated`,hg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,cg=`vec3 transformedNormal = objectNormal;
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
#endif`,ug=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,dg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,pg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,fg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,mg="gl_FragColor = linearToOutputTexel( gl_FragColor );",gg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,vg=`#ifdef USE_ENVMAP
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
#endif`,xg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
#endif`,yg=`#ifdef USE_ENVMAP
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
#endif`,_g=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wg=`#ifdef USE_ENVMAP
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
#endif`,Mg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Sg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Eg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Tg=`#ifdef USE_GRADIENTMAP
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
}`,Ag=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Rg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Lg=`uniform bool receiveShadow;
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
#include <lightprobes_pars_fragment>`,Pg=`#ifdef USE_ENVMAP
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
#endif`,Dg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Ng=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ug=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Og=`PhysicalMaterial material;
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
#endif`,kg=`uniform sampler2D dfgLUT;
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
}`,Fg=`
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
#endif`,Bg=`#if defined( RE_IndirectDiffuse )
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
#endif`,zg=`#if defined( RE_IndirectDiffuse )
	#if defined( LAMBERT ) || defined( PHONG )
		irradiance += iblIrradiance;
	#endif
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hg=`#ifdef USE_LIGHT_PROBES_GRID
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
#endif`,Vg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,qg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,jg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,$g=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yg=`#if defined( USE_POINTS_UV )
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
#endif`,Kg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Qg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,e0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,t0=`#ifdef USE_MORPHTARGETS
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
#endif`,i0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,n0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,r0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,s0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,a0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,o0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,l0=`#ifdef USE_NORMALMAP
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
#endif`,h0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,c0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,u0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,d0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,p0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,f0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,m0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,g0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,v0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,x0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,y0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,w0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,M0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,b0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,S0=`float getShadowMask() {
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
}`,E0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,T0=`#ifdef USE_SKINNING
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
#endif`,A0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,R0=`#ifdef USE_SKINNING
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
#endif`,C0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,L0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,P0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,D0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,I0=`#ifdef USE_TRANSMISSION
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
#endif`,N0=`#ifdef USE_TRANSMISSION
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
#endif`,U0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,O0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,k0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,F0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const B0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,z0=`uniform sampler2D t2D;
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
}`,H0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,V0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,W0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,G0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,q0=`#include <common>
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
}`,j0=`#if DEPTH_PACKING == 3200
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
}`,X0=`#define DISTANCE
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
}`,$0=`#define DISTANCE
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
}`,Y0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,K0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Z0=`uniform float scale;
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
}`,J0=`uniform vec3 diffuse;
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
}`,Q0=`#include <common>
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
}`,ev=`uniform vec3 diffuse;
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
}`,tv=`#define LAMBERT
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
}`,iv=`#define LAMBERT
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
}`,nv=`#define MATCAP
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
}`,rv=`#define MATCAP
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
}`,sv=`#define NORMAL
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
}`,av=`#define NORMAL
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
}`,ov=`#define PHONG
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
}`,lv=`#define PHONG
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
}`,hv=`#define STANDARD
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
}`,cv=`#define STANDARD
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
}`,uv=`#define TOON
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
}`,dv=`#define TOON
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
}`,pv=`uniform float size;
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
}`,fv=`uniform vec3 diffuse;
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
}`,mv=`#include <common>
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
}`,gv=`uniform vec3 color;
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
}`,vv=`uniform float rotation;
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
}`,xv=`uniform vec3 diffuse;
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
}`,$e={alphahash_fragment:Bm,alphahash_pars_fragment:zm,alphamap_fragment:Hm,alphamap_pars_fragment:Vm,alphatest_fragment:Wm,alphatest_pars_fragment:Gm,aomap_fragment:qm,aomap_pars_fragment:jm,batching_pars_vertex:Xm,batching_vertex:$m,begin_vertex:Ym,beginnormal_vertex:Km,bsdfs:Zm,iridescence_fragment:Jm,bumpmap_pars_fragment:Qm,clipping_planes_fragment:eg,clipping_planes_pars_fragment:tg,clipping_planes_pars_vertex:ig,clipping_planes_vertex:ng,color_fragment:rg,color_pars_fragment:sg,color_pars_vertex:ag,color_vertex:og,common:lg,cube_uv_reflection_fragment:hg,defaultnormal_vertex:cg,displacementmap_pars_vertex:ug,displacementmap_vertex:dg,emissivemap_fragment:pg,emissivemap_pars_fragment:fg,colorspace_fragment:mg,colorspace_pars_fragment:gg,envmap_fragment:vg,envmap_common_pars_fragment:xg,envmap_pars_fragment:yg,envmap_pars_vertex:_g,envmap_physical_pars_fragment:Pg,envmap_vertex:wg,fog_vertex:Mg,fog_pars_vertex:bg,fog_fragment:Sg,fog_pars_fragment:Eg,gradientmap_pars_fragment:Tg,lightmap_pars_fragment:Ag,lights_lambert_fragment:Rg,lights_lambert_pars_fragment:Cg,lights_pars_begin:Lg,lights_toon_fragment:Dg,lights_toon_pars_fragment:Ig,lights_phong_fragment:Ng,lights_phong_pars_fragment:Ug,lights_physical_fragment:Og,lights_physical_pars_fragment:kg,lights_fragment_begin:Fg,lights_fragment_maps:Bg,lights_fragment_end:zg,lightprobes_pars_fragment:Hg,logdepthbuf_fragment:Vg,logdepthbuf_pars_fragment:Wg,logdepthbuf_pars_vertex:Gg,logdepthbuf_vertex:qg,map_fragment:jg,map_pars_fragment:Xg,map_particle_fragment:$g,map_particle_pars_fragment:Yg,metalnessmap_fragment:Kg,metalnessmap_pars_fragment:Zg,morphinstance_vertex:Jg,morphcolor_vertex:Qg,morphnormal_vertex:e0,morphtarget_pars_vertex:t0,morphtarget_vertex:i0,normal_fragment_begin:n0,normal_fragment_maps:r0,normal_pars_fragment:s0,normal_pars_vertex:a0,normal_vertex:o0,normalmap_pars_fragment:l0,clearcoat_normal_fragment_begin:h0,clearcoat_normal_fragment_maps:c0,clearcoat_pars_fragment:u0,iridescence_pars_fragment:d0,opaque_fragment:p0,packing:f0,premultiplied_alpha_fragment:m0,project_vertex:g0,dithering_fragment:v0,dithering_pars_fragment:x0,roughnessmap_fragment:y0,roughnessmap_pars_fragment:_0,shadowmap_pars_fragment:w0,shadowmap_pars_vertex:M0,shadowmap_vertex:b0,shadowmask_pars_fragment:S0,skinbase_vertex:E0,skinning_pars_vertex:T0,skinning_vertex:A0,skinnormal_vertex:R0,specularmap_fragment:C0,specularmap_pars_fragment:L0,tonemapping_fragment:P0,tonemapping_pars_fragment:D0,transmission_fragment:I0,transmission_pars_fragment:N0,uv_pars_fragment:U0,uv_pars_vertex:O0,uv_vertex:k0,worldpos_vertex:F0,background_vert:B0,background_frag:z0,backgroundCube_vert:H0,backgroundCube_frag:V0,cube_vert:W0,cube_frag:G0,depth_vert:q0,depth_frag:j0,distance_vert:X0,distance_frag:$0,equirect_vert:Y0,equirect_frag:K0,linedashed_vert:Z0,linedashed_frag:J0,meshbasic_vert:Q0,meshbasic_frag:ev,meshlambert_vert:tv,meshlambert_frag:iv,meshmatcap_vert:nv,meshmatcap_frag:rv,meshnormal_vert:sv,meshnormal_frag:av,meshphong_vert:ov,meshphong_frag:lv,meshphysical_vert:hv,meshphysical_frag:cv,meshtoon_vert:uv,meshtoon_frag:dv,points_vert:pv,points_frag:fv,shadow_vert:mv,shadow_frag:gv,sprite_vert:vv,sprite_frag:xv},Se={common:{diffuse:{value:new tt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new je}},envmap:{envMap:{value:null},envMapRotation:{value:new je},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new je}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new je}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new je},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new je},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new je},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new je}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new je}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new je}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new tt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:null},probesMin:{value:new te},probesMax:{value:new te},probesResolution:{value:new te}},points:{diffuse:{value:new tt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0},uvTransform:{value:new je}},sprite:{diffuse:{value:new tt(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new je},alphaMap:{value:null},alphaMapTransform:{value:new je},alphaTest:{value:0}}},Ti={basic:{uniforms:Nt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.fog]),vertexShader:$e.meshbasic_vert,fragmentShader:$e.meshbasic_frag},lambert:{uniforms:Nt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new tt(0)},envMapIntensity:{value:1}}]),vertexShader:$e.meshlambert_vert,fragmentShader:$e.meshlambert_frag},phong:{uniforms:Nt([Se.common,Se.specularmap,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,Se.lights,{emissive:{value:new tt(0)},specular:{value:new tt(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:$e.meshphong_vert,fragmentShader:$e.meshphong_frag},standard:{uniforms:Nt([Se.common,Se.envmap,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.roughnessmap,Se.metalnessmap,Se.fog,Se.lights,{emissive:{value:new tt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag},toon:{uniforms:Nt([Se.common,Se.aomap,Se.lightmap,Se.emissivemap,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.gradientmap,Se.fog,Se.lights,{emissive:{value:new tt(0)}}]),vertexShader:$e.meshtoon_vert,fragmentShader:$e.meshtoon_frag},matcap:{uniforms:Nt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,Se.fog,{matcap:{value:null}}]),vertexShader:$e.meshmatcap_vert,fragmentShader:$e.meshmatcap_frag},points:{uniforms:Nt([Se.points,Se.fog]),vertexShader:$e.points_vert,fragmentShader:$e.points_frag},dashed:{uniforms:Nt([Se.common,Se.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$e.linedashed_vert,fragmentShader:$e.linedashed_frag},depth:{uniforms:Nt([Se.common,Se.displacementmap]),vertexShader:$e.depth_vert,fragmentShader:$e.depth_frag},normal:{uniforms:Nt([Se.common,Se.bumpmap,Se.normalmap,Se.displacementmap,{opacity:{value:1}}]),vertexShader:$e.meshnormal_vert,fragmentShader:$e.meshnormal_frag},sprite:{uniforms:Nt([Se.sprite,Se.fog]),vertexShader:$e.sprite_vert,fragmentShader:$e.sprite_frag},background:{uniforms:{uvTransform:{value:new je},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$e.background_vert,fragmentShader:$e.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new je}},vertexShader:$e.backgroundCube_vert,fragmentShader:$e.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$e.cube_vert,fragmentShader:$e.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$e.equirect_vert,fragmentShader:$e.equirect_frag},distance:{uniforms:Nt([Se.common,Se.displacementmap,{referencePosition:{value:new te},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$e.distance_vert,fragmentShader:$e.distance_frag},shadow:{uniforms:Nt([Se.lights,Se.fog,{color:{value:new tt(0)},opacity:{value:1}}]),vertexShader:$e.shadow_vert,fragmentShader:$e.shadow_frag}};Ti.physical={uniforms:Nt([Ti.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new je},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new je},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new je},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new je},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new je},sheen:{value:0},sheenColor:{value:new tt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new je},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new je},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new je},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new je},attenuationDistance:{value:0},attenuationColor:{value:new tt(0)},specularColor:{value:new tt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new je},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new je},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new je}}]),vertexShader:$e.meshphysical_vert,fragmentShader:$e.meshphysical_frag};const qs={r:0,b:0,g:0},yv=new vt,pu=new je;pu.set(-1,0,0,0,1,0,0,0,1);function _v(n,e,t,i,r,s){const a=new tt(0);let o=r===!0?0:1,l,h,u=null,c=0,d=null;function p(w){let S=w.isScene===!0?w.background:null;if(S&&S.isTexture){const y=w.backgroundBlurriness>0;S=e.get(S,y)}return S}function f(w){let S=!1;const y=p(w);y===null?m(a,o):y&&y.isColor&&(m(y,1),S=!0);const _=n.xr.getEnvironmentBlendMode();_==="additive"?t.buffers.color.setClear(0,0,0,1,s):_==="alpha-blend"&&t.buffers.color.setClear(0,0,0,0,s),(n.autoClear||S)&&(t.buffers.depth.setTest(!0),t.buffers.depth.setMask(!0),t.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function v(w,S){const y=p(S);y&&(y.isCubeTexture||y.mapping===cs)?(h===void 0&&(h=new zt(new ts(1,1,1),new Si({name:"BackgroundCubeMaterial",uniforms:Zn(Ti.backgroundCube.uniforms),vertexShader:Ti.backgroundCube.vertexShader,fragmentShader:Ti.backgroundCube.fragmentShader,side:kt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(_,T,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),h.material.uniforms.envMap.value=y,h.material.uniforms.backgroundBlurriness.value=S.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(yv.makeRotationFromEuler(S.backgroundRotation)).transpose(),y.isCubeTexture&&y.isRenderTargetTexture===!1&&h.material.uniforms.backgroundRotation.value.premultiply(pu),h.material.toneMapped=Ze.getTransfer(y.colorSpace)!==ot,(u!==y||c!==y.version||d!==n.toneMapping)&&(h.material.needsUpdate=!0,u=y,c=y.version,d=n.toneMapping),h.layers.enableAll(),w.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new zt(new Ua(2,2),new Si({name:"BackgroundMaterial",uniforms:Zn(Ti.background.uniforms),vertexShader:Ti.background.vertexShader,fragmentShader:Ti.background.fragmentShader,side:fn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=S.backgroundIntensity,l.material.toneMapped=Ze.getTransfer(y.colorSpace)!==ot,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||c!==y.version||d!==n.toneMapping)&&(l.material.needsUpdate=!0,u=y,c=y.version,d=n.toneMapping),l.layers.enableAll(),w.unshift(l,l.geometry,l.material,0,0,null))}function m(w,S){w.getRGB(qs,au(n)),t.buffers.color.setClear(qs.r,qs.g,qs.b,S,s)}function g(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,S=1){a.set(w),o=S,m(a,o)},getClearAlpha:function(){return o},setClearAlpha:function(w){o=w,m(a,o)},render:f,addToRenderList:v,dispose:g}}function wv(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null);let s=r,a=!1;function o(E,L,D,N,O){let F=!1;const B=c(E,N,D,L);s!==B&&(s=B,h(s.object)),F=p(E,N,D,O),F&&f(E,N,D,O),O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(F||a)&&(a=!1,y(E,L,D,N),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function l(){return n.createVertexArray()}function h(E){return n.bindVertexArray(E)}function u(E){return n.deleteVertexArray(E)}function c(E,L,D,N){const O=N.wireframe===!0;let F=i[L.id];F===void 0&&(F={},i[L.id]=F);const B=E.isInstancedMesh===!0?E.id:0;let Y=F[B];Y===void 0&&(Y={},F[B]=Y);let $=Y[D.id];$===void 0&&($={},Y[D.id]=$);let Q=$[O];return Q===void 0&&(Q=d(l()),$[O]=Q),Q}function d(E){const L=[],D=[],N=[];for(let O=0;O<t;O++)L[O]=0,D[O]=0,N[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:L,enabledAttributes:D,attributeDivisors:N,object:E,attributes:{},index:null}}function p(E,L,D,N){const O=s.attributes,F=L.attributes;let B=0;const Y=D.getAttributes();for(const $ in Y)if(Y[$].location>=0){const Q=O[$];let ae=F[$];if(ae===void 0&&($==="instanceMatrix"&&E.instanceMatrix&&(ae=E.instanceMatrix),$==="instanceColor"&&E.instanceColor&&(ae=E.instanceColor)),Q===void 0||Q.attribute!==ae||ae&&Q.data!==ae.data)return!0;B++}return s.attributesNum!==B||s.index!==N}function f(E,L,D,N){const O={},F=L.attributes;let B=0;const Y=D.getAttributes();for(const $ in Y)if(Y[$].location>=0){let Q=F[$];Q===void 0&&($==="instanceMatrix"&&E.instanceMatrix&&(Q=E.instanceMatrix),$==="instanceColor"&&E.instanceColor&&(Q=E.instanceColor));const ae={};ae.attribute=Q,Q&&Q.data&&(ae.data=Q.data),O[$]=ae,B++}s.attributes=O,s.attributesNum=B,s.index=N}function v(){const E=s.newAttributes;for(let L=0,D=E.length;L<D;L++)E[L]=0}function m(E){g(E,0)}function g(E,L){const D=s.newAttributes,N=s.enabledAttributes,O=s.attributeDivisors;D[E]=1,N[E]===0&&(n.enableVertexAttribArray(E),N[E]=1),O[E]!==L&&(n.vertexAttribDivisor(E,L),O[E]=L)}function w(){const E=s.newAttributes,L=s.enabledAttributes;for(let D=0,N=L.length;D<N;D++)L[D]!==E[D]&&(n.disableVertexAttribArray(D),L[D]=0)}function S(E,L,D,N,O,F,B){B===!0?n.vertexAttribIPointer(E,L,D,O,F):n.vertexAttribPointer(E,L,D,N,O,F)}function y(E,L,D,N){v();const O=N.attributes,F=D.getAttributes(),B=L.defaultAttributeValues;for(const Y in F){const $=F[Y];if($.location>=0){let Q=O[Y];if(Q===void 0&&(Y==="instanceMatrix"&&E.instanceMatrix&&(Q=E.instanceMatrix),Y==="instanceColor"&&E.instanceColor&&(Q=E.instanceColor)),Q!==void 0){const ae=Q.normalized,we=Q.itemSize,Me=e.get(Q);if(Me===void 0)continue;const Be=Me.buffer,He=Me.type,Xe=Me.bytesPerElement,re=He===n.INT||He===n.UNSIGNED_INT||Q.gpuType===io;if(Q.isInterleavedBufferAttribute){const ce=Q.data,Te=ce.stride,Ne=Q.offset;if(ce.isInstancedInterleavedBuffer){for(let Ee=0;Ee<$.locationSize;Ee++)g($.location+Ee,ce.meshPerAttribute);E.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=ce.meshPerAttribute*ce.count)}else for(let Ee=0;Ee<$.locationSize;Ee++)m($.location+Ee);n.bindBuffer(n.ARRAY_BUFFER,Be);for(let Ee=0;Ee<$.locationSize;Ee++)S($.location+Ee,we/$.locationSize,He,ae,Te*Xe,(Ne+we/$.locationSize*Ee)*Xe,re)}else{if(Q.isInstancedBufferAttribute){for(let ce=0;ce<$.locationSize;ce++)g($.location+ce,Q.meshPerAttribute);E.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let ce=0;ce<$.locationSize;ce++)m($.location+ce);n.bindBuffer(n.ARRAY_BUFFER,Be);for(let ce=0;ce<$.locationSize;ce++)S($.location+ce,we/$.locationSize,He,ae,we*Xe,we/$.locationSize*ce*Xe,re)}}else if(B!==void 0){const ae=B[Y];if(ae!==void 0)switch(ae.length){case 2:n.vertexAttrib2fv($.location,ae);break;case 3:n.vertexAttrib3fv($.location,ae);break;case 4:n.vertexAttrib4fv($.location,ae);break;default:n.vertexAttrib1fv($.location,ae)}}}}w()}function _(){A();for(const E in i){const L=i[E];for(const D in L){const N=L[D];for(const O in N){const F=N[O];for(const B in F)u(F[B].object),delete F[B];delete N[O]}}delete i[E]}}function T(E){if(i[E.id]===void 0)return;const L=i[E.id];for(const D in L){const N=L[D];for(const O in N){const F=N[O];for(const B in F)u(F[B].object),delete F[B];delete N[O]}}delete i[E.id]}function M(E){for(const L in i){const D=i[L];for(const N in D){const O=D[N];if(O[E.id]===void 0)continue;const F=O[E.id];for(const B in F)u(F[B].object),delete F[B];delete O[E.id]}}}function x(E){for(const L in i){const D=i[L],N=E.isInstancedMesh===!0?E.id:0,O=D[N];if(O!==void 0){for(const F in O){const B=O[F];for(const Y in B)u(B[Y].object),delete B[Y];delete O[F]}delete D[N],Object.keys(D).length===0&&delete i[L]}}}function A(){P(),a=!0,s!==r&&(s=r,h(s.object))}function P(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:A,resetDefaultState:P,dispose:_,releaseStatesOfGeometry:T,releaseStatesOfObject:x,releaseStatesOfProgram:M,initAttributes:v,enableAttribute:m,disableUnusedAttributes:w}}function Mv(n,e,t){let i;function r(l){i=l}function s(l,h){n.drawArrays(i,l,h),t.update(h,i,1)}function a(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),t.update(h,i,u))}function o(l,h,u){if(u===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let c=0;for(let d=0;d<u;d++)c+=h[d];t.update(c,i,1)}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o}function bv(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const M=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(M.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(M){return!(M!==ei&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(M){const x=M===Mi&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(M!==Qt&&M!==ci&&!x&&i.convert(M)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE))}function l(M){if(M==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";M="mediump"}return M==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=t.precision!==void 0?t.precision:"highp";const u=l(h);u!==h&&(qe("WebGLRenderer:",h,"not supported, using",u,"instead."),h=u);const c=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control");t.reversedDepthBuffer===!0&&d===!1&&qe("WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.");const p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),g=n.getParameter(n.MAX_VERTEX_ATTRIBS),w=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),S=n.getParameter(n.MAX_VARYING_VECTORS),y=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),_=n.getParameter(n.MAX_SAMPLES),T=n.getParameter(n.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:c,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:f,maxTextureSize:v,maxCubemapSize:m,maxAttributes:g,maxVertexUniforms:w,maxVaryings:S,maxFragmentUniforms:y,maxSamples:_,samples:T}}function Sv(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new Ji,o=new je,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(c,d){const p=c.length!==0||d||i!==0||r;return r=d,i=c.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(c,d){t=u(c,d,0)},this.setState=function(c,d,p){const f=c.clippingPlanes,v=c.clipIntersection,m=c.clipShadows,g=n.get(c);if(!r||f===null||f.length===0||s&&!m)s?u(null):h();else{const w=s?0:i,S=w*4;let y=g.clippingState||null;l.value=y,y=u(f,d,S,p);for(let _=0;_!==S;++_)y[_]=t[_];g.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=w}};function h(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(c,d,p,f){const v=c!==null?c.length:0;let m=null;if(v!==0){if(m=l.value,f!==!0||m===null){const g=p+v*4,w=d.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<g)&&(m=new Float32Array(g));for(let S=0,y=p;S!==v;++S,y+=4)a.copy(c[S]).applyMatrix4(w,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}const tr=4,Ev=6,Tv=20,Av=256,Br=new cu,fu=new tt;let pl=null,fl=0,ml=0,gl=!1;const Rv=new te,Sn=new te;class mu{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._sizeLods=[],this._lodMeshes=[],this._backgroundBox=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._blurMaterial=null,this._ggxMaterial=null}fromScene(e,t=0,i=.1,r=100,s={}){const{size:a=256,position:o=Rv}=s;pl=this._renderer.getRenderTarget(),fl=this._renderer.getActiveCubeFace(),ml=this._renderer.getActiveMipmapLevel(),gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(a);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,o),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xu(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vu(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._backgroundBox!==null&&(this._backgroundBox.geometry.dispose(),this._backgroundBox.material.dispose())}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodMeshes.length;e++)this._lodMeshes[e].geometry.dispose()}_cleanup(e){this._renderer.setRenderTarget(pl,fl,ml),this._renderer.xr.enabled=gl,e.scissorTest=!1,ir(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===mn||e.mapping===kn?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),pl=this._renderer.getRenderTarget(),fl=this._renderer.getActiveCubeFace(),ml=this._renderer.getActiveMipmapLevel(),gl=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Tt,minFilter:Tt,generateMipmaps:!1,type:Mi,format:ei,colorSpace:Ar,depthBuffer:!1},r=gu(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=gu(e,t,i);const{_lodMax:s}=this;({lodMeshes:this._lodMeshes,sizeLods:this._sizeLods}=Cv(s)),this._blurMaterial=Pv(s,e,t),this._ggxMaterial=Lv(s,e,t)}return r}_compileMaterial(e){const t=new zt(new Ot,e);this._renderer.compile(t,Br)}_sceneToCubeUV(e,t,i,r,s){const a=new ni(90,1,t,i),o=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,c=h.toneMapping;h.getClearColor(fu),h.toneMapping=_i,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null)),this._backgroundBox===null&&(this._backgroundBox=new zt(new ts,new qc({name:"PMREM.Background",side:kt,depthWrite:!1,depthTest:!1})));const d=this._backgroundBox,p=d.material;let f=!1;const v=e.background;v?v.isColor&&(p.color.copy(v),e.background=null,f=!0):(p.color.copy(fu),f=!0);for(let m=0;m<6;m++){const g=m%3;g===0?(a.up.set(0,o[m],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x+l[m],s.y,s.z)):g===1?(a.up.set(0,0,o[m]),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y+l[m],s.z)):(a.up.set(0,o[m],0),a.position.set(s.x,s.y,s.z),a.lookAt(s.x,s.y,s.z+l[m]));const w=this._cubeSize;ir(r,g*w,m>2?w:0,w,w),h.setRenderTarget(r),f&&h.render(d,a),h.render(e,a)}h.toneMapping=c,h.autoClear=u,e.background=v}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===mn||e.mapping===kn;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=xu()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vu());const s=r?this._cubemapMaterial:this._equirectMaterial,a=this._lodMeshes[0];a.material=s;const o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;ir(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,Br)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodMeshes.length;for(let s=1;s<r;s++)this._applyGGXFilter(e,s-1,s);t.autoClear=i}_applyGGXFilter(e,t,i){const r=this._renderer,s=this._pingPongRenderTarget,a=this._ggxMaterial,o=this._lodMeshes[i];o.material=a;const l=a.uniforms,h=i/(this._lodMeshes.length-1),u=t/(this._lodMeshes.length-1),c=Math.sqrt(h*h-u*u),d=h*1.25,p=c*d,{_lodMax:f}=this,v=this._sizeLods[i],m=3*v*(i>f-tr?i-f+tr:0),g=4*(this._cubeSize-v);l.envMap.value=e.texture,l.roughness.value=p,l.mipInt.value=f-t,ir(s,m,g,3*v,2*v),r.setRenderTarget(s),r.render(o,Br),l.envMap.value=s.texture,l.roughness.value=0,l.mipInt.value=f-i,ir(e,m,g,3*v,2*v),r.setRenderTarget(e),r.render(o,Br)}_blur(e,t,i,r){const s=this._pingPongRenderTarget,a=Math.min(r,Math.PI)/Math.SQRT2;this._blurPass(e,s,t,i,a),this._blurPass(s,e,i,i,a)}_blurPass(e,t,i,r,s){const a=this._renderer,o=this._blurMaterial,l=this._lodMeshes[r];l.material=o;const h=o.uniforms;h.envMap.value=e.texture,h.sigma.value=s,h.mipInt.value=this._lodMax-i;const u=this._sizeLods[r],c=3*u*(r>this._lodMax-tr?r-this._lodMax+tr:0),d=4*(this._cubeSize-u);ir(t,c,d,3*u,2*u),a.setRenderTarget(t),a.render(l,Br)}}function Cv(n){const e=[],t=[];let i=n;const r=n-tr+1+Ev;for(let s=0;s<r;s++){const a=Math.pow(2,i);e.push(a);const o=1/(a-2),l=-o,h=1+o,u=[l,l,h,l,h,h,l,l,h,h,l,h],c=6,d=6,p=3,f=new Float32Array(p*d*c),v=new Float32Array(p*d*c);for(let g=0;g<c;g++){const w=g%3*2/3-1,S=g>2?0:-1,y=[w,S,0,w+2/3,S,0,w+2/3,S+1,0,w,S,0,w+2/3,S+1,0,w,S+1,0];f.set(y,p*d*g);for(let _=0;_<d;_++){const T=u[_*2]*2-1,M=u[_*2+1]*2-1;g===0?Sn.set(1,M,T):g===1?Sn.set(-T,1,-M):g===2?Sn.set(-T,M,1):g===3?Sn.set(-1,M,-T):g===4?Sn.set(-T,-1,M):Sn.set(T,M,-1),Sn.toArray(v,(g*d+_)*p)}}const m=new Ot;m.setAttribute("position",new mt(f,p)),m.setAttribute("outputDirection",new mt(v,p)),t.push(new zt(m,null)),i>tr&&i--}return{lodMeshes:t,sizeLods:e}}function gu(n,e,t){const i=new ui(n,e,t);return i.texture.mapping=cs,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function ir(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Lv(n,e,t){return new Si({name:"PMREMGGXConvolution",defines:{GGX_SAMPLES:Av,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},roughness:{value:0},mipInt:{value:0}},vertexShader:js(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function Pv(n,e,t){return new Si({name:"SphericalGaussianBlur",defines:{SAMPLES:Tv,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},sigma:{value:0},mipInt:{value:0}},vertexShader:js(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function vu(){return new Si({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:js(),fragmentShader:`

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
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function xu(){return new Si({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:js(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Pi,depthTest:!1,depthWrite:!1})}function js(){return`

		precision mediump float;
		precision mediump int;

		attribute vec3 outputDirection;

		varying vec3 vOutputDirection;

		void main() {

			vOutputDirection = outputDirection;
			gl_Position = vec4( position, 1.0 );

		}
	`}class yu extends ui{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new iu(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ts(5,5,5),s=new Si({name:"CubemapFromEquirect",uniforms:Zn(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:kt,blending:Pi});s.uniforms.tEquirect.value=t;const a=new zt(r,s),o=t.minFilter;return t.minFilter===Ii&&(t.minFilter=Tt),new Um(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}function Dv(n){let e=new WeakMap,t=new WeakMap,i=null;function r(d,p=!1){return d==null?null:p?a(d):s(d)}function s(d){if(d&&d.isTexture){const p=d.mapping;if(p===Za||p===Ja)if(e.has(d)){const f=e.get(d).texture;return o(f,d.mapping)}else{const f=d.image;if(f&&f.height>0){const v=new yu(f.height);return v.fromEquirectangularTexture(n,d),e.set(d,v),d.addEventListener("dispose",h),o(v.texture,d.mapping)}else return null}}return d}function a(d){if(d&&d.isTexture){const p=d.mapping,f=p===Za||p===Ja,v=p===mn||p===kn;if(f||v){let m=t.get(d);const g=m!==void 0?m.texture.pmremVersion:0;if(d.isRenderTargetTexture&&d.pmremVersion!==g)return i===null&&(i=new mu(n)),m=f?i.fromEquirectangular(d,m):i.fromCubemap(d,m),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),m.texture;if(m!==void 0)return m.texture;{const w=d.image;return f&&w&&w.height>0||v&&w&&l(w)?(i===null&&(i=new mu(n)),m=f?i.fromEquirectangular(d):i.fromCubemap(d),m.texture.pmremVersion=d.pmremVersion,t.set(d,m),d.addEventListener("dispose",u),m.texture):null}}}return d}function o(d,p){return p===Za?d.mapping=mn:p===Ja&&(d.mapping=kn),d}function l(d){let p=0;const f=6;for(let v=0;v<f;v++)d[v]!==void 0&&p++;return p===f}function h(d){const p=d.target;p.removeEventListener("dispose",h);const f=e.get(p);f!==void 0&&(e.delete(p),f.dispose())}function u(d){const p=d.target;p.removeEventListener("dispose",u);const f=t.get(p);f!==void 0&&(t.delete(p),f.dispose())}function c(){e=new WeakMap,t=new WeakMap,i!==null&&(i.dispose(),i=null)}return{get:r,dispose:c}}function Iv(n){const e={};function t(i){if(e[i]!==void 0)return e[i];const r=n.getExtension(i);return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&Fn("WebGLRenderer: "+i+" extension not supported."),r}}}function Nv(n,e,t,i){const r={},s=new WeakMap;function a(c){const d=c.target;d.index!==null&&e.remove(d.index);for(const f in d.attributes)e.remove(d.attributes[f]);d.removeEventListener("dispose",a),delete r[d.id];const p=s.get(d);p&&(e.remove(p),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function o(c,d){return r[d.id]===!0||(d.addEventListener("dispose",a),r[d.id]=!0,t.memory.geometries++),d}function l(c){const d=c.attributes;for(const p in d)e.update(d[p],n.ARRAY_BUFFER)}function h(c){const d=[],p=c.index,f=c.attributes.position;let v=0;if(f===void 0)return;if(p!==null){const w=p.array;v=p.version;for(let S=0,y=w.length;S<y;S+=3){const _=w[S+0],T=w[S+1],M=w[S+2];d.push(_,T,T,M,M,_)}}else{const w=f.array;v=f.version;for(let S=0,y=w.length/3-1;S<y;S+=3){const _=S+0,T=S+1,M=S+2;d.push(_,T,T,M,M,_)}}const m=new(f.count>=65535?Wc:Vc)(d,1);m.version=v;const g=s.get(c);g&&e.remove(g),s.set(c,m)}function u(c){const d=s.get(c);if(d){const p=c.index;p!==null&&d.version<p.version&&h(c)}else h(c);return s.get(c)}return{get:o,update:l,getWireframeAttribute:u}}function Uv(n,e,t){let i;function r(c){i=c}let s,a;function o(c){s=c.type,a=c.bytesPerElement}function l(c,d){n.drawElements(i,d,s,c*a),t.update(d,i,1)}function h(c,d,p){p!==0&&(n.drawElementsInstanced(i,d,s,c*a,p),t.update(d,i,p))}function u(c,d,p){if(p===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,d,0,s,c,0,p);let f=0;for(let v=0;v<p;v++)f+=d[v];t.update(f,i,1)}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=u}function Ov(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:it("WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function kv(n,e,t){const i=new WeakMap,r=new st;function s(a,o,l){const h=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,c=u!==void 0?u.length:0;let d=i.get(o);if(d===void 0||d.count!==c){let p=function(){x.dispose(),i.delete(o),o.removeEventListener("dispose",p)};d!==void 0&&d.texture.dispose();const f=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],w=o.morphAttributes.normal||[],S=o.morphAttributes.color||[];let y=0;f===!0&&(y=1),v===!0&&(y=2),m===!0&&(y=3);let _=o.attributes.position.count*y,T=1;_>e.maxTextureSize&&(T=Math.ceil(_/e.maxTextureSize),_=e.maxTextureSize);const M=new Float32Array(_*T*4*c),x=new Pc(M,_,T,c);x.type=ci,x.needsUpdate=!0;const A=y*4;for(let P=0;P<c;P++){const E=g[P],L=w[P],D=S[P],N=_*T*4*P;for(let O=0;O<E.count;O++){const F=O*A;f===!0&&(r.fromBufferAttribute(E,O),M[N+F+0]=r.x,M[N+F+1]=r.y,M[N+F+2]=r.z,M[N+F+3]=0),v===!0&&(r.fromBufferAttribute(L,O),M[N+F+4]=r.x,M[N+F+5]=r.y,M[N+F+6]=r.z,M[N+F+7]=0),m===!0&&(r.fromBufferAttribute(D,O),M[N+F+8]=r.x,M[N+F+9]=r.y,M[N+F+10]=r.z,M[N+F+11]=D.itemSize===4?r.w:1)}}d={count:c,texture:x,size:new Je(_,T)},i.set(o,d),o.addEventListener("dispose",p)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let p=0;for(let v=0;v<h.length;v++)p+=h[v];const f=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",f),l.getUniforms().setValue(n,"morphTargetInfluences",h)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function Fv(n,e,t,i,r){let s=new WeakMap;function a(h){const u=r.render.frame,c=h.geometry,d=e.get(h,c);if(s.get(d)!==u&&(e.update(d),s.set(d,u)),h.isInstancedMesh&&(h.hasEventListener("dispose",l)===!1&&h.addEventListener("dispose",l),s.get(h)!==u&&(t.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&t.update(h.instanceColor,n.ARRAY_BUFFER),s.set(h,u))),h.isSkinnedMesh){const p=h.skeleton;s.get(p)!==u&&(p.update(),s.set(p,u))}return d}function o(){s=new WeakMap}function l(h){const u=h.target;u.removeEventListener("dispose",l),i.releaseStatesOfObject(u),t.remove(u.instanceMatrix),u.instanceColor!==null&&t.remove(u.instanceColor)}return{update:a,dispose:o}}const Bv={[oc]:"LINEAR_TONE_MAPPING",[lc]:"REINHARD_TONE_MAPPING",[hc]:"CINEON_TONE_MAPPING",[cc]:"ACES_FILMIC_TONE_MAPPING",[dc]:"AGX_TONE_MAPPING",[pc]:"NEUTRAL_TONE_MAPPING",[uc]:"CUSTOM_TONE_MAPPING"};function zv(n,e,t,i,r,s){const a=new ui(e,t,{type:n,depthBuffer:r,stencilBuffer:s,samples:i?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1});let o=null,l=null;const h=new Ot;h.setAttribute("position",new mi([-1,3,0,-1,-1,0,3,-1,0],3)),h.setAttribute("uv",new mi([0,2,0,0,2,0],2));const u=new Jn({uniforms:{tDiffuse:{value:null}},vertexShader:`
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
			}`,depthTest:!1,depthWrite:!1}),c=new zt(h,u),d=new cu(-1,1,1,-1,0,1);let p=null,f=null,v=!1,m,g=null,w=[],S=!1;this.setSize=function(y,_){a.setSize(y,_),o!==null&&o.setSize(y,_),l!==null&&l.setSize(y,_);for(let T=0;T<w.length;T++){const M=w[T];M.setSize&&M.setSize(y,_)}},this.setEffects=function(y){w=y,S=w.length>0&&w[0].isRenderPass===!0;const _=a.width,T=a.height;w.length>0&&o===null&&(o=new ui(_,T,{type:Mi,depthBuffer:!1,stencilBuffer:!1}),l=new ui(_,T,{type:Mi,depthBuffer:!1,stencilBuffer:!1}));for(let M=0;M<w.length;M++){const x=w[M];x.setSize&&x.setSize(_,T)}},this.begin=function(y,_){if(v||y.toneMapping===_i&&w.length===0)return!1;if(g=_,_!==null){const T=_.width,M=_.height;(a.width!==T||a.height!==M)&&this.setSize(T,M)}return S===!1&&y.setRenderTarget(a),m=y.toneMapping,y.toneMapping=_i,!0},this.hasRenderPass=function(){return S},this.end=function(y,_){y.toneMapping=m,v=!0;let T=a,M=o;for(let x=0;x<w.length;x++){const A=w[x];A.enabled!==!1&&(A.render(y,M,T,_),A.needsSwap!==!1&&(T=M,M=M===o?l:o))}if(p!==y.outputColorSpace||f!==y.toneMapping){p=y.outputColorSpace,f=y.toneMapping,u.defines={},Ze.getTransfer(p)===ot&&(u.defines.SRGB_TRANSFER="");const x=Bv[f];x&&(u.defines[x]=""),u.needsUpdate=!0}u.uniforms.tDiffuse.value=T.texture,y.setRenderTarget(g),y.render(c,d),g=null,v=!1},this.isCompositing=function(){return v},this.dispose=function(){a.dispose(),o!==null&&o.dispose(),l!==null&&l.dispose(),h.dispose(),u.dispose()}}const _u=new Dt,vl=new Fr(1,1),wu=new Pc,Mu=new hm,bu=new iu,Su=[],Eu=[],Tu=new Float32Array(16),Au=new Float32Array(9),Ru=new Float32Array(4);function nr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=Su[r];if(s===void 0&&(s=new Float32Array(r),Su[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Mt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function bt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Xs(n,e){let t=Eu[e];t===void 0&&(t=new Int32Array(e),Eu[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Hv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Vv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;n.uniform2fv(this.addr,e),bt(t,e)}}function Wv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Mt(t,e))return;n.uniform3fv(this.addr,e),bt(t,e)}}function Gv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;n.uniform4fv(this.addr,e),bt(t,e)}}function qv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),bt(t,e)}else{if(Mt(t,i))return;Ru.set(i),n.uniformMatrix2fv(this.addr,!1,Ru),bt(t,i)}}function jv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),bt(t,e)}else{if(Mt(t,i))return;Au.set(i),n.uniformMatrix3fv(this.addr,!1,Au),bt(t,i)}}function Xv(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Mt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),bt(t,e)}else{if(Mt(t,i))return;Tu.set(i),n.uniformMatrix4fv(this.addr,!1,Tu),bt(t,i)}}function $v(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Yv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;n.uniform2iv(this.addr,e),bt(t,e)}}function Kv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;n.uniform3iv(this.addr,e),bt(t,e)}}function Zv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;n.uniform4iv(this.addr,e),bt(t,e)}}function Jv(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Qv(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Mt(t,e))return;n.uniform2uiv(this.addr,e),bt(t,e)}}function ex(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Mt(t,e))return;n.uniform3uiv(this.addr,e),bt(t,e)}}function tx(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Mt(t,e))return;n.uniform4uiv(this.addr,e),bt(t,e)}}function ix(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(vl.compareFunction=t.isReversedDepthBuffer()?Ho:zo,s=vl):s=_u,t.setTexture2D(e||s,r)}function nx(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Mu,r)}function rx(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||bu,r)}function sx(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||wu,r)}function ax(n){switch(n){case 5126:return Hv;case 35664:return Vv;case 35665:return Wv;case 35666:return Gv;case 35674:return qv;case 35675:return jv;case 35676:return Xv;case 5124:case 35670:return $v;case 35667:case 35671:return Yv;case 35668:case 35672:return Kv;case 35669:case 35673:return Zv;case 5125:return Jv;case 36294:return Qv;case 36295:return ex;case 36296:return tx;case 35678:case 36198:case 36298:case 36306:case 35682:return ix;case 35679:case 36299:case 36307:return nx;case 35680:case 36300:case 36308:case 36293:return rx;case 36289:case 36303:case 36311:case 36292:return sx}}function ox(n,e){n.uniform1fv(this.addr,e)}function lx(n,e){const t=nr(e,this.size,2);n.uniform2fv(this.addr,t)}function hx(n,e){const t=nr(e,this.size,3);n.uniform3fv(this.addr,t)}function cx(n,e){const t=nr(e,this.size,4);n.uniform4fv(this.addr,t)}function ux(n,e){const t=nr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function dx(n,e){const t=nr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function px(n,e){const t=nr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function fx(n,e){n.uniform1iv(this.addr,e)}function mx(n,e){n.uniform2iv(this.addr,e)}function gx(n,e){n.uniform3iv(this.addr,e)}function vx(n,e){n.uniform4iv(this.addr,e)}function xx(n,e){n.uniform1uiv(this.addr,e)}function yx(n,e){n.uniform2uiv(this.addr,e)}function _x(n,e){n.uniform3uiv(this.addr,e)}function wx(n,e){n.uniform4uiv(this.addr,e)}function Mx(n,e,t){const i=this.cache,r=e.length,s=Xs(t,r);Mt(i,s)||(n.uniform1iv(this.addr,s),bt(i,s));let a;this.type===n.SAMPLER_2D_SHADOW?a=vl:a=_u;for(let o=0;o!==r;++o)t.setTexture2D(e[o]||a,s[o])}function bx(n,e,t){const i=this.cache,r=e.length,s=Xs(t,r);Mt(i,s)||(n.uniform1iv(this.addr,s),bt(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Mu,s[a])}function Sx(n,e,t){const i=this.cache,r=e.length,s=Xs(t,r);Mt(i,s)||(n.uniform1iv(this.addr,s),bt(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||bu,s[a])}function Ex(n,e,t){const i=this.cache,r=e.length,s=Xs(t,r);Mt(i,s)||(n.uniform1iv(this.addr,s),bt(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||wu,s[a])}function Tx(n){switch(n){case 5126:return ox;case 35664:return lx;case 35665:return hx;case 35666:return cx;case 35674:return ux;case 35675:return dx;case 35676:return px;case 5124:case 35670:return fx;case 35667:case 35671:return mx;case 35668:case 35672:return gx;case 35669:case 35673:return vx;case 5125:return xx;case 36294:return yx;case 36295:return _x;case 36296:return wx;case 35678:case 36198:case 36298:case 36306:case 35682:return Mx;case 35679:case 36299:case 36307:return bx;case 35680:case 36300:case 36308:case 36293:return Sx;case 36289:case 36303:case 36311:case 36292:return Ex}}class Ax{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=ax(t.type)}}class Rx{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Tx(t.type)}}class Cx{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const xl=/(\w+)(\])?(\[|\.)?/g;function Cu(n,e){n.seq.push(e),n.map[e.id]=e}function Lx(n,e,t){const i=n.name,r=i.length;for(xl.lastIndex=0;;){const s=xl.exec(i),a=xl.lastIndex;let o=s[1];const l=s[2]==="]",h=s[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===r){Cu(t,h===void 0?new Ax(o,n,e):new Rx(o,n,e));break}else{let u=t.map[o];u===void 0&&(u=new Cx(o),Cu(t,u)),t=u}}}class $s{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let a=0;a<i;++a){const o=e.getActiveUniform(t,a),l=e.getUniformLocation(t,o.name);Lx(o,l,this)}const r=[],s=[];for(const a of this.seq)a.type===e.SAMPLER_2D_SHADOW||a.type===e.SAMPLER_CUBE_SHADOW||a.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(a):s.push(a);r.length>0&&(this.seq=r.concat(s))}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function Lu(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const Px=37297;let Dx=0;function Ix(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const Pu=new je;function Nx(n){Ze._getMatrix(Pu,Ze.workingColorSpace,n);const e=`mat3( ${Pu.elements.map(t=>t.toFixed(4))} )`;switch(Ze.getTransfer(n)){case xs:return[e,"LinearTransferOETF"];case ot:return[e,"sRGBTransferOETF"];default:return qe("WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Du(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=(n.getShaderInfoLog(e)||"").trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Ix(n.getShaderSource(e),a)}else return r}function Ux(n,e){const t=Nx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}const Ox={[oc]:"Linear",[lc]:"Reinhard",[hc]:"Cineon",[cc]:"ACESFilmic",[dc]:"AgX",[pc]:"Neutral",[uc]:"Custom"};function kx(n,e){const t=Ox[e];return t===void 0?(qe("WebGLProgram: Unsupported toneMapping:",e),"vec3 "+n+"( vec3 color ) { return LinearToneMapping( color ); }"):"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const Ys=new te;function Fx(){Ze.getLuminanceCoefficients(Ys);const n=Ys.x.toFixed(4),e=Ys.y.toFixed(4),t=Ys.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bx(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(zr).join(`
`)}function zx(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function Hx(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function zr(n){return n!==""}function Iu(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_SUN_LIGHTS/g,e.numSunLights).replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,e.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Nu(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const Vx=/^[ \t]*#include +<([\w\d./]+)>/gm;function yl(n){return n.replace(Vx,Gx)}const Wx=new Map;function Gx(n,e){let t=$e[e];if(t===void 0){const i=Wx.get(e);if(i!==void 0)t=$e[i],qe('WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("THREE.WebGLProgram: Can not resolve #include <"+e+">")}return yl(t)}const qx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Uu(n){return n.replace(qx,jx)}function jx(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Ou(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}const Xx={[hs]:"SHADOWMAP_TYPE_PCF",[Mr]:"SHADOWMAP_TYPE_VSM"};function $x(n){return Xx[n.shadowMapType]||"SHADOWMAP_TYPE_BASIC"}const Yx={[mn]:"ENVMAP_TYPE_CUBE",[kn]:"ENVMAP_TYPE_CUBE",[cs]:"ENVMAP_TYPE_CUBE_UV"};function Kx(n){return n.envMap===!1?"ENVMAP_TYPE_CUBE":Yx[n.envMapMode]||"ENVMAP_TYPE_CUBE"}const Zx={[kn]:"ENVMAP_MODE_REFRACTION"};function Jx(n){return n.envMap===!1?"ENVMAP_MODE_REFLECTION":Zx[n.envMapMode]||"ENVMAP_MODE_REFLECTION"}const Qx={[ac]:"ENVMAP_BLENDING_MULTIPLY",[zf]:"ENVMAP_BLENDING_MIX",[Hf]:"ENVMAP_BLENDING_ADD"};function ey(n){return n.envMap===!1?"ENVMAP_BLENDING_NONE":Qx[n.combine]||"ENVMAP_BLENDING_NONE"}function ty(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function iy(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=$x(t),h=Kx(t),u=Jx(t),c=ey(t),d=ty(t),p=Bx(t),f=zx(s),v=r.createProgram();let m,g,w=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(zr).join(`
`),m.length>0&&(m+=`
`),g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f].filter(zr).join(`
`),g.length>0&&(g+=`
`)):(m=[Ou(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexNormals?"#define HAS_NORMAL":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(zr).join(`
`),g=[Ou(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,f,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+h:"",t.envMap?"#define "+u:"",t.envMap?"#define "+c:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.packedNormalMap?"#define USE_PACKED_NORMALMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.retroreflection?"#define USE_RETROREFLECTION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas||t.batchingColor?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.numLightProbeGrids>0?"#define USE_LIGHT_PROBES_GRID":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==_i?"#define TONE_MAPPING":"",t.toneMapping!==_i?$e.tonemapping_pars_fragment:"",t.toneMapping!==_i?kx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",$e.colorspace_pars_fragment,Ux("linearToOutputTexel",t.outputColorSpace),Fx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(zr).join(`
`)),a=yl(a),a=Iu(a,t),a=Nu(a,t),o=yl(o),o=Iu(o,t),o=Nu(o,t),a=Uu(a),o=Uu(o),t.isRawShaderMaterial!==!0&&(w=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,g=["#define varying in",t.glslVersion===xn?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xn?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+g);const S=w+m+a,y=w+g+o,_=Lu(r,r.VERTEX_SHADER,S),T=Lu(r,r.FRAGMENT_SHADER,y);r.attachShader(v,_),r.attachShader(v,T),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.hasPositionAttribute===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function M(E){if(n.debug.checkShaderErrors){const L=r.getProgramInfoLog(v)||"",D=r.getShaderInfoLog(_)||"",N=r.getShaderInfoLog(T)||"",O=L.trim(),F=D.trim(),B=N.trim();let Y=!0,$=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(Y=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,_,T);else{const Q=Du(r,_,"vertex"),ae=Du(r,T,"fragment");it("WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+O+`
`+Q+`
`+ae)}else O!==""?qe("WebGLProgram: Program Info Log:",O):(F===""||B==="")&&($=!1);$&&(E.diagnostics={runnable:Y,programLog:O,vertexShader:{log:F,prefix:m},fragmentShader:{log:B,prefix:g}})}r.deleteShader(_),r.deleteShader(T),x=new $s(r,v),A=Hx(r,v)}let x;this.getUniforms=function(){return x===void 0&&M(this),x};let A;this.getAttributes=function(){return A===void 0&&M(this),A};let P=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return P===!1&&(P=r.getProgramParameter(v,Px)),P},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Dx++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=_,this.fragmentShader=T,this}let ny=0;class ry{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,i){const r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(i)===!1&&(r.add(i),i.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new sy(e),t.set(e,i)),i}}class sy{constructor(e){this.id=ny++,this.code=e,this.usedTimes=0}}function ay(n){return n===vn||n===gs||n===vs}function oy(n,e,t,i,r,s){const a=new Nc,o=new ry,l=new Set,h=[],u=new Map,c=i.logarithmicDepthBuffer;let d=i.precision;const p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distance",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function f(x){return l.add(x),x===0?"uv":`uv${x}`}function v(x,A,P,E,L,D){const N=E.fog,O=L.geometry,F=x.isMeshStandardMaterial||x.isMeshLambertMaterial||x.isMeshPhongMaterial?E.environment:null,B=x.isMeshStandardMaterial||x.isMeshLambertMaterial&&!x.envMap||x.isMeshPhongMaterial&&!x.envMap,Y=e.get(x.envMap||F,B),$=Y&&Y.mapping===cs?Y.image.height:null,Q=p[x.type];x.precision!==null&&(d=i.getMaxPrecision(x.precision),d!==x.precision&&qe("WebGLProgram.getParameters:",x.precision,"not supported, using",d,"instead."));const ae=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,we=ae!==void 0?ae.length:0;let Me=0;O.morphAttributes.position!==void 0&&(Me=1),O.morphAttributes.normal!==void 0&&(Me=2),O.morphAttributes.color!==void 0&&(Me=3);let Be,He,Xe,re;if(Q){const wt=Ti[Q];Be=wt.vertexShader,He=wt.fragmentShader}else{Be=x.vertexShader,He=x.fragmentShader;const wt=o.getVertexShaderStage(x),at=o.getFragmentShaderStage(x);o.update(x,wt,at),Xe=wt.id,re=at.id}const ce=n.getRenderTarget(),Te=n.state.buffers.depth.getReversed(),Ne=L.isInstancedMesh===!0,Ee=L.isBatchedMesh===!0,ke=!!x.map,Qe=!!x.matcap,Pe=!!Y,Fe=!!x.aoMap,dt=!!x.lightMap,U=!!x.bumpMap&&x.wireframe===!1,G=!!x.normalMap,W=!!x.displacementMap,K=!!x.emissiveMap,le=!!x.metalnessMap,Z=!!x.roughnessMap,R=x.anisotropy>0,se=x.clearcoat>0,ie=x.dispersion>0,I=x.retroreflectivity>0,b=x.iridescence>0,k=x.sheen>0,H=x.transmission>0,z=R&&!!x.anisotropyMap,ue=se&&!!x.clearcoatMap,fe=se&&!!x.clearcoatNormalMap,V=se&&!!x.clearcoatRoughnessMap,he=b&&!!x.iridescenceMap,pe=b&&!!x.iridescenceThicknessMap,_e=k&&!!x.sheenColorMap,q=k&&!!x.sheenRoughnessMap,oe=!!x.specularMap,xe=!!x.specularColorMap,be=!!x.specularIntensityMap,Ve=H&&!!x.transmissionMap,X=H&&!!x.thicknessMap,de=!!x.gradientMap,ge=!!x.alphaMap,Re=x.alphaTest>0,De=!!x.alphaHash,me=!!x.extensions;let We=_i;x.toneMapped&&(ce===null||ce.isXRRenderTarget===!0)&&(We=n.toneMapping);const Ce={shaderID:Q,shaderType:x.type,shaderName:x.name,vertexShader:Be,fragmentShader:He,defines:x.defines,customVertexShaderID:Xe,customFragmentShaderID:re,isRawShaderMaterial:x.isRawShaderMaterial===!0,glslVersion:x.glslVersion,precision:d,batching:Ee,batchingColor:Ee&&L._colorsTexture!==null,instancing:Ne,instancingColor:Ne&&L.instanceColor!==null,instancingMorph:Ne&&L.morphTexture!==null,outputColorSpace:ce===null?n.outputColorSpace:ce.isXRRenderTarget===!0?ce.texture.colorSpace:Ze.workingColorSpace,alphaToCoverage:!!x.alphaToCoverage,map:ke,matcap:Qe,envMap:Pe,envMapMode:Pe&&Y.mapping,envMapCubeUVHeight:$,aoMap:Fe,lightMap:dt,bumpMap:U,normalMap:G,displacementMap:W,emissiveMap:K,normalMapObjectSpace:G&&x.normalMapType===Gf,normalMapTangentSpace:G&&x.normalMapType===Mc,packedNormalMap:G&&x.normalMapType===Mc&&ay(x.normalMap.format),metalnessMap:le,roughnessMap:Z,anisotropy:R,anisotropyMap:z,clearcoat:se,clearcoatMap:ue,clearcoatNormalMap:fe,clearcoatRoughnessMap:V,dispersion:ie,retroreflection:I,iridescence:b,iridescenceMap:he,iridescenceThicknessMap:pe,sheen:k,sheenColorMap:_e,sheenRoughnessMap:q,specularMap:oe,specularColorMap:xe,specularIntensityMap:be,transmission:H,transmissionMap:Ve,thicknessMap:X,gradientMap:de,opaque:x.transparent===!1&&x.blending===br&&x.alphaToCoverage===!1,alphaMap:ge,alphaTest:Re,alphaHash:De,combine:x.combine,mapUv:ke&&f(x.map.channel),aoMapUv:Fe&&f(x.aoMap.channel),lightMapUv:dt&&f(x.lightMap.channel),bumpMapUv:U&&f(x.bumpMap.channel),normalMapUv:G&&f(x.normalMap.channel),displacementMapUv:W&&f(x.displacementMap.channel),emissiveMapUv:K&&f(x.emissiveMap.channel),metalnessMapUv:le&&f(x.metalnessMap.channel),roughnessMapUv:Z&&f(x.roughnessMap.channel),anisotropyMapUv:z&&f(x.anisotropyMap.channel),clearcoatMapUv:ue&&f(x.clearcoatMap.channel),clearcoatNormalMapUv:fe&&f(x.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:V&&f(x.clearcoatRoughnessMap.channel),iridescenceMapUv:he&&f(x.iridescenceMap.channel),iridescenceThicknessMapUv:pe&&f(x.iridescenceThicknessMap.channel),sheenColorMapUv:_e&&f(x.sheenColorMap.channel),sheenRoughnessMapUv:q&&f(x.sheenRoughnessMap.channel),specularMapUv:oe&&f(x.specularMap.channel),specularColorMapUv:xe&&f(x.specularColorMap.channel),specularIntensityMapUv:be&&f(x.specularIntensityMap.channel),transmissionMapUv:Ve&&f(x.transmissionMap.channel),thicknessMapUv:X&&f(x.thicknessMap.channel),alphaMapUv:ge&&f(x.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&(G||R),vertexNormals:!!O.attributes.normal,vertexColors:x.vertexColors,vertexAlphas:x.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,pointsUvs:L.isPoints===!0&&!!O.attributes.uv&&(ke||ge),fog:!!N,useFog:x.fog===!0,fogExp2:!!N&&N.isFogExp2,flatShading:x.wireframe===!1&&(x.flatShading===!0||O.attributes.normal===void 0&&G===!1&&(x.isMeshLambertMaterial||x.isMeshPhongMaterial||x.isMeshStandardMaterial||x.isMeshPhysicalMaterial)),sizeAttenuation:x.sizeAttenuation===!0,logarithmicDepthBuffer:c,reversedDepthBuffer:Te,skinning:L.isSkinnedMesh===!0,hasPositionAttribute:O.attributes.position!==void 0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:we,morphTextureStride:Me,numSunLights:A.sun.length,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numSunLightShadows:A.sunShadowMap.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numLightProbeGrids:D.length,numClippingPlanes:s.numPlanes,numClipIntersection:s.numIntersection,dithering:x.dithering,shadowMapEnabled:n.shadowMap.enabled&&P.length>0,shadowMapType:n.shadowMap.type,toneMapping:We,decodeVideoTexture:ke&&x.map.isVideoTexture===!0&&Ze.getTransfer(x.map.colorSpace)===ot,decodeVideoTextureEmissive:K&&x.emissiveMap.isVideoTexture===!0&&Ze.getTransfer(x.emissiveMap.colorSpace)===ot,premultipliedAlpha:x.premultipliedAlpha,doubleSided:x.side===Ft,flipSided:x.side===kt,useDepthPacking:x.depthPacking>=0,depthPacking:x.depthPacking||0,index0AttributeName:x.index0AttributeName,extensionClipCullDistance:me&&x.extensions.clipCullDistance===!0&&t.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(me&&x.extensions.multiDraw===!0||Ee)&&t.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:t.has("KHR_parallel_shader_compile"),customProgramCacheKey:x.customProgramCacheKey()};return Ce.vertexUv1s=l.has(1),Ce.vertexUv2s=l.has(2),Ce.vertexUv3s=l.has(3),l.clear(),Ce}function m(x){const A=[];if(x.shaderID?A.push(x.shaderID):(A.push(x.customVertexShaderID),A.push(x.customFragmentShaderID)),x.defines!==void 0)for(const P in x.defines)A.push(P),A.push(x.defines[P]);return x.isRawShaderMaterial===!1&&(g(A,x),w(A,x),A.push(n.outputColorSpace)),A.push(x.customProgramCacheKey),A.join()}function g(x,A){x.push(A.precision),x.push(A.outputColorSpace),x.push(A.envMapMode),x.push(A.envMapCubeUVHeight),x.push(A.mapUv),x.push(A.alphaMapUv),x.push(A.lightMapUv),x.push(A.aoMapUv),x.push(A.bumpMapUv),x.push(A.normalMapUv),x.push(A.displacementMapUv),x.push(A.emissiveMapUv),x.push(A.metalnessMapUv),x.push(A.roughnessMapUv),x.push(A.anisotropyMapUv),x.push(A.clearcoatMapUv),x.push(A.clearcoatNormalMapUv),x.push(A.clearcoatRoughnessMapUv),x.push(A.iridescenceMapUv),x.push(A.iridescenceThicknessMapUv),x.push(A.sheenColorMapUv),x.push(A.sheenRoughnessMapUv),x.push(A.specularMapUv),x.push(A.specularColorMapUv),x.push(A.specularIntensityMapUv),x.push(A.transmissionMapUv),x.push(A.thicknessMapUv),x.push(A.combine),x.push(A.fogExp2),x.push(A.sizeAttenuation),x.push(A.morphTargetsCount),x.push(A.morphAttributeCount),x.push(A.numSunLights),x.push(A.numDirLights),x.push(A.numPointLights),x.push(A.numSpotLights),x.push(A.numSpotLightMaps),x.push(A.numHemiLights),x.push(A.numRectAreaLights),x.push(A.numSunLightShadows),x.push(A.numDirLightShadows),x.push(A.numPointLightShadows),x.push(A.numSpotLightShadows),x.push(A.numSpotLightShadowsWithMaps),x.push(A.numLightProbes),x.push(A.shadowMapType),x.push(A.toneMapping),x.push(A.numClippingPlanes),x.push(A.numClipIntersection),x.push(A.depthPacking)}function w(x,A){a.disableAll(),A.instancing&&a.enable(0),A.instancingColor&&a.enable(1),A.instancingMorph&&a.enable(2),A.matcap&&a.enable(3),A.envMap&&a.enable(4),A.normalMapObjectSpace&&a.enable(5),A.normalMapTangentSpace&&a.enable(6),A.clearcoat&&a.enable(7),A.iridescence&&a.enable(8),A.alphaTest&&a.enable(9),A.vertexColors&&a.enable(10),A.vertexAlphas&&a.enable(11),A.vertexUv1s&&a.enable(12),A.vertexUv2s&&a.enable(13),A.vertexUv3s&&a.enable(14),A.vertexTangents&&a.enable(15),A.anisotropy&&a.enable(16),A.alphaHash&&a.enable(17),A.batching&&a.enable(18),A.dispersion&&a.enable(19),A.retroreflection&&a.enable(24),A.batchingColor&&a.enable(20),A.gradientMap&&a.enable(21),A.packedNormalMap&&a.enable(22),A.vertexNormals&&a.enable(23),x.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.reversedDepthBuffer&&a.enable(4),A.skinning&&a.enable(5),A.morphTargets&&a.enable(6),A.morphNormals&&a.enable(7),A.morphColors&&a.enable(8),A.premultipliedAlpha&&a.enable(9),A.shadowMapEnabled&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),A.decodeVideoTextureEmissive&&a.enable(20),A.alphaToCoverage&&a.enable(21),A.numLightProbeGrids>0&&a.enable(22),A.hasPositionAttribute&&a.enable(23),x.push(a.mask)}function S(x){const A=p[x.type];let P;if(A){const E=Ti[A];P=Lm.clone(E.uniforms)}else P=x.uniforms;return P}function y(x,A){let P=u.get(A);return P!==void 0?++P.usedTimes:(P=new iy(n,A,x,r),h.push(P),u.set(A,P)),P}function _(x){if(--x.usedTimes===0){const A=h.indexOf(x);h[A]=h[h.length-1],h.pop(),u.delete(x.cacheKey),x.destroy()}}function T(x){o.remove(x)}function M(){o.dispose()}return{getParameters:v,getProgramCacheKey:m,getUniforms:S,acquireProgram:y,releaseProgram:_,releaseShaderCache:T,programs:h,dispose:M}}function ly(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function hy(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.materialVariant!==e.materialVariant?n.materialVariant-e.materialVariant:n.z!==e.z?n.z-e.z:n.id-e.id}function ku(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Fu(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(d){let p=0;return d.isInstancedMesh&&(p+=2),d.isSkinnedMesh&&(p+=1),p}function o(d,p,f,v,m,g){let w=n[e];return w===void 0?(w={id:d.id,object:d,geometry:p,material:f,materialVariant:a(d),groupOrder:v,renderOrder:d.renderOrder,z:m,group:g},n[e]=w):(w.id=d.id,w.object=d,w.geometry=p,w.material=f,w.materialVariant=a(d),w.groupOrder=v,w.renderOrder=d.renderOrder,w.z=m,w.group=g),e++,w}function l(d,p,f,v,m,g,w){w.reversedDepth===!0&&(m=-m);const S=o(d,p,f,v,m,g);f.transmission>0?i.push(S):f.transparent===!0?r.push(S):t.push(S)}function h(d,p,f,v,m,g){const w=o(d,p,f,v,m,g);f.transmission>0?i.unshift(w):f.transparent===!0?r.unshift(w):t.unshift(w)}function u(d,p){t.length>1&&t.sort(d||hy),i.length>1&&i.sort(p||ku),r.length>1&&r.sort(p||ku)}function c(){for(let d=e,p=n.length;d<p;d++){const f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:l,unshift:h,finish:c,sort:u}}function cy(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new Fu,n.set(i,[a])):r>=s.length?(a=new Fu,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function uy(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={direction:new te,color:new tt};break;case"SpotLight":t={position:new te,direction:new te,color:new tt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new te,color:new tt,distance:0,decay:0};break;case"HemisphereLight":t={direction:new te,skyColor:new tt,groundColor:new tt};break;case"RectAreaLight":t={color:new tt,position:new te,halfWidth:new te,halfHeight:new te};break}return n[e.id]=t,t}}}function dy(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"SunLight":case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let py=0;function fy(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function my(n){const e=new uy,t=dy(),i={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)i.probe.push(new te);const r=new te,s=new vt,a=new vt;function o(h){let u=0,c=0,d=0;for(let L=0;L<9;L++)i.probe[L].set(0,0,0);let p=0,f=0,v=0,m=0,g=0,w=0,S=0,y=0,_=0,T=0,M=0,x=0,A=0,P=0;h.sort(fy);for(let L=0,D=h.length;L<D;L++){const N=h[L],O=N.color,F=N.intensity,B=N.distance;let Y=null;if(N.shadow&&N.shadow.map&&(N.shadow.map.texture.format===vn?Y=N.shadow.map.texture:Y=N.shadow.map.depthTexture||N.shadow.map.texture),N.isAmbientLight)u+=O.r*F,c+=O.g*F,d+=O.b*F;else if(N.isLightProbe){for(let $=0;$<9;$++)i.probe[$].addScaledVector(N.sh.coefficients[$],F);P++}else if(N.isSunLight){const $=e.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const Q=N.shadow,ae=t.get(N);ae.shadowIntensity=Q.intensity,ae.shadowBias=Q.bias,ae.shadowNormalBias=Q.normalBias,ae.shadowRadius=Q.radius,ae.shadowMapSize.copy(Q.mapSize).multiply(Q.getFrameExtents()),i.sunShadow[f]=ae,i.sunShadowMap[f]=Y;const we=Q.getViewportCount();for(let Me=0;Me<we;Me++)i.sunShadowMatrix[v+Me]=Q.getMatrix(Me),i.sunShadowCascade[v+Me]=Q._cascadeData[Me];v+=we,f++}i.sun[p]=$,p++}else if(N.isDirectionalLight){const $=e.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),N.castShadow){const Q=N.shadow,ae=t.get(N);ae.shadowIntensity=Q.intensity,ae.shadowBias=Q.bias,ae.shadowNormalBias=Q.normalBias,ae.shadowRadius=Q.radius,ae.shadowMapSize=Q.mapSize,i.directionalShadow[m]=ae,i.directionalShadowMap[m]=Y,i.directionalShadowMatrix[m]=N.shadow.matrix,_++}i.directional[m]=$,m++}else if(N.isSpotLight){const $=e.get(N);$.position.setFromMatrixPosition(N.matrixWorld),$.color.copy(O).multiplyScalar(F),$.distance=B,$.coneCos=Math.cos(N.angle),$.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),$.decay=N.decay,i.spot[w]=$;const Q=N.shadow;if(N.map&&(i.spotLightMap[x]=N.map,x++,Q.updateMatrices(N),N.castShadow&&A++),i.spotLightMatrix[w]=Q.matrix,N.castShadow){const ae=t.get(N);ae.shadowIntensity=Q.intensity,ae.shadowBias=Q.bias,ae.shadowNormalBias=Q.normalBias,ae.shadowRadius=Q.radius,ae.shadowMapSize=Q.mapSize,i.spotShadow[w]=ae,i.spotShadowMap[w]=Y,M++}w++}else if(N.isRectAreaLight){const $=e.get(N);$.color.copy(O).multiplyScalar(F),$.halfWidth.set(N.width*.5,0,0),$.halfHeight.set(0,N.height*.5,0),i.rectArea[S]=$,S++}else if(N.isPointLight){const $=e.get(N);if($.color.copy(N.color).multiplyScalar(N.intensity),$.distance=N.distance,$.decay=N.decay,N.castShadow){const Q=N.shadow,ae=t.get(N);ae.shadowIntensity=Q.intensity,ae.shadowBias=Q.bias,ae.shadowNormalBias=Q.normalBias,ae.shadowRadius=Q.radius,ae.shadowMapSize=Q.mapSize,ae.shadowCameraNear=Q.camera.near,ae.shadowCameraFar=Q.camera.far,i.pointShadow[g]=ae,i.pointShadowMap[g]=Y,i.pointShadowMatrix[g]=N.shadow.matrix,T++}i.point[g]=$,g++}else if(N.isHemisphereLight){const $=e.get(N);$.skyColor.copy(N.color).multiplyScalar(F),$.groundColor.copy(N.groundColor).multiplyScalar(F),i.hemi[y]=$,y++}}S>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Se.LTC_FLOAT_1,i.rectAreaLTC2=Se.LTC_FLOAT_2):(i.rectAreaLTC1=Se.LTC_HALF_1,i.rectAreaLTC2=Se.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=c,i.ambient[2]=d;const E=i.hash;(E.sunLength!==p||E.directionalLength!==m||E.pointLength!==g||E.spotLength!==w||E.rectAreaLength!==S||E.hemiLength!==y||E.numSunShadows!==f||E.numDirectionalShadows!==_||E.numPointShadows!==T||E.numSpotShadows!==M||E.numSpotMaps!==x||E.numLightProbes!==P)&&(i.sun.length=p,i.directional.length=m,i.spot.length=w,i.rectArea.length=S,i.point.length=g,i.hemi.length=y,i.sunShadow.length=f,i.sunShadowMap.length=f,i.sunShadowMatrix.length=v,i.sunShadowCascade.length=v,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.directionalShadowMatrix.length=_,i.pointShadow.length=T,i.pointShadowMap.length=T,i.pointShadowMatrix.length=T,i.spotShadow.length=M,i.spotShadowMap.length=M,i.spotLightMatrix.length=M+x-A,i.spotLightMap.length=x,i.numSpotLightShadowsWithMaps=A,i.numLightProbes=P,E.sunLength=p,E.directionalLength=m,E.pointLength=g,E.spotLength=w,E.rectAreaLength=S,E.hemiLength=y,E.numSunShadows=f,E.numDirectionalShadows=_,E.numPointShadows=T,E.numSpotShadows=M,E.numSpotMaps=x,E.numLightProbes=P,i.version=py++)}function l(h,u){let c=0,d=0,p=0,f=0,v=0,m=0;const g=u.matrixWorldInverse;for(let w=0,S=h.length;w<S;w++){const y=h[w];if(y.isSunLight){const _=i.sun[c];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(g),c++}else if(y.isDirectionalLight){const _=i.directional[d];_.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(g),d++}else if(y.isSpotLight){const _=i.spot[f];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),_.direction.setFromMatrixPosition(y.matrixWorld),r.setFromMatrixPosition(y.target.matrixWorld),_.direction.sub(r),_.direction.transformDirection(g),f++}else if(y.isRectAreaLight){const _=i.rectArea[v];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),a.identity(),s.copy(y.matrixWorld),s.premultiply(g),a.extractRotation(s),_.halfWidth.set(y.width*.5,0,0),_.halfHeight.set(0,y.height*.5,0),_.halfWidth.applyMatrix4(a),_.halfHeight.applyMatrix4(a),v++}else if(y.isPointLight){const _=i.point[p];_.position.setFromMatrixPosition(y.matrixWorld),_.position.applyMatrix4(g),p++}else if(y.isHemisphereLight){const _=i.hemi[m];_.direction.setFromMatrixPosition(y.matrixWorld),_.direction.transformDirection(g),m++}}}return{setup:o,setupView:l,state:i}}function Bu(n){const e=new my(n),t=[],i=[],r=[];function s(d){c.camera=d,t.length=0,i.length=0,r.length=0}function a(d){t.push(d)}function o(d){i.push(d)}function l(d){r.push(d)}function h(){e.setup(t)}function u(d){e.setupView(t,d)}const c={lightsArray:t,shadowsArray:i,lightProbeGridArray:r,camera:null,lights:e,transmissionRenderTarget:{},textureUnits:0};return{init:s,state:c,setupLights:h,setupLightsView:u,pushLight:a,pushShadow:o,pushLightProbeGrid:l}}function gy(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Bu(n),e.set(r,[o])):s>=a.length?(o=new Bu(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}const vy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xy=`uniform sampler2D shadow_pass;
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
}`,yy=[new te(1,0,0),new te(-1,0,0),new te(0,1,0),new te(0,-1,0),new te(0,0,1),new te(0,0,-1)],_y=[new te(0,-1,0),new te(0,-1,0),new te(0,0,1),new te(0,0,-1),new te(0,-1,0),new te(0,-1,0)],zu=new vt,Hr=new te,_l=new te;function wy(n,e,t){let i=new Kc;const r=new Je,s=new Je,a=new st,o=new Im,l=new Nm,h={},u=t.maxTextureSize,c={[fn]:kt,[kt]:fn,[Ft]:Ft},d=new Si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:vy,fragmentShader:xy}),p=d.clone();p.defines.HORIZONTAL_PASS=1;const f=new Ot;f.setAttribute("position",new mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new zt(f,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hs;let g=this.type;this.render=function(T,M,x){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||T.length===0)return;this.type===Tf&&(qe("WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead."),this.type=hs);const A=n.getRenderTarget(),P=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),L=n.state;L.setBlending(Pi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);const D=g!==this.type;D&&M.traverse(function(N){N.material&&(Array.isArray(N.material)?N.material.forEach(O=>O.needsUpdate=!0):N.material.needsUpdate=!0)});for(let N=0,O=T.length;N<O;N++){const F=T[N],B=F.shadow;if(B===void 0){qe("WebGLShadowMap:",F,"has no shadow.");continue}if(B.autoUpdate===!1&&B.needsUpdate===!1)continue;r.copy(B.mapSize);const Y=B.getFrameExtents();r.multiply(Y),s.copy(B.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Y.x),r.x=s.x*Y.x,B.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Y.y),r.y=s.y*Y.y,B.mapSize.y=s.y));const $=n.state.buffers.depth.getReversed();if(B.camera._reversedDepth=$,B.map===null||D===!0){if(B.map!==null&&(B.map.depthTexture!==null&&(B.map.depthTexture.dispose(),B.map.depthTexture=null),B.map.dispose()),this.type===Mr){if(F.isPointLight){qe("WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.");continue}B.map=new ui(r.x,r.y,{format:vn,type:Mi,minFilter:Tt,magFilter:Tt,generateMipmaps:!1}),B.map.texture.name=F.name+".shadowMap",B.map.depthTexture=new Fr(r.x,r.y,ci),B.map.depthTexture.name=F.name+".shadowMapDepth",B.map.depthTexture.format=Ni,B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Et,B.map.depthTexture.magFilter=Et}else F.isPointLight?(B.map=new yu(r.x),B.map.depthTexture=new Rm(r.x,wi)):(B.map=new ui(r.x,r.y),B.map.depthTexture=new Fr(r.x,r.y,wi)),B.map.depthTexture.name=F.name+".shadowMap",B.map.depthTexture.format=Ni,this.type===hs?(B.map.depthTexture.compareFunction=$?Ho:zo,B.map.depthTexture.minFilter=Tt,B.map.depthTexture.magFilter=Tt):(B.map.depthTexture.compareFunction=null,B.map.depthTexture.minFilter=Et,B.map.depthTexture.magFilter=Et);B.camera.updateProjectionMatrix()}B.map.isWebGLCubeRenderTarget!==!0&&(B.map.width!==r.x||B.map.height!==r.y)&&B.map.setSize(r.x,r.y);const Q=B.map.isWebGLCubeRenderTarget?6:B.getViewportCount();F.isPointLight!==!0&&B.updateMatrices(F,x);for(let ae=0;ae<Q;ae++){const we=B.getCamera(ae);if(F.isPointLight){const Me=B.camera,Be=B.matrix,He=F.distance||Me.far;He!==Me.far&&(Me.far=He,Me.updateProjectionMatrix()),Hr.setFromMatrixPosition(F.matrixWorld),Me.position.copy(Hr),_l.copy(Me.position),_l.add(yy[ae]),Me.up.copy(_y[ae]),Me.lookAt(_l),Me.updateMatrixWorld(),Be.makeTranslation(-Hr.x,-Hr.y,-Hr.z),zu.multiplyMatrices(Me.projectionMatrix,Me.matrixWorldInverse),B._frustum.setFromProjectionMatrix(zu,Me.coordinateSystem,Me.reversedDepth)}if(B.map.isWebGLCubeRenderTarget)n.setRenderTarget(B.map,ae),n.clear();else{ae===0&&(n.setRenderTarget(B.map),n.clear());const Me=B.getViewport(ae);a.set(s.x*Me.x,s.y*Me.y,s.x*Me.z,s.y*Me.w),L.viewport(a)}i=B.getFrustum(ae),y(M,x,we,F,this.type)}B.isPointLightShadow!==!0&&this.type===Mr&&w(B,x),B.needsUpdate=!1}g=this.type,m.needsUpdate=!1,n.setRenderTarget(A,P,E)};function w(T,M){const x=e.update(v);d.defines.VSM_SAMPLES!==T.blurSamples&&(d.defines.VSM_SAMPLES=T.blurSamples,p.defines.VSM_SAMPLES=T.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),T.mapPass===null?T.mapPass=new ui(r.x,r.y,{format:vn,type:Mi}):(T.mapPass.width!==T.map.width||T.mapPass.height!==T.map.height)&&T.mapPass.setSize(T.map.width,T.map.height),d.uniforms.shadow_pass.value=T.map.depthTexture,d.uniforms.resolution.value.set(T.map.width,T.map.height),d.uniforms.radius.value=T.radius,n.setRenderTarget(T.mapPass),n.clear(),n.renderBufferDirect(M,null,x,d,v,null),p.uniforms.shadow_pass.value=T.mapPass.texture,p.uniforms.resolution.value.set(T.map.width,T.map.height),p.uniforms.radius.value=T.radius,n.setRenderTarget(T.map),n.clear(),n.renderBufferDirect(M,null,x,p,v,null)}function S(T,M,x,A){let P=null;const E=x.isPointLight===!0?T.customDistanceMaterial:T.customDepthMaterial;if(E!==void 0)P=E;else if(P=x.isPointLight===!0?l:o,n.localClippingEnabled&&M.clipShadows===!0&&Array.isArray(M.clippingPlanes)&&M.clippingPlanes.length!==0||M.displacementMap&&M.displacementScale!==0||M.alphaMap&&M.alphaTest>0||M.map&&M.alphaTest>0||M.alphaToCoverage===!0){const L=P.uuid,D=M.uuid;let N=h[L];N===void 0&&(N={},h[L]=N);let O=N[D];O===void 0&&(O=P.clone(),N[D]=O,M.addEventListener("dispose",_)),P=O}if(P.visible=M.visible,P.wireframe=M.wireframe,A===Mr?P.side=M.shadowSide!==null?M.shadowSide:M.side:P.side=M.shadowSide!==null?M.shadowSide:c[M.side],P.alphaMap=M.alphaMap,P.alphaTest=M.alphaToCoverage===!0?.5:M.alphaTest,P.map=M.map,P.clipShadows=M.clipShadows,P.clippingPlanes=M.clippingPlanes,P.clipIntersection=M.clipIntersection,P.displacementMap=M.displacementMap,P.displacementScale=M.displacementScale,P.displacementBias=M.displacementBias,P.wireframeLinewidth=M.wireframeLinewidth,P.linewidth=M.linewidth,x.isPointLight===!0&&P.isMeshDistanceMaterial===!0){const L=n.properties.get(P);L.light=x}return P}function y(T,M,x,A,P){if(T.visible===!1)return;if(T.layers.test(M.layers)&&(T.isMesh||T.isLine||T.isPoints)&&(T.castShadow||T.receiveShadow&&P===Mr)&&(!T.frustumCulled||T.intersectsFrustum(i))){T.modelViewMatrix.multiplyMatrices(x.matrixWorldInverse,T.matrixWorld);const L=e.update(T),D=T.material;if(Array.isArray(D)){const N=L.groups;for(let O=0,F=N.length;O<F;O++){const B=N[O],Y=D[B.materialIndex];if(Y&&Y.visible){const $=S(T,Y,A,P);T.onBeforeShadow(n,T,M,x,L,$,B),n.renderBufferDirect(x,null,L,$,T,B),T.onAfterShadow(n,T,M,x,L,$,B)}}}else if(D.visible){const N=S(T,D,A,P);T.onBeforeShadow(n,T,M,x,L,N,null),n.renderBufferDirect(x,null,L,N,T,null),T.onAfterShadow(n,T,M,x,L,N,null)}}const E=T.children;for(let L=0,D=E.length;L<D;L++)y(E[L],M,x,A,P)}function _(T){T.target.removeEventListener("dispose",_);for(const M in h){const x=h[M],A=T.target.uuid;A in x&&(x[A].dispose(),delete x[A])}}}function My(n,e){function t(){let X=!1;const de=new st;let ge=null;const Re=new st(0,0,0,0);return{setMask:function(De){ge!==De&&!X&&(n.colorMask(De,De,De,De),ge=De)},setLocked:function(De){X=De},setClear:function(De,me,We,Ce,wt){wt===!0&&(De*=Ce,me*=Ce,We*=Ce),de.set(De,me,We,Ce),Re.equals(de)===!1&&(n.clearColor(De,me,We,Ce),Re.copy(de))},reset:function(){X=!1,ge=null,Re.set(-1,0,0,0)}}}function i(){let X=!1,de=!1,ge=null,Re=null,De=null;return{setReversed:function(me){if(de!==me){const We=e.get("EXT_clip_control");me?We.clipControlEXT(We.LOWER_LEFT_EXT,We.ZERO_TO_ONE_EXT):We.clipControlEXT(We.LOWER_LEFT_EXT,We.NEGATIVE_ONE_TO_ONE_EXT),de=me;const Ce=De;De=null,this.setClear(Ce)}},getReversed:function(){return de},setTest:function(me){me?ce(n.DEPTH_TEST):Te(n.DEPTH_TEST)},setMask:function(me){ge!==me&&!X&&(n.depthMask(me),ge=me)},setFunc:function(me){if(de&&(me=im[me]),Re!==me){switch(me){case Ga:n.depthFunc(n.NEVER);break;case qa:n.depthFunc(n.ALWAYS);break;case ja:n.depthFunc(n.LESS);break;case Sr:n.depthFunc(n.LEQUAL);break;case Xa:n.depthFunc(n.EQUAL);break;case $a:n.depthFunc(n.GEQUAL);break;case Ya:n.depthFunc(n.GREATER);break;case Ka:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Re=me}},setLocked:function(me){X=me},setClear:function(me){De!==me&&(De=me,de&&(me=1-me),n.clearDepth(me))},reset:function(){X=!1,ge=null,Re=null,De=null,de=!1}}}function r(){let X=!1,de=null,ge=null,Re=null,De=null,me=null,We=null,Ce=null,wt=null;return{setTest:function(at){X||(at?ce(n.STENCIL_TEST):Te(n.STENCIL_TEST))},setMask:function(at){de!==at&&!X&&(n.stencilMask(at),de=at)},setFunc:function(at,li,xi){(ge!==at||Re!==li||De!==xi)&&(n.stencilFunc(at,li,xi),ge=at,Re=li,De=xi)},setOp:function(at,li,xi){(me!==at||We!==li||Ce!==xi)&&(n.stencilOp(at,li,xi),me=at,We=li,Ce=xi)},setLocked:function(at){X=at},setClear:function(at){wt!==at&&(n.clearStencil(at),wt=at)},reset:function(){X=!1,de=null,ge=null,Re=null,De=null,me=null,We=null,Ce=null,wt=null}}}const s=new t,a=new i,o=new r,l=new WeakMap,h=new WeakMap;let u={},c={},d={},p=new WeakMap,f=[],v=null,m=!1,g=null,w=null,S=null,y=null,_=null,T=null,M=null,x=new tt(0,0,0),A=0,P=!1,E=null,L=null,D=null,N=null,O=null;const F=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let B=!1,Y=0;const $=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(Y=parseFloat(/^WebGL (\d)/.exec($)[1]),B=Y>=1):$.indexOf("OpenGL ES")!==-1&&(Y=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),B=Y>=2);let Q=null,ae={};const we=n.getParameter(n.SCISSOR_BOX),Me=n.getParameter(n.VIEWPORT),Be=new st().fromArray(we),He=new st().fromArray(Me);function Xe(X,de,ge,Re){const De=new Uint8Array(4),me=n.createTexture();n.bindTexture(X,me),n.texParameteri(X,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(X,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let We=0;We<ge;We++)X===n.TEXTURE_3D||X===n.TEXTURE_2D_ARRAY?n.texImage3D(de,0,n.RGBA,1,1,Re,0,n.RGBA,n.UNSIGNED_BYTE,De):n.texImage2D(de+We,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,De);return me}const re={};re[n.TEXTURE_2D]=Xe(n.TEXTURE_2D,n.TEXTURE_2D,1),re[n.TEXTURE_CUBE_MAP]=Xe(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),re[n.TEXTURE_2D_ARRAY]=Xe(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),re[n.TEXTURE_3D]=Xe(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ce(n.DEPTH_TEST),a.setFunc(Sr),U(!1),G(Jh),ce(n.CULL_FACE),Fe(Pi);function ce(X){u[X]!==!0&&(n.enable(X),u[X]=!0)}function Te(X){u[X]!==!1&&(n.disable(X),u[X]=!1)}function Ne(X,de){return d[X]!==de?(n.bindFramebuffer(X,de),d[X]=de,X===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=de),X===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=de),!0):!1}function Ee(X,de){let ge=f,Re=!1;if(X){ge=p.get(de),ge===void 0&&(ge=[],p.set(de,ge));const De=X.textures;if(ge.length!==De.length||ge[0]!==n.COLOR_ATTACHMENT0){for(let me=0,We=De.length;me<We;me++)ge[me]=n.COLOR_ATTACHMENT0+me;ge.length=De.length,Re=!0}}else ge[0]!==n.BACK&&(ge[0]=n.BACK,Re=!0);Re&&n.drawBuffers(ge)}function ke(X){return v!==X?(n.useProgram(X),v=X,!0):!1}const Qe={[hi]:n.FUNC_ADD,[Af]:n.FUNC_SUBTRACT,[Rf]:n.FUNC_REVERSE_SUBTRACT};Qe[Cf]=n.MIN,Qe[Lf]=n.MAX;const Pe={[ic]:n.ZERO,[Zt]:n.ONE,[Pf]:n.SRC_COLOR,[rc]:n.SRC_ALPHA,[Uf]:n.SRC_ALPHA_SATURATE,[Nf]:n.DST_COLOR,[Df]:n.DST_ALPHA,[nc]:n.ONE_MINUS_SRC_COLOR,[Jt]:n.ONE_MINUS_SRC_ALPHA,[sc]:n.ONE_MINUS_DST_COLOR,[If]:n.ONE_MINUS_DST_ALPHA,[Of]:n.CONSTANT_COLOR,[kf]:n.ONE_MINUS_CONSTANT_COLOR,[Ff]:n.CONSTANT_ALPHA,[Bf]:n.ONE_MINUS_CONSTANT_ALPHA};function Fe(X,de,ge,Re,De,me,We,Ce,wt,at){if(X===Pi){m===!0&&(Te(n.BLEND),m=!1);return}if(m===!1&&(ce(n.BLEND),m=!0),X!==On){if(X!==g||at!==P){if((w!==hi||_!==hi)&&(n.blendEquation(n.FUNC_ADD),w=hi,_=hi),at)switch(X){case br:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qh:n.blendFunc(n.ONE,n.ONE);break;case ec:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case tc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:it("WebGLState: Invalid blending: ",X);break}else switch(X){case br:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Qh:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case ec:it("WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case tc:it("WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:it("WebGLState: Invalid blending: ",X);break}S=null,y=null,T=null,M=null,x.set(0,0,0),A=0,g=X,P=at}return}De=De||de,me=me||ge,We=We||Re,(de!==w||De!==_)&&(n.blendEquationSeparate(Qe[de],Qe[De]),w=de,_=De),(ge!==S||Re!==y||me!==T||We!==M)&&(n.blendFuncSeparate(Pe[ge],Pe[Re],Pe[me],Pe[We]),S=ge,y=Re,T=me,M=We),(Ce.equals(x)===!1||wt!==A)&&(n.blendColor(Ce.r,Ce.g,Ce.b,wt),x.copy(Ce),A=wt),g=X,P=!1}function dt(X,de){X.side===Ft?Te(n.CULL_FACE):ce(n.CULL_FACE);let ge=X.side===kt;de&&(ge=!ge),U(ge),X.blending===br&&X.transparent===!1?Fe(Pi):Fe(X.blending,X.blendEquation,X.blendSrc,X.blendDst,X.blendEquationAlpha,X.blendSrcAlpha,X.blendDstAlpha,X.blendColor,X.blendAlpha,X.premultipliedAlpha),a.setFunc(X.depthFunc),a.setTest(X.depthTest),a.setMask(X.depthWrite),s.setMask(X.colorWrite);const Re=X.stencilWrite;o.setTest(Re),Re&&(o.setMask(X.stencilWriteMask),o.setFunc(X.stencilFunc,X.stencilRef,X.stencilFuncMask),o.setOp(X.stencilFail,X.stencilZFail,X.stencilZPass)),K(X.polygonOffset,X.polygonOffsetFactor,X.polygonOffsetUnits),X.alphaToCoverage===!0?ce(n.SAMPLE_ALPHA_TO_COVERAGE):Te(n.SAMPLE_ALPHA_TO_COVERAGE)}function U(X){E!==X&&(X?n.frontFace(n.CW):n.frontFace(n.CCW),E=X)}function G(X){X!==Sf?(ce(n.CULL_FACE),X!==L&&(X===Jh?n.cullFace(n.BACK):X===Ef?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Te(n.CULL_FACE),L=X}function W(X){X!==D&&(B&&n.lineWidth(X),D=X)}function K(X,de,ge){X?(ce(n.POLYGON_OFFSET_FILL),(N!==de||O!==ge)&&(N=de,O=ge,a.getReversed()&&(de=-de),n.polygonOffset(de,ge))):Te(n.POLYGON_OFFSET_FILL)}function le(X){X?ce(n.SCISSOR_TEST):Te(n.SCISSOR_TEST)}function Z(X){X===void 0&&(X=n.TEXTURE0+F-1),Q!==X&&(n.activeTexture(X),Q=X)}function R(X,de,ge){ge===void 0&&(Q===null?ge=n.TEXTURE0+F-1:ge=Q);let Re=ae[ge];Re===void 0&&(Re={type:void 0,texture:void 0},ae[ge]=Re),(Re.type!==X||Re.texture!==de)&&(Q!==ge&&(n.activeTexture(ge),Q=ge),n.bindTexture(X,de||re[X]),Re.type=X,Re.texture=de)}function se(){const X=ae[Q];X!==void 0&&X.type!==void 0&&(n.bindTexture(X.type,null),X.type=void 0,X.texture=void 0)}function ie(){try{n.compressedTexImage2D(...arguments)}catch(X){it("WebGLState:",X)}}function I(){try{n.compressedTexImage3D(...arguments)}catch(X){it("WebGLState:",X)}}function b(){try{n.texSubImage2D(...arguments)}catch(X){it("WebGLState:",X)}}function k(){try{n.texSubImage3D(...arguments)}catch(X){it("WebGLState:",X)}}function H(){try{n.compressedTexSubImage2D(...arguments)}catch(X){it("WebGLState:",X)}}function z(){try{n.compressedTexSubImage3D(...arguments)}catch(X){it("WebGLState:",X)}}function ue(){try{n.texStorage2D(...arguments)}catch(X){it("WebGLState:",X)}}function fe(){try{n.texStorage3D(...arguments)}catch(X){it("WebGLState:",X)}}function V(){try{n.texImage2D(...arguments)}catch(X){it("WebGLState:",X)}}function he(){try{n.texImage3D(...arguments)}catch(X){it("WebGLState:",X)}}function pe(X){return c[X]!==void 0?c[X]:n.getParameter(X)}function _e(X,de){c[X]!==de&&(n.pixelStorei(X,de),c[X]=de)}function q(X){Be.equals(X)===!1&&(n.scissor(X.x,X.y,X.z,X.w),Be.copy(X))}function oe(X){He.equals(X)===!1&&(n.viewport(X.x,X.y,X.z,X.w),He.copy(X))}function xe(X,de){let ge=h.get(de);ge===void 0&&(ge=new WeakMap,h.set(de,ge));let Re=ge.get(X);Re===void 0&&(Re=n.getUniformBlockIndex(de,X.name),ge.set(X,Re))}function be(X,de){const ge=h.get(de).get(X);l.get(de)!==ge&&(n.uniformBlockBinding(de,ge,X.__bindingPointIndex),l.set(de,ge))}function Ve(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),n.pixelStorei(n.PACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_ALIGNMENT,4),n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,!1),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,n.BROWSER_DEFAULT_WEBGL),n.pixelStorei(n.PACK_ROW_LENGTH,0),n.pixelStorei(n.PACK_SKIP_PIXELS,0),n.pixelStorei(n.PACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_ROW_LENGTH,0),n.pixelStorei(n.UNPACK_IMAGE_HEIGHT,0),n.pixelStorei(n.UNPACK_SKIP_PIXELS,0),n.pixelStorei(n.UNPACK_SKIP_ROWS,0),n.pixelStorei(n.UNPACK_SKIP_IMAGES,0),u={},c={},Q=null,ae={},d={},p=new WeakMap,f=[],v=null,m=!1,g=null,w=null,S=null,y=null,_=null,T=null,M=null,x=new tt(0,0,0),A=0,P=!1,E=null,L=null,D=null,N=null,O=null,Be.set(0,0,n.canvas.width,n.canvas.height),He.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ce,disable:Te,bindFramebuffer:Ne,drawBuffers:Ee,useProgram:ke,setBlending:Fe,setMaterial:dt,setFlipSided:U,setCullFace:G,setLineWidth:W,setPolygonOffset:K,setScissorTest:le,activeTexture:Z,bindTexture:R,unbindTexture:se,compressedTexImage2D:ie,compressedTexImage3D:I,texImage2D:V,texImage3D:he,pixelStorei:_e,getParameter:pe,updateUBOMapping:xe,uniformBlockBinding:be,texStorage2D:ue,texStorage3D:fe,texSubImage2D:b,texSubImage3D:k,compressedTexSubImage2D:H,compressedTexSubImage3D:z,scissor:q,viewport:oe,reset:Ve}}function by(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Je,u=new WeakMap,c=new Set;let d;const p=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(I,b){return f?new OffscreenCanvas(I,b):_s("canvas")}function m(I,b,k){let H=1;const z=ie(I);if((z.width>k||z.height>k)&&(H=k/Math.max(z.width,z.height)),H<1)if(typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&I instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&I instanceof ImageBitmap||typeof VideoFrame<"u"&&I instanceof VideoFrame){const ue=Math.floor(H*z.width),fe=Math.floor(H*z.height);d===void 0&&(d=v(ue,fe));const V=b?v(ue,fe):d;return V.width=ue,V.height=fe,V.getContext("2d").drawImage(I,0,0,ue,fe),qe("WebGLRenderer: Texture has been resized from ("+z.width+"x"+z.height+") to ("+ue+"x"+fe+")."),V}else return"data"in I&&qe("WebGLRenderer: Image in DataTexture is too big ("+z.width+"x"+z.height+")."),I;return I}function g(I){return I.generateMipmaps}function w(I){n.generateMipmap(I)}function S(I){return I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:I.isWebGL3DRenderTarget?n.TEXTURE_3D:I.isWebGLArrayRenderTarget||I.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function y(I,b,k,H,z,ue=!1){if(I!==null){if(n[I]!==void 0)return n[I];qe("WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let fe;H&&(fe=e.get("EXT_texture_norm16"),fe||qe("WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension"));let V=b;if(b===n.RED&&(k===n.FLOAT&&(V=n.R32F),k===n.HALF_FLOAT&&(V=n.R16F),k===n.UNSIGNED_BYTE&&(V=n.R8),k===n.UNSIGNED_SHORT&&fe&&(V=fe.R16_EXT),k===n.SHORT&&fe&&(V=fe.R16_SNORM_EXT)),b===n.RED_INTEGER&&(k===n.UNSIGNED_BYTE&&(V=n.R8UI),k===n.UNSIGNED_SHORT&&(V=n.R16UI),k===n.UNSIGNED_INT&&(V=n.R32UI),k===n.BYTE&&(V=n.R8I),k===n.SHORT&&(V=n.R16I),k===n.INT&&(V=n.R32I)),b===n.RG&&(k===n.FLOAT&&(V=n.RG32F),k===n.HALF_FLOAT&&(V=n.RG16F),k===n.UNSIGNED_BYTE&&(V=n.RG8),k===n.UNSIGNED_SHORT&&fe&&(V=fe.RG16_EXT),k===n.SHORT&&fe&&(V=fe.RG16_SNORM_EXT)),b===n.RG_INTEGER&&(k===n.UNSIGNED_BYTE&&(V=n.RG8UI),k===n.UNSIGNED_SHORT&&(V=n.RG16UI),k===n.UNSIGNED_INT&&(V=n.RG32UI),k===n.BYTE&&(V=n.RG8I),k===n.SHORT&&(V=n.RG16I),k===n.INT&&(V=n.RG32I)),b===n.RGB_INTEGER&&(k===n.UNSIGNED_BYTE&&(V=n.RGB8UI),k===n.UNSIGNED_SHORT&&(V=n.RGB16UI),k===n.UNSIGNED_INT&&(V=n.RGB32UI),k===n.BYTE&&(V=n.RGB8I),k===n.SHORT&&(V=n.RGB16I),k===n.INT&&(V=n.RGB32I)),b===n.RGBA_INTEGER&&(k===n.UNSIGNED_BYTE&&(V=n.RGBA8UI),k===n.UNSIGNED_SHORT&&(V=n.RGBA16UI),k===n.UNSIGNED_INT&&(V=n.RGBA32UI),k===n.BYTE&&(V=n.RGBA8I),k===n.SHORT&&(V=n.RGBA16I),k===n.INT&&(V=n.RGBA32I)),b===n.RGB&&(k===n.UNSIGNED_SHORT&&fe&&(V=fe.RGB16_EXT),k===n.SHORT&&fe&&(V=fe.RGB16_SNORM_EXT),k===n.UNSIGNED_INT_5_9_9_9_REV&&(V=n.RGB9_E5),k===n.UNSIGNED_INT_10F_11F_11F_REV&&(V=n.R11F_G11F_B10F)),b===n.RGBA){const he=ue?xs:Ze.getTransfer(z);k===n.FLOAT&&(V=n.RGBA32F),k===n.HALF_FLOAT&&(V=n.RGBA16F),k===n.UNSIGNED_BYTE&&(V=he===ot?n.SRGB8_ALPHA8:n.RGBA8),k===n.UNSIGNED_SHORT&&fe&&(V=fe.RGBA16_EXT),k===n.SHORT&&fe&&(V=fe.RGBA16_SNORM_EXT),k===n.UNSIGNED_SHORT_4_4_4_4&&(V=n.RGBA4),k===n.UNSIGNED_SHORT_5_5_5_1&&(V=n.RGB5_A1)}return(V===n.R16F||V===n.R32F||V===n.RG16F||V===n.RG32F||V===n.RGBA16F||V===n.RGBA32F)&&e.get("EXT_color_buffer_float"),V}function _(I,b){let k;return I?b===null||b===wi||b===Tr?k=n.DEPTH24_STENCIL8:b===ci?k=n.DEPTH32F_STENCIL8:b===Er&&(k=n.DEPTH24_STENCIL8,qe("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):b===null||b===wi||b===Tr?k=n.DEPTH_COMPONENT24:b===ci?k=n.DEPTH_COMPONENT32F:b===Er&&(k=n.DEPTH_COMPONENT16),k}function T(I,b){return g(I)===!0||I.isFramebufferTexture&&I.minFilter!==Et&&I.minFilter!==Tt?Math.log2(Math.max(b.width,b.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?b.mipmaps.length:1}function M(I){const b=I.target;b.removeEventListener("dispose",M),A(b),b.isVideoTexture&&u.delete(b),b.isHTMLTexture&&c.delete(b)}function x(I){const b=I.target;b.removeEventListener("dispose",x),E(b)}function A(I){const b=i.get(I);if(b.__webglInit===void 0)return;const k=I.source,H=p.get(k);if(H){const z=H[b.__cacheKey];z.usedTimes--,z.usedTimes===0&&P(I),Object.keys(H).length===0&&p.delete(k)}i.remove(I)}function P(I){const b=i.get(I);n.deleteTexture(b.__webglTexture);const k=I.source,H=p.get(k);delete H[b.__cacheKey],a.memory.textures--}function E(I){const b=i.get(I);if(I.depthTexture&&(I.depthTexture.dispose(),i.remove(I.depthTexture)),I.isWebGLCubeRenderTarget)for(let H=0;H<6;H++){if(Array.isArray(b.__webglFramebuffer[H]))for(let z=0;z<b.__webglFramebuffer[H].length;z++)n.deleteFramebuffer(b.__webglFramebuffer[H][z]);else n.deleteFramebuffer(b.__webglFramebuffer[H]);b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer[H])}else{if(Array.isArray(b.__webglFramebuffer))for(let H=0;H<b.__webglFramebuffer.length;H++)n.deleteFramebuffer(b.__webglFramebuffer[H]);else n.deleteFramebuffer(b.__webglFramebuffer);if(b.__webglDepthbuffer&&n.deleteRenderbuffer(b.__webglDepthbuffer),b.__webglMultisampledFramebuffer&&n.deleteFramebuffer(b.__webglMultisampledFramebuffer),b.__webglColorRenderbuffer)for(let H=0;H<b.__webglColorRenderbuffer.length;H++)b.__webglColorRenderbuffer[H]&&n.deleteRenderbuffer(b.__webglColorRenderbuffer[H]);b.__webglDepthRenderbuffer&&n.deleteRenderbuffer(b.__webglDepthRenderbuffer)}const k=I.textures;for(let H=0,z=k.length;H<z;H++){const ue=i.get(k[H]);ue.__webglTexture&&(n.deleteTexture(ue.__webglTexture),a.memory.textures--),i.remove(k[H])}i.remove(I)}let L=0;function D(){L=0}function N(){return L}function O(I){L=I}function F(){const I=L;return I>=r.maxTextures&&qe("WebGLTextures: Trying to use "+(I+1)+" texture units while this GPU supports only "+r.maxTextures),L+=1,I}function B(I){const b=[];return b.push(I.wrapS),b.push(I.wrapT),b.push(I.wrapR||0),b.push(I.magFilter),b.push(I.minFilter),b.push(I.anisotropy),b.push(I.internalFormat),b.push(I.format),b.push(I.type),b.push(I.generateMipmaps),b.push(I.premultiplyAlpha),b.push(I.flipY),b.push(I.unpackAlignment),b.push(I.colorSpace),b.join()}function Y(I,b){const k=i.get(I);if(I.isVideoTexture&&R(I),I.isRenderTargetTexture===!1&&I.isExternalTexture!==!0&&I.version>0&&k.__version!==I.version){const H=I.image;if(H===null)qe("WebGLRenderer: Texture marked for update but no image data found.");else if(H.complete===!1)qe("WebGLRenderer: Texture marked for update but image is incomplete");else{Te(k,I,b);return}}else I.isExternalTexture&&(k.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,k.__webglTexture,n.TEXTURE0+b)}function $(I,b){const k=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&k.__version!==I.version){Te(k,I,b);return}else I.isExternalTexture&&(k.__webglTexture=I.sourceTexture?I.sourceTexture:null);t.bindTexture(n.TEXTURE_2D_ARRAY,k.__webglTexture,n.TEXTURE0+b)}function Q(I,b){const k=i.get(I);if(I.isRenderTargetTexture===!1&&I.version>0&&k.__version!==I.version){Te(k,I,b);return}t.bindTexture(n.TEXTURE_3D,k.__webglTexture,n.TEXTURE0+b)}function ae(I,b){const k=i.get(I);if(I.isCubeDepthTexture!==!0&&I.version>0&&k.__version!==I.version){Ne(k,I,b);return}t.bindTexture(n.TEXTURE_CUBE_MAP,k.__webglTexture,n.TEXTURE0+b)}const we={[Qa]:n.REPEAT,[Di]:n.CLAMP_TO_EDGE,[eo]:n.MIRRORED_REPEAT},Me={[Et]:n.NEAREST,[Vf]:n.NEAREST_MIPMAP_NEAREST,[us]:n.NEAREST_MIPMAP_LINEAR,[Tt]:n.LINEAR,[to]:n.LINEAR_MIPMAP_NEAREST,[Ii]:n.LINEAR_MIPMAP_LINEAR},Be={[jf]:n.NEVER,[Zf]:n.ALWAYS,[Xf]:n.LESS,[zo]:n.LEQUAL,[$f]:n.EQUAL,[Ho]:n.GEQUAL,[Yf]:n.GREATER,[Kf]:n.NOTEQUAL};function He(I,b){if(b.type===ci&&e.has("OES_texture_float_linear")===!1&&(b.magFilter===Tt||b.magFilter===to||b.magFilter===us||b.magFilter===Ii||b.minFilter===Tt||b.minFilter===to||b.minFilter===us||b.minFilter===Ii)&&qe("WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(I,n.TEXTURE_WRAP_S,we[b.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,we[b.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,we[b.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,Me[b.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,Me[b.minFilter]),b.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,Be[b.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(b.magFilter===Et||b.minFilter!==us&&b.minFilter!==Ii||b.type===ci&&e.has("OES_texture_float_linear")===!1)return;if(b.anisotropy>1||i.get(b).__currentAnisotropy){const k=e.get("EXT_texture_filter_anisotropic");n.texParameterf(I,k.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(b.anisotropy,r.getMaxAnisotropy())),i.get(b).__currentAnisotropy=b.anisotropy}}}function Xe(I,b){let k=!1;I.__webglInit===void 0&&(I.__webglInit=!0,b.addEventListener("dispose",M));const H=b.source;let z=p.get(H);z===void 0&&(z={},p.set(H,z));const ue=B(b);if(ue!==I.__cacheKey){z[ue]===void 0&&(z[ue]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,k=!0),z[ue].usedTimes++;const fe=z[I.__cacheKey];fe!==void 0&&(z[I.__cacheKey].usedTimes--,fe.usedTimes===0&&P(b)),I.__cacheKey=ue,I.__webglTexture=z[ue].texture}return k}function re(I,b,k){return Math.floor(Math.floor(I/k)/b)}function ce(I,b,k,H){const z=I.updateRanges;if(z.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,b.width,b.height,k,H,b.data);else{z.sort((pe,_e)=>pe.start-_e.start);let ue=0;for(let pe=1;pe<z.length;pe++){const _e=z[ue],q=z[pe],oe=_e.start+_e.count,xe=re(q.start,b.width,4),be=re(_e.start,b.width,4);q.start<=oe+1&&xe===be&&re(q.start+q.count-1,b.width,4)===xe?_e.count=Math.max(_e.count,q.start+q.count-_e.start):(++ue,z[ue]=q)}z.length=ue+1;const fe=t.getParameter(n.UNPACK_ROW_LENGTH),V=t.getParameter(n.UNPACK_SKIP_PIXELS),he=t.getParameter(n.UNPACK_SKIP_ROWS);t.pixelStorei(n.UNPACK_ROW_LENGTH,b.width);for(let pe=0,_e=z.length;pe<_e;pe++){const q=z[pe],oe=Math.floor(q.start/4),xe=Math.ceil(q.count/4),be=oe%b.width,Ve=Math.floor(oe/b.width),X=xe;t.pixelStorei(n.UNPACK_SKIP_PIXELS,be),t.pixelStorei(n.UNPACK_SKIP_ROWS,Ve),t.texSubImage2D(n.TEXTURE_2D,0,be,Ve,X,1,k,H,b.data)}I.clearUpdateRanges(),t.pixelStorei(n.UNPACK_ROW_LENGTH,fe),t.pixelStorei(n.UNPACK_SKIP_PIXELS,V),t.pixelStorei(n.UNPACK_SKIP_ROWS,he)}}function Te(I,b,k){let H=n.TEXTURE_2D;(b.isDataArrayTexture||b.isCompressedArrayTexture)&&(H=n.TEXTURE_2D_ARRAY),b.isData3DTexture&&(H=n.TEXTURE_3D);const z=Xe(I,b),ue=b.source;t.bindTexture(H,I.__webglTexture,n.TEXTURE0+k);const fe=i.get(ue);if(ue.version!==fe.__version||z===!0){if(t.activeTexture(n.TEXTURE0+k),!(typeof ImageBitmap<"u"&&b.image instanceof ImageBitmap)){const de=Ze.getPrimaries(Ze.workingColorSpace),ge=b.colorSpace===Xi?null:Ze.getPrimaries(b.colorSpace),Re=b.colorSpace===Xi||de===ge?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re)}t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment);let V=m(b.image,!1,r.maxTextureSize);V=se(b,V);const he=s.convert(b.format,b.colorSpace),pe=s.convert(b.type);let _e=y(b.internalFormat,he,pe,b.normalized,b.colorSpace,b.isVideoTexture);He(H,b);let q;const oe=b.mipmaps,xe=b.isVideoTexture!==!0,be=fe.__version===void 0||z===!0,Ve=ue.dataReady,X=T(b,V);if(b.isDepthTexture)_e=_(b.format===gn,b.type),be&&(xe?t.texStorage2D(n.TEXTURE_2D,1,_e,V.width,V.height):t.texImage2D(n.TEXTURE_2D,0,_e,V.width,V.height,0,he,pe,null));else if(b.isDataTexture)if(oe.length>0){xe&&be&&t.texStorage2D(n.TEXTURE_2D,X,_e,oe[0].width,oe[0].height);for(let de=0,ge=oe.length;de<ge;de++)q=oe[de],xe?Ve&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,q.width,q.height,he,pe,q.data):t.texImage2D(n.TEXTURE_2D,de,_e,q.width,q.height,0,he,pe,q.data);b.generateMipmaps=!1}else xe?(be&&t.texStorage2D(n.TEXTURE_2D,X,_e,V.width,V.height),Ve&&ce(b,V,he,pe)):t.texImage2D(n.TEXTURE_2D,0,_e,V.width,V.height,0,he,pe,V.data);else if(b.isCompressedTexture)if(b.isCompressedArrayTexture){xe&&be&&t.texStorage3D(n.TEXTURE_2D_ARRAY,X,_e,oe[0].width,oe[0].height,V.depth);for(let de=0,ge=oe.length;de<ge;de++)if(q=oe[de],b.format!==ei)if(he!==null)if(xe){if(Ve)if(b.layerUpdates.size>0){const Re=uu(q.width,q.height,b.format,b.type);for(const De of b.layerUpdates){const me=q.data.subarray(De*Re/q.data.BYTES_PER_ELEMENT,(De+1)*Re/q.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,De,q.width,q.height,1,he,me)}}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,q.width,q.height,V.depth,he,q.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,de,_e,q.width,q.height,V.depth,0,q.data,0,0);else qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else xe?Ve&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,de,0,0,0,q.width,q.height,V.depth,he,pe,q.data):t.texImage3D(n.TEXTURE_2D_ARRAY,de,_e,q.width,q.height,V.depth,0,he,pe,q.data);b.layerUpdates.size>0&&b.clearLayerUpdates()}else{xe&&be&&t.texStorage2D(n.TEXTURE_2D,X,_e,oe[0].width,oe[0].height);for(let de=0,ge=oe.length;de<ge;de++)q=oe[de],b.format!==ei?he!==null?xe?Ve&&t.compressedTexSubImage2D(n.TEXTURE_2D,de,0,0,q.width,q.height,he,q.data):t.compressedTexImage2D(n.TEXTURE_2D,de,_e,q.width,q.height,0,q.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?Ve&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,q.width,q.height,he,pe,q.data):t.texImage2D(n.TEXTURE_2D,de,_e,q.width,q.height,0,he,pe,q.data)}else if(b.isDataArrayTexture)if(xe){if(be&&t.texStorage3D(n.TEXTURE_2D_ARRAY,X,_e,V.width,V.height,V.depth),Ve)if(b.layerUpdates.size>0){const de=uu(V.width,V.height,b.format,b.type);for(const ge of b.layerUpdates){const Re=V.data.subarray(ge*de/V.data.BYTES_PER_ELEMENT,(ge+1)*de/V.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ge,V.width,V.height,1,he,pe,Re)}b.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,V.width,V.height,V.depth,he,pe,V.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,_e,V.width,V.height,V.depth,0,he,pe,V.data);else if(b.isData3DTexture)xe?(be&&t.texStorage3D(n.TEXTURE_3D,X,_e,V.width,V.height,V.depth),Ve&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,V.width,V.height,V.depth,he,pe,V.data)):t.texImage3D(n.TEXTURE_3D,0,_e,V.width,V.height,V.depth,0,he,pe,V.data);else if(b.isFramebufferTexture){if(be)if(xe)t.texStorage2D(n.TEXTURE_2D,X,_e,V.width,V.height);else{let de=V.width,ge=V.height;for(let Re=0;Re<X;Re++)t.texImage2D(n.TEXTURE_2D,Re,_e,de,ge,0,he,pe,null),de>>=1,ge>>=1}}else if(b.isHTMLTexture){if("texElementImage2D"in n){const de=n.canvas;if(de.hasAttribute("layoutsubtree")||de.setAttribute("layoutsubtree","true"),V.parentNode!==de){de.appendChild(V),c.add(b),de.onpaint=ge=>{const Re=ge.changedElements;for(const De of c)Re.includes(De.image)&&(De.needsUpdate=!0)},de.requestPaint();return}if(n.texElementImage2D.length===3)n.texElementImage2D(n.TEXTURE_2D,n.RGBA8,V);else{const ge=n.RGBA,Re=n.RGBA,De=n.UNSIGNED_BYTE;n.texElementImage2D(n.TEXTURE_2D,0,ge,Re,De,V)}n.texParameteri(n.TEXTURE_2D,n.TEXTURE_MIN_FILTER,n.LINEAR),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(n.TEXTURE_2D,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE)}}else if(oe.length>0){if(xe&&be){const de=ie(oe[0]);t.texStorage2D(n.TEXTURE_2D,X,_e,de.width,de.height)}for(let de=0,ge=oe.length;de<ge;de++)q=oe[de],xe?Ve&&t.texSubImage2D(n.TEXTURE_2D,de,0,0,he,pe,q):t.texImage2D(n.TEXTURE_2D,de,_e,he,pe,q);b.generateMipmaps=!1}else if(xe){if(be){const de=ie(V);t.texStorage2D(n.TEXTURE_2D,X,_e,de.width,de.height)}Ve&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,he,pe,V)}else t.texImage2D(n.TEXTURE_2D,0,_e,he,pe,V);g(b)&&w(H),fe.__version=ue.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function Ne(I,b,k){if(b.image.length!==6)return;const H=Xe(I,b),z=b.source;t.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+k);const ue=i.get(z);if(z.version!==ue.__version||H===!0){t.activeTexture(n.TEXTURE0+k);const fe=Ze.getPrimaries(Ze.workingColorSpace),V=b.colorSpace===Xi?null:Ze.getPrimaries(b.colorSpace),he=b.colorSpace===Xi||fe===V?n.NONE:n.BROWSER_DEFAULT_WEBGL;t.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,b.flipY),t.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,b.premultiplyAlpha),t.pixelStorei(n.UNPACK_ALIGNMENT,b.unpackAlignment),t.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,he);const pe=b.isCompressedTexture||b.image[0].isCompressedTexture,_e=b.image[0]&&b.image[0].isDataTexture,q=[];for(let me=0;me<6;me++)!pe&&!_e?q[me]=m(b.image[me],!0,r.maxCubemapSize):q[me]=_e?b.image[me].image:b.image[me],q[me]=se(b,q[me]);const oe=q[0],xe=s.convert(b.format,b.colorSpace),be=s.convert(b.type),Ve=y(b.internalFormat,xe,be,b.normalized,b.colorSpace),X=b.isVideoTexture!==!0,de=ue.__version===void 0||H===!0,ge=z.dataReady;let Re=T(b,oe);He(n.TEXTURE_CUBE_MAP,b);let De;if(pe){X&&de&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Re,Ve,oe.width,oe.height);for(let me=0;me<6;me++){De=q[me].mipmaps;for(let We=0;We<De.length;We++){const Ce=De[We];b.format!==ei?xe!==null?X?ge&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,We,0,0,Ce.width,Ce.height,xe,Ce.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,We,Ve,Ce.width,Ce.height,0,Ce.data):qe("WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):X?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,We,0,0,Ce.width,Ce.height,xe,be,Ce.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,We,Ve,Ce.width,Ce.height,0,xe,be,Ce.data)}}}else{if(De=b.mipmaps,X&&de){De.length>0&&Re++;const me=ie(q[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Re,Ve,me.width,me.height)}for(let me=0;me<6;me++)if(_e){X?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,q[me].width,q[me].height,xe,be,q[me].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,Ve,q[me].width,q[me].height,0,xe,be,q[me].data);for(let We=0;We<De.length;We++){const Ce=De[We].image[me].image;X?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,We+1,0,0,Ce.width,Ce.height,xe,be,Ce.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,We+1,Ve,Ce.width,Ce.height,0,xe,be,Ce.data)}}else{X?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,0,0,xe,be,q[me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0,Ve,xe,be,q[me]);for(let We=0;We<De.length;We++){const Ce=De[We];X?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,We+1,0,0,xe,be,Ce.image[me]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+me,We+1,Ve,xe,be,Ce.image[me])}}}g(b)&&w(n.TEXTURE_CUBE_MAP),ue.__version=z.version,b.onUpdate&&b.onUpdate(b)}I.__version=b.version}function Ee(I,b,k,H,z,ue){const fe=s.convert(k.format,k.colorSpace),V=s.convert(k.type),he=y(k.internalFormat,fe,V,k.normalized,k.colorSpace),pe=i.get(b),_e=i.get(k);if(_e.__renderTarget=b,!pe.__hasExternalTextures){const q=Math.max(1,b.width>>ue),oe=Math.max(1,b.height>>ue);z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?t.texImage3D(z,ue,he,q,oe,b.depth,0,fe,V,null):t.texImage2D(z,ue,he,q,oe,0,fe,V,null)}t.bindFramebuffer(n.FRAMEBUFFER,I),Z(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,H,z,_e.__webglTexture,0,le(b)):(z===n.TEXTURE_2D||z>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&z<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,H,z,_e.__webglTexture,ue),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(I,b,k){if(n.bindRenderbuffer(n.RENDERBUFFER,I),b.depthBuffer){const H=b.depthTexture,z=H&&H.isDepthTexture?H.type:null,ue=_(b.stencilBuffer,z),fe=b.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;Z(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,le(b),ue,b.width,b.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,le(b),ue,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,ue,b.width,b.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,fe,n.RENDERBUFFER,I)}else{const H=b.textures;for(let z=0;z<H.length;z++){const ue=H[z],fe=s.convert(ue.format,ue.colorSpace),V=s.convert(ue.type),he=y(ue.internalFormat,fe,V,ue.normalized,ue.colorSpace);Z(b)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,le(b),he,b.width,b.height):k?n.renderbufferStorageMultisample(n.RENDERBUFFER,le(b),he,b.width,b.height):n.renderbufferStorage(n.RENDERBUFFER,he,b.width,b.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Qe(I,b,k){const H=b.isWebGLCubeRenderTarget===!0;if(t.bindFramebuffer(n.FRAMEBUFFER,I),!(b.depthTexture&&b.depthTexture.isDepthTexture))throw new Error("THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.");const z=i.get(b.depthTexture);if(z.__renderTarget=b,(!z.__webglTexture||b.depthTexture.image.width!==b.width||b.depthTexture.image.height!==b.height)&&(b.depthTexture.image.width=b.width,b.depthTexture.image.height=b.height,b.depthTexture.needsUpdate=!0),H){if(z.__webglInit===void 0&&(z.__webglInit=!0,b.depthTexture.addEventListener("dispose",M)),z.__webglTexture===void 0){z.__webglTexture=n.createTexture(),t.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture),He(n.TEXTURE_CUBE_MAP,b.depthTexture);const pe=s.convert(b.depthTexture.format),_e=s.convert(b.depthTexture.type);let q;b.depthTexture.format===Ni?q=n.DEPTH_COMPONENT24:b.depthTexture.format===gn&&(q=n.DEPTH24_STENCIL8);for(let oe=0;oe<6;oe++)n.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0,q,b.width,b.height,0,pe,_e,null)}}else Y(b.depthTexture,0);const ue=z.__webglTexture,fe=le(b),V=H?n.TEXTURE_CUBE_MAP_POSITIVE_X+k:n.TEXTURE_2D,he=b.depthTexture.format===gn?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;if(b.depthTexture.format===Ni)Z(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,V,ue,0,fe):n.framebufferTexture2D(n.FRAMEBUFFER,he,V,ue,0);else if(b.depthTexture.format===gn)Z(b)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,he,V,ue,0,fe):n.framebufferTexture2D(n.FRAMEBUFFER,he,V,ue,0);else throw new Error("THREE.WebGLTextures: Unknown depthTexture format.")}function Pe(I){const b=i.get(I),k=I.isWebGLCubeRenderTarget===!0;if(b.__boundDepthTexture!==I.depthTexture){const H=I.depthTexture;if(b.__depthDisposeCallback&&b.__depthDisposeCallback(),H){const z=()=>{delete b.__boundDepthTexture,delete b.__depthDisposeCallback,H.removeEventListener("dispose",z)};H.addEventListener("dispose",z),b.__depthDisposeCallback=z}b.__boundDepthTexture=H}if(I.depthTexture&&!b.__autoAllocateDepthBuffer)if(k)for(let H=0;H<6;H++)Qe(b.__webglFramebuffer[H],I,H);else{const H=I.texture.mipmaps;H&&H.length>0?Qe(b.__webglFramebuffer[0],I,0):Qe(b.__webglFramebuffer,I,0)}else if(k){b.__webglDepthbuffer=[];for(let H=0;H<6;H++)if(t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[H]),b.__webglDepthbuffer[H]===void 0)b.__webglDepthbuffer[H]=n.createRenderbuffer(),ke(b.__webglDepthbuffer[H],I,!1);else{const z=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=b.__webglDepthbuffer[H];n.bindRenderbuffer(n.RENDERBUFFER,ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,z,n.RENDERBUFFER,ue)}}else{const H=I.texture.mipmaps;if(H&&H.length>0?t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,b.__webglFramebuffer),b.__webglDepthbuffer===void 0)b.__webglDepthbuffer=n.createRenderbuffer(),ke(b.__webglDepthbuffer,I,!1);else{const z=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ue=b.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,ue),n.framebufferRenderbuffer(n.FRAMEBUFFER,z,n.RENDERBUFFER,ue)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Fe(I,b,k){const H=i.get(I);b!==void 0&&Ee(H.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),k!==void 0&&Pe(I)}function dt(I){const b=I.texture,k=i.get(I),H=i.get(b);I.addEventListener("dispose",x);const z=I.textures,ue=I.isWebGLCubeRenderTarget===!0,fe=z.length>1;if(fe||(H.__webglTexture===void 0&&(H.__webglTexture=n.createTexture()),H.__version=b.version,a.memory.textures++),ue){k.__webglFramebuffer=[];for(let V=0;V<6;V++)if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer[V]=[];for(let he=0;he<b.mipmaps.length;he++)k.__webglFramebuffer[V][he]=n.createFramebuffer()}else k.__webglFramebuffer[V]=n.createFramebuffer()}else{if(b.mipmaps&&b.mipmaps.length>0){k.__webglFramebuffer=[];for(let V=0;V<b.mipmaps.length;V++)k.__webglFramebuffer[V]=n.createFramebuffer()}else k.__webglFramebuffer=n.createFramebuffer();if(fe)for(let V=0,he=z.length;V<he;V++){const pe=i.get(z[V]);pe.__webglTexture===void 0&&(pe.__webglTexture=n.createTexture(),a.memory.textures++)}if(I.samples>0&&Z(I)===!1){k.__webglMultisampledFramebuffer=n.createFramebuffer(),k.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,k.__webglMultisampledFramebuffer);for(let V=0;V<z.length;V++){const he=z[V];k.__webglColorRenderbuffer[V]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,k.__webglColorRenderbuffer[V]);const pe=s.convert(he.format,he.colorSpace),_e=s.convert(he.type),q=y(he.internalFormat,pe,_e,he.normalized,he.colorSpace,I.isXRRenderTarget===!0),oe=le(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,q,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+V,n.RENDERBUFFER,k.__webglColorRenderbuffer[V])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(k.__webglDepthRenderbuffer=n.createRenderbuffer(),ke(k.__webglDepthRenderbuffer,I,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ue){t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture),He(n.TEXTURE_CUBE_MAP,b);for(let V=0;V<6;V++)if(b.mipmaps&&b.mipmaps.length>0)for(let he=0;he<b.mipmaps.length;he++)Ee(k.__webglFramebuffer[V][he],I,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+V,he);else Ee(k.__webglFramebuffer[V],I,b,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+V,0);g(b)&&w(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(fe){for(let V=0,he=z.length;V<he;V++){const pe=z[V],_e=i.get(pe);let q=n.TEXTURE_2D;(I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(q=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(q,_e.__webglTexture),He(q,pe),Ee(k.__webglFramebuffer,I,pe,n.COLOR_ATTACHMENT0+V,q,0),g(pe)&&w(q)}t.unbindTexture()}else{let V=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(V=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(V,H.__webglTexture),He(V,b),b.mipmaps&&b.mipmaps.length>0)for(let he=0;he<b.mipmaps.length;he++)Ee(k.__webglFramebuffer[he],I,b,n.COLOR_ATTACHMENT0,V,he);else Ee(k.__webglFramebuffer,I,b,n.COLOR_ATTACHMENT0,V,0);g(b)&&w(V),t.unbindTexture()}I.depthBuffer&&Pe(I)}function U(I){const b=I.textures;for(let k=0,H=b.length;k<H;k++){const z=b[k];if(g(z)){const ue=S(I),fe=i.get(z).__webglTexture;t.bindTexture(ue,fe),w(ue),t.unbindTexture()}}}const G=[],W=[];function K(I){if(I.samples>0){if(Z(I)===!1){const b=I.textures,k=I.width,H=I.height;let z=n.COLOR_BUFFER_BIT;const ue=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,fe=i.get(I),V=b.length>1;if(V)for(let pe=0;pe<b.length;pe++)t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,fe.__webglMultisampledFramebuffer);const he=I.texture.mipmaps;he&&he.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglFramebuffer);for(let pe=0;pe<b.length;pe++){if(I.resolveDepthBuffer&&(I.depthBuffer&&(z|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&I.resolveStencilBuffer&&(z|=n.STENCIL_BUFFER_BIT)),V){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,fe.__webglColorRenderbuffer[pe]);const _e=i.get(b[pe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,_e,0)}n.blitFramebuffer(0,0,k,H,0,0,k,H,z,n.NEAREST),l===!0&&(G.length=0,W.length=0,G.push(n.COLOR_ATTACHMENT0+pe),I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&(G.push(ue),W.push(ue),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,W)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,G))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),V)for(let pe=0;pe<b.length;pe++){t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,fe.__webglColorRenderbuffer[pe]);const _e=i.get(b[pe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,fe.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.TEXTURE_2D,_e,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,fe.__webglMultisampledFramebuffer)}else if(I.depthBuffer&&I.storeMultisampledDepthBuffer===!1&&l){const b=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[b])}}}function le(I){return Math.min(r.maxSamples,I.samples)}function Z(I){const b=i.get(I);return I.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&b.__useRenderToTexture!==!1}function R(I){const b=a.render.frame;u.get(I)!==b&&(u.set(I,b),I.update())}function se(I,b){const k=I.colorSpace,H=I.format,z=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||k!==Ar&&k!==Xi&&(Ze.getTransfer(k)===ot?(H!==ei||z!==Qt)&&qe("WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):it("WebGLTextures: Unsupported texture color space:",k)),b}function ie(I){return typeof HTMLImageElement<"u"&&I instanceof HTMLImageElement?(h.width=I.naturalWidth||I.width,h.height=I.naturalHeight||I.height):typeof VideoFrame<"u"&&I instanceof VideoFrame?(h.width=I.displayWidth,h.height=I.displayHeight):(h.width=I.width,h.height=I.height),h}this.allocateTextureUnit=F,this.resetTextureUnits=D,this.getTextureUnits=N,this.setTextureUnits=O,this.setTexture2D=Y,this.setTexture2DArray=$,this.setTexture3D=Q,this.setTextureCube=ae,this.rebindTextures=Fe,this.setupRenderTarget=dt,this.updateRenderTargetMipmap=U,this.updateMultisampleRenderTarget=K,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=Ee,this.useMultisampledRTT=Z,this.isReversedDepthBuffer=function(){return t.buffers.depth.getReversed()}}function Sy(n,e){function t(i,r=Xi){let s;const a=Ze.getTransfer(r);if(i===Qt)return n.UNSIGNED_BYTE;if(i===no)return n.UNSIGNED_SHORT_4_4_4_4;if(i===ro)return n.UNSIGNED_SHORT_5_5_5_1;if(i===vc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===xc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===mc)return n.BYTE;if(i===gc)return n.SHORT;if(i===Er)return n.UNSIGNED_SHORT;if(i===io)return n.INT;if(i===wi)return n.UNSIGNED_INT;if(i===ci)return n.FLOAT;if(i===Mi)return n.HALF_FLOAT;if(i===yc)return n.ALPHA;if(i===_c)return n.RGB;if(i===ei)return n.RGBA;if(i===Ni)return n.DEPTH_COMPONENT;if(i===gn)return n.DEPTH_STENCIL;if(i===wc)return n.RED;if(i===so)return n.RED_INTEGER;if(i===vn)return n.RG;if(i===ao)return n.RG_INTEGER;if(i===oo)return n.RGBA_INTEGER;if(i===ds||i===ps||i===fs||i===ms)if(a===ot)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===ds)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ps)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===fs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===ms)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===ds)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ps)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===fs)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===ms)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===lo||i===ho||i===co||i===uo)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===lo)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ho)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===co)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===uo)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===po||i===fo||i===mo||i===go||i===vo||i===gs||i===xo)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===po||i===fo)return a===ot?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===mo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC;if(i===go)return s.COMPRESSED_R11_EAC;if(i===vo)return s.COMPRESSED_SIGNED_R11_EAC;if(i===gs)return s.COMPRESSED_RG11_EAC;if(i===xo)return s.COMPRESSED_SIGNED_RG11_EAC}else return null;if(i===yo||i===_o||i===wo||i===Mo||i===bo||i===So||i===Eo||i===To||i===Ao||i===Ro||i===Co||i===Lo||i===Po||i===Do)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===yo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===_o)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===wo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Mo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===bo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===So)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Eo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===To)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Ao)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ro)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Co)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Lo)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Po)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Do)return a===ot?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Io||i===No||i===Uo)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Io)return a===ot?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===No)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Uo)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Oo||i===ko||i===vs||i===Fo)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Oo)return s.COMPRESSED_RED_RGTC1_EXT;if(i===ko)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===vs)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Fo)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Tr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}const Ey=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ty=`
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

}`;class Ay{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){const i=new ru(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Si({vertexShader:Ey,fragmentShader:Ty,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new zt(new Ua(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class Ry extends yn{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,h=null,u=null,c=null,d=null,p=null,f=null;const v=typeof XRWebGLBinding<"u",m=new Ay,g={},w=t.getContextAttributes();let S=null,y=null;const _=[],T=[],M=new Je;let x=null,A=null;const P=new ni;P.viewport=new st;const E=new ni;E.viewport=new st;const L=[P,E],D=new Om;let N=null,O=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(re){let ce=_[re];return ce===void 0&&(ce=new Zo,_[re]=ce),ce.getTargetRaySpace()},this.getControllerGrip=function(re){let ce=_[re];return ce===void 0&&(ce=new Zo,_[re]=ce),ce.getGripSpace()},this.getHand=function(re){let ce=_[re];return ce===void 0&&(ce=new Zo,_[re]=ce),ce.getHandSpace()};function F(re){const ce=T.indexOf(re.inputSource);if(ce===-1)return;const Te=_[ce];Te!==void 0&&(Te.update(re.inputSource,re.frame,h||a),Te.dispatchEvent({type:re.type,data:re.inputSource}))}function B(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",Y);for(let re=0;re<_.length;re++){const ce=T[re];ce!==null&&(T[re]=null,_[re].disconnect(ce))}N=null,O=null,m.reset();for(const re in g)delete g[re];if(e.setRenderTarget(S),p=null,d=null,c=null,r=null,y=null,Xe.stop(),i.isPresenting=!1,e.setPixelRatio(x),e.setSize(M.width,M.height,!1),A!==null){const re=A.camera;re.fov=A.fov,re.zoom=A.zoom,re.updateProjectionMatrix(),A=null}i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(re){s=re,i.isPresenting===!0&&qe("WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(re){o=re,i.isPresenting===!0&&qe("WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(re){h=re},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return c===null&&v&&(c=new XRWebGLBinding(r,t)),c},this.getFrame=function(){return f},this.getSession=function(){return r},this.setSession=async function(re){if(r=re,r!==null){if(S=e.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",B),r.addEventListener("inputsourceschange",Y),w.xrCompatible!==!0&&await t.makeXRCompatible(),x=e.getPixelRatio(),e.getSize(M),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ce=null,Te=null,Ne=null;w.depth&&(Ne=w.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ce=w.stencil?gn:Ni,Te=w.stencil?Tr:wi);const Ee={colorFormat:t.RGBA8,depthFormat:Ne,scaleFactor:s};c=this.getBinding(),d=c.createProjectionLayer(Ee),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new ui(d.textureWidth,d.textureHeight,{format:ei,type:Qt,depthTexture:new Fr(d.textureWidth,d.textureHeight,Te,void 0,void 0,void 0,void 0,void 0,void 0,ce),stencilBuffer:w.stencil,colorSpace:e.outputColorSpace,samples:w.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{const ce={antialias:w.antialias,alpha:!0,depth:w.depth,stencil:w.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ce),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new ui(p.framebufferWidth,p.framebufferHeight,{format:ei,type:Qt,colorSpace:e.outputColorSpace,stencilBuffer:w.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1,storeMultisampledDepthBuffer:p.ignoreDepthValues===!1,storeMultisampledStencilBuffer:p.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await r.requestReferenceSpace(o),Xe.setContext(r),Xe.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Y(re){for(let ce=0;ce<re.removed.length;ce++){const Te=re.removed[ce],Ne=T.indexOf(Te);Ne>=0&&(T[Ne]=null,_[Ne].disconnect(Te))}for(let ce=0;ce<re.added.length;ce++){const Te=re.added[ce];let Ne=T.indexOf(Te);if(Ne===-1){for(let ke=0;ke<_.length;ke++)if(ke>=T.length){T.push(Te),Ne=ke;break}else if(T[ke]===null){T[ke]=Te,Ne=ke;break}if(Ne===-1)break}const Ee=_[Ne];Ee&&Ee.connect(Te)}}const $=new te,Q=new te;function ae(re,ce,Te){$.setFromMatrixPosition(ce.matrixWorld),Q.setFromMatrixPosition(Te.matrixWorld);const Ne=$.distanceTo(Q),Ee=ce.projectionMatrix.elements,ke=Te.projectionMatrix.elements,Qe=Ee[14]/(Ee[10]-1),Pe=Ee[14]/(Ee[10]+1),Fe=(Ee[9]+1)/Ee[5],dt=(Ee[9]-1)/Ee[5],U=(Ee[8]-1)/Ee[0],G=(ke[8]+1)/ke[0],W=Qe*U,K=Qe*G,le=Ne/(-U+G),Z=le*-U;if(ce.matrixWorld.decompose(re.position,re.quaternion,re.scale),re.translateX(Z),re.translateZ(le),re.matrixWorld.compose(re.position,re.quaternion,re.scale),re.matrixWorldInverse.copy(re.matrixWorld).invert(),Ee[10]===-1)re.projectionMatrix.copy(ce.projectionMatrix),re.projectionMatrixInverse.copy(ce.projectionMatrixInverse);else{const R=Qe+le,se=Pe+le,ie=W-Z,I=K+(Ne-Z),b=Fe*Pe/se*R,k=dt*Pe/se*R;re.projectionMatrix.makePerspective(ie,I,b,k,R,se),re.projectionMatrixInverse.copy(re.projectionMatrix).invert()}}function we(re,ce){ce===null?re.matrixWorld.copy(re.matrix):re.matrixWorld.multiplyMatrices(ce.matrixWorld,re.matrix),re.matrixWorldInverse.copy(re.matrixWorld).invert()}this.updateCamera=function(re){if(r===null)return;let ce=re.near,Te=re.far;m.texture!==null&&(m.depthNear>0&&(ce=m.depthNear),m.depthFar>0&&(Te=m.depthFar)),D.near=E.near=P.near=ce,D.far=E.far=P.far=Te,(N!==D.near||O!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),N=D.near,O=D.far),D.layers.mask=re.layers.mask|6,P.layers.mask=D.layers.mask&-5,E.layers.mask=D.layers.mask&-3;const Ne=re.parent,Ee=D.cameras;we(D,Ne);for(let ke=0;ke<Ee.length;ke++)we(Ee[ke],Ne);Ee.length===2?ae(D,P,E):D.projectionMatrix.copy(P.projectionMatrix),A===null&&re.isPerspectiveCamera&&(A={camera:re,fov:re.fov,zoom:re.zoom}),Me(re,D,Ne)};function Me(re,ce,Te){Te===null?re.matrix.copy(ce.matrixWorld):(re.matrix.copy(Te.matrixWorld),re.matrix.invert(),re.matrix.multiply(ce.matrixWorld)),re.matrix.decompose(re.position,re.quaternion,re.scale),re.updateMatrixWorld(!0),re.projectionMatrix.copy(ce.projectionMatrix),re.projectionMatrixInverse.copy(ce.projectionMatrixInverse),re.isPerspectiveCamera&&(re.fov=Wo*2*Math.atan(1/re.projectionMatrix.elements[5]),re.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(re){l=re,d!==null&&(d.fixedFoveation=re),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=re)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(re){return g[re]};let Be=null;function He(re,ce){if(u=ce.getViewerPose(h||a),f=ce,u!==null){const Te=u.views;p!==null&&(e.setRenderTargetFramebuffer(y,p.framebuffer),e.setRenderTarget(y));let Ne=!1;Te.length!==D.cameras.length&&(D.cameras.length=0,Ne=!0);for(let ke=0;ke<Te.length;ke++){const Qe=Te[ke];let Pe=null;if(p!==null)Pe=p.getViewport(Qe);else{const dt=c.getViewSubImage(d,Qe);Pe=dt.viewport,ke===0&&(e.setRenderTargetTextures(y,dt.colorTexture,dt.depthStencilTexture),e.setRenderTarget(y))}let Fe=L[ke];Fe===void 0&&(Fe=new ni,Fe.layers.enable(ke),Fe.viewport=new st,L[ke]=Fe),Fe.matrix.fromArray(Qe.transform.matrix),Fe.matrix.decompose(Fe.position,Fe.quaternion,Fe.scale),Fe.projectionMatrix.fromArray(Qe.projectionMatrix),Fe.projectionMatrixInverse.copy(Fe.projectionMatrix).invert(),Fe.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),ke===0&&(D.matrix.copy(Fe.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),Ne===!0&&D.cameras.push(Fe)}const Ee=r.enabledFeatures;if(Ee&&Ee.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){c=i.getBinding();const ke=c.getDepthInformation(Te[0]);ke&&ke.isValid&&ke.texture&&m.init(ke,r.renderState)}if(Ee&&Ee.includes("camera-access")&&v){e.state.unbindTexture(),c=i.getBinding();for(let ke=0;ke<Te.length;ke++){const Qe=Te[ke].camera;if(Qe){let Pe=g[Qe];Pe||(Pe=new ru,g[Qe]=Pe);const Fe=c.getCameraImage(Qe);Pe.sourceTexture=Fe}}}}for(let Te=0;Te<_.length;Te++){const Ne=T[Te],Ee=_[Te];Ne!==null&&Ee!==void 0&&Ee.update(Ne,ce,h||a)}Be&&Be(re,ce),ce.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ce}),f=null}const Xe=new du;Xe.setAnimationLoop(He),this.setAnimationLoop=function(re){Be=re},this.dispose=function(){}}}const Cy=new vt,Hu=new je;Hu.set(-1,0,0,0,1,0,0,0,1);function Ly(n,e){function t(m,g){m.matrixAutoUpdate===!0&&m.updateMatrix(),g.value.copy(m.matrix)}function i(m,g){g.color.getRGB(m.fogColor.value,au(n)),g.isFog?(m.fogNear.value=g.near,m.fogFar.value=g.far):g.isFogExp2&&(m.fogDensity.value=g.density)}function r(m,g,w,S,y){g.isNodeMaterial?g.uniformsNeedUpdate=!1:g.isMeshBasicMaterial?s(m,g):g.isMeshLambertMaterial?(s(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshToonMaterial?(s(m,g),c(m,g)):g.isMeshPhongMaterial?(s(m,g),u(m,g),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)):g.isMeshStandardMaterial?(s(m,g),d(m,g),g.isMeshPhysicalMaterial&&p(m,g,y)):g.isMeshMatcapMaterial?(s(m,g),f(m,g)):g.isMeshDepthMaterial?s(m,g):g.isMeshDistanceMaterial?(s(m,g),v(m,g)):g.isMeshNormalMaterial?s(m,g):g.isLineBasicMaterial?(a(m,g),g.isLineDashedMaterial&&o(m,g)):g.isPointsMaterial?l(m,g,w,S):g.isSpriteMaterial?h(m,g):g.isShadowMaterial?(m.color.value.copy(g.color),m.opacity.value=g.opacity):g.isShaderMaterial&&(g.uniformsNeedUpdate=!1)}function s(m,g){m.opacity.value=g.opacity,g.color&&m.diffuse.value.copy(g.color),g.emissive&&m.emissive.value.copy(g.emissive).multiplyScalar(g.emissiveIntensity),g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.bumpMap&&(m.bumpMap.value=g.bumpMap,t(g.bumpMap,m.bumpMapTransform),m.bumpScale.value=g.bumpScale,g.side===kt&&(m.bumpScale.value*=-1)),g.normalMap&&(m.normalMap.value=g.normalMap,t(g.normalMap,m.normalMapTransform),m.normalScale.value.copy(g.normalScale),g.side===kt&&m.normalScale.value.negate()),g.displacementMap&&(m.displacementMap.value=g.displacementMap,t(g.displacementMap,m.displacementMapTransform),m.displacementScale.value=g.displacementScale,m.displacementBias.value=g.displacementBias),g.emissiveMap&&(m.emissiveMap.value=g.emissiveMap,t(g.emissiveMap,m.emissiveMapTransform)),g.specularMap&&(m.specularMap.value=g.specularMap,t(g.specularMap,m.specularMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest);const w=e.get(g),S=w.envMap,y=w.envMapRotation;S&&(m.envMap.value=S,m.envMapRotation.value.setFromMatrix4(Cy.makeRotationFromEuler(y)).transpose(),S.isCubeTexture&&S.isRenderTargetTexture===!1&&m.envMapRotation.value.premultiply(Hu),m.reflectivity.value=g.reflectivity,m.ior.value=g.ior,m.refractionRatio.value=g.refractionRatio),g.lightMap&&(m.lightMap.value=g.lightMap,m.lightMapIntensity.value=g.lightMapIntensity,t(g.lightMap,m.lightMapTransform)),g.aoMap&&(m.aoMap.value=g.aoMap,m.aoMapIntensity.value=g.aoMapIntensity,t(g.aoMap,m.aoMapTransform))}function a(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform))}function o(m,g){m.dashSize.value=g.dashSize,m.totalSize.value=g.dashSize+g.gapSize,m.scale.value=g.scale}function l(m,g,w,S){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.size.value=g.size*w,m.scale.value=S*.5,g.map&&(m.map.value=g.map,t(g.map,m.uvTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function h(m,g){m.diffuse.value.copy(g.color),m.opacity.value=g.opacity,m.rotation.value=g.rotation,g.map&&(m.map.value=g.map,t(g.map,m.mapTransform)),g.alphaMap&&(m.alphaMap.value=g.alphaMap,t(g.alphaMap,m.alphaMapTransform)),g.alphaTest>0&&(m.alphaTest.value=g.alphaTest)}function u(m,g){m.specular.value.copy(g.specular),m.shininess.value=Math.max(g.shininess,1e-4)}function c(m,g){g.gradientMap&&(m.gradientMap.value=g.gradientMap)}function d(m,g){m.metalness.value=g.metalness,g.metalnessMap&&(m.metalnessMap.value=g.metalnessMap,t(g.metalnessMap,m.metalnessMapTransform)),m.roughness.value=g.roughness,g.roughnessMap&&(m.roughnessMap.value=g.roughnessMap,t(g.roughnessMap,m.roughnessMapTransform)),g.envMap&&(m.envMapIntensity.value=g.envMapIntensity)}function p(m,g,w){m.ior.value=g.ior,g.sheen>0&&(m.sheenColor.value.copy(g.sheenColor).multiplyScalar(g.sheen),m.sheenRoughness.value=g.sheenRoughness,g.sheenColorMap&&(m.sheenColorMap.value=g.sheenColorMap,t(g.sheenColorMap,m.sheenColorMapTransform)),g.sheenRoughnessMap&&(m.sheenRoughnessMap.value=g.sheenRoughnessMap,t(g.sheenRoughnessMap,m.sheenRoughnessMapTransform))),g.clearcoat>0&&(m.clearcoat.value=g.clearcoat,m.clearcoatRoughness.value=g.clearcoatRoughness,g.clearcoatMap&&(m.clearcoatMap.value=g.clearcoatMap,t(g.clearcoatMap,m.clearcoatMapTransform)),g.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=g.clearcoatRoughnessMap,t(g.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),g.clearcoatNormalMap&&(m.clearcoatNormalMap.value=g.clearcoatNormalMap,t(g.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(g.clearcoatNormalScale),g.side===kt&&m.clearcoatNormalScale.value.negate())),g.dispersion>0&&(m.dispersion.value=g.dispersion),g.retroreflectivity>0&&(m.retroreflectivity.value=g.retroreflectivity),g.iridescence>0&&(m.iridescence.value=g.iridescence,m.iridescenceIOR.value=g.iridescenceIOR,m.iridescenceThicknessMinimum.value=g.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=g.iridescenceThicknessRange[1],g.iridescenceMap&&(m.iridescenceMap.value=g.iridescenceMap,t(g.iridescenceMap,m.iridescenceMapTransform)),g.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=g.iridescenceThicknessMap,t(g.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),g.transmission>0&&(m.transmission.value=g.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),g.transmissionMap&&(m.transmissionMap.value=g.transmissionMap,t(g.transmissionMap,m.transmissionMapTransform)),m.thickness.value=g.thickness,g.thicknessMap&&(m.thicknessMap.value=g.thicknessMap,t(g.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=g.attenuationDistance,m.attenuationColor.value.copy(g.attenuationColor)),g.anisotropy>0&&(m.anisotropyVector.value.set(g.anisotropy*Math.cos(g.anisotropyRotation),g.anisotropy*Math.sin(g.anisotropyRotation)),g.anisotropyMap&&(m.anisotropyMap.value=g.anisotropyMap,t(g.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=g.specularIntensity,m.specularColor.value.copy(g.specularColor),g.specularColorMap&&(m.specularColorMap.value=g.specularColorMap,t(g.specularColorMap,m.specularColorMapTransform)),g.specularIntensityMap&&(m.specularIntensityMap.value=g.specularIntensityMap,t(g.specularIntensityMap,m.specularIntensityMapTransform))}function f(m,g){g.matcap&&(m.matcap.value=g.matcap)}function v(m,g){const w=e.get(g).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Py(n,e,t,i){let r={},s={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){const T=_.program;i.uniformBlockBinding(y,T)}function h(y,_){let T=r[y.id];T===void 0&&(m(y),T=u(y),r[y.id]=T,y.addEventListener("dispose",w));const M=_.program;i.updateUBOMapping(y,M);const x=e.render.frame;s[y.id]!==x&&(d(y),s[y.id]=x)}function u(y){const _=c();y.__bindingPointIndex=_;const T=n.createBuffer(),M=y.__size,x=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,T),n.bufferData(n.UNIFORM_BUFFER,M,x),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,T),T}function c(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return it("WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){const _=r[y.id],T=y.uniforms,M=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let x=0,A=T.length;x<A;x++){const P=T[x];if(Array.isArray(P))for(let E=0,L=P.length;E<L;E++)p(P[E],x,E,M);else p(P,x,0,M)}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(y,_,T,M){if(v(y,_,T,M)===!0){const x=y.__offset,A=y.value;if(Array.isArray(A)){let P=0;for(let E=0;E<A.length;E++){const L=A[E],D=g(L);f(L,y.__data,P),typeof L!="number"&&typeof L!="boolean"&&!L.isMatrix3&&!ArrayBuffer.isView(L)&&(P+=D.storage/Float32Array.BYTES_PER_ELEMENT)}}else f(A,y.__data,0);n.bufferSubData(n.UNIFORM_BUFFER,x,y.__data)}}function f(y,_,T){typeof y=="number"||typeof y=="boolean"?_[0]=y:y.isMatrix3?(_[0]=y.elements[0],_[1]=y.elements[1],_[2]=y.elements[2],_[3]=0,_[4]=y.elements[3],_[5]=y.elements[4],_[6]=y.elements[5],_[7]=0,_[8]=y.elements[6],_[9]=y.elements[7],_[10]=y.elements[8],_[11]=0):ArrayBuffer.isView(y)?_.set(new y.constructor(y.buffer,y.byteOffset,_.length)):y.toArray(_,T)}function v(y,_,T,M){const x=y.value,A=_+"_"+T;if(M[A]===void 0)return typeof x=="number"||typeof x=="boolean"?M[A]=x:ArrayBuffer.isView(x)?M[A]=x.slice():M[A]=x.clone(),!0;{const P=M[A];if(typeof x=="number"||typeof x=="boolean"){if(P!==x)return M[A]=x,!0}else{if(ArrayBuffer.isView(x))return!0;if(P.equals(x)===!1)return P.copy(x),!0}}return!1}function m(y){const _=y.uniforms;let T=0;const M=16;for(let A=0,P=_.length;A<P;A++){const E=Array.isArray(_[A])?_[A]:[_[A]];for(let L=0,D=E.length;L<D;L++){const N=E[L],O=Array.isArray(N.value)?N.value:[N.value];for(let F=0,B=O.length;F<B;F++){const Y=O[F],$=g(Y),Q=T%M,ae=Q%$.boundary,we=Q+ae;T+=ae,we!==0&&M-we<$.storage&&(T+=M-we),N.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=T,T+=$.storage}}}const x=T%M;return x>0&&(T+=M-x),y.__size=T,y.__cache={},this}function g(y){const _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?qe("WebGLRenderer: Texture samplers can not be part of an uniforms group."):ArrayBuffer.isView(y)?(_.boundary=16,_.storage=y.byteLength):qe("WebGLRenderer: Unsupported uniform value type.",y),_}function w(y){const _=y.target;_.removeEventListener("dispose",w);const T=a.indexOf(_.__bindingPointIndex);a.splice(T,1),n.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function S(){for(const y in r)n.deleteBuffer(r[y]);a=[],r={},s={}}return{bind:l,update:h,dispose:S}}const Dy=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]);let Ai=null;function Iy(){return Ai===null&&(Ai=new Yc(Dy,16,16,vn,Mi),Ai.name="DFG_LUT",Ai.minFilter=Tt,Ai.magFilter=Tt,Ai.wrapS=Di,Ai.wrapT=Di,Ai.generateMipmaps=!1,Ai.needsUpdate=!0),Ai}class Ny{constructor(e={}){const{canvas:t=em(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:c=!1,reversedDepthBuffer:d=!1,outputBufferType:p=Qt}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;const v=p,m=new Set([oo,ao,so]),g=new Set([Qt,wi,Er,Tr,no,ro]),w=new Uint32Array(4),S=new Int32Array(4),y=new te;let _=null,T=null;const M=[],x=[];let A=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=_i,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const P=this;let E=!1,L=null,D=null,N=null,O=null;this._outputColorSpace=ti;let F=0,B=0,Y=null,$=-1,Q=null;const ae=new st,we=new st;let Me=null;const Be=new tt(0);let He=0,Xe=t.width,re=t.height,ce=1,Te=null,Ne=null;const Ee=new st(0,0,Xe,re),ke=new st(0,0,Xe,re);let Qe=!1;const Pe=new Kc;let Fe=!1,dt=!1;const U=new vt,G=new te,W=new st,K={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let le=!1;function Z(){return Y===null?ce:1}let R=i;function se(C,j){return t.getContext(C,j)}let ie,I,b,k,H,z,ue,fe,V,he,pe,_e,q,oe,xe,be,Ve,X,de,ge,Re,De,me;try{const C={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:c};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Wa}`),t.addEventListener("webglcontextlost",wt,!1),t.addEventListener("webglcontextrestored",at,!1),t.addEventListener("webglcontextcreationerror",li,!1),R===null){const j="webgl2";if(R=se(j,C),R===null)throw se(j)?new Error("THREE.WebGLRenderer: Error creating WebGL context with your selected attributes."):new Error("THREE.WebGLRenderer: Error creating WebGL context.")}We()}catch(C){throw t.removeEventListener("webglcontextlost",wt,!1),t.removeEventListener("webglcontextrestored",at,!1),t.removeEventListener("webglcontextcreationerror",li,!1),it("WebGLRenderer: "+C.message),C}function We(){ie=new Iv(R),ie.init(),Re=new Sy(R,ie),I=new bv(R,ie,e,Re),b=new My(R,ie),I.reversedDepthBuffer&&d&&b.buffers.depth.setReversed(!0),D=R.createFramebuffer(),N=R.createFramebuffer(),O=R.createFramebuffer(),k=new Ov(R),H=new ly,z=new by(R,ie,b,H,I,Re,k),ue=new Dv(P),fe=new Fm(R),De=new wv(R,fe),V=new Nv(R,fe,k,De),he=new Fv(R,V,fe,De,k),X=new kv(R,I,z),xe=new Sv(H),pe=new oy(P,ue,ie,I,De,xe),_e=new Ly(P,H),q=new cy,oe=new gy(ie),Ve=new _v(P,ue,b,he,f,l),be=new wy(P,he,I),me=new Py(R,k,I,b),de=new Mv(R,ie,k),ge=new Uv(R,ie,k),k.programs=pe.programs,P.capabilities=I,P.extensions=ie,P.properties=H,P.renderLists=q,P.shadowMap=be,P.state=b,P.info=k}v!==Qt&&(A=new zv(v,t.width,t.height,o,r,s));const Ce=new Ry(P,R);this.xr=Ce,this.getContext=function(){return R},this.getContextAttributes=function(){return R.getContextAttributes()},this.forceContextLoss=function(){const C=ie.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){const C=ie.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(C){C!==void 0&&(ce=C,this.setSize(Xe,re,!1))},this.getSize=function(C){return C.set(Xe,re)},this.setSize=function(C,j,ne=!0){if(Ce.isPresenting){qe("WebGLRenderer: Can't change size while VR device is presenting.");return}Xe=C,re=j,t.width=Math.floor(C*ce),t.height=Math.floor(j*ce),ne===!0&&(t.style.width=C+"px",t.style.height=j+"px"),A!==null&&A.setSize(t.width,t.height),this.setViewport(0,0,C,j)},this.getDrawingBufferSize=function(C){return C.set(Xe*ce,re*ce).floor()},this.setDrawingBufferSize=function(C,j,ne){Xe=C,re=j,ce=ne,t.width=Math.floor(C*ne),t.height=Math.floor(j*ne),this.setViewport(0,0,C,j)},this.setEffects=function(C){if(v===Qt){it("WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.");return}if(C){for(let j=0;j<C.length;j++)if(C[j].isOutputPass===!0){qe("WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.");break}}A.setEffects(C||[])},this.getCurrentViewport=function(C){return C.copy(ae)},this.getViewport=function(C){return C.copy(Ee)},this.setViewport=function(C,j,ne,ee){C.isVector4?Ee.set(C.x,C.y,C.z,C.w):Ee.set(C,j,ne,ee),b.viewport(ae.copy(Ee).multiplyScalar(ce).round())},this.getScissor=function(C){return C.copy(ke)},this.setScissor=function(C,j,ne,ee){C.isVector4?ke.set(C.x,C.y,C.z,C.w):ke.set(C,j,ne,ee),b.scissor(we.copy(ke).multiplyScalar(ce).round())},this.getScissorTest=function(){return Qe},this.setScissorTest=function(C){b.setScissorTest(Qe=C)},this.setOpaqueSort=function(C){Te=C},this.setTransparentSort=function(C){Ne=C},this.getClearColor=function(C){return C.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor(...arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha(...arguments)},this.clear=function(C=!0,j=!0,ne=!0){let ee=0;if(C){let J=!1;if(Y!==null){const ye=Y.texture.format;J=m.has(ye)}if(J){const ye=Y.texture.type,Ae=g.has(ye),Le=Ve.getClearColor(),Ue=Ve.getClearAlpha(),Ge=Le.r,Ye=Le.g,et=Le.b;Ae?(w[0]=Ge,w[1]=Ye,w[2]=et,w[3]=Ue,R.clearBufferuiv(R.COLOR,0,w)):(S[0]=Ge,S[1]=Ye,S[2]=et,S[3]=Ue,R.clearBufferiv(R.COLOR,0,S))}else ee|=R.COLOR_BUFFER_BIT}j&&(ee|=R.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),ne&&(ee|=R.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),ee!==0&&R.clear(ee)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(C){C.setRenderer(this),L=C},this.dispose=function(){t.removeEventListener("webglcontextlost",wt,!1),t.removeEventListener("webglcontextrestored",at,!1),t.removeEventListener("webglcontextcreationerror",li,!1),Ve.dispose(),q.dispose(),oe.dispose(),H.dispose(),ue.dispose(),he.dispose(),De.dispose(),me.dispose(),pe.dispose(),Ce.dispose(),Ce.removeEventListener("sessionstart",Eh),Ce.removeEventListener("sessionend",Th),un.stop()};function wt(C){C.preventDefault(),Tc("WebGLRenderer: Context Lost."),E=!0}function at(){Tc("WebGLRenderer: Context Restored."),E=!1;const C=k.autoReset,j=be.enabled,ne=be.autoUpdate,ee=be.needsUpdate,J=be.type;We(),k.autoReset=C,be.enabled=j,be.autoUpdate=ne,be.needsUpdate=ee,be.type=J}function li(C){it("WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function xi(C){const j=C.target;j.removeEventListener("dispose",xi),zp(j)}function zp(C){Hp(C),H.remove(C)}function Hp(C){const j=H.get(C).programs;j!==void 0&&(j.forEach(function(ne){pe.releaseProgram(ne)}),C.isShaderMaterial&&pe.releaseShaderCache(C))}this.renderBufferDirect=function(C,j,ne,ee,J,ye){j===null&&(j=K);const Ae=J.isMesh&&J.matrixWorld.determinantAffine()<0,Le=Gp(C,j,ne,ee,J);b.setMaterial(ee,Ae);let Ue=ne.index,Ge=1;if(ee.wireframe===!0){if(Ue=V.getWireframeAttribute(ne),Ue===void 0)return;Ge=2}const Ye=ne.drawRange,et=ne.attributes.position;let ze=Ye.start*Ge,ht=(Ye.start+Ye.count)*Ge;ye!==null&&(ze=Math.max(ze,ye.start*Ge),ht=Math.min(ht,(ye.start+ye.count)*Ge)),Ue!==null?(ze=Math.max(ze,0),ht=Math.min(ht,Ue.count)):et!=null&&(ze=Math.max(ze,0),ht=Math.min(ht,et.count));const yt=ht-ze;if(yt<0||yt===1/0)return;De.setup(J,ee,Le,ne,Ue);let pt,ft=de;if(Ue!==null&&(pt=fe.get(Ue),ft=ge,ft.setIndex(pt)),J.isMesh)ee.wireframe===!0?(b.setLineWidth(ee.wireframeLinewidth*Z()),ft.setMode(R.LINES)):ft.setMode(R.TRIANGLES);else if(J.isLine){let gt=ee.linewidth;gt===void 0&&(gt=1),b.setLineWidth(gt*Z()),J.isLineSegments?ft.setMode(R.LINES):J.isLineLoop?ft.setMode(R.LINE_LOOP):ft.setMode(R.LINE_STRIP)}else J.isPoints?ft.setMode(R.POINTS):J.isSprite&&ft.setMode(R.TRIANGLES);if(J.isBatchedMesh)if(ie.get("WEBGL_multi_draw"))ft.renderMultiDraw(J._multiDrawStarts,J._multiDrawCounts,J._multiDrawCount);else{const gt=J._multiDrawStarts,Oe=J._multiDrawCounts,It=J._multiDrawCount,dn=Ue?fe.get(Ue).bytesPerElement:1,Kt=H.get(ee).currentProgram.getUniforms();for(let yi=0;yi<It;yi++)Kt.setValue(R,"_gl_DrawID",yi),ft.render(gt[yi]/dn,Oe[yi])}else if(J.isInstancedMesh)ft.renderInstances(ze,yt,J.count);else if(ne.isInstancedBufferGeometry){const gt=ne._maxInstanceCount!==void 0?ne._maxInstanceCount:1/0,Oe=Math.min(ne.instanceCount,gt);ft.renderInstances(ze,yt,Oe)}else ft.render(ze,yt)};function Sh(C,j,ne,ee){L!==null&&C.isNodeMaterial&&L.setObject(ee,C),Fe===!0&&xe.setState(C,ne,!1),C.transparent===!0&&C.side===Ft&&C.forceSinglePass===!1?(C.side=kt,C.needsUpdate=!0,ns(C,j,ee),C.side=fn,C.needsUpdate=!0,ns(C,j,ee),C.side=Ft):ns(C,j,ee)}this.compile=function(C,j,ne=null){ne===null&&(ne=C),L!==null&&L.renderStart(C,j,ne),T=oe.get(ne),T.init(j),x.push(T),ne.traverseVisible(function(J){J.isLight&&J.layers.test(j.layers)&&(T.pushLight(J),J.castShadow&&T.pushShadow(J))}),C!==ne&&C.traverseVisible(function(J){J.isLight&&J.layers.test(j.layers)&&(T.pushLight(J),J.castShadow&&T.pushShadow(J))}),T.setupLights(),L!==null&&L.updateLights(T.state.lightsArray),dt=this.localClippingEnabled,Fe=xe.init(this.clippingPlanes,dt),Fe===!0&&xe.setGlobalState(this.clippingPlanes,j),L!==null&&be.render(T.state.shadowsArray,ne,j);const ee=new Set;return C.traverse(function(J){if(!(J.isMesh||J.isPoints||J.isLine||J.isSprite))return;const ye=J.material;if(ye)if(Array.isArray(ye))for(let Ae=0;Ae<ye.length;Ae++){const Le=ye[Ae];Sh(Le,ne,j,J),ee.add(Le)}else Sh(ye,ne,j,J),ee.add(ye)}),T=x.pop(),L!==null&&L.renderEnd(),ee},this.compileAsync=function(C,j,ne=null){const ee=this.compile(C,j,ne);return new Promise(J=>{function ye(){if(ee.forEach(function(Ae){const Le=H.get(Ae).currentProgram;(Le===void 0||Le.isReady())&&ee.delete(Ae)}),ee.size===0){J(C);return}setTimeout(ye,10)}ie.get("KHR_parallel_shader_compile")!==null?ye():setTimeout(ye,10)})};let Oa=null;function Vp(C){Oa&&Oa(C)}function Eh(){un.stop()}function Th(){un.start()}const un=new du;un.setAnimationLoop(Vp),typeof self<"u"&&un.setContext(self),this.setAnimationLoop=function(C){Oa=C,Ce.setAnimationLoop(C),C===null?un.stop():un.start()},Ce.addEventListener("sessionstart",Eh),Ce.addEventListener("sessionend",Th),this.render=function(C,j){if(j!==void 0&&j.isCamera!==!0){it("WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(E===!0)return;L!==null&&L.renderStart(C,j);const ne=Ce.enabled===!0&&Ce.isPresenting===!0,ee=A!==null&&(Y===null||ne)&&A.begin(P,Y);if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),j.parent===null&&j.matrixWorldAutoUpdate===!0&&j.updateMatrixWorld(),Ce.enabled===!0&&Ce.isPresenting===!0&&(A===null||A.isCompositing()===!1)&&(Ce.cameraAutoUpdate===!0&&Ce.updateCamera(j),j=Ce.getCamera()),C.isScene===!0&&C.onBeforeRender(P,C,j,Y),T=oe.get(C,x.length),T.init(j),T.state.textureUnits=z.getTextureUnits(),x.push(T),U.multiplyMatrices(j.projectionMatrix,j.matrixWorldInverse),Pe.setFromProjectionMatrix(U,bi,j.reversedDepth),dt=this.localClippingEnabled,Fe=xe.init(this.clippingPlanes,dt),_=q.get(C,M.length),_.init(),M.push(_),Ce.enabled===!0&&Ce.isPresenting===!0){const ye=P.xr.getDepthSensingMesh();ye!==null&&ka(ye,j,-1/0,P.sortObjects)}ka(C,j,0,P.sortObjects),_.finish(),L!==null&&L.updateLights(T.state.lightsArray),P.sortObjects===!0&&_.sort(Te,Ne),le=Ce.enabled===!1||Ce.isPresenting===!1||Ce.hasDepthSensing()===!1,le&&Ve.addToRenderList(_,C),this.info.render.frame++,this.info.autoReset===!0&&this.info.reset(),Fe===!0&&xe.beginShadows();const J=T.state.shadowsArray;if(be.render(J,C,j),Fe===!0&&xe.endShadows(),(ee&&A.hasRenderPass())===!1){const ye=_.opaque,Ae=_.transmissive;if(T.setupLights(),j.isArrayCamera){const Le=j.cameras;if(Ae.length>0)for(let Ue=0,Ge=Le.length;Ue<Ge;Ue++){const Ye=Le[Ue];Rh(ye,Ae,C,Ye)}le&&Ve.render(C);for(let Ue=0,Ge=Le.length;Ue<Ge;Ue++){const Ye=Le[Ue];Ah(_,C,Ye,Ye.viewport)}}else Ae.length>0&&Rh(ye,Ae,C,j),le&&Ve.render(C),Ah(_,C,j)}Y!==null&&B===0&&(z.updateMultisampleRenderTarget(Y),z.updateRenderTargetMipmap(Y)),ee&&A.end(P),C.isScene===!0&&C.onAfterRender(P,C,j),De.resetDefaultState(),$=-1,Q=null,x.pop(),x.length>0?(T=x[x.length-1],z.setTextureUnits(T.state.textureUnits),Fe===!0&&xe.setGlobalState(P.clippingPlanes,T.state.camera)):T=null,M.pop(),M.length>0?_=M[M.length-1]:_=null,L!==null&&L.renderEnd()};function ka(C,j,ne,ee){if(C.visible===!1)return;if(C.layers.test(j.layers)){if(C.isGroup)ne=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(j);else if(C.isLightProbeGrid)T.pushLightProbeGrid(C);else if(C.isLight)T.pushLight(C),C.castShadow&&T.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||C.intersectsFrustum(Pe)){ee&&W.setFromMatrixPosition(C.matrixWorld).applyMatrix4(U);const ye=he.update(C),Ae=C.material;Ae.visible&&_.push(C,ye,Ae,ne,W.z,null,j)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||C.intersectsFrustum(Pe))){const ye=he.update(C),Ae=C.material;if(ee&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),W.copy(C.boundingSphere.center)):(ye.boundingSphere===null&&ye.computeBoundingSphere(),W.copy(ye.boundingSphere.center)),W.applyMatrix4(C.matrixWorld).applyMatrix4(U)),Array.isArray(Ae)){const Le=ye.groups;for(let Ue=0,Ge=Le.length;Ue<Ge;Ue++){const Ye=Le[Ue],et=Ae[Ye.materialIndex];et&&et.visible&&_.push(C,ye,et,ne,W.z,Ye,j)}}else Ae.visible&&_.push(C,ye,Ae,ne,W.z,null,j)}}const J=C.children;for(let ye=0,Ae=J.length;ye<Ae;ye++)ka(J[ye],j,ne,ee)}function Ah(C,j,ne,ee){const{opaque:J,transmissive:ye,transparent:Ae}=C;T.setupLightsView(ne),Fe===!0&&xe.setGlobalState(P.clippingPlanes,ne),ee&&b.viewport(ae.copy(ee)),J.length>0&&is(J,j,ne),ye.length>0&&is(ye,j,ne),Ae.length>0&&is(Ae,j,ne),b.buffers.depth.setTest(!0),b.buffers.depth.setMask(!0),b.buffers.color.setMask(!0),b.setPolygonOffset(!1)}function Rh(C,j,ne,ee){if((ne.isScene===!0?ne.overrideMaterial:null)!==null)return;if(T.state.transmissionRenderTarget[ee.id]===void 0){const et=ie.has("EXT_color_buffer_half_float")||ie.has("EXT_color_buffer_float");T.state.transmissionRenderTarget[ee.id]=new ui(1,1,{generateMipmaps:!0,type:et?Mi:Qt,minFilter:Ii,samples:Math.max(4,I.samples),stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:Ze.workingColorSpace})}const J=T.state.transmissionRenderTarget[ee.id],ye=ee.viewport||ae;J.setSize(ye.z*P.transmissionResolutionScale,ye.w*P.transmissionResolutionScale);const Ae=P.getRenderTarget(),Le=P.getActiveCubeFace(),Ue=P.getActiveMipmapLevel();P.setRenderTarget(J),P.getClearColor(Be),He=P.getClearAlpha(),He<1&&P.setClearColor(16777215,.5),P.clear(),le&&Ve.render(ne);const Ge=P.toneMapping;P.toneMapping=_i;const Ye=ee.viewport;if(ee.viewport!==void 0&&(ee.viewport=void 0),T.setupLightsView(ee),Fe===!0&&xe.setGlobalState(P.clippingPlanes,ee),is(C,ne,ee),z.updateMultisampleRenderTarget(J),z.updateRenderTargetMipmap(J),ie.has("WEBGL_multisampled_render_to_texture")===!1){let et=!1;for(let ze=0,ht=j.length;ze<ht;ze++){const yt=j[ze],{object:pt,geometry:ft,material:gt,group:Oe}=yt;if(gt.side===Ft&&pt.layers.test(ee.layers)){const It=gt.side;gt.side=kt,gt.needsUpdate=!0,Ch(pt,ne,ee,ft,gt,Oe),gt.side=It,gt.needsUpdate=!0,et=!0}}et===!0&&(z.updateMultisampleRenderTarget(J),z.updateRenderTargetMipmap(J))}P.setRenderTarget(Ae,Le,Ue),P.setClearColor(Be,He),Ye!==void 0&&(ee.viewport=Ye),P.toneMapping=Ge}function is(C,j,ne){const ee=j.isScene===!0?j.overrideMaterial:null;for(let J=0,ye=C.length;J<ye;J++){const Ae=C[J],{object:Le,geometry:Ue,group:Ge}=Ae;let Ye=Ae.material;Ye.allowOverride===!0&&ee!==null&&(Ye=ee),Le.layers.test(ne.layers)&&Ch(Le,j,ne,Ue,Ye,Ge)}}function Ch(C,j,ne,ee,J,ye){L!==null&&J.isNodeMaterial&&L.setObject(C,J),C.onBeforeRender(P,j,ne,ee,J,ye),C.modelViewMatrix.multiplyMatrices(ne.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),J.onBeforeRender(P,j,ne,ee,C,ye),J.transparent===!0&&J.side===Ft&&J.forceSinglePass===!1?(J.side=kt,J.needsUpdate=!0,P.renderBufferDirect(ne,j,ee,J,C,ye),J.side=fn,J.needsUpdate=!0,P.renderBufferDirect(ne,j,ee,J,C,ye),J.side=Ft):P.renderBufferDirect(ne,j,ee,J,C,ye),C.onAfterRender(P,j,ne,ee,J,ye)}function ns(C,j,ne){j.isScene!==!0&&(j=K);const ee=H.get(C),J=T.state.lights,ye=T.state.shadowsArray,Ae=J.state.version,Le=pe.getParameters(C,J.state,ye,j,ne,T.state.lightProbeGridArray),Ue=pe.getProgramCacheKey(Le);let Ge=ee.programs;ee.environment=C.isMeshStandardMaterial||C.isMeshLambertMaterial||C.isMeshPhongMaterial?j.environment:null,ee.fog=j.fog;const Ye=C.isMeshStandardMaterial||C.isMeshLambertMaterial&&!C.envMap||C.isMeshPhongMaterial&&!C.envMap;ee.envMap=ue.get(C.envMap||ee.environment,Ye),ee.envMapRotation=ee.environment!==null&&C.envMap===null?j.environmentRotation:C.envMapRotation,Ge===void 0&&(C.addEventListener("dispose",xi),Ge=new Map,ee.programs=Ge);let et=Ge.get(Ue);if(et!==void 0){if(ee.currentProgram===et&&ee.lightsStateVersion===Ae)return Ph(C,Le),et}else Le.uniforms=pe.getUniforms(C),L!==null&&C.isNodeMaterial&&L.build(C,ne,Le),C.onBeforeCompile(Le,P),et=pe.acquireProgram(Le,Ue),Ge.set(Ue,et),ee.uniforms=Le.uniforms;const ze=ee.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ze.clippingPlanes=xe.uniform),Ph(C,Le),ee.needsLights=jp(C),ee.lightsStateVersion=Ae,ee.needsLights&&(ze.ambientLightColor.value=J.state.ambient,ze.lightProbe.value=J.state.probe,ze.sunLights.value=J.state.sun,ze.sunLightShadows.value=J.state.sunShadow,ze.directionalLights.value=J.state.directional,ze.directionalLightShadows.value=J.state.directionalShadow,ze.spotLights.value=J.state.spot,ze.spotLightShadows.value=J.state.spotShadow,ze.rectAreaLights.value=J.state.rectArea,ze.ltc_1.value=J.state.rectAreaLTC1,ze.ltc_2.value=J.state.rectAreaLTC2,ze.pointLights.value=J.state.point,ze.pointLightShadows.value=J.state.pointShadow,ze.hemisphereLights.value=J.state.hemi,ze.sunShadowMatrix.value=J.state.sunShadowMatrix,ze.sunShadowCascade.value=J.state.sunShadowCascade,ze.directionalShadowMatrix.value=J.state.directionalShadowMatrix,ze.spotLightMatrix.value=J.state.spotLightMatrix,ze.spotLightMap.value=J.state.spotLightMap,ze.pointShadowMatrix.value=J.state.pointShadowMatrix),ee.lightProbeGrid=T.state.lightProbeGridArray.length>0,ee.currentProgram=et,ee.uniformsList=null,et}function Lh(C){if(C.uniformsList===null){const j=C.currentProgram.getUniforms();C.uniformsList=$s.seqWithValue(j.seq,C.uniforms)}return C.uniformsList}function Ph(C,j){const ne=H.get(C);ne.outputColorSpace=j.outputColorSpace,ne.batching=j.batching,ne.batchingColor=j.batchingColor,ne.instancing=j.instancing,ne.instancingColor=j.instancingColor,ne.instancingMorph=j.instancingMorph,ne.skinning=j.skinning,ne.morphTargets=j.morphTargets,ne.morphNormals=j.morphNormals,ne.morphColors=j.morphColors,ne.morphTargetsCount=j.morphTargetsCount,ne.numClippingPlanes=j.numClippingPlanes,ne.numIntersection=j.numClipIntersection,ne.vertexAlphas=j.vertexAlphas,ne.vertexTangents=j.vertexTangents,ne.toneMapping=j.toneMapping}function Wp(C,j){if(C.length===0)return null;if(C.length===1)return C[0].texture!==null?C[0]:null;y.setFromMatrixPosition(j.matrixWorld);for(let ne=0,ee=C.length;ne<ee;ne++){const J=C[ne];if(J.texture!==null&&J.boundingBox.containsPoint(y))return J}return null}function Gp(C,j,ne,ee,J){j.isScene!==!0&&(j=K),z.resetTextureUnits();const ye=j.fog,Ae=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial?j.environment:null,Le=Y===null?P.outputColorSpace:Y.isXRRenderTarget===!0?Y.texture.colorSpace:Ze.workingColorSpace,Ue=ee.isMeshStandardMaterial||ee.isMeshLambertMaterial&&!ee.envMap||ee.isMeshPhongMaterial&&!ee.envMap,Ge=ue.get(ee.envMap||Ae,Ue),Ye=ee.vertexColors===!0&&!!ne.attributes.color&&ne.attributes.color.itemSize===4,et=!!ne.attributes.tangent&&(!!ee.normalMap||ee.anisotropy>0),ze=!!ne.morphAttributes.position,ht=!!ne.morphAttributes.normal,yt=!!ne.morphAttributes.color;let pt=_i;ee.toneMapped&&(Y===null||Y.isXRRenderTarget===!0)&&(pt=P.toneMapping);const ft=ne.morphAttributes.position||ne.morphAttributes.normal||ne.morphAttributes.color,gt=ft!==void 0?ft.length:0,Oe=H.get(ee),It=T.state.lights;if(Fe===!0&&(dt===!0||C!==Q)){const ut=C===Q&&ee.id===$;xe.setState(ee,C,ut)}let dn=!1;ee.version===Oe.__version?(Oe.needsLights&&Oe.lightsStateVersion!==It.state.version||Oe.outputColorSpace!==Le||J.isBatchedMesh&&Oe.batching===!1||!J.isBatchedMesh&&Oe.batching===!0||J.isBatchedMesh&&Oe.batchingColor===!0&&J._colorsTexture===null||J.isBatchedMesh&&Oe.batchingColor===!1&&J._colorsTexture!==null||J.isInstancedMesh&&Oe.instancing===!1||!J.isInstancedMesh&&Oe.instancing===!0||J.isSkinnedMesh&&Oe.skinning===!1||!J.isSkinnedMesh&&Oe.skinning===!0||J.isInstancedMesh&&Oe.instancingColor===!0&&J.instanceColor===null||J.isInstancedMesh&&Oe.instancingColor===!1&&J.instanceColor!==null||J.isInstancedMesh&&Oe.instancingMorph===!0&&J.morphTexture===null||J.isInstancedMesh&&Oe.instancingMorph===!1&&J.morphTexture!==null||Oe.envMap!==Ge||ee.fog===!0&&Oe.fog!==ye||Oe.numClippingPlanes!==void 0&&(Oe.numClippingPlanes!==xe.numPlanes||Oe.numIntersection!==xe.numIntersection)||Oe.vertexAlphas!==Ye||Oe.vertexTangents!==et||Oe.morphTargets!==ze||Oe.morphNormals!==ht||Oe.morphColors!==yt||Oe.toneMapping!==pt||Oe.morphTargetsCount!==gt||!!Oe.lightProbeGrid!=T.state.lightProbeGridArray.length>0)&&(dn=!0):(dn=!0,Oe.__version=ee.version);let Kt=Oe.currentProgram;dn===!0&&(Kt=ns(ee,j,J),L&&ee.isNodeMaterial&&L.onUpdateProgram(ee,Kt,Oe));let yi=!1,qi=!1,In=!1;const ct=Kt.getUniforms(),xt=Oe.uniforms;if(b.useProgram(Kt.program)&&(yi=!0,qi=!0,In=!0),ee.id!==$&&($=ee.id,qi=!0),Oe.needsLights){const ut=Wp(T.state.lightProbeGridArray,J);Oe.lightProbeGrid!==ut&&(Oe.lightProbeGrid=ut,qi=!0)}if(yi||Q!==C){b.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),ct.setValue(R,"projectionMatrix",C.projectionMatrix),ct.setValue(R,"viewMatrix",C.matrixWorldInverse);const ut=ct.map.cameraPosition;ut!==void 0&&ut.setValue(R,G.setFromMatrixPosition(C.matrixWorld)),I.logarithmicDepthBuffer&&ct.setValue(R,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(ee.isMeshPhongMaterial||ee.isMeshToonMaterial||ee.isMeshLambertMaterial||ee.isMeshBasicMaterial||ee.isMeshStandardMaterial||ee.isShaderMaterial)&&ct.setValue(R,"isOrthographic",C.isOrthographicCamera===!0),Q!==C&&(Q=C,qi=!0,In=!0)}if(Oe.needsLights&&(It.state.sunShadowMap.length>0&&ct.setValue(R,"sunShadowMap",It.state.sunShadowMap,z),It.state.directionalShadowMap.length>0&&ct.setValue(R,"directionalShadowMap",It.state.directionalShadowMap,z),It.state.spotShadowMap.length>0&&ct.setValue(R,"spotShadowMap",It.state.spotShadowMap,z),It.state.pointShadowMap.length>0&&ct.setValue(R,"pointShadowMap",It.state.pointShadowMap,z)),J.isSkinnedMesh){ct.setOptional(R,J,"bindMatrix"),ct.setOptional(R,J,"bindMatrixInverse");const ut=J.skeleton;ut&&(ut.boneTexture===null&&ut.computeBoneTexture(),ct.setValue(R,"boneTexture",ut.boneTexture,z))}J.isBatchedMesh&&(ct.setOptional(R,J,"batchingTexture"),ct.setValue(R,"batchingTexture",J._matricesTexture,z),ct.setOptional(R,J,"batchingIdTexture"),ct.setValue(R,"batchingIdTexture",J._indirectTexture,z),ct.setOptional(R,J,"batchingColorTexture"),J._colorsTexture!==null&&ct.setValue(R,"batchingColorTexture",J._colorsTexture,z));const ji=ne.morphAttributes;if((ji.position!==void 0||ji.normal!==void 0||ji.color!==void 0)&&X.update(J,ne,Kt),(qi||Oe.receiveShadow!==J.receiveShadow)&&(Oe.receiveShadow=J.receiveShadow,ct.setValue(R,"receiveShadow",J.receiveShadow)),(ee.isMeshStandardMaterial||ee.isMeshLambertMaterial||ee.isMeshPhongMaterial)&&ee.envMap===null&&j.environment!==null&&(xt.envMapIntensity.value=j.environmentIntensity),xt.dfgLUT!==void 0&&(xt.dfgLUT.value=Iy()),qi){if(ct.setValue(R,"toneMappingExposure",P.toneMappingExposure),Oe.needsLights&&qp(xt,In),ye&&ee.fog===!0&&_e.refreshFogUniforms(xt,ye),_e.refreshMaterialUniforms(xt,ee,ce,re,T.state.transmissionRenderTarget[C.id]),Oe.needsLights&&Oe.lightProbeGrid){const ut=Oe.lightProbeGrid;xt.probesSH.value=ut.texture,xt.probesMin.value.copy(ut.boundingBox.min),xt.probesMax.value.copy(ut.boundingBox.max),xt.probesResolution.value.copy(ut.resolution)}$s.upload(R,Lh(Oe),xt,z)}if(ee.isShaderMaterial&&ee.uniformsNeedUpdate===!0&&($s.upload(R,Lh(Oe),xt,z),ee.uniformsNeedUpdate=!1),ee.isSpriteMaterial&&ct.setValue(R,"center",J.center),ct.setValue(R,"modelViewMatrix",J.modelViewMatrix),ct.setValue(R,"normalMatrix",J.normalMatrix),ct.setValue(R,"modelMatrix",J.matrixWorld),ee.uniformsGroups!==void 0){const ut=ee.uniformsGroups;for(let _r=0,Nn=ut.length;_r<Nn;_r++){const Ih=ut[_r];me.update(Ih,Kt),me.bind(Ih,Kt)}}return Kt}function qp(C,j){C.ambientLightColor.needsUpdate=j,C.lightProbe.needsUpdate=j,C.sunLights.needsUpdate=j,C.sunLightShadows.needsUpdate=j,C.directionalLights.needsUpdate=j,C.directionalLightShadows.needsUpdate=j,C.pointLights.needsUpdate=j,C.pointLightShadows.needsUpdate=j,C.spotLights.needsUpdate=j,C.spotLightShadows.needsUpdate=j,C.rectAreaLights.needsUpdate=j,C.hemisphereLights.needsUpdate=j}function jp(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return B},this.getRenderTarget=function(){return Y},this.setRenderTargetTextures=function(C,j,ne){const ee=H.get(C);ee.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,ee.__autoAllocateDepthBuffer===!1&&(ee.__useRenderToTexture=!1),H.get(C.texture).__webglTexture=j,H.get(C.depthTexture).__webglTexture=ee.__autoAllocateDepthBuffer?void 0:ne,ee.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,j){const ne=H.get(C);ne.__webglFramebuffer=j,ne.__useDefaultFramebuffer=j===void 0},this.setRenderTarget=function(C,j=0,ne=0){Y=C,F=j,B=ne;let ee=null,J=!1,ye=!1;if(C){const Ae=H.get(C);if(Ae.__useDefaultFramebuffer!==void 0){b.bindFramebuffer(R.FRAMEBUFFER,Ae.__webglFramebuffer),ae.copy(C.viewport),we.copy(C.scissor),Me=C.scissorTest,b.viewport(ae),b.scissor(we),b.setScissorTest(Me),$=-1;return}else if(Ae.__webglFramebuffer===void 0)z.setupRenderTarget(C);else if(Ae.__hasExternalTextures)z.rebindTextures(C,H.get(C.texture).__webglTexture,H.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){const Ge=C.depthTexture;if(Ae.__boundDepthTexture!==Ge){if(Ge!==null&&H.has(Ge)&&(C.width!==Ge.image.width||C.height!==Ge.image.height))throw new Error("THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.");z.setupDepthRenderbuffer(C)}}const Le=C.texture;(Le.isData3DTexture||Le.isDataArrayTexture||Le.isCompressedArrayTexture)&&(ye=!0);const Ue=H.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Ue[j])?ee=Ue[j][ne]:ee=Ue[j],J=!0):C.samples>0&&z.useMultisampledRTT(C)===!1?ee=H.get(C).__webglMultisampledFramebuffer:Array.isArray(Ue)?ee=Ue[ne]:ee=Ue,ae.copy(C.viewport),we.copy(C.scissor),Me=C.scissorTest}else ae.copy(Ee).multiplyScalar(ce).floor(),we.copy(ke).multiplyScalar(ce).floor(),Me=Qe;if(ne!==0&&(ee=D),b.bindFramebuffer(R.FRAMEBUFFER,ee)&&b.drawBuffers(C,ee),b.viewport(ae),b.scissor(we),b.setScissorTest(Me),J){const Ae=H.get(C.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_CUBE_MAP_POSITIVE_X+j,Ae.__webglTexture,ne)}else if(ye){const Ae=j;for(let Le=0;Le<C.textures.length;Le++){const Ue=H.get(C.textures[Le]);R.framebufferTextureLayer(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0+Le,Ue.__webglTexture,ne,Ae)}}else if(C!==null&&ne!==0){const Ae=H.get(C.texture);R.framebufferTexture2D(R.FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,Ae.__webglTexture,ne)}$=-1};function Dh(C){const j=H.get(C);return(j.__readFormat!==C.format||j.__readType!==C.type)&&(j.__readFormat=C.format,j.__readType=C.type,j.__formatReadable=I.textureFormatReadable(C.format),j.__typeReadable=I.textureTypeReadable(C.type)),j}this.readRenderTargetPixels=function(C,j,ne,ee,J,ye,Ae,Le=0){if(!(C&&C.isWebGLRenderTarget)){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ue=H.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ue=Ue[Ae]),Ue){b.bindFramebuffer(R.FRAMEBUFFER,Ue);try{const Ge=C.textures[Le],Ye=Ge.format,et=Ge.type;C.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Le);const ze=Dh(Ge);if(ze.__formatReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(ze.__typeReadable===!1){it("WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}j>=0&&j<=C.width-ee&&ne>=0&&ne<=C.height-J&&R.readPixels(j,ne,ee,J,Re.convert(Ye),Re.convert(et),ye)}finally{const Ge=Y!==null?H.get(Y).__webglFramebuffer:null;b.bindFramebuffer(R.FRAMEBUFFER,Ge)}}},this.readRenderTargetPixelsAsync=async function(C,j,ne,ee,J,ye,Ae,Le=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ue=H.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&Ae!==void 0&&(Ue=Ue[Ae]),Ue)if(j>=0&&j<=C.width-ee&&ne>=0&&ne<=C.height-J){b.bindFramebuffer(R.FRAMEBUFFER,Ue);const Ge=C.textures[Le],Ye=Ge.format,et=Ge.type;C.textures.length>1&&R.readBuffer(R.COLOR_ATTACHMENT0+Le);const ze=Dh(Ge);if(ze.__formatReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(ze.__typeReadable===!1)throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const ht=R.createBuffer();R.bindBuffer(R.PIXEL_PACK_BUFFER,ht),R.bufferData(R.PIXEL_PACK_BUFFER,ye.byteLength,R.STREAM_READ),R.readPixels(j,ne,ee,J,Re.convert(Ye),Re.convert(et),0),R.bindBuffer(R.PIXEL_PACK_BUFFER,null);const yt=Y!==null?H.get(Y).__webglFramebuffer:null;b.bindFramebuffer(R.FRAMEBUFFER,yt);const pt=R.fenceSync(R.SYNC_GPU_COMMANDS_COMPLETE,0);return R.flush(),await tm(R,pt,4),R.bindBuffer(R.PIXEL_PACK_BUFFER,ht),R.getBufferSubData(R.PIXEL_PACK_BUFFER,0,ye),R.bindBuffer(R.PIXEL_PACK_BUFFER,null),R.deleteBuffer(ht),R.deleteSync(pt),ye}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,j=null,ne=0){const ee=Math.pow(2,-ne),J=Math.floor(C.image.width*ee),ye=Math.floor(C.image.height*ee),Ae=j!==null?j.x:0,Le=j!==null?j.y:0;z.setTexture2D(C,0),R.copyTexSubImage2D(R.TEXTURE_2D,ne,0,0,Ae,Le,J,ye),b.unbindTexture()},this.copyTextureToTexture=function(C,j,ne=null,ee=null,J=0,ye=0){let Ae,Le,Ue,Ge,Ye,et,ze,ht,yt;const pt=C.isCompressedTexture?C.mipmaps[ye]:C.image;if(ne!==null)Ae=ne.max.x-ne.min.x,Le=ne.max.y-ne.min.y,Ue=ne.isBox3?ne.max.z-ne.min.z:1,Ge=ne.min.x,Ye=ne.min.y,et=ne.isBox3?ne.min.z:0;else{const xt=Math.pow(2,-J);Ae=Math.floor(pt.width*xt),Le=Math.floor(pt.height*xt),C.isDataArrayTexture?Ue=pt.depth:C.isData3DTexture?Ue=Math.floor(pt.depth*xt):Ue=1,Ge=0,Ye=0,et=0}ee!==null?(ze=ee.x,ht=ee.y,yt=ee.z):(ze=0,ht=0,yt=0);const ft=Re.convert(j.format),gt=Re.convert(j.type);let Oe;j.isData3DTexture?(z.setTexture3D(j,0),Oe=R.TEXTURE_3D):j.isDataArrayTexture||j.isCompressedArrayTexture?(z.setTexture2DArray(j,0),Oe=R.TEXTURE_2D_ARRAY):(z.setTexture2D(j,0),Oe=R.TEXTURE_2D),b.activeTexture(R.TEXTURE0),b.pixelStorei(R.UNPACK_FLIP_Y_WEBGL,j.flipY),b.pixelStorei(R.UNPACK_PREMULTIPLY_ALPHA_WEBGL,j.premultiplyAlpha),b.pixelStorei(R.UNPACK_ALIGNMENT,j.unpackAlignment);const It=b.getParameter(R.UNPACK_ROW_LENGTH),dn=b.getParameter(R.UNPACK_IMAGE_HEIGHT),Kt=b.getParameter(R.UNPACK_SKIP_PIXELS),yi=b.getParameter(R.UNPACK_SKIP_ROWS),qi=b.getParameter(R.UNPACK_SKIP_IMAGES);b.pixelStorei(R.UNPACK_ROW_LENGTH,pt.width),b.pixelStorei(R.UNPACK_IMAGE_HEIGHT,pt.height),b.pixelStorei(R.UNPACK_SKIP_PIXELS,Ge),b.pixelStorei(R.UNPACK_SKIP_ROWS,Ye),b.pixelStorei(R.UNPACK_SKIP_IMAGES,et);const In=C.isDataArrayTexture||C.isData3DTexture,ct=j.isDataArrayTexture||j.isData3DTexture;if(C.isDepthTexture){const xt=H.get(C),ji=H.get(j),ut=H.get(xt.__renderTarget),_r=H.get(ji.__renderTarget);b.bindFramebuffer(R.READ_FRAMEBUFFER,ut.__webglFramebuffer),b.bindFramebuffer(R.DRAW_FRAMEBUFFER,_r.__webglFramebuffer);for(let Nn=0;Nn<Ue;Nn++)In&&(R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,H.get(C).__webglTexture,J,et+Nn),R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,H.get(j).__webglTexture,ye,yt+Nn)),R.blitFramebuffer(Ge,Ye,Ae,Le,ze,ht,Ae,Le,R.DEPTH_BUFFER_BIT,R.NEAREST);b.bindFramebuffer(R.READ_FRAMEBUFFER,null),b.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else if(J!==0||C.isRenderTargetTexture||H.has(C)){const xt=H.get(C),ji=H.get(j);b.bindFramebuffer(R.READ_FRAMEBUFFER,N),b.bindFramebuffer(R.DRAW_FRAMEBUFFER,O);for(let ut=0;ut<Ue;ut++)In?R.framebufferTextureLayer(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,xt.__webglTexture,J,et+ut):R.framebufferTexture2D(R.READ_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,xt.__webglTexture,J),ct?R.framebufferTextureLayer(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,ji.__webglTexture,ye,yt+ut):R.framebufferTexture2D(R.DRAW_FRAMEBUFFER,R.COLOR_ATTACHMENT0,R.TEXTURE_2D,ji.__webglTexture,ye),J!==0?R.blitFramebuffer(Ge,Ye,Ae,Le,ze,ht,Ae,Le,R.COLOR_BUFFER_BIT,R.NEAREST):ct?R.copyTexSubImage3D(Oe,ye,ze,ht,yt+ut,Ge,Ye,Ae,Le):R.copyTexSubImage2D(Oe,ye,ze,ht,Ge,Ye,Ae,Le);b.bindFramebuffer(R.READ_FRAMEBUFFER,null),b.bindFramebuffer(R.DRAW_FRAMEBUFFER,null)}else ct?C.isDataTexture||C.isData3DTexture?R.texSubImage3D(Oe,ye,ze,ht,yt,Ae,Le,Ue,ft,gt,pt.data):j.isCompressedArrayTexture?R.compressedTexSubImage3D(Oe,ye,ze,ht,yt,Ae,Le,Ue,ft,pt.data):R.texSubImage3D(Oe,ye,ze,ht,yt,Ae,Le,Ue,ft,gt,pt):C.isDataTexture?R.texSubImage2D(R.TEXTURE_2D,ye,ze,ht,Ae,Le,ft,gt,pt.data):C.isCompressedTexture?R.compressedTexSubImage2D(R.TEXTURE_2D,ye,ze,ht,pt.width,pt.height,ft,pt.data):R.texSubImage2D(R.TEXTURE_2D,ye,ze,ht,Ae,Le,ft,gt,pt);b.pixelStorei(R.UNPACK_ROW_LENGTH,It),b.pixelStorei(R.UNPACK_IMAGE_HEIGHT,dn),b.pixelStorei(R.UNPACK_SKIP_PIXELS,Kt),b.pixelStorei(R.UNPACK_SKIP_ROWS,yi),b.pixelStorei(R.UNPACK_SKIP_IMAGES,qi),ye===0&&j.generateMipmaps&&R.generateMipmap(Oe),b.unbindTexture()},this.initRenderTarget=function(C){H.get(C).__webglFramebuffer===void 0&&z.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?z.setTextureCube(C,0):C.isData3DTexture?z.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?z.setTexture2DArray(C,0):z.setTexture2D(C,0),b.unbindTexture()},this.resetState=function(){F=0,B=0,Y=null,b.reset(),De.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return bi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorSpace=Ze._getDrawingBufferColorSpace(e),t.unpackColorSpace=Ze._getUnpackColorSpace()}}const Uy=/^(ARTICLE|ASIDE|BLOCKQUOTE|DIV|FOOTER|H[1-6]|HEADER|MAIN|NAV|P|SECTION|SPAN)$/,Vu=["flex-direction","flex-wrap","align-items","align-content","justify-items","justify-content","row-gap","column-gap","grid-template-columns","grid-template-rows","grid-template-areas","grid-auto-flow","grid-auto-columns","grid-auto-rows"],Wu=["top","right","bottom","left"],Oy=32,Ks=new WeakMap,rr=new WeakMap,wl=new WeakMap,ky=12,Gu=new WeakMap,Fy=159;let Zs;const Js=()=>{if(Zs!==void 0)return Zs;const n=/Chrom(?:e|ium)\/(\d+)/.exec(navigator.userAgent)?.[1];if(n&&+n<Fy)return Zs=!1;const e=document.createElement("canvas");return e.setAttribute("content","drawable"),Zs=e.content==="drawable"&&"drawElementImage"in CanvasRenderingContext2D.prototype};function Qs(n){return!Js()||n.ownerDocument!==document||!Uy.test(n.tagName)||rr.has(n)||n.shadowRoot||n.localName.includes("-")&&!Ks.has(n)?!1:!n.querySelector("iframe,object,embed,curved-3d")}const By=n=>performance.now()<(wl.get(n)?.at??0),qu=n=>rr.get(n),Ml=n=>!(n instanceof SVGElement)&&getComputedStyle(n).backfaceVisibility==="hidden",ju=n=>{const e=[n,...[...n.getElementsByTagName("*")].filter(i=>!i.ownerSVGElement).slice(0,60)],t=n.getBoundingClientRect();return[[n.nextElementSibling?.getBoundingClientRect()?.y??0],...e.map(i=>{const{x:r,y:s,width:a,height:o}=i.getBoundingClientRect();return i===n?[r,s,a,o]:[r-t.x,s-t.y,a,o]})]},Xu=(n,e)=>n.x<e.x+e.w&&e.x<n.x+n.w&&n.y<e.y+e.h&&e.y<n.y+n.h,zy=(n,e)=>n.length!==e.length||n.some((t,i)=>t.some((r,s)=>Math.abs(r-e[i][s])>.75));class Mh{constructor(e,t){this.element=e,this.scale=t,this.was=[e.clientWidth,e.clientHeight],this.root=Ks.get(e)??e.attachShadow({mode:"closed"}),Ks.set(e,this.root),this.root.innerHTML='<div><canvas content="drawable"><div drawable><div><slot></slot></div></div></canvas></div>',this.place=this.root.firstElementChild,this.canvas=this.root.querySelector("canvas"),this.frame=this.canvas.firstElementChild,this.inner=this.frame.firstElementChild,this.pen=this.canvas.getContext("2d"),this.canvas.addEventListener("paint",this.paint),this.sizes=new ResizeObserver(()=>this.fit())}element;scale;w=0;h=0;room={x:0,y:0};version=0;dead=!1;canvas;pen;place;frame;inner;root;sizes;lent=[];was;pictures;static of(e,t,i,r){if(!Qs(e))return null;const s=f=>(rr.set(e,f),null),a=wl.get(e)??{times:0},o=f=>a.times>=ky?s(f):(wl.set(e,{at:performance.now()+700,times:a.times+1}),null),l=getComputedStyle(e);if(/inline$|contents|list-item|table/.test(l.display)||l.columnCount!=="auto")return s(l.display);const h=[];for(const[f,v]of t.entries()){if(v.kind!=="image"||!v.element)continue;let m=v.element;if(v.live){const y=v.live.tagName==="VIDEO"&&$d(v.live)||v.live;if(!on(v.live))return v.live.tagName==="VIDEO"?o("film"):s("canvas");if(y.tagName==="VIDEO"&&y===v.live)continue;m=y}else{if(!/^https?:/.test(v.src)||new URL(v.src).origin===location.origin)continue;if(!i.get(v.src))return i.known(v.src)?s("picture"):o("picture");if(m.tagName==="IMG"){const y=m;if(y.crossOrigin===null&&(y.crossOrigin="anonymous"),!y.complete)return o("picture");continue}}const g=t.slice(f+1).some(y=>y.alpha>.02&&y.kind!=="shadow"&&Xu(y,v)&&!(y.kind==="image"&&y.live));if(g&&t.slice(0,f).some(y=>y.kind==="fill"&&y.element!==e&&y.alpha>.02&&!/, 0\)$|transparent/.test(y.paint)&&Xu(y,v)))return s("between");const{width:w,height:S}=m.getBoundingClientRect();h.push({op:v,at:m,w,h:S,under:g})}if(Ml(e))return s("backface");for(const f of e.querySelectorAll("*")){const{position:v}=getComputedStyle(f);if(v==="fixed"||v==="sticky")return s(v);if(Ml(f))return s("backface");if(f.localName.includes("-")||f.shadowRoot&&!Ks.has(f))return s("component")}const u=document.activeElement,c=ju(e),d=(f,v=0,m=0)=>{const g=new Mh(e,r);g.lent=h,g.pictures=i,g.lay(l,f,v,m);const w=ju(e);if(!zy(c,w))return g;if(g.dispose(),f||v||m||l.display!=="block")return null;const[S,y]=[(w[2]?.[1]??0)-(c[2]?.[1]??0),c[0][0]-w[0][0]+w[1][1]-c[1][1]];return S>0||y>0?d(!1,Math.max(0,S),Math.max(0,y)):null},p=d(!1)??d(!0);return u!==document.activeElement&&u?.focus?.({preventScroll:!0}),p?(p.sizes.observe(p.inner),p.canvas.requestPaint(),p):s("lies elsewhere")}lay(e,t,i,r){const{element:s,canvas:a,frame:o,inner:l}=this,[h,u]=this.was,c=s.getBoundingClientRect(),d=e.overflowX==="visible"&&e.overflowY==="visible"?Math.max(0,Math.min(Oy,c.left+scrollX,document.documentElement.clientWidth-c.right)):0;this.room={x:d,y:d};const p=Object.fromEntries(Wu.map(m=>[m,parseFloat(e.getPropertyValue(`padding-${m}`))||0])),f=/^(-webkit-)?(flow-root|block|inline-block)$/.test(e.display),v=Vu.map(m=>`${m}:inherit`).join(";");this.place.style.cssText=`display:flow-root;flex:none;align-self:flex-start;justify-self:start;grid-area:1/1;position:relative;width:${h}px;height:${u}px;margin:${i-p.top}px ${-p.right}px ${r-p.bottom}px ${-p.left}px;min-width:0;max-width:none;max-height:none;`,a.style.cssText=`display:block;position:absolute;left:${-d}px;top:${-d}px;width:${h+d*2}px;height:${u+d*2}px;max-width:none;max-height:none;`;for(const m of Vu)a.style.setProperty(m,f?"normal":e.getPropertyValue(m));o.style.cssText=`box-sizing:border-box;width:${h+d*2}px;padding:${d}px;${t?`height:${u+d*2}px;`:""}${v}`,l.style.cssText=`box-sizing:border-box;margin-top:${-i}px;width:${h}px;${t?"height:100%":`min-height:${u}px`};padding:${Wu.map(m=>`${p[m]}px`).join(" ")};display:${f?"flow-root":e.display.replace("inline-","")};${e.position!=="static"||e.transform!=="none"?"position:relative;":""}${e.perspective!=="none"?`perspective:${e.perspective};perspective-origin:${e.perspectiveOrigin};`:""}${e.transformStyle==="preserve-3d"?"transform-style:preserve-3d;":""}${v}`,this.size(h,u),this.over=l.offsetHeight-u}over=0;size(e,t){const{canvas:i,room:r,scale:s}=this;[this.w,this.h]=[e+r.x*2,t+r.y*2],i.width=Math.max(1,Math.round(this.w*s)),i.height=Math.max(1,Math.round(this.h*s))}fit(){const{inner:e,canvas:t,room:i}=this,r=e.offsetHeight-this.over+i.y*2;this.dead||Math.abs(r-this.h)<1||(t.style.height=`${r}px`,this.place.style.height=`${r-i.y*2}px`,this.size(this.w-i.x*2,r-i.y*2),t.requestPaint())}missed=0;paint=()=>{const{pen:e,canvas:t,frame:i,w:r,h:s,scale:a}=this;if(!this.dead){e.setTransform(1,0,0,1,0,0),e.clearRect(0,0,t.width,t.height);try{const o=this.lent.length?i.getBoundingClientRect():null;this.lend(o,!0),e.drawElementImage(i,0,0,r*a,s*a),t.clearElementGeometry?.(i),this.lend(o,!1),this.missed=0}catch(o){return!this.element.checkVisibility()||++this.missed<20?void requestAnimationFrame(()=>this.again()):(rr.set(this.element,String(o)),void requestAnimationFrame(()=>this.dispose()))}this.version++}};lend(e,t){if(!e)return;const{pen:i,scale:r,pictures:s}=this;for(const{op:a,at:o,w:l,h,under:u}of this.lent){if(u!==t||!o.isConnected)continue;const c=o.getBoundingClientRect();if(c.width<1||c.height<1||l<1||h<1)continue;const[d,p]=[c.width/l,c.height/h];i.save(),i.setTransform(r*d,0,0,r*p,(c.x-e.x)*r,(c.y-e.y)*r),i.translate(-a.x,-a.y),an(i,a,r,s),i.restore()}}get playing(){return this.lent.some(({op:e})=>!!e.live)}again(){this.dead||this.canvas.requestPaint()}looked=performance.now();get unsafe(){return performance.now()-this.looked<700||(this.looked=performance.now(),![this.element,...this.element.querySelectorAll("*")].some(Ml))?!1:(rr.set(this.element,"backface"),!0)}get burst(){if(this.inner.scrollWidth<=this.inner.offsetWidth+1||getComputedStyle(this.element).overflowX!=="visible")return!1;const e=(Gu.get(this.element)??0)+1;return Gu.set(this.element,e),e>6&&rr.set(this.element,"burst"),!0}dispose(){this.dead||(this.dead=!0,this.sizes.disconnect(),this.canvas.removeEventListener("paint",this.paint),this.root.replaceChildren(document.createElement("slot")))}}const rt=new Map,$u=new WeakMap,sr=new WeakSet,bl=12,Yu=260,Ku=2e4;let Sl=0;const ea=n=>Sl=Math.max(Sl,performance.now()+n),Hi=new Set,Zu=n=>parseFloat(/scale\(([\d.]+)/.exec(n.style.transform)?.[1]??"1");function El(n){for(const e of Hi)if(!e.isConnected||Zu(e)>=.98)Hi.delete(e);else if(n.contains(e)||e.contains(n))return!0;return!1}const Ju=(n,e)=>n.width>=4&&n.height>=4&&n.height<=Math.max(420,Math.min(640,e.innerHeight*.7))&&n.width*n.height<=Math.min(42e4,e.innerWidth*e.innerHeight*.35);function Qu(n,e=!1){const t=n.ownerDocument.defaultView,i=n.closest("svg")?.parentElement??n;let r=e?i:i.parentElement;for(;r&&(r.matches("span,b,i,em,strong,small,a,button")||sr.has(r)||!r.getClientRects().length);)r=r.parentElement;if(!r||r.matches("body,html,main"))return null;let s=r.getBoundingClientRect();if(!Ju(s,t))return null;for(let a=e?null:r.parentElement;a&&!a.matches("body,html,main,header,nav,section,article,footer,li,a,button");a=a.parentElement){const o=a.getBoundingClientRect(),{backgroundColor:l,borderTopWidth:h,boxShadow:u}=t.getComputedStyle(a);if(!Ju(o,t)||o.height>s.height*1.25+8||u!=="none"||h!=="0px"||!/transparent|, 0\)$/.test(l))break;[r,s]=[a,o]}return r}const ar=n=>{for(let e=n;e&&rt.size;e=e.parentElement)if(rt.has(e))return e;return null},Hy=n=>rt.has(n);function ed(n,e,t=!1){if(!n?.isConnected)return null;const i=performance.now(),r=ar(n);if(r){const h=rt.get(r),{width:u,height:c}=r.getBoundingClientRect();return h.bursts>=99||Math.abs(u-h.w)<1.5&&Math.abs(c-h.h)<1.5?(i-h.last>Yu&&h.bursts++,Object.assign(h,{dirty:!0,last:i}),"known"):(rt.delete(r),sr.add(r),"found")}if(i<Sl)return null;const s=Qu(n,t);if(!s||El(s))return null;const{width:a,height:o}=s.getBoundingClientRect(),l=$u.get(s);if(!l)return $u.set(s,{since:i,last:i,bursts:1,w:a,h:o}),null;if(Math.abs(l.w-a)>1.5||Math.abs(l.h-o)>1.5)return l.bursts>1&&sr.add(s),Object.assign(l,{w:a,h:o,last:i}),null;if(i-l.last>Yu&&Object.assign(l,{bursts:l.bursts+1,since:i}),l.last=i,l.bursts<2?!(i-l.since>200&&e(s)):t&&!e(s))return null;if(rt.size>=bl){const[h]=[...rt].sort((u,c)=>u[1].last-c[1].last)[0];if(i-rt.get(h).last<Ku/2)return null;rt.delete(h)}for(const h of rt.keys())s.contains(h)&&rt.delete(h);return rt.set(s,{dirty:!0,w:a,h:o,last:i,bursts:l.bursts}),"found"}const or=new Map,td=3,Vy=({width:n,height:e},t)=>n>=4&&e>=4&&e<=Math.max(640,t.innerHeight*.7)&&n*e<=Math.max(42e4,t.innerWidth*t.innerHeight*.35);function Wy(n,e){const t=n.ownerDocument.defaultView,i=performance.now(),r=n.closest("svg")??n,s=c=>!!c&&!c.matches("body,html,main")&&!sr.has(c)&&Vy(c.getBoundingClientRect(),t),a=r.getBoundingClientRect(),o=c=>{const{left:d,top:p,right:f,bottom:v}=c.getBoundingClientRect();return c===r||a.left>d-24&&a.right<f+24&&a.top>p-24&&a.bottom<v+24};let l=[Qu(n),r.parentElement,r].find(c=>s(c)&&o(c)&&e(c))??null;if(!l){for(const[c,d]of or)(i-d>1500||!c.isConnected)&&or.delete(c);if(or.set(r,i),or.size<td)return!1;for(let c=r.parentElement;c&&s(c);c=c.parentElement)if(!([...or.keys()].filter(d=>c.contains(d)).length<td)){l=c;break}if(!l)return!1;or.clear()}if(rt.has(l)||El(l))return!1;const{width:h,height:u}=l.getBoundingClientRect();for(const c of rt.keys())if(c.contains(l))return!1;for(const c of rt.keys())l.contains(c)&&rt.delete(c);if(rt.size>=bl){const[c]=[...rt].sort((d,p)=>d[1].last-p[1].last)[0];if(i-rt.get(c).last<700)return!1;rt.delete(c)}return rt.set(l,{dirty:!0,w:h,h:u,last:i,bursts:1}),!0}const Tl=new WeakMap,Gy=650;function qy(n){const e=n.ownerDocument.defaultView;for(let t=(n.closest("svg")??n).parentElement;t&&!t.matches("body,html,main");t=t.parentElement){if(sr.has(t)||!Qs(t))continue;const{width:i,height:r}=t.getBoundingClientRect();if(!(i<4||r<4)){if(i>e.innerWidth*1.3||r>e.innerHeight*1.6)return null;if(!(Tl.get(t)?.sum||e.getComputedStyle(t).position==="sticky"))return t}}return null}function jy(n){if(!Js()||ar(n))return!1;const e=performance.now(),t=Tl.get(n)??{last:e,sum:0};if(Tl.set(n,t),e-t.last<240&&(t.sum+=e-t.last),t.last=e,t.sum<Gy)return!1;const i=qy(n);if(!i||El(i))return!1;for(const a of rt.keys())i.contains(a)&&rt.delete(a);if(rt.size>=bl*2)return!1;const{width:r,height:s}=i.getBoundingClientRect();return rt.set(i,{dirty:!0,w:r,h:s,last:e,bursts:99}),!0}function Xy(n){(rt.get(n)?.bursts??0)<99||(rt.delete(n),sr.add(n))}function $y(){for(const[n,{last:e,bursts:t}]of rt)(!n.isConnected||t<3&&performance.now()-e>Ku)&&rt.delete(n)}function Yy(n){const e=rt.get(n),t=!e||e.dirty;return e&&(e.dirty=!1),t||n.getAnimations({subtree:!0}).some(tn)}const id=n=>{const e=rt.get(n);e&&(e.dirty=!0)},Vr=64,Ky=130,Zy=650,nd=4e3,rd=900,Jy=.25,Vi=new Set,ta=new Set,Qy=.01,sd=["transform","translate","scale","rotate","opacity","filter"],e_=/^(transform|translate|scale|rotate|opacity)$/,ad=n=>sd.some(e=>n.getPropertyValue(e)),t_=({style:n})=>`${n.transform}|${n.translate}|${n.scale}|${n.opacity}`;class i_{constructor(e,t,i){this.host=e,this.top=t,this.quiet=i,this.texture.minFilter=this.texture.magFilter=Et,this.texture.generateMipmaps=!1}host;top;quiet;all=[];awake=0;latest=0;looked=0;shown=0;usual=16;seen=new WeakMap;habits=new WeakSet;texture=new Yc(new Float32Array(Vr*4*4),Vr,4,ei,ci);uniforms={uActs:{value:this.texture},uActing:{value:0}};playing=[];wake(e=1500){this.awake=Math.max(this.awake,performance.now()+e),e>1e3&&(this.latest=this.awake+4e3)}get busy(){return this.playing.length>0}get leaves(){return this.playing.some(e=>e.leaving&&e.element.isConnected)}get large(){return this.all.some(({rest:e,shots:t})=>{const i=e??t[0];return(i.r-i.l)*(i.b-i.top)>innerWidth*innerHeight*.2})}note(e){if(this.quiet||!(e instanceof HTMLElement))return;const t=performance.now(),i=t_(e),r=this.seen.get(e);if(r?.key===i)return;const s=r&&t-r.at<220?r.times+1:0,a=(r?.alone??0)+(s===1&&t>this.awake?1:0);this.seen.set(e,{key:i,at:t,times:s,alone:a}),a>1&&this.habits.add(e),s>0&&t<this.awake&&this.add(e)}enter(e){const t=performance.now();if(!(this.quiet||t>this.awake)){this.awake=Math.max(this.awake,Math.min(this.latest,t+1200));for(const i of e)if(!(!(i instanceof HTMLElement)||i===this.host||!i.isConnected))for(const r of[i,...i.querySelectorAll("[style]")]){if(!(r instanceof HTMLElement)||!ad(r.style))continue;const{opacity:s,transform:a,translate:o}=getComputedStyle(r),l=a!=="none"||o!=="none";(parseFloat(s)<.6||l&&(r.style.willChange||n_(r)))&&this.add(r)}}}add(e){if(this.all.length>=Vr||Vi.has(e)||this.habits.has(e)||!this.fits(e))return;const t={element:e,shots:[],last:Al(),rest:null,room:null,clip:null,late:!1,delay:0,doubt:null,doubts:0,leaving:!1,done:!1,stays:!1,fresh:!0},i=this.shot(e);i&&(t.shots.push(i),this.all.push(t),Vi.add(e),this.found.push(t))}found=[];fits(e){if(e.closest('[aria-hidden="true"]')||this.host.contains(e)||e===document.body||e===document.documentElement||Wr(e)||ar(e))return!1;const{width:t,height:i,top:r,bottom:s}=e.getBoundingClientRect();if(t*i<40||s<-innerHeight||r>innerHeight*4)return!1;const a=ve(e);if(a.display==="inline"||a.display==="contents"||Ll(e,a))return!1;for(let o=e;o&&o!==document.body;o=o.parentElement){const{position:l,overflowX:h}=o===e?a:getComputedStyle(o);if(l==="fixed"||l==="sticky"||o!==e&&h!=="visible"&&o.clientWidth<innerWidth*.95&&e.scrollWidth>o.clientWidth*1.3)return!1}return!0}shot(e){if(!e.isConnected)return null;const t=e.getBoundingClientRect();if(!t.width&&!t.height)return null;const i=this.top();let r=1;for(let s=e;s&&s!==document.body;s=s.parentElement){const{opacity:a}=getComputedStyle(s);a!=="1"&&(r*=parseFloat(a))}return{t:Al(),l:t.left,r:t.right,top:t.top+i,b:t.bottom+i,alpha:r}}follow(e){const t=this.looked;if(this.looked=e,e<this.awake)for(const i of document.getAnimations()){const{target:r,pseudoElement:s}=i.effect??{};if(!(r instanceof HTMLElement)||s||Vi.has(r)||!tn(i))continue;const{iterations:a,endTime:o}=i.effect.getComputedTiming();a===1/0||Number(o)>nd||Number(o)<60||i.effect.getKeyframes().some(l=>Object.keys(l).some(h=>e_.test(h)))&&this.add(r)}for(const i of this.all){const r=i.shots[i.shots.length-1],s=this.shot(i.element);if(!s){i.leaving=!0;continue}const a=s.alpha-r.alpha,o=i.shots.length>1?r.alpha-i.shots[i.shots.length-2].alpha:0;if(Math.abs(a)>.3&&a*o<0&&(i.doubt||i.last>t-1)&&!(i.doubts>3&&e-i.doubt.t>300)){i.doubts++,i.doubt??=s;continue}i.doubt=null,i.doubts=0,Math.abs(s.l-r.l)+Math.abs(s.r-r.r)+Math.abs(s.top-r.top)+Math.abs(s.b-r.b)>.05||Math.abs(s.alpha-r.alpha)>.002?(t-r.t>40&&i.shots.length>1&&i.shots.push({...r,t}),i.shots.push(s),i.last=e,i.done=i.stays=!1,i.fresh||(s.alpha<r.alpha?i.leaving||=s.alpha<i.shots[0].alpha*.6:i.leaving&&s.alpha>r.alpha+.01&&this.found.push(Object.assign(i,{leaving:!1,done:!1,stays:!1,fresh:!0,shots:[r,s],again:!0})))):i.shots.length===1&&(r.t=e),i.shots.length>400&&i.shots.splice(1,100)}}at(e,t){const{shots:i,rest:r,element:s}=e,a=i[i.length-1],o=t-e.delay;if(i.length>1&&o<a.t){let h=i.length-1;for(;h>0&&i[h-1].t>o;)h--;const[u,c]=[i[Math.max(0,h-1)],i[h]];return u===c||c.t-u.t<.1?c:r_(u,c,Math.max(0,Math.min(1,(o-u.t)/(c.t-u.t))))}if(e.leaving)return a;const l=s_(a,r);return l&&i.length>1&&t-e.last>Ky?null:(t-Math.max(...this.all.map(h=>h.last))<Zy||s.isConnected&&s.getAnimations().some(tn))&&t-i[0].t<nd+e.delay?a:(l||this.habits.add(s),e.stays=!l,null)}show(e,t,i){const{playing:r}=this,s=this.texture.image.data;let a=!1;const o=e-this.shown,l=Math.max(0,o-Math.max(34,this.usual*1.6));if(o<400&&(this.usual+=(o-this.usual)*.15),this.shown=e,!l)for(const h of r)h.late&&h.shots.length>2&&(h.delay=Math.max(0,h.delay-o*Jy));if(l&&l<1e3)for(const h of r)h.late&&!h.done&&(h.delay=Math.min(rd,h.delay+l)),h.last=Math.min(e,h.last+l);return r.forEach((h,u)=>{const c=h.rest,d=h.done?null:this.at(h,e);d||(h.done=!0);const p=(g,...w)=>s.set(w,(g*Vr+u)*4),f=d??(h.stays?h.shots[h.shots.length-1]:c),v=h.room;p(0,v.x,v.y,v.x+v.w,v.y+v.h),p(1,(f.l+f.r-c.l-c.r)/2,(f.top+f.b-c.top-c.b)/2,(f.r-f.l)/Math.max(.01,c.r-c.l),(f.b-f.top)/Math.max(.01,c.b-c.top));const{clip:m}=h;m?p(2,m.x-t,m.y+i,m.x+m.w-t,m.y+m.h+i):p(2,-1e6,-1e6,1e6,1e6),p(3,c.alpha>.01?Math.min(1,f.alpha/c.alpha):f.alpha,(c.l+c.r)/2-t,(c.top+c.b)/2+i,0)}),r.length&&r.every(h=>h.done||h.leaving&&(!h.element.isConnected||e-h.last>400))&&(a=!0),this.uniforms.uActing.value=r.length,this.texture.needsUpdate=r.length>0,a}play(e,t){const i=Al();for(const r of e)r.fresh=!1,r.delay=t?Math.min(rd,Math.max(0,i-r.shots[0].t)):0,r.late=t;this.playing=[...this.playing.filter(r=>!e.includes(r)),...e].sort((r,s)=>r.element.compareDocumentPosition(s.element)&Node.DOCUMENT_POSITION_PRECEDING?1:-1).slice(0,Vr),this.found=this.found.filter(r=>!e.includes(r))}clear(e=this.all){const t=new Set(e);for(const{element:i}of t)Vi.delete(i),ta.delete(i);this.all=this.all.filter(i=>!t.has(i)),this.found=this.found.filter(i=>!t.has(i)),this.playing=this.playing.filter(i=>!t.has(i)),this.playing.length||(this.uniforms.uActing.value=0)}rested(e,t=null){if(!this.all.length)return e();const i=!!t,r=t?this.all.filter(a=>t.some(o=>a.element.contains(o.element))):this.all,s=[];if(!t){ta.clear();for(const{element:a,leaving:o}of this.all)o&&ta.add(a)}for(const{element:a}of r){if(!a.isConnected)continue;const o=a.getAnimations().filter(c=>{const d=c.effect?.getComputedTiming();return d&&d.iterations!==1/0&&tn(c)});for(const c of o){const d=c.currentTime;c.currentTime=i?0:Number(c.effect.getComputedTiming().endTime)-Qy,s.push(()=>c.currentTime=d)}if(o.some(c=>"transitionProperty"in c)||!ad(a.style))continue;const l=a.getAttribute("style"),{style:h}=a,u=[["transition","none"]];for(const c of sd)h.getPropertyValue(c)&&u.push([c,c==="opacity"?"1":"none"]);for(const[c,d]of u)h.setProperty(c,d,"important");s.push(()=>{const c=()=>l===null?a.removeAttribute("style"):a.setAttribute("style",l);c(),h.setProperty("transition","none","important"),a.getBoundingClientRect(),c()})}try{const a=e();for(const o of t??this.all)o.rest&&!o.again||(o.again=!1,o.rest=this.shot(o.element),o.clip=this.clipOf(o.element));return a}finally{for(const a of s)a()}}clipOf(e){let t=null;for(let i=e.parentElement;i&&i!==document.body;i=i.parentElement){const{overflowX:r,overflowY:s}=getComputedStyle(i);if(r==="visible"&&s==="visible")continue;const a=i.getBoundingClientRect();if(a.width>innerWidth*.97)continue;const o=t??{l:-1e6,t:-1e6,r:1e6,b:1e6},l=this.top();r!=="visible"&&([o.l,o.r]=[Math.max(o.l,a.left),Math.min(o.r,a.right)]),s!=="visible"&&([o.t,o.b]=[Math.max(o.t,a.top+l),Math.min(o.b,a.bottom+l)]),t=o}return t&&{x:t.l,y:t.t,w:t.r-t.l,h:t.b-t.t}}dispose(){this.clear(),this.texture.dispose()}}const n_=n=>{const{left:e,right:t}=n.getBoundingClientRect();return e>=innerWidth*.98||t<=innerWidth*.02},Al=()=>Number(document.timeline.currentTime??performance.now()),r_=(n,e,t)=>({t:n.t+(e.t-n.t)*t,l:n.l+(e.l-n.l)*t,r:n.r+(e.r-n.r)*t,top:n.top+(e.top-n.top)*t,b:n.b+(e.b-n.b)*t,alpha:n.alpha+(e.alpha-n.alpha)*t}),s_=(n,e)=>Math.abs(n.l-e.l)+Math.abs(n.r-e.r)+Math.abs(n.top-e.top)+Math.abs(n.b-e.b)<1.5&&Math.abs(n.alpha-e.alpha)<.02,Rl=20,od=n=>n.ownerDocument.defaultView;function lr(n){const{transform:e,translate:t}=od(n).getComputedStyle(n),i=Vt(n),r={x:0,y:0};if(e&&e!=="none"){const s=/matrix(3d)?\(([^)]+)\)/.exec(e);if(!s)return null;const a=s[2].split(",").map(Number),[o,l,h,u,c,d]=s[1]?[a[0],a[1],a[4],a[5],a[12],a[13]]:a;if(Math.abs(o-1)>.001||Math.abs(u-1)>.001||Math.abs(l)>.001||Math.abs(h)>.001)return null;[r.x,r.y]=[c*i,d*i]}if(t&&t!=="none"){const{offsetWidth:s=0,offsetHeight:a=0}=n,[o,l="0"]=t.split(" "),h=(u,c)=>i*(parseFloat(u)||0)*(u.endsWith("%")?c/100:1);r.x+=h(o,s),r.y+=h(l,a)}return r}const en=new Map,Cl=new WeakMap,ld=500;function a_(n){const{transform:e,translate:t,opacity:i,filter:r,scale:s}=n.style??{},a=`${e} ${t}`,o=`${i} ${r} ${s}`,l=performance.now(),h=Cl.get(n);if(h?.at===a&&h.look===o)return!1;if(!h||l-h.since>ld||h.look!==o)return en.delete(n),Cl.set(n,{at:a,look:o,since:l,times:1,looked:h&&h.look!==o?l:h?.looked??0}),!1;if(Object.assign(h,{at:a,since:l,times:h.times+1}),h.times<4||l-h.looked<600)return!1;const u=!en.has(n);return en.set(n,l),u}const o_=n=>en.has(n)||(Cl.get(n)?.times??0)>1;function l_(){let n=!1;for(const[e,t]of en)performance.now()-t<ld&&e.isConnected||(en.delete(e),n=!0);return n}const tn=({playState:n,timeline:e})=>n==="running"&&!(e&&"source"in e)&&!(e&&"subject"in e),hd=n=>ud(n)||h_(n),h_=({element:n,slides:e})=>!!e&&n.isConnected&&(en.has(n)||n.getAnimations().some(tn));function c_(n){const e=new Set,t=new Set,i=new Map;for(const r of n.getAnimations?.()??[]){const s=r.effect;if(!tn(r)||!s?.target||s.pseudoElement||Vi.has(s.target))continue;const a=s.getKeyframes();if("transitionProperty"in r){for(const[c,d]of Object.entries(a[a.length-1]??{}))/color$|^boxShadow$/i.test(c)&&i.set(s.target,{...i.get(s.target),[c]:String(d)});const u=parseFloat(String(a[a.length-1]?.opacity??""));(u<.02||u>.98)&&i.set(s.target,{...i.get(s.target),opacity:String(u)})}const o=a.some(u=>"transform"in u||"translate"in u),l=!a.some(u=>"scale"in u||"rotate"in u||/scale|rotate|skew/.test(String(u.transform??""))),h=s.getComputedTiming().iterations===1/0;o&&l&&(h||"transitionProperty"in r)?e.add(s.target):h&&t.add(s.target)}for(const r of en.keys())r.ownerDocument===n&&!Vi.has(r)&&e.add(r);return{slides:e,idle:t,ends:i}}function Ll(n,e){if(e.transform==="none"&&e.translate==="none")return null;const t=od(n);let i=n.parentElement;for(let l=0;l<3&&i&&!/hidden|clip/.test(t.getComputedStyle(i).overflow);l++)i=i.parentElement;if(!i||i.matches("body,html,main")||!/hidden|clip/.test(t.getComputedStyle(i).overflow))return null;const r=i.getBoundingClientRect();if(r.width<160||r.height<60||r.height>t.innerHeight*.95&&r.width>t.innerWidth*.95)return null;const s=l=>l.width>r.width*.8&&l.width<r.width*1.1&&l.height<r.height*1.1,a=l=>{const[h,u]=[Math.max(...l.map(c=>c.right))-Math.min(...l.map(c=>c.left)),Math.max(...l.map(c=>c.bottom))-Math.min(...l.map(c=>c.top))];return h>r.width*1.7||u>r.height*1.7&&l.every(c=>c.height>r.height*.8)},o=l=>[...l.children].filter(h=>h.getClientRects().length&&h.getBoundingClientRect().height>20);for(const[l,h]of[[n,!0],[n.parentElement,!1]]){const u=o(l);if(u.length<2||u.length>(h?24:8)||!h&&!u.every(d=>t.getComputedStyle(d).transform!=="none"))continue;const c=u.map(d=>d.getBoundingClientRect());if(c.every(s)&&a(c))return{window:i,slides:u}}return null}const Ri=n=>n.some(e=>e.mover)?n.flatMap(e=>e.mover?[e,...e.mover.ops]:[e]):n;function Pl(n){if(!n.mover)return n;const{box:e,ride:t}=n.mover;if(t){const a=Il(n,n.mover),[o,l]=[Math.max(e.x,a.x),Math.max(e.y,a.y)];return{x:o,y:l,w:Math.max(0,Math.min(e.x+e.w,a.x+a.w)-o),h:Math.max(0,Math.min(e.y+e.h,a.y+a.h)-l)}}const i=lr(n.mover.element)??{x:0,y:0},[r,s]=[Math.max(e.x,n.x+i.x),Math.max(e.y,n.y+i.y)];return{x:r,y:s,w:Math.max(0,Math.min(e.x+e.w,n.x+i.x+n.w)-r),h:Math.max(0,Math.min(e.y+e.h,n.y+i.y+n.h)-s)}}const u_=/carousel|slider|swiper|embla|splide|slick|flickity|keen-|glide__|coverflow/i,d_=48,p_=24,f_=4e3,ia=new WeakSet,Dl=new WeakSet,Ci=new Set,cd=3,na=n=>n.ownerDocument.defaultView,hr=n=>na(n).getComputedStyle(n),ra=n=>!!n&&u_.test(`${n.getAttribute("class")??""} ${n.getAttribute("aria-roledescription")??""} ${n.getAttribute("data-slot")??""} ${n.tagName}`),sa=n=>[...n.children].filter(e=>{const{width:t,height:i}=e.getBoundingClientRect();return t>16&&i>16&&!e.matches("script,style,template")});function m_(n){return Dl.has(n)||ia.has(n)?!1:(Dl.add(n),!0)}function g_(n){const e=n.parentElement;if(!e||Ci.has(e)||e.childElementCount<2||e.childElementCount>12)return!1;const t=n.getBoundingClientRect();if(t.width<200||t.height<120||t.height>na(n).innerHeight*1.1)return!1;const i=[...e.children].filter(r=>{const s=r.getBoundingClientRect();return Math.abs(s.left-t.left)<40&&Math.abs(s.top-t.top)<40&&Math.abs(s.width-t.width)<24&&Math.abs(s.height-t.height)<24});for(const r of Ci)r.isConnected||Ci.delete(r);return i.length<2||i.length<sa(e).length||Ci.size>=cd||!i.every(r=>r.querySelector("img,video,picture")||r.matches("img,video,picture")||r.textContent.trim())||e.querySelector("iframe,canvas")?!1:(Ci.add(e),!0)}function v_(n){const e=n.childElementCount;if(e<2||e>12||Ci.size>=cd)return!1;const t=sa(n);if(t.length<2||t.some(a=>a.tagName!==t[0].tagName))return!1;const i=t[0].getBoundingClientRect();if(i.width<200||i.height<120||i.height>na(n).innerHeight*1.1||!t.every(a=>{const o=a.getBoundingClientRect();return Math.abs(o.left-i.left)<2&&Math.abs(o.top-i.top)<2&&Math.abs(o.width-i.width)<2&&Math.abs(o.height-i.height)<2}))return!1;const r=t.map(a=>parseFloat(hr(a).opacity));if(r.filter(a=>a>.98).length!==1||r.filter(a=>a<.02).length!==t.length-1)return!1;const s=t.map(a=>a.matches("img,video,picture")||!!a.querySelector("img,video,picture"));return s.some(a=>a!==s[0])||!s[0]&&!t.every(a=>a.textContent.trim())||n.querySelector("iframe,canvas")?!1:(Ci.add(n),!0)}function Wr(n){for(let e=n;e;e=e.parentElement)if(ia.has(e)||Ci.has(e))return!0;return!1}function x_(n,e,t){if(Ci.has(n)||v_(n)){const w=sa(n);if(w.length>1)return{window:n,row:n,slides:w,down:!1,native:!1,alone:!0}}const[i,r]=[e.overflowX,e.overflowY].map(w=>w!=="visible");if(!i&&!r||n.matches("html,body,main,pre,code,textarea,select,input,table,svg,button,a"))return null;const{clientWidth:s,clientHeight:a,scrollWidth:o,scrollHeight:l}=n;if(s<120||a<40)return null;const h=n.getBoundingClientRect(),u=na(n);if(h.height>u.innerHeight*1.2)return null;const c=/auto|scroll/.test(e.overflowX)&&o>s+8,d=!c&&/auto|scroll/.test(e.overflowY)&&l>a+8&&Dl.has(n),p=c||d,f=p||ia.has(n),[v,m]=[h.width,h.height];let g=n;for(let w=0;w<6;w++){const S=sa(g),y=S.filter(F=>hr(F).position!=="absolute"),_=y.length?y:S;if(!_.length)return null;const T=_.map(F=>F.getBoundingClientRect()),[M,x]=[Math.min(...T.map(F=>F.left)),Math.max(...T.map(F=>F.right))],[A,P]=[Math.min(...T.map(F=>F.top)),Math.max(...T.map(F=>F.bottom))],E=T.filter(F=>Math.min(F.bottom,T[0].bottom)-Math.max(F.top,T[0].top)>Math.min(F.height,T[0].height)*.5).length>_.length*.8,L=T.filter(F=>Math.abs(F.left-T[0].left)<24).length>_.length*.8,D=_.length>1&&E&&i&&x-M>v+8,N=_.length>1&&!D&&L&&r&&P-A>m+8;if((D||N)&&(!p||D===c)){if(_.length>d_||T.some($=>$.width<40||$.height<24))return null;const F=T.every($=>D?$.width>v*.8:$.height>m*.8);if(!f){if(g.getAnimations().some(Be=>Be.effect?.getComputedTiming().iterations===1/0)||F||N&&!F)return null;const $=[g,..._],Q=$.some(Be=>t.has(Be)),ae=Q&&$.some(Be=>Be.getAnimations().length);if(Q&&!ae)return null;const we=$.some(Be=>{const He=lr(Be);return!He||Math.abs(He.x)+Math.abs(He.y)>1}),Me=ra(n)||ra(g)||ra(n.parentElement)||ra(n.closest("[aria-roledescription]"))||/transform/.test(hr(g).willChange);if(!ae&&!we&&!Me)return null}if(n.querySelector("iframe")||Ll(g,hr(g)))return null;const B=_.map($=>{const Q=hr($);return`${Q.transform} ${Q.translate} ${Q.scale} ${Q.rotate} ${Q.opacity}`}),Y=!p&&_.length<=p_&&B.some($=>$!==B[0]);return ia.add(n),{window:n,row:g,slides:_,down:!D,native:p,alone:Y}}const[O]=[..._].sort((F,B)=>B.scrollWidth*B.scrollHeight-F.scrollWidth*F.scrollHeight);if(_.length>1&&O.getBoundingClientRect().height<(P-A)*.7)return null;g=O}return null}function y_(n){if(lr(n))return()=>{};const{style:e}=n,t=n.getAttribute("style");for(const[i,r]of[["transition","none"],["transform","none"],["scale","none"],["rotate","none"]])e.setProperty(i,r,"important");return()=>{t===null?n.removeAttribute("style"):n.setAttribute("style",t),e.setProperty("transition","none","important"),n.getBoundingClientRect(),t===null?n.removeAttribute("style"):n.setAttribute("style",t)}}function __({window:n,native:e,down:t,slides:i},r){const[s,a]=[n.getBoundingClientRect(),r.getBoundingClientRect()],o={x:a.left-s.left,y:a.top-s.top};if(Ci.has(n))return o;if(!e)return t?{x:o.x,y:0}:{x:0,y:o.y};const l=Vt(n);return{x:o.x+n.scrollLeft*l,y:o.y+n.scrollTop*l}}const w_={x:0,y:0,sx:1,sy:1,alpha:1};function aa(n){const{ride:e}=n;if(!e)return{...w_,...n.element.isConnected&&lr(n.element)};const t=performance.now(),{live:i,window:r,ref:s,rest:a,size:o}=e;if(t-i.at<3||!s.isConnected)return i;const[l,h]=[r.getBoundingClientRect(),s.getBoundingClientRect()];if(i.at=t,!h.width||!h.height)return i.alpha=0,i;const u={x:h.left-l.left-a.x,y:h.top-l.top-a.y,sx:1,sy:1,alpha:1};if(e.alone){const[c,d]=[h.width/o.w,h.height/o.h];Math.abs(c-1)>.004&&(u.sx=c),Math.abs(d-1)>.004&&(u.sy=d);const{opacity:p,visibility:f}=hr(s);u.alpha=f==="visible"?parseFloat(p):0}return(Math.abs(u.x-i.x)+Math.abs(u.y-i.y)>.2||Math.abs(u.alpha-i.alpha)>.01||Math.abs(u.sx-i.sx)>.002)&&(t-e.moved>400&&(e.began=t),e.moved=t),Object.assign(i,u)}const ud=({ride:n})=>!!n&&performance.now()-n.moved<170&&performance.now()-n.began<f_;function Il({x:n,y:e,w:t,h:i},r){const s=aa(r),a=r.ride?.slides[0]??{x:0,y:0};return{x:a.x+(n-a.x)*s.sx+s.x,y:a.y+(e-a.y)*s.sy+s.y,w:t*s.sx,h:i*s.sy}}const Nl=(n,e,t)=>{const i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)};function dd(n){let e=n;for(;e.on?.ride;)e=e.on;return e}function M_(n,e){const t=Il(dd(n),e),{box:i}=e,[r,s]=[Math.min(t.x+t.w,i.x+i.w)-Math.max(t.x,i.x),Math.min(t.y+t.h,i.y+i.h)-Math.max(t.y,i.y)],{sx:a,alpha:o}=aa(e);return Nl(.6,.95,Math.max(0,r)*Math.max(0,s)/(t.w*t.h||1))*Nl(.9,.995,a)*Nl(.6,.98,o)}const pd=(n,e)=>{const t=e.on?.top??0;return t+(n.top-t)*M_(n,e)},oa=new Map,la=new Set;function Ul(n){if(!oa.has(n)){oa.set(n,null);const e=b_(n).then(t=>{oa.set(n,t)},()=>{});la.add(e),e.finally(()=>la.delete(e))}return oa.get(n)}async function fd(n){return la.size?(await Promise.race([Promise.all(la),new Promise(e=>setTimeout(e,n))]),!0):!1}async function b_(n){const e=await fetch(n,{mode:"cors",credentials:"same-origin"});if(!e.ok)return null;const t=await e.blob();return new Promise((i,r)=>{const s=new FileReader;s.onload=()=>i(s.result),s.onerror=r,s.readAsDataURL(t)})}const S_="html,body,main,table,thead,tbody,tr,td,th,option,optgroup,br,hr,path,code:not(pre code),mark,colgroup,iframe,li:has(>ul)";class E_{constructor(e,t,i){this.view=t,this.k=e.height??1;for(const{at:r,by:s}of e.raise??[])for(const a of i.querySelectorAll(r))this.raised.set(a,s);this.flat=e.flat?`${e.flat},[data-curved-3d-flat]`:"[data-curved-3d-flat]"}view;raised=new Map;flat;k;asked(e){return this.raised.has(e)}title(e,t){if(e.matches(this.flat))return 0;const i=parseFloat(t.fontSize),r=this.raised.has(e)&&/^(H\d|P|SPAN|STRONG|B|A|DIV)$/.test(e.tagName)&&t.backgroundColor==="rgba(0, 0, 0, 0)",s=/^H[12]$/.test(e.tagName)||/^H[3-6]$/.test(e.tagName)&&i>=22||e.getAttribute("role")==="heading",a=i>=34&&[...e.childNodes].some(o=>o.nodeType===3&&o.data.trim().length>1);return!r&&!(s&&i>=15||a)?0:(this.raised.get(e)??Math.min(8,Math.max(3,i*.13)))*this.k}link(e){return this.raised.has(e)||!e.closest(this.flat)?1.7*this.k:0}cell(e,t){return e<.05?0:(.15+e*.85)*Math.min(6,t*.5)*this.k}kind(e,t,i,r,s){if(e.matches(S_)||e.matches(this.flat)||e.closest(this.flat))return null;if(this.raised.has(e))return!r.filled&&!r.lined&&!r.shadow&&/^(H\d|P|SPAN|STRONG|B|A|DIV)$/.test(e.tagName)&&!e.querySelector("img,svg")?null:["set",(this.raised.get(e)??6)*this.k];const a=this.guess(e,t,i,r,s);if(!a||s&&Math.abs(s.w-i.w)<6&&Math.abs(s.h-i.h)<6)return null;let o=0;for(let l=s;l;l=l.on)o++;return o>2?null:[a[0],a[1]*this.k]}guess(e,t,i,{filled:r,lined:s,shadow:a},o){const{w:l,h}=i,u=r||s||a,c=!(this.view<600&&parseFloat(t.borderTopLeftRadius)>3&&l<this.view-10)&&l>this.view*.86;if(h>640||c||l<10||h<10)return null;const d=e.matches("a,button,[role=button],summary,input[type=submit],input[type=button],input[type=reset]");return e.matches("img,video,canvas,picture>img")?l<40||h<40?null:["image",parseFloat(t.borderTopLeftRadius)>=Math.min(l,h)*.4||t.borderTopLeftRadius==="50%"?7:o?4:6]:e.matches("input:not([type=checkbox],[type=radio],[type=range],[type=hidden]),textarea,select")?u?["field",3]:null:!u||t.display==="inline"?null:d&&h<=84&&l<=460?["button",h<26?3:5]:h<=34&&l<=260?e.childElementCount>6||[...e.parentElement?.childNodes??[]].some(p=>p.nodeType===3&&p.data.trim().length>2)?null:["tag",3]:l<=96&&h<=96?Math.abs(l-h)<16?["tile",4]:null:l>=90&&h>=40?l/h>24?null:["card",o?4:6]:null}stands(e,t,i,r){return this.raised.has(e)?(this.raised.get(e)??5)*this.k:e.matches(this.flat)||e.closest(this.flat)||i.w>this.view*.6||i.h>520||t.position==="absolute"||i.w<26||i.h<26?0:(r?3:4.5)*this.k}}const ha=60,qt=[0,0,0,0],Gr=n=>/^(difference|exclusion)$/.test(n.blend||n.group?.blend||""),nn="dialog,[role=dialog],[role=alertdialog],[aria-modal=true],[role=status],[role=alert],[aria-live],[id*=cookie i],[class*=cookie i],[id*=consent i],[class*=consent i],[class*=toast i]",T_="script,style,template,noscript,link,meta,title,head,object,embed,[data-curved-3d-ignore]",A_='input:not([type=button],[type=submit],[type=reset],[type=checkbox],[type=radio]),textarea,select,[contenteditable=""],[contenteditable=true]',Ol="a[href],button,summary,[role=button],[role=link],[role=tab],[onclick],input,textarea,select,label",nt=n=>!n||n==="transparent"||/(?:\/|^\w+\((?:[^,]+,){3})\s*0(\.0+)?%?\s*\)$/.test(n);function jt(n){const e=[];let t=0,i=0,r="";for(let s=0;s<n.length;s++){const a=n[s];a==="\\"?s++:r?r=a===r?"":r:a==='"'||a==="'"?r=a:a==="("?t++:a===")"?t--:a===","&&!t&&(e.push(n.slice(i,s).trim()),i=s+1)}return e.push(n.slice(i).trim()),e}const ca=/(?:rgba?|hsla?|hwb|lab|lch|oklab|oklch|color)\([^)]*\)|#[0-9a-f]{3,8}\b/i,ua=n=>/^url\((["']?)(.*)\1\)$/s.exec(n)?.[2]?.replace(/\\(?:([\da-f]{1,6})\s?|([^]))/gi,(e,t,i)=>t?String.fromCodePoint(parseInt(t,16)):i)??null;function md(n,e){const t=n&&(n.on?Ie.doc.querySelector(n.on):Ie.doc.documentElement);if(!n||!t)return e();const i={cls:t.getAttribute("class"),attr:n.attribute&&t.getAttribute(n.attribute[0])},r=new CSSStyleSheet;r.replaceSync("*,*::before,*::after{transition:none!important}"),Ie.doc.adoptedStyleSheets=[...Ie.doc.adoptedStyleSheets,r],n.remove&&t.classList.remove(...n.remove.split(/\s+/)),n.add&&t.classList.add(...n.add.split(/\s+/)),n.attribute&&t.setAttribute(...n.attribute);try{return e()}finally{i.cls===null?t.removeAttribute("class"):t.setAttribute("class",i.cls),n.attribute&&(i.attr==null?t.removeAttribute(n.attribute[0]):t.setAttribute(n.attribute[0],i.attr)),ve(t).color,Ie.doc.adoptedStyleSheets=Ie.doc.adoptedStyleSheets.filter(s=>s!==r)}}const Lt={at:null};function R_(n,e,t){const i=Math.min(...n.map(c=>c.reach.from)),r=Math.max(...n.map(c=>c.reach.to)),s=n.some(c=>c.anchor()),a=Math.abs(i+r-e)/2,o=!s&&a<e*.12?e/2:(i+r)/2;if(t)return{left:Math.round(o-Math.min(e,t)/2),width:Math.min(e,t)};if(e<768)return{left:s?Math.round(o-e/2):0,width:e};const l=Math.min(e,Math.max(360,Math.ceil(Math.max(o-i,r-o)+40)*2)),h=Math.round(s?o-l/2:Math.min(e-l,Math.max(0,o-l/2)));if(s||Lt.at?.view!==e)return{left:h,width:l};if(Lt.at.loose&&l<Lt.at.width*.94&&n.some(c=>!c.slight()))return{left:h,width:l};if(!s&&a<e*.12){const c=Math.max(l/2,e/2-Lt.at.left,Lt.at.left+Lt.at.width-e/2);return{left:Math.round(e/2-c),width:Math.round(c*2)}}const u=Math.min(h,Lt.at.left);return{left:u,width:Math.max(h+l,Lt.at.left+Lt.at.width)-u}}const ri={at:null,touched:0,refused:""};function C_(n,e,{scroller:t,settings:i}){const r=performance.now(),{at:s}=ri,a=t.most+t.view,o=location.pathname+location.search;if(i.width||e.some(u=>u.anchor()))return n;const l=s&&s.view===t.width&&s.path===o&&Math.abs(s.tall-a)<a*.03;if(l&&s.left===n.left&&s.width===n.width)return n;const h=`${n.left} ${n.width}`;return l&&n.width>s.width&&ri.touched&&(r-ri.touched<2500||ri.refused===h)?(ri.refused=h,{left:s.left,width:s.width}):(ri.refused="",l&&r-s.since>3e3&&(!Lt.at||Lt.at.loose)&&e.every(u=>u.beyond(s.left,s.left+s.width)<.06)?{left:s.left,width:s.width}:(ri.at={...n,view:t.width,path:o,tall:a,since:r},n))}function L_(n,e){const t=[],i=new Map;$y();for(const p of n){$r(p.doc);const{dark:f}=p.settings,v=c_(p.doc),m=md(f,()=>{const g=p.first?I_(p.scroller):null,w=P_(p.scroller).filter(y=>y!==g?.hung),S=Sd(w,g,p.scroller);try{const y=new bh(p,e,v);return i.set(y,w),y.lane=g,p.first&&!g&&(y.holds=D_(p.scroller)),y.collect()?y:null}finally{S()}});if(m)t.push(m);else if(p.first)return null}const r=n[0].scroller.width,{left:s,width:a}=C_(R_(t,r,n[0].settings.width),t,n[0]);if(ri.refused)for(const p of t)p.tuck(s,s+a);let o=0;const l=t.map(p=>{$r(p.source.doc);const f=Sd(i.get(p),p.lane,p.source.scroller);try{const v=p.finish(a,s,o);return o=v.to,v}finally{f()}}),h=p=>l.flatMap(f=>f[p]),u=[];for(const p of l){const f=u.length;u.push(...p.links);const v=p.ops.flatMap(({mover:m})=>m?.ride?[...m.ride.solids,...m.ride.cuts]:[]);for(const m of[...p.solids,...p.cuts,...p.notes,...v])m.link>=0&&(m.link+=f)}const c={ops:h("ops"),solids:h("solids"),cuts:h("cuts")};gf(c);let d=h("sections");for(;d.length>16;)d=d.filter((p,f)=>f%3!==2);return{left:s+t[0].anchor(),width:a,height:o,gutter:r>=768?24:8,parts:l.map(({from:p,to:f,background:v,doc:m,shift:g})=>({from:p,to:f,background:v,doc:m,shift:g})),background:l[0].background,ground:l[0].ground,...c,links:u,sections:d,notes:h("notes"),find:p=>{for(const f of l){const v=f.find(p);if(v)return v}return null},remarks:h("remarks"),scene:l.some(p=>p.scene),known:l[0].known,holds:l[0].holds}}const gd=new WeakMap;function kl({root:n}){const e=n.getElementsByTagName("*"),t=gd.get(n);if(t&&t.of===e.length&&performance.now()-t.at<(t.of>6e3?Math.max(8e3,t.took*12):40))return t.found;const{defaultView:i}=n.ownerDocument,r=performance.now(),s=[...e].filter(a=>/sticky|fixed/.test(i.getComputedStyle(a).position));return gd.set(n,{of:e.length,at:performance.now(),took:performance.now()-r,found:s}),s}let cr=[];function P_(n){cr=[];const e=n.top<1;return kl(n).filter(t=>{const i=ve(t);return i.position==="sticky"&&!(e&&i.bottom==="auto")&&!(vd(t,n)&&cr.push(t))})}function vd(n,e){const t=n.getBoundingClientRect();if(t.height<e.view*.7||t.width<e.width*.6)return!1;const i=n.parentElement.getBoundingClientRect().height;return i<t.height+e.view*1.2?!1:Fa(n,e.top,e.view)?!0:[...n.parentElement.children].filter(r=>r!==n&&!/absolute|fixed/.test(ve(r).position)).reduce((r,s)=>r+s.getBoundingClientRect().height,t.height)<i*.6}function D_(n){if(n.height>n.view*ha)return[];const e=kl(n).filter(t=>ve(t).position==="sticky"&&(cr.includes(t)||vd(t,n))).flatMap(t=>Fa(t,n.top,n.view)??[]).sort((t,i)=>t.start-i.start);return e.filter((t,i)=>!e.slice(0,i).some(r=>t.start<r.start+r.by||r.element.contains(t.element)))}const Fl=new Set,qr=new WeakMap;let xd=0;const jr=new Set,ur=new WeakMap;let dr=null;const yd=new WeakMap,_d=72;function I_(n){const{width:e,view:t}=n;if(n.inner)return null;const{documentElement:i,body:r}=n.root.ownerDocument,s=n.most<t*.3&&i.scrollWidth>e*1.8&&![i,r].some(o=>/hidden|clip/.test(ve(o).overflowX));if(!s&&n.most<t*1.2)return null;const a=yd.get(n.root);if(a&&a.hung.isConnected&&a.panels.every(o=>o.isConnected))return a;for(const o of s?[r]:kl(n)){const{position:l}=ve(o);if(!s&&l!=="fixed"&&l!=="sticky")continue;const h=[...o.querySelectorAll("div,section,article,li,a,main,figure")].flatMap(y=>{const _=y.getBoundingClientRect();return _.width<e*.3||_.height<t*(s?.15:.4)||_.width>e*1.02||_.height>t*1.02||Rn(y)?[]:[{one:y,box:_,left:Math.round(_.left)}]}),u=(y,_)=>Math.abs(y.width-_.width)<=_.width*.1&&Math.abs(y.height-_.height)<=_.height*.1&&Math.abs(y.top-_.top)<=4,c=y=>new Set(h.filter(({box:_})=>u(_,y)).map(({left:_})=>_)).size;let[d,p]=[null,0];for(const{box:y}of h.slice(0,40))c(y)>p&&([d,p]=[y,c(y)]);if(!d||p<3)continue;const f=h.filter(({box:y})=>u(y,d)),v=new Map;for(const{one:y,left:_}of f)!v.has(_)&&!f.some(T=>T.left!==_&&y.contains(T.one))&&v.set(_,y);const m=[...v].sort(([y],[_])=>y-_).map(([,y])=>y);if(m.length<3)continue;const g=m.slice(1).map((y,_)=>y.getBoundingClientRect().left-m[_].getBoundingClientRect().left);if(g.some(y=>y<d.width*.9||y>d.width*1.6)||Math.max(...g)*m.length<e*1.8)continue;const w=(n.root.textContent??"").length-(o.textContent??"").length;if(l==="fixed"&&w>(o.textContent??"").length+400||l==="sticky"&&(o.parentElement?.getBoundingClientRect().height??0)<n.height*.7)continue;const S={hung:o,panels:m,to:0};return yd.set(n.root,S),S}return null}function N_(n,e){const t=[],i=n.panels[0].getBoundingClientRect().width/(n.panels[0].offsetWidth*Vt(n.panels[0])||1),r=n.panels[0].offsetWidth*Vt(n.panels[0])<=e.width*1.02,s=r?1:i||1;if(r&&Math.abs(i-1)>.002&&i>.05){const l=n.hung.getAttribute("style");n.hung.style.setProperty("scale",String(1/i),"important"),t.push(()=>l===null?n.hung.removeAttribute("style"):n.hung.setAttribute("style",l))}const a=n.panels[0].getBoundingClientRect();let o=Math.max(_d,Math.min(a.top,160));return n.panels.forEach(l=>{const h=l.getAttribute("style");l.style.setProperty("translate","none","important");const u=l.getBoundingClientRect(),c=Math.max(0,...[...l.children].map(d=>d.getBoundingClientRect()).filter(d=>d.width).map(d=>u.top-d.top));o+=c,l.style.setProperty("translate",`${((e.width-u.width)/2-u.left)/s}px ${(o-e.top-u.top)/s}px`,"important"),o+=u.height+_d,t.push(()=>h===null?l.removeAttribute("style"):l.setAttribute("style",h))}),n.to=o,()=>t.forEach(l=>l())}function U_(n){const e=[];for(const t of n){Fl.add(t);const i=t.getAttribute("style");t.style.setProperty("position","relative","important"),t.style.setProperty("inset","auto","important"),e.push(()=>i===null?t.removeAttribute("style"):t.setAttribute("style",i))}return()=>{Fl.clear(),e.forEach(t=>t())}}const wd=new WeakMap;function O_(n){const e=Xr.get(n.root.ownerDocument);if(!e?.isConnected)return null;const t=[e,...e.querySelectorAll("*")].slice(0,600);for(let a=e.parentElement;a;a=a.parentElement)t.push(a);if(n.top<8)return void wd.set(e,new Map(t.map(a=>[a,a.getAttribute("style")])));const i=wd.get(e);if(!i)return null;const r=(a,o)=>o===null?a.removeAttribute("style"):a.setAttribute("style",o),s=t.flatMap(a=>{const o=a.getAttribute("style");return i.has(a)&&i.get(a)!==o?[[a,o]]:[]});for(const[a]of s)r(a,i.get(a));return()=>s.forEach(([a,o])=>r(a,o))}function Md(n){for(const t of jr)t.isConnected||jr.delete(t);const e=n.root.ownerDocument.getAnimations().flatMap(({timeline:t,effect:i})=>t&&!(t instanceof DocumentTimeline)&&i?.target||[]);for(const t of new Set([...jr,...e,...n.root.querySelectorAll('[style*="opacity"]')])){const{top:i,bottom:r,height:s}=t.getBoundingClientRect(),{opacity:a,position:o}=getComputedStyle(t);ur.has(t)?parseFloat(a)>.001&&ur.set(t,1/0):o==="absolute"&&parseFloat(a)<.001&&s>1&&i>=0&&r<=n.view&&ur.set(t,performance.now()),s>4&&r>0&&i<n.view&&parseFloat(getComputedStyle(t).opacity)>=.95&&qr.set(t,++xd)}for(const t of new Set([...e,...n.root.querySelectorAll('[style*="translate"],[style*="matrix"]')])){const i=t.getBoundingClientRect();if(i.height<40||i.width<40||i.bottom<-n.view||i.top>n.view*2)continue;const r=zl(t,i);r!==null&&r>=(Bl.get(t)?.shown??.6)&&Bl.set(t,{shown:r,x:i.left,y:i.top+n.top-bd(t,n)})}}const bd=(n,e)=>{for(const t of cr){const i=t.contains(n)&&Fa(t,e.top,e.view);if(i)return Uh(i,e.top)}return 0},Bl=new WeakMap;function zl(n,e){for(let t=n.parentElement,i=0;t&&i<5&&t!==t.ownerDocument.body;t=t.parentElement,i++){if(!/hidden|clip/.test(ve(t).overflowY))continue;const r=t.getBoundingClientRect();return r.height<40?null:Math.max(0,Math.min(e.bottom,r.bottom)-Math.max(e.top,r.top))/Math.min(e.height,r.height)}return null}function Sd(n,e,t){const i=U_(n),r=e&&N_(e,t),s=O_(t),a=B_(t),o=F_(t);return dr=e,()=>{dr=null,o(),a?.(),s?.(),r?.(),i()}}const Ed=n=>{const[,e,t]=/translate\((-?[\d.]+)px(?:, *(-?[\d.]+)px)?/.exec(Td.get(n)??"")??[];return Math.hypot(parseFloat(e??"0"),parseFloat(t??"0"))},Td=new WeakMap,k_=n=>{if(!Hi.size||!/scale\(/.test(n.style?.transform??"")||Hi.has(n))return!1;const e=n.getBoundingClientRect();return[...Hi].some(t=>{if(Ed(t)<40||!t.textContent.trim()||t.contains(n)||n.contains(t))return!1;const i=t.getBoundingClientRect();return e.height<i.height*.6&&e.left<i.right&&e.right>i.left-i.height&&e.top<i.bottom&&e.bottom>i.top})};function F_(n){const e=[];for(const t of n.root.querySelectorAll('[style*="scale("]')){const{transform:i,opacity:r}=t.style,s=Zu(t);if((Hi.has(t)?s>=.98:!(parseFloat(r)<=.02?s<.7:s<.35&&t.textContent.trim())||t.getBoundingClientRect().top<n.view*.2)||/rotate/.test(i)||t.style.zIndex||t.offsetHeight<(t.querySelector("svg")&&!t.textContent.trim()?16:40)||/absolute|fixed/.test(ve(t).position)||t.closest("nav,button"))continue;let a=t.parentElement;for(;a&&ve(a).position!=="fixed";)a=a.parentElement;if(a)continue;Hi.has(t)||Td.set(t,i),Hi.add(t);const o=t.getAttribute("style");t.style.setProperty("transition","none","important"),t.style.setProperty("transform","none","important"),e.push(()=>t.setAttribute("style",o))}return()=>e.forEach(t=>t())}const da=40,Ad=new WeakSet,Hl=new Set;function B_(n){if(n.top<8)return null;const e=i=>getComputedStyle(i).visibility==="hidden"||parseFloat(getComputedStyle(i).opacity)<.95,t=[...Hl].filter(i=>i.isConnected&&n.root.ownerDocument===i.ownerDocument||(Hl.delete(i),!1)).filter(e).map(i=>{const r=i.getAttribute("style");i.style.setProperty("transition","none","important");const s=i.getAttribute("style");return i.style.setProperty("opacity","1","important"),i.style.setProperty("visibility","visible","important"),()=>{i.setAttribute("style",s),getComputedStyle(i).opacity,r===null?i.removeAttribute("style"):i.setAttribute("style",r)}});return()=>t.forEach(i=>i())}const En=new WeakMap;class Xt{constructor(e){this.z=e}z;own=[];flow=[];under=[];over=[];flat(e){e.push(...this.own);const t=i=>i.map((r,s)=>[r,s]).sort((r,s)=>r[0].z-s[0].z||r[1]-s[1]);for(const[i]of t(this.under))i.flat(e);e.push(...this.flow);for(const[i]of t(this.over))i.flat(e);return e}}const z_=6,pa={most:110,kept:84,titleMost:52,titleKept:36},Rd=new WeakMap;function Cd(n){const e=n.root.ownerDocument,t=Rd.get(e);if(t!==void 0&&(!t||t.isConnected))return t;let i=null;if(!n.inner&&n.most>200){const r=o=>o.matches("script,style,template,noscript")?0:o.childElementCount?[...o.children].reduce((l,h)=>l+r(h),0):o.textContent.trim().length,s=r(e.body);let a=[...e.body.children];for(let o=0;o<6&&s>80&&!i&&a.length;o++)a=a.filter(l=>r(l)>s*.7),i=a.find(l=>{const{width:h,height:u,top:c}=l.getBoundingClientRect();return ve(l).position==="fixed"&&h>n.width*.95&&u>n.view*.9&&Math.abs(c)<8&&!l.matches(nn)})??null,a=a.flatMap(l=>[...l.children]);i&&![...i.querySelectorAll("*")].slice(0,800).some(o=>o.getBoundingClientRect().top>n.view*1.2)&&(i=null)}return Rd.set(e,i),i}const Xr=new WeakMap,Vl=new WeakMap;class bh{constructor(e,t,i){this.source=e,this.pictures=t,this.moving=i,this.settings=e.settings,this.scroller=e.scroller,this.offset={x:0,y:this.scroller.top},this.pieces=new E_(this.settings,this.scroller.width,e.doc),this.scope=this.settings.content&&e.doc.querySelector(this.settings.content)||this.scroller.root}source;pictures;moving;left=0;links=[];solids=[];cuts=[];solidOf=new Map;remarks=[];pieces;offset;settings;scroller;scope;page=new Xt(0);raw=[];background="";reach={from:0,to:0};boxOf(e){const t=e.top-this.slid.y+this.offset.y,i=this.folded(t);return{x:e.left-this.slid.x-this.left,y:i,w:e.width,h:this.folded(t+e.height)-i}}mover=null;slid={x:0,y:0};movers=0;slide(e,t,i,r=null){if(this.mover||i.turn||this.movers>=Rl||t.position==="fixed")return!1;const s=lr(e),a=e.getBoundingClientRect();if(!s||a.width<24||a.height<8)return!1;const o=(t.position==="absolute"?i.held:i.clips).filter(v=>!v.turn),[l,h]=[Math.max(-1e4,...o.map(v=>v.x)),Math.max(-1e4,...o.map(v=>v.y))],u={x:l,y:h,w:Math.min(1e6,...o.map(v=>v.x+v.w))-l,h:Math.min(1e6,...o.map(v=>v.y+v.h))-h};if(u.w<8||u.h<8)return!1;const c={element:e,box:u,masks:Wl(i.masks,o,u),ops:[],on:i.solid};r&&(c.slides=r.slides,this.paged.push(c),this.plates.has(r.window)||this.plates.set(r.window,this.plate(r.slides,u,i)),c.on=this.plates.get(r.window)??i.solid);const d=new Xt(0);if(this.mover=c,this.slid=s,this.place(e,t,this.boxOf(a),{...i,clips:[],held:[],masks:void 0,context:d,layer:d},{...i,context:d,layer:d},t.position!=="static",!1),this.mover=null,this.slid={x:0,y:0},c.ops=d.flat([]).filter(v=>v.alpha>.02),this.tidy(c.ops),!c.ops.length)return!0;if(u.h>this.scroller.view*1.6){const[v,m]=[Math.min(...c.ops.map(w=>w.y)),Math.max(...c.ops.map(w=>w.y+w.h))],g=Math.max(u.y,v+s.y-160);[u.h,u.y]=[Math.min(u.y+u.h,m+s.y+160)-g,g]}this.movers++;const p=parseInt(t.zIndex),f=new Xt(Number.isNaN(p)?0:p);return(f.z<0?i.context.under:i.context.over).push(f),f.flow.push({...this.common(u,{...i,clips:[],masks:void 0,alpha:1}),kind:"fill",paint:"rgba(0, 0, 0, 0)",r:qt,mover:c}),!0}tidy(e){const t=r=>Math.round(r*64)/64,i=new Set;for(const r of e)for(const s of[r,...r.clips,...r.masks??[],...r.kind==="text"?[...r.lines,r.over]:[]])if(!(!s||i.has(s))){i.add(s);for(const a of["x","y","w","h","baseline"])typeof s[a]=="number"&&(s[a]=t(s[a]))}}rows=new Map;alone=null;ride(e,t,i,r){const s=i.clips.filter(m=>!m.turn),a=this.boxOf(r.window.getBoundingClientRect()),[o,l]=[Math.max(a.x,...s.map(m=>m.x)),Math.max(a.y,...s.map(m=>m.y))],h={x:o,y:l,w:Math.min(a.x+a.w,...s.map(m=>m.x+m.w))-o,h:Math.min(a.y+a.h,...s.map(m=>m.y+m.h))-l};if(this.mover||i.turn||this.movers>=Rl||h.w<40||h.h<24)return!1;this.movers++;const{window:u,slides:c,alone:d}=r,p=this.slot(c,h),f=(m,g,w)=>{const S=d?y_(m):()=>{},[y,_]=[u.getBoundingClientRect(),m.getBoundingClientRect()],T=__(r,m),M=new Xt(0),x={element:d?m:e,box:{...h},masks:Wl(i.masks,s,h),ops:[],on:i.solid,slides:g};this.mover=x,this.slid={x:_.left-y.left-T.x,y:_.top-y.top-T.y},x.ride={window:u,ref:m,rest:T,alone:d,size:{w:_.width,h:_.height},slides:g.map(D=>this.boxOf(D.getBoundingClientRect())),solids:[],cuts:[],ground:i.behind,moved:-1e4,began:-1e4,live:{at:-1e4,x:0,y:0,sx:1,sy:1,alpha:1}};const[A,P,E]=[this.solids.length,this.cuts.length,this.links.length];w({...i,clips:[],held:[],masks:void 0,context:M,layer:M}),this.mover=null,this.slid={x:0,y:0},S();for(const D of[...this.solids.slice(A),...this.cuts.slice(P)])D.ride=x;x.ops=M.flat([]).filter(D=>D.alpha>.02);const L=new Set([...x.ride.slides,...this.solids.slice(A),...this.links.slice(E)]);for(const D of L)for(const N of["x","y","w","h"])D[N]=Math.round(D[N]*64)/64;return this.tidy(x.ops),x.ops.length?(this.paged.push({...x,element:e,slides:c,box:d?p:x.ride.slides[0]}),x):null},v=m=>{m&&i.layer.flow.push({...this.common(m.box,{...i,clips:[],masks:void 0,alpha:1}),kind:"fill",paint:"rgba(0, 0, 0, 0)",r:qt,mover:m})};if(!d)v(f(c[0],c,m=>this.inside(e,t,m)));else{const m=c.map(g=>({mover:f(g,[g],w=>{this.alone=g,this.walk(g,w),this.alone=null}),z:parseInt(ve(g).zIndex)||0}));for(const{mover:g}of m.sort((w,S)=>w.z-S.z))v(g)}return!0}slot(e,t){const i=e.map(h=>{const u=this.boxOf(h.getBoundingClientRect()),[c,d]=[Math.max(u.x,t.x),Math.max(u.y,t.y)],p={x:c,y:d,w:Math.max(0,Math.min(u.x+u.w,t.x+t.w)-c),h:Math.max(0,Math.min(u.y+u.h,t.y+t.h)-d)};return{seen:p,much:p.w*p.h*parseFloat(ve(h).opacity)}}),r=Math.max(...i.map(h=>h.much)),{x:s,y:a,w:o,h:l}=(i.find(h=>h.much>r*.9)??i[0]).seen;return{x:Math.round(s),y:Math.round(a),w:o,h:l}}paged=[];plates=new Map;faces=new Set;plate(e,t,i){const r=e[0].getBoundingClientRect(),s=p=>{for(let f=p;f;){const[v,m]=[f.getBoundingClientRect(),ve(f)];if(v.width<r.width*.85||v.height<t.h*.8)return null;const g=this.surface(m,i.behind);if(g.filled||g.lined||g.shadow)return f;const w=[...f.children].filter(S=>S.getClientRects().length);f=w.length===1?w[0]:void 0}return null},a=e.map(s);if(!a[0])return null;const o=p=>{if(!p)return"";const f=ve(p),{width:v,height:m}=p.getBoundingClientRect();return[Math.round(v),Math.round(m),f.backgroundColor,f.backgroundImage,f.border,f.borderRadius,f.boxShadow,f.opacity].join("|")};if(a.some(p=>o(p)!==o(a[0])))return null;const[l,h]=[ve(a[0]),a[0].getBoundingClientRect()],u={x:t.x+h.left-r.left,y:t.y+h.top-r.top,w:h.width,h:h.height},[c,d]=[{...i},ga(l,u)];this.raise(a[0],l,u,d,c,this.surface(l,i.behind)),this.paintBox(i.layer.flow,l,u,d,c,a[0]);for(const p of a)this.faces.add(p);return c.solid===i.solid?null:c.solid}lies(e){const t=this.amid(e,()=>this.boxOf(e.getBoundingClientRect()));this.opening()?.contains(e)&&(t.y-=this.scroller.top);const i=this.paged.find(a=>a.element.contains(e)),r=i?.slides.find(a=>a.contains(e));if(!i||!r)return t;const s=this.boxOf(r.getBoundingClientRect());return i.ride?.alone&&s.w&&([t.w,t.h]=[t.w/s.w*i.box.w,t.h/s.h*i.box.h]),{...t,x:i.box.x+t.x-s.x,y:i.box.y+t.y-s.y}}beats(e){if(this.mover||this.movers>=z_||!this.moving.idle.has(e)||e.querySelector("svg *,canvas,video")?.getAnimations?.().length)return!1;const{width:t,height:i}=e.getBoundingClientRect();return t*i>3&&t*i<4e4}patch(e,t,i){if(this.mover||i.turn||this.movers>=Rl||t.position==="fixed")return!1;const r=this.boxOf(e.getBoundingClientRect());if(r.w<2||r.h<2)return!1;const s=Math.min(40,10+r.h*.5),a=[...t.position==="absolute"?i.held:i.clips].filter(E=>!E.turn),[o,l]=[Math.max(r.x-s,...a.map(E=>E.x)),Math.max(r.y-s,...a.map(E=>E.y))],h={x:o,y:l,w:Math.min(r.x+r.w+s,...a.map(E=>E.x+E.w))-o,h:Math.min(r.y+r.h+s,...a.map(E=>E.y+E.h))-l};if(h.w<4||h.h<4)return!1;const{source:u,pictures:c,moving:d,holds:p}=this,f={...i,clips:[],held:[],masks:void 0,link:-1,solid:null};let v=null;const m={x:r.x+this.left,y:r.y},g={element:e,box:h,at:{...r},masks:void 0,ops:[],on:i.solid,again:()=>{$r(u.doc),v||((v=new bh(u,c,d)).holds=p);const E=md(u.settings.dark,()=>v.part(e,f));return{...E,dx:E.x+v.left-m.x,dy:E.y-m.y}}},w=new Xt(0);this.mover=g,this.place(e,t,{...r},{...i,clips:[],held:[],masks:void 0,context:w,layer:w},{...i,context:w,layer:w},t.position!=="static",t.position==="absolute"),this.mover=null,g.ops=w.flat([]);const S=240,y=g.ops.flatMap(E=>E.alpha>.02?[pr(E)]:[]).filter(E=>E.w>0&&E.h>0&&E.x>h.x-S&&E.y>h.y-S&&E.x+E.w<h.x+h.w+S&&E.y+E.h<h.y+h.h+S),[_,T]=[Math.max(Math.min(h.x,...y.map(E=>E.x-8)),...a.map(E=>E.x)),Math.max(Math.min(h.y,...y.map(E=>E.y-8)),...a.map(E=>E.y))],[M,x]=[Math.min(Math.max(h.x+h.w,...y.map(E=>E.x+E.w+8)),...a.map(E=>E.x+E.w)),Math.min(Math.max(h.y+h.h,...y.map(E=>E.y+E.h+8)),...a.map(E=>E.y+E.h))];Object.assign(h,{x:_,y:T,w:M-_,h:x-T}),g.masks=Wl(i.masks,a,h),this.movers++;const A=parseInt(t.zIndex),P=new Xt(Number.isNaN(A)?0:A);return(P.z<0?i.context.under:i.context.over).push(P),P.flow.push({...this.common(h,{...i,clips:[],masks:void 0,alpha:1}),kind:"fill",paint:"rgba(0, 0, 0, 0)",r:qt,mover:g}),!0}drawing(e,t){if(!this.drawn)return Od(e,t);const i=`${ve(e).color} ${Math.round(t.w)} ${Math.round(t.h)} ${e.outerHTML}`,r=this.drawn.get(e);if(r?.as===i)return r.src;const s=Od(e,t);return this.drawn.set(e,{as:i,src:s}),s}drawn=null;part(e,t){return this.offset.y=this.scroller.top,this.amid(e,()=>this.apart(e,t))}apart(e,t){this.links=[],this.drawn??=new WeakMap;const i=ve(e),r=this.boxOf(e.getBoundingClientRect()),s=new Xt(0);return this.mover={element:e,box:r,ops:[],on:null,again:()=>({ops:[],x:0,y:0,dx:0,dy:0})},this.place(e,i,{...r},{...t,context:s,layer:s},{...t,context:s,layer:s},i.position!=="static",i.position==="absolute"),{ops:s.flat([]).filter(a=>a.alpha>.004),x:r.x,y:r.y}}collect(){this.background=this.ground(this.scope);const{view:e}=this.scroller;this.scroller.height>e*ha&&this.source.first&&this.source.last&&(this.span={from:-e*ha*.3,to:e*ha*.5});const t={clips:[],held:[],alpha:1,turn:null,filter:"",blend:"",context:this.page,layer:this.page,link:-1,solid:null,title:0,behind:this.background,deco:null,ink:null};this.walk(this.scope,t),this.scroller.inner&&this.scope===this.scroller.root&&this.source.first&&this.around(t),this.raw=this.page.flat([]),this.reach=this.across(),this.menus.length&&this.lay(),this.hangs.length&&this.hang();const{width:i,height:r}=this.scroller;for(const a of this.raw)a.kind!=="fill"||a.paint.includes("gradient(")||a.masks||a.alpha<1||a.turn||a.element&&(Vi.has(a.element)||ve(a.element).position==="fixed")||a.w<i*.97||a.h<r*.92||a.clips.some(o=>o.h<r*.92)||(this.background=Tn(a.paint,this.background));const s=this.raw.filter(a=>a.kind==="fill"&&!a.paint.includes("gradient(")&&Ld(a.paint)&&!a.masks&&a.alpha===1&&!a.turn&&!a.mover&&a.h>r*.92&&a.w>120&&a.w<i*.97);for(const{paint:a}of s)s.filter(o=>o.paint===a).reduce((o,l)=>o+l.w,0)>i*.96&&(this.background=a);return this.raw.length>0}around(e){const t=this.offset.y;this.offset.y=0;for(let i=this.scope;i.parentElement&&i!==Ie.doc.body;i=i.parentElement)for(const r of i.parentElement.children){const s=r.getBoundingClientRect();if(r===i||s.height<8)continue;const a=s.height>this.scroller.view*.7&&s.bottom>this.scroller.view*.95;s.top>=(a?this.scroller.view*.25:60)||(s.height<180&&s.width>200?(this.offset.y=this.tucked(r,s),this.walk(r,e),this.offset.y=0):a&&this.behind(r,s,e))}this.offset.y=t}behind(e,t,i){const{scroller:r}=this,s=t.width>120&&t.width<r.width*.4,a=t.width>r.width*.97;if(!s&&!(a&&!e.matches(nn)&&this.free()))return;const o=new Xt(a?-1:0);(a?i.context.under:i.context.over).push(o),this.pinned=!0;const l=this.solids.length;this.walk(e,{...i,context:o,layer:o}),this.pinned=!1;for(const u of[...o.flat([]),...this.solids.slice(l)])this.outside.add(u);if(a){const u=Math.round(r.view*.3),c=o.flat([]).at(-1),d=Ut(this.background).map(p=>Math.round(p*255)).join(" ");c&&o.over.push(Object.assign(new Xt(1e9),{flow:[{...c,kind:"fill",x:0,y:r.view-u,w:r.width,h:u+1,clips:[],masks:void 0,alpha:1,turn:null,filter:"",blend:"",r:qt,mover:void 0,paint:`linear-gradient(rgb(${d} / 0), rgb(${d}))`}]}))}const h=!/fixed|absolute/.test(ve(e).position);if(s&&h)for(const u of o.flat([]))u.kind==="fill"&&u.h>t.height*.97&&u.x<t.left+2&&u.w>t.width-2&&(u.h=Math.max(u.h,r.height-u.y))}held=[];outside=new Set;free(){const{scroller:e}=this;return!this.page.flat([]).some(t=>t.alpha>.2&&t.y<e.view*.6&&t.y+t.h>100&&t.w>40&&t.h>8&&t.kind!=="shadow"&&!(t.kind==="fill"&&(nt(t.paint)||/gradient\(.*[, /]0\)/.test(t.paint))))}span=null;lane=null;banner=[];row=new Set;bar(e,t){const i=this.raw.filter(c=>c.kind!=="shadow"&&c.alpha>.1&&c.y>=t&&c.y+c.h<t+130&&c.w<this.scroller.width*.5).filter(c=>c.kind==="text"||c.kind==="image"||c.kind==="ring"),r=[i.filter(c=>c.x<8),i.filter(c=>c.x+c.w>e-8)].map((c,d)=>{if(!c.some(m=>d?m.x+m.w>e+2:m.x<-2))return null;const p=new Set(c);for(const m of p)for(const g of i)Math.max(m.x-g.x-g.w,g.x-m.x-m.w)<48&&g.y<m.y+m.h&&g.y+g.h>m.y&&p.add(g);const f=[...p],v={x:Math.min(...f.map(m=>m.x)),y:Math.min(...f.map(m=>m.y)),w:0,h:0};return v.w=Math.max(...f.map(m=>m.x+m.w))-v.x,v.h=Math.max(...f.map(m=>m.y+m.h))-v.y,{box:v,by:d?e-28-v.x-v.w:28-v.x,group:p}}),[s,a]=r;if(!s&&!a)return;const o=i.filter(c=>!s?.group.has(c)&&!a?.group.has(c)&&c.x<e&&c.x+c.w>0),l=r.filter(c=>c!==null),[h,u]=[s?28+s.box.w+20:0,a?e-28-a.box.w-20:e];if(!(h>u||o.some(c=>l.some(({box:d})=>c.y<d.y+d.h&&c.y+c.h>d.y)&&(c.x<h-20||c.x+c.w>u+20))))for(const{box:c,by:d}of l){const p=new Set,f=v=>v.x>c.x-26&&v.x+v.w<c.x+c.w+26&&v.y>c.y-26&&v.y+v.h<c.y+c.h+26;this.each(this.raw,v=>{f(v)&&p.add(v)},v=>v);for(const v of p)v.x+=d}}finish(e,t,i){const{settings:r,scroller:s,scope:a,source:o}=this,l=this.boxOf(a.getBoundingClientRect());let h=Math.round(a===s.root?this.lane?.to??this.tall:l.y+l.h),u=o.first||a===s.root?0:l.y;const c=o.first&&!o.last&&s.most<4;for(const _ of this.raw)!_.element||_.mover||!this.backdrops.some(T=>T.contains(_.element))||(_.kind==="fill"&&_.w>s.width*.95&&_.h>s.view*.85?([_.y,_.h]=[0,Math.max(h,_.h)],_.clips=_.clips.filter(T=>T.w<s.width*.9||T.h<s.view*.85)):_.kind==="image"&&_.h>s.view*.6&&h>_.y+_.h+40&&!_.masks&&_.src&&/svg/.test(_.src.slice(0,40))&&(_.masks=[{x:_.x,y:_.y,w:_.w,h:_.h,r:qt,turn:null,paint:"linear-gradient(#000 70%, transparent)",fit:{size:"auto",position:"0% 0%",repeat:"repeat"}}]));if(!o.first||!o.last){const _=this.raw.filter(x=>x.alpha>.1&&(x.kind==="text"||x.kind==="ring"||x.kind==="image"&&x.h<s.view*.9)),[T,M]=[Math.min(..._.map(x=>x.y)),Math.max(..._.map(x=>x.y+x.h))];(!o.first||c)&&Number.isFinite(T)&&(u=Math.max(u,T-72)),Number.isFinite(M)&&(h=Math.min(h,Math.round(M+(o.last?48:72))))}const d=i-Math.round(u);this.shift(this.raw,Math.round(t+this.anchor()),d),h+=this.extra;let p=o.first&&!c?h+d:this.fold(i,h+d);const f=this.banner.filter(_=>_.w>e&&this.scenery(_)).map(_=>({..._}));for(const _ of this.banner){if(_.w<=e)continue;const T=(e-24)/_.w;if(f.some(x=>Math.abs(x.y-_.y)<40&&Math.abs(x.h-_.h)<80)){_.x=(e-_.w)/2;continue}const M=_.y+_.h;Object.assign(_,{x:12,w:_.w*T,h:_.h*T}),o.last&&M>p-40&&!this.raw.some(x=>x!==_&&x.alpha>.1&&(x.kind==="text"||x.kind==="image")&&x.y+x.h>_.y+_.h)&&(p=Math.round(Math.max(_.y+_.h+24,p-(M-_.y-_.h))))}o.first&&s.width>=768&&this.bar(e,i);const[v,m]=[this.reach.from+this.anchor()-this.left,this.reach.to+this.anchor()-this.left],g=this.raw.filter(_=>s.width>=768&&_.kind!=="fill"&&_.w<220&&_.h<220&&!this.row.has(_)&&(_.x+_.w<=v+1||_.x>=m-1)),w=new Set(g.filter(_=>_.x<-2||_.x+_.w>e+2)),S=[...w];for(const _ of w)for(const T of g)Math.max(_.x-T.x-T.w,T.x-_.x-_.w)<30&&Math.max(_.y-T.y-T.h,T.y-_.y-_.h)<24&&w.add(T);if(w.size>S.length*2)for(const _ of[...w])S.includes(_)||w.delete(_);const y=this.raw.filter(_=>_.x<e&&_.x+_.w>0&&_.y<p&&_.y+_.h>i&&!w.has(_));if(this.cuts=this.cuts.filter(_=>!w.has(_.op)),!o.first||!o.last){const _={x:-10,y:i,w:e+20,h:p-i,r:qt,turn:null};for(const T of y)(T.y<i||T.y+T.h>p)&&(T.clips=[...T.clips,_])}return this.under(),this.level(e,i,p),this.laid(y),{from:i,to:p,shift:d,doc:o.doc,background:this.background,ground:Ut(this.background),ops:y,solids:this.solids,cuts:this.cuts,links:this.links,sections:this.sections(a,e,i,p),notes:r.names===!1?[]:this.notes(a,e),find:_=>{const T=o.doc.querySelector(_),M=T&&this.boxOf(T.getBoundingClientRect());return M&&M.w>0?M:null},remarks:this.remarks,scene:this.staged||cr.length>0,holds:this.holds,known:this.span&&{from:s.top+this.span.from,to:s.top+this.span.to}}}beyond(e,t){let[i,r]=[0,0];for(const s of this.raw){if(s.kind!=="text"&&s.kind!=="image"||s.alpha<.5||s.w>this.scroller.width*.9)continue;const a=Math.min(s.h,400)*s.w;i+=a,(s.x+s.w>t+4||s.x<e-4)&&(r+=a)}return i?r/i:0}tuck(e,t){for(const i of this.raw){const{mover:r}=i;if(!r?.again||!r.at||r.masks||i.w>(t-e)*.6)continue;const s=Math.min(0,t-12-i.x-i.w)||Math.max(0,e+12-i.x);if(s){i.x+=s;for(const a of new Set([r.box,r.at]))a.x+=s}}}slight(){return this.scroller.most<4&&this.raw.filter(e=>e.kind==="text"||e.kind==="image"||e.kind==="ring").length<6}scenery(e){const t=e.live&&on(e.live)?e.live:this.pictures.get(e.src);if(!t)return!e.live&&!!e.src&&!/svg/.test(e.src.slice(0,60))&&!/\.svg/.test(e.src);const i=24,r=Object.assign(document.createElement("canvas"),{width:i,height:i}).getContext("2d",{willReadFrequently:!0});try{r.drawImage(t,0,0,i,i);const{data:s}=r.getImageData(0,0,i,i);let a=0;for(let l=3;l<s.length;l+=4)s[l]>90&&a++;const o=Array.from({length:i},(l,h)=>[h*i,h*i+i-1]).flat().filter(l=>s[l*4+3]>90).length;return a>i*i*.55||a>i*i*.4&&o>i}catch{return!1}}ground(e){for(let i=e;i;i=i.parentElement){const r=ve(i).backgroundColor;if(nt(r))continue;const{width:s,height:a}=i.getBoundingClientRect();if(s>2&&a>2||i===Ie.doc.body||i===Ie.doc.documentElement)return r}const t=ve(Ie.doc.body).backgroundColor;return nt(t)?ve(Ie.doc.documentElement).colorScheme.includes("dark")&&matchMedia("(prefers-color-scheme: dark)").matches?"rgb(18, 18, 18)":"rgb(255, 255, 255)":t}across(){const e=this.scroller.width;if(this.scroller.most<4&&this.onScreen||this.staged)return{from:0,to:e};let t=[];for(const M of this.raw){if(M.alpha<.25||M.y+M.h<=0)continue;if(M.mover?.again&&M.w>e*.9){const{box:L}=M.mover,D=M.mover.ops.filter(F=>F.alpha>.25&&F.kind!=="shadow"&&(F.kind!=="fill"||!nt(F.paint))&&F.w<e*.9).map(pr).filter(F=>F.w>1&&F.h>1),[N,O]=[Math.max(L.x,Math.min(...D.map(F=>F.x))),Math.min(L.x+L.w,Math.max(...D.map(F=>F.x+F.w)))];O-N>2&&t.push({from:N,to:O,y:M.y,much:Math.min(M.h,400)*(O-N),text:!1,op:M,off:!1});continue}if(M.w>e*.9&&!M.mover?.ride||M.kind==="image"&&M.live?.tagName==="CANVAS"&&!M.live.hasAttribute("width")&&M.live.width===300&&M.live.height===150||M.kind!=="text"&&M.kind!=="image"&&M.kind!=="ring"&&!M.mover)continue;const x=M.turn?ma(M,M.turn):M;let[A,P]=[x.x,x.x+x.w];for(const L of M.clips.map(D=>D.turn?ma(D,D.turn):D))[A,P]=[Math.max(A,L.x),Math.min(P,L.x+L.w)];if(P-A<2)continue;const E=M.kind==="ring"||M.clips.some(L=>this.frames.has(L))?0:Math.min(M.h,400)*(P-A);t.push({from:A,to:P,y:M.y,much:E,text:M.kind==="text",op:M,off:M.h>24&&(M.mover?.ride?M.mover.ride.slides.some(L=>L.x+L.w>e+8):!M.mover&&M.x+M.w>e+8)&&P>e-2})}if(!t.length)return{from:0,to:e};if(this.scroller.most<4&&this.source.last&&this.raw.some(M=>(M.kind==="image"||M.mover)&&M.alpha>.4&&M.w>e*.6&&M.h>this.scroller.view*.6))return{from:0,to:e};const i=t.filter(M=>M.op.alpha>.4&&M.op.h>6);if(this.scroller.most<4&&this.source.last&&i.some(M=>M.from<e*.12)&&i.some(M=>M.to>e*.88))return{from:0,to:e};const r=this.source.last&&this.source.first&&this.scroller.most<this.scroller.view*.3?0:.02,s=(M,x)=>{let A=0;const P=M.reduce((L,D)=>L+D.much,0),E=[...M].sort((L,D)=>x(L)-x(D));return x(E.find(L=>(A+=L.much)>P*r)??E[0])},a=t.filter(M=>M.off);let o=null;if(a.length){const M=N=>a.some(O=>N.y+N.op.h>O.y-4&&N.y<O.y+O.op.h+4),x=t.filter(N=>!M(N)),A=N=>N.op.mover?.ride?.slides[0]?.x??-1,P=a.some(N=>A(N)>=0),E=x.filter(N=>N.text&&(P||N.from<Math.min(...a.map(O=>O.from))-110)),[L,D]=E.length?[s(E,N=>N.from),-s(E,N=>-N.to)]:[0,e];if(E.length>3&&Math.abs(L+D-e)/2<e*.1){const N=B=>(B.from>D||B.to<L)&&a.some(Y=>B.y>Y.y&&B.y<Y.y+Y.op.h+260);this.row=new Set(t.filter(B=>M(B)||N(B)).map(B=>B.op)),t=x.filter(B=>!N(B));const O=Math.min(...a.map(B=>A(B)>=0?A(B):B.from)),F=L-O;(O>40||P)&&F>60&&(o=[O-24,D+F+24])}}const l=t.filter(M=>M.text),h=l.length?-s(l,M=>-M.to)-s(l,M=>M.from):e;this.banner=this.raw.filter(M=>M.kind==="image"&&M.y>this.tall-this.scroller.view&&M.w>h*1.35&&Math.abs(M.x+M.w/2-e/2)<20);for(const M of this.banner){const x=t.findIndex(A=>!A.text&&A.y===M.y&&A.to-A.from>h);x>=0&&t.splice(x,1)}let[u,c]=[s(t,M=>M.from),-s(t,M=>-M.to)];const d=t.reduce((M,x)=>M+x.much,0);for(const M of[!0,!1]){const x=t.filter(D=>D.much).sort((D,N)=>M?D.from-N.from:N.to-D.to);let[A,P]=[0,M?-1/0:1/0];const E=x.findIndex(D=>isFinite(P)&&(M?D.from-P:P-D.to)>120||D.text||D.to-D.from>e*.12?!0:(A+=D.much,P=M?Math.max(P,D.to):Math.min(P,D.from),!1));if(E<1||A>d*.06||this.scroller.most<this.scroller.view)continue;const L=x[E];(M?L.from-P:P-L.to)>120&&([u,c]=M?[Math.max(u,L.from),c]:[u,Math.min(c,L.to)])}const p=[];let f=null;for(const M of[...t].sort((x,A)=>x.y-A.y||x.from-A.from))M.text?f&&Math.abs(M.y-f.y)<2&&M.from>=f.to-4&&M.from-f.to<f.h*.6?f.to=Math.max(f.to,M.to):p.push(f={from:M.from,to:M.to,y:M.y,h:M.op.h}):p.push(M);for(let M=0;M<3;M++)for(const x of p)x.from<u&&x.to>u+20&&(u=x.from),x.to>c&&x.from<c-20&&(c=x.to);for(const M of t)M.text&&M.op.h>90&&M.op.alpha>.5&&M.to<e+2&&M.from>-2&&([u,c]=[Math.min(u,M.from-24),Math.max(c,M.to+24)]);o&&([u,c]=[Math.min(u,o[0]),Math.max(c,o[1])]);const v=this.scroller.view,m=this.raw.find(M=>(M.kind==="image"||M.kind==="fill"&&/url\(/.test(M.paint))&&!M.mover&&M.alpha>.5&&M.y<v*.3&&M.w>e*.97&&M.h>v*.5&&M.h<v*1.6),g=M=>!!M&&(ve(M).position==="fixed"||g(M.parentElement));if(m?.kind==="image"&&m.live&&this.source.first&&this.holds.some(({from:M})=>M<v*.5))[u,c]=[0,e];else if(m&&this.source.first&&e>=768&&!g(m.element??(m.kind==="image"?m.live:null))){const M=x=>x.w>14&&x.h>14&&x.w<e*.5&&x.y>90&&x.y+x.h<m.y+m.h+40&&x.x>-x.w*.3&&x.x+x.w*.7<e&&(x.x+x.w*.6<u||x.x+x.w*.4>c);t.filter(x=>!x.text&&x.op!==m&&x.op.alpha>.4&&M(x.op)).length+this.links.filter(M).length&&([u,c]=[0,e])}const[w,S]=[u,c],y=M=>M<160||M>this.tall-160?e*.06:4;for(const M of t)M.from<u&&M.from>w-y(M.y)&&(u=M.from),M.to>c&&M.to<S+y(M.y)&&(c=M.to);for(const M of this.raw)M.kind!=="fill"||M.alpha<.5||M.w<160||M.h<160||M.w>e*.5||M.x>=u&&M.x+M.w<=c||M.paint.includes("gradient(")||Tn(M.paint,this.background)===Tn(this.background,this.background)||t.filter(x=>x.text&&x.from>=M.x&&x.to<=M.x+M.w&&x.y>=M.y&&x.y<=M.y+M.h).length>3&&([u,c]=[Math.min(u,M.x),Math.max(c,M.x+M.w)]);if(this.source.first&&this.source.last&&e>=768)for(const M of Ie.doc.querySelectorAll("nav,aside")){const x=M.getBoundingClientRect();x.height<this.scroller.view*.6||x.width<100||x.width>e*.25||x.left<-2||x.right>e+2||x.left>e*.08&&x.right<e*.92||x.left>=u&&x.right<=c||t.filter(A=>A.text&&A.op.alpha>.4&&A.from>=x.left-2&&A.to<=x.right+2&&A.op.element&&M.contains(A.op.element)).length>3&&([u,c]=[Math.min(u,x.left),Math.max(c,x.right)])}if(this.source.first&&this.source.last&&e>=768)for(const M of[!0,!1]){const x=this.links.filter(E=>E.y<this.scroller.view&&E.w>12&&E.h>8&&E.h<72&&E.w<e*.25&&E.x>=-2&&E.x+E.w<=e+2&&(M?E.x+E.w*.5<u:E.x+E.w*.5>c)&&(E.element.textContent.trim().length>1||!!E.element.getAttribute("aria-label"))),A=new Set(x.map(E=>Math.round(E.y/12)));if(A.size<3||x.length>A.size*3)continue;const P=M?Math.min(...x.map(E=>E.x))-16:Math.max(...x.map(E=>E.x+E.w))+16;Math.abs(P-(M?u:c))>(c-u)*.6||(M?u=Math.min(u,P):c=Math.max(c,P))}const _=M=>t.filter(x=>x.text&&x.op.alpha>.4&&x.op.h>14&&x.y>160&&x.y<this.tall-400&&x.from>=-2&&x.to<=e+2&&(M?x.from<e*.06:x.to>e*.94));if(e>=768&&u<e*.06!=c>e*.94){const M=_(u>=e*.06);M.length&&_(u<e*.06).some(x=>M.some(A=>Math.abs(x.y-A.y)<60))&&([u,c]=[Math.min(u,...M.map(x=>x.from)),Math.max(c,...M.map(x=>x.to))])}c-u<e*.98&&this.banner.push(...this.raw.filter(M=>M.kind==="image"&&!!M.live&&!this.banner.includes(M)&&M.live.tagName==="CANVAS"&&M.w>e*.95&&M.h<this.scroller.view*.9&&M.y+M.h>this.scroller.height-160&&!l.some(x=>x.y>M.y&&x.y<M.y+M.h)));const T=this.anchor();return{from:Math.max(0,u)-T,to:Math.min(e,c)-T}}aside({left:e,right:t,top:i,bottom:r}){const{width:s,view:a}=this.scroller;return e>s-2||t<2||i>a-2||r<2}stays(e){if(e===this.scroller.root||e===Cd(this.scroller))return!0;if(!this.source.first||this.scroller.most>=4&&!this.staged)return!1;if(this.source.last&&this.onScreen)return!0;const t=i=>i.matches(nn)&&!(i.matches("[aria-live],[role=status]")&&i.textContent.trim()&&!i.matches("[class*=toast i]"))&&ve(i).display!=="none";return!t(e)&&![...e.children].some(t)}get onScreen(){return this.wholly()}get staged(){return this.scene??=(()=>{const{scroller:e}=this;if(e.inner||e.most<e.view||!this.source.last)return!1;const t=Ie.doc.createTreeWalker(this.scope,1,r=>ve(r).position==="fixed"||ve(r).display==="none"?2:1);let i=0;for(let r=t.nextNode(),s=0;r;r=t.nextNode()){if((r.matches("img,video,canvas,svg,iframe")||[...r.childNodes].some(a=>a.nodeType===3&&a.data.trim()))&&!r.matches("script,style,noscript,template")){const a=r.getBoundingClientRect();if(a.width>4&&a.height>4&&zl(r,a)!==0&&!r.closest("[id*=template]")&&++i>4)return!1}if(++s>4e3)return!1}return[...this.scope.querySelectorAll("*")].some(r=>{if(ve(r).position!=="fixed")return!1;const{width:s,height:a}=r.getBoundingClientRect(),o=l=>{const h=l.getBoundingClientRect();return h.width>40&&h.height>8&&(h.top>e.view*2||h.bottom<-e.view)};return s>e.width*.9&&a>e.view*.9&&!!r.textContent.trim()&&![...r.querySelectorAll("*")].slice(0,600).some(o)})})()}scene;wholly(){return this.desk??=[...this.scope.querySelectorAll("*")].slice(0,60).some(e=>{const{width:t,height:i}=e.getBoundingClientRect();return t<this.scroller.width*.97||i<this.scroller.view*.9?!1:e.matches("img,video")||/url\(/.test(ve(e).backgroundImage)})}desk;anchor(){return this.settings.content?this.scope.getBoundingClientRect().left:0}shift(e,t,i){this.each(e,r=>{r.x-=t,r.y+=i},r=>r+i),this.left=t,this.offset.y+=i}each(e,t,i){const r=new Set,s=a=>{!a||r.has(a)||(r.add(a),t(a))};for(const a of e.flatMap(o=>o.mover?[o,...o.mover.ops]:[o]))if(s(a),a.mover&&(s(a.mover.box),s(a.mover.at??null),a.mover.masks?.forEach(s),a.mover.ride?.slides.forEach(s)),a.clips.forEach(s),a.masks?.forEach(s),a.kind==="text"){s(a.over),a.baseline=i(a.baseline);for(const o of a.lines)o.y=i(o.y)}this.solids.forEach(s),this.links.forEach(s);for(const{box:a}of this.paged)s(a);for(const a of this.cuts)s(a.op),a.cy=a.op.y+a.op.h/2}fold(e,t){const i=new Set(this.cuts.filter(u=>u.lift>=3).map(u=>u.op)),r=this.raw.filter(u=>u.alpha>.1&&u.y<t&&u.y+u.h>e&&(u.kind==="text"||u.h<this.scroller.view*.5||u.kind==="image"&&u.w<this.scroller.width*.9)).map(u=>({top:u.y,bottom:u.y+u.h,title:i.has(u)})).sort((u,c)=>u.top-c.top),s=[];let a=e,o=!1;for(const u of r){const[c,d]=o?[pa.titleMost,pa.titleKept]:[pa.most,pa.kept];u.top-a>c&&s.push({at:a+d/2,by:u.top-a-d}),u.bottom>a&&([a,o]=[u.bottom,u.title])}if(!s.length)return t;const l=u=>s.reduce((c,{at:d,by:p})=>c-Math.min(p,Math.max(0,u-d)),u);this.each(this.raw,u=>{const c=l(u.y);u.h=l(u.y+u.h)-c,u.y=c},l);const{folded:h}=this;return this.folded=u=>l(h(u)),l(t)}folded=e=>this.within?e:Xp(this.holds,e);holds=[];within=null;amid(e,t){const i=!this.within&&this.holds.find(a=>a.element.contains(e));if(!i)return t();const{y:r}=this.offset;this.within=i,this.offset.y-=Uh(i,this.scroller.top);const s=t();return this.offset.y=r,this.within=null,s}get tall(){return this.folded(this.scroller.height)}under(){const e=new Map(this.raw.map((a,o)=>[a,o])),t=this.raw.filter(a=>a.kind==="fill"&&!a.mover&&a.w*a.h>4e3&&a.alpha>.9&&!a.turn&&Ld(a.paint));if(!t.length)return;const i=(a,o,l,h)=>t.some(u=>{if(e.get(u)<=o||h&&(!u.element||h.contains(u.element)))return!1;let[c,d,p,f]=[u.x,u.y,u.x+u.w,u.y+u.h];for(const g of u.clips)[c,d,p,f]=[Math.max(c,g.x),Math.max(d,g.y),Math.min(p,g.x+g.w),Math.min(f,g.y+g.h)];const v=Math.min(p,a.x+a.w)-Math.max(c,a.x),m=Math.min(f,a.y+a.h)-Math.max(d,a.y);return v>0&&m>0&&v*m>a.w*a.h*l});this.cuts=this.cuts.filter(a=>a.ride||!i(a.op,e.get(a.op)??1/0,.4));const r=new Map;this.raw.forEach((a,o)=>a.element&&!r.has(a.element)&&r.set(a.element,o));const s=new Map(this.solids.map(a=>[a,null]));for(const a of r.keys()){const o=this.solidOf.get(a);o&&s.get(o)===null&&s.set(o,a)}this.solids=this.solids.filter(a=>{const o=s.get(a);return a.ride||!o||!i(a,r.get(o),.85,o)})}level(e,t,i){const r=c=>!!c.ride||c.x>=-1&&c.x+c.w<=e+1&&c.y>=t-1&&c.y+c.h<=i+1;this.links=this.links.map(c=>c.y+c.h>t&&c.y<i?c:{...c,w:0,h:0});const s=Math.min(1.3,Math.max(1,e/820)),a=this.solids.filter(c=>c.kind==="cell"),[o,l]=[Math.min(...a.map(c=>c.lift)),Math.max(...a.map(c=>c.lift))];for(const c of this.solids)c.kind==="cell"&&(c.lift=l-o<.02?0:this.pieces.cell((c.lift-o)/(l-o),c.w)),c.lift*=s;for(const c of this.cuts)c.lift*=s;this.solids=this.solids.filter(c=>c.lift>.3&&r(c));const h=new Set(this.solids),u=c=>{for(;c&&!h.has(c);)c=c.on;return c};for(const c of this.solids){const d=c.on=u(c.on);c.base=d?.top??0,c.top=Math.round((c.base+c.lift)*4)/4,c.cy=d?.cy??c.y+c.h/2,c.delay=d?.delay??c.x/e*.8}this.cuts=this.cuts.filter(c=>c.ride||r(c.op));for(const c of this.cuts)c.on=u(c.on),c.on?Object.assign(c,{cy:c.on.cy,delay:c.on.delay}):c.delay=c.op.x/e*1.1;for(const c of[...this.solids,...this.cuts]){if(!c.ride)continue;const{box:d,ride:p}=c.ride;c.cy=c.ride.on?.cy??d.y+d.h/2,c.delay=c.ride.on?.delay??Math.min(.5,c.delay),"op"in c?p.cuts.push(c):p.solids.push(c)}this.solids=this.solids.filter(c=>!c.ride),this.cuts=this.cuts.filter(c=>!c.ride)}laid(e){const t=new Set(this.cuts.map(c=>c.op)),i=new Map,r=new Map(e.map((c,d)=>[c,d]));e.forEach((c,d)=>c.element&&!i.has(c.element)&&i.set(c.element,d));const s=c=>(c.kind==="image"?!c.live:c.kind!=="fill"||!c.pane)&&!c.mover&&!c.blend&&!c.group&&!c.masks&&c.alpha>.3,a=(c,d)=>Math.max(0,Math.min(c.x+c.w,d.x+d.w)-Math.max(c.x,d.x))*Math.max(0,Math.min(c.y+c.h,d.y+d.h)-Math.max(c.y,d.y))/(c.w*c.h),o=e.filter(c=>c.kind==="image"&&c.w*c.h>12e4&&c.alpha>.5&&!c.blend&&!t.has(c));this.cuts=this.cuts.filter(c=>c.op.kind!=="image"||!o.some(d=>r.get(d)>(r.get(c.op)??1/0)&&a(c.op,d)>.1&&a(c.op,d)<.97));const l=this.cuts.filter(c=>c.op.kind==="text"&&!c.op.turn&&c.op.h>30&&c.lift>2),h=[];for(const[c,d]of e.entries()){if(!s(d)||d.w*d.h>12e4||d.w*d.h<40||t.has(d)||!d.element)continue;const p=d.turn?ma(d,d.turn):d;if(d.clips.filter(y=>!y.path).map(y=>y.turn&&d.turn?{...ma(y,y.turn),turn:null}:y).some(y=>y.turn||p.x<y.x-1||p.y<y.y-1||p.x+p.w>y.x+y.w+1||p.y+p.h>y.y+y.h+1))continue;const f=this.solidOf.get(d.element),v=d.kind==="text";let m=0,g=null,w=null,S=-1;if(!f&&!d.turn&&(v||d.kind==="image"&&Math.min(d.w,d.h)>=14)){const y=v?{...d,y:d.y+d.h*.2,h:d.h*.6}:d,_=Id(y,this.solids,T=>(i.get(T.element)??1/0)<c&&(!v||!T.element.contains(d.element)),v?6:4);_&&([m,g,S]=[_.top,_,_.element.contains(d.element)?_.link:-1])}for(const y of l){if((r.get(y.op)??1/0)>c||y.op.element===d.element||p.h>y.op.h*.6||a(p,y.op)<.35)continue;const _=(y.on?.top??0)+y.lift;_>m&&([m,g]=[_,y])}if(g)for(const y of h)a(p,y.box??y.op)>.5&&(m=Math.max(m,y.lift-.35));if(v&&!g&&!d.turn&&d.h<60)for(const y of this.solids){const _=y.y-d.y-d.h*.82,T=y.top-y.base;if(_<-d.h*.2||_>T*2||Math.min(y.x+y.w,d.x+d.w)-Math.max(y.x,d.x)<Math.min(d.w*.5,12)||y.element.contains(d.element)||y.on&&!y.on.element.contains(d.element))continue;const M=T-Math.max(0,_)/2;M>m+.5&&([m,g,w]=[M,y,y.on])}g&&h.push({op:d,box:p,over:!0,low:!0,lift:m+.6,on:w,cy:g.cy,delay:g.delay,link:S})}this.cuts.push(...h);const u=new Set(h.filter(c=>c.op.kind!=="text").map(c=>c.op.element));u.size&&(this.solids=this.solids.filter(c=>!u.has(c.element)))}styleOf(e){const t=ve(e),i=this.moving.ends.get(e);return i?new Proxy(t,{get:(r,s)=>{if(typeof s=="string"&&s in i)return i[s];if(s==="webkitTextFillColor"&&i.color&&r.webkitTextFillColor===r.color)return i.color;const a=Reflect.get(r,s,r);return typeof a=="function"?a.bind(r):a}}):t}walk(e,t){if(xf(e)||ta.has(e))return;if(!this.within&&!this.pinned&&this.holds.find(f=>f.element===e)){this.amid(e,()=>this.walk(e,t));return}if(e.matches(T_)||this.settings.skip&&e.matches(this.settings.skip)||!(this.source.first&&this.source.last)&&this.furniture(e))return;const i=this.styleOf(e);if(i.display==="none")return;if(i.display==="contents")return this.inside(e,i,t);const{position:r}=i,s=this.mover?null:Ll(e,i),a=En.has(e)&&e.matches("header,nav,:has(header,nav)");if(!(dr&&dr.hung.contains(e)&&dr.panels.some(f=>e.contains(f)))&&(s||this.moving.slides.has(e)&&!a)&&!this.rows.has(e)&&this.slide(e,i,t,s)||(Hy(e)||this.beats(e))&&this.patch(e,i,t))return;const o={...t};(this.moving.idle.has(e)||Rn(e)&&[...this.moving.idle,...this.moving.slides].some(f=>e.contains(f)))&&(o.idle=!0);const l=e.getBoundingClientRect();if(this.span&&l.height>0&&(l.top>this.span.to||l.bottom<this.span.from)&&r!=="fixed")return;const h=this.boxOf(l);if((r==="sticky"||Fl.has(e))&&l.height<160&&l.width>200&&!e.childElementCount&&!e.textContent.trim())return;const u=r!=="static",c=r==="absolute"||r==="fixed";u&&r!=="fixed"&&this.scroller.top<8&&l.top<60&&l.bottom>4&&l.height<180&&l.width>this.scroller.width*.6&&En.set(e,l.top);const d=r==="relative"&&i.transform!=="none"&&En.has(e)?En.get(e)-l.top-this.scroller.top:0;if(d>4&&d<=l.height+4){const f=this.offset.y;this.offset.y+=d,this.place(e,i,this.boxOf(l),o,t,u,c),this.offset.y=f;return}const p=!this.mover&&Bl.get(e);if(p&&!o.turn&&!this.inWindow(e.parentElement??e)&&zl(e,l)===0){const{slid:f}=this;this.slid={x:f.x+l.left-p.x,y:f.y+l.top+this.scroller.top-bd(e,this.scroller)-p.y},this.place(e,i,this.boxOf(l),o,t,u,c),this.slid=f;return}if(!(r==="fixed"&&!this.framing&&!this.pinned&&!this.staged&&this.scroller.most<4&&l.width>40&&l.height>40&&this.aside(l)&&![...e.querySelectorAll("a,button,img,svg,p")].some(f=>!this.aside(f.getBoundingClientRect())))){if(r==="fixed"&&!this.framing&&dr?.hung!==e&&!this.stays(e)){if(this.pinned)return this.place(e,i,h,o,t,u,c);if(this.opens(e,l)){const w=this.offset.y;this.offset.y-=this.scroller.top,this.pinned=!0,this.place(e,i,this.boxOf(l),o,t,u,c),this.pinned=!1,this.offset.y=w;return}if(this.backdrop(e,i,l)){const w=this.offset.y;return this.offset.y-=this.scroller.top,this.pinned=!0,this.place(e,i,this.boxOf(l),{...o,solid:null},t,u,c),this.pinned=!1,this.offset.y=w,void this.backdrops.push(e)}if(this.revealed(e,l)){const w=this.offset.y;this.offset.y=this.scroller.height-this.scroller.view,this.pinned=!0,this.place(e,i,this.boxOf(l),o,t,u,c),this.pinned=!1,this.offset.y=w;return}if(this.pinnedUp(e,l))return void this.hangs.push([e,o]);if(this.leads(e,i,l))return void this.menus.push([e,o]);const f=this.dock(e,i,l);if(f)return void this.menus.push([f,o]);const v=l.top+this.tucked(e,l),m=l.width>=16&&l.height>=16&&l.height<=120&&i.pointerEvents!=="none"&&(e.matches("a,button,img,svg")||!!e.querySelector("a,button"))&&l.left>=0&&l.right<=this.scroller.width;if(e.matches(Nd)||e.childElementCount<3&&e.querySelector(`:scope>:is(${Nd})`)){if(l.width<8||l.height>this.scroller.view*.9)return;const w=this.offset.y;[...Ie.doc.querySelectorAll("[aria-expanded=true]")].some(S=>{for(let y=S;y;y=y.parentElement)if(ve(y).position==="fixed")return!0;return!1})&&(this.offset.y=0),this.place(e,i,this.boxOf(l),o,t,u,c),this.offset.y=w;return}if(v>60||l.height>180&&!Ad.has(e)||l.width<200&&!m||i.visibility==="hidden"||!this.source.first)return;Ad.add(e),this.scroller.top<8&&parseFloat(i.opacity)>=.95&&Hl.add(e),this.held.push(e);const g=this.offset.y;this.offset.y=this.tucked(e,l),h.y=l.top+this.offset.y,this.place(e,i,h,o,t,u,c),this.offset.y=g;return}if(r==="fixed"&&!this.framing&&!this.pinned&&!this.staged&&l.width<240&&l.height<90&&l.top>this.scroller.view*.8&&(l.right<this.scroller.width*.16||l.left>this.scroller.width*.84)&&this.leads(e,i,l))return void this.menus.push([e,o]);this.place(e,i,h,o,t,u,c)}}pinnedUp(e,t){if(!this.source.first||!this.source.last||this.scroller.width<768||t.width<60||t.height<60||e.matches(nn)||e.textContent.trim().length>60)return!1;const i=[e,...e.querySelectorAll("img,svg")].filter(s=>s.matches("img,svg")).map(s=>s.getBoundingClientRect()),r=i.filter(({width:s,height:a,left:o,right:l})=>s>=56&&a>=56&&s<this.scroller.width*.25&&(l<this.scroller.width*.3||o>this.scroller.width*.7));return r.length>0&&r.length>=i.length*.5}hangs=[];hang(){const e=this.hangs.map(([i])=>i.getBoundingClientRect()).map(i=>i.left+i.width/2);if(!e.some(i=>i<this.scroller.width/2)||!e.some(i=>i>this.scroller.width/2))return;const t=this.offset.y;this.offset.y=0;for(const[i,r]of this.hangs){const s=new Xt(0),a=[this.solids.length,this.cuts.length,this.links.length];this.pinned=!0,this.walk(i,{...r,clips:[],held:[],masks:void 0,context:s,layer:s}),this.pinned=!1;const o=s.flat([]),l=o.filter(u=>(u.kind==="image"||u.kind==="text")&&u.alpha>.1),h=l.some(u=>this.raw.some(c=>c.kind==="text"&&c.alpha>.3&&c.x<u.x+u.w&&c.x+c.w>u.x&&c.y<u.y+u.h&&c.y+c.h>u.y));if(!l.length||h){this.solids.length=a[0],this.cuts.length=a[1],this.links.length=a[2];continue}this.page.over.push(s),this.reach={from:Math.min(this.reach.from,...l.map(u=>Math.max(0,u.x-24))),to:Math.max(this.reach.to,...l.map(u=>Math.min(this.scroller.width,u.x+u.w+24)))};for(const u of o)this.row.add(u)}this.offset.y=t,this.raw=this.page.flat([])}backdrop(e,t,i){const{view:r,width:s}=this.scroller;if(!this.source.first||i.width<s*.95||i.height<r*.9||Math.abs(i.top)>r*.15||e.matches(nn)||t.visibility!=="visible"||parseFloat(t.opacity)<.2||e.matches("canvas,video")||e.contains(this.scroller.root)||!e.querySelector("img,svg")&&(e.querySelector("canvas,video")||![e,...e.querySelectorAll("*")].slice(0,40).some(o=>ve(o).backgroundImage!=="none"||!nt(ve(o).backgroundColor)))||e.querySelectorAll("a[href],button,input,h1,h2,p").length>2)return!1;const a=[...this.scope.querySelectorAll("h1,h2,p,a,button")].find(o=>!e.contains(o)&&o.textContent.trim()&&o.getClientRects().length&&ve(o).position!=="fixed");return!!a&&K_(e,a)}backdrops=[];revealed(e,t){const{view:i,width:r,most:s}=this.scroller;return!this.source.last||s<40||t.top<i*.12||t.height<90||t.width<r*.9||t.bottom<i-2||t.bottom>i+40||e.matches(nn)?!1:[...e.parentElement?.children??[]].some(a=>{const{marginBottom:o,paddingBottom:l,position:h}=ve(a);return a===e||h==="fixed"?!1:Math.abs(parseFloat(o)-t.height)<t.height*.15||Math.abs(parseFloat(l)-t.height)<6||!a.textContent.trim()&&Math.abs(a.getBoundingClientRect().height-t.height)<6})}leads(e,t,i){const{width:r,view:s}=this.scroller;if(!this.source.first||!this.source.last||this.settings.content||r<768||this.lane||e.matches(nn)||/chat|widget|banner/i.test(`${e.id} ${e.getAttribute("class")}`)||t.visibility!=="visible"||t.pointerEvents==="none"||parseFloat(t.opacity)<.9||i.width<24||i.height<20||i.left<0||i.right>r||i.top<0||i.bottom>s+2)return!1;const a=i.top>s*.7&&i.height<170,o=i.top>40||i.height>180?i.width<r*.3&&i.height>60&&(i.right<r*.4||i.left>r*.6):!1;return!a&&!o?!1:[...e.querySelectorAll("a[href],button,[role=button],[role=link]")].filter(l=>{const h=l.getBoundingClientRect();return h.width>8&&h.height>8&&ve(l).visibility==="visible"&&!l.parentElement.closest("a[href],button")}).length>1&&!/cookie|consent/i.test(e.textContent)}dock(e,t,i){if(t.pointerEvents!=="none"||i.width<this.scroller.width*.9)return null;let r=[...e.children];for(let s=0;s<4&&r.length&&r.length<40;s++){const a=r.find(o=>{const l=ve(o);return l.pointerEvents!=="none"&&this.leads(o,l,o.getBoundingClientRect())});if(a)return a;r=r.flatMap(o=>[...o.children])}return null}menus=[];extra=0;lay(){const{scroller:e,reach:t}=this,i={...t},r=this.offset.y,{slid:s}=this;for(const[a,o]of this.menus){const l=a.getBoundingClientRect(),h=l.top>e.view*.7&&l.height<170,u=l.left+l.width/2<e.width/2,c=new Xt(0);let d=0;if(h&&e.most<4)this.offset.y=0,Math.abs(t.from+t.to-e.width)/2<e.width*.12?d=Math.max(t.from-l.left,0)+Math.min(t.to-l.right,0):[i.from,i.to]=[Math.min(i.from,l.left),Math.max(i.to,l.right)];else if(h)this.offset.y=e.height+da-l.top,d=Math.max(t.from-l.left,0)+Math.min(t.to-l.right,0),this.extra=Math.max(this.extra,Math.round(l.height)+da*2);else{this.offset.y=0,d=u?Math.max(0,t.from-da-l.right):Math.min(0,t.to+da-l.left);const[f,v]=[l.left+d,l.right+d];if(this.raw.some(m=>(m.kind==="text"||m.kind==="image")&&m.alpha>.3&&m.w<e.width*.9&&m.x<v&&m.x+m.w>f&&m.y<l.bottom&&m.y+m.h>l.top))continue;i.from=Math.min(i.from,f),i.to=Math.max(i.to,v)}this.slid={x:s.x-d,y:s.y};const p=[this.solids.length,this.cuts.length];this.pinned=!0,this.walk(a,{...o,clips:[],held:[],masks:void 0,context:c,layer:c}),this.pinned=!1,this.page.over.push(c);for(const f of[...c.flat([]),...this.solids.slice(p[0])])this.outside.add(f);for(const f of c.flat([]))this.row.add(f)}if(this.slid=s,this.offset.y=r,Math.abs(t.from+t.to-e.width)/2<e.width*.06){const a=Math.max(t.from-i.from,i.to-t.to);a<(t.to-t.from)*.4&&([i.from,i.to]=[Math.max(0,t.from-a),Math.min(e.width,t.to+a)])}if(this.reach=i,this.raw=this.page.flat([]),this.extra)for(const a of this.raw)a.kind==="fill"&&!a.turn&&!a.mover&&a.w>e.width*.97&&a.y+a.h>this.tall-3&&a.y+a.h<this.tall+3&&(a.h+=this.extra)}title;opening(){return this.title!==void 0?this.title:this.title=this.openingOf()}openingOf(){if(!this.source.first||this.staged)return null;const{scroller:e}=this,t=Ie.doc;if(e.top<8&&!Xr.get(t)?.isConnected){let r=null;for(let a=this.scope.querySelector("h1");a&&a!==t.body;a=a.parentElement)ve(a).position==="fixed"&&(r=a);const s=r?.getBoundingClientRect();r&&s&&s.height>e.view*(s.width>e.width*.9?.6:.9)&&Math.abs(s.top)<8&&!r.closest("dialog,[role=dialog],[aria-modal]")&&!r.contains(this.scroller.root)&&ve(r).visibility==="visible"&&parseFloat(ve(r).opacity)>.5&&Xr.set(t,r)}const i=Xr.get(t);return i?.isConnected?i:null}pinned=!1;opens(e,t){const i=this.opening(),r=this.holds.some(({from:s})=>s<this.scroller.view*.5);return i?e===i||t.height>this.scroller.view*.9&&t.width>this.scroller.width*.9&&!e.contains(i)&&(e.matches("canvas,video")||!!e.querySelector("canvas,video"))&&!e.textContent.trim():this.source.first&&t.height>this.scroller.view*.9&&t.width>this.scroller.width*.9&&!e.textContent.trim()&&!e.matches(nn)&&[e,...e.querySelectorAll("canvas,video")].some(s=>s.matches("canvas,video")&&s.getBoundingClientRect().height>this.scroller.view*.6)&&(r||this.bare())}bare(){return this.empty??=(()=>{const{scroller:e}=this,t=Ie.doc.createTreeWalker(this.scope,5,r=>r.nodeType===1&&/^(fixed)$/.test(ve(r).position)?2:1);let i=0;for(let r=t.nextNode();r;r=t.nextNode()){const s=(r.nodeType===3?r.data.trim()?r.parentElement:null:r.matches("img,video,canvas,svg,iframe")?r:null)?.getBoundingClientRect();if(!(!s?.width||!s.height||s.top+e.top>e.view*.7)&&s.bottom+e.top>120&&++i>1)return!1}return!0})()}empty;tucked(e,t){return this.scroller.top<8&&(t.bottom>4||!En.has(e))&&En.set(e,t.top),Math.max(0,(En.get(e)??t.top)-t.top)}furniture(e){const{first:t,last:i}=this.source;if(e.tagName==="HEADER"&&e.querySelector("h1")&&e.getBoundingClientRect().height>140)return!1;if(!t&&/^(HEADER|NAV)$/.test(e.tagName)&&!e.closest("main,article"))return!0;if(i||e.tagName!=="FOOTER"||e.closest("article,blockquote"))return!1;for(let r=e;r.tagName!=="MAIN";r=r.parentElement){if(r.nextElementSibling&&r.closest("main"))return!1;if(!r.parentElement)break}return!0}place(e,t,i,r,s,a,o){r.element=e;const l=X_(t,s.space);if(r.space=t.transformStyle==="preserve-3d"?l:void 0,l&&t.backfaceVisibility==="hidden"&&$_(l)||k_(e))return;let h=parseFloat(!this.mover&&this.moving.ends.get(e)?.opacity||t.opacity);const u=!!this.within&&this.scroller.top>this.within.start+2||h<.98&&lt(e,"IMG")&&this.cover(e),c=!u&&h<.98&&(Xr.get(Ie.doc)===e||this.arriving(e,t,h,o)),d=!u&&!c&&this.lasting(e,h);(c||e===this.alone||d)&&(h=1);const p=c&&parseFloat(t.opacity)<.05&&!o&&!r.turn&&!this.mover&&!Vi.has(e)?lr(e):null;if(p&&(p.x||p.y)&&Math.abs(p.x)+Math.abs(p.y)<240){const{slid:f}=this;this.slid={x:f.x+p.x,y:f.y+p.y},this.put(e,t,this.boxOf(e.getBoundingClientRect()),r,s,a,o,h,!0),this.slid=f;return}this.put(e,t,i,r,s,a,o,h,c||d)}put(e,t,i,r,s,a,o,l,h){if(l<.02)return void(jr.size<400&&jr.add(e));if(o&&i.w<=1&&i.h<=1&&/hidden|clip/.test(t.overflow))return;if(o&&t.clip.startsWith("rect(")){const[P,E,L,D]=t.clip.match(/-?[\d.]+/g)?.map(Number)??[];if(L-P<=1||E-D<=1)return}r.alpha*=l;const u=Dd(t);u&&(r.turn=r.turn?fa(r.turn,u):u);const c=h?t.filter.replace(/blur\([^)]*\)/g,"").trim()||"none":t.filter;c!=="none"&&(r.filter=`${r.filter} ${c}`.trim()),t.mixBlendMode!=="normal"&&(e.childElementCount&&!Rn(e)&&!r.group?[r.group,r.blend]=[{blend:t.mixBlendMode},""]:r.blend=t.mixBlendMode),o&&(r.clips=r.held);const d=parseInt(t.zIndex),p=a||/flex|grid/.test(e.parentElement?ve(e.parentElement).display:""),f=p&&!Number.isNaN(d)||l<1||t.transform!=="none"||t.filter!=="none"||t.isolation==="isolate"||t.mixBlendMode!=="normal"||q_(t)||t.translate!=="none"||t.scale!=="none"||t.rotate!=="none";if(a||f){const P=new Xt(p&&!Number.isNaN(d)?d:0);(P.z<0?s.context.under:s.context.over).push(P),r.layer=P,f&&(r.context=P)}t.textDecorationLine!=="none"&&t.textDecorationLine?r.deco=t:(o||/^inline-/.test(t.display)||t.float!=="none")&&(r.deco=null);const v=r.turn?this.sizeOf(e,t,i,r.turn):i,m=t.visibility==="visible",g=ga(t,v),w=this.linkOf(e,t,i,m);w>=0&&(r.link=w);const S=v.h>this.scroller.view*.8&&/^linear-gradient\(/.test(e.style?.maskImage??"")&&/-?[\d.]+px/.test(e.style.maskImage)&&e.textContent.trim().length>200,y=h||S||v.w<=0||v.h<=0?[]:this.masksOf(t,v,g,r.turn);y.length&&(r.masks=[...r.masks??[],...y]);const _=this.surface(t,r.behind),T=t.clipPath!=="none"&&!t.clipPath.startsWith("url")&&t.display!=="inline"?t.clipPath:"",M=T?Z_(T,v):null;if(m&&i.w>2&&i.h>2&&!r.turn&&(!T||M)&&this.raise(e,t,M??i,M&&Math.max(...M.r)>0?M.r:g,r,_),nt(t.backgroundColor)||(r.behind=Tn(t.backgroundColor,r.behind)),T&&(r.clips=[...r.clips,M?{...M,turn:r.turn}:{...v,r:qt,turn:r.turn,path:T}]),m&&v.w>0&&v.h>0&&e!==Ie.doc.documentElement&&!this.faces.has(e)){const P=e===Ie.doc.body&&!f?this.page.own:r.layer.own.length||!(a||f)?r.layer.flow:r.layer.own,E=t.display==="inline"&&!r.turn&&!t.backgroundClip.includes("text")?[...e.getClientRects()].filter(L=>L.width>.5):[];if(E.length>1)for(const[L,D]of E.entries()){const[N,O]=[L===0,L===E.length-1],F=g.map((B,Y)=>(Y===0||Y===3?N:O)?B:0);this.paintBox(P,t,this.boxOf(D),F,r,e)}else this.paintBox(P,t,v,g,r,e)}if(!this.mover&&!r.turn&&e!==this.scroller.root){const P=x_(e,t,this.moving.slides);P&&this.rows.set(P.row,P)}const x=e===this.scroller.root||e===Cd(this.scroller)?null:this.clipOf(t,v,g,r.turn);if(x&&(r.clips=[...r.clips,x]),(a||u)&&(r.held=r.clips),m&&this.replaced(e,t,v,g,r))return;const A=this.rows.get(e);A&&this.ride(e,t,r,A)||this.inside(e,t,r)}inWindow(e){const{top:t,bottom:i,height:r}=e.getBoundingClientRect(),{view:s}=this.scroller;return Math.min(i,s)-Math.max(t,0)>Math.min(r,s)*.3}atEdge(e){const{top:t,bottom:i}=e.getBoundingClientRect(),{view:r}=this.scroller,s=(t+i)/2;return i-t<r*.6&&(s<r*.24||s>r*.76)}lasting(e,t){if(this.inWindow(e)&&(t>=.95?qr.set(e,++xd):this.atEdge(e)||qr.delete(e),t>=.95||!this.atEdge(e)))return!1;const i=qr.get(e);if(t>=.95||!i)return!1;const r=e.getBoundingClientRect();return![...e.parentElement?.children??[]].some(s=>{if(s===e||(qr.get(s)??0)<i)return!1;const a=s.getBoundingClientRect();return Math.min(a.right,r.right)-Math.max(a.left,r.left)>r.width*.5&&Math.min(a.bottom,r.bottom)-Math.max(a.top,r.top)>r.height*.5})}arriving(e,t,i,r){if(this.settings.reveal&&e.matches(this.settings.reveal))return!0;if(lt(e,"IMG")||lt(e,"PICTURE"))return!(r&&(this.waits(e)||this.turned(e,i)||this.idle(e)));if(lt(e,"VIDEO")&&e.readyState<2&&!e.poster)return!1;if(Hi.has(e)&&!e.closest("[inert]")&&Ed(e)>=40)return!0;if(i>=.9||e.closest("[inert],[aria-hidden=true]")||e.matches(":disabled,[aria-disabled=true]"))return!1;const s=e.style?.opacity;if(r&&this.waits(e)||r&&this.covers(e)||r&&this.stacked(e))return!1;if(s)return r?t.pointerEvents!=="none"&&!this.idle(e):e.getBoundingClientRect().bottom>this.scroller.view*.75||!this.idle(e);if(r||this.doubled(e))return!1;const a=t.transform!=="none"||t.translate!=="none"||t.animationName!=="none"||/opacity|all/.test(t.transitionProperty)&&t.transitionDuration!=="0s",{width:o,height:l}=e.getBoundingClientRect(),h=l>200&&o>this.scroller.width*.4;return i<.05&&(a||h)}turned(e,t){if(t>.02)return!1;const i=e.getBoundingClientRect();return i.width>8&&[...e.parentElement?.children??[]].some(r=>{if(r===e||r.tagName!==e.tagName||ve(r).position!=="absolute"||parseFloat(ve(r).opacity)<.9||lt(r,"IMG")&&(r.currentSrc.startsWith("data:")||r.naturalWidth<64))return!1;const s=r.getBoundingClientRect();return Math.max(0,Math.min(s.right,i.right)-Math.max(s.left,i.left))*Math.max(0,Math.min(s.bottom,i.bottom)-Math.max(s.top,i.top))>Math.min(i.width*i.height,s.width*s.height)*.5})}idle(e){const{top:t,bottom:i,height:r}=e.getBoundingClientRect(),{view:s}=this.scroller;if((r>1||e.scrollHeight>1)&&t>=-2&&i<=s+2&&parseFloat(ve(e).opacity)<.02&&!e.getAnimations().length){const a=performance.now()>4e3&&this.scroller.top<8&&performance.getEntriesByType("navigation")[0]?.name.split("#")[0]===location.href.split("#")[0];ur.has(e)||ur.set(e,a?0:performance.now())}return performance.now()-(ur.get(e)??1/0)>1200}cover(e){const t=e.getBoundingClientRect();return[...e.parentElement?.querySelectorAll("video")??[]].some(i=>{const r=i.getBoundingClientRect();return i.readyState>1&&(!i.paused||i.currentTime>0)&&Math.abs(r.width-t.width)<8&&Math.abs(r.height-t.height)<8})}waits(e){const t=e.getBoundingClientRect();return t.width>100&&[...e.parentElement?.children??[]].some(i=>{if(i===e||i.tagName!==e.tagName||lt(i,"IMG")&&(i.currentSrc.startsWith("data:")||i.naturalWidth<64))return!1;const r=i.getBoundingClientRect();return Math.abs(r.left-t.left)+Math.abs(r.top-t.top)+Math.abs(r.width-t.width)+Math.abs(r.height-t.height)<8&&parseFloat(ve(i).opacity)>.9&&ve(i).visibility==="visible"})}stacked(e){const t=e.getBoundingClientRect();return!e.textContent.trim()||t.height<4?!1:[...e.parentElement?.children??[]].some(i=>{if(i===e||i.tagName!==e.tagName||!i.textContent.trim())return!1;const r=ve(i);if(r.position!=="absolute"||parseFloat(r.opacity)>.02)return!1;const s=i.getBoundingClientRect();return Math.max(0,Math.min(s.right,t.right)-Math.max(s.left,t.left))*Math.max(0,Math.min(s.bottom,t.bottom)-Math.max(s.top,t.top))>Math.min(t.width*t.height,s.width*s.height)*.6})}covers(e){const t=e.getBoundingClientRect();return[...e.parentElement?.querySelectorAll("img,video,picture")??[]].some(i=>{if(e.contains(i))return!1;const r=i.getBoundingClientRect();return r.width>40&&t.left<r.left+8&&t.right>r.right-8&&t.bottom>r.bottom-8&&t.top<r.bottom})}doubled(e){const t=e.getBoundingClientRect();return[...e.parentElement?.children??[]].some(i=>{if(i===e)return!1;const r=ve(i);if(r.position!=="absolute"||parseFloat(r.opacity)<.3||r.visibility!=="visible"||i.textContent!==e.textContent)return!1;const s=i.getBoundingClientRect();return s.width>=t.width*.9&&s.height>=t.height*.9})}framed(e,t,i,r){let s=null;try{s=e.contentDocument}catch{}if(!s?.defaultView||!s.body?.childElementCount||this.framing||t.w<40||t.h<40)return!1;const a=()=>[r.layer,r.context].reduce((p,f)=>p+f.flow.length+f.over.length+f.under.length,0),[o,l,h]=[Ie.doc,this.slid,a()],u=e.getBoundingClientRect(),[c,d]=[u.left+e.clientLeft,u.top+e.clientTop];this.framing=!0,$r(s),this.slid={x:l.x-c,y:l.y-d};try{const p=ve(s.body),f={...t,r:i,turn:null};this.frames.add(f);const v=[...r.clips,f],m={...r,clips:v,held:v,title:0};for(const g of[ve(s.documentElement).backgroundColor,p.backgroundColor])nt(g)||(r.layer.flow.push({...this.common(t,r),kind:"fill",paint:g,r:i}),m.behind=Tn(g,m.behind));this.inside(s.body,p,m)}finally{this.slid=l,this.framing=!1,$r(o)}return a()>h}framing=!1;frames=new Set;inside(e,t,i){if(e.tagName==="IFRAME")return;const r=e.tagName==="DETAILS"&&!e.open,s=e.shadowRoot;this.pseudo(e,"::before",t,i),t.display==="list-item"&&this.marker(e,t,i);const a=lt(e,"SLOT")&&e.assignedNodes().length?e.assignedNodes({flatten:!0}):(s??e).childNodes;for(const o of a)r&&o.tagName!=="SUMMARY"||(o.nodeType===3?t.visibility==="visible"&&this.text(o,e,t,i):o.nodeType===1&&this.walk(o,i));this.pseudo(e,"::after",t,i)}common(e,t){return{x:e.x,y:e.y,w:e.w,h:e.h,clips:t.clips,masks:t.masks,alpha:t.alpha,turn:t.turn,filter:t.filter,blend:t.blend,...t.group&&{group:t.group},idle:t.idle,element:t.element}}sizeOf(e,t,i,r){const s="offsetWidth"in e;let a=s?e.offsetWidth*Vt(e):parseFloat(t.width),o=s?e.offsetHeight*Vt(e):parseFloat(t.height);return(!a||!o)&&([a,o]=[i.w/(Math.hypot(r[0],r[1])||1),i.h/(Math.hypot(r[2],r[3])||1)]),{x:i.x+(i.w-a)/2,y:i.y+(i.h-o)/2,w:a,h:o}}linkOf(e,t,i,r){if(!e.matches(Ol)||t.pointerEvents==="none"||!r)return-1;let s=i;for(const a of e.querySelectorAll(":scope > span")){const o=ve(a);if(o.position!=="absolute"||o.pointerEvents==="none")continue;const l=this.boxOf(a.getBoundingClientRect());l.w*l.h>s.w*s.h&&l.x<=i.x+2&&l.y<=i.y+2&&l.x+l.w>=i.x+i.w-2&&l.y+l.h>=i.y+i.h-2&&(s=l)}for(const a of["::before","::after"]){const o=ve(e,a);if(o.content!=="none"&&o.position==="absolute"&&o.top==="0px"&&o.left==="0px"&&o.right==="0px"&&o.bottom==="0px"){const l=Gl(e),h=l&&this.boxOf(l.getBoundingClientRect());h&&h.w*h.h>s.w*s.h&&(s=h)}}return s.w<2||s.h<2?-1:this.links.push({x:s.x,y:s.y,w:s.w,h:s.h,element:e,field:e.matches(A_),mover:this.mover?.again?void 0:this.mover??void 0})-1}worded(e,t){const{element:i,field:r}=this.links[t.link];if(r||t.solid?.link===t.link||Gr(t))return 0;const[s,a]=[this.links[t.link],t.solid],o=this.solids.filter(l=>l.element!==i&&i.contains(l.element)&&!l.element.contains(e));if(o.length){const{x:l,y:h,w:u,h:c}=this.boxOf(e.getBoundingClientRect());if(o.some(d=>l+u/2>d.x&&l+u/2<d.x+d.w&&h+c/2>d.y&&h+c/2<d.y+d.h))return 0}return a&&s.w*s.h>a.w*a.h*.8?(a.link<0&&(a.link=t.link),0):(i.textContent?.trim().length??0)>70&&!e.closest("h1,h2,h3,h4,h5,h6,strong,b")?0:this.pieces.link(i)}films=[];playing({x:e,y:t,w:i,h:r}){const s=o=>o.alpha>.5&&o.w>i*1.5&&o.x<=e&&o.y<=t&&o.x+o.w>=e+i&&o.y+o.h>=t+r;if(!this.films.some(s))return!1;const a=this.page.flat([]).findLast(o=>s(o)&&(o.kind==="image"||o.kind==="fill"&&!nt(o.paint)));return a?.kind==="image"&&!!a.live}surface(e,t){const i=!nt(e.backgroundColor)&&Pd(e.backgroundColor,t)>.008||e.backgroundImage!=="none"&&!e.backgroundClip.includes("text"),r=["Top","Right","Bottom","Left"].filter(a=>parseFloat(e[`border${a}Width`])>0&&e[`border${a}Style`]!=="none"&&!nt(e[`border${a}Color`])).length,s=e.boxShadow!=="none"&&jt(e.boxShadow).some(a=>!nt(ca.exec(a)?.[0]??"")&&G_(a));return{filled:i,lined:r===4,shadow:s}}raise(e,t,i,r,s,a){if(this.mover&&(!this.mover.ride||this.mover.masks))return;const o=this.pieces.title(e,t);if(o&&s.solid?.kind!=="button"&&(s.title=o),a.filled&&i.w<=22&&i.h<=22&&i.w>=5&&Math.abs(i.w-i.h)<3&&this.inGrid(e))return this.cell(e,Y_(i,t),t.backgroundColor,s.alpha,s);if(lt(e,"IMG")&&!this.sourceOf(e))return;const l=this.pieces.kind(e,t,i,a,s.solid);if(!l||!this.whole(i,s)||/blur/.test(s.filter)||!this.pieces.asked(e)&&!e.childElementCount&&!e.textContent?.trim()&&!e.matches(Ol)&&!/^(IMG|VIDEO|CANVAS)$/.test(e.tagName)&&(s.layer.z<0||/absolute|fixed/.test(t.position))||!a.filled&&!a.shadow&&!this.pieces.asked(e)&&(Gr(s)||this.playing(i)))return;const[h,u]=l,c=_=>!_.childElementCount&&!_.textContent?.trim()&&!_.matches(Ol);if(h==="tile"&&!this.pieces.asked(e)&&c(e)&&[...e.parentElement?.children??[]].filter(c).length>5||h==="image"&&this.seeThrough(e,a.filled))return;const d=pr({...i,clips:s.clips});if((d.w<i.w-2||d.h<i.h-2)&&(i={x:d.x,y:d.y,w:d.w,h:d.h}),h==="image"&&s.solid&&Math.abs(s.solid.y-i.y)<7&&Math.abs(s.solid.h-i.h)<14)return;const p=!a.lined&&!a.shadow&&nt(t.backgroundColor),f=h!=="image"&&p?ua(jt(t.backgroundImage)[0]):null;if(f&&this.pictures.seeThrough(this.address(f)))return;const v=f?this.address(f):h==="image"&&lt(e,"IMG")&&!a.lined&&!a.shadow?this.address(this.sourceOf(e)):"";if(lt(e,"VIDEO")&&!a.lined&&!a.shadow&&!a.filled&&this.pictures.filmClear(e))return;const m=lt(e,"VIDEO")&&!a.lined&&!a.shadow?this.pictures.filmGround(e):v&&this.pictures.ground(v);if(m&&Ut(s.behind).every((_,T)=>Math.abs(_-m[T])<.035)||h==="card"&&!a.shadow&&!this.pieces.asked(e)&&this.ruled(e,t)||h==="card"&&!a.filled&&!a.shadow&&Math.max(...r)<2&&i.w>560&&i.h>260&&!this.pieces.asked(e))return;const g=s.clips.filter(_=>!_.path&&!_.turn&&Math.abs(_.x-i.x)<6&&Math.abs(_.y-i.y)<6&&Math.abs(_.w-i.w)<12&&Math.abs(_.h-i.h)<12).map(_=>Math.max(..._.r)),w=h==="image"&&lt(e,"IMG")?this.pictures.rounded(this.address(this.sourceOf(e)))*i.w:0;if(Math.max(...r)>40&&Math.max(...r)-Math.min(...r)>Math.min(i.w,i.h)*.3)return;const S=Math.min(Math.max(...r,...g,w),i.w/2,i.h/2),y={...i,r:S,lift:u,top:u,base:0,cy:i.y+i.h/2,delay:0,kind:h,link:s.link,on:s.solid,element:e};this.solids.push(y),this.solidOf.set(e,y),s.solid=y}ruled(e,t){if(nt(t.backgroundColor)||parseFloat(t.borderTopLeftRadius)>2||Ut(t.backgroundColor,"#fff").some((r,s)=>Math.abs(r-Ut(this.background,"#fff")[s])>.01))return!1;const i=e.getBoundingClientRect();return[e.previousElementSibling,e.nextElementSibling].some(r=>{const s=r?.getBoundingClientRect();if(!s?.width)return!1;const a=Math.max(s.left-i.right,i.left-s.right,s.top-i.bottom,i.top-s.bottom);return a>-1.5&&a<2.5})}whole(e,t){if(t.masks)return!1;let[i,r,s,a]=[e.x,e.y,e.x+e.w,e.y+e.h];for(const o of t.clips)o.turn||([i,r,s,a]=[Math.max(i,o.x),Math.max(r,o.y),Math.min(s,o.x+o.w),Math.min(a,o.y+o.h)]);return Math.max(0,s-i)*Math.max(0,a-r)>e.w*e.h*.9}inGrid(e){const t=e.parentElement;return t?t.childElementCount>=60||t.childElementCount>=5&&(t.parentElement?.childElementCount??0)>=7&&t.childElementCount*t.parentElement.childElementCount>=60:!1}seeThrough(e,t){return t?!1:Rn(e)?!0:lt(e,"IMG")?this.pictures.seeThrough(this.sourceOf(e)):lt(e,"CANVAS")}sourceOf(e){return(!e.currentSrc||/^data:image\/(gif|svg)/.test(e.currentSrc))&&(e.dataset.src||e.dataset.lazySrc)||e.currentSrc||e.src}clipOf(e,t,i,r){if(e.overflowX==="visible"&&e.overflowY==="visible"||e.display==="inline")return null;const s=c=>parseFloat(e[`border${c}Width`])||0,[a,o,l,h]=[s("Top"),s("Right"),s("Bottom"),s("Left")],u={x:t.x+h,y:t.y+a,w:t.w-h-o,h:t.h-a-l};return e.overflowX==="clip"&&e.overflowY==="visible"&&Object.assign(u,{y:u.y-1e4,h:u.h+2e4}),e.overflowY==="clip"&&e.overflowX==="visible"&&Object.assign(u,{x:u.x-1e4,w:u.w+2e4}),{...u,r:i.map(c=>Math.max(0,c-Math.max(a,h))),turn:r}}paintBox(e,t,i,r,s,a){const o=this.common(i,s),l=t.boxShadow==="none"?[]:jt(t.boxShadow).reverse(),h=(c,d)=>{if(c.includes("inset")!==d)return;const p=ca.exec(c)?.[0]??"",[f=0,v=0,m=0,g=0]=(c.replace(p,"").match(/-?[\d.]+(?=px)/g)??[]).map(Number);nt(p)||!f&&!v&&!m&&!g||e.push({...o,kind:"shadow",color:p,r,dx:f,dy:v,blur:m,spread:g,inset:d})};if(l.forEach(c=>h(c,!1)),t.backgroundClip.includes("text")||t.webkitBackgroundClip==="text"){const c=jt(t.backgroundImage),d=c.length>1?Math.max(0,c.findIndex(f=>f.includes("gradient(")&&!/transparent|rgba\([^)]*, 0(\.\d+)?\)|\/ 0/.test(f))):0,p=c[d];p.includes("gradient(")?s.ink={paint:p,box:{...i}}:nt(t.backgroundColor)||(s.ink={paint:t.backgroundColor,box:{...i}})}else{if(!nt(t.backgroundColor)){const c=t,[d,p,f,v]=["Top","Right","Bottom","Left"].map(g=>/^(padding|content)-box$/.test(t.backgroundClip)&&nt(c[`border${g}Color`])&&parseFloat(c[`border${g}Width`])||0),m=d||p||f||v?{x:i.x+v,y:i.y+d,w:Math.max(0,i.w-v-p),h:Math.max(0,i.h-d-f)}:i;e.push({...o,...m,kind:"fill",paint:t.backgroundColor,r:m===i?r:r.map(g=>Math.max(0,g-Math.max(d,v)))})}t.backgroundImage!=="none"&&this.backgrounds(e,t,i,r,o,a)}l.forEach(c=>h(c,!0)),this.borders(e,t,o,r);const u=parseFloat(t.outlineWidth);if(u&&t.outlineStyle!=="none"&&t.outlineStyle!=="auto"&&!nt(t.outlineColor)){const c=u+(parseFloat(t.outlineOffset)||0);e.push({...o,...j_(i,c),kind:"ring",color:t.outlineColor,r:r.map(d=>d?d+c:0),width:u})}}masksOf(e,t,i,r){const s=e,a=jt(e.maskImage||s.webkitMaskImage||"none").filter(c=>c!=="none");if(!a.length)return[];const o={...t,r:i,turn:r},l=(c,d)=>{const p=jt(c);return p[d%p.length]},h=`${e.maskComposite} ${s.webkitMaskComposite}`;if(a.length>1&&/exclude|subtract|xor/.test(h)){const c=d=>(/content/.test(`${e.maskClip} ${e.maskOrigin}`)&&parseFloat(s[`padding${d}`])||0)+(parseFloat(s[`border${d}Width`])||0);return[{...o,fit:{size:"auto",position:"0% 0%",repeat:"repeat"},hole:{t:c("Top"),r:c("Right"),b:c("Bottom"),l:c("Left")}}]}const u=a.flatMap((c,d)=>{const p={size:l(e.maskSize||"auto",d),position:l(e.maskPosition||"0% 0%",d),repeat:l(e.maskRepeat||"repeat",d)},f=ua(c);return f?[{...o,src:this.address(f),fit:p}]:c.includes("gradient(")?[{...o,paint:c,fit:p}]:[]});return/intersect|source-in/.test(h)||u.length<2?u:[{...u[0],more:u.slice(1)}]}address(e){try{const t=/^(data|blob):/.test(e)?e:new URL(e,Ie.doc.baseURI).href;return this.settings.picture&&!/^(data|blob):/.test(t)?new URL(this.settings.picture(t),Ie.doc.baseURI).href:t}catch{return e}}backgrounds(e,t,i,r,s,a){const o=jt(t.backgroundImage),l=(h,u)=>{const c=jt(h);return c[u%c.length]};for(let h=o.length-1;h>=0;h--){const u=o[h];if(u==="none")continue;const c={size:l(t.backgroundSize,h),position:l(t.backgroundPosition,h),repeat:l(t.backgroundRepeat,h)},d=l(t.backgroundBlendMode,h),p=d==="normal"?s:{...s,blend:d};l(t.backgroundAttachment,h)==="fixed"&&c.size==="auto"&&(c.size="cover");const f=ua(u);f?e.push({...p,kind:"image",src:this.address(f),fit:c,r}):u.includes("gradient(")&&a&&a!==Ie.doc.body&&!s.turn&&l(t.backgroundAttachment,h)==="fixed"&&ve(Ie.doc.body).backgroundImage.includes(u)?e.push({...p,...this.boxOf(Ie.doc.body.getBoundingClientRect()),clips:[...p.clips,{...i,r,turn:null}],kind:"fill",paint:u,r:qt,fit:c}):u.includes("gradient(")?e.push({...p,kind:"fill",paint:u,r,fit:c}):a&&!this.remarks.includes(`background ${u.slice(0,24)}`)&&this.remarks.push(`background ${u.slice(0,24)}`)}}borders(e,t,i,r){const s=l=>{const[h,u]=[t[`border${l}Color`],t[`border${l}Style`]];return{width:u==="none"||u==="hidden"||nt(h)?0:parseFloat(t[`border${l}Width`]),color:h,style:u}},a=[s("Top"),s("Right"),s("Bottom"),s("Left")],[o]=a;if(a.every(l=>l.width===o.width&&l.color===o.color&&l.style===o.style)&&o.width&&(o.style==="solid"||r.some(l=>l>0)))e.push({...i,kind:"ring",color:o.color,r,width:o.width});else if(a.some(l=>l.width)){const l=h=>parseFloat(t.getPropertyValue(`border-${h}-width`))||0;e.push({...i,kind:"sides",sides:a,...r.some(h=>h>0)&&{round:{r,by:[l("top"),l("right"),l("bottom"),l("left")]}}})}}replaced(e,t,i,r,s){const a=s.layer.flow,o=()=>{const d=g=>parseFloat(t.getPropertyValue(g))||0,[p,f,v,m]=["top","right","bottom","left"].map(g=>d(`border-${g}-width`)+d(`padding-${g}`));return{x:i.x+m,y:i.y+p,w:i.w-m-f,h:i.h-p-v}},l=d=>{a.push(d),this.pieces.stands(e,t,i,s.solid)&&s.alpha>.5&&!s.turn&&this.cut(d,this.pieces.stands(e,t,i,s.solid),s)},h={size:{cover:"cover",contain:"contain",none:"auto","scale-down":"contain",fill:"100% 100%"}[t.objectFit]??"100% 100%",position:t.objectPosition,repeat:"no-repeat"};if(lt(e,"IMG")){const d=this.sourceOf(e),p=o();if(!d||p.w<1||p.h<1)return!0;const f={...this.common(p,s),kind:"image",src:this.address(d),fit:h,r};return this.solidOf.has(e)||!this.pictures.seeThrough(f.src)?a.push(f):l(f),!0}const u=Rn(e)&&e.querySelector(":scope>foreignObject,:scope>g>foreignObject");if(u&&u.textContent.trim()&&!e.querySelector("path,image,use,circle,text,mask,filter")){const d=u.getScreenCTM();d&&(s.turn=Math.abs(d.a-1)+Math.abs(d.d-1)+Math.abs(d.b)+Math.abs(d.c)<.002?null:[d.a,d.b,d.c,d.d]),s.held=s.clips;for(const p of u.children)this.walk(p,s);return!0}if(Rn(e)){const d=this.cells(e,s),p=o();return p.w>0&&p.h>0&&(d?f=>a.push(f):l)({...this.common(p,s),kind:"image",src:this.drawing(e,p),fit:{size:"100% 100%",position:"0 0",repeat:"no-repeat"},r:qt}),!0}if(lt(e,"CANVAS")||lt(e,"VIDEO")){const d=lt(e,"VIDEO")&&(e.readyState<2||e.currentTime===0&&e.poster)?e.poster:"",p={...this.common(o(),s),kind:"image",src:d?this.address(d):"",fit:h,r};return d||(p.live=lt(e,"CANVAS")?rf(e,this.inWindow(e)):b1(e),this.films.push(p)),a.push(p),!0}const c=vf(e);if(c||lt(e,"IFRAME")){if(!c&&this.framed(e,o(),r,s))return!0;const d=c??e,p=!!c||!s.turn&&s.alpha>.5&&yf(d,i);return a.push({...this.common(p?i:o(),s),kind:"fill",paint:p?"transparent":"rgba(127, 127, 127, 0.18)",r,...p&&{pane:d}}),this.remarks.push(`iframe ${d.src.slice(0,80)}`),!0}return lt(e,"INPUT")||lt(e,"TEXTAREA")||lt(e,"SELECT")?(this.field(e,t,o(),s),!0):!1}cells(e,t){const i=e.querySelectorAll("rect");if(i.length<60||t.turn)return!1;const r=i[Math.floor(i.length/2)].getBoundingClientRect();if(r.width<3||r.width>26||Math.abs(r.width-r.height)>3)return!1;for(const s of i){const a=ve(s),o=this.boxOf(s.getBoundingClientRect());Math.abs(o.w-r.width)>1||Math.abs(o.h-r.height)>1||this.cell(s,o,a.fill,parseFloat(a.fillOpacity)*parseFloat(a.opacity),t)}return!0}cell(e,t,i,r,s){if(this.mover||s.clips.some(o=>t.x+t.w>o.x+o.w+1||t.x<o.x-1))return;const a=Pd(i,s.behind)*r;this.solids.push({...t,r:0,lift:a,top:a,base:0,cy:t.y+t.h/2,delay:0,kind:"cell",link:-1,on:s.solid,element:e})}cut(e,t,i){if(this.mover&&(!this.mover.ride||this.mover.masks)||e.w*e.h>6e5||e.w<2||e.h<2||!this.whole(e,i)||/blur/.test(i.filter))return;const r=a=>Ut(a,i.behind).reduce((o,l)=>o+l,0);e.kind==="image"&&e.src&&e.w>50&&e.h>20&&this.pictures.fine(e.src)&&(t=Math.min(t,1.7));const s=e.kind==="image"&&t<2||e.kind==="text"&&(t<2.6||e.h<40&&!e.paint.includes("gradient(")&&r(e.paint)<r(i.behind));this.cuts.push({op:e,lift:t,low:s,on:i.solid,cy:e.y+e.h/2,delay:0,link:i.link})}field(e,t,i,r){if(lt(e,"INPUT")&&/^(checkbox|radio|range|color|file|hidden|image)$/.test(e.type)){if(t.appearance==="none"||e.type==="hidden")return;const _=e.type==="radio",T=_?[50,50,50,50]:[2,2,2,2],M=this.common(i,r);if(e.type==="range")r.layer.flow.push({...M,y:i.y+i.h/2-3,h:6,kind:"fill",paint:"rgb(170, 170, 170)",r:[3,3,3,3]});else{const x=(e.type==="checkbox"||_)&&e.checked;r.layer.flow.push({...M,kind:"fill",paint:x?"rgb(0, 117, 255)":"rgb(255, 255, 255)",r:T}),r.layer.flow.push({...M,kind:"ring",color:x?"rgb(0, 117, 255)":"rgb(118, 118, 118)",r:T,width:1})}return}const s=lt(e,"SELECT")?e.selectedOptions[0]?.text??"":e.value,a=!s&&!lt(e,"SELECT"),o=lt(e,"INPUT")&&e.type==="password",l=a?e.placeholder:o?"\u2022".repeat(s.length):s;if(!l)return;const h=An(l,a?ve(e,"::placeholder").textTransform:t.textTransform),u=a?ve(e,"::placeholder").letterSpacing:t.letterSpacing,c=a?ve(e,"::placeholder").color:t.color,d=a&&parseFloat(ve(e,"::placeholder").opacity)||1,p=va(t),f=xa(p),v=lt(e,"INPUT")&&/^(button|submit|reset)$/.test(e.type),m=si(h,p,u),g=parseFloat(t.lineHeight)||f.ascent+f.descent,w=lt(e,"TEXTAREA")?i.y+g/2:i.y+i.h/2,S=v||t.textAlign==="center"?i.x+(i.w-m)/2:i.x,y={...i,r:qt,turn:r.turn};r.layer.flow.push({...this.common({x:S,y:w-g/2,w:m,h:g},r),alpha:r.alpha*d,clips:[...r.clips,y],kind:"text",text:h,font:p,paint:c,over:null,spacing:u==="normal"?"0px":u,baseline:w+(f.ascent-f.descent)/2,lines:[],rtl:t.direction==="rtl"})}marker(e,t,i){const r=t.listStyleType;if(r==="none"||t.visibility!=="visible")return;const s=/^disclosure-(open|closed)$/.exec(r)?.[1],a=Ie.doc.createRange();a.selectNodeContents(e);const o=a.getClientRects()[0];if(!o)return;const l=t.listStylePosition==="inside",h=ve(e,"::marker"),u=va(h.fontSize?h:t),c=xa(u),d=this.boxOf(e.getBoundingClientRect()),p=[...e.parentElement?.children??[]].filter(x=>x.tagName==="LI").indexOf(e),f=e.parentElement?.start??1,v=e.value||f+p,m=String.fromCharCode(97+(v-1)%26),g=s?s==="open"?"\u25BE":"\u25B8":{disc:"\u2022",circle:"\u25E6",square:"\u25AA","lower-alpha":`${m}.`,"upper-alpha":`${m.toUpperCase()}.`}[r]??(/^["']/.test(r)?r.slice(1,-1):`${v}.`),w=parseFloat(t.fontSize),S=g==="\u2022"||g==="\u25E6"||g==="\u25AA",y=parseFloat(t.lineHeight)||c.ascent+c.descent,_=S?w*.36:si(g,u),T=this.boxOf(o).y,M=l?this.boxOf(o).x-_-w*(s?.12:.3):d.x-_-w*.3;if(S){const x=c.ascent*2/3,A=(x+1)/4,P=l?this.boxOf(o).x-A*2-8:d.x-x-8,[E,L]=[P+A,T+(o.height-c.ascent-c.descent)/2+(c.ascent-x)*1.5+A];i.layer.flow.push({...this.common({x:E-A,y:L-A,w:A*2,h:A*2},i),kind:"fill",paint:h.color||t.color,r:g==="\u25AA"?qt:[A,A,A,A]});return}i.layer.flow.push({...this.common({x:M,y:T,w:_,h:o.height},i),kind:"text",text:g,font:u,paint:h.color||t.color,over:null,spacing:"0px",baseline:T+(Math.min(y,o.height)-c.ascent-c.descent)/2+c.ascent,lines:[],rtl:!1})}counted(e,t,i){return i.replace(/counters?\(([\w-]+)(?:, "[^"]*")?(?:, ([\w-]+))?\)/g,(r,s,a="decimal")=>{let o=0;const l=c=>{const d=m=>new RegExp(`(?:^| )${s} (-?\\d+)`).exec(m)?.[1],[p,f,v]=[d(c.counterReset),d(c.counterIncrement),d(c.counterSet)];p!==void 0&&(o=Number(p)),f!==void 0&&(o+=Number(f)),v!==void 0&&(o=Number(v))},h=Ie.doc.createTreeWalker(Ie.doc.body,1);l(ve(Ie.doc.body));for(let c=h.nextNode();c&&(l(ve(c)),l(ve(c,"::before")),c!==e);c=h.nextNode())l(ve(c,"::after"));t==="::after"&&l(ve(e,t));const u=c=>o>0&&o<27?String.fromCharCode(c+o-1):String(o);return`"${a==="decimal-leading-zero"?String(o).padStart(2,"0"):a==="upper-alpha"||a==="upper-latin"?u(65):a==="lower-alpha"||a==="lower-latin"?u(97):a==="upper-roman"||a==="lower-roman"?H_(o,a[0]==="u"):String(o)}"`})}pseudo(e,t,i,r){const s=ve(e,t),a=s.content.includes("counter")?this.counted(e,t,s.content):s.content;if(a==="none"||a==="normal"||s.display==="none"||s.visibility!=="visible")return;let o=parseFloat(s.opacity);if(o<.02)return;const l=[...a.matchAll(/"((?:[^"\\]|\\.)*)"/g)].map(B=>B[1].replace(/\\(.)/g,"$1")).join(""),h=ua(a.split(" / ")[0]),u=va(s),c=xa(u),d=Dd(s),p={...r,alpha:r.alpha*o};s.filter!=="none"&&(p.filter=`${p.filter} ${s.filter}`.trim()),s.mixBlendMode!=="normal"&&(p.blend=s.mixBlendMode);const f=B=>parseFloat(B)||0,v={t:f(s.paddingTop)+f(s.borderTopWidth),r:f(s.paddingRight)+f(s.borderRightWidth),b:f(s.paddingBottom)+f(s.borderBottomWidth),l:f(s.paddingLeft)+f(s.borderLeftWidth)},m=parseFloat(s.lineHeight)||c.ascent+c.descent,g=s.boxSizing==="border-box";let w=f(s.width)+(g?0:v.l+v.r),S=f(s.height)+(g?0:v.t+v.b);(s.width==="auto"||s.display==="inline")&&(w=(l?si(l,u,s.letterSpacing):0)+v.l+v.r),(s.height==="auto"||s.display==="inline")&&(S=(l?m:0)+v.t+v.b);let y,_;const T=s.position==="absolute"||s.position==="fixed";if(T){if(s.position==="fixed")return;const B=Gl(e)??Ie.doc.documentElement,Y=this.boxOf(B.getBoundingClientRect()),$=ve(B),Q={x:Y.x+f($.borderLeftWidth),y:Y.y+f($.borderTopWidth)};if(B===Ie.doc.documentElement&&Object.assign(Q,{x:-this.left,y:0}),y=Q.x+f(s.left)+f(s.marginLeft),_=Q.y+f(s.top)+f(s.marginTop),r.turn&&B!==Ie.doc.documentElement){const{offsetWidth:ae=Y.w,offsetHeight:we=Y.h}=B,[Me,Be]=[y-Y.x+w/2-ae/2,_-Y.y+S/2-we/2],[He,Xe,re,ce]=r.turn;y=Y.x+Y.w/2+He*Me+re*Be-w/2,_=Y.y+Y.h/2+Xe*Me+ce*Be-S/2}}else{const B=this.boxOf(e.getBoundingClientRect()),Y={x:B.x+f(i.borderLeftWidth)+f(i.paddingLeft),y:B.y+f(i.borderTopWidth)+f(i.paddingTop)},$={x:B.x+B.w-f(i.borderRightWidth)-f(i.paddingRight),y:B.y+B.h-f(i.borderBottomWidth)-f(i.paddingBottom)},Q=i.display.includes("flex")||i.display.includes("grid"),ae=s.display.startsWith("inline")||Q,we=Ie.doc.createRange();we.selectNodeContents(e);const Me=[...we.getClientRects()].filter(Ne=>Ne.width>0),Be=t==="::before"?Me[0]:Me.at(-1),He=Be&&this.boxOf(Be),[Xe,re,ce,Te]=[f(s.marginLeft),f(s.marginRight),f(s.marginTop),f(s.marginBottom)];if(ae&&!(Q&&i.flexDirection.startsWith("column"))){const Ne=Q?f(i.columnGap):0;He?y=t==="::before"?He.x-w-re-Ne:He.x+He.w+Xe+Ne:y=i.textAlign==="center"||Q&&i.justifyContent==="center"?Y.x+($.x-Y.x-w)/2:Y.x+Xe,_=(He&&!Q?He.y+He.h/2:(Y.y+$.y)/2)-S/2+(ce-Te)/2}else y=Y.x+Xe,_=t==="::before"?Y.y+ce:$.y-S-Te}const M=/matrix(3d)?\(([^)]+)\)/.exec(s.transform);if(M){const B=M[2].split(",").map(Number),[Y,$]=M[1]?[B[12],B[13]]:[B[4],B[5]],[Q,ae]=s.transformOrigin.split(" ").map(parseFloat),we=d??[1,0,0,1],[Me,Be]=[w/2-Q,S/2-ae];y+=Y+Q+we[0]*Me+we[2]*Be-w/2,_+=$+ae+we[1]*Me+we[3]*Be-S/2}if(s.translate&&s.translate!=="none"){const[B,Y="0"]=s.translate.split(" "),$=(Q,ae)=>f(Q)*(Q.endsWith("%")?ae/100:1);y+=$(B,w),_+=$(Y,S)}d&&(p.turn=p.turn?fa(p.turn,d):d);const x={x:y,y:_,w,h:S};if(w<=0||S<=0)return;const A=parseInt(s.zIndex),P=T||s.position==="relative"?new Xt(Number.isNaN(A)?0:A):null;P&&(P.z<0?r.context.under:r.context.over).push(P),T&&(p.clips=Gl(e)===e?r.clips:r.held);const E=P?P.flow:r.layer.flow,L=this.masksOf(s,x,ga(s,x),p.turn);if(L.length&&(p.masks=[...p.masks??[],...L]),this.paintBox(E,s,x,ga(s,x),p,null),h&&E.push({...this.common(x,p),kind:"image",src:this.address(h),fit:{size:"100% 100%",position:"0 0",repeat:"no-repeat"},r:qt}),!l.trim())return;const D=_+v.t+(S-v.t-v.b)/2,N=si(l,u,s.letterSpacing),O=w-v.l-v.r,F=y+v.l+(s.textAlign==="center"||/flex|grid/.test(s.display)&&s.justifyContent==="center"?(O-N)/2:0);E.push({...this.common({x:F,y:D-m/2,w:N,h:m},p),kind:"text",text:An(l,s.textTransform),font:u,paint:ql(s),over:null,spacing:s.letterSpacing==="normal"?"0px":s.letterSpacing,baseline:D+(c.ascent-c.descent)/2,lines:[],rtl:!1})}text(e,t,i,r){const{data:s}=e;if(!s.trim()||i.fontSize==="0px")return;const a=va(i),o=xa(a),l=Ie.doc.createRange(),h=i.letterSpacing==="normal"?"0px":i.letterSpacing,u=r.ink&&nt(ql(i))?r.ink:null,c=u?.paint??ql(i),{webkitTextStrokeWidth:d,webkitTextStrokeColor:p}=i,f=parseFloat(d)>0&&!nt(p)?{color:p,width:parseFloat(d)}:void 0;if(nt(c)&&!f)return;const v=parseFloat(i.fontSize),m=i.fontVariationSettings!=="normal"||i.fontOpticalSizing==="none"||i.fontFeatureSettings!=="normal",g=i.direction==="rtl",w=i.textOverflow==="ellipsis"&&i.overflowX!=="visible"&&t.scrollWidth>t.clientWidth+1?this.boxOf(t.getBoundingClientRect()).x+t.clientWidth*Vt(t)-(parseFloat(i.paddingRight)||0):1/0;let S=t;for(let A=0;A<3&&S&&!(parseInt(ve(S).webkitLineClamp)>0);A++)S=S.parentElement;const y=S&&parseInt(ve(S).webkitLineClamp)>0&&S.scrollHeight>S.clientHeight+2?S.getBoundingClientRect():null,_=(A,P,E)=>{if(r.turn||A.length>24||A.length<2||!/\d/.test(A)||An(A,i.textTransform)!==A||Math.abs(si(A,a,h)-E)<Math.max(.6,E*.01))return;const L=[];let D=0;for(const N of A){l.setStart(e,P),l.setEnd(e,P+=N.length);const O=l.getBoundingClientRect();L.length||(D=O.left),L.push(O.left-D+(/\d/.test(N)?(O.width-si(N,a))/2:0))}return L},T=r.title||r.link<0||v<9?0:this.worded(t,r);let M=null;const x=(A,P,E)=>{const L=this.boxOf(P);let D=L;if(r.turn){const Y=si(An(A,i.textTransform),a,h),$=o.ascent+o.descent;D={x:L.x+(L.w-Y)/2,y:L.y+(L.h-$)/2,w:Y,h:$}}const N=D.y+(D.h-o.ascent-o.descent)/2+o.ascent;let O=h;if(m&&!E&&!r.turn&&A.length>1){const Y=(D.w-si(An(A,i.textTransform),a,h))/[...A].length;Math.abs(Y)>.04&&Math.abs(Y)<v*.12&&(O=`${(parseFloat(h)+Y).toFixed(3)}px`)}if(D.x+D.w>w){const Y=w-D.x;for(;A&&si(`${A}\u2026`,a,h)>Y;)A=A.slice(0,-1);A+="\u2026",E=void 0,D={...D,w:si(A,a,h)}}const F={...this.common(D,r),kind:"text",text:An(A,i.textTransform),font:a,paint:c,over:u?.box??null,stroke:f,spacing:O,baseline:N,...E&&{places:E},lines:J_(r.deco??i,N,v),rtl:g};if(M?.lines.length&&F.lines.length&&Math.abs(M.baseline-N)<1&&D.x>M.x)for(const Y of M.lines)Y.w=D.x-M.x;M=F,r.layer.flow.push(F);const B=r.title||T;return B&&!r.turn&&!nt(c)&&r.alpha>.4&&this.cut(F,B,r),D.x+D.w<w};for(const A of s.matchAll(/\S+/gu)){l.setStart(e,A.index),l.setEnd(e,A.index+A[0].length);const P=l.getClientRects();if(!P.length)continue;if(y&&P[0].top>y.bottom-3){const N=M;if(!N)break;const O=this.boxOf(y).x+y.width-N.x;let{text:F}=N;for(;F&&si(`${F}\u2026`,a,h)>O;)F=F.slice(0,-1);Object.assign(N,{text:`${F}\u2026`,w:si(`${F}\u2026`,a,h),places:void 0});break}if(P.length===1){const[N]=P;if(N.width>0&&!x(A[0],N,_(A[0],A.index,N.width)))break;continue}let E="",L=null,D=A.index;for(const N of A[0]){l.setStart(e,D),l.setEnd(e,D+=N.length);const O=l.getClientRects()[0];if(!O)continue;L&&Math.abs(O.top-L.top)>2&&(x(E,L),E="",L=null),E+=N;const F=L??O;L=new DOMRect(Math.min(F.left,O.left),F.top,Math.max(F.right,O.right)-Math.min(F.left,O.left),F.height)}E&&L&&x(E,L)}}sections(e,t,i,r){const{settings:s}=this;let a=[];const o=U=>{const{y:G}=this.lies(U),W=cr.find(K=>K!==U&&K.contains(U));return W?G-this.lies(W).y+this.lies(W.parentElement).y:G},l=U=>{if(!/\p{L}/u.test(U))return"";const G=U.replace(/[\u200b#¶]/g,"").replace(/\s+/g," ").trim().replace(/^(?![0-9])\p{Nd}+\s+/u,"").replace(/^[-–—•·*›»→|/\\]+\s+|\s+[-–—•·*›»→|/\\]+$/g,"").replace(/(?<=^|[\s.!?])(\S.{2,}?\S)(?:\s*\1)+(?=$|[\s\p{Lu}])/gu,"$1").trim();if(G.length<=18)return G;const W=G.slice(0,18);return`${(W.lastIndexOf(" ")>7?W.slice(0,W.lastIndexOf(" ")):W).replace(/[\s.,;:…]+$/,"")}\u2026`};if(this.lane&&!s.sections){const U=W=>{const K=[...W.children].find(le=>Pt(le).trim());return K&&!Rn(K)?U(K):Pt(W)},G=W=>{const K=W.querySelector("h1,h2,h3,h4"),le=[...W.children].find(Z=>Z.getBoundingClientRect().height<40&&Pt(Z).trim());return l(W.getAttribute("aria-label")??(le&&Pt(le))??(K&&gi(K))??U(W))};return this.lane.panels.map((W,K)=>({name:G(W)||(K?"":"Top"),y:o(W)-30,at:W})).filter(W=>W.name).map(({name:W,y:K,at:le},Z,R)=>{const se=this.lies(le),ie={x:se.x-t/2,y:se.y+Math.min(se.h/2,150),h:this.solidOf.get(le)?.top??0,pale:Ut(this.background).reduce((b,k)=>b+k,0)>1.5},I=R[Z+1]?.y??r;return{name:W,x:0,y:Z?K:i,w:t,h:I-(Z?K:i),targets:[ie]}})}s.sections&&(a=s.sections.flatMap(({name:U,at:G})=>{const W=Ie.doc.querySelector(G);return W||this.remarks.push(`section "${U}": nothing matches ${G}`),W?[{name:U,y:o(W),at:W}]:[]}));const h=U=>{const G=ve(U);return G.clip.startsWith("rect(")||/inset\((50|100)%/.test(G.clipPath)||U.getBoundingClientRect().height<U.offsetHeight*Vt(U)*.75?!1:U.getClientRects().length&&G.visibility==="visible"&&U.getBoundingClientRect().height>8&&U.getBoundingClientRect().width>4&&!U.closest("nav,footer,dialog,aside")},u=U=>{const G=U.closest('a,button,[role="button"]')??U.querySelector('a,button,[role="button"]');return!G||G.getBoundingClientRect().height>72||Pt(G).trim()!==Pt(U).trim()?!1:[G,...G.querySelectorAll("*")].some(W=>{const[K,le]=[G.getBoundingClientRect(),W.getBoundingClientRect()];if(le.width<K.width*.9||le.height<K.height*.9)return!1;const Z=ve(W);return!nt(Z.backgroundColor)||Z.backgroundImage!=="none"||Z.boxShadow!=="none"||parseFloat(Z.borderTopWidth)>0&&parseFloat(Z.borderLeftWidth)>0})},c=U=>{const G=[...Ie.doc.querySelectorAll('header a[href*="#"], nav a[href*="#"]')];if(G.some(U))return G;const W=[...Ie.doc.querySelectorAll('a[href*="#"]')].filter(K=>K.getClientRects().length&&K.getBoundingClientRect().height<72&&U(K)&&Pt(K).trim());for(const K of W)for(let le=K.parentElement;le&&le!==Ie.doc.body;le=le.parentElement){const Z=W.filter(R=>le.contains(R));if(!(new Set(Z.map(U)).size<3)){if(Z.reduce((R,se)=>R+Pt(se).trim().length,0)>Pt(le).trim().length*.7)return Z;break}}return G},d=(U,G)=>{const[W,K]=[U.getBoundingClientRect(),G.getBoundingClientRect()];return W.top>K.top-8&&W.bottom<K.bottom+8&&(W.right<=K.left+4||W.left>=K.right-4)},p=U=>{const G=parseFloat(ve(U).fontSize);return G<22&&U.getBoundingClientRect().height>G*2.2&&Pt(U).trim().length>60},f=U=>{const{span:G}=this;return G?U.filter(W=>{const{top:K,bottom:le}=W.getBoundingClientRect();return le>G.from&&K<G.to}):U};let v=f([...e.querySelectorAll("h1,h2")]).filter(U=>h(U)&&!u(U)&&!p(U));v=v.filter(U=>{const G=U.getBoundingClientRect();return!v.some(W=>{if(W===U||W.getBoundingClientRect().left>G.left-60||W.getBoundingClientRect().top>G.top+8)return!1;let K=W;for(;K.parentElement&&!K.parentElement.contains(U);)K=K.parentElement;const le=K.getBoundingClientRect();return K!==W&&le.right<=G.left+4&&le.bottom>G.bottom+this.scroller.view*.6&&le.width>G.width*1.2})});const m=U=>{const G=U.closest("a");if(G&&!U.matches("h1")&&G.getBoundingClientRect().height>72&&(Pt(G).trim().length>Pt(U).trim().length+12||G.querySelector("img,video,canvas,svg")))return!0;for(let W=U.parentElement,K=0;W&&W!==e&&K<6;W=W.parentElement,K++){const[le,Z]=[W,W.getAttribute("class")];if(!(!W.matches("li,article")&&!U.closest("button,a"))&&[...W.parentElement?.children??[]].filter(R=>R.tagName===le.tagName&&R.getAttribute("class")===Z&&R.querySelectorAll(U.tagName).length===1).length>2&&W.getBoundingClientRect().height<this.scroller.view*.7)return!0}return!1},g=U=>{if(m(U))return!0;for(let G=U.parentElement,W=0;G&&G!==e&&W<6;G=G.parentElement,W++){const K=G.getAttribute("class"),le=[...G.parentElement?.children??[]].filter(ie=>ie.tagName===G.tagName&&ie.getAttribute("class")===K&&ie.querySelector(U.tagName));if(le.length<2)continue;const Z=G.getBoundingClientRect(),R=(ie,I)=>ie!==I&&Math.abs(ie.getBoundingClientRect().top-I.getBoundingClientRect().top)<8&&ie.getBoundingClientRect().width>0;if(U.closest("article,li,a,figure")&&le.some(ie=>R(ie,G))||le.length>2&&le.some(ie=>le.some(I=>R(ie,I)))&&le.every(ie=>ie.querySelectorAll(U.tagName).length===1)&&Z.height<this.scroller.view&&(!nt(ve(G).backgroundColor)||ve(G).boxShadow!=="none"||G.querySelector("img,video,canvas")))return!0;const se=ve(G);return le.length>2&&[se.borderLeftWidth,se.borderTopWidth,se.borderBottomWidth].every(ie=>parseFloat(ie)>0)&&!nt(se.borderLeftColor)&&Z.height<this.scroller.view*.6}return!1},w=U=>{if(U.matches("h1"))return!1;const G=[...U.parentElement?.children??[]].find(K=>K.matches("h1")&&K.getClientRects().length),W=G?U.getBoundingClientRect().top-G.getBoundingClientRect().bottom:-1;return!!G&&W>-8&&W<60},S=v.filter(U=>!g(U)),y=U=>{const G=S.filter(K=>K.compareDocumentPosition(U)&4).pop();let W=U;for(;W&&!W.contains(G??null);)W=W.parentElement;return!G||!W||S.every(K=>W.contains(K))};S.length>1?v=v.filter(U=>S.includes(U)||y(U)):v.length>7&&v.filter(m).length>=v.length-1&&(v=v.filter(U=>!m(U))),v=v.filter(U=>!w(U));const _=f([...e.querySelectorAll("h3,h4,h5,h6")]).filter(U=>h(U)&&!u(U)),T=U=>{const G=U.length<3,W=R=>R.querySelector('[class*="sr-only"],[class*="visually-hidden"]')?.textContent?.trim()||null,K=R=>{let se=R.parentElement;for(;se?.parentElement&&se.childElementCount===1;)se=se.parentElement;return se},le=new Set(U.flatMap(({at:R})=>(R?.closest("section")?K(R.closest("section")):null)??[]));let Z=[...e.querySelectorAll("section,[id]")].flatMap(R=>{const se=R.getBoundingClientRect();if(se.height<100||se.width<200||v.some(he=>R.contains(he))||R.closest("nav,footer,aside,dialog,header")||!R.matches("section")&&se.height<240)return[];const ie=[...R.querySelectorAll("*")].filter(he=>[...he.childNodes].some(pe=>pe.nodeType===3&&pe.data.trim())).map(he=>({at:he,box:he.getBoundingClientRect()})).filter(({at:he,box:pe})=>pe.height>6&&pe.width>6&&pe.left<this.scroller.width&&ve(he).visibility==="visible"),I=Math.min(...ie.map(he=>he.box.top)),b=ie.filter(he=>he.box.top<I+40).sort((he,pe)=>he.box.left-pe.box.left)[0];if(!b||I>se.top+140)return[];const k=b.at.closest("a,button,li,label,[role=tab]");for(let he=b.at;he&&he!==R&&he.getBoundingClientRect().height<48;he=he.parentElement)W(he)&&(b.at=he);for(;b.at.parentElement!==R&&R.contains(b.at.parentElement)&&b.at.parentElement.getBoundingClientRect().height<48&&(W(b.at.parentElement)||Pt(b.at.parentElement).trim().length<=30);)b.at=b.at.parentElement;const H=W(b.at)??gi(b.at),[z,ue]=[H.trim(),l(H)];if(!ue||z.length>30||b.box.height>48||b.box.left>Math.min(...ie.map(he=>he.box.left))+60||k&&R.contains(k)&&!(k.matches("a")&&R.matches("section")))return[];const{fontWeight:fe,fontSize:V}=ve(b.at);return[{name:ue,y:o(R)-24,at:R,strong:parseInt(fe)>=600||parseFloat(V)>=18}]});return Z=Z.filter((R,se)=>!Z.some((ie,I)=>I<se&&(Math.abs(ie.y-R.y)<90||ie.name===R.name&&ie.at.contains(R.at)))&&!U.some(ie=>Math.abs(ie.y-R.y)<90)),new Set(Z.map(R=>R.name)).size<Z.length?[]:Z.length>2&&(G||Z.length>=U.length-1)?Z:Z.filter(R=>R.strong&&R.at.matches("section")&&le.has(K(R.at)))},M=U=>{const G=new Map;for(const K of f([...e.querySelectorAll("p,div,span,strong,b,dt,label")])){const le=K.textContent.trim();if(le.length<3||le.length>30||/^[\d\W]/.test(le)||[...K.children].some(z=>!z.matches("br,svg,b,strong,i,em,span")||z.childElementCount>0)||K.closest("nav,footer,header,aside,dialog,a,button,li,figure,pre,label[for],[aria-hidden=true]"))continue;const Z=K.getBoundingClientRect(),R=ve(K);if(Z.height<8||Z.height>40||Z.width<12||R.visibility!=="visible"||parseFloat(R.opacity)<.3||K.childElementCount===1&&K.firstElementChild.textContent.trim()===le)continue;let se;for(let z=K,ue=0;z&&z!==e&&ue<4;z=z.parentElement,ue++){const fe=[...z.parentElement?.children??[]],V=fe.slice(fe.indexOf(z)+1).filter(he=>he.getClientRects().length&&he.getBoundingClientRect().height>1);if(se=V.find(he=>he.getBoundingClientRect().top>Z.bottom-6),se||V.length&&Pt(V[0]).trim().length>12||fe.indexOf(z)>0)break}if(!se||se.textContent.trim()==="")continue;const ie=se.getBoundingClientRect();if(ie.height<48||ie.top<Z.bottom-6||ie.top>Z.bottom+80||ie.left>Z.left+60)continue;const I=[...se.querySelectorAll("*"),se].find(z=>[...z.childNodes].some(ue=>ue.nodeType===3&&ue.data.trim())),b=I&&ve(I);if(!b||b.fontSize===R.fontSize&&b.fontWeight===R.fontWeight&&b.color===R.color&&b.textTransform===R.textTransform&&b.fontFamily===R.fontFamily)continue;const k=[R.fontSize,R.fontWeight,R.textTransform,R.color,R.fontFamily,le===le.toUpperCase()].join(),H=l(gi(K));H&&!/\b(19|20)\d\d\b/.test(le)&&G.set(k,[...G.get(k)??[],{name:H,y:o(K)-24,at:K,x:Z.left}])}let W=[];for(const K of G.values()){const le=K.sort((R,se)=>R.y-se.y).filter((R,se)=>!se||R.y-K[se-1].y>60);if(le.length<2||le.length>12||K.length>le.length*1.3||new Set(le.map(R=>R.name)).size<le.length||Math.max(...le.map(R=>R.x))-Math.min(...le.map(R=>R.x))>40)continue;const Z=le.slice(1).map((R,se)=>R.y-le[se].y).sort((R,se)=>R-se);Z[Math.floor(Z.length/2)]<110||le[le.length-1].y-le[0].y>(W.length?W[W.length-1].y-W[0].y:0)&&(W=le)}return W.filter(K=>!U.some(le=>Math.abs(le.y-K.y)<60)).map(({name:K,y:le,at:Z})=>({name:K,y:le,at:Z}))},x=new Map,A=U=>{const G=U.getBoundingClientRect();for(let W=U.parentElement,K=0;W&&W!==e&&K<5;W=W.parentElement,K++){if(W.querySelectorAll("h1,h2").length>1)return null;const le=[...W.querySelectorAll("img,video,canvas")].map(Z=>Z.getBoundingClientRect()).find(Z=>Z.height>120&&Z.width>160&&Z.bottom<=G.top+8&&G.top-Z.bottom<90&&Z.left<G.right&&Z.right>G.left);if(le&&W.getBoundingClientRect().height<this.scroller.view*1.6)return this.boxOf(le)}return null};if(!s.sections){const U=new Set,G=Z=>Z.pathname===Ie.doc.location.pathname&&Z.hash.length>1?Ie.doc.getElementById(decodeURIComponent(Z.hash.slice(1))):null;for(const Z of c(G)){const R=G(Z);if(!R||U.has(R)||!e.contains(R)||!R.getClientRects().length||R.getBoundingClientRect().height<4&&!R.textContent.trim()&&![...v,...e.querySelectorAll("h3,h4,section,article")].some(b=>b.getClientRects().length&&o(b)>o(R)-8&&o(b)<o(R)+240))continue;U.add(R);const se=R.contains(e)||R.getBoundingClientRect().height>this.scroller.height*.8,ie=se&&e.querySelector("h1"),I=se?ie&&Pt(ie).trim().length<=18&&l(gi(ie))||"Top":l(gi(Z));I&&a.push({name:I,y:o(R),at:R})}if(a.length>=3){const Z=new Set([...U].map(R=>(R.matches("h1,h2")?R:R.querySelector("h1,h2"))?.tagName));for(const R of v){const se=o(R)-24,ie=l(gi(R));ie&&Z.has(R.tagName)&&![...U].some(I=>I.contains(R)||R.contains(I)||d(R,I))&&!a.some(I=>Math.abs(I.y-se)<90)&&a.push({name:ie,y:se,at:R})}}else{a=v.map((ie,I)=>{const b=I||!ie.matches("h1")?A(ie):null;return b&&x.set(ie,b),{name:l(gi(ie)),y:(b?.y??o(ie))-24,at:ie}}).filter(ie=>ie.name),a.length<3&&a.push(...T(a)),a.length<3&&a.push(...M(a));let Z=[];const R=ie=>ie.length?ie[ie.length-1].y-ie[0].y+1:0,se=[];for(const ie of a.length>2?[]:["H3","H4","H5","H6"]){const I=_.filter(k=>k.tagName===ie&&!(a.length?g(k):m(k))),b=[];for(const k of I.sort((H,z)=>o(H)-o(z))){const H=l(gi(k));H&&(!b.length||o(k)-24-b[b.length-1].y>60)&&b.push({name:H,y:o(k)-24,at:k})}!b.length||I.length/b.length>2||new Set(b.map(k=>k.name)).size<b.length||(a.length+se.length<3&&se.push(...b.filter(k=>parseFloat(ve(k.at).fontSize)>=19&&!se.some(H=>Math.abs(H.y-k.y)<90))),R(b)>R(Z)*1.3&&(Z=b))}a.push(...(se.length?se:Z).filter(ie=>!a.some(I=>Math.abs(I.y-ie.y)<90)))}const W=a.flatMap(({at:Z})=>Z?[Z.matches("h1,h2,h3,h4,h5,h6")?Z:Z.querySelector("h1,h2,h3,h4,h5,h6")]:[]).filter(Z=>Z!==null&&!Z.matches("h1"));if(W.length){const Z=(k,H)=>{const[z,ue]=[k.getBoundingClientRect(),H.getBoundingClientRect()];return Math.abs(o(k)-o(H))<90&&(z.right<=ue.left+4||z.left>=ue.right-4)},R=k=>parseFloat(ve(k).fontSize)*Vt(k),se=W.map(R).sort((k,H)=>k-H)[Math.floor(W.length/2)],ie=[...v,..._].filter(k=>!W.includes(k)&&!k.matches("h1")&&R(k)>=Math.max(20,se*.72)&&!k.closest("li,a,button,figure,table")&&!g(k)&&!v.some(H=>H.matches("h1")&&Z(H,k))).sort((k,H)=>o(k)-o(H)),I=ie.filter(k=>!ie.some(H=>H!==k&&Math.abs(o(H)-o(k))<60)),b=[...a.map(k=>k.y+24),...I.map(o),r].sort((k,H)=>k-H);for(const k of I){const H=o(k),z=l(gi(k)),ue=b.find(he=>he>H+1)??r;if(!z||ue-H<260||a.some(he=>Math.abs(he.y+24-H)<200))continue;const fe=W.filter(he=>o(he)<H).sort((he,pe)=>o(pe)-o(he))[0];let V=fe??null;for(;V?.parentElement&&!W.some(he=>he!==fe&&V.parentElement.contains(he));)V=V.parentElement;V?.contains(k)&&R(k)<se*.95||a.push({name:z,y:H-24,at:k})}}{const Z=a.length<3,R=a.flatMap(({at:se})=>se?[se.closest("section")??se]:[]);for(const se of e.querySelectorAll("section[aria-label],section[aria-labelledby]")){const ie=se.getBoundingClientRect(),I=se.getAttribute("aria-labelledby"),b=l(se.getAttribute("aria-label")??(I&&Ie.doc.getElementById(I.split(" ")[0])?.textContent)??"");if(!b||ie.height<60||ie.width<200||ve(se).visibility!=="visible"||v.some(H=>se.contains(H))||!Z&&(ie.height<160||R.some(H=>H.contains(se)||se.contains(H))||se.closest("nav,footer,aside,dialog,[role=dialog]")||!R.some(H=>H.matches("section")&&(H.parentElement===se.parentElement||H.parentElement===se.parentElement?.parentElement)))||se.querySelector("section[aria-label],section[aria-labelledby]"))continue;const k=o(se)-24;a.some(H=>Math.abs(H.y-k)<90)||a.push({name:b,y:k,at:se})}}a.length>=3&&a.push(...T(a)),a.sort((Z,R)=>Z.y-R.y),a=a.filter((Z,R)=>R===0||Z.y-a[R-1].y>(a[R-1].at?.matches("h1")?90:60)),a=a.filter(Z=>Z.y>=i-40&&Z.y<r);const K=Z=>(a[Z+1]?.y??r)-a[Z].y,le=new Map;a.forEach((Z,R)=>{const se=le.get(Z.name);(se===void 0||a[se].y-i<this.scroller.view&&K(R)>K(se)*1.5)&&le.set(Z.name,R)}),a=a.filter((Z,R)=>le.get(Z.name)===R);for(const{element:Z}of this.holds){const R=a.filter(({at:se})=>se&&Z.contains(se));R.length&&(Vl.has(Z)||Vl.set(Z,R[0].name),R[0].name=Vl.get(Z),a=a.filter(se=>se===R[0]||!R.includes(se)))}if(this.staged?a=[{name:e.querySelector("h1")&&l(gi(e.querySelector("h1")))||"Top",y:i}]:this.source.name&&!(this.source.first&&this.source.last)?a=[{name:this.source.name,y:i}]:(!a.length||a[0].y-i>500||a[0].y-i>100&&!a[0].at?.matches("h1")&&!a[0].at?.querySelector("h1"))&&a.unshift({name:this.source.name??"Top",y:i}),a.length>16){const Z=(a.length-1)/15;a=Array.from({length:16},(R,se)=>a[Math.round(se*Z)])}}const P=a[0]?.at;if(!s.sections&&P?.matches("h1")&&!a.some(U=>U.name==="Top")){const U=Ie.doc.createRange();([...P.querySelectorAll("svg,img")].some(G=>{const W=G.getBoundingClientRect(),K=Ie.doc.createTreeWalker(P,4);for(;K.nextNode();){const le=K.currentNode;if(!/^\p{Ll}/u.test(le.data))continue;U.setStart(le,0),U.setEnd(le,1);const Z=U.getBoundingClientRect();if(Math.abs(Z.left-W.right)<4&&Z.top<W.bottom&&Z.bottom>W.top)return!0}return!1})||/^\p{Ll}\S*\s+\S+[\s…]/u.test(a[0].name))&&(a[0].name="Top")}a.sort((U,G)=>U.y-G.y);const E=U=>!this.outside.has(U)&&U.clips.every(G=>U.y+U.h/2>G.y&&U.y+U.h/2<G.y+G.h&&U.x+U.w>G.x&&U.x<G.x+G.w),L=[...this.raw,...this.cuts.map(U=>U.op)].filter(U=>U.kind==="text"&&U.alpha>.2&&E(U)),D=new Map(this.cuts.map(U=>[U.op,U.lift])),N=(U,G)=>U.x+U.w>G.x-2&&U.x<G.x+G.w+2&&U.y+U.h/2>G.y&&U.y+U.h/2<G.y+G.h,O=U=>U.reduce((G,W)=>!G||W.y+W.h/2<G.y||W.x<G.x&&W.y<G.y+G.h/2?W:G,null),F=[...L.map(U=>({x:U.x,y:U.y,w:U.w,h:U.h,top:D.get(U)??0,solid:!1})),...this.raw.filter(U=>U.kind!=="text"&&U.kind!=="shadow"&&U.alpha>.2&&E(U)&&U.w>3&&U.h>3&&Math.max(U.w,U.h)<(U.kind==="image"?240:48)).map(U=>({x:U.x,y:U.y,w:U.w,h:U.h,top:0,solid:!1})),...this.cuts.filter(U=>U.op.kind==="image"&&!U.on&&!this.outside.has(U.op)&&(U.op.w>=48||U.op.h>=48)).map(({op:U,lift:G})=>({x:U.x,y:U.y,w:U.w,h:U.h,top:G,solid:!0})),...this.solids.filter(U=>!U.on&&!this.outside.has(U)).map(U=>({x:U.x,y:U.y,w:U.w,h:U.h,top:U.top,solid:!0})),...this.raw.filter(U=>U.kind==="fill"&&U.pane&&E(U)).map(U=>({x:U.x,y:U.y,w:U.w,h:U.h,top:0,solid:!0}))],B=new Map([...new Map(this.paged.map(U=>[Object.values(U.box).join(),U.box])).values()].map(U=>{const G=this.solids.find(K=>!K.on&&K.x<U.x+8&&K.y<U.y+8&&K.x+K.w>U.x+U.w-8&&K.y+K.h>U.y+U.h-8),W=G&&F.find(K=>K.solid&&K.x===G.x&&K.y===G.y&&K.w===G.w)||{x:U.x,y:U.y,w:U.w,h:U.h,top:G?.top??0,solid:!0};return F.includes(W)||F.push(W),[W,U]})),Y=(U,G)=>{const W=(R,se)=>Ut(R,se).reduce((ie,I)=>ie+I,0)>1.5;let K=this.background,le=!1;for(const R of this.raw)R.kind!=="fill"&&R.kind!=="image"||R.alpha<.6||R.turn||R.w<60||R.h<30||R.x>U||R.x+R.w<U||R.y>G||R.y+R.h<G||R.clips.some(se=>U<se.x||U>se.x+se.w||G<se.y||G>se.y+se.h)||(R.kind==="image"?le=!0:R.paint.includes("gradient(")?[K,le]=[Tn(ca.exec(R.paint)?.[0]??K,K),!1]:[K,le]=[Tn(R.paint,K),le&&Ut(R.paint,"#000").join()!==Ut(R.paint,"#fff").join()]);if(!le)return W(K,"#fff");const Z=L.reduce((R,se)=>Math.abs(se.y+se.h/2-G)<60&&se.x>U-20&&(!R||se.x<R.x)?se:R,null);return Z?.kind==="text"&&!Z.paint.includes("gradient(")?!W(Z.paint,K):W(K,"#fff")},$=U=>{const G=U.y+Math.min(U.h/2,150);let W=U;for(const K of F)K.x<W.x-1&&K.y+2<G&&K.y+K.h-2>G&&(W=K);return{x:W.x-(W.solid?0:10)-t/2,y:G,h:W.top/(W.solid?1:2),pale:Y(W.x-14,G)}},Q=U=>U.reduce((G,W)=>!G||W.x<G.x?W:G,null),ae=(U,G)=>U.x+U.w/2>G.x-4&&U.x+U.w/2<G.x+G.w+4&&U.y+U.h/2>G.y&&U.y+U.h/2<G.y+G.h,we=(U,G=[])=>{const W=F.filter(R=>ae(R,U)&&!G.some(se=>ae(R,se))),K=W.reduce((R,se)=>!R||se.y+se.h/2<R.y?se:R,null);if(!K)return null;const le=Q(W.filter(R=>R.y<K.y+K.h&&R.y+R.h>K.y)),Z=W.find(R=>B.has(R))??Q(W.filter(R=>R.solid));return Z&&B.has(Z)?$(Z):$(Z&&Z.x<le.x-6?Z:le)},Me=new Map,Be=U=>{let G=Me.get(U);return G||Me.set(U,G=this.lies(U)),G},He=new Map,Xe=(U,G)=>{let W=He.get(U);return W===void 0&&He.set(U,W=F.some(K=>ae(K,G))),W},re=U=>!U.getClientRects().length&&ve(U).display==="contents",ce=U=>{const G=[...U.children];return G.filter(re).length>2?G.flatMap(W=>re(W)?[...W.children]:[W]):G},Te=(U,G,W)=>{const K=new Map,le=new Set,Z=ce(U);for(const b of Z){if(b.matches("nav,footer,dialog,aside,p,br,script,style,svg,code,span,dt+dd")||U.matches("pre,code")||!b.getClientRects().length)continue;const k=Be(b);if(k.h<12||k.w<60||k.y<G||k.y+k.h>W+30)continue;const H=`${b.tagName} ${U.matches("ul,ol,dl")?"":b.getAttribute("class")??""}`;if(!Xe(b,k)){k.h>80&&b.textContent.trim()&&le.add(H);continue}K.set(H,[...K.get(H)??[],k])}const R=Z.filter(b=>b.getClientRects().length),se=R[0]?.querySelector("h2,h3,h4,h5,h6")?.tagName;if(R.length>2&&K.size>1&&se&&ve(U).display.includes("grid")&&R.filter(b=>b.tagName===R[0].tagName&&b.querySelectorAll(se).length===1).length>=Math.max(3,R.length-1)){const b=[...K.values()].flat();K.clear(),K.set("",b)}const ie=[...K].filter(([,b])=>b.length===1);for(const[b,[k]]of ie){const H=ie.find(([z,[ue]])=>z!==b&&K.has(z)&&z.split(" ")[0]===b.split(" ")[0]&&Math.abs(ue.x-k.x)<6&&Math.abs(ue.w-k.w)<6&&Math.abs(ue.h-k.h)<k.h*.3);H&&(K.get(H[0]).push(...K.get(b)),K.delete(b))}const I=[];for(const[b,k]of K){const H=[];for(const z of k.sort((ue,fe)=>ue.y-fe.y||ue.x-fe.x)){const ue=H[H.length-1];ue&&z.y<ue.y+ue.h-4?z.x<ue.x&&(H[H.length-1]=z):H.push(z)}(H.length>1||le.has(b)&&H[0].h>80)&&Math.max(...H.map(z=>z.x))-Math.min(...H.map(z=>z.x))<40&&I.push(H)}return I.length?I:Z.flatMap(b=>{if(b.matches("nav,footer,dialog,aside,svg,pre")||!b.getClientRects().length&&!re(b))return[];if(re(b))return Te(b,G,W);const k=Be(b);return k.y+k.h<G||k.y>W?[]:Te(b,G,W)})},Ne=U=>!v.some(G=>o(G)>o(U)-90&&o(G)<o(U)+200&&!d(G,U)),Ee=(U,G,W)=>{const K=Be(U);let le=U;for(;le.parentElement&&le.parentElement!==e&&e.contains(le.parentElement)&&Be(le.parentElement).x>K.x-40;)le=le.parentElement;const Z=Be(le);if(le===U||Z.x<t*.16||Math.min(W,Z.y+Z.h)-K.y<(W-G)*.5)return null;const R=F.filter(z=>z.x+z.w<Z.x+4&&z.y<W&&z.y+z.h>G),se=this.raw.some(z=>z.kind==="image"&&z.alpha>.5&&z.w>200&&z.h>160&&z.x+z.w<Z.x+40&&z.y<W-60&&z.y+z.h>K.y+60);if(!se&&!R.some(z=>z.w>60||z.solid))return null;const ie=K.y+K.h-2,I=z=>Math.abs(z[0].x-K.x)<t*.2,b=[...new Set([...le.querySelectorAll("p")].map(z=>z.parentElement))].map(z=>ce(z).filter(ue=>ue.matches("p")).map(Be).filter(ue=>ue.h>12&&ue.h<90&&ue.y>ie&&ue.y+ue.h<W)).filter(z=>se&&z.length>2),k=[...Te(le,ie,W).filter(I),...b.filter(I)].sort((z,ue)=>ue.length-z.length)[0];if(!k){const z=F.filter(fe=>fe.y>=ie&&fe.y+fe.h<=W&&ae(fe,Z)).sort((fe,V)=>fe.y-V.y||fe.x-V.x)[0];if(!z)return null;const ue=z.y+Math.min(z.h/2,150);return{to:[{x:z.x-(z.solid?0:10)-t/2,y:ue,h:z.top/(z.solid?1:2),pale:Y(z.x-14,ue)}],x:Z.x,points:!1}}const H=k.flatMap(z=>{const ue=F.filter(pe=>ae(pe,z)),fe=Q(ue.filter(pe=>pe.solid&&pe.h>z.h*.4))??Q(ue);if(!fe)return[];const V=fe.y+Math.min(fe.h/2,150),he=pe=>!R.some(_e=>_e.h<60&&_e.y-5<pe&&_e.y+_e.h+5>pe);for(let pe=0;pe<Math.max(fe.h,z.h);pe+=3)for(const _e of[V+pe,V-pe]){const q=Q(ue.filter(oe=>oe.y<_e&&oe.y+oe.h>_e));if(_e>z.y&&_e<z.y+z.h&&q&&he(_e))return[{x:q.x-(q.solid?0:10)-t/2,y:_e,h:q.top/(q.solid?1:2),pale:Y(q.x-14,_e)}]}return[]});return H.length?{to:ya(H),x:Z.x,points:b.includes(k)}:null},ke=(U,G)=>{const W=this.solids.filter(ie=>ie.kind!=="image"&&ie.element!==U&&ie.element.contains(U)&&ie.w<t*.6&&ie.h>90&&ie.y+ie.h<=G+30).sort((ie,I)=>ie.w*ie.h-I.w*I.h)[0];if(!W)return null;let K=W.element;for(;K&&K!==e&&ve(K).position!=="absolute";)K=K.parentElement;const le=F.filter(ie=>ie.x<W.x-8&&ie.y+ie.h>W.y&&ie.y<W.y+W.h);if(!K||K===e||!le.length)return null;const Z=W.y+Math.min(W.h/2,150),R=ie=>Math.min(20,...le.map(I=>Math.max(I.y-ie,ie-I.y-I.h)));let se=Z;for(let ie=0;ie<W.h/2-12;ie+=3)for(const I of[Z+ie,Z-ie])I>W.y+12&&I<W.y+W.h-12&&R(I)>R(se)+2&&(se=I);return[{x:W.x-t/2,y:se,h:W.top,pale:Y(W.x-14,se)}]},Qe=[...new Set([...this.held,...Ie.doc.querySelectorAll("nav,header,[role=navigation]")])].flatMap(U=>{if(!U.isConnected||U.ownerDocument!==Ie.doc||!U.getClientRects().length||U.querySelector("h1"))return[];const G=Be(U);return G.y<120&&G.h<160?[G]:[]}),Pe=(U,G,W,K,le)=>{const Z=U&&!K&&x.get(U);if(Z){const b=Z.y+Math.min(Z.h/2,150);return[{x:Math.max(0,Z.x)-4-t/2,y:b,h:0,pale:Y(Z.x-14,b)}]}const R=Fe(U,G,W,K,le),se=K?null:U&&(U.matches("h1,h2,h3,h4,h5,h6")?U:U.querySelector("h1,h2,h3,h4,h5,h6")),ie=se&&ke(se,W);if(ie)return ie;const I=se&&Ee(se,G,W);return I&&(I.points||R.some(b=>b.x+t/2<I.x-20))?I.to:R},Fe=(U,G,W,K,le)=>{const Z=U&&(U.matches("h1,h2,h3,h4,h5,h6")?U:U.querySelector("h1,h2,h3,h4,h5,h6")),R=v.filter(q=>o(q)>G-30&&o(q)<W).sort((q,oe)=>o(q)-o(oe)),se=Z?[Z]:U&&!U.contains(e)&&Ne(U)?[]:[R.find(q=>q.matches("h1")),...R].filter(q=>q!==void 0);let ie=null,I=null;for(const q of se){const oe=Be(q);if(ie=O(L.filter(xe=>N(xe,oe))),ie){I=q;break}}if(Z&&Z!==U&&I===Z&&ie&&!K&&!gi(Z).toLowerCase().startsWith(le.toLowerCase().slice(0,12))){const q=ie.y;this.raw.some(oe=>oe.kind==="image"&&oe.h>100&&oe.y>G-30&&oe.y+oe.h<q+10)&&(ie=null)}if(K&&ie&&I?.matches("h1")&&(a.length>1||W-G<this.scroller.view*2))return[$({...ie,top:D.get(ie)??0,solid:!1})];const b=ie?ie.y+ie.h:G,k=Te(e,b-2,W),H=Math.max(1,Math.max(...F.filter(q=>q.y>=b-2&&q.y+q.h<=W).map(q=>q.y+q.h),b)-b);for(const q of[...k]){const[oe,xe]=[q[0],q[q.length-1]];k.some(be=>be!==q&&be.every(Ve=>Ve.w<t*.3&&Ve.h<130)&&oe.w>be[0].w*1.5&&be[0].x+Math.max(...be.map(Ve=>Ve.w))<=oe.x+8&&be[0].y<xe.y+xe.h&&be[be.length-1].y+be[be.length-1].h>oe.y)&&k.splice(k.indexOf(q),1)}for(const q of[...k]){const[oe,xe]=[q[0].y,q[q.length-1].y+q[q.length-1].h];k.some(be=>be!==q&&be[0].x+be[0].w<=q[0].x+8&&Math.abs(be[0].w-q[0].w)<q[0].w*.15&&Math.min(xe,be[be.length-1].y+be[be.length-1].h)-Math.max(oe,be[0].y)>(xe-oe)*.5)&&k.splice(k.indexOf(q),1)}const z=q=>q[q.length-1].y+q[q.length-1].h-q[0].y,ue=Math.min(...F.filter(q=>q.y>=b-2&&q.y+q.h<=W).map(q=>q.x)),fe=q=>q.x+t/2<ue+t*.2,V=k.filter(q=>z(q)>H*.2).flatMap(q=>{const oe=q.flatMap(xe=>we(xe)??[]);return oe.filter(fe).length>1?oe.filter(xe=>fe(xe)||xe.x+t/2<ue+t*.35):oe.filter(fe)}),he=Z||!U||!Ne(U)?null:k.filter(q=>z(q)>H*.2).map(q=>q.flatMap(oe=>{const xe=F.some(be=>be.solid&&be.h>120&&ae(be,oe))?we(oe):null;return xe&&xe.x+t/2>oe.x-20?[xe]:[]})).find(q=>q.length>2&&q.length>V.length);if(he)return ya(he);if(!V.length){const q=k.filter(oe=>oe.length>2&&z(oe)>H*.3&&(!ie||Math.abs(oe[0].x-ie.x)<t*.06)).flat().flatMap(oe=>{const xe=we(oe);return xe&&xe.x+t/2>oe.x-20?[xe]:[]});if(q.length>2)return ya(q)}if(!V.length){const q=this.raw.find(oe=>oe.kind==="image"&&oe.w>t*.4&&oe.h>120&&oe.x<t*.2&&!(oe.live&&oe.w>t*1.1)&&oe.y>=b-2&&oe.y+oe.h<=W+30);if(q)return[{x:Math.max(0,q.x)-4-t/2,y:q.y+q.h/2,h:0,pale:Y(q.x-14,q.y+q.h/2)}]}if(V.length){const q=k.filter(oe=>z(oe)>H*.2).flat();for(const oe of this.raw){if(oe.kind!=="image"||oe.w<t*.35||oe.w>t*.9||oe.x<2||oe.h<200||oe.alpha<.5||oe.x>ue+t*.2||oe.y<b-2||oe.y+oe.h>W+30)continue;const xe=F.some(Ve=>Ve.x<oe.x-2&&Ve.y<oe.y+oe.h&&Ve.y+Ve.h>oe.y)||V.some(Ve=>Ve.y>oe.y-12&&Ve.y<oe.y+oe.h+12),be=oe.y+Math.min(oe.h/2,150);!xe&&!q.some(Ve=>ae(oe,Ve))&&V.push({x:oe.x-4-t/2,y:be,h:0,pale:Y(oe.x-14,be)})}}const pe=V.length?null:F.filter(q=>q.solid&&q.w>t*.15&&q.h>90&&q.y>=b-2&&q.y+q.h<=W+30).sort((q,oe)=>q.y-oe.y||q.x-oe.x)[0],_e=V.length?V:[pe?$(pe):we({x:0,y:b-2,w:t,h:W-b},Qe.filter(q=>q.y+q.h>b))??we({x:0,y:b-2,w:t,h:W-b})].filter(q=>q!==null);if(K&&ie&&I?.matches("h1")&&_e.length>40)return[$({...ie,top:D.get(ie)??0,solid:!1})];if(!_e.length){const q=this.raw.filter(oe=>(oe.kind==="image"||oe.mover)&&oe.alpha>.2&&oe.y>=b-30&&oe.y+oe.h<=W+60&&oe.x<t*.6&&oe.w*oe.h>6e3).sort((oe,xe)=>xe.w*xe.h-oe.w*oe.h)[0];if(q){const[oe,xe]=[Math.max(0,q.x,...q.clips.filter(be=>!be.turn).map(be=>be.x)),q.y+Math.min(q.h/2,150)];return[{x:oe-4-t/2,y:xe,h:0,pale:Y(oe-14,xe)}]}if(ie)return[$({...ie,top:D.get(ie)??0,solid:!1})]}return ya(_e)},dt=[...e.querySelectorAll("footer")].filter(U=>U.getClientRects().length&&!U.closest("article,li,blockquote")&&o(U)+U.getBoundingClientRect().height>r-300).map(o).sort((U,G)=>G-U)[0]??r;return a.map(({name:U,y:G,at:W},K)=>{const le=K===0?i:Math.max(i,G),Z=a[K+1]?.y??r,R=K===a.length-1&&dt>le+120&&dt<Z&&!(W&&W.closest("footer"))?dt-4:Z;return{name:U,x:0,y:le,w:t,h:Z-le,targets:Pe(W,le,R,this.source.first&&K===0,U)}})}notes(e,t){const{names:i}=this.settings,r=[],s=(l,h,u,c)=>{const d=(h??"").replace(/\s+/g," ").trim();if(!d||d.length>28||r.length>=40)return;const p=l.x+l.w/2<t/2-20?-1:1,f=p<0?l.x:l.x+l.w;(p<0?f>t*.2:f<t*.8)||r.some(v=>v.side===p&&Math.abs(v.y-l.y)<40)||r.push({text:d,x:f-t/2,y:l.y,h:c,side:p,link:u})};if(i){for(const l of e.querySelectorAll(i.at)){const h=this.solidOf.get(l),u=h&&this.solids.includes(h)?h:null,c=this.links.findIndex(d=>l.contains(d.element)||d.element.contains(l));s(u??this.boxOf(l.getBoundingClientRect()),(l.querySelector(i.name)??l).textContent,c,u?.top??0)}return r}let a=0;for(const l of this.solids){if(l.kind!=="image"||l.w<140||l.w>t*.62)continue;let h=l.element.parentElement;for(let d=0;d<5&&h&&!h.querySelector("h1,h2,h3,h4,h5,h6");d++)h=h.parentElement;const u=h?.querySelectorAll("h2,h3,h4,h5,h6");if(!h||u?.length!==1)continue;const c=u[0].textContent;this.solids.filter(d=>d!==l&&d.kind==="image"&&!d.on&&h.contains(d.element)&&d.w>l.w*.6).length>1||(a++,s(l,c,l.link>=0?l.link:this.links.findIndex(d=>h.contains(d.element)),l.top))}const o=r.filter(l=>r.every(h=>h===l||h.text!==l.text));return o.length<a*.4?[]:o}}const Ld=n=>!/gradient\(|url\(/.test(n)&&!nt(n)&&Ut(n,"#000").every((e,t)=>Math.abs(e-Ut(n,"#fff")[t])<.06),Tn=(n,e)=>`rgb(${Ut(n,e).map(t=>Math.round(t*255)).join(", ")})`;function H_(n,e){let t="";for(const[i,r]of[[100,"c"],[90,"xc"],[50,"l"],[40,"xl"],[10,"x"],[9,"ix"],[5,"v"],[4,"iv"],[1,"i"]])for(;n>=i;n-=i)t+=r;return e?t.toUpperCase():t}function Pt(n){const e=Ie.doc.createTreeWalker(n,4),t=Ie.doc.createRange();let i="",r=null;const s=l=>(l??"").replace(/\s+/g,""),a=[...n.querySelectorAll("[aria-hidden=true]")].filter(l=>!l.parentElement.closest("[aria-hidden=true]")).map(l=>s(l.textContent)).join(""),o=!!a&&a+a===s(n.textContent);for(;e.nextNode();){const l=e.currentNode;if(o&&l.parentElement.closest("[aria-hidden=true]"))continue;if(!l.data.trim()){i+=" ";continue}let h=!1;for(let d=l.parentElement;d&&d!==n&&!h;d=d.parentElement){const p=ve(d);h=d.matches("[role=tooltip]")||p.position==="absolute"&&(p.visibility==="hidden"||parseFloat(p.opacity)<.02)}if(h)continue;t.selectNodeContents(l);const u=t.getBoundingClientRect(),c=i.trim()&&l.parentElement.closest("a,button");c&&c!==n&&n.contains(c)&&l.parentElement.getBoundingClientRect().width<=1.5||(r&&(u.left-r.right>2||u.top>=r.bottom-2||u.left<r.right-4&&u.top>r.top+r.height*.4)&&(i+=" "),i+=l.data,r=u)}return i}function pr(n){return n.clips.filter(e=>!e.turn).reduce((e,t)=>{const[i,r]=[Math.max(e.x,t.x),Math.max(e.y,t.y)];return{x:i,y:r,w:Math.min(e.x+e.w,t.x+t.w)-i,h:Math.min(e.y+e.h,t.y+t.h)-r}},n)}function Wl(n,e,t){const i=e.filter(s=>{if(s.path)return!1;const[a,o,l,h]=[t.x-s.x,t.y-s.y,s.x+s.w-t.x-t.w,s.y+s.h-t.y-t.h];return[[a,o],[l,o],[l,h],[a,h]].some(([u,c],d)=>s.r[d]>4&&u<s.r[d]*.29&&c<s.r[d]*.29)});if(!i.length)return n;const r=i.map(({x:s,y:a,w:o,h:l,r:h})=>({x:s,y:a,w:o,h:l,r:h,turn:null,paint:"#fff",fit:{size:"auto",position:"0% 0%",repeat:"repeat"}}));return[...n??[],...r]}function V_(n){const e=n.matches("h1,h2,h3")&&n.getAttribute("aria-label")?.trim();if(!e||!n.textContent.trim())return"";const t=Ie.doc.createTreeWalker(n,4);for(;t.nextNode();)if(t.currentNode.data.trim()&&!t.currentNode.parentElement.closest("[aria-hidden=true]"))return"";return e}const W_=n=>{const e=n.querySelector("[aria-label]")?.getAttribute("aria-label")?.trim()??"",[t,i]=[n.textContent,e].map(r=>r.replace(/\s+/g,""));return i.length>2&&t.length>=i.length*2&&t.length%i.length===0&&[...i].every(r=>t.includes(r))?e:""},gi=n=>V_(n)||W_(n)||An(Pt(n),ve(n).textTransform==="capitalize"?"capitalize":"none");function G_(n){const[,,e=0,t=0]=n.replace(ca,"").match(/-?[\d.]+px/g)?.map(parseFloat)??[];return e>0||t>0}function Pd(n,e){const[t,i]=[Ut(n,e),Ut(e)];return Math.abs(t[0]-i[0])*.35+Math.abs(t[1]-i[1])*.45+Math.abs(t[2]-i[2])*.2}const q_=n=>n.position==="fixed"||n.position==="sticky"||/transform|opacity/.test(n.willChange)||n.perspective!=="none",j_=(n,e)=>({x:n.x-e,y:n.y-e,w:n.w+e*2,h:n.h+e*2}),fa=(n,e)=>[n[0]*e[0]+n[2]*e[1],n[1]*e[0]+n[3]*e[1],n[0]*e[2]+n[2]*e[3],n[1]*e[2]+n[3]*e[3]];function ma({x:n,y:e,w:t,h:i},[r,s,a,o]){const[l,h]=[Math.abs(r)*t+Math.abs(a)*i,Math.abs(s)*t+Math.abs(o)*i];return{x:n+(t-l)/2,y:e+(i-h)/2,w:l,h}}function X_(n,e){const t=/^(x|y|[-\d.]+ [-\d.]+ [-\d.]+) (-?[\d.]+)deg$/.exec(n.rotate),i=n.transform.startsWith("matrix3d");if(!e&&!i&&!t)return;let r=e??new DOMMatrix;if(t){const[s,a,o]=t[1]==="x"?[1,0,0]:t[1]==="y"?[0,1,0]:t[1].split(" ").map(Number);r=r.rotateAxisAngle(s,a,o,Number(t[2]))}return n.transform==="none"?r:r.multiply(new DOMMatrix(n.transform))}const $_=n=>(n.m11*n.m22-n.m12*n.m21)*(n.m11*(n.m22*n.m33-n.m23*n.m32)-n.m12*(n.m21*n.m33-n.m23*n.m31)+n.m13*(n.m21*n.m32-n.m22*n.m31))<0;function Dd(n){let e=[1,0,0,1];const t=/^(x|y) /.exec(n.rotate)?.[1];if(t)e=Math.cos(parseFloat(n.rotate.slice(2))*Math.PI/180)<0?t==="x"?[1,0,0,-1]:[-1,0,0,1]:e;else if(n.rotate&&n.rotate!=="none"){const r=parseFloat(n.rotate.split(" ").at(-1))*Math.PI/180;e=[Math.cos(r),Math.sin(r),-Math.sin(r),Math.cos(r)]}if(n.scale&&n.scale!=="none"){const[r,s=r]=n.scale.split(" ").map(Number);e=fa(e,[r,0,0,s])}const i=/matrix(3d)?\(([^)]+)\)/.exec(n.transform);if(i){const r=i[2].split(",").map(Number);e=fa(e,i[1]?[r[0],r[1],r[4],r[5]]:[r[0],r[1],r[2],r[3]])}return Math.abs(e[0]-1)+Math.abs(e[1])+Math.abs(e[2])+Math.abs(e[3]-1)<.002?null:e}function Y_(n,e){const t=nt(e.borderTopColor)&&/^(padding|content)-box$/.test(e.backgroundClip)&&parseFloat(e.borderTopWidth)||0;return t?{x:n.x+t,y:n.y+t,w:n.w-t*2,h:n.h-t*2}:n}function K_(n,e){const[t,i]=[n,e].map(l=>{const h=[];for(let u=l;u;u=u.parentElement)h.unshift(u);return h});let r=0;for(;t[r]&&t[r]===i[r];)r++;const s=l=>{let h=-.5;for(const u of l.slice(r)){const{position:c,zIndex:d}=ve(u);if(c!=="static"){if(d!=="auto")return parseInt(d,10);h=0}}return h},[a,o]=[s(t),s(i)];return a!==o?a<o:!!(n.compareDocumentPosition(e)&4)}function Id(n,e,t,i=4){let r=null;for(const s of e)s.kind==="cell"||s.top<=(r?.top??0)||Math.min(s.x+s.w,n.x+n.w)-Math.max(s.x,n.x)<i||Math.min(s.y+s.h,n.y+n.h)-Math.max(s.y,n.y)<i||n.x>s.x-i&&n.y>s.y-i&&n.x+n.w<s.x+s.w+i&&n.y+n.h<s.y+s.h+i||t(s)&&(r=s);return r}function Z_(n,e){const t=/^inset\(([^)]*)\)(?:\s+(?:border|padding|content|margin)-box)?$/.exec(n.trim());if(!t||t[1].includes("("))return null;const[i,r]=t[1].split(/\s*\bround\b\s*/),s=(w,S)=>(parseFloat(w)||0)*(w.endsWith("%")?S/100:1),a=w=>[w[0],w[1]??w[0],w[2]??w[0],w[3]??w[1]??w[0]],[o,l,h,u]=a(i.trim().split(/\s+/)),[c,d,p,f]=[s(o,e.h),s(l,e.w),s(h,e.h),s(u,e.w)],[v,m]=[Math.max(0,e.w-f-d),Math.max(0,e.h-c-p)],g=r?a(r.split("/")[0].trim().split(/\s+/)).map(w=>Math.min(s(w,e.w),v/2,m/2)):qt;return{x:e.x+f,y:e.y+c,w:v,h:m,r:g}}function ga(n,e){const t=["borderTopLeftRadius","borderTopRightRadius","borderBottomRightRadius","borderBottomLeftRadius"].map(l=>{const h=n[l],u=parseFloat(h)||0;return h.includes("%")?u/100*Math.min(e.w,e.h):u}),[i,r,s,a]=t,o=Math.min(1,e.w/(i+r||1),e.w/(s+a||1),e.h/(i+a||1),e.h/(r+s||1));return t.map(l=>l*o)}function Gl(n){for(let e=n;e;e=e.parentElement){const t=ve(e);if(t.position!=="static"||t.transform!=="none"||t.filter!=="none"||t.contain.includes("paint")||t.contain.includes("layout"))return e}return null}const va=n=>{const e={"75%":"condensed","87.5%":"semi-condensed","112.5%":"semi-expanded","125%":"expanded"}[n.fontStretch]??"",t=n.fontVariantCaps==="small-caps"?"small-caps ":"",i=/["']wght["']\s+([\d.]+)/.exec(n.fontVariationSettings)?.[1];return`${n.fontStyle} ${t}${i?Math.round(Math.min(1e3,Math.max(1,+i))):n.fontWeight} ${e} ${n.fontSize} ${n.fontFamily}`},ql=n=>n.webkitTextFillColor||n.color,An=(n,e)=>e==="uppercase"?n.toUpperCase():e==="lowercase"?n.toLowerCase():e==="capitalize"?n.replace(/(^|[\s\-–—(["'])(\p{L})/gu,(t,i,r)=>i+r.toUpperCase()):n;function J_(n,e,t){const i=n.textDecorationLine;if(i==="none"||!i)return[];const r=parseFloat(n.textDecorationThickness)||Math.max(1,t/16),s=parseFloat(n.textUnderlineOffset)||t*.12,a=[],o=n.textDecorationColor||n.color;return nt(o)?[]:(i.includes("underline")&&a.push({y:e+s,h:r,color:o}),i.includes("line-through")&&a.push({y:e-t*.28,h:r,color:o}),a)}const jl=new WeakMap;let Ie;function $r(n){let e=jl.get(n);if(!e){const t=n.createElement("canvas");t.width=t.height=1,e={doc:n,win:n.defaultView,g:t.getContext("2d",{willReadFrequently:!0}),metrics:new Map},jl.set(n,e)}Ie=e}const Q_=n=>jl.get(n)?.metrics.clear(),Nd="[role=menu],[role=listbox],[data-radix-popper-content-wrapper]",lt=(n,e)=>n.tagName===e,Rn=n=>n.tagName==="svg";function xa(n){let e=Ie.metrics.get(n);if(!e){Ie.g.font=n;const t=Ie.g.measureText("Hg");e={ascent:t.fontBoundingBoxAscent,descent:t.fontBoundingBoxDescent},Ie.metrics.set(n,e)}return e}function si(n,e,t="0px"){const{g:i}=Ie;i.font=e,"letterSpacing"in i&&(i.letterSpacing=t==="normal"?"0px":t);const{width:r}=i.measureText(n);return"letterSpacing"in i&&(i.letterSpacing="0px"),r}const Ud=new Map;function Ut(n,e="#fff"){const t=`${n} ${e}`,i=Ud.get(t);if(i)return i;const{g:r}=Ie;r.fillStyle=e,r.fillRect(0,0,1,1),r.fillStyle=n,r.fillRect(0,0,1,1);const{data:s}=r.getImageData(0,0,1,1),a=[s[0]/255,s[1]/255,s[2]/255];return Ud.set(t,a),a}const e1=["fill","fill-opacity","fill-rule","stroke","stroke-width","stroke-opacity","stroke-linecap","stroke-linejoin","stroke-dasharray","stroke-dashoffset","opacity","visibility","display","stop-color","stop-opacity","font-family","font-size","font-weight","font-style","text-anchor","dominant-baseline","letter-spacing","transform","transform-origin","transform-box","mix-blend-mode","clip-path","filter"],t1={"fill-opacity":"1","fill-rule":"nonzero","stroke-width":"1px","stroke-opacity":"1","stroke-linecap":"butt","stroke-linejoin":"miter","stroke-dasharray":"none","stroke-dashoffset":"0px",opacity:"1",visibility:"visible",transform:"none","mix-blend-mode":"normal",stroke:"none","clip-path":"none",filter:"none","dominant-baseline":"auto","text-anchor":"start","letter-spacing":"normal","font-style":"normal"};function i1(n){const e=ve(n),t=o=>o.trim().replace(/^["']|["']$/g,"").toLowerCase(),i=jt(e.fontFamily).map(t),r=[...n.textContent??""].map(o=>o.codePointAt(0));if(!r.length)return[];const s=[],a=(o,l)=>{for(const h of o){if("cssRules"in h&&a(h.cssRules,l),h.constructor.name!=="CSSFontFaceRule"||s.length>3)continue;const u=h.style,c=g=>u.getPropertyValue(g);if(!i.includes(t(c("font-family")))||/italic|oblique/.test(c("font-style"))!==/italic|oblique/.test(e.fontStyle))continue;const d=(c("font-weight")||"400").replace("normal","400").replace("bold","700").split(" ").map(Number),p=Number(e.fontWeight);if(d.length>1?p<d[0]||p>d[1]:p!==d[0])continue;const f=c("unicode-range").split(",").flatMap(g=>/U\+([\da-f]+)(?:-([\da-f]+))?/i.exec(g)?.slice(1).map(w=>w&&parseInt(w,16))??[]);if(f.length&&!r.some(g=>f.some((w,S)=>S%2===0&&g>=w&&g<=(f[S+1]??w))))continue;const v=/url\((["']?)(.*?)\1\)/.exec(c("src"))?.[2],m=v&&(v.startsWith("data:")?v:Ul(new URL(v,l).href));m&&s.push(`@font-face{font-family:${c("font-family")};font-style:${c("font-style")||"normal"};font-weight:${c("font-weight")||"400"};src:url(${m})}`)}};for(const o of Ie.doc.styleSheets)try{a(o.cssRules,o.href??Ie.doc.baseURI)}catch{}return s}function n1(n){if(!Xl.has(n)){const e=Ul(n);if(!e)return null;const t=new TextDecoder().decode(Uint8Array.from(atob(e.split(",")[1]),i=>i.charCodeAt(0)));Xl.set(n,new DOMParser().parseFromString(t,"image/svg+xml"))}return Xl.get(n)}const Xl=new Map;function Od(n,e){const t=n.cloneNode(!0),i=[n,...n.querySelectorAll("*")],r=[t,...t.querySelectorAll("*")];i.forEach((u,c)=>{const d=Ie.win.getComputedStyle(u),p=u.closest("defs,symbol")&&u.parentElement?Ie.win.getComputedStyle(u.parentElement):null,f=u.parentElement&&Ie.win.getComputedStyle(u.parentElement),v=c>0&&d.display==="none",m=v?[]:e1;r[c].removeAttribute("class"),r[c].setAttribute("style",m.map(g=>[g,d.getPropertyValue(g)]).filter(([g,w])=>w&&!(p&&/^(fill|stroke)/.test(g)&&p.getPropertyValue(g)===w&&!u.hasAttribute(g))&&(t1[g]!==w||c>0&&/^(fill|stroke)/.test(g)&&f?.getPropertyValue(g)!==w)&&!(c===0&&/^(transform|opacity|display|visibility|mix|clip|filter)/.test(g))&&!(g.startsWith("transform-")&&d.transform==="none")&&!(/^(font|text|letter|dominant)/.test(g)&&!/^t(ext|span)$/i.test(u.tagName))&&!(g.startsWith("stop")&&u.tagName!=="stop")).map(([g,w])=>`${g}:${w.replace(/url\("[^"#]*#/g,'url("#')}`).join(";")),v&&/^(svg|g|a|use|path|rect|circle|ellipse|line|polyline|polygon|text|tspan|image|foreignObject)$/.test(u.tagName)&&r[c].setAttribute("style","display:none")}),i.forEach((u,c)=>{if(!/^(animate|animateTransform|animateMotion|set)$/.test(u.tagName))return;const d=u.parentElement,p=u.getAttribute("attributeName")??"",f=d?.[p]?.animVal,v=r[i.indexOf(d)];f&&typeof f.value=="number"&&v?.setAttribute(p,String(f.value)),r[c].remove()});const s=document.createElementNS("http://www.w3.org/2000/svg","defs"),a=new Set,o=u=>{for(const c of u.querySelectorAll("use")){const[d,p]=(c.getAttribute("href")??c.getAttribute("xlink:href")??"").split("#");if(!p)continue;const f=d?n1(new URL(d,Ie.doc.baseURI).href):null;if(d&&c.setAttribute("href",`#${p}`),a.has(p)||t.querySelector(`[id="${CSS.escape(p)}"]`))continue;const v=(d&&new URL(d,Ie.doc.baseURI).pathname!==Ie.doc.location.pathname?f:Ie.doc)?.getElementById(p);if(!v)continue;a.add(p);const m=v.cloneNode(!0);s.append(m),o(m)}};o(t);for(const u of t.querySelectorAll("image")){const c=u.getAttribute("href")??u.getAttribute("xlink:href")??"";if(!c||c.startsWith("data:"))continue;const d=Ul(new URL(c,Ie.doc.baseURI).href);d&&u.setAttribute("href",d)}s.childNodes.length&&t.prepend(s);const l=[...n.querySelectorAll("text,tspan")].flatMap(u=>i1(u));l.length&&t.prepend(Object.assign(document.createElementNS("http://www.w3.org/2000/svg","style"),{textContent:[...new Set(l)].join("")})),t.hasAttribute("viewBox")||t.setAttribute("viewBox",`0 0 ${e.w/Vt(n)} ${e.h/Vt(n)}`);const h=Math.max(1,Math.min(4,1600/Math.max(e.w,e.h)));return t.setAttribute("width",String(e.w*h)),t.setAttribute("height",String(e.h*h)),t.setAttribute("xmlns","http://www.w3.org/2000/svg"),t.style.color=ve(n).color,`data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(t))}`}function ya(n){const e=(r,s)=>r.filter((a,o)=>o===0||a.y-r[o-1].y>s),t=e(n.sort((r,s)=>r.y-s.y),8),i=t.slice(1).map((r,s)=>r.y-t[s].y).sort((r,s)=>r-s);return e(t,Math.min(34,(i[i.length>>1]??0)*.4))}async function $l(n,e){const t=new Image;e&&(t.crossOrigin="anonymous"),t.src=n;try{await t.decode()}catch{if(!t.complete||!t.naturalWidth)return null}return t}async function r1(n){try{const e=await fetch(n,{mode:"cors",credentials:"omit",cache:"reload"});return e.ok?await $l(URL.createObjectURL(await e.blob()),!1):null}catch{return null}}async function s1(n){const e=Va();if(!e)return null;try{const t=await fetch(n,{mode:"cors",credentials:"omit"});if(!t.ok)return null;const i=new e({data:await t.arrayBuffer(),type:t.headers.get("content-type")?.split(";")[0]??"image/gif"});await Promise.all([i.tracks.ready,i.completed]);const r=i.tracks.selectedTrack?.frameCount??1,{image:s}=await i.decode({frameIndex:Math.floor((r-1)*.6)}),a=Object.assign(document.createElement("canvas"),{width:s.displayWidth,height:s.displayHeight});a.getContext("2d").drawImage(s,0,0),s.close(),i.close();const o=await new Promise(l=>a.toBlob(l));return o&&await $l(URL.createObjectURL(o),!1)}catch{return null}}const kd=new WeakMap,[a1,o1]=[6e6,3200];async function l1(n,e){const{naturalWidth:t,naturalHeight:i}=e;if(t*i<a1||!/^(https?|blob):/.test(n))return;const r=Math.min(1,o1/Math.max(t,i));try{const s=await fetch(n,{mode:"cors",credentials:"omit",cache:"force-cache"});s.ok&&kd.set(e,await createImageBitmap(await s.blob(),{resizeWidth:Math.round(t*r),resizeHeight:Math.round(i*r),resizeQuality:"high"}))}catch{}}const Yr=n=>kd.get(n)??n;class h1{blocked=new Set;found=new Map;clear=new Map;coming=new Map;async load(e,t,i){const r=of(e.map(l=>l.kind==="image"?l.live:void 0),i);this.late=i;const s=new Set;for(const l of e){l.kind==="image"&&l.src&&!this.found.has(l.src)&&s.add(l.src);for(const h of(l.masks??[]).flatMap(u=>[u,...u.more??[]]))h.src&&!this.found.has(h.src)&&s.add(h.src)}if(!s.size)return void await r;let a=!0;const o=Promise.all([...s].map(l=>{let h=this.coming.get(l);return h||this.coming.set(l,h=this.fetch(l)),h.then(()=>{a||i(l)})}));await Promise.race([o,new Promise(l=>setTimeout(l,t))]),a=!1,await r}async fetch(e){const t=/^https?:/.test(e)&&new URL(e).origin!==location.origin,i=(/\.gif($|[?#&])/i.test(e)?await s1(e):null)??await $l(e,t)??(t?await r1(e):null);if(i&&await x1(e,i)&&Gd.add(i),i&&await l1(i.src,i),this.found.set(e,i),i&&!t&&/^https?:/.test(e)&&this.weigh(e,i),this.found.get(e))return void this.blocked.delete(e.slice(0,160));this.blocked.add(e.slice(0,160));const r=(this.tries.get(e)??0)+1;this.tries.set(e,r),r<(t?2:4)&&setTimeout(()=>{this.retry(e)},1500*3**(r-1))}tries=new Map;late=()=>{};async retry(e){this.found.get(e)===null&&(this.clear.delete(e),await this.fetch(e),this.found.get(e)&&this.late(e))}weigh(e,t){const i=Object.assign(document.createElement("canvas"),{width:1,height:1}).getContext("2d",{willReadFrequently:!0});try{return i.drawImage(t,0,0,1,1),i.getImageData(0,0,1,1),!1}catch{return this.found.set(e,null),this.blocked.add(e.slice(0,160)),!0}}weed(e){let t=!1;for(const i of e){for(const r of[i.kind==="image"?i.src:"",...(i.masks??[]).map(s=>s.src??"")]){const s=r&&this.found.get(r);s&&this.weigh(r,s)&&(t=!0)}i.kind==="image"&&i.live&&(Ma.delete(i.live),on(i.live)||(t=!0))}return t}known(e){return this.found.has(e)}get(e){return this.found.get(e)??null}has(e){return this.found.has(e)}ground(e){return this.seeThrough(e),this.grounds.get(e)??null}grounds=new Map;films=new WeakMap;filmClear(e){return this.filmGround(e),this.cutOut.has(e)}cutOut=new WeakSet;filmGround(e){const t=this.films.get(e);if(t!==void 0)return t;if(e.readyState<2)return null;const i=Object.assign(document.createElement("canvas"),{width:24,height:24}).getContext("2d",{willReadFrequently:!0});let r=null;try{i.drawImage(e,0,0,24,24);const[s,...a]=[[1,1],[22,1],[1,22],[22,22]].map(([o,l])=>[...i.getImageData(o,l,1,1).data]);[s,...a].filter(o=>o[3]<128).length>1?this.cutOut.add(e):a.every(o=>o.every((l,h)=>Math.abs(l-s[h])<8))&&(r=[s[0]/255,s[1]/255,s[2]/255])}catch{}return this.films.set(e,r),r}rounded(e){const t=this.corners.get(e);if(t!==void 0)return t;const i=this.found.get(e);if(!i)return 0;const r=200,s=Object.assign(document.createElement("canvas"),{width:r,height:r}).getContext("2d",{willReadFrequently:!0});let a=0;try{s.drawImage(Yr(i),0,0,r,r);const o=(h,u)=>{let c=0;for(;c<r/2&&h[(u?r-1-c:c)*4+3]<128;)c++;return c},l=[0,r-1].map(h=>s.getImageData(0,h,r,1).data).flatMap(h=>[o(h,!1),o(h,!0)]);Math.min(...l)>0&&Math.max(...l)<r/2&&Math.max(...l)-Math.min(...l)<6&&(a=Math.max(...l)/r)}catch{}return this.corners.set(e,a),a}corners=new Map;fine(e){const t=this.thin.get(e);if(t!==void 0)return t;const i=this.found.get(e);if(!i)return!1;const r=Math.min(1,240/Math.max(i.naturalWidth||240,i.naturalHeight||240)),[s,a]=[Math.max(8,Math.round((i.naturalWidth||240)*r)),Math.max(8,Math.round((i.naturalHeight||240)*r))],o=Object.assign(document.createElement("canvas"),{width:s,height:a}).getContext("2d",{willReadFrequently:!0});let l=!1;try{o.drawImage(Yr(i),0,0,s,a);const{data:h}=o.getImageData(0,0,s,a),u=(p,f)=>p>=0&&f>=0&&p<s&&f<a&&h[(f*s+p)*4+3]>60;let[c,d]=[0,0];for(let p=0;p<a;p++)for(let f=0;f<s;f++)u(f,p)&&(c++,u(f-3,p)&&u(f+3,p)&&u(f,p-3)&&u(f,p+3)&&d++);l=c>60&&d<c*.12}catch{}return this.thin.set(e,l),l}thin=new Map;guessed=new Map;mistaken(e){const t=this.guessed.get(e);return t===void 0||!this.found.get(e)?!1:(this.guessed.delete(e),this.seeThrough(e)!==t)}seeThrough(e){const t=this.clear.get(e);if(t!==void 0)return t;const i=this.found.get(e);if(!i){const l=/\.svg([?#]|$)/.test(e);return this.guessed.set(e,l),l}const r=24,s=document.createElement("canvas");s.width=s.height=r;const a=s.getContext("2d",{willReadFrequently:!0});let o=!1;try{a.drawImage(Yr(i),0,0,r,r);const{data:l}=a.getImageData(0,0,r,r),h=(c,d)=>l[(d*r+c)*4+3]<128,u=[0,r-1].flatMap(c=>[0,r-1].map(d=>[...l.slice((c*r+d)*4,(c*r+d)*4+4)]));u.every(c=>c[3]>250&&c.every((d,p)=>Math.abs(d-u[0][p])<5))&&this.grounds.set(e,[u[0][0]/255,u[0][1]/255,u[0][2]/255]),o=[h(1,1),h(r-2,1),h(1,r-2),h(r-2,r-2)].filter(Boolean).length>=2}catch{this.found.set(e,null),this.blocked.add(e.slice(0,160))}return this.clear.set(e,o),o}}const Fd=/drop-shadow\((?:[^()]|\([^()]*\))*\)/g,_a=n=>{const e=/blur\(([\d.]+)px\)/.exec(n.filter),t=e?Number(e[1])*3:0,i=n.turn?Math.max(n.w,n.h):0;return(n.filter.includes("drop-shadow")?[...n.filter.matchAll(Fd)].reduce((r,[s])=>Math.max(r,[...s.matchAll(/(-?[\d.]+)px/g)].reduce((a,[,o])=>a+Math.abs(Number(o))*1.5,0)),0):0)+t+i+(n.kind==="shadow"?n.blur*1.5+Math.abs(n.spread)+Math.max(Math.abs(n.dx),Math.abs(n.dy)):0)},rn=(n,e)=>{const t=_a(n);return n.x-t>e.x+e.w||n.x+n.w+t<e.x||n.y-t>e.y+e.h||n.y+n.h+t<e.y?!1:!n.clips.some(i=>!i.turn&&(i.x>e.x+e.w||i.x+i.w<e.x||i.y>e.y+e.h||i.y+i.h<e.y||n.x-t>=i.x+i.w||n.x+n.w+t<=i.x||n.y-t>=i.y+i.h||n.y+n.h+t<=i.y))};function Kr(n,e,t,i,r,s){n.width=Math.round(e.w*t),n.height=Math.round(e.h*t);const a=n.getContext("2d",{alpha:!1});a.fillStyle=r,a.fillRect(0,0,n.width,n.height),a.setTransform(n.width/e.w,0,0,n.height/e.h,0,0),a.translate(-e.x,-e.y),sn(a),wa(a,i.filter(o=>rn(o,e)),t,s)}function wa(n,e,t,i){for(let r=0;r<e.length;r++){const{group:s}=e[r];if(!s){let o=1;for(;r+o<e.length&&c1(e[r],e[r+o]);)o++;const l=o>1||!("filter"in n)?0:u1(e,r);if(o>1)Bd(n,e.slice(r,r+o),t,i);else if(l>3){const h=Object.assign(document.createElement("canvas"),{width:n.canvas.width,height:n.canvas.height}).getContext("2d");sn(h),h.setTransform(n.getTransform());for(const u of e.slice(r,r+l))an(h,{...u,filter:""},t,i);n.save(),n.setTransform(1,0,0,1,0,0),n.filter=e[r].filter,n.drawImage(h.canvas,0,0),n.restore(),o=l}else an(n,e[r],t,i);r+=o-1;continue}const a=Object.assign(document.createElement("canvas"),{width:n.canvas.width,height:n.canvas.height}).getContext("2d");for(sn(a),a.setTransform(n.getTransform());e[r]?.group===s;r++)an(a,e[r],t,i);r--,n.save(),n.setTransform(1,0,0,1,0,0),n.globalCompositeOperation=Yl(s.blend),n.drawImage(a.canvas,0,0),n.restore()}}const c1=(n,e)=>!!n.masks?.length&&n.masks.length===e.masks?.length&&!n.blend&&!e.blend&&!e.group&&n.masks.every((t,i)=>t===e.masks[i]),u1=(n,e)=>{const{filter:t}=n[e];if(!t||/blur|drop-shadow|opacity|url/.test(t))return 0;let i=0;for(;e+i<n.length&&n[e+i].filter===t&&!n[e+i].masks?.length&&!n[e+i].blend&&!n[e+i].group;)i++;return i},Yl=n=>n==="plus-lighter"?"lighter":n;function sn(n){n.imageSmoothingQuality="high",n.textBaseline="alphabetic"}function Bd(n,e,t,i){const[r]=e,s=n.getTransform(),a=e.map(w=>({one:w,by:_a(w)+1})),o=Math.min(...a.map(({one:w,by:S})=>w.x-S)),l=Math.min(...a.map(({one:w,by:S})=>w.y-S)),h=Math.max(...a.map(({one:w,by:S})=>w.x+w.w+S)),u=Math.max(...a.map(({one:w,by:S})=>w.y+w.h+S)),[c,d]=[Math.max(0,Math.floor(s.a*o+s.e)),Math.max(0,Math.floor(s.d*l+s.f))],p=Math.min(n.canvas.width,Math.ceil(s.a*h+s.e))-c,f=Math.min(n.canvas.height,Math.ceil(s.d*u+s.f))-d;if(p<=0||f<=0)return;const v=()=>{const w=Object.assign(document.createElement("canvas"),{width:p,height:f}).getContext("2d");return sn(w),w.setTransform(s.a,0,0,s.d,s.e-c,s.f-d),w},m=v();for(const w of e)an(m,{...w,masks:void 0,blend:""},t,i);const g=w=>{const S=v();w.turn&&Kl(S,w,w.turn),S.beginPath(),$t(S,w,w.r);const{hole:y}=w;if(y){const _={x:w.x+y.l,y:w.y+y.t,w:w.w-y.l-y.r,h:w.h-y.t-y.b};$t(S,_,w.r.map(T=>Math.max(0,T-y.t))),S.fill("evenodd")}else{S.clip();const _=w.src?i.get(w.src):null;if(w.src&&!_)return;try{Zl(S,w,_?Wd(_,w):null,w.fit,t,(T,M)=>_?T.drawImage(Yr(_),M.x,M.y,M.w,M.h):Hd(T,w.paint,M,M))}catch{return null}}for(const _ of w.more??[]){const T=g(_);if(!T)return T;S.save(),S.setTransform(1,0,0,1,0,0),S.drawImage(T.canvas,0,0),S.restore()}return S};for(const w of r.masks){const S=g(w);if(S===void 0)return;S&&(m.setTransform(1,0,0,1,0,0),m.globalCompositeOperation="destination-in",m.drawImage(S.canvas,0,0))}n.save(),n.setTransform(1,0,0,1,0,0),r.blend&&(n.globalCompositeOperation=Yl(r.blend)),n.drawImage(m.canvas,c,d),n.restore()}function d1(n,e,t,i){const r=n.getTransform(),s=Number(/blur\(([\d.]+)px\)/.exec(e.filter)?.[1]??0),a=s&&!e.filter.includes("drop-shadow")?1/Math.max(1,Math.min(8,s*t/6)):1,o=_a(e)+2,l=[Math.max(-o*r.a,r.a*(e.x-o)+r.e),Math.max(-o*r.d,r.d*(e.y-o)+r.f)].map(Math.floor),h=[Math.min(n.canvas.width+o*r.a,r.a*(e.x+e.w+o)+r.e),Math.min(n.canvas.height+o*r.d,r.d*(e.y+e.h+o)+r.f)].map(Math.ceil),[u,c]=[h[0]-l[0],h[1]-l[1]];if(u<=0||c<=0)return;const d=()=>{const v=Object.assign(document.createElement("canvas"),{width:Math.ceil(u*a),height:Math.ceil(c*a)}).getContext("2d");return sn(v),v},p=d();p.setTransform(r.a*a,0,0,r.d*a,(r.e-l[0])*a,(r.f-l[1])*a),e.turn&&Kl(p,e,e.turn),Vd(p,e,t*a,i);const f=d();f.filter=e.filter.replace(/(-?[\d.]+)px/g,(v,m)=>`${Number(m)*t*a}px`),f.drawImage(p.canvas,0,0),n.setTransform(1,0,0,1,0,0),n.drawImage(f.canvas,l[0],l[1],f.canvas.width/a,f.canvas.height/a)}function an(n,e,t,i){if(e.masks?.length)return Bd(n,[e],t,i);n.save();try{for(const r of e.clips){const s=_a(e);!r.path&&!r.turn&&r.r.every(a=>!a)&&e.x-s>=r.x-.5&&e.y-s>=r.y-.5&&e.x+e.w+s<=r.x+r.w+.5&&e.y+e.h+s<=r.y+r.h+.5||n.clip(p1(r))}n.globalAlpha=e.alpha,e.blend&&(n.globalCompositeOperation=Yl(e.blend)),e.filter&&"filter"in n?d1(n,e,t,i):(e.turn&&Kl(n,e,e.turn),Vd(n,e,t,i))}catch{}n.restore()}function Kl(n,e,[t,i,r,s]){const[a,o]=[e.x+e.w/2,e.y+e.h/2];n.transform(t,i,r,s,a-t*a-r*o,o-i*a-s*o)}function $t(n,{x:e,y:t,w:i,h:r},s){s.every(a=>a<=0)?n.rect(e,t,i,r):n.roundRect(e,t,Math.max(0,i),Math.max(0,r),s.map(a=>Math.max(0,a)))}function p1(n){const e=new Path2D;if(n.path?f1(e,n):$t(e,n,n.r),!n.turn)return e;const[t,i,r,s]=n.turn,[a,o]=[n.x+n.w/2,n.y+n.h/2],l=new Path2D;return l.addPath(e,new DOMMatrix([t,i,r,s,a-t*a-r*o,o-i*a-s*o])),l}const St=(n,e)=>{let t=0,i=!1;for(const[,r,s,a]of n.matchAll(/([+-]\s+|)(-?[\d.]+(?:e-?\d+)?)(px|%|)/g)){const o=a==="%"?Number(s)/100*e:Number(s);t+=r.startsWith("-")?-o:o,i=!0}return i?t:e/2};function f1(n,e){const[,t,i]=/^(\w+)\((.*)\)/s.exec(e.path)??[];if(t==="polygon")jt(i.replace(/^(nonzero|evenodd)\s*,/,"")).forEach((r,s)=>{const[a,o]=Yt(r),l=[e.x+St(a,e.w),e.y+St(o,e.h)];s?n.lineTo(...l):n.moveTo(...l)}),n.closePath();else if(t==="circle"||t==="ellipse"){const[r,s="50% 50%"]=i.split(/\s*at\s*/),[a,o="50%"]=Yt(s),[l,h]=[e.x+St(a,e.w),e.y+St(o,e.h)],[u,c=u]=Yt(r),d=Math.min(l-e.x,e.x+e.w-l,h-e.y,e.y+e.h-h),p=(v,m)=>!v||/closest|farthest/.test(v)?d:St(v,m),f=t==="circle"?Math.hypot(e.w,e.h)/Math.SQRT2:0;n.ellipse(l,h,p(u,f||e.w),p(c,f||e.h),0,0,Math.PI*2)}else if(t==="inset"){const[r,s]=i.split(/\s*round\s*/),[a,o=a,l=a,h=o]=Yt(r),u={x:e.x+St(h,e.w),y:e.y+St(a,e.h),w:0,h:0};u.w=e.x+e.w-St(o,e.w)-u.x,u.h=e.y+e.h-St(l,e.h)-u.y;const c=s?Math.min(St(Yt(s)[0],Math.min(e.w,e.h)),u.w/2,u.h/2):0;$t(n,u,[c,c,c,c])}else if(t==="shape"){let[r,s]=[e.x,e.y];jt(i.replace(/^(nonzero|evenodd)\s*,?\s*/,"")).forEach((a,o)=>{const l=Yt(a),[h,u]=o?l:["move","to",l.shift()],c=u==="by",[d,p]=[w=>(c?r:e.x)+St(w,e.w),w=>(c?s:e.y)+St(w,e.h)],f=o?l.slice(2):l,[v,m=[]]=f.join(" ").split(/\s*\bwith\b\s*/).map(Yt),g=m.join(" ").split(/\s*\/\s*/).map(Yt).filter(w=>w.length>1).map(([w,S])=>[d(w),p(S)]);if(h==="close")return n.closePath();if(h==="hline")r=d(v[0]);else if(h==="vline")s=p(v[0]);else{const w=[d(v[0]),p(v[1]??"0")];h==="move"?n.moveTo(...w):h==="curve"&&g.length>1?n.bezierCurveTo(...g[0],...g[1],...w):(h==="curve"||h==="smooth")&&g.length?n.quadraticCurveTo(...g[0],...w):n.lineTo(...w),[r,s]=w;return}n.lineTo(r,s)}),n.closePath()}else t==="path"?n.addPath(new Path2D(/["'](.*)["']/s.exec(i)?.[1]??""),new DOMMatrix([1,0,0,1,e.x,e.y])):n.rect(e.x,e.y,e.w,e.h)}function Yt(n){const e=[];let t=0,i="";for(const r of n.trim())r==="("&&t++,r===")"&&t--,/\s/.test(r)&&!t?(i&&e.push(i),i=""):i+=r;return i&&e.push(i),e}function m1(n,e,t){let[i,r]=[n.w,n.h];const s=e&&e.h?e.w/e.h:0;if(t.size==="cover"||t.size==="contain"){if(s){const c=t.size==="cover"?Math.max(n.w/e.w,n.h/e.h):Math.min(n.w/e.w,n.h/e.h);[i,r]=[e.w*c,e.h*c]}}else{const[c,d="auto"]=Yt(t.size||"auto"),[p,f]=[c==="auto",d==="auto"];i=p?e?.w??n.w:St(c,n.w),r=f?e?.h??n.h:St(d,n.h),p&&!f&&s&&(i=r*s),f&&!p&&s&&(r=i/s)}const a=(c,d,p)=>{const f={left:"0%",top:"0%",center:"50%",right:"100%",bottom:"100%"}[c]??c;let v=0;for(const[,m,g,w]of f.matchAll(/([+-]\s+|)(-?[\d.]+(?:e-?\d+)?)(px|%|)/g)){const S=w==="%"?Number(g)/100*(d-p):Number(g);v+=m.startsWith("-")?-S:S}return v},[o,l="center"]=Yt(t.position||"0% 0%"),[h,u=h]=t.repeat==="repeat-x"?["repeat","no-repeat"]:t.repeat==="repeat-y"?["no-repeat","repeat"]:t.repeat.split(" ");return{x:n.x+a(o,n.w,i),y:n.y+a(l,n.h,r),w:i,h:r,rx:h!=="no-repeat",ry:u!=="no-repeat"}}function Zl(n,e,t,i,r,s){const a=m1(e,t,i);if(a.w<.5||a.h<.5)return;if(a.x<=e.x+.5&&a.y<=e.y+.5&&a.x+a.w>=e.x+e.w-.5&&a.y+a.h>=e.y+e.h-.5||!a.rx&&!a.ry)return s(n,a);const o=document.createElement("canvas");o.width=Math.max(1,Math.min(4096,Math.round(a.w*r))),o.height=Math.max(1,Math.min(4096,Math.round(a.h*r)));const l=o.getContext("2d");sn(l),l.scale(o.width/a.w,o.height/a.h),s(l,{x:0,y:0,w:a.w,h:a.h});const h=n.createPattern(o,a.rx&&a.ry?"repeat":a.rx?"repeat-x":"repeat-y");h.setTransform(new DOMMatrix([a.w/o.width,0,0,a.h/o.height,a.x,a.y])),n.fillStyle=h,n.fillRect(e.x,e.y,e.w,e.h)}function zd(n,e,{x:t,y:i,w:r,h:s}){const[,a,o,l]=/^(repeating-)?(linear|radial|conic)-gradient\((.*)\)$/s.exec(e)??[];if(!o)return e;const h=jt(l),u=/^(rgba?|hsla?|hwb|lab|lch|oklab|oklch|color|color-mix)\(|^#|^transparent|^[a-z]+(\s|$)(?!at|in)/i;let c="";(/^(to |from |at |in |circle|ellipse|closest|farthest|[-\d.]+(deg|turn|rad|px|%))/.test(h[0])||!u.test(h[0]))&&(c=h.shift()),c=c.replace(/\s*\bin (srgb|srgb-linear|oklab|oklch|lab|lch|hsl|hwb|display-p3|xyz\S*)( (shorter|longer|increasing|decreasing) hue)?/,"").trim();let d,p;if(o==="linear"){let S=Math.PI;const y=/(-?[\d.]+)(deg|turn|rad)/.exec(c);if(y)S=Number(y[1])*{deg:Math.PI/180,turn:Math.PI*2,rad:1}[y[2]];else if(c.startsWith("to ")){const[A,P,E,L]=["right","left","top","bottom"].map(F=>c.includes(F)),D=A||P,N=E||L,O=D&&N?Math.atan2(s,r):0;D&&N?S=E?A?O:-O:A?Math.PI-O:Math.PI+O:S=A?Math.PI/2:P?-Math.PI/2:E?0:Math.PI}const[_,T]=[Math.sin(S),-Math.cos(S)];p=Math.abs(r*_)+Math.abs(s*T)||1;const[M,x]=[t+r/2,i+s/2];d=A=>n.createLinearGradient(M-_*p/2,x-T*p/2,M+_*p*(A-.5),x+T*p*(A-.5))}else{const[S,y="50% 50%"]=c.replace(/^from [^ ]+\s*/,"").split(/\s*\bat\s+/),_=P=>({left:"0%",top:"0%",center:"50%",right:"100%",bottom:"100%"})[P]??P,[T,M="50%"]=Yt(y).map(_),[x,A]=[t+St(T,r),i+St(M,s)];if(o==="conic"){const P=/from (-?[\d.]+)(deg|turn|rad)/.exec(c),E=P?Number(P[1])*{deg:Math.PI/180,turn:Math.PI*2,rad:1}[P[2]]:0;p=360,d=()=>n.createConicGradient(E-Math.PI/2,x,A)}else{const[P,E,L,D]=[x-t,t+r-x,A-i,i+s-A].map(Math.abs),N=/circle/.test(S)||/^[\d.]+px$/.test(S.trim())&&!/ellipse/.test(S);let[O,F]=[0,0];const B=S.includes("closest")?Math.min:Math.max;if(/side/.test(S))[O,F]=N?[B(P,E,L,D),B(P,E,L,D)]:[B(P,E),B(L,D)];else if(/\d/.test(S)){const[$,Q=$]=Yt(S.replace(/circle|ellipse/,""));[O,F]=[St($,r),St(Q,N?r:s)]}else{const[$,Q]=[B(P,E),B(L,D)];[O,F]=N?[Math.hypot($,Q),Math.hypot($,Q)]:[$*Math.SQRT2,Q*Math.SQRT2]}p=O||1;const Y=F/(O||1);d=$=>Object.assign(n.createRadialGradient(x,A,0,x,A,Math.max(.01,p*$)),{squash:{cy:A,by:Y}})}}const f=[];for(const S of h){const y=Yt(S),_=y.filter(M=>/^(-?[\d.]+(px|%|deg|turn|rad)|calc\(.*\)|0)$/.test(M)).map(M=>{const x=/(-?[\d.]+)(turn|rad)/.exec(M);return x?Number(x[1])*(x[2]==="turn"?1:1/(Math.PI*2)):St(M.replace("deg","px"),p)/p}),T=y.find(M=>!/^(-?[\d.]+(px|%|deg|turn|rad)|calc\(.*\)|0)$/.test(M));if(T){_.length||f.push({color:T,at:null});for(const M of _)f.push({color:T,at:M})}}if(!f.length)return"transparent";f[0].at??=0,f[f.length-1].at??=1;let v=-1/0;for(const S of f)S.at!==null&&(v=S.at=Math.max(S.at,v));for(let S=1;S<f.length;S++){if(f[S].at!==null)continue;let y=S;for(;f[y].at===null;)y++;const[_,T]=[f[S-1].at,f[y].at];for(let M=S;M<y;M++)f[M].at=_+(T-_)*(M-S+1)/(y-S+1)}let m=f;if(a){const S=m[m.length-1].at-m[0].at;if(S>5e-4){const y=m;m=[];for(let _=Math.floor(-y[0].at/S)-1;_*S<=1+S&&m.length<3e3;_++)for(const T of y)m.push({color:T.color,at:T.at+_*S});m=m.filter((_,T)=>(m[T+1]?.at??1)>=0&&(m[T-1]?.at??0)<=1)}}const g=o==="conic"?1:Math.max(1,m[m.length-1].at),w=d(g);return m.forEach((S,y)=>{let{color:_}=S;if(nt(_)){const T=m[y-1]&&!nt(m[y-1].color)?m[y-1]:m.slice(y+1).find(M=>!nt(M.color));_=T?g1(T.color):"rgba(0,0,0,0)"}w.addColorStop(Math.min(1,Math.max(0,S.at/g)),_)}),w}const g1=n=>{const e=/^rgba?\(([\d.]+)[, ]+([\d.]+)[, ]+([\d.]+)/.exec(n);return e?`rgba(${e[1]},${e[2]},${e[3]},0)`:`rgb(from ${n} r g b / 0)`};function Hd(n,e,t,i){const r=zd(n,e,t),s=r.squash;if(n.fillStyle=r,!s||Math.abs(s.by-1)<.001)return n.fillRect(i.x,i.y,i.w,i.h);const{cy:a,by:o}=s;o<5e-4||(n.save(),n.beginPath(),n.rect(i.x,i.y,i.w,i.h),n.clip(),n.transform(1,0,0,o,0,a-o*a),n.fillRect(i.x,a+(i.y-a)/o,i.w,i.h/o),n.restore())}function v1(n,e){if(n.turn||n.kind!=="fill"&&n.kind!=="image"||n.w<24||n.h<24||n.r.some(s=>s>0))return n;const t=s=>Math.round(s*e)/e,[i,r]=[t(n.x),t(n.y)];return{...n,x:i,y:r,w:t(n.x+n.w)-i,h:t(n.y+n.h)-r}}function Vd(n,e,t,i){const r=v1(e,t),{x:s,y:a,w:o,h:l}=r;switch(r.kind){case"fill":return r.paint.includes("gradient(")?(n.beginPath(),$t(n,r,r.r),n.clip(),Zl(n,r,null,r.fit??{size:"auto",position:"0 0",repeat:"repeat"},t,(h,u)=>Hd(h,r.paint,u,u))):(n.fillStyle=r.paint,n.beginPath(),$t(n,r,r.r),n.fill());case"shadow":{const{spread:h,inset:u}=r,c=r.blur*2+Math.abs(r.dx)+Math.abs(r.dy)+Math.abs(h)+40,d=Math.ceil(r.w+c*4);n.shadowColor=r.color,n.shadowBlur=r.blur*t;const p=n.getTransform();n.shadowOffsetX=p.a*(r.dx+d)+p.c*r.dy,n.shadowOffsetY=p.b*(r.dx+d)+p.d*r.dy,n.fillStyle="#000";const f=new Path2D,v=x=>r.blur?x:Math.round(x*t)/t,[m,g]=[v(r.x),v(r.y)],[w,S]=[v(r.x+r.w)-m,v(r.y+r.h)-g];$t(f,{x:m,y:g,w,h:S},r.r);const y=new Path2D,_=u?-h:h,T={x:m-_-d,y:g-_,w:w+_*2,h:S+_*2};if(T.w<=0||T.h<=0)return;const M=r.r.map(x=>x>0?Math.max(0,x+_):0);return u?(n.clip(f),y.rect(T.x-c,T.y-c,T.w+c*2,T.h+c*2),$t(y,T,M),n.fill(y,"evenodd")):(f.rect(m-c,g-c,w+c*2,S+c*2),n.clip(f,"evenodd"),$t(y,T,M),n.fill(y))}case"ring":{const h=new Path2D;$t(h,r,r.r);const u=r.width;return o>u*2&&l>u*2&&$t(h,{x:s+u,y:a+u,w:o-u*2,h:l-u*2},r.r.map(c=>Math.max(0,c-u))),n.fillStyle=r.color,n.fill(h,"evenodd")}case"sides":{const[h,u,c,d]=r.sides.map(m=>m.width),[p,f]=[s+o,a+l],v=[[[s,a],[p,a],[p-u,a+h],[s+d,a+h]],[[p,a],[p,f],[p-u,f-c],[p-u,a+h]],[[p,f],[s,f],[s+d,f-c],[p-u,f-c]],[[s,f],[s,a],[s+d,a+h],[s+d,f-c]]];r.sides.forEach((m,g)=>{if(m.width){if(m.style==="dashed"||m.style==="dotted"){const w=m.width/2,S=[[s,a+w,p,a+w],[p-w,a,p-w,f],[s,f-w,p,f-w],[s+w,a,s+w,f]][g];return n.strokeStyle=m.color,n.lineWidth=m.width,n.lineCap=m.style==="dotted"&&m.width>1.5?"round":"butt",n.setLineDash(m.style==="dotted"?m.width>1.5?[.01,m.width*2]:[m.width,m.width]:[Math.max(3,m.width*2),Math.max(3,m.width*2)]),n.beginPath(),n.moveTo(S[0],S[1]),n.lineTo(S[2],S[3]),n.stroke()}if(n.fillStyle=m.color,n.beginPath(),r.round){const[w,S,y,_]=r.round.by,T=Math.min(o,l)/2,M=(Y,$)=>Y||$?[T*Y/Math.max(Y,$),T*$/Math.max(Y,$)]:[T,T],[x,A,P,E]=[M(_,w),M(S,w),M(S,y),M(_,y)],L=[[s,a,s+x[0],a+x[1]],[p,a,p-A[0],a+A[1]],[p,f,p-P[0],f-P[1]],[s,f,s+E[0],f-E[1]]],[D,N]=[L[g],L[(g+1)%4]],O=new Path2D;$t(O,r,r.round.r);const F=r.round.r.map((Y,$)=>({x:Math.max(0,Y-[_,S,S,_][$]),y:Math.max(0,Y-[w,w,y,y][$])}));o>_+S&&l>w+y&&O.roundRect(s+_,a+w,o-_-S,l-w-y,F);const B=new Path2D;return B.moveTo(D[0],D[1]),B.lineTo(N[0],N[1]),B.lineTo(N[2],N[3]),B.lineTo(D[2],D[3]),B.closePath(),n.save(),n.clip(B),n.fill(O,"evenodd"),n.restore()}v[g].forEach(([w,S],y)=>y?n.lineTo(w,S):n.moveTo(w,S)),n.fill()}});return}case"image":{const h=r.live?Qp(r.live):i.get(r.src);if(!h||r.live&&!on(r.live))return;n.beginPath(),$t(n,r,r.r),n.clip();const u=r.live?{w:r.live.videoWidth||r.live.width,h:r.live.videoHeight||r.live.height}:Wd(h,r);return Zl(n,r,u,r.fit,t,(c,d)=>c.drawImage(r.live?h:Yr(h),d.x,d.y,d.w,d.h))}case"text":{if(n.font=r.font,"letterSpacing"in n&&(n.letterSpacing=r.spacing),n.direction=r.rtl?"rtl":"ltr",n.textAlign="left",n.fillStyle=r.over?zd(n,r.paint,r.over):r.paint,r.stroke&&(n.strokeStyle=r.stroke.color,n.lineWidth=r.stroke.width,n.lineJoin="miter",n.miterLimit=4,n.strokeText(r.text,s,r.baseline)),r.places)[...r.text].forEach((h,u)=>n.fillText(h,s+r.places[u],r.baseline));else if("letterSpacing"in n||r.spacing==="0px")n.fillText(r.text,s,r.baseline);else{let h=s;for(const u of r.text)n.fillText(u,h,r.baseline),h+=n.measureText(u).width+parseFloat(r.spacing)}for(const h of r.lines)n.fillStyle=h.color,n.fillRect(s,h.y,h.w??o,h.h)}}}const Wd=(n,e)=>{const{naturalWidth:t,naturalHeight:i}=n;if(!t)return{w:e.w,h:e.h};const r=Gd.has(n)?Math.min(e.w/t,e.h/i):1;return{w:t*r,h:i*r}},Gd=new WeakSet;async function x1(n,e){if(e.naturalWidth!==300&&e.naturalHeight!==150||!/^data:image\/svg|\.svg([?#]|$)|^https?:(?!.*\.(png|jpe?g|webp|avif|gif)([?#]|$))/i.test(n))return!1;const[t,...i]=n.startsWith("data:")?n.split(","):[];let r=null;try{r=t?/;base64/i.test(t)?atob(i.join(",")):decodeURIComponent(i.join(",")):await fetch(n).then(a=>a.ok?a.text():null)}catch{r=t?i.join(","):null}const s=r&&/<svg\b(?:"[^"]*"|'[^']*'|[^>"'])*>/i.exec(r)?.[0];return!!s&&/\sviewBox\s*=/.test(s)&&!/\s(?:width|height)\s*=\s*["']?\s*[\d.]+(?!\s*[\d.]*%)/i.test(s)}const qd=n=>Ma.get(n)===!1||y1(n);function y1(n){const{currentSrc:e,crossOrigin:t}=n;return!!e&&t===null&&/^https?:/.test(e)&&new URL(e).origin!==location.origin}const Ma=new WeakMap,jd=new WeakMap;function _1(n){try{return n.captureStream(0).getTracks().forEach(e=>e.stop()),!1}catch(e){return e.name==="SecurityError"}}function on(n){const e=n.currentSrc??"";let t=jd.get(n)===e?Ma.get(n):void 0;if(t===void 0){const i=document.createElement("canvas");i.width=i.height=1;const r=i.getContext("2d",{willReadFrequently:!0});try{r.drawImage(n,0,0,1,1);const[,,,s]=r.getImageData(0,0,1,1).data;if("readyState"in n&&!s)return!1;t=!0}catch{t=!1}Ma.set(n,t),jd.set(n,e)}return t}function Xd(n,{items:e,w:t,h:i},r,s){n.width=Math.ceil(t*r),n.height=Math.ceil(i*r);const a=n.getContext("2d");sn(a);for(const{cut:o,x:l,y:h,pad:u}of e){const{op:c}=o,d=o.box??c;a.setTransform(n.width/t,0,0,n.height/i,0,0),a.beginPath(),a.save(),a.rect(l,h,d.w+u*2,d.h+u*2),a.clip(),a.translate(l+u-d.x,h+u-d.y),an(a,{...c,filter:c.filter.replace(Fd,"").trim(),clips:c.clips.filter(p=>!!p.path)},r,s),a.restore()}}const w1=9,Wi=new Map,Jl=new WeakMap;let Ql=()=>{};const M1=n=>{Ql=n},$d=n=>Jl.get(n)??n;function b1(n){const e=Wi.get(n);if(e&&!e.refused&&e.own.src===n.currentSrc)return e.ready?e.own:n;if(e?.refused||n.readyState<2||!/^https?:/.test(n.currentSrc)||on(n)||!qd(n))return n;if(e?.own.remove(),!e&&Wi.size>=w1){const r=[...Wi].find(([s])=>!s.isConnected);if(!r)return n;Yd(r[0])}const t=document.createElement("video"),i={own:t,ready:!1,refused:!1,asked:performance.now()};return Object.assign(t,{crossOrigin:"anonymous",muted:!0,playsInline:!0,loop:n.loop,preload:"auto"}),t.addEventListener("loadeddata",()=>{t.currentTime=n.currentTime,n.paused||t.play().catch(()=>{})}),t.addEventListener("seeked",()=>{i.ready||(i.ready=!0,Ql())}),t.addEventListener("error",()=>i.refused=!0),t.src=n.currentSrc,Wi.set(n,i),Jl.set(t,n),n}function S1(n){const e=Jl.get(n);if(!e)return;const t=Wi.get(e);t&&(t.asked=performance.now()),e.paused!==n.paused&&(e.paused?n.pause():n.play().catch(()=>{}));const i=Math.abs(n.currentTime-e.currentTime);i>.4&&i<(e.duration||0)-.4&&!n.seeking&&(n.currentTime=e.currentTime);for(const[,r]of Wi)r.ready&&!r.own.paused&&performance.now()-r.asked>3e3&&r.own.pause()}function Yd(n){const e=Wi.get(n)?.own;Wi.delete(n),e&&(e.pause(),e.removeAttribute("src"),e.load())}function E1(){Ql=()=>{};for(const n of[...Wi.keys()])Yd(n)}const Zr=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),ai=(n,e,t)=>{const i=Zr((n-e)/(t-e));return i*i*(3-2*i)},T1=([n,e,t])=>n+e+t>1.5,Kd=(n,e)=>{const t=n.x+(e.x-n.x)*.5;return{a:{x:t,y:n.y},b:{x:t,y:e.y}}},A1=(n,e,t)=>{const{a:i,b:r}=Kd(n,e),s=(a,o,l,h)=>(1-t)**3*a+3*(1-t)**2*t*o+3*(1-t)*t*t*l+t**3*h;return{x:s(n.x,i.x,r.x,e.x),y:s(n.y,i.y,r.y,e.y)}};class R1{constructor(e,t){this.canvas=e,this.parts=t,this.g=e.getContext("2d");const i=getComputedStyle(e);this.sans=i.fontFamily,this.mono=i.getPropertyValue("--curve-mono").trim()||"monospace"}canvas;parts;dots=[];active=0;picked=-1;onActive=()=>{};g;strength=[];hush=0;leave(){this.hush=performance.now()+700,this.picked=-1}ends=new Map;last=0;areas=[];passed=[];room=new Map;head=0;readout=1;inset=0;sans="sans-serif";mono="monospace";noteAt(e){return this.areas.find(t=>e.x>=t.x&&e.x<=t.x+t.w&&e.y>=t.y&&e.y<=t.y+t.h)?.note??null}draw(e){const{canvas:t,g:i}=this,{view:r,open:s}=e,a=Math.min(2,window.devicePixelRatio||1),[o,l]=[Math.round(r.width*a),Math.round(r.height*a)];(t.width!==o||t.height!==l)&&(t.width=o,t.height=l),i.setTransform(a,0,0,a,0,0),i.clearRect(0,0,r.width,r.height);const h=ai(s,.55,1);h<=0||(this.measures(e,h),this.passed=[],this.wires(e,h),this.areas=[],r.width>=1024&&this.notes(e,h),this.parts.progress&&this.progress(e,h),this.parts.rulers&&this.rulers(e,h))}fade(e,t){return ai(e,-10,t*.08)*(1-ai(e,t*.84,t*.97))}progress({scan:e,path:t,scroll:i,view:r,track:s},a){const{g:o}=this,l=e.width/2+e.gutter,h=t.project(l+25,s.y-i);this.head=h.y;const u=!this.areas.some(f=>f.note.side>0&&h.y>f.y-14&&h.y<f.y+f.h+14),c=h.x<r.width-44;this.readout+=((u&&c?1:0)-this.readout)*.16,this.inset+=((c?0:1)-this.inset)*.16,o.font=`500 ${Zr(12.5*h.scale,10,16)}px ${this.mono}`,o.textBaseline="middle";const d=.95*a*ai(h.y,-10,24)*(1-ai(h.y,r.height*.95,r.height)),p=`${Math.round(s.done*100)}%`;for(const[f,v,m]of[[this.readout,"left",h.x],[this.inset,"right",t.project(l-22,s.y-i).x]]){if(f<.01)continue;o.textAlign=v;const g=v==="right"&&T1(e.ground)?"20,20,24":"255,255,255";o.fillStyle=`rgba(${g},${d*f})`,o.fillText(p,m,h.y)}}rulers({scan:e,path:t,scroll:i,view:r},s){const{g:a}=this,o=e.width/2+e.gutter;a.textBaseline="middle";const l=Math.max(0,Math.ceil((i+t.top)/500)*500);for(let h=l;h<=Math.min(e.height,i+t.bottom);h+=500)for(const u of[-1,1]){const c=t.project(u*(o+25),h-i);if(this.areas.some(v=>v.note.side===u&&c.y>v.y-12&&c.y<v.y+v.h+12)||u>0&&Math.abs(c.y-this.head)<20)continue;a.font=`${Zr(11.5*c.scale,8,15)}px ${this.mono}`;const d=a.measureText(String(h)).width+4;if(u<0?c.x<d:c.x>r.width-d)continue;const p=this.dots,f=u<0?this.free(`${h}`,c.x-d,c.y-7,d,14)*(p.length&&c.x-d<p[0].x+12&&c.y>p[0].y-16&&c.y<p[p.length-1].y+16?0:1):1;a.textAlign=u<0?"right":"left",a.fillStyle=`rgba(255,255,255,${.5*f*s*this.fade(c.y,r.height)})`,a.fillText(String(h),c.x,c.y)}}measures({labels:e,path:t,scroll:i,view:r,things:s},a){const{g:o}=this;o.textBaseline="middle";for(const l of e){const h=s.shown[l.thing]??1,u=l.y-i;if(u<t.top-100||u>t.bottom+100)continue;const c=t.project(l.x,u,l.h),d=this.fade(c.y,r.height)*(1-ai(u,t.bottom*.45,t.bottom*.8));d<=.01||c.x<56||c.x>r.width-56||(o.font=`${Zr(12*c.scale,8.5,14)}px ${this.mono}`,o.textAlign=l.align<0?"right":l.align>0?"left":"center",o.fillStyle=`rgba(255,255,255,${.62*a*d*h*h})`,o.fillText(l.text,c.x,c.y))}}wires({scan:e,path:t,scroll:i,ahead:r,view:s,track:a,things:o,acting:l},h){const{g:u,dots:c}=this,d=e.sections[0]?.y??0,p=d+(i-r+t.current-d)*ai(a.done,0,.07),f=p+Math.max(0,e.height-p)*ai(a.done,.8,1);let v=0;if(e.sections.forEach((T,M)=>{T.y<=f&&(v=M)}),e.sections[this.picked]&&(v=this.picked),v!==this.active&&(this.active=v,this.onActive(v)),o.wire=[],!c.length)return;l&&this.hush&&(this.hush=Math.max(this.hush,performance.now()+60));const m=this.hush>performance.now();m||(this.hush=0),e.sections.forEach((T,M)=>{this.strength[M]=(this.strength[M]??0)+((M===v&&!m?1:0)-(this.strength[M]??0))*(m?.3:.12)});const g=-(e.width/2+e.gutter),w=performance.now(),S=1-Math.exp(-Math.min(50,w-this.last)/110);this.last=w;const y=e.sections.map(T=>({targets:this.settled(T,w,S)})).flatMap(({targets:T},M)=>T.map(x=>({target:x,i:M}))).flatMap(({target:T,i:M})=>{const x=c[M],A=this.strength[M];if(!x||A<.01)return[];const P=T.y-i;if(P<t.top||P>t.bottom)return[];const E=t.project(T.x,P,T.h),L=T.x-g>170?t.project(g,P,T.h):E,D=A*h*ai(E.y,-10,50)*(1-ai(E.y,s.height*.8,s.height*.95))*ai(L.x-x.x,16,60);return D<=.01?[]:[{dot:x,rim:L,p:E,alpha:D,lit:A,pale:T.pale}]});for(const{dot:T,rim:M,alpha:x,lit:A}of y){if(x<.05)continue;const P=Array.from({length:33},(E,L)=>A1(T,M,L/32));this.passed.push(...P),A>.4&&o.wire.push(...P)}const _=[{ink:"255,255,255"}];if(y.some(T=>T.pale)){const T=new Path2D,[M,x]=[t.top,t.bottom];for(let P=0;P<=40;P++){const E=t.project(g,M+(x-M)*P/40);T.lineTo(E.x,E.y)}T.lineTo(s.width,s.height*2),T.lineTo(s.width,-s.height);const A=new Path2D(T);A.rect(-s.width,-s.height*4,s.width*4,s.height*12),_[0].area=A,_.push({ink:"20,20,24",area:T,pale:!0},{ink:"255,255,255",area:T,pale:!1})}for(const{ink:T,area:M,pale:x}of _){u.save(),M&&u.clip(M,"evenodd"),u.lineWidth=1;for(const{dot:A,rim:P,p:E,alpha:L,lit:D,pale:N}of y){if(x!==void 0&&x!==N)continue;const{a:O,b:F}=Kd(A,P);u.strokeStyle=`rgba(${T},${.55*L})`;const B=Math.hypot(E.x-A.x,E.y-A.y)*1.3;u.setLineDash(D>.985?[]:[B*D,B*2]),u.beginPath(),u.moveTo(A.x,A.y),u.bezierCurveTo(O.x,O.y,F.x,F.y,P.x,P.y),u.lineTo(E.x,E.y),u.stroke(),u.setLineDash([]),u.fillStyle=`rgba(${T},${L})`,u.beginPath(),u.arc(E.x,E.y,2.2*D,0,6.2832),u.fill()}u.restore()}}settled({name:e,targets:t},i,r){const s=this.ends.get(e);if(!t.length&&s&&i-s.since<900)return s.at;const a=s?.at.length===t.length,o=t.map((l,h)=>{const u=a?s.at[h]:void 0;if(!u||Math.abs(u.y-l.y)>700)return{...l};const c=(d,p)=>Math.abs(p-d)<.3?p:d+(p-d)*r;return{x:c(u.x,l.x),y:c(u.y,l.y),h:c(u.h,l.h),pale:l.pale}});return this.ends.set(e,{at:o,since:i}),o}free(e,t,i,r,s){const a=this.passed.some(h=>h.x>t-8&&h.x<t+r+8&&h.y>i-6&&h.y<i+s+6),o=this.room.get(e)??(a?0:1),l=o+((a?0:1)-o)*.16;return this.room.set(e,l),l}notes({scan:e,path:t,scroll:i,view:r,hit:s},a){const{g:o}=this,l=e.width/2+e.gutter;o.textBaseline="alphabetic";for(const h of e.notes){const u=h.y-i;if(u<t.top||u>t.bottom)continue;const c=t.project(h.x,u,h.h),{side:d}=h,p=Zr(17*c.scale,11,21),f=20*c.scale,v=c.y-f,m=t.project(d*l,u).x+d*22*c.scale;o.font=`500 ${p}px ${this.sans}`;const g=o.measureText(h.text).width,w=d<0?m-g-200:r.width-24-m-g,S=a*this.fade(c.y,r.height)*ai(w,-6,14)*(d<0?this.free(`${h.text} ${h.y}`,m-g,v-p*1.7,g,p*1.7+4):1);if(S<=.01)continue;const y=s.link===h.link?1:0,_=o.createLinearGradient(m,0,m+d*(g+40),0);_.addColorStop(0,`rgba(3,3,4,${.92*S})`),_.addColorStop(.75,`rgba(3,3,4,${.92*S})`),_.addColorStop(1,"rgba(3,3,4,0)"),o.fillStyle=_,o.fillRect(d<0?m-g-40:m,v-p*1.7,g+40,p*1.7),o.strokeStyle=`rgba(255,255,255,${(.42+.4*y)*S})`,o.lineWidth=1,o.beginPath(),o.moveTo(c.x,c.y),o.lineTo(c.x+d*f,v),o.lineTo(m+d*(g+6),v),o.stroke(),o.fillStyle=`rgba(255,255,255,${S})`,o.beginPath(),o.arc(c.x,c.y,2,0,6.2832),o.fill(),o.textAlign=d<0?"right":"left",o.fillText(h.text,m,v-p*.45),this.areas.push({note:h,x:d<0?m-g:m,y:v-p*1.7,w:g,h:p*2.1})}}}class eh{constructor(e,t){this.doc=e,this.win=e.defaultView,this.page=e.documentElement,this.look(t.scroller)}doc;root;inner;win;page;look(e){const{doc:t}=this,i=(e?t.querySelector(e):null)??this.find();this.inner=!!i&&i!==t.documentElement&&(i!==t.body||this.bodily()),this.root=this.inner?i:t.body}renew(e){const{root:t}=this;return!this.inner&&t!==this.doc.body?(this.look(e),!0):(this.inner?t.isConnected&&t.scrollHeight>t.clientHeight+4&&!this.buried(t):this.page.scrollHeight>this.page.clientHeight+40)?!1:(this.look(e),this.root!==t)}bodily(){const{page:e,doc:t,win:i}=this,{body:r}=t;return e.scrollHeight<=e.clientHeight+40&&r.scrollHeight>r.clientHeight+40&&/auto|scroll/.test(i.getComputedStyle(r).overflowY)&&i.getComputedStyle(e).overflowY!=="visible"}buried(e){const{left:t,right:i,top:r,bottom:s}=e.getBoundingClientRect(),[a,o]=[(Math.max(0,t)+Math.min(this.win.innerWidth,i))/2,(Math.max(0,r)+Math.min(this.win.innerHeight,s))/2],l=this.doc.elementsFromPoint(a,o).find(h=>!h.matches("curved-3d,[data-curved-3d-ignore]"));if(!l||e.contains(l)||l.contains(e))return null;for(let h=l;h&&h!==this.doc.body;h=h.parentElement)if(this.scrolls(h))return h;return null}scrolls(e){const{win:t}=this;if(e.scrollHeight<e.clientHeight+40||e.clientHeight<t.innerHeight*.6||e.clientWidth<t.innerWidth*.5||!/auto|scroll/.test(t.getComputedStyle(e).overflowY))return!1;const{left:i,right:r,top:s,bottom:a}=e.getBoundingClientRect();return s>t.innerHeight*.6||a<t.innerHeight*.4||i>t.innerWidth*.6||r<t.innerWidth*.4?!1:t.getComputedStyle(e).visibility!=="hidden"&&!e.closest("[inert],[aria-hidden=true]")}find(){const{page:e,doc:t}=this;if(e.scrollHeight>e.clientHeight+40)return null;let i=null;for(const r of t.body.querySelectorAll("*"))this.scrolls(r)&&(!i||r.scrollHeight>i.scrollHeight)&&(i=r);return i?this.buried(i)??i:this.bodily()?t.body:null}get top(){return this.inner?this.root.scrollTop:this.win.scrollY}get width(){return this.page.clientWidth}get view(){return this.win.innerHeight}get height(){return this.inner?this.root.getBoundingClientRect().top+this.root.scrollHeight:Math.max(this.page.scrollHeight,200)}get most(){return Math.max(0,this.inner?this.root.scrollHeight-this.root.clientHeight:this.page.scrollHeight-this.win.innerHeight)}to(e){(this.inner?this.root:this.win).scrollTo({top:e,behavior:"instant"})}}async function Zd(n,e){const t=[...n.images].filter(i=>i.loading==="lazy"&&!i.naturalWidth&&!(i.getAttribute("width")&&i.getAttribute("height"))&&i.getClientRects().length);if(t.length){for(const i of t)i.loading="eager";await Promise.race([Promise.all(t.map(i=>i.decode().catch(()=>{}))),fr(e)])}}const fr=n=>new Promise(e=>setTimeout(e,n));function C1(n,e){const{innerWidth:t,innerHeight:i}=n.defaultView;let r=0;for(const s of(e&&n.querySelector(e)||n.body).querySelectorAll("*")){const a=s.scrollHeight-s.clientHeight;a<=r||s.clientWidth<t*.4||s.clientHeight<i*.3||/auto|scroll/.test(n.defaultView.getComputedStyle(s).overflowY)&&(r=a)}return r}class L1{constructor(e,t){this.settings=e,this.host=t}settings;host;missing=[];joined=[];ready=null;open(){return this.ready??=this.load()}async load(){const{pages:e=[],dark:t,width:i,picture:r}=this.settings,s=await Promise.all(e.map(async a=>{const{at:o,name:l,open:h,settings:u={}}=typeof a=="string"?{at:a}:a,c=document.createElement("iframe");c.setAttribute("scrolling","no"),c.setAttribute("aria-hidden","true"),c.tabIndex=-1,c.dataset.curved3dPage="",c.style.cssText=`position:fixed;left:0;top:0;border:0;visibility:hidden;pointer-events:none;z-index:-1;width:${document.documentElement.clientWidth}px;height:${window.innerHeight}px`;const d=new Promise(v=>c.addEventListener("load",v,{once:!0}));c.src=o,this.host.append(c),await Promise.race([d,fr(9e3)]);const p=c.contentDocument;if(!p?.body?.childElementCount)return this.missing.push(o),c.remove(),null;if(await Promise.race([p.fonts.ready,fr(1500)]),await Promise.all([fr(350),Zd(p,2500)]),h){const v=p.querySelector(h);v?v.click():this.missing.push(`${o} ${h}`),await fr(1400)}let f=0;for(let v=0;v<3;v++){const m=C1(p,u.content);if(m<8||f>6e3)break;f+=m,c.style.height=`${window.innerHeight+f}px`,await fr(500)}return{frame:c,more:f,name:l??(p.querySelector("h1")?.textContent?.trim()||p.title),settings:{dark:t,width:i,picture:r,...u}}}));this.joined=s.filter(a=>a!==null)}resize(){for(const{frame:e,more:t}of this.joined)e.style.width=`${document.documentElement.clientWidth}px`,e.style.height=`${window.innerHeight+t}px`}read(e,t){const{settings:i,joined:r}=this,s=[{doc:document,scroller:e,settings:i,first:!0,last:!r.length,name:i.name}];return r.forEach(({frame:a,name:o,settings:l},h)=>{const u=a.contentDocument;s.push({doc:u,scroller:new eh(u,l),settings:l,first:!1,last:h===r.length-1,name:o})}),L_(s,t)}close(){for(const{frame:e}of this.joined)e.remove();this.joined=[],this.ready=null}}const Jd=["top","right","bottom","left","width","height","margin-top","margin-right","margin-bottom","margin-left","padding-top","padding-right","padding-bottom","padding-left","border-top-width","border-right-width","border-bottom-width","border-left-width","border-top-style","border-right-style","border-bottom-style","border-left-style","overflow-x","overflow-y","color","background-color"],Qd="[role=dialog],[role=alertdialog],[aria-modal=true]",P1=[[.5,.5],[.12,.5],[.88,.5],[.5,.12],[.5,.88]];class D1{constructor(e){this.host=e}host;up=new Map;before=new Map;timers=[];beat=0;get open(){return this.up.size>0}own=e=>e.attributeName==="style"&&this.up.has(e.target);expect(){"showPopover"in this.host&&(this.open||(this.before=new Map,this.before=this.over(),this.before=new Map([...this.over(),...this.before]),this.from=location.pathname),this.timers.forEach(clearTimeout),this.timers=[20,90,200,400,800,1500].map(e=>window.setTimeout(this.look,e)))}over(){const e=new Set,t=[];for(const[r,s]of P1){let a=-1;for(const o of document.elementsFromPoint(innerWidth*r,innerHeight*s).reverse()){if(o===this.host||o===document.body||o===document.documentElement)continue;let l=null,h=!1;for(let c=o;c&&c!==document.body;c=c.parentElement){if(!(c instanceof HTMLElement)||getComputedStyle(c).position!=="fixed")continue;l=c;const{width:d,height:p}=c.getBoundingClientRect();h||=d>innerWidth*.7&&p>innerHeight*.7}for(let c=l&&!this.before.has(l)?null:o;c&&c!==document.body;c=c.parentElement)c!==l&&this.pane(c)&&([l,h]=[c,!0]);if(!l||l.hasAttribute("data-curved-3d-ignore"))continue;(h||l.matches(Qd)||l.querySelector(Qd))&&e.add(l);const u=t.indexOf(l);u>=0?a=Math.max(a,u):t.splice(++a,0,l)}}const i=t.filter(r=>{const{opacity:s,visibility:a}=getComputedStyle(r);return a==="visible"&&parseFloat(s)>.004});return new Map(i.map(r=>[r,e.has(r)]))}pane(e){if(!(e instanceof HTMLElement))return!1;const{position:t,zIndex:i}=getComputedStyle(e);if(t!=="absolute"||!(parseInt(i,10)>0))return!1;const{width:r,height:s,left:a,top:o}=e.getBoundingClientRect();return!e.textContent.trim()&&!e.querySelector("iframe,img,video,canvas")||[...e.querySelectorAll("div,main,section")].slice(0,60).some(l=>l.scrollHeight>l.clientHeight+40&&l.clientHeight>innerHeight*.45&&/auto|scroll/.test(getComputedStyle(l).overflowY))?!1:r>innerWidth*.4&&r<innerWidth*.97&&s>innerHeight*.45&&s<innerHeight*.97&&a>-1&&o>-1&&a+r<innerWidth+1&&o+s<innerHeight+1}from="";page(e){if(location.pathname===this.from)return!1;const{width:t,height:i}=e.getBoundingClientRect();if(t<innerWidth*.98||i<innerHeight*.98)return!1;const r=s=>s.innerText?.trim().length??0;return r(document.body)-r(e)<40}look=()=>{const e=this.over();for(const i of[...this.up.keys()])(!i.isConnected||!e.has(i)||this.before.has(i)&&!e.get(i))&&this.lower(i);for(const i of[...this.up.keys()])this.page(i)&&this.lower(i);const t=[...e].filter(([i,r])=>!this.page(i)&&(!this.before.has(i)||r&&!this.before.get(i)));if(this.open||t.some(([,i])=>i))for(const[i]of t)this.up.has(i)||this.lift(i);this.open&&!this.beat&&(this.beat=window.setInterval(this.look,120)),this.open||this.rest()};rest(){clearInterval(this.beat),this.beat=0}lift(e){if(e.hasAttribute("popover")||e.matches(":modal"))return;const t=getComputedStyle(e),i=Jd.map(l=>t.getPropertyValue(l)),r=e.getBoundingClientRect(),s=t.position==="absolute";e.setAttribute("popover","manual");try{e.showPopover()}catch{e.removeAttribute("popover");return}const a=[];for(const[l,h]of Jd.entries())t.getPropertyValue(h)===i[l]||e.style.getPropertyValue(h)||(e.style.setProperty(h,l<6?"auto":i[l],"important"),a.push(h));const o=e.getBoundingClientRect();if(s&&Math.abs(o.left-r.left)+Math.abs(o.top-r.top)+Math.abs(o.width-r.width)+Math.abs(o.height-r.height)>2)for(const[l,h]of[["left",r.left],["top",r.top],["width",r.width],["height",r.height]])e.style.setProperty(l,`${h}px`,"important"),a.push(l);this.up.set(e,a)}lower(e){for(const t of this.up.get(e)??[])e.style.removeProperty(t);e.matches(":popover-open")&&e.hidePopover(),e.removeAttribute("popover"),this.up.delete(e)}dispose(){this.timers.forEach(clearTimeout),this.rest();for(const e of[...this.up.keys()])this.lower(e)}}const ba="data-curved-hover",I1=450,N1=70,U1=900;class O1{constructor(e,t){this.changed=e,this.moved=t}changed;moved;sheet=null;bases="";known=new WeakMap;on=null;chain=[];menu=null;going=0;resting=0;until=0;looked=new WeakSet;down=null;get answering(){return performance.now()<this.until}over(e){const t=e&&e.element.ownerDocument===document?B1(e.element):[];if(this.menu)if(t.includes(this.menu.item))clearTimeout(this.going),this.going=0;else{if(this.going||=window.setTimeout(()=>{this.menu=null,this.going=0,this.over(null)},I1),!e||!this.dropOf(e.element))return;clearTimeout(this.going),this.going=0,this.menu=null}const i=this.on;if(e&&i?.element===e.element){if(Math.abs(i.x-e.x)+Math.abs(i.y-e.y)<.5)return;this.on=e,ln(e.element,"move",e,null,this.down?1:0);return}if(!e&&!i)return;this.rules();const r=this.chain.filter(l=>!t.includes(l)),s=t.filter(l=>!this.chain.includes(l));[this.on,this.chain]=[e,t],ri.touched=e?performance.now():0;const a=!!this.bases&&[...r,...s].some(l=>l.matches(this.bases));for(const l of r)l.removeAttribute(ba);for(const l of s)l.setAttribute(ba,"");const o=this.down?1:0;if(i?.element.isConnected){ln(i.element,"out",i,e?.element??document.body,o);for(const l of r)ln(l,"leave",i,e?.element??document.body,o)}if(e){ln(e.element,"over",e,i?.element??document.body,o);for(const h of s.toReversed())ln(h,"enter",e,i?.element??document.body,o);ln(e.element,"move",e,null,o);const l=this.dropOf(e.element);l&&(this.menu={item:l.parentElement,drop:l})}this.expect(),(a||this.menu)&&this.rest()}expect(e=U1){this.until=Math.max(this.until,performance.now()+e)}rest(){clearTimeout(this.resting),this.resting=window.setTimeout(()=>{this.changed(),this.resting=window.setTimeout(this.changed,260)},N1)}watch(){if(this.answering)for(const e of document.getAnimations()){if(this.looked.has(e)||!tn(e))continue;this.looked.add(e);const{target:t,getComputedTiming:i}=e.effect;!t||Wr(t)||i.call(e.effect).iterations===1/0||("transitionProperty"in e?[e.transitionProperty]:e.effect.getKeyframes().flatMap(r=>Object.keys(r))).some(r=>F1.test(r))&&this.moved(t)}}press(e,t){this.down=e?.element??null,e&&ln(e.element,"down",e,null,1,t),this.expect()}release(e,t){const i=e??this.on,{down:r}=this;this.down=null;const s=i?.element??r;r&&s&&ln(s,"up",i??{x:t.clientX,y:t.clientY},null,0,t),this.expect()}get pressing(){return this.down!==null}dropOf(e){const t=this.known.get(e);if(t!==void 0)return t?.isConnected?t:null;let i=null;for(let r=e.parentElement,s=0;r&&s<4&&!i&&!/^(NAV|HEADER|BODY|MAIN|SECTION)$/.test(r.tagName)&&!(r.getBoundingClientRect().height>120);r=r.parentElement,s++)for(const a of r.children){if(!(a instanceof HTMLElement)||a.contains(e)||!a.querySelector("a,button"))continue;const{position:o,display:l,visibility:h,opacity:u}=getComputedStyle(a);(l==="none"||h==="hidden"||parseFloat(u)<.05||a.closest(`[${ba}]`))&&(o==="absolute"||o==="fixed")&&(i=a)}return this.known.set(e,i),i}rules(){if(this.sheet)return;const e=new Set,t=s=>{for(const a of jt(s)){const o=a.search(Sa);if(o<0)continue;const l=a.slice(0,o).trim();(l.match(/\(/g)?.length??0)===(l.match(/\)/g)?.length??0)&&(l.match(/\[/g)?.length??0)===(l.match(/\]/g)?.length??0)&&l&&!/::|&/.test(l)&&e.add(/[\s>+~]$/.test(a.slice(0,o))?`${l} *`:l)}},i=s=>{const{cssText:a}=s;if(!Sa.test(a))return"";const o=s.cssRules,{selectorText:l}=s;if(l&&Sa.test(l))return t(l),a.replace(k1,`[${ba}]`);if(!o?.length)return"";if(l)for(const h of o)Sa.test(h.cssText)&&t((h.selectorText??"&:hover").replace(/&/g,`:is(${l})`));return`${a.slice(0,a.indexOf("{")+1)}${[...o].map(i).join(`
`)}}`};this.sheet=new CSSStyleSheet;let r="";for(const s of[...document.styleSheets,...document.adoptedStyleSheets])try{const a=[...s.cssRules].map(i).join(`
`);r+=s.media.length?`@media ${s.media.mediaText}{${a}}`:a}catch{}this.sheet.replaceSync(r),this.bases=[...e].filter(s=>{try{return document.createElement("i").matches(s),!0}catch{return!1}}).join(","),document.adoptedStyleSheets=[...document.adoptedStyleSheets,this.sheet]}renew(){this.sheet&&(document.adoptedStyleSheets=document.adoptedStyleSheets.filter(e=>e!==this.sheet),this.sheet=null,this.known=new WeakMap)}dispose(){clearTimeout(this.resting),clearTimeout(this.going),this.menu=null,this.changed=()=>{},this.over(null),clearTimeout(this.resting),this.renew()}}const Sa=/(?<!\\):hover\b/,k1=/(?<!\\):hover\b/g,F1=/^(transform|translate|scale|rotate|opacity|filter|backdropFilter|clipPath|width|height|top|left|right|bottom|margin\w*|padding\w*|inset\w*|borderRadius|backgroundPosition\w*|backgroundSize|strokeDash\w*|d|gap|letterSpacing|maskPosition\w*|offsetDistance|stroke-dash\w*|clip-path|background-position\w*|background-size|max-height|max-width|maxHeight|maxWidth|backdrop-filter|margin-\w+|padding-\w+|letter-spacing|--[\w-]+)$/,B1=n=>{const e=[];for(let t=n;t&&t!==document.documentElement;t=t.parentElement)e.push(t);return e};function ln(n,e,{x:t,y:i},r,s=0,a){const o=e==="enter"||e==="leave",{ctrlKey:l,metaKey:h,shiftKey:u,altKey:c}=a??{},d={bubbles:!o,cancelable:!o,composed:!0,view:window,clientX:t,clientY:i,screenX:t,screenY:i,relatedTarget:r,buttons:s,button:0,detail:e==="down"||e==="up"?1:0,ctrlKey:l,metaKey:h,shiftKey:u,altKey:c},p=e==="down"||e==="up";n.dispatchEvent(new PointerEvent(`pointer${e}`,{...d,button:p?0:-1,pointerId:1,pointerType:"mouse",isPrimary:!0,pressure:s?.5:0})),n.dispatchEvent(new MouseEvent(`mouse${e}`,d))}const z1=9,H1=60,th=(n,e,t=0)=>n.x<e.x+e.w+t&&n.x+n.w+t>e.x&&n.y<e.y+e.h+t&&n.y+n.h+t>e.y,Ea=(n,e)=>{const[t,i]=[Math.max(n.x,e.x),Math.max(n.y,e.y)];return{x:t,y:i,w:Math.max(0,Math.min(n.x+n.w,e.x+e.w)-t),h:Math.max(0,Math.min(n.y+n.h,e.y+e.h)-i)}},V1=(n,e)=>{const[t,i]=[Math.min(n.x,e.x),Math.min(n.y,e.y)];return{x:t,y:i,w:Math.max(n.x+n.w,e.x+e.w)-t,h:Math.max(n.y+n.h,e.y+e.h)-i}};function ep({x:n,y:e,w:t,h:i},r){const s=Math.min(t,i)/2,[a,o,l,h]=r.map(c=>Math.min(c,s)),u=c=>+c.toFixed(1);return`M${u(n+a)} ${u(e)}H${u(n+t-o)}A${u(o)} ${u(o)} 0 0 1 ${u(n+t)} ${u(e+o)}V${u(e+i-l)}A${u(l)} ${u(l)} 0 0 1 ${u(n+t-l)} ${u(e+i)}H${u(n+h)}A${u(h)} ${u(h)} 0 0 1 ${u(n)} ${u(e+i-h)}V${u(e+a)}A${u(a)} ${u(a)} 0 0 1 ${u(n+a)} ${u(e)}Z`}function W1(n,e){if(n.kind!=="image"||n.w<(n.live?24:12)||n.h<(n.live?24:12)||n.alpha<.5||n.turn||n.blend||n.group||n.masks)return!1;const{live:t}=n;if(!t)return/^https?:/.test(n.src)&&e.has(n.src)&&!e.get(n.src);if(t.tagName!=="VIDEO")return!1;const i=t;return i.readyState>1&&!!i.currentSrc&&!i.currentSrc.startsWith("blob:")&&!on(i)&&qd(i)}function G1({ops:n,solids:e,cuts:t,width:i},r){const s=[];return n.forEach((a,o)=>{if(s.length>=H1||!W1(a,r))return;const l=Ea(a.clips.reduce((S,y)=>y.turn?S:Ea(S,y),a),{x:0,y:-1e6,w:i,h:2e6});if(l.w<12||l.h<12)return;const h=e.filter(S=>l.x>=S.x-2&&l.y>=S.y-2&&l.x+l.w<=S.x+S.w+2&&l.y+l.h<=S.y+S.h+2),u=Math.max(0,...h.map(S=>S.top)),c=[a.r,...a.clips.filter(S=>Math.abs(S.x-l.x)+Math.abs(S.y-l.y)+Math.abs(S.w-l.w)+Math.abs(S.h-l.h)<8).map(S=>S.r),...h.filter(S=>Math.abs(S.w-l.w)+Math.abs(S.h-l.h)<12).map(S=>typeof S.r=="number"?[S.r,S.r,S.r,S.r]:S.r)],d=[0,1,2,3].map(S=>Math.max(...c.map(y=>y[S]))),p=S=>th(S,l)&&S.w*S.h<l.w*l.h*.5,f=S=>S.kind==="fill"&&S.w>l.w*.9&&(S.paint.includes("gradient(")||!S.paint.startsWith("rgb(")),v=[...n.slice(o+1).filter(S=>S.kind!=="shadow"&&S.alpha>.1&&!S.mover&&p(S)&&!f(S)).map(S=>S.clips.reduce((y,_)=>_.turn?y:Ea(y,_),S)).filter(S=>S.w>1&&S.h>1),...e.filter(S=>S.top>u+.1&&p(S)),...t.filter(S=>p(S.op)).map(S=>S.op)],m=[];for(const S of v){let y=Ea({x:S.x-5,y:S.y-3,w:S.w+10,h:S.h+6},l);for(let _=0;_<m.length;_++)th(m[_],y,2)&&(y=V1(y,m[_]),m.splice(_,1),_=-1);y.w>0&&y.h>0&&m.push(y)}if(m.reduce((S,y)=>S+y.w*y.h,0)>l.w*l.h*.6)return;const g=S=>({...S,x:S.x-a.x,y:S.y-a.y}),w=[ep(g(l),d),...m.map(S=>{const y=e.some(_=>Math.abs(_.w-_.h)<4&&(typeof _.r=="number"?_.r:_.r[0])>_.w*.4&&Math.abs(_.x+_.w/2-S.x-S.w/2)<4&&Math.abs(_.y+_.h/2-S.y-S.h/2)<6&&S.w<_.w+14)?S.w/2:6;return ep(g(S),[y,y,y,y])})].join("");s.push({op:a,box:l,h:u,outline:w,key:`${a.live?a.live.currentSrc:a.src} ${Math.round(a.x)} ${Math.round(a.w)} ${Math.round(a.h)}`})}),s}class q1{constructor(e,t,i){this.room=e,this.pictures=t,this.still=i,e.style.maskImage=Mf}room;pictures;still;prints=new Map;of=null;twins=[];looked=0;last=0;make(e){const{op:t}=e,i=t.live,r=document.createElement(i?"video":"img"),s=document.createElement("div"),a={frame:s,own:r,twin:e,seen:0,ready:!1},{size:o,position:l}=t.fit;if(r.style.objectFit=/cover|contain/.exec(o)?.[0]??(o.startsWith("100%")?"fill":"none"),r.style.objectPosition=l,i){const h=r;Object.assign(h,{muted:!0,loop:!0,playsInline:!0,src:i.currentSrc,currentTime:i.currentTime}),h.addEventListener("loadeddata",()=>a.ready=!0)}else r.addEventListener("load",()=>a.ready=!0),r.src=t.src;return s.append(r),this.room.append(s),a}draw({scan:e,path:t,scroll:i,open:r}){const s=performance.now(),a=Math.min(50,s-this.last);if(this.last=s,e!==this.of||s-this.looked>700){this.of=e,this.looked=s,this.twins=r>.98?G1(e,this.pictures):this.twins;const l=new Set(this.twins.map(h=>h.key));for(const[h,u]of this.prints)l.has(h)||this.drop(h,u)}let o=0;for(const l of this.twins){const{op:h,box:u,h:c,key:d}=l,p=u.y+u.h>i+t.top&&u.y<i+t.bottom;let f=this.prints.get(d);const v=!!h.live;if(v&&p&&o++,!p||v&&o>z1){f&&(f.frame.style.visibility="hidden",f.seen=0,v&&f.own.pause());continue}f||this.prints.set(d,f=this.make(l));const{style:m}=f.frame;(f.twin.outline!==l.outline||!m.clipPath)&&(m.width=`${h.w}px`,m.height=`${h.h}px`,m.clipPath=`path(evenodd, "${l.outline}")`),f.twin=l;const g=f.own;v&&!this.still&&g.paused&&g.play().catch(()=>{}),f.seen=f.ready&&r>.98?Math.min(1,f.seen+a/260):r<1?Math.max(0,f.seen-a/120):f.seen,m.opacity=(f.seen*h.alpha).toFixed(3),m.visibility=f.seen>0?"visible":"hidden";const[w,S]=[Math.max(h.y,i+t.top-60),Math.min(h.y+h.h,i+t.bottom+60)],y=(_,T)=>t.project(_-e.width/2,T-i,c);m.transform=Zh(h.w,w-h.y,S-w,[y(h.x,w),y(h.x+h.w,w),y(h.x+h.w,S),y(h.x,S)])}}drop(e,{frame:t,own:i}){i.tagName==="VIDEO"&&(i.pause(),i.removeAttribute("src")),t.remove(),this.prints.delete(e)}dispose(){for(const[e,t]of[...this.prints])this.drop(e,t)}}const ih=32,j1=n=>-10-n,tp=8,X1=.15,$1=34,Y1=.17,K1=220;function Z1(...n){const e=[];for(const{position:t,seeds:i,spins:r}of n)for(let s=0;s*3<t.length;s++){const a=-10-i[s*3+2];if(a<0)continue;const o=e[a]??={x0:1/0,y0:1/0,x1:-1/0,y1:-1/0,h:0},[l,h,u]=[t[s*3],t[s*3+1],t[s*3+2]],[c,d,p,f]=[r[s*4],r[s*4+1],r[s*4+2],r[s*4+3]],v=f>5e5,m=f!==0&&!v,g=m?Math.hypot(l-c,h-d):0,[w,S]=m?[c,d]:[l,h];o.x0=Math.min(o.x0,w-g),o.x1=Math.max(o.x1,w+g),o.y0=Math.min(o.y0,S-g),o.y1=Math.max(o.y1,S+g),o.h=Math.max(o.h,u+(v?Math.max(0,p):0))}return e}const J1=(n,e)=>Math.max(n.x0-e.x1,e.x0-n.x1,n.y0-e.y1,e.y0-n.y1),Ta=(n,e,t)=>{const i=Math.min(1,Math.max(0,(t-n)/(e-n)));return i*i*(3-2*i)},Q1=240,Aa=10;class ew{shown=new Float32Array(ih).fill(1);boxes=[];wire=[];bounds=[];stays=[];taken=[];fresh=!0;set(e){this.bounds=e.slice(0,ih),this.boxes.length=this.stays.length=0,this.fresh=!0}keepClear(e){this.taken=e,this.stays.length=0}at(e,t,i,r){const s=(e.y1-e.y0)/2,a={x0:1/0,y0:1/0,x1:-1/0,y1:-1/0};for(const h of[e.x0,e.x1])for(const u of[t-s,t+s])for(const c of[0,e.h]){const d=i.project(h,u,c);a.x0=Math.min(a.x0,d.x),a.x1=Math.max(a.x1,d.x),a.y0=Math.min(a.y0,d.y),a.y1=Math.max(a.y1,d.y)}const o=Math.min(a.x0,r.width-a.x1);let l=Ta(0,r.height*Y1,a.y1);for(const h of this.taken){const u=h.y1-h.y0>100?r.height*X1:$1;l=Math.min(l,Ta(tp,tp+u,J1(a,h)))}return l*=r.width>=1024?Ta(-30,4,o):Ta(-2,10,o),{box:a,free:l}}plan(e,t,i){const{yaw:r,pitch:s}=e;e.yaw=e.pitch=0,e.bend(1);const a=e.top-300;this.stays=this.bounds.map(o=>{const l=[];for(let u=a;u<=e.bottom+300;u+=Aa){const c=this.at(o,u,e,t);l.push(c.box.y1>0&&c.box.y0<t.height?c.free:0)}let h=[0,0];for(let u=0;u<l.length;u++){let c=u;for(;l[c]>.3;)c++;c-u>h[1]-h[0]&&(h=[u,c]),u=c}if((h[1]-h[0])*Aa<Q1)return[0,0];for(;h[0]>0&&l[h[0]]>0&&l[h[0]-1]<=l[h[0]];)h[0]--;for(;h[1]<l.length-1&&l[h[1]]>0&&l[h[1]+1]<=l[h[1]];)h[1]++;return[a+h[0]*Aa,a+h[1]*Aa]}),Object.assign(e,{yaw:r,pitch:s}),e.bend(i)}update(e,t,i,r,s){this.stays.length!==this.bounds.length&&this.plan(e,i,r);const a=this.fresh?1:1-Math.exp(-s/K1);this.fresh=!1,this.bounds.forEach((o,l)=>{const h=(o.y0+o.y1)/2-t,[u,c]=this.stays[l];if(h<=u||h>=c){this.boxes[l]=null,this.shown[l]=0;return}const{box:d,free:p}=this.at(o,h,e,i);this.boxes[l]=d;const f=this.wire.some(v=>v.x>d.x0-10&&v.x<d.x1+10&&v.y>d.y0-10&&v.y<d.y1+10);this.shown[l]=Math.min(p,this.shown[l]+((f?0:p)-this.shown[l])*a)})}}function nh(n,e){return n.setAttribute("act",new mt(new Float32Array(n.attributes.position.count).fill(-1),1)),n.userData.runs=e,n}function tw(n,e){const t=n.attributes.act;t.array.fill(-1);for(const{of:i,from:r,to:s}of n.userData.runs)t.array.fill(e(i),r,s);t.needsUpdate=!0}class ip{position=[];uv=[];shade=[];seed=[];runs=[];vertex(e,t,i,r,s,a,o,l){this.position.push(e,t,i),this.uv.push(r,s),this.shade.push(a,o),this.seed.push(l[0],l[1],l[2])}geometry(){const e=new Ot;return e.setAttribute("position",new mt(new Float32Array(this.position),3)),e.setAttribute("uv",new mt(new Float32Array(this.uv),2)),e.setAttribute("shade",new mt(new Float32Array(this.shade),2)),e.setAttribute("seed",new mt(new Float32Array(this.seed),3)),nh(e,this.runs)}}class np{position=[];alpha=[];seeds=[];spins=[];spin=[0,0,0,0];seed=[-9999,0,-1];strength=1;things=0;runs=[];thing(e,t){this.seed=[e,t,j1(this.things++)]}segment(e,t,i=1){const r=Math.max(1,Math.ceil(Math.abs(t[1]-e[1])/40));for(let s=0;s<r;s++)for(const a of[s/r,(s+1)/r])this.position.push(e[0]+(t[0]-e[0])*a,e[1]+(t[1]-e[1])*a,e[2]+(t[2]-e[2])*a),this.alpha.push(i*this.strength),this.seeds.push(this.seed[0],this.seed[1],this.seed[2]),this.spins.push(this.spin[0],this.spin[1],this.spin[2],this.spin[3])}path(e,t=!1,i=1){for(let r=0;r+1<e.length;r++)this.segment(e[r],e[r+1],i);t&&this.segment(e[e.length-1],e[0],i)}geometry(){const e=new Ot;return e.setAttribute("position",new mt(new Float32Array(this.position),3)),e.setAttribute("alpha",new mt(new Float32Array(this.alpha),1)),e.setAttribute("seed",new mt(new Float32Array(this.seeds),3)),e.setAttribute("spin",new mt(new Float32Array(this.spins),4)),nh(e,this.runs)}}const iw=(n,e)=>.44+.2*e-.18*n;function nw(n,e){const t=[],i=e>.5?Math.max(4,Math.min(24,Math.ceil(e/3))):0;for(let a=0;a<=i&&i;a++){const o=a/i*(Math.PI/2);t.push({y:e-e*Math.cos(o),inset:e-e*Math.sin(o)})}i||t.push({y:0,inset:0});const r=n.h-2*e,s=Math.max(1,Math.ceil(r/20));if(r>.01)for(let a=1;a<=s;a++)t.push({y:e+r*a/s,inset:0});for(let a=1;a<=i;a++){const o=a/i*(Math.PI/2);t.push({y:n.h-e+e*Math.sin(o),inset:e-e*Math.cos(o)})}return t}function rp(n,e,t,i,r){const s=[t.cy,t.delay,r],a=[s[0],s[1],-1],o=nw(t,t.r),[l,h]=[n.position.length/3,e.position.length/3],u=t.x-i,c=u+t.w,{top:d,base:p}=t,f=t.x+t.w/2,v=t.y+t.h/2,m=[...o.map(({y:S,inset:y})=>[c-y,t.y+S]),...o.toReversed().map(({y:S,inset:y})=>[u+y,t.y+S])];for(let S=0;S+1<o.length;S++){const y=o[S],_=o[S+1],T=[[u+y.inset,t.y+y.y],[u+_.inset,t.y+_.y],[c-_.inset,t.y+_.y],[c-y.inset,t.y+y.y]];for(const M of[0,1,2,0,2,3])n.vertex(T[M][0],T[M][1],d,T[M][0],T[M][1],1,1,s)}for(let S=0;S<m.length;S++){const[y,_]=m[S],[T,M]=m[(S+1)%m.length],x=Math.hypot(T-y,M-_);if(x<.01)continue;const A=iw((M-_)/x,-(T-y)/x),P=D=>D+Math.sign(f-i-D)*Math.min(3,Math.abs(f-i-D)),E=D=>D+Math.sign(v-D)*Math.min(3,Math.abs(v-D)),L=[[y,_,d],[y,_,p],[T,M,p],[T,M,d]];for(const D of[0,1,2,0,2,3]){const[N,O,F]=L[D];n.vertex(N,O,F,P(N),E(O),A*(F===p?.72:1),1,F===p?a:s)}}e.seed=s;const g=t.top-t.base>5,w=(S,y)=>e.path(m.map(([_,T])=>[_,T,S]),!0,y);if(w(d,g?.42:.3),g){e.seed=a,w(p,.2),e.seed=s;for(const S of[u+t.r*.3,c-t.r*.3])e.segment([S,t.y+t.h-t.r*.3,p],[S,t.y+t.h-t.r*.3,d],.3)}n.runs.push({of:t,from:l,to:n.position.length/3}),e.runs.push({of:t,from:h,to:e.position.length/3})}const rh=9,rw=.16,hn=n=>n.box??n.op;function sp(n,e){const t=n.map(o=>({cut:o,x:0,y:0,pad:o.op.kind==="text"?Math.ceil(o.op.h*rw)+2:2})).sort((o,l)=>hn(l.cut).h-hn(o.cut).h),i=Math.min(e,Math.max(256,...t.map(o=>hn(o.cut).w+o.pad*2+2),Math.sqrt(t.reduce((o,l)=>o+(hn(l.cut).w+l.pad*2)*(hn(l.cut).h+l.pad*2),0))*1.3));let[r,s,a]=[1,1,0];for(const o of t){const[l,h]=[hn(o.cut).w+o.pad*2,hn(o.cut).h+o.pad*2];r+l+1>i&&r>1&&([r,s,a]=[1,s+a+1,0]),[o.x,o.y]=[r,s],r+=l+1,a=Math.max(a,h)}return{items:t,w:Math.ceil(i),h:Math.ceil(s+a+1)}}function ap(n,e,t,i){const r=[],s=[],a=[],o=[],l=[],h=[];for(let c=-1;c<rh;c++){const d=c<0?-1:(c+1)/rh;for(const{cut:p,x:f,y:v,pad:m}of n.items){const g=hn(p),w=p.low;if(p.lift<2.6&&!w&&c>=0&&c%3!==2||w&&c>=0&&c<rh-1)continue;const[S,y]=[g.x-m-e,g.x+g.w+m-e],_=g.h+m*2,T=Math.max(1,Math.ceil(_/22)),M=p.on?.top??0,x=t(p),A=s.length/3;for(let P=0;P<T;P++){const[E,L]=[_*P/T,_*(P+1)/T];for(const[D,N]of[[0,E],[0,L],[1,L],[0,E],[1,L],[1,E]])s.push(D?y:S,g.y-m+N,p.lift),a.push((f+(D?g.w+m*2:0))/n.w,(v+N)/n.h),o.push(p.cy,p.delay,x),l.push(M,w?c<0?-2:2:d),i&&r.push(...i(p))}h.push({of:p.op,from:A,to:s.length/3})}}const u=new Ot;return u.setAttribute("position",new mt(new Float32Array(s),3)),u.setAttribute("uv",new mt(new Float32Array(a),2)),u.setAttribute("seed",new mt(new Float32Array(o),3)),u.setAttribute("slab",new mt(new Float32Array(l),2)),i&&u.setAttribute("span",new mt(new Float32Array(r),4)),nh(u,h)}const oi=121,mr=(n,e=0,t=1)=>Math.min(t,Math.max(e,n)),sh=n=>n*n*(3-2*n);class sw{table=new Float32Array(oi*3);start=0;step=1;distance=1;near=1;top=0;bottom=0;lead=0;yaw=0;pitch=0;lean=new Float32Array(oi);rest={y:0,z:0};view={width:1,height:1};constructor(e,t){this.fit(e,t)}fit(e,t){this.view=e,this.near=t.near;const i=this.distance=e.height*t.distance,r=i*(1-1/t.near),s=i*(1-1/t.far),a=y=>t.lean*(1-sh(mr(y)));let o=0;const l=400;for(let y=0;y<l;y++)o+=Math.sin(a((y+.5)/l))/l;const h=(r-s)/o;let u=-e.height/2*(1-r/i),c=r;const d=h/l,p=e.height*(.5-t.anchor);let f=-1,v=-1;for(let y=0;y<l*3&&v<0;y++){const _=a((y+.5)/l);u+=Math.cos(_)*d,c-=Math.sin(_)*d;const T=u*i/(i-c);f<0&&T>=p&&(f=(y+1)*d,this.rest={y:u,z:c}),T>=e.height/2&&(v=(y+1)*d)}v<0&&(v=l*3*d),this.bottom=f,this.top=f-v;const m=Math.min(this.top-160,-e.height*.7),g=Math.max(this.bottom+320,e.height*.7);this.start=m,this.step=(g-m)/(oi-1);for(let y=0;y<oi;y++)this.lean[y]=a((f-(m+y*this.step))/h);this.bend(1);const{yaw:w,pitch:S}=this;this.yaw=this.pitch=0,this.lead=Math.max(0,-this.unproject(e.width/2,e.height*t.head).s-e.height/2),Object.assign(this,{yaw:w,pitch:S}),this.bend(0)}get current(){return this.bottom*.16}bend(e){const{table:t,step:i,start:r}=this,s=i*(oi-1),a=c=>{const d=c*i/s;return this.lean[c]*sh(mr(e*1.35-d*.35))},o=sh(mr(e)),l=Math.round(-r/i),h=l*i+r,u=a(l);t[l*3]=this.rest.y*o-Math.cos(u)*h,t[l*3+1]=this.rest.z*o+Math.sin(u)*h,t[l*3+2]=u;for(const c of[1,-1])for(let d=l+c;d>=0&&d<oi;d+=c){const p=a(d),f=(p+t[(d-c)*3+2])/2;t[d*3]=t[(d-c)*3]-Math.cos(f)*i*c,t[d*3+1]=t[(d-c)*3+1]+Math.sin(f)*i*c,t[d*3+2]=p}}project(e,t,i=0){const r=(t-this.start)/this.step,s=Math.min(oi-2,Math.max(0,Math.floor(r))),a=r-s,o=this.table,l=o[s*3+2]+(o[s*3+5]-o[s*3+2])*mr(a),h=o[s*3]+(o[s*3+3]-o[s*3])*a+Math.sin(l)*i;let u=o[s*3+1]+(o[s*3+4]-o[s*3+1])*a+Math.cos(l)*i;const c=e*Math.cos(this.yaw)+u*Math.sin(this.yaw);u=-e*Math.sin(this.yaw)+u*Math.cos(this.yaw);const d=h*Math.cos(this.pitch)-u*Math.sin(this.pitch);u=h*Math.sin(this.pitch)+u*Math.cos(this.pitch);const p=this.distance,f=p/Math.max(1,p-u);return{x:this.view.width/2+c*f,y:this.view.height/2-d*f,scale:f}}unproject(e,t,i=0){let r=0,s=0;for(let a=0;a<3;a++){let o=this.start,l=this.start+this.step*(oi-1);for(let c=0;c<24;c++)s=(o+l)/2,this.project(r,s,i).y<t?o=s:l=s;const h=this.project(0,s,i),u=(this.project(100,s,i).x-h.x)/100;r=(e-h.x)/(u||1)}return{x:r,s}}}function op(n,e){const t=n.width>=768,i=t?Math.min(1.75,Math.max(.74,n.width*.86/e)):1.12;return{lean:(t?69+5*mr((i-1.1)/.65):60)*(Math.PI/180),near:i,far:t?Math.min(.5,i*.46)+.08*mr((i-1.1)/.65):.5,anchor:t?.5:.47,head:t?.15:.13,distance:t?1.55:1.35}}const ah=6,cn=`
  #define HOVER 2.2
  #define HOVERS ${ah}
  precision highp float;
  uniform mat4 modelViewMatrix;
  uniform mat4 projectionMatrix;
  uniform vec3 uPath[${oi}];
  uniform float uStart;
  uniform float uStep;
  uniform float uScroll;
  uniform float uOpen;
  uniform vec2 uRange;
  uniform vec2 uHover[HOVERS];
  /** What the page has in motion (acts.ts): where each lies at rest, where it is now, what cuts it off, how solid it is. */
  uniform highp sampler2D uActs;
  uniform float uActing;

  vec4 actOf(float id, int row) {
    return texelFetch(uActs, ivec2(int(id + 0.5), row), 0);
  }
  bool acts(float id) {
    return id > -0.5 && id < uActing - 0.5;
  }
  /** Where a point is while its part of the page is on its way, and how much of it is there. */
  vec3 acted(vec2 p, float id) {
    if (!acts(id)) return vec3(p, 1.0);
    vec4 at = actOf(id, 1);
    vec4 more = actOf(id, 3);
    return vec3(more.yz + (p - more.yz) * at.zw + at.xy, more.x);
  }
  // A piece comes up as it becomes solid.
  float actUp(float there) {
    return smoothstep(0.0, 0.9, there);
  }

  float leanAt(float s) {
    float at = clamp((s - uStart) / uStep, 0.0, ${(oi-1).toFixed(1)});
    int i = min(int(at), ${oi-2});
    return mix(uPath[i].z, uPath[i + 1].z, at - float(i));
  }

  vec3 bend(float x, float s, float h) {
    float at = (s - uStart) / uStep;
    int i = int(clamp(floor(at), 0.0, ${(oi-2).toFixed(1)}));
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
`,gr=`
  uniform highp sampler2D uActs;
  uniform float uActing;
  uniform float uHalf;
  uniform sampler2D uClean;
  uniform float uCleaned;
  // Whether something that lies here at rest is drawn apart, as one of those after \`own\`.
  bool hole(vec2 p, float own) {
    for (int i = int(own + 1.5); i < int(uActing + 0.5); i++) {
      vec4 rest = texelFetch(uActs, ivec2(i, 0), 0);
      if (p.x > rest.x && p.y > rest.y && p.x < rest.z && p.y < rest.w) return true;
    }
    return false;
  }
  // Seen through the same window as on the page, and never beyond the sheet.
  void cutOff(vec2 at, float id) {
    if (id < -0.5 || id > uActing - 0.5) return;
    vec4 room = texelFetch(uActs, ivec2(int(id + 0.5), 2), 0);
    if (at.x < room.x || at.y < room.y || at.x > room.z || at.y > room.w || abs(at.x) > uHalf) discard;
  }
`,oh=`
#ifdef RIDE
  uniform float uActOf;
  #define ACT uActOf
#else
  in float act;
  #define ACT act
#endif
  flat out float vAct;
  out vec2 vNow;
  out float vThere;
`,lh=`
  flat in float vAct;
  in vec2 vNow;
  in float vThere;
`,hh=`
#ifdef RIDE
  /** The window a carousel is seen through, how it lies now against how it was read, and what it stands on. */
  uniform vec4 uBox;
  uniform vec4 uPlace;
  uniform vec2 uOrigin;
  uniform float uBase;
  uniform float uSolid;
  in vec4 span;
  out vec2 vSeen;
  vec2 placed(vec2 p) {
    return uOrigin + (p - uOrigin) * uPlace.zw + uPlace.xy;
  }
  // A card goes down to the sheet as the window cuts it off (upOf in carousels.ts).
  float stands() {
    vec4 at = vec4(placed(span.xy), placed(span.zw));
    vec2 most = max(vec2(0.0), min(at.zw, uBox.xy + uBox.zw) - max(at.xy, uBox.xy));
    vec2 size = max(at.zw - at.xy, vec2(0.001));
    return smoothstep(0.6, 0.95, most.x * most.y / (size.x * size.y)) * smoothstep(0.9, 0.995, uPlace.z) * smoothstep(0.6, 0.98, uSolid);
  }
#endif
`,ch=`
#ifdef RIDE
  uniform vec4 uBox;
  uniform vec4 uArea;
  uniform float uPad;
  uniform vec3 uUnder;
  uniform float uSolid;
  in vec2 vSeen;
  void seen() {
    vec2 at = vSeen - uBox.xy;
    if (at.x < 0.0 || at.y < 0.0 || at.x > uBox.z || at.y > uBox.w) discard;
  }
  vec3 pageAt(sampler2D map, vec2 at, float lod) {
    vec4 ink = lod < 0.0 ? texture(map, at) : textureLod(map, at, lod);
    return ink.rgb + (1.0 - ink.a) * uUnder;
  }
#else
  vec3 pageAt(sampler2D map, vec2 at, float lod) {
    return lod < 0.0 ? texture(map, at).rgb : textureLod(map, at, lod).rgb;
  }
#endif
`,aw=`
  uniform float uTime;
  uniform float uThings[${ih}];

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
`,Ra=`${cn}${hh}${oh}
  in vec3 position;
  in vec2 uv;
  in vec2 shade;
  in vec3 seed;
  uniform vec3 uTile;
  uniform float uShadow;
  out vec2 vUv;
  out vec2 vShade;
#ifndef RIDE
  out float vLean;
#endif
  out float vGlow;
  out float vUp;
  void main() {
    float up = rise(seed.x, seed.y);
    float over = hovered(seed.z);
    float z = position.z;
    vec2 p = position.xy;
#ifdef RIDE
    float k = stands();
    z = uBase + (z - uBase) * k;
    over *= k;
    p = placed(p);
#endif
    float h = z * up + min(z, 1.0) * over * HOVER;
    p += vec2(0.62, 0.2) * h * uShadow;
#ifdef RIDE
    h = mix(h, uBase * up + 0.25, uShadow);
    up *= k;
#else
    h = mix(h, 0.25, uShadow);
#endif
    vec3 now = acted(p, ACT);
    vAct = ACT;
    vNow = now.xy;
    vThere = now.z;
    if (acts(ACT)) h *= mix(actUp(now.z), 1.0, uShadow);
    vec3 at = bend(now.x, now.y - uScroll, h);
#ifdef RIDE
    vSeen = p;
    vUv = uv;
#else
    vUv = vec2(uv.x / uTile.x + 0.5, (uv.y - uTile.y) / uTile.z);
    vLean = leanAt(now.y - uScroll);
#endif
    vShade = shade;
    vGlow = over;
    vUp = clamp(up, 0.0, 1.0);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(at, 1.0);
#ifdef RIDE
    gl_Position.z -= 0.00005 * uShadow * gl_Position.w;
    // Down on the sheet it is only print, which the strip shows.
    if (k < 0.04) gl_Position = vec4(2.0, 2.0, 2.0, 1.0);
#endif
  }
`,Cn=`
  uniform vec2 uScreen;
  uniform float uOpen;
  // The near edge falls into the dark, as the floor of a stage does.
  float falloff() {
    float y = gl_FragCoord.y / uScreen.y;
    return mix(1.0, smoothstep(-0.05, 0.17, y) * mix(1.0, 0.78, smoothstep(0.72, 1.05, y)), uOpen);
  }
`,lp=`
  // Light from above and behind: it pools where the sheet turns up towards it.
  vec3 lit(vec3 page, float lean, float pale) {
    float light = exp(-pow((lean - 0.52) / 0.36, 2.0));
    vec3 there = page + vec3(0.026, 0.026, 0.031) + vec3(0.048, 0.049, 0.056) * light;
    return mix(page, mix(there, page * (0.9 + 0.09 * light), pale), uOpen);
  }
`,Ca=`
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
  ${Cn}${lp}${ch}${gr}${lh}
#ifndef RIDE
  uniform vec3 uTile;
  in float vLean;
#endif
  void main() {
    cutOff(vNow, vAct);
#ifdef RIDE
    seen();
    vec2 at = (vUv - uArea.xy + uPad) / (uArea.zw + uPad * 2.0);
#else
    vec2 at = vUv;
#endif
    if (uShadow > 0.5) {
      color = vec4(0.0, 0.0, 0.0, uDark * vUp * uOpen * vThere);
      return;
    }
    // A wall takes the colour of the piece's own edge, never quite black, so its form still reads.
    float wall = 1.0 - step(0.999, vShade.x);
    vec3 page = mix(pageAt(uMap, at, -1.0), pageAt(uMap, at, 4.0), wall);
    if (uMix < 1.0) page = mix(pageAt(uWas, at, -1.0), page, uMix);
#ifndef RIDE
    if (uCleaned > 0.5 && hole(vec2((at.x - 0.5) * uTile.x, at.y * uTile.z + uTile.y), vAct)) page = texture(uClean, at).rgb;
#endif
    float pale = smoothstep(0.35, 0.75, dot(page, vec3(0.3, 0.59, 0.11)));
    vec3 top = page + mix(0.045, 0.0, pale) * vUp * uOpen;
    vec3 side = max(page, vec3(0.13)) * mix(vShade.x, 0.42 + 0.62 * vShade.x, pale) + 0.02;
    vec3 c = mix(top, side, wall) * (1.0 + mix(0.16, 0.05, pale) * vGlow);
#ifndef RIDE
    if (vThere < 1.0) {
      if (vThere < 0.004) discard;
      // What it comes up from is the sheet as it is under it now.
      vec3 bare = texture(uClean, clamp(vec2(vNow.x / uTile.x + 0.5, (vNow.y - uTile.y) / uTile.z), 0.0, 1.0)).rgb;
      c = mix(lit(bare, vLean, smoothstep(0.35, 0.65, dot(bare, vec3(0.3, 0.59, 0.11)))), c, vThere);
    }
#endif
    color = vec4(c * falloff(), 1.0);
  }
`,uh=`${cn}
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
`,dh=`
  precision highp float;
  uniform sampler2D uMap;
  uniform sampler2D uWas;
  uniform float uMix;
  uniform float uMapped;
  uniform float uGutter;
  uniform float uWide;
  uniform vec3 uGround;
  in vec2 vPage;
  in vec2 vUv;
  in float vLean;
  out vec4 color;
  ${Cn}${lp}${gr}
  float hair(float at, float width) {
    float w = max(fwidth(at), 0.0001);
    return clamp((width * 0.5 - abs(at)) / w + 0.5, 0.0, 1.0) * min(1.0, 1.0 / w);
  }
  void main() {
    float side = abs(vPage.x);
    // Growing wider for another page, it unrolls to either side.
    if (side > uWide + uGutter + 0.5) discard;
    float inside = step(side, uHalf);
    // Beyond the column the page's own edge runs on, whatever colour it is there.
    vec3 page = mix(uGround, texture(uMap, vUv).rgb, uMapped);
    if (uMix < 1.0) page = mix(texture(uWas, vUv).rgb, page, uMix);
    if (uCleaned > 0.5 && hole(vPage, -1.0)) page = texture(uClean, vUv).rgb;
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
    color = vec4(lit(page, vLean, pale) * falloff(), 1.0);
  }
`,hp=`${cn}${hh}${oh}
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
    float on = slab.x;
    vec2 p = position.xy;
#ifdef RIDE
    float k = stands();
    on = uBase + (on - uBase) * k;
    lift *= k;
    over *= k;
    p = placed(p);
#endif
    float h = (on + lift * part) * up + (on > 0.0 ? 1.0 : part) * over * HOVER;
    if (slab.y < 0.0) {
      // That of a low one falls further off as it is lifted, and softens.
      p += slab.y < -1.5 ? vec2(0.4, 0.7) * (lift * up + over * HOVER) : vec2(0.62, 0.2) * lift * up;
      h += 0.25;
    }
    vUv = uv;
#ifdef RIDE
    vSeen = p;
    vPrint = position.xy;
#else
    vPrint = vec2(p.x / uTile.x + 0.5, (p.y - uTile.y) / uTile.z);
#endif
    vLayer = slab.y;
    vUp = clamp(up, 0.0, 1.0);
#ifdef RIDE
    if (slab.y < 1.0) vUp *= k;
#endif
    vGlow = over;
    vec3 now = acted(p, ACT);
    vAct = ACT;
    vNow = now.xy;
    vThere = now.z;
    if (acts(ACT)) h *= actUp(now.z);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(bend(now.x, now.y - uScroll, h), 1.0);
    gl_Position.z -= 0.00006 * gl_Position.w;
  }
`,cp=`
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
  ${Cn}${ch}${gr}${lh}
  void main() {
    cutOff(vNow, vAct);
#ifdef RIDE
    seen();
    vec2 print = (vPrint - uArea.xy + uPad) / (uArea.zw + uPad * 2.0);
#else
    vec2 print = vPrint;
#endif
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
      color = vec4(0.0, 0.0, 0.0, soft * uDark * (vLayer < -1.5 ? 0.8 : 1.1) * there * uOpen * vThere);
      return;
    }
    vec3 ground = pageAt(uMap, print, 6.0) * ink.a;
    vec3 wall = (ink.rgb * 0.36 + ground * 0.34) * (0.72 + 0.4 * vLayer) + 0.03 * ink.a;
    // Dark letters on a light page have light sides, or the two would run into one another.
    float light = dot(ground, vec3(0.333)) - dot(ink.rgb, vec3(0.333));
    wall = mix(wall, mix(ink.rgb, ground, 0.6 - 0.12 * vLayer), smoothstep(0.2, 0.45, light / max(ink.a, 0.01)));
    vec3 c = mix(wall, ink.rgb, step(0.99, vLayer)) * (1.0 + 0.12 * vGlow);
    color = vec4(c * falloff(), ink.a) * there * vThere;
#ifdef RIDE
    color *= uSolid;
#endif
  }
`,up=`${cn}${aw}${hh}${oh}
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
    float z = position.z;
    vec2 p = position.xy;
    vAlpha = alpha * smoothstep(0.0, 0.35, up) * (1.0 + over);
#ifdef RIDE
    float k = stands();
    z = uBase + (z - uBase) * k;
    over *= k;
    p = placed(p);
    vSeen = p;
    vAlpha *= k;
#endif
    float h = (z + ride(spin)) * up + min(z, 1.0) * over * HOVER + 0.4;
    if (spin.w != 0.0 && spin.w < 500000.0) {
      p = turned(p - spin.xy, turnOf(spin));
      // The far side falls back, which is what gives a bundle of lines its form.
      vAlpha *= mix(0.22, 1.15, smoothstep(-1.0, 0.9, p.y / abs(spin.w)));
      p += spin.xy;
    }
    vec3 now = acted(p, ACT);
    vAct = ACT;
    vNow = now.xy;
    vThere = now.z;
    if (acts(ACT)) h *= actUp(now.z);
    vAlpha *= now.z;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(bend(now.x, now.y - uScroll, h), 1.0);
    vFloor = step(seed.x, -9000.0);
    vAlpha *= there;
    gl_Position.z -= 0.00004 * gl_Position.w;
  }
`,dp=`
  precision highp float;
  uniform float uClear;
  in float vAlpha;
  in float vFloor;
  out vec4 color;
  ${Cn}${ch}${gr}${lh}
  void main() {
    cutOff(vNow, vAct);
#ifdef RIDE
    seen();
#endif
    float list = (1.0 - smoothstep(uClear * 0.95, uClear * 1.35, gl_FragCoord.x)) * step(1.0, uClear);
    float band = 1.0 - smoothstep(0.2, 0.34, abs(gl_FragCoord.y / uScreen.y - 0.5));
    color = vec4(vec3(1.0), vAlpha * falloff() * smoothstep(0.1, 0.6, uOpen) * (1.0 - list * band * vFloor));
  }
`,La=12,ow=26,lw=`${cn}
  in vec3 position;
  uniform float uTrack;
  out vec2 vAt;
  void main() {
    vAt = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(bend(uTrack + position.x, position.y - uScroll, 0.6), 1.0);
    gl_Position.z -= 0.00006 * gl_Position.w;
  }
`,hw=`
  precision highp float;
  uniform vec2 uScreen;
  uniform float uOpen;
  uniform float uDone;
  uniform vec3 uDot;
  uniform float uLength;
  uniform float uStops[${La}];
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
    for (int i = 0; i < ${La}; i++) {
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
`,pp=`${cn}
  in vec3 position;
  uniform vec4 uBox;
  /** Height of what it lies on, that piece's middle and delay, and the link it answers to. */
  uniform vec4 uStand;
  uniform float uNear;
  uniform float uActOf;
  out vec2 vNow;
  out float vThere;
  out vec2 vPage;
  out vec2 vIn;
  out float vLean;
  void main() {
    vec3 now = acted(position.xy, uActOf);
    vNow = now.xy;
    vThere = now.z;
    float s = now.y - uScroll;
    float h = uStand.x > 0.0 ? uStand.x * rise(uStand.y, uStand.z) + hovered(uStand.w) * HOVER : 0.0;
    vPage = position.xy;
    vIn = (position.xy - uBox.xy) / uBox.zw;
    vLean = leanAt(s);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(bend(now.x, s, h * (acts(uActOf) ? actUp(now.z) : 1.0)), 1.0);
    gl_Position.z -= uNear * gl_Position.w;
  }
`,fp=`
  precision highp float;
  uniform sampler2D uMap;
  uniform sampler2D uFade;
  uniform float uFaded;
  uniform vec4 uArea;
  uniform vec4 uStand;
  uniform vec4 uPlace;
  uniform vec2 uOrigin;
  uniform float uAlpha;
  uniform float uPad;
  in vec2 vPage;
  in vec2 vIn;
  in float vLean;
  in vec2 vNow;
  in float vThere;
  uniform float uActOf;
  out vec4 color;
  ${Cn}${gr}
  void main() {
    cutOff(vNow, uActOf);
    vec2 at = (vPage - uPlace.xy - uOrigin) / uPlace.zw + uOrigin - uArea.xy;
    vec4 ink = texture(uMap, (at + uPad) / (uArea.zw + uPad * 2.0));
    if (at.x < 0.0 || at.y < 0.0 || at.x >= uArea.z || at.y >= uArea.w || ink.a < 0.003) discard;
    if (uFaded > 0.5) ink *= texture(uFade, vIn).a;
    ink *= uAlpha * vThere;
    // Lit as what it lies on is.
    vec3 page = ink.rgb / max(ink.a, 0.004);
    float pale = smoothstep(0.35, 0.65, dot(page, vec3(0.3, 0.59, 0.11)));
    float light = exp(-pow((vLean - 0.52) / 0.36, 2.0));
    vec3 lit = page + vec3(0.026, 0.026, 0.031) + vec3(0.048, 0.049, 0.056) * light;
    vec3 flat_ = mix(lit, page * (0.9 + 0.09 * light), pale);
    page = mix(page, uStand.x > 0.0 ? page + 0.045 * (1.0 - pale) : flat_, uOpen);
    color = vec4(page * falloff() * ink.a, ink.a);
  }
`,cw=`${cn}
  in vec3 position;
  uniform vec3 uTile;
  uniform float uActOf;
  uniform vec4 uStand;
  out vec2 vPage;
  out vec2 vUv;
  out vec2 vNow;
  out float vThere;
  out float vLean;
  void main() {
    vec3 now = acted(position.xy, uActOf);
    vPage = position.xy;
    vNow = now.xy;
    vThere = now.z;
    vUv = vec2(position.x / uTile.x + 0.5, (position.y - uTile.y) / uTile.z);
    float s = now.y - uScroll;
    float h = uStand.x > 0.0 ? uStand.x * rise(uStand.y, uStand.z) + hovered(uStand.w) * HOVER : 0.0;
    vLean = leanAt(s);
    gl_Position = projectionMatrix * modelViewMatrix * vec4(bend(now.x, s, h), 1.0);
    gl_Position.z -= 0.00002 * gl_Position.w;
  }
`,uw=`
  precision highp float;
  uniform sampler2D uMap;
  uniform vec4 uStand;
  uniform float uActOf;
  in vec2 vPage;
  in vec2 vUv;
  in vec2 vNow;
  in float vThere;
  in float vLean;
  out vec4 color;
  ${Cn}${gr}
  void main() {
    if (vThere < 0.004) discard;
    cutOff(vNow, uActOf);
    if (hole(vPage, uActOf)) discard;
    vec3 page = texture(uMap, vUv).rgb;
    // Only what it adds to the ground it lies on goes along.
    vec3 off = abs(page - texture(uClean, vUv).rgb);
    float a = smoothstep(0.0, 0.012, max(off.r, max(off.g, off.b))) * vThere;
    if (a < 0.003) discard;
    float pale = smoothstep(0.35, 0.65, dot(page, vec3(0.3, 0.59, 0.11)));
    float light = exp(-pow((vLean - 0.52) / 0.36, 2.0));
    vec3 lit = page + vec3(0.026, 0.026, 0.031) + vec3(0.048, 0.049, 0.056) * light;
    page = mix(page, uStand.x > 0.0 ? page + 0.045 * (1.0 - pale) : mix(lit, page * (0.9 + 0.09 * light), pale), uOpen);
    color = vec4(page * falloff() * a, a);
  }
`,dw=`${cn}
  in vec3 position;
  out vec2 vAt;
  void main() {
    vAt = position.xy;
    gl_Position = projectionMatrix * modelViewMatrix * vec4(bend(position.x, position.y - uScroll, 0.0), 1.0);
    gl_Position.z -= 0.00005 * gl_Position.w;
  }
`,pw=`
  precision highp float;
  precision highp int;
  /** Seconds since the sheet came up. */
  uniform float uSince;
  uniform float uTime;
  uniform float uPitch;
  uniform vec3 uDot;
  uniform float uHalf;
  uniform float uWide;
  uniform float uTop;
  uniform float uEnd;
  /** The mouse on the sheet, and how much it is there. */
  uniform vec3 uTouch;
  in vec2 vAt;
  out vec4 color;
  ${Cn}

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
    if (front < 0.0 || abs(mid.x) > min(uHalf, uWide) - uPitch * 0.4) discard;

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
`,vr=Math.PI*2,Ln=(n,e)=>Array.from({length:n},(t,i)=>e(i));class fw{constructor(e,t){this.lines=e,this.size=t}lines;size;labels=[];at=[0,0,0];mirror=1;place(e,t,i,r=0){this.at=[e,t,0],this.mirror=i,this.lines.thing(t,r),this.still()}turning(e,t){this.lines.spin=[this.at[0],this.at[1],e*this.mirror,t*this.size]}swaying(e,t){this.lines.spin=[this.at[0],this.at[1],e*this.mirror,-t*this.size]}still(){this.lines.spin=[0,0,0,0]}to([e,t,i]){const r=this.size;return[this.at[0]+e*r*this.mirror,this.at[1]+t*r,i*r]}line(e,t,i=.5){this.lines.segment(this.to(e),this.to(t),i)}poly(e,t=!0,i=.5){this.lines.path(e.map(r=>this.to(r)),t,i)}box(e,t,i,r,s,a,o=.5){const l=c=>[[e-r/2,t-s/2,c],[e+r/2,t-s/2,c],[e+r/2,t+s/2,c],[e-r/2,t+s/2,c]],[h,u]=[l(i),l(i+a)];this.poly(h,!0,o*.7),this.poly(u,!0,o),h.forEach((c,d)=>this.line(c,u[d],o))}circle(e,t,i,r,s=28,a=.5){this.poly(Array.from({length:s},(o,l)=>[e+Math.cos(l/s*6.28318)*r,t+Math.sin(l/s*6.28318)*r,i]),!0,a)}disc(e,t,i,r,s=28,a=.5){this.poly(Array.from({length:s},(o,l)=>[e+Math.cos(l/s*6.28318)*r,t,i+Math.sin(l/s*6.28318)*r]),!0,a)}label(e,t,i,r,s=0){const[a,o,l]=this.to([t,i,r]);this.labels.push({text:e,x:a,y:o,h:l,align:s*this.mirror,thing:-10-this.lines.seed[2]})}measure(e,t,i,r,s){this.still(),this.line([t,i,r],[t,i,s],.35);for(const a of[r,s])this.line([t-4,i,a],[t+4,i,a],.35);this.label(e,t+8,i,(r+s)/2,1)}}function mw(n,e,t=5){return n.flatMap(([i,r],s)=>{const[a,o]=n[(s+n.length-1)%n.length],[l,h]=n[(s+1)%n.length],u=Math.hypot(a-i,o-r),c=Math.hypot(l-i,h-r),d=Math.min(e,u/2)/u,p=Math.min(e,c/2)/c;return Ln(t+1,f=>{const v=f/t,m=1-v;return[i+(a-i)*d*m*m+(l-i)*p*v*v,r+(o-r)*d*m*m+(h-r)*p*v*v]})})}const gw=(n,e)=>Ln(n,t=>[Math.cos((t+.5)/n*vr)*e,Math.sin((t+.5)/n*vr)*e]);function mp(n){const e=(i,r,s)=>{for(let a=0;a<r;a++){const o=a/r*6.28318+.3;n.disc(Math.cos(o)*i,0,74+Math.sin(o)*i,s,18,.55)}};n.disc(0,0,74,12,20,.8),e(24,6,12),e(47,12,12),n.disc(0,0,74,64,48,.4);const t=i=>Array.from({length:16},(r,s)=>{const a=-.9+s/15*1.8;return[Math.cos(a)*i,0,74+Math.sin(a)*i]});n.poly([...t(76),...t(84).reverse()],!0,.55),n.line([0,0,0],[0,0,10],.5),n.circle(0,0,0,26,24,.4)}function gp(n){for(let e=0;e<12;e++)for(let t=0;t<3;t++){const i=-82+e*15;e<7||e===7&&t<2?n.box(i,0,22+t*15,12,12,12,.6):n.poly([[i-6,6,22+t*15],[i+6,6,22+t*15],[i+6,6,34+t*15],[i-6,6,34+t*15]],!0,.22)}n.box(0,0,0,200,40,6,.45),n.line([-90,6,82],[17,6,82],.4);for(const e of[-90,17])n.line([e,6,78],[e,6,86],.4)}function vp(n){n.turning(.12,78);for(let e=0;e<6;e++){const t=e*.13,[i,r]=[Math.cos(t),Math.sin(t)],s=76-e*5;for(let a=0;a<6;a++){const o=mw(gw(4,s*(1-a*.15)),24*(1-a*.12),7);n.poly(o.map(([l,h])=>[l*i-h*r,l*r+h*i,10+e*27]),!0,a?.34-a*.035:.9)}}}function xp(n,e,t){for(let i=0;i<4;i++)n.circle(e,t,i*24,30,32,i===3?.75:.45);for(let i=0;i<12;i++){const r=i/12*6.28318;n.line([e+Math.cos(r)*30,t+Math.sin(r)*30,0],[e+Math.cos(r)*30,t+Math.sin(r)*30,72],.22)}}function yp(n){n.turning(.1,72);const e=210;for(let t=0;t<e;t++){const i=1-(t+.5)/e*1.72,r=Math.sqrt(1-i*i),s=t*2.39996,a=[Math.cos(s)*r,Math.sin(s)*r,i],o=h=>[a[0]*h,a[1]*h,98+a[2]*h],l=62+7*Math.sin(t*1.7);n.line(o(30),o(l),.2),n.line(o(l),o(l+3.5),1)}n.poly(Ln(30,t=>[Math.sin(t/29*2.4)*5*(t/29),0,84*(1-t/29)]),!1,.6)}function vw(n,e,t,i){n.seed=[-9999,0,-1];const r=-1400,s=e.height+1400;for(const a of[-1,1]){for(let o=0;o<=e.height;o+=50){const l=o%500===0?13:o%100===0?7:4;n.segment([a*(t+5),o,0],[a*(t+5+l),o,0],o%500===0?.7:.3)}(i?[90,230]:[360,620,980,1500]).forEach((o,l)=>{let h=r+l*170;for(;h<s;){const u=520+(h*7+l*131)%460;n.segment([a*(t+o),h,0],[a*(t+o),Math.min(s,h+u),0],.15-l*.025),h+=u+180+h*3%160}});for(let o=r;o<s;o+=100)n.segment([a*(t+34),o,0],[a*(t+(i?400:2200)),o,0],o%500===0?.085:.04)}}function _p(n){n.turning(.16,74);for(let e=0;e<13;e++){const t=e/13*Math.PI;n.poly(Ln(56,i=>{const r=i/56*vr;return[Math.cos(r)*70,Math.sin(r)*70*Math.cos(t),82+Math.sin(r)*70*Math.sin(t)]}),!0,e%4?.28:.8)}}function wp(n){n.swaying(.35,80);for(let e=0;e<16;e++){const t=(e/15-.5)*92;n.poly(Ln(46,i=>{const r=(i/45-.5)*150,s=Math.exp(-((r/40)**2))*(46+30*Math.sin(r/9+e*.7)*Math.sin(e*.45+1))+4*Math.sin(r/7+e);return[r,t,12+Math.max(0,s)]}),!1,e===15?.95:.3+.02*e)}}function xw(n,e,t){const i="http://www.w3.org/2000/svg";let r=[];const s=document.createElementNS(i,"svg");if(s.style.cssText="position:fixed;width:0;height:0;visibility:hidden",/^\s*[Mm][\d\s.,-]/.test(e)){const f=document.createElementNS(i,"path");f.setAttribute("d",e),s.append(f),document.body.append(s),r=[f]}else{const f=t.querySelector(e);r=[...(f?.closest("svg")??f?.querySelector("svg"))?.querySelectorAll("path,rect,circle,ellipse,polygon,polyline")??[]].filter(v=>!v.closest("defs,clipPath,mask"))}const a=[];for(const f of r.slice(0,24)){const v=f.getTotalLength();if(!v)continue;const m=Math.min(260,Math.max(24,Math.round(v/2))),g=v/m;let w=[];for(let S=0;S<=m;S++){const y=f.getPointAtLength(S*g),_=w[w.length-1];_&&Math.hypot(y.x-_[0],y.y-_[1])>g*1.6&&(a.push(w),w=[]),w.push([y.x,y.y])}a.push(w)}s.remove();const o=a.flat();if(!o.length)return;const[l,h]=[Math.min(...o.map(f=>f[0])),Math.max(...o.map(f=>f[0]))],[u,c]=[Math.min(...o.map(f=>f[1])),Math.max(...o.map(f=>f[1]))],d=112/Math.max(h-l,c-u,.001);n.swaying(.5,66);const p=11;for(let f=0;f<p;f++){const v=(f/(p-1)-.5)*40,m=f===0||f===p-1?.85:.26;for(const g of a)g.length>2&&n.poly(g.map(([w,S])=>[(w-(l+h)/2)*d,v,(c-S)*d+14]),!0,m)}}function Mp(n){n.turning(.3,40);const e=72,t=(i,r)=>{const s=i/e*vr*1.6+r*Math.PI;return[Math.cos(s)*34,Math.sin(s)*34,8+i/e*158]};for(const i of[0,1])n.poly(Ln(e+1,r=>t(r,i)),!1,.9);for(let i=2;i<e;i+=4)n.line(t(i,0),t(i,1),.3)}function bp(n){n.turning(.14,74);for(let e=0;e<7;e++){const t=e/7*vr;n.poly(Ln(150,i=>{const r=i/150*vr,s=46+18*Math.cos(3*r)+7*Math.cos(t);return[Math.cos(2*r)*s,Math.sin(2*r)*s,62+30*Math.sin(3*r)+7*Math.sin(t)]}),!0,e?.3:.9)}}const Sp=n=>{xp(n,-30,0),xp(n,44,-26)},yw={layers:vp,burst:yp,blossom:mp,pixels:gp,rings:_p,wave:wp,drums:Sp,helix:Mp,knot:bp};function _w(n,e,t,i){const r=e.width/2+e.gutter,s=r+(t?74:190);n.spin=[0,0,0,0],vw(n,e,r,t);const a=new fw(n,t?.62:1.12);if(i)return i.slice(0,24).forEach(({shape:u,at:c,side:d,from:p},f)=>{const v=e.find(c);if(!v)return void e.remarks.push(`shape "${u}": nothing matches ${c}`);const m=d==="left"||!d&&f%2===0?-1:1;a.place(m*s,v.y+Math.min(v.h/2,260),m,m>0?.3:0),u==="logo"?xw(a,p??"header svg",document):yw[u]?.(a)}),a.labels;const o=[vp,mp,_p,Sp,bp],l=[yp,wp,Mp,gp],h=(u,c,d,p)=>{const f=e.height-160-d,v=Math.min(u.length,Math.floor(f/p)+1),m=Math.max(p,f/Math.max(1,u.length-.5));for(let g=0;g<v;g++){let w=d+g*m;for(;e.notes.some(S=>S.side===c&&w>S.y-90&&w<S.y+210)&&w<e.height;)w+=30;if(g&&w>e.height-100)break;a.place(c*s,w,c,c>0?.3:0),u[g](a)}};return h(o,1,460,t?900:720),h(l,-1,900,t?1100:860),a.labels}const Ep=1500,ww=800,Gi=6,Pn=2,Tp=2,Mw=4,bw=60,Sw=40,Ew=22e5,Tw=2.5,Aw=9e6;let Ap=0;const Rp=new WeakMap,Jr=n=>Rp.get(n)??(Rp.set(n,++Ap),Ap),Rw=n=>!!n.blend||!!n.group,ph=n=>Gr(n)?{...n,blend:"",group:void 0}:n;class Cw{constructor(e,t,i,r){this.renderer=e,this.pictures=t,this.view=i,this.quiet=r,this.films=new df(t)}renderer;pictures;view;quiet;all=[];films;density=Pn;gutter=0;pick(e){const t=new Map;if(this.quiet)return t;const{width:i,height:r}=this.view();for(const s of Ri(e.ops.filter(a=>!a.mover?.again)))t.size>=Sw||s.w*s.h>i*r*1.5||!this.films.moves(s)||s.live&&!on(s.live)||t.set(s,{bare:!this.films.solid(s)});return t}build(e,t,i,r,s){const a=new Map(this.all.map(d=>[d.key,d]));this.all=[];const o=e.width/2;this.gutter=e.scene?0:e.gutter;const l=new Set(e.solids),h=new Set(e.cuts.map(d=>d.op)),u=new Map;e.ops.forEach((d,p)=>d.element&&!u.has(d.element)&&u.set(d.element,p));const c=d=>u.get(d)??1/0;e.ops.forEach((d,p)=>{const{mover:f}=d,v=(x,A,P=E=>!Rw(E))=>e.ops.slice(p+1).filter(E=>!E.mover&&!r.has(E)&&P(E)&&E.alpha>.02&&!h.has(E)&&rn(E,x)&&!e.solids.some(L=>L!==A&&L.top>(A?.top??0)&&E.x>=L.x-1&&E.y>=L.y-1&&E.x+E.w<=L.x+L.w+1&&E.y+E.h<=L.y+L.h+1));if(!f){if(!r.has(d))return;const x=pr(d),A=s.get(d)??e.solids.reduce((D,N)=>N.top>(D?.top??0)&&fh(N,x)?N:D,null),P=this.film(a,d,null,A,t,o,e.width),E=P?v(P,A):[];E.length&&this.add(a,null,A,P,E,void 0,t,o,i);const L=P?v(P,A,Gr).map(ph):[];L.length&&this.add(a,null,A,P,L,void 0,t,o,i,null,null,!0);return}let m=f.on;for(;m&&!l.has(m);)m=m.on;if(!f.ride&&!m&&f.box.w*f.box.h<e.width*1600){const x=Id(f.box,e.solids,A=>c(A.element)<p,1);x&&(m={...x,top:x.top+.6,link:-1})}const g=Math.max(0,f.box.x),w={...f.box,x:g,w:Math.min(e.width,f.box.x+f.box.w)-g};if(w.w<Tp||w.h<Tp)return;const{ride:S}=f;S&&(S.cuts=S.cuts.filter(x=>!r.has(x.op)));const y=new Set(S?.cuts.filter(x=>x.op.kind==="text").map(x=>x.op)),_=!!f.again&&Gr(d);if(this.add(a,f,m,w,(_?f.ops.map(ph):f.ops).filter(x=>!r.get(x)?.bare&&!y.has(x)),f.masks,t,o,i,f,null,_),f.ops.forEach((x,A)=>{if(!r.has(x))return;const P=S?.solids.reduce((L,D)=>D.top>(L?.top??0)&&fh(D,pr(x))?D:L,null)??null,E=this.film(a,x,f,P??m,t,o,e.width,P)?f.ops.slice(A+1).filter(L=>!r.has(L)&&!y.has(L)&&L.alpha>.02&&rn(L,x)):[];E.length&&this.add(a,null,P??m,w,E,f.masks,t,o,i,f,P)}),S&&e.ops.slice(p+1).some(x=>x.mover?.ride?.window===S.window))return;const T=v(w,m),M=S?e.ops.reduce((x,{mover:A})=>(A?.ride?.window===S.window?A.ride.solids:[]).reduce((P,E)=>E.top>(P?.top??0)?E:P,x),null):null;T.length&&this.add(a,null,M?{...M,link:-1}:m,w,T,void 0,t,o,i)});for(const d of a.values())this.drop(d);return this.all.flatMap(d=>d.chunks.flatMap(p=>[p.mesh,...p.up]))}add(e,t,i,r,s,a,o,l,h,u=t,c=null,d=!1){if(!s.length)return;const p=t?.again,f=u&&!p?{x:Math.min(...s.map(A=>A.x)),y:Math.min(...s.map(A=>A.y)),r:Math.max(...s.map(A=>A.x+A.w)),b:Math.max(...s.map(A=>A.y+A.h))}:{x:r.x,y:r.y,r:r.x+r.w,b:r.y+r.h};u&&!p&&([f.r,f.b]=[Math.min(f.r,f.x+14e3),Math.min(f.b,f.y+6e3)]);const v=t?.ride,m=`${v?`rides ${Jr(u.element)} ${v.solids.length} ${v.cuts.length}`:t?"on":u?`along ${Jr(u.element)}`:d?"turned":"over"} ${Object.values(r)} ${JSON.stringify(a??0)} ${p?`part ${Jr(t.element)}`:h(s)}`,g=e.get(m);e.delete(m);const w={key:m,mover:t,rides:u,film:null,foot:c,box:r,ops:s,inverted:d,chunks:[],fade:g?.fade??null,stale:g?.stale??!1,next:g?.next??0,news:g?.news??0,live:g?.live};g&&(g.live=null),g&&(g.fade=null),!w.fade&&a?.length&&(w.fade=this.fade(r,a));const S={...o,uBox:{value:new st(r.x-l,r.y,r.w,r.h)},uStand:{value:new st(i?.top??0,i?.cy??0,i?.delay??0,i?i.link:-1)},...Cp(u,l),uFade:{value:w.fade},uFaded:{value:w.fade?1:0},uActOf:{value:-1},uNear:{value:t?p?12e-5:3e-5:4e-5}},[y,_]=p?[1,1]:[Math.max(1,Math.ceil((f.r-f.x)/Ep)),Math.max(1,Math.ceil((f.b-f.y)/Ep))],[T,M]=[(f.r-f.x)/y,(f.b-f.y)/_],x=v?Lw(v.slides,f):Array.from({length:_*y},(A,P)=>({x:f.x+P%y*T,y:f.y+Math.floor(P/y)*M,w:T,h:M}));for(const[A,P]of x.entries()){const E=v?`${Object.values(P)} ${this.density} ${h(s.filter(Y=>rn(Y,Pa(P))))} ${h(v.cuts.map(Y=>Y.op).filter(Y=>rn(Y,P)))}`:"",L=g?.chunks[A]??(v?[...e.values()].flatMap(Y=>Y.rides?.ride?.window===v.window?Y.chunks:[]).find(Y=>Y.key===E&&Y.map):void 0),D=L?.map??null,N=L?.cuts??null;L&&(L.map=L.cuts=null);const O=new Jn({glslVersion:xn,vertexShader:pp,fragmentShader:fp,side:Ft,transparent:!0,depthWrite:!1,blending:On,blendEquation:hi,blendSrc:Zt,blendDst:Jt,blendSrcAlpha:Zt,blendDstAlpha:Jt,...d?{blendSrc:sc,blendDst:nc,blendSrcAlpha:ic,blendDstAlpha:Zt}:{},uniforms:{...S,uMap:{value:D},uArea:{value:new st(P.x-l,P.y,P.w,P.h)},uPad:{value:Gi}}}),F=new zt(Pp(r,l),O);F.frustumCulled=!1,F.renderOrder=3.5+Math.min(.4,this.all.length*.002);const B={key:E,area:P,map:D,mesh:F,up:[],packed:null,cuts:N};v&&this.raise(B,t,l,x),w.chunks.push(B)}this.all.push(w)}film(e,t,i,r,s,a,o,l=null){const h=(T,M)=>{const[x,A]=[Math.max(T.x,M.x),Math.max(T.y,M.y)];return{x,y:A,w:Math.min(T.x+T.w,M.x+M.w)-x,h:Math.min(T.y+T.h,M.y+M.h)-A}},u=t.turn?{x:t.x-t.w/4,y:t.y-t.h/4,w:t.w*1.5,h:t.h*1.5}:t.clips.filter(T=>!T.turn).reduce(h,{x:t.x,y:t.y,w:t.w,h:t.h}),c=h(i?i.box:u,i?{x:0,y:-1e6,w:o,h:2e6}:{x:-this.gutter,y:-1e6,w:o+this.gutter*2,h:2e6});if(u.w<8||u.h<8||c.w<8||c.h<8)return null;const d=`plays ${t.live?`film ${Jr(t.live)}`:t.src} ${i?Jr(i.element):""} ${Object.values(u)} ${Object.values(c)} ${JSON.stringify([t.r,t.clips,t.masks??0,t.fit,t.filter,t.alpha,t.turn])} ${r?r.top:0}`,p=e.get(d);e.delete(d);const f=p?.film??{op:t,next:0,rest:0,time:-1,ready:!1,cost:0,paint:()=>{}};f.op=t;const v=i?.masks,m={key:d,mover:null,rides:i,film:f,foot:l,box:c,ops:[t],inverted:!1,chunks:[],fade:p?.fade??null,stale:!1,next:0,news:0};p&&(p.fade=null),!m.fade&&v?.length&&(m.fade=this.fade(c,v));const g=p?.chunks[0].map??null;p&&(p.chunks[0].map=null);const w=new Jn({glslVersion:xn,vertexShader:pp,fragmentShader:fp,side:Ft,transparent:!0,depthWrite:!1,blending:On,blendEquation:hi,blendSrc:Zt,blendDst:Jt,blendSrcAlpha:Zt,blendDstAlpha:Jt,uniforms:{...s,uBox:{value:new st(c.x-a,c.y,c.w,c.h)},uStand:{value:new st(r?.top??0,r?.cy??0,r?.delay??0,r?r.link:-1)},...Cp(i,a),uFade:{value:m.fade},uFaded:{value:m.fade?1:0},uActOf:{value:-1},uNear:{value:4e-5},uMap:{value:g},uArea:{value:new st(u.x-a,u.y,u.w,u.h)},uPad:{value:0}}}),S=new zt(Pp(c,a),w);S.frustumCulled=!1,S.renderOrder=3.5+Math.min(.4,this.all.length*.002);const y={key:"",area:u,map:g,mesh:S,up:[],packed:null,cuts:null};m.chunks.push(y);const _=Math.min(Pn,Math.max(1,this.films.fine(t)),Math.sqrt(Ew/(u.w*u.h)));return f.paint=T=>{const M=performance.now(),x=y.map?.image??Qr(u,_),A=xr(x,u);A.clearRect(u.x,u.y,u.w,u.h),an(A,T,_,this.pictures),y.map?y.map.needsUpdate=!0:w.uniforms.uMap.value=y.map=this.texture(x,!0),f.ready=!0;const P=performance.now()-M;f.cost=f.cost?f.cost*.7+P*.3:Math.min(P,6)},g||(f.paint(t),t.live?.tagName==="CANVAS"&&(f.ready=!1)),this.all.push(m),c}update(e,t,i){const r=[];let s=!i,a=!1;for(const h of this.all){const{box:u,mover:c,rides:d}=h,p=Math.max(0,e-u.y-u.h,u.y-t);if(p>500){if(p>4e3&&!h.film)for(const m of h.chunks)this.empty(m);for(const m of h.chunks)Lp(m,!1);continue}if(c?.again){if(this.lives(h))continue;i&&h.chunks[0].map?h.chunks[0].mesh.visible=!0:this.renew(h);continue}const f=d?.element.isConnected?aa(d):null,v=d?.ride?.slides[0]??{x:0,y:0};for(const m of h.chunks){const{area:g,mesh:w}=m,{uniforms:S}=w.material,y=S.uPlace.value;f&&(y.set(f.x,f.y,f.sx,f.sy),S.uAlpha.value=f.alpha,h.foot&&(S.uStand.value.x=pd(h.foot,d)));const _={x:v.x+(g.x-v.x)*y.z+y.x,y:v.y+(g.y-v.y)*y.w+y.y,w:g.w*y.z,h:g.h*y.w},T=S.uAlpha.value<.004,M=A=>!(T&&!A)&&_.x<u.x+u.w+A&&_.x+_.w>u.x-A&&_.y<u.y+u.h+A&&_.y+_.h>u.y-A;if(h.film){h.stale&&h.film.time<0&&h.film.paint(h.film.op),w.visible=!!m.map&&M(0),M(0)&&!p&&r.push(h.film);continue}const x=!m.map||h.stale;x&&M(400)&&(M(0)||!a)?(a=!0,this.paint(h,m)):x&&s&&d?.slides&&(s=!1,this.paint(h,m)),Lp(m,!!m.map&&M(0))}h.stale=!1}const o=performance.now(),l=i?r.filter(h=>h.ready&&h.cost<Tw):r;l.length&&this.films.update(l,o)}lives(e){const t=e.mover,[i]=e.chunks,{element:r}=t;if(!i.map||!r.isConnected||this.passing())return!!e.live&&!e.live.dead&&!!i.map;if(e.live&&(e.live.unsafe||e.live.burst)&&(e.live.dispose(),e.live=null),!e.live||e.live.dead){if(e.live?.dead||!Qs(r)||!(r instanceof HTMLElement))return qu(r)&&Xy(r),!1;if(By(r))return!1;const{ops:u,dx:c,dy:d}=t.again();if(Math.hypot(c,d)>.5||(e.live=Mh.of(r,u,this.pictures,Math.min(Pn,Math.sqrt(Aw/Math.max(1,r.offsetWidth*r.offsetHeight)))),!e.live))return!1;e.drawn=0;const p=u.filter(f=>f.element===r&&f.kind!=="text");if(e.under=void 0,p.length){const{box:f,at:v}={box:e.box,at:t.at},m=Pa(f),g=e.under=Qr(m,Math.min(Pn,4096/m.w,4096/m.h)),w=xr(g,m),S=t.again();w.translate(v.x-S.x,v.y-S.y),wa(w,p,Pn,this.pictures)}}const{live:s}=e;if(s.playing&&s.again(),i.mesh.visible=!0,!s.version||s.version===e.drawn)return!!s.version;e.drawn=s.version;const a=Pa(e.box),o=i.map.image,l=xr(o,a);l.clearRect(a.x,a.y,a.w,a.h),e.under&&l.drawImage(e.under,a.x,a.y,a.w,a.h);const h=r;return l.drawImage(s.canvas,t.at.x+h.clientLeft-s.room.x,t.at.y+h.clientTop-s.room.y,s.w,s.h),i.map.needsUpdate=!0,!0}renew(e){const t=e.mover,[i]=e.chunks;i.mesh.visible=!!i.map;const r=performance.now();if(r<e.next||!t.element.isConnected||i.map&&this.passing()||i.map&&(e.news>bw||!Yy(t.element)))return;if(!this.flips.has(t.element)){this.flips.add(t.element);const S=[...t.element.querySelectorAll("img")].filter(y=>y.complete&&y.currentSrc).slice(0,80);S.length>1&&this.pictures.load(S.map(y=>({kind:"image",src:y.currentSrc})),0,()=>{})}const s=t.again(),{x:a,y:o,dx:l,dy:h}=s,u=e.inverted?s.ops.map(ph):s.ops;if(u.some(S=>S.kind==="image"&&S.src&&!this.pictures.known(S.src))&&(e.news++,this.pictures.load(u,400,()=>{}).then(()=>id(t.element)),e.next=r+30,i.map))return id(t.element);const{at:c}=t,d=i.mesh.material.uniforms.uPlace.value;Math.hypot(l-d.x,h-d.y)>.3&&(d.set(l,h,1,1),e.away=Math.hypot(d.x,d.y)>6?r:0);const{box:p}=e,f={x:p.x-Gi,y:p.y-Gi,w:p.w+Gi*2,h:p.h+Gi*2},v=Math.min(Pn,4096/f.w,4096/f.h),m=i.map?.image??Qr(f,v),g=xr(m,f);g.clearRect(f.x,f.y,f.w,f.h),g.translate(c.x-a,c.y-o),wa(g,u,v,this.pictures),i.map?i.map.needsUpdate=!0:i.mesh.material.uniforms.uMap.value=i.map=this.texture(m,!0),i.mesh.visible=!0;const w=performance.now();e.next=Math.max(e.next,w+(w-r)*Mw-14)}livesIn(e){return this.all.some(({live:t,mover:i})=>!!t&&!t.dead&&e.contains(i.element))}passing=()=>!1;flips=new WeakSet;astray(e){const t=this.all.filter(({away:i})=>i&&e-i>450);for(const i of t)i.away=0;return t.length>0}assign(e){for(const{mover:t,rides:i,ops:r,chunks:s}of this.all){const a=e((t??i)?.element??r[0]?.element);for(const{mesh:o}of s)o.material.uniforms.uActOf.value=a}}late(e){for(const t of this.all)Ri(t.ops).some(i=>i.kind==="image"&&(i.src===e||i.live===e)||i.masks?.some(r=>r.src===e))&&(t.stale=!0)}paint(e,t){this.empty(t);const i=Pa(t.area),r=Math.min(e.rides?.slides?this.density:Pn,4096/i.w,4096/i.h),s=Qr(i,r),a=xr(s,i);if(wa(a,e.ops.filter(l=>rn(l,i)),r,this.pictures),t.map=this.texture(s),t.mesh.material.uniforms.uMap.value=t.map,!t.packed)return;const o=document.createElement("canvas");Xd(o,t.packed,this.density,this.pictures),t.cuts=this.texture(o);for(const{material:l}of t.up)l.uniforms.uCuts&&(l.uniforms.uCuts.value=t.cuts)}raise(e,t,i,r){const s=t.ride,{area:a,mesh:o,cuts:l}=e,h=g=>r.findIndex(w=>g.x+g.w/2<w.x+w.w&&g.y+g.h/2<w.y+w.h)===r.indexOf(a),u=s.solids.filter(h),c=s.cuts.filter(g=>h(g.op)),d=Pw(s.ground),p={...o.material.uniforms,uSolid:o.material.uniforms.uAlpha,uBase:{value:t.on?.top??0},uUnder:{value:d.color},uDark:{value:d.light>.5?.26:.5},uShadow:{value:0},uWas:{value:null},uMix:{value:1},uTile:{value:new st(1,0,1,0)},uCuts:{value:l}},f=g=>[g.x-i,g.y,g.x+g.w-i,g.y+g.h],v=g=>f(dd(g)),m=(g,w,S,y,_,T={},M={},x=!1)=>{w&&g.setAttribute("span",new mt(new Float32Array(w.flat()),4));const A=new Jn({glslVersion:xn,vertexShader:S,fragmentShader:y,uniforms:{...p,...M},defines:{RIDE:""},side:Ft,...T}),P=x?new tu(g,A):new zt(g,A);P.frustumCulled=!1,P.renderOrder=_,P.visible=!1,e.up.push(P)};if(u.length){const[g,w]=[new ip,new np],[S,y]=[[],[]];for(const _ of u){rp(g,w,_,i,_.link);const T=v(_);for(;S.length<g.position.length/3;)S.push(T);for(;y.length<w.position.length/3;)y.push(T)}m(g.geometry(),S,Ra,Ca,3.45),m(g.geometry(),S,Ra,Ca,3.95,{transparent:!0,depthWrite:!1,stencilWrite:!0,stencilFunc:Sc,stencilRef:0,stencilZPass:bc},{uShadow:{value:1}}),m(w.geometry(),y,up,dp,5,{transparent:!0,depthWrite:!1},{},!0)}if(c.length){e.packed=sp(c,Math.min(2e3,3600/this.density));const g=ap(e.packed,i,w=>w.on&&w.on.link>=0?w.on.link:w.link,w=>w.on?.ride?v(w.on):f(w.op));m(g,null,hp,cp,4,{transparent:!0,depthWrite:!1,blending:On,blendEquation:hi,blendSrc:Zt,blendDst:Jt,blendSrcAlpha:Zt,blendDstAlpha:Jt})}}fade(e,t){const i=Math.min(1,700/e.w,700/e.h),r=Qr(e,i),s={...e,kind:"fill",paint:"#fff",r:[0,0,0,0],clips:[],masks:t,alpha:1,turn:null,filter:"",blend:""};return an(xr(r,e),s,i,this.pictures),this.texture(r)}texture(e,t=!1){const i=new nu(e);return i.generateMipmaps=!0,i.minFilter=Ii,i.magFilter=Tt,i.anisotropy=Math.min(16,this.renderer.capabilities.getMaxAnisotropy()),i.flipY=!1,i.premultiplyAlpha=!0,this.renderer.initTexture(i),t||(e.width=e.height=0),i}empty(e){e.map?.dispose(),e.cuts?.dispose(),e.map=e.cuts=null}drop(e){e.live?.dispose(),e.fade?.dispose();for(const t of e.chunks){this.empty(t);for(const{geometry:i,material:r}of[t.mesh,...t.up])i.dispose(),r.dispose()}}dispose(){this.all.forEach(e=>this.drop(e)),this.all=[]}}function Cp(n,e){const t=n?.ride?.slides[0];return{uPlace:{value:new st(0,0,1,1)},uOrigin:{value:new Je(t?t.x-e:0,t?t.y:0)},uAlpha:{value:1}}}const Pa=({x:n,y:e,w:t,h:i})=>({x:n-Gi,y:e-Gi,w:t+Gi*2,h:i+Gi*2});function Lp({mesh:n,up:e},t){n.visible=t;for(const i of e)i.visible=t}const fh=(n,e)=>e.x>n.x-2&&e.y>n.y-2&&e.x+e.w<n.x+n.w+2&&e.y+e.h<n.y+n.h+2;function Lw(n,e){const t=e.b-e.y>e.r-e.x&&n.length>1&&Math.abs(n[1].x-n[0].x)<24,[i,r]=t?[e.y,e.b]:[e.x,e.r],s=n.map(o=>t?[o.y,o.y+o.h]:[o.x,o.x+o.w]).sort((o,l)=>o[0]-l[0]),a=[i];return s.forEach(([,o],l)=>{const h=s[l+1],u=a[a.length-1];h&&h[0]>=o-1&&h[1]-u>ww&&o<r&&a.push((o+h[0])/2)}),a.push(r),a.slice(1).map((o,l)=>t?{x:e.x,y:a[l],w:e.r-e.x,h:o-a[l]}:{x:a[l],y:e.y,w:o-a[l],h:e.b-e.y})}function Pw(n){const e=Object.assign(document.createElement("canvas"),{width:1,height:1}).getContext("2d");e.fillStyle=n,e.fillRect(0,0,1,1);const[t,i,r]=[...e.getImageData(0,0,1,1).data].map(s=>s/255);return{color:new tt().setRGB(t,i,r),light:t*.3+i*.59+r*.11}}function Qr(n,e){return Object.assign(document.createElement("canvas"),{width:Math.max(1,Math.round(n.w*e)),height:Math.max(1,Math.round(n.h*e))})}function xr(n,e){const t=n.getContext("2d");return sn(t),t.setTransform(n.width/e.w,0,0,n.height/e.h,0,0),t.translate(-e.x,-e.y),t}function Pp(n,e){const t=Math.max(1,Math.ceil(n.h/16)),[i,r]=[n.x-e,n.x+n.w-e],s=new Float32Array(t*18);for(let o=0;o<t;o++){const[l,h]=[n.y+n.h*o/t,n.y+n.h*(o+1)/t];s.set([i,l,0,i,h,0,r,h,0,i,l,0,r,h,0,r,l,0],o*18)}const a=new Ot;return a.setAttribute("position",new mt(s,3)),a}const mh=4,Dw=1450,Iw=1e3,Nw=85,Uw=170,Ow=7,gh=1600,vh=15,kw=520,Fw=260,xh={link:-1,solid:null},Bw=n=>n<.5?4*n*n*n:1-Math.pow(-2*n+2,3)/2,zw=n=>1-Math.pow(1-Math.pow(n,1.35),2.6);class Hw{constructor(e,t,i,r,s,a,o){this.canvas=e,this.settings=t,this.scroller=i,this.pages=r,this.pictures=s,this.reduced=a,this.acts=o,this.renderer=new Ny({canvas:e,antialias:!0,alpha:!0,stencil:!0,powerPreference:"high-performance"}),this.renderer.outputColorSpace=Ar,this.renderer.setClearColor(0,0),this.scene.add(this.root),this.strips=new Cw(this.renderer,s,()=>this.view,a),this.shared={uPath:{value:null},uStart:{value:0},uStep:{value:1},uScroll:{value:0},uOpen:{value:0},uRange:{value:new Je},uHover:{value:Array.from({length:ah},()=>new Je(-7,0))},uScreen:{value:new Je(1,1)},uClear:{value:0},uTime:{value:0},uDone:{value:0},uThings:{value:this.things.shown},uSince:{value:0},uTouch:{value:new te},uWide:{value:0},uClean:{value:null},uCleaned:{value:0},...o.uniforms}}canvas;settings;scroller;pages;pictures;reduced;acts;scan;path;open=0;hit=xh;cost={frames:0,total:0,worst:0,tiles:0};onFrame=()=>{};onClosed=()=>{};position=()=>0;renderer;scene=new vm;root=new Pr;camera=new ni;view={width:1,height:1};shared;labels=[];things=new ew;strips;tiles=[];trash=[];frame=0;last=0;started=0;scroll=0;middle=0;done=0;arrived={value:0};track=0;wanted=0;progress=0;pointer=null;lean={x:0,y:0};hovers=[];density=2;signature="";standing=[];prints=[];widened={from:0,at:-1e4};onAct=()=>{};dead=!1;get most(){return Math.max(1,this.scan.height-this.view.height)}async load(){await Promise.all([document.fonts.ready,this.pages.open(),Zd(document,1500)]),Q_(document);const{pictures:e}=this;let t=this.pages.read(this.scroller,e);if(!t)return!1;await e.load(Ri(t.ops),gh,this.late);const i=await fd(gh);return this.dead||((i||Ri(t.ops).some(r=>r.kind==="image"&&r.src&&!r.src.startsWith("data:")&&(e.seeThrough(r.src)||e.ground(r.src))))&&(t=this.pages.read(this.scroller,e)??t),await e.load(Ri(t.ops),gh,this.late),this.dead)?!1:(this.build(t),!0)}async refresh(e=!1,t=()=>!1){const i=this.acts.all.length?90:700;let r=this.read();if(await fd(i)){if(t())return null;r=this.read()}if(!r||this.dead)return!1;if(!e&&Dp(r)===this.signature){this.scan.links=r.links,this.follow(r),this.frames=$h(r);const s=r;return this.scan.ops.forEach((a,o)=>a.element=s.ops[o]?.element),this.scan.solids.forEach((a,o)=>a.element=s.solids[o]?.element??a.element),this.enter(),!1}return await this.pictures.load(Ri(r.ops),i,this.late),this.dead?!1:(Ri(r.ops).filter(s=>s.kind==="image"&&!!s.src&&this.pictures.mistaken(s.src)).length&&!t()&&(r=this.read()??r),t()?null:(this.build(r),this.enter(),!0))}hard=0;read(){const e=performance.now(),t=this.acts.rested(()=>this.pages.read(this.scroller,this.pictures));return this.hard=performance.now()-e,t}shows(e){return this.scan.ops.some(t=>t.alpha>.02&&t.element&&e.contains(t.element))}hold(){const{left:e,width:t}=this.scan;Lt.at={left:e,width:t,view:this.scroller.width}}loosen(){return!Lt.at||Lt.at.loose?!1:(Lt.at.loose=!0,ri.at=null,!0)}enter(){const{acts:e}=this;e.all.length&&(e.clear(e.all.filter(t=>t.leaving||t.fresh&&(!t.rest||!this.shows(t.element)))),e.play(e.all.filter(t=>t.fresh),!0),this.act())}set(e){this.acts.rested(()=>{},e),this.acts.play(e.filter(t=>t.rest),!1),this.act()}act(){const{acts:e,scan:t}=this;for(const u of this.prints)this.root.remove(u),u.geometry.dispose(),u.material.dispose();this.prints=[];const i=t.width/2,{shift:r}=t.parts[0],s=(u,c)=>!!c&&u.element.contains(c),a=({rest:u})=>({x:u.l-t.left,y:u.top+r,w:u.r-u.l,h:u.b-u.top}),o=e.playing.filter(u=>e.playing.some(c=>{if(c===u||!c.element.contains(u.element))return!1;const d=a(u);return t.ops.some(p=>(p.kind==="fill"||p.kind==="image")&&!p.mover&&s(c,p.element)&&!s(u,p.element)&&p.x<=d.x+1&&p.y<=d.y+1&&p.x+p.w>=d.x+d.w-1&&p.y+p.h>=d.y+d.h-1)}));o.length&&e.clear(o);const{playing:l}=e,h=u=>{for(let c=l.length-1;c>=0;c--)if(s(l[c],u))return c;return-1};for(const u of this.standing)tw(u,c=>l.length?h(c.element):-1);this.strips.assign(h);for(const[u,c]of l.entries()){const d=a(c);let[p,f,v,m]=[d.x,d.y,d.x+d.w,d.y+d.h];for(const g of t.ops)g.mover||g.kind==="shadow"||h(g.element)!==u||([p,f]=[Math.min(p,Math.max(g.x-2,d.x-Da)),Math.min(f,Math.max(g.y-2,d.y-Da))],[v,m]=[Math.max(v,Math.min(g.x+g.w+2,d.x+d.w+Da)),Math.max(m,Math.min(g.y+g.h+2,d.y+d.h+Da))]);c.room={x:p-i,y:f,w:v-p,h:m-f}}for(const u of this.tiles){const c=l.filter(({room:v})=>v.y<u.to&&v.y+v.h>u.from);if(u.clean?.dispose(),u.clean=null,u.uniforms.uCleaned.value=c.length?1:0,u.uniforms.uClean.value=null,!c.length)continue;const d=u.doc.createElement("canvas"),p=u.ops.filter(v=>h(v.element)<0),f=!p.some(v=>!(v.kind==="fill"&&v.w>t.width*.9)&&c.some(({room:m})=>rn(v,{...m,x:m.x+i})));Kr(d,u,f?.5:this.fine(u),p,u.background,this.pictures),u.uniforms.uClean.value=u.clean=this.texture(d,!1);for(const v of c){const{x:m,y:g,w,h:S}=v.room,[y,_]=[Math.max(g,u.from),Math.min(g+S,u.to)],T=t.solids.reduce((A,P)=>P.top>(A?.top??0)&&!s(v,P.element)&&h(P.element)<0&&m+i>=P.x-2&&g>=P.y-2&&m+i+w<=P.x+P.w+2&&g+S<=P.y+P.h+2?P:A,null),M=new Jn({glslVersion:xn,vertexShader:cw,fragmentShader:uw,side:Ft,transparent:!0,depthWrite:!1,blending:On,blendEquation:hi,blendSrc:Zt,blendDst:Jt,blendSrcAlpha:Zt,blendDstAlpha:Jt,uniforms:{...u.uniforms,uActOf:{value:l.indexOf(v)},uStand:{value:new st(T?.top??0,T?.cy??0,T?.delay??0,T?T.link:-1)}}}),x=new zt(Np(m,m+w,y,_),M);x.frustumCulled=!1,x.renderOrder=(T?3.2:.6)+l.indexOf(v)*.002,this.prints.push(x)}}this.prints.length&&this.root.add(...this.prints)}follow(e){const t=e.ops.filter(i=>i.mover?.ride);this.scan.ops.filter(i=>i.mover?.ride).forEach(({mover:i},r)=>{const s=t[r]?.mover;if(!s)return;const{window:a,ref:o,rest:l,size:h,alone:u}=s.ride;i.element=s.element,Object.assign(i.ride,{window:a,ref:o,rest:l,size:h,alone:u})})}riders(){return this.scan.ops.flatMap(({mover:e})=>(e?.ride?.solids??[]).flatMap(t=>{const i=Il(t,e),{box:r}=e,[s,a]=[Math.max(i.x,r.x),Math.max(i.y,r.y)],[o,l]=[Math.min(i.x+i.w,r.x+r.w)-s,Math.min(i.y+i.h,r.y+r.h)-a];return o>4&&l>4?[{...t,x:s,y:a,w:o,h:l,top:Math.round(pd(t,e))}]:[]}))}glance(){this.pages.read(this.scroller,this.pictures)}onShape=()=>{};carryOn=()=>{};late=e=>{this.strips.late(e),typeof e=="string"&&this.pictures.mistaken(e)&&this.onShape(),this.scan?.ops.some(t=>t.kind==="image"&&(t.src===e||t.live===e)&&t.w>this.scan.width*.9)&&this.carryOn();for(const t of this.tiles)t.ops.some(i=>i.kind==="image"&&(i.src===e||i.live===e)||i.masks?.some(r=>r.src===e))&&(t.stale=!0)};build(e){const t=this.scan?.width,i={tiles:this.tiles,trash:this.trash,objects:[...this.root.children]};this.standing=[],this.trash=[],this.tiles=[],this.scan=e,this.signature=Dp(e),this.frames=$h(e),this.resize();const{shared:r,pictures:s}=this,a=e.width/2,o=e.width+e.gutter*2;t&&t!==e.width&&this.open>.9&&!this.reduced&&(this.widened={from:t,at:performance.now()});const l={...r,uHalf:{value:a},uGutter:{value:e.gutter},uShadow:{value:0}},h=[],u=this.path.near,c=Math.min(this.renderer.capabilities.maxTextureSize,3600);this.density=Math.min(3,Math.max(1.5,this.renderer.getPixelRatio()*u),c/o),this.strips.density=this.density;const d=qw(e),p=({from:O,to:F},B,Y)=>B+Y/2>=O&&B+Y/2<F,f=d.map(O=>{const F=[...e.solids,...e.cuts.map(B=>B.op)].filter(B=>p(O,B.y,B.h)&&B.h<_h);return{top:Math.min(O.from,...F.map(B=>B.y-3)),end:Math.max(O.to,...F.map(B=>B.y+B.h+3))}}),v=(O,F)=>d.some((B,Y)=>p(B,O,F)&&O>=f[Y].top&&O+F<=f[Y].end);e.solids=e.solids.filter(O=>v(O.y,O.h));const m=new Set(e.solids);e.cuts=e.cuts.filter(O=>v(O.op.y,O.op.h)&&(!O.on||m.has(O.on)));const g=new np,w=new Map(i.tiles.map(O=>[O.key,O])),S=new Set(e.cuts.filter(O=>O.op.kind==="text"||O.over).map(O=>O.op)),y=this.strips.pick(e),_=new Map;for(const{op:O,on:F,lift:B,cy:Y,delay:$,link:Q}of e.cuts)y.has(O)&&_.set(O,{...O,r:0,lift:B,base:F?.top??0,top:(F?.top??0)+B,cy:Y,delay:$,link:Q,kind:"image",on:F,element:document.body});e.cuts=e.cuts.filter(O=>!_.has(O.op));const T=e.ops.flatMap((O,F)=>y.has(O)&&!_.has(O)&&O.w*O.h>2e3?[{i:F,seen:pr(O)}]:[]);if(T.length){const O=new Map(e.ops.map((F,B)=>[F,B]));for(const{i:F,seen:B}of T){const Y=e.solids.reduce((ae,we)=>we.top>ae&&fh(we,B)?we.top:ae,0),$=e.cuts.filter(ae=>ae.op.kind==="text"&&(O.get(ae.op)??-1)>F&&th(ae.op,B)&&(ae.on?.top??0)+ae.lift<Y+.5);if(!$.length)continue;const Q=new Set($);e.cuts=e.cuts.filter(ae=>!Q.has(ae));for(const{op:ae}of $)S.delete(ae)}}for(const[O,{bare:F}]of y)(F||_.has(O))&&S.add(O);for(const[O,{from:F,to:B,background:Y,doc:$}]of d.entries()){const{top:Q,end:ae}=f[O],we={x:0,y:Q-Ip,w:e.width,h:ae-Q+Ip*2},Me=e.ops.filter(Pe=>rn(Pe,we)&&!S.has(Pe)),Be=e.cuts.filter(Pe=>Pe.op.y+Pe.op.h/2>=F&&Pe.op.y+Pe.op.h/2<B),He=Gw(Y,e),Xe=He[0]*.3+He[1]*.59+He[2]*.11>.5,re={...l,uMap:{value:null},uCuts:{value:null},uGround:{value:new tt().setRGB(...He)},uMapped:{value:0},uWas:{value:null},uMix:{value:1},uClean:{value:null},uCleaned:{value:0},uDark:{value:Xe?.26:.5},uTile:{value:new te(we.w,we.y,we.h)}},ce=Be.length?sp(Be,Math.min(2e3,c/this.density)):null,Te=`${F} ${B} ${we.y} ${we.h} ${e.width} ${this.density} ${Y} ${yh(Me)} ${Be.length}`,Ne={...we,from:F,to:B,background:Y,doc:$,ops:Me,key:Te,packed:ce,uniforms:re,meshes:[],map:null,cuts:null,was:null,stale:!1,clean:null},Ee=w.get(Te);if(Ee&&!Ee.stale)[Ne.map,Ne.cuts]=[Ee.map,Ee.cuts],[Ee.map,Ee.cuts]=[null,null],this.dress(Ne);else if(!this.reduced&&this.open>.9&&!this.acts.all.length&&!Me.some(Pe=>Pe.mover)){const Pe=i.tiles.find(Fe=>Fe.map&&!Fe.was&&Fe.from===F&&Fe.to===B&&Fe.w===we.w&&Fe.y===we.y&&Fe.h===we.h&&!Fe.ops.some(dt=>dt.mover));Pe&&([Ne.was,Pe.map]=[Pe.map,null],re.uWas.value=Ne.was,re.uMix.value=0)}const ke=(Pe,Fe,dt,U,G,W={})=>{const K=this.mesh(Pe,Fe,dt,U,G,W);return h.push(K),K};ke(es(a+e.gutter,F,B),uh,dh,re,0);const Qe=new ip;for(const Pe of e.solids)Pe.y+Pe.h/2>=F&&Pe.y+Pe.h/2<B&&rp(Qe,g,Pe,a,Pe.link);if(Qe.position.length){const Pe=Qe.geometry();this.standing.push(Pe),Ne.meshes.push(ke(Pe,Ra,Ca,re,3)),Ne.meshes.push(ke(Pe,Ra,Ca,{...re,uShadow:{value:1}},1,{transparent:!0,depthWrite:!1,stencilWrite:!0,stencilFunc:Sc,stencilRef:0,stencilZPass:bc}))}if(ce){const Pe=ap(ce,a,Fe=>Fe.on&&Fe.on.link>=0?Fe.on.link:Fe.link);this.standing.push(Pe),Ne.meshes.push(ke(Pe,hp,cp,re,4,{transparent:!0,depthWrite:!1,blending:On,blendEquation:hi,blendSrc:Zt,blendDst:Jt,blendSrcAlpha:Zt,blendDstAlpha:Jt}))}for(const Pe of Ne.meshes)Pe.visible=!!Ne.map;this.tiles.push(Ne)}const[M,x]=[this.edgeColor(e,0),this.edgeColor(e,e.height-1)],A=O=>({...l,uMapped:{value:0},uMap:{value:null},uWas:{value:null},uMix:{value:1},uTile:{value:new te(1,0,1)},uGround:{value:new tt().setRGB(...O)}}),P=[A(M),A(x)];h.push(this.mesh(es(a+e.gutter,-3200,0),uh,dh,P[0],0)),h.push(this.mesh(es(a+e.gutter,e.height,e.height+3200),uh,dh,P[1],0));const E=O=>new te(...O[0]*.3+O[1]*.59+O[2]*.11>.5?[.1,.1,.12]:[1,1,1.03]);if(this.track=a+(e.gutter>=16?e.gutter/2:e.gutter),this.settings.progress!==!1){const O=e.sections.map(F=>F.y).slice(0,La);for(;O.length<La;)O.push(-9999);h.push(this.mesh(es(ow,-40,e.height+40),lw,hw,{...l,uDot:{value:E(e.ground)},uTrack:{value:this.track},uStops:{value:O},uLength:{value:e.height}},6,{transparent:!0,depthWrite:!1}))}const L=[];this.carryOn=()=>[this.edgeColor(e,0),this.edgeColor(e,e.height-1)].forEach((O,F)=>{P[F].uGround.value.setRGB(...O),L[F]&&(L[F].value=E(O))});const D=this.view.width<768;if(this.settings.stars!==!1){const O=(Y,$,Q,ae,we,Me={value:E(ae)})=>{L.push(Me);const Be={value:e.width/Math.round(e.width/Q)};h.push(this.mesh(es(a,Y,$),dw,pw,{...l,uPitch:Be,uDot:Me,...we},.5,{transparent:!0,depthWrite:!1}))},F=Math.max(1,1.2/u);O(-3200,-4,(D?6.5:9)*F,M,{uTop:this.above,uEnd:{value:-4}});const B=e.height+6;O(B,e.height+3200,(D?5:6.5)*F,x,{uTop:this.below,uEnd:{value:B},uSince:this.arrived}),this.horizon()}h.push(...this.strips.build(e,l,yh,y,_)),this.labels=_w(g,e,D,this.settings.shapes),this.things.set(Z1(g));const N=g.geometry();this.standing.push(N),h.push(this.mesh(N,up,dp,l,5,{transparent:!0,depthWrite:!1},!0)),this.root.add(...h),this.renderer.compile(this.scene,this.camera),this.root.remove(...i.objects),this.prints=this.prints.filter(O=>(O.geometry.dispose(),O.material.dispose(),!1));for(const O of i.trash)O.dispose();for(const O of i.tiles)this.strip(O),this.fade(O);this.middleAt(),this.develop(1e9,0)}mesh(e,t,i,r,s,a={},o=!1){const l=new Jn({glslVersion:xn,vertexShader:t,fragmentShader:i,uniforms:r,side:Ft,...a});this.trash.push(l,e);const h=o?new tu(e,l):new zt(e,l);return h.frustumCulled=!1,h.renderOrder=s,h}edgeColor(e,t){const i=document.createElement("canvas"),r=t>0?e.width/24:Math.min(24,e.width/24),s=t>0?Math.max(0,t+1-r*1.5):0;if(Kr(i,{x:0,y:s,w:e.width,h:r},1/r,e.ops.filter(c=>(c.kind==="fill"||c.kind==="image"&&c.alpha>.5)&&!c.mover&&(c.w>e.width*.9||c.kind==="fill"&&c.w>e.width*.1&&c.paint===(t?e.parts.at(-1):e.parts[0]).background)&&c.y<=s+1&&c.y+c.h>=s+r-1),(t?e.parts.at(-1):e.parts[0]).background,this.pictures),!i.width||!i.height)return e.ground;const{data:a}=i.getContext("2d").getImageData(0,0,i.width,1),o=c=>a.reduce((d,p,f)=>f%4===c?d+p:d,0)/i.width/255,l=[o(0),o(1),o(2)],h=Math.max(...l),u=h>.12&&h<.62&&e.ops.some(c=>c.kind==="image"&&c.w>e.width*.9&&c.y<=s+1&&c.y+c.h>=s+r-1)?.2:1;return l.map(c=>c*u)}dress(e){e.uniforms.uMap.value=e.map,e.uniforms.uCuts.value=e.cuts,e.uniforms.uMapped.value=e.map?1:0;for(const t of e.meshes)t.visible=!!e.map}fade(e){e.was?.dispose(),e.was=e.uniforms.uWas.value=null,e.uniforms.uMix.value=1}strip(e){e.clean?.dispose(),e.clean=e.uniforms.uClean.value=null,e.map?.dispose(),e.cuts?.dispose(),e.map=e.cuts=null}turned=-1e4;develop(e,t,i=!1,r=0){const{path:s,middle:a,tiles:o}=this,[l,h]=[a+s.top,a+s.bottom],u=m=>Math.max(0,l-m.to,m.from-h),c=performance.now(),d=o.filter(m=>(!m.map||m.stale)&&u(m)<=t).sort((m,g)=>u(m)-u(g));for(const m of d)if(this.paint(m),this.painted=performance.now(),this.painted-c>(r>0&&u(m)===0?r:e))break;const p=o.filter(m=>m.map),f=(this.view.width<768?26e6:72e6)/(this.density*this.density);let v=p.reduce((m,g)=>m+g.w*g.h,0);if(i&&!d.length){const m=o.filter(g=>!g.map||g.stale).sort((g,w)=>u(g)-u(w))[0];m&&v+m.w*m.h<f*.9&&(this.paint(m),this.painted=performance.now())}if(!(v<=f))for(const m of p.sort((g,w)=>u(w)-u(g))){if(v<=f||u(m)<300)break;v-=m.w*m.h,this.strip(m),this.dress(m)}}fine=e=>Math.min(this.density,Math.min(this.renderer.capabilities.maxTextureSize,4096)/e.h);paint(e){this.strip(e),e.stale=!1,this.cost.tiles++;const{pictures:t}=this,i=this.fine(e);let r=e.doc.createElement("canvas");if(Kr(r,e,i,e.ops,e.background,t),e.ops.some(s=>s.kind==="image")&&_1(r)&&t.weed(e.ops)&&(r=e.doc.createElement("canvas"),Kr(r,e,i,e.ops,e.background,t)),e.map=this.texture(r,!1),e.packed){const s=e.doc.createElement("canvas");Xd(s,e.packed,i,t),e.cuts=this.texture(s,!0)}this.dress(e)}texture(e,t){const i=new nu(e);return i.generateMipmaps=!0,i.minFilter=Ii,i.magFilter=Tt,i.anisotropy=Math.min(16,this.renderer.capabilities.getMaxAnisotropy()),i.flipY=!1,i.premultiplyAlpha=t,this.renderer.initTexture(i),e.width=e.height=0,i}resize(){const e={width:this.canvas.clientWidth||window.innerWidth,height:this.canvas.clientHeight||window.innerHeight};this.view=e,this.renderer.setPixelRatio(Math.min(2,window.devicePixelRatio||1)),this.renderer.setSize(e.width,e.height,!1),this.renderer.getDrawingBufferSize(this.shared.uScreen.value);const t=op(e,this.scan.width+this.scan.gutter*2);this.path?this.path.fit(e,t):this.path=new sw(e,t);const{path:i,camera:r,shared:s}=this;this.widen(performance.now()),r.fov=Math.atan(e.height/2/i.distance)*360/Math.PI,r.aspect=e.width/e.height,r.near=i.distance*.08,r.far=i.distance*6,r.position.set(0,0,i.distance),r.updateProjectionMatrix(),s.uClear.value=e.width>=1024?212/e.width*s.uScreen.value.x:0,s.uPath.value=i.table,s.uStart.value=i.start,s.uStep.value=i.step,s.uRange.value.set(i.top,i.bottom)}widen(e){const{path:t,view:i,scan:r,shared:s,widened:a}=this,o=Math.min(1,(e-a.at)/kw),l=1-(1-o)**3,h=a.from+(r.width-a.from)*l,u=o<1?h:r.width;s.uWide.value!==u/2&&(s.uWide.value=u/2,t.fit(i,op(i,u+r.gutter*2)),s.uPath.value=t.table,s.uStart.value=t.start,s.uStep.value=t.step,s.uRange.value.set(t.top,t.bottom),this.horizon())}frames=[];painted=0;moved=-1e4;drawn=0;out=()=>{};start(){const e=new Promise(t=>this.out=t);return this.wanted=1,this.scroll=this.position(),this.done=0,this.middleAt(),this.develop(1e9,0),this.frame||(this.last=this.started=performance.now(),this.frame=requestAnimationFrame(this.tick)),e}keepClear(e){this.things.keepClear(e)}close(){this.out(),this.wanted=0}setPointer(e){this.pointer=e}scrollFor(e){const{sections:t}=this.scan,{lead:i,current:r}=this.path,s=t[e+1]?.y??1/0;return(Math.min(t[e].y+this.view.height*.3,s-r-12)-this.view.height/2-i)/(1-this.given/this.most)}scrolls(e){const{x:t,s:i}=this.path.unproject(e.x,e.y,0),[r,s]=[t+this.scan.width/2,i+this.middle],a=this.scan.ops.find(({mover:o})=>o?.ride&&r>=o.box.x&&r<=o.box.x+o.box.w&&s>=o.box.y&&s<=o.box.y+o.box.h)?.mover.ride.window;return a&&a.scrollWidth>a.clientWidth+8&&/auto|scroll/.test(getComputedStyle(a).overflowX)?a:null}inWindow(e){return $p(this.scan.holds,e-this.scan.parts[0].shift,this.scroller.top)}beneath(e){const{x:t,s:i}=this.path.unproject(e.x,e.y,0);return{x:t+this.scan.width/2+this.scan.left,y:this.inWindow(i+this.middle)}}under(e){if(this.open<.9)return null;const{scan:t,path:i}=this,r=v=>{const{x:m,s:g}=i.unproject(e.x,e.y,v);return{x:m+t.width/2,y:g+this.middle}},{solid:s}=this.pick(e),a=r(s?.top??0),o=({x:v,y:m,w:g,h:w},S=a)=>S.x>=v&&S.x<=v+g&&S.y>=m&&S.y<=m+w,l=(v,m=a)=>v.alpha>.02&&!!v.element&&o(v,m)&&v.clips.every(g=>g.turn||o(g,m))&&getComputedStyle(v.element).pointerEvents!=="none";let h=null;for(let v=t.ops.length-1;v>=0&&!h;v--){const m=t.ops[v],{mover:g}=m;if(!g){l(m)&&(h=m);continue}if(!o(g.box))continue;const w=aa(g),S=g.ride?.slides[0]??{x:0,y:0},y={x:(a.x-w.x-S.x)/(w.sx||1)+S.x,y:(a.y-w.y-S.y)/(w.sy||1)+S.y};h=g.ops.toReversed().find(_=>l(_,y))??null,h&&Object.assign(a,y)}const u=h?.element;if(!h||!u?.isConnected||u.ownerDocument!==document)return null;const c=h.kind==="text"?null:u.getBoundingClientRect(),d={x:a.x+t.left,y:this.inWindow(a.y)},p=c&&Math.abs(c.width-h.w)<4&&Math.abs(c.height-h.h)<4?{x:c.left+a.x-h.x,y:c.top+a.y-h.y}:d,f=document.elementsFromPoint(p.x,p.y).find(v=>!v.closest("curved-3d,[data-curved-3d-ignore]"));return{element:f&&(u.contains(f)||f.contains(u)||f.parentElement?.contains(u))?f.contains(u)&&f!==u&&!f.matches("a,button")?u:f:u,...p}}carries(e){return this.scan.ops.some(t=>t.mover?.slides&&t.mover.element.contains(e))}flat(e,t=e){const{left:i,top:r,right:s,bottom:a}=e.getBoundingClientRect();if(this.scan.ops.some(d=>d.mover?.slides&&e.contains(d.mover.element)))return!1;const o=rs(this.scan.holds,this.scroller.top)+this.scan.parts[0].shift,l=({x:d,y:p,w:f,h:v})=>d+f>i-this.scan.left&&d<s-this.scan.left&&p+v>r+o&&p<a+o,h=Qs(e),u=t.closest("svg")??t,c=d=>h&&!!d&&e.contains(d)&&(d.contains(u)||u.contains(d));return!this.scan.cuts.some(d=>l(d.op)&&!c(d.op.element))&&![...this.scan.solids,...this.riders()].some(d=>l(d)&&!c(d.element)&&!(d.w>s-i&&d.h>a-r))}pick(e){if(this.open<.9)return xh;const{scan:t,path:i}=this,r=t.width/2,s=h=>{const{x:u,s:c}=i.unproject(e.x,e.y,h);return{x:u+r,y:c+this.middle}},a=s(0),o=[...t.solids,...this.riders()].filter(h=>Math.abs(h.y+h.h/2-a.y)<h.h/2+60),l=[...new Set(o.map(h=>h.top))].sort((h,u)=>u-h);for(const h of l){const u=s(h),c=o.find(p=>p.top===h&&u.x>=p.x&&u.x<=p.x+p.w&&u.y>=p.y&&u.y<=p.y+p.h);if(!c)continue;const d=this.linkAt(u);return{link:d>=0?d:c.link,solid:c.link>=0?c:null}}return{link:this.linkAt(a),solid:null}}linkAt(e){let t=-1,i=1/0;if(this.scan.links.forEach((s,a)=>{const o=Pl(s);o.w*o.h<i&&o.w>0&&e.x>=o.x&&e.x<=o.x+o.w&&e.y>=o.y&&e.y<=o.y+o.h&&([t,i]=[a,o.w*o.h])}),t>=0)return t;let r=Ow;return this.scan.links.forEach((s,a)=>{const o=Pl(s);if(o.w<=0||o.h>32||o.w>200)return;const l=Math.hypot(Math.max(o.x-e.x,0,e.x-o.x-o.w),Math.max(o.y-e.y,0,e.y-o.y-o.h));l<r&&([t,r]=[a,l])}),t}point(e){this.hit={link:e,solid:this.scan.solids.find(t=>t.link===e&&e>=0)??null}}middleAt(){const e=Math.min(1,Math.max(0,this.scroll/this.most));return this.middle=this.scroll+this.view.height/2+(this.path.lead-this.given*e)*this.open,e}get given(){return Math.min(this.path.lead,this.most*.5)}above={value:-1};below={value:1};horizon(){const{path:e,view:t,scan:i,given:r}=this;this.above.value=Math.min(-44,e.top+t.height/2+e.lead),this.below.value=Math.max(i.height+46,this.most+t.height/2+e.lead-r+e.bottom)}tick=e=>{this.frame=requestAnimationFrame(this.tick);const t=performance.now();this.acts.follow(e),this.acts.found.length&&this.onAct("new"),this.widen(t);const i=Math.min(50,e-this.last);this.last=e;const r=this.reduced?1:this.wanted?i/Dw:-i/Iw;this.drawn<mh&&++this.drawn===mh?this.out():this.progress=this.reduced?this.wanted:Math.min(1,Math.max(0,this.progress+(this.drawn<mh?0:r))),this.open=this.wanted?zw(this.progress):Bw(this.progress);const s=this.position(),a=this.reduced?1:1-Math.exp(-i/Nw);this.scroll+=(s-this.scroll)*a,Math.abs(s-this.scroll)<.05&&(this.scroll=s);const o=this.middleAt();this.done+=(o-this.done)*(this.reduced?1:1-Math.exp(-i/Uw));const l=this.reduced||!this.pointer?{x:0,y:0}:{x:this.pointer.x/this.view.width-.5,y:this.pointer.y/this.view.height-.5},h=1-Math.exp(-i/260);this.lean.x+=(l.x-this.lean.x)*h,this.lean.y+=(l.y-this.lean.y)*h,this.path.yaw=-this.lean.x*.07*this.open,this.path.pitch=-this.lean.y*.035*this.open,this.root.rotation.set(this.path.pitch,this.path.yaw,0),this.path.bend(this.open);const u=e-this.moved<140,c=Vw(this.scan),d=this.progress===1&&!c&&e-this.moved>350&&e-this.painted>90;this.develop(this.progress<1?0:e-this.turned<3e3?24:5,this.progress<1||c?0:this.view.height*(u?.6:1.4),d,e-this.turned<3e3&&!u&&!c?140:0),this.strips.update(this.middle+this.path.top,this.middle+this.path.bottom,e-this.moved<300),this.strips.astray(e)&&this.onShape(),this.pointer&&this.wanted&&(this.hit=u?xh:this.pick(this.pointer)),this.hover(i);for(const g of this.tiles)g.was&&(g.uniforms.uMix.value=Math.min(1,g.uniforms.uMix.value+i/Fw),g.uniforms.uMix.value===1&&this.fade(g));this.things.update(this.path,this.middle,this.view,this.open,this.reduced?1e6:i);const{shared:p}=this;p.uOpen.value=this.open,this.reduced||(p.uTime.value=(e-this.started)/1e3),this.open>.45&&(p.uSince.value=this.reduced?99:p.uSince.value+i/1e3),this.open>.45&&this.middle+this.path.bottom>this.scan.height+60&&(this.arrived.value=this.reduced?99:this.arrived.value+i/1e3);const f=p.uTouch.value,v=this.pointer&&!this.reduced?this.path.unproject(this.pointer.x,this.pointer.y):null;v&&f.set(v.x,v.s+this.middle,f.z),f.z+=((v?1:0)-f.z)*h,p.uDone.value=this.done*this.scan.height,p.uScroll.value=this.middle,this.acts.playing.length&&this.acts.show(e,this.scan.left+this.scan.width/2,this.scan.parts[0].shift)&&this.onAct("done"),this.renderer.render(this.scene,this.camera),this.onFrame({scan:this.scan,path:this.path,scroll:this.middle,ahead:this.path.lead*Math.max(0,1-this.scroll/(this.view.height*.1)),open:this.open,labels:this.labels,things:this.things,hit:this.hit,view:this.view,time:e-this.started,acting:this.acts.playing.length>0&&this.acts.large,track:{x:this.track,y:this.done*this.scan.height,done:this.done}});const m=performance.now()-t;this.cost.frames++,this.cost.total+=m,this.cost.worst=Math.max(this.cost.worst,m),!this.wanted&&this.progress===0&&(cancelAnimationFrame(this.frame),this.frame=0,this.onClosed())};hover(e){const t=this.hit.link>=0?this.hit.link:-1,i=this.hovers.length<ah;t>=0&&i&&!this.hovers.some(r=>r.id===t)&&this.hovers.push({id:t,amount:0,speed:0});for(const r of this.hovers){const s=r.id===t?1:0;if(this.reduced)r.amount=s;else for(let a=e/1e3;a>0;a-=.008){const o=Math.min(.008,a);r.speed+=((s-r.amount)*vh*vh-2*vh*r.speed)*o,r.amount+=r.speed*o}}this.hovers=this.hovers.filter(r=>r.id===t||r.amount>.004),this.shared.uHover.value.forEach((r,s)=>r.set(this.hovers[s]?.id??-7,this.hovers[s]?.amount??0))}async proof(e){const{scan:t,pictures:i}=this,r=document.createElement("canvas");return Kr(r,{x:0,y:0,w:t.width,h:Math.min(t.height,16e3/e)},e,Ri(t.ops).filter(s=>!s.mover),t.background,i),r.toDataURL("image/png")}dispose(){this.dead=!0,cancelAnimationFrame(this.frame),this.root.clear();for(const e of this.tiles)this.strip(e),this.fade(e);this.strips.dispose();for(const e of this.trash)e.dispose();this.renderer.dispose(),this.renderer.forceContextLoss()}}const Vw=n=>n.ops.some(e=>e.mover&&hd(e.mover)),Ww=(n,e)=>n==="mover"&&e?.again?e.at:n==="ride"||n==="live"||n==="pane"||n==="slides"||n==="element"||n==="on"?void 0:n==="turn"&&e?e.map(t=>Math.round(t*100)):e,yh=n=>JSON.stringify(n.filter(e=>!e.idle),Ww),Dp=n=>`${n.width} ${n.height} ${n.links.length} ${yh(n.ops)}`;function Gw(n,e){if(n===e.background)return e.ground;const t=Object.assign(document.createElement("canvas"),{width:1,height:1}).getContext("2d");t.fillStyle=n,t.fillRect(0,0,1,1);const{data:i}=t.getImageData(0,0,1,1);return[i[0]/255,i[1]/255,i[2]/255]}const Da=40,Ip=24,_h=1100;function qw(n){const[e,t]=[260,620],i=[...n.solids.map(a=>[a.y-3,a.y+a.h+3]),...n.cuts.map(a=>[a.op.y-3,a.op.y+a.op.h+3])].sort((a,o)=>a[0]-o[0]),r=[];for(const[a,o]of i){const l=r[r.length-1];l&&a<=l[1]?l[1]=Math.max(l[1],o):r.push([a,o])}const s=[];for(const a of n.parts){let o=a.from;for(;o<a.to;){let l=Math.min(a.to,o+t);a.to-l<120&&(l=Math.min(a.to,o+_h));const h=l<a.to&&r.find(([u,c])=>l>u&&l<c);h&&(h[0]>=o+e?l=h[0]:h[1]<=o+_h&&(l=h[1])),l=Math.min(a.to,l),s.push({from:o,to:l,background:a.background,doc:a.doc}),o=l}}return s}const es=(n,e,t)=>Np(-n,n,e,t);function Np(n,e,t,i){const r=Math.max(1,Math.ceil((i-t)/16)),s=new Float32Array(r*18);for(let o=0;o<r;o++){const l=t+(i-t)*o/r,h=t+(i-t)*(o+1)/r;s.set([n,l,0,n,h,0,e,h,0,n,l,0,e,h,0,e,l,0],o*18)}const a=new Ot;return a.setAttribute("position",new mt(s,3)),a}const jw=`
:host { all: initial; }
.root { --curved-3d-ink: #fafafa; --curved-3d-quiet: rgb(255 255 255 / 0.5); position: fixed; inset: 0; z-index: 2147483647; color: var(--curved-3d-ink); font-family: ui-sans-serif, system-ui, -apple-system, 'Segoe UI', sans-serif; user-select: none; -webkit-user-select: none; -webkit-tap-highlight-color: transparent; }
.root[data-phase='loading'] { pointer-events: none; }
.root[data-hot] .track { cursor: pointer; }
.void { position: absolute; inset: 0; background: #030304; opacity: 0; transition: opacity 420ms cubic-bezier(0.22, 1, 0.36, 1); }
.stage { position: absolute; inset: 0; opacity: 0; transition: opacity 180ms ease-out; }
.stage canvas { display: block; width: 100%; height: 100%; }
.twins { position: absolute; inset: 0; overflow: hidden; pointer-events: none; }
.twins > div { position: absolute; left: 0; top: 0; transform-origin: 0 0; visibility: hidden; }
.twins > div > * { display: block; width: 100%; height: 100%; }
.overlay { position: absolute; inset: 0; width: 100%; height: 100%; pointer-events: none; --curve-mono: ui-monospace, 'SF Mono', Menlo, Consolas, monospace; }
.track { position: absolute; inset: 0; overflow-x: hidden; overflow-y: auto; overscroll-behavior: contain; scrollbar-width: none; outline: none; }
.track::-webkit-scrollbar { display: none; }
.length { width: 1px; }
.root[data-phase='open'] .void, .root[data-phase='open'] .stage, .root[data-phase='closing'] .stage { opacity: 1; }
.root[data-phase='closing'] .void { opacity: 0; transition: opacity 520ms ease-in 420ms; }
.hud { opacity: 0; transition: opacity 180ms ease-out; }
.root:not([data-phase='open']) .hud { pointer-events: none; }
.root[data-phase='open'] .hud { opacity: 1; transition: opacity 500ms ease-out 900ms; }
ul { position: absolute; left: clamp(1.25rem, 2.6vw, 2.75rem); top: 50%; display: none; margin: 0; padding: 0; list-style: none; transform: translateY(-50%); mix-blend-mode: difference; }
button { appearance: none; margin: 0; border: 0; background: none; cursor: pointer; }
li button { display: flex; width: 9.25rem; align-items: center; justify-content: space-between; gap: 0.5rem; padding: 0.3125rem 0; color: var(--curved-3d-quiet); font: 400 0.8125rem / 1.25rem ui-monospace, 'SF Mono', Menlo, Consolas, monospace; text-align: left; transition: color 160ms ease-out; }
.name { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.dot { flex: none; width: 5px; height: 5px; border-radius: 50%; box-shadow: 0 0 0 1px var(--curved-3d-quiet); transition: background-color 160ms ease-out, box-shadow 160ms ease-out, transform 160ms ease-out; }
li button[aria-current] { color: var(--curved-3d-ink); }
li button[aria-current] .dot { background: var(--curved-3d-ink); box-shadow: 0 0 0 1px var(--curved-3d-ink); transform: scale(1.15); }
button:focus-visible { outline: 2px solid rgb(255 255 255 / 0.6); outline-offset: 4px; border-radius: 6px; }
.back { position: absolute; left: 50%; bottom: max(1.125rem, env(safe-area-inset-bottom)); display: inline-flex; height: 2.5rem; align-items: center; gap: 0.5rem; padding: 0 1rem 0 0.75rem; border: 1px solid rgb(255 255 255 / 0.16); border-radius: 999px; background: rgb(12 12 14 / 0.86); color: var(--curved-3d-ink); font: 400 0.875rem / 1 ui-sans-serif, system-ui, sans-serif; white-space: nowrap; transform: translateX(-50%); transition: background-color 150ms ease-out, scale 150ms ease-out; }
.back:focus-visible { border-radius: 999px; outline-offset: 2px; }
.back:active { scale: 0.97; }
.back kbd { display: none; margin-left: 0.25rem; color: var(--curved-3d-quiet); font: 400 0.75rem ui-monospace, 'SF Mono', Menlo, Consolas, monospace; }
@media (hover: hover) { li button:hover { color: var(--curved-3d-ink); } .back:hover { background: rgb(32 32 36 / 0.92); } .back kbd { display: inline; } }
@media (min-width: 1024px) { ul { display: block; } .back { top: clamp(1.25rem, 2.6vw, 2.25rem); bottom: auto; left: clamp(1.25rem, 2.6vw, 2.75rem); transform: none; } }
@media (prefers-reduced-motion: reduce) { .void, .root[data-phase='closing'] .void, .root[data-phase='open'] .hud { transition: opacity 200ms ease-out; } }
[popover].hud { position: fixed; inset: 0; width: 100%; height: 100%; max-width: none; max-height: none; margin: 0; padding: 0; border: 0; overflow: hidden; background: none; pointer-events: none; }
.root[data-phase='open'] [popover].hud button { pointer-events: auto; }
.veil, .shade { position: fixed; inset: 0; width: 100%; height: 100%; max-width: none; max-height: none; margin: 0; padding: 0; border: 0; overflow: hidden; background: ${wf}; pointer-events: none; }
.shade { background: rgb(3 3 4 / 0.72); opacity: 0; transition: opacity 260ms ease-out; }
.shade.on { opacity: 1; pointer-events: auto; }
.done { position: absolute; left: 50%; top: 1rem; height: 2.5rem; padding: 0 1rem; border: 1px solid rgb(255 255 255 / 0.16); border-radius: 999px; background: rgb(12 12 14 / 0.86); color: #fafafa; font: 400 0.875rem / 1 ui-sans-serif, system-ui, sans-serif; transform: translateX(-50%); }
@media print { .root { display: none; } }
`,Up=n=>n.kind==="text"?n.text:n.kind==="image"?n.src:n.kind,Op=["d","points","transform","cx","cy","r","rx","ry","x","y","x1","x2","y1","y2","offset","fill","stroke-dashoffset","stroke-dasharray","values","baseFrequency"],Xw=420,$w=()=>matchMedia("(prefers-reduced-motion: reduce)").matches,kp=n=>{const{x:e,y:t,width:i,height:r}=n.getBoundingClientRect();return{x:e+i/2,y:t+r/2}},Fp=new WeakMap,Yw=n=>{const{transform:e,translate:t,scale:i,rotate:r,opacity:s,filter:a,clipPath:o,width:l,height:h}=getComputedStyle(n),u=[e,t,i,r,s,a,o,l,h].join(),c=Fp.get(n);return Fp.set(n,u),c!==void 0?c!==u:!!n.style?.cssText},yr=new h1;let Ia=null;const wh=()=>{const{style:n}=document.documentElement,e=["scrollbar-width","scrollbar-gutter"].map(i=>[i,n.getPropertyValue(i),n.getPropertyPriority(i)]),{overflowY:t}=getComputedStyle(document.documentElement);return window.innerWidth===document.documentElement.clientWidth&&document.documentElement.getBoundingClientRect().width>=window.innerWidth-.5?()=>{}:(t!=="hidden"&&n.setProperty("scrollbar-width","none","important"),n.setProperty("scrollbar-gutter","auto","important"),()=>{for(const[i,r,s]of e)r?n.setProperty(i,r,s):n.removeProperty(i);n.length||document.documentElement.removeAttribute("style")})},Kw=()=>{const n=new CSSStyleSheet;return n.replaceSync("body,body *{view-transition-name:none!important}"),document.adoptedStyleSheets=[...document.adoptedStyleSheets,n],()=>{document.adoptedStyleSheets=document.adoptedStyleSheets.filter(e=>e!==n)}},Zw=()=>{let n=document.querySelector("[data-curved-3d-pages]");return n||(n=document.createElement("div"),n.dataset.curved3dPages="",n.setAttribute("data-curved-3d-ignore",""),n.inert=!0,document.body.append(n)),n},Na=n=>(Ia?.of!==n&&(Ia={of:n,is:new L1(n,Zw())}),Ia.is);async function Jw(n){const e=Na(n);await e.open();const t=e.read(new eh(document,n),yr);t&&await yr.load(Ri(t.ops),8e3,()=>{})}class Qw{constructor(e){this.settings=e,this.unbar=wh();const t={back:"Back to flat",sections:"Sections",...e.text};this.scroller=new eh(document,e);const i=this.host.attachShadow({mode:"open"}),r=new CSSStyleSheet;r.replaceSync(jw),i.adoptedStyleSheets=[r],this.host.setAttribute("data-curved-3d-ignore",""),i.innerHTML='<div class="root" data-phase="loading"><div class="void"></div><div class="stage" aria-hidden="true"></div><div class="twins" aria-hidden="true"></div><canvas class="overlay" aria-hidden="true"></canvas><div class="track" tabindex="-1"><div class="length"></div></div><nav class="hud"><ul></ul></nav><div class="hud"><button type="button" class="back"><svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="2"/></svg><span></span><kbd>Esc</kbd></button></div></div>';const s=o=>i.querySelector(o);this.root=s(".root"),this.track=s(".track"),this.length=s(".length"),this.list=s("ul"),this.back=s(".back"),this.back.querySelector("span").textContent=t.back,s("nav").setAttribute("aria-label",t.sections),s(".stage").append(this.canvas),e.debug&&Object.assign(window,{__curved3d:this,__refused:qu}),this.acts=new i_(this.host,()=>rs(this.stage?.scan?.holds??[],this.scroller.top),this.reduced),this.stage=new Hw(this.canvas,e,this.scroller,Na(e),yr,this.reduced,this.acts),this.overlay=new R1(s(".overlay"),{progress:e.progress!==!1,rulers:e.rulers!==!1}),this.twins=new q1(s(".twins"),yr,this.reduced),this.fronts=new D1(this.host),this.hovers=new O1(()=>this.again(!1,!0),this.answers),this.panes=new bf(i,this.back.parentElement,this.reduced),document.body.append(this.host);const a=Vt(document.body);a!==1&&this.host.style.setProperty("zoom",String(1/a))}settings;host=document.createElement("curved-3d");root;track;length;list;back;canvas=document.createElement("canvas");stage;acts;overlay;panes;fronts;hovers;twins;scroller;abort=new AbortController;observers=[];reduced=$w();ready=!1;timer=0;syncing=0;busy=0;address=location.href;settled=()=>{};unbar;rename=Kw();closed=new Promise(e=>this.settled=e);async open(){const{stage:e,overlay:t,track:i,scroller:r}=this;return e.position=()=>rs(e.scan.holds,i.scrollTop),e.strips.passing=()=>this.sweeping||this.waking||performance.now()-this.walked<600,await e.load()?this.abort.signal.aborted||(this.ready=!0,this.arrange(),i.scrollTop=r.top,e.onFrame=s=>{this.pace(performance.now()),t.draw(s),this.twins.draw(s),this.panes.draw(s,e.frames),this.mouse(),this.root.toggleAttribute("data-hot",s.hit.link>=0||this.hand&&!!this.over||!!this.over&&!!this.panes.at(this.over))},t.onActive=s=>{this.list.querySelectorAll("button").forEach((a,o)=>o===s?a.setAttribute("aria-current","true"):a.removeAttribute("aria-current"))},e.onAct=s=>s==="done"?this.finish():this.begin(),e.onShape=()=>this.again(!1,!0),e.onClosed=()=>{this.root.dataset.phase="gone",setTimeout(()=>this.remove(),200)},this.listen(),await e.start(),this.abort.signal.aborted||this.root.dataset.phase!=="loading")?!1:(this.root.dataset.phase="open",this.missed&&this.again(!0),this.track.focus({preventScroll:!0}),this.settings.onOpen?.(),this.sweeps=1,this.sweep(),this.waits.push(window.setTimeout(this.wake,this.reduced?100:1600)),!0):(this.remove(),!1)}hand=!1;told=null;aimed(e){const{stage:t}=this,i=t.under(e),r=t.scan.links[t.pick(e).link]?.element;return!r||r.ownerDocument!==document||i&&r.contains(i.element)?i:{element:r,...kp(r)}}mouse(){const{hovers:e,stage:t,over:i}=this;if(this.root.dataset.phase!=="open"||this.waking||this.sweeping||this.fronts.open)return;if(e.watch(),!i||this.panes.at(i)){this.told&&e.over(null),this.told=null;return}if(performance.now()-this.moved<130||this.syncing||this.told&&this.told.x===i.x&&this.told.y===i.y&&this.told.scan===t.scan)return;this.told={...i,scan:t.scan};const r=this.aimed(i);e.over(r),this.hand=!!r&&getComputedStyle(r.element).cursor==="pointer"}answers=e=>{if(!(this.host.contains(e)||e===document.body||Wr(e)||this.stage.carries(e))){if(ar(e))return void ed(e,t=>this.stage.flat(t,e));Wy(e,t=>this.stage.flat(t,e))&&this.again(!1,!0)}};sweeping=!1;sweeps=0;sweep=async()=>{const{scroller:e,track:t}=this;if(this.sweeping||this.waking||this.sweeps<1||this.late()||this.inScene())return;const i=window.innerHeight*.85;if(e.most<40)return;this.sweeps--,this.sweeping=!0,ea(1500);let r=e.top,s=!1;const a=performance.now(),o=()=>new Promise(l=>requestAnimationFrame(l));await o(),await o(),e.top<r-i/3&&(r=e.top);for(let l=r>i/2?0:i,h=0;h<15;l+=i,h++){const u=e.most;if(e.to(Math.min(l,u)),this.put=e.top,this.walked=performance.now(),await o(),await o(),Md(e),this.abort.signal.aborted||this.halted>a)return;if(Math.abs(e.top-this.put)>i/3&&([r,s]=[e.top,!0]),l>=u||performance.now()-a>1200||this.went>a)break}!s&&this.root.dataset.phase==="open"&&(r=Math.min(t.scrollTop,e.most)),e.to(r),this.put=e.top,this.walked=performance.now(),await o(),this.sweeping=!1,s&&(this.jump=r,this.land())};halt(){!this.sweeping&&!this.strolling||(this.halted=performance.now(),this.sweeping=this.waking=this.strolling=!1,this.scroller.to(Math.min(this.track.scrollTop,this.scroller.most)),this.put=this.scroller.top,this.rewake())}halted=-1e4;settledIn=-1e4;async arrived(){if(this.late())return;const e=this.went;if(await this.sweep(),!(e!==this.went||this.abort.signal.aborted||this.settledIn===e)){if(this.acts.leaves||this.sweeping||this.waking)return void this.waits.push(window.setTimeout(()=>e===this.went&&void this.arrived(),900));this.settledIn=e,this.unbar(),this.unbar=wh(),this.stage.loosen()&&this.again(!1,!0)}}woken=0;walked=-1e4;strolling=!1;wake=async()=>{const{scroller:e}=this,t=performance.now();if(this.sweeping||this.late()||this.inScene()||t-this.moved<900||t-this.pressed<2500){this.waits.push(window.setTimeout(this.wake,1e3));return}const i=window.innerHeight*.85,r=e.top,s=Math.min(e.most,i*14);if(s<40)return;ea(2e3);const a=h=>{e.to(h),this.put=e.top,this.walked=performance.now()};if(this.waking=this.strolling=!0,r>i/2&&!this.gone&&(a(0),await new Promise(h=>setTimeout(h,400)),this.halted>t))return;const o=h=>h.getElementsByTagName("*").length,l=[...e.root.getElementsByTagName("*")].filter(h=>{const{top:u,bottom:c,width:d,height:p}=h.getBoundingClientRect();return c>0&&u<window.innerHeight&&d>80&&p>60&&o(h)>3&&o(h)<200});for(const h of[!1,!0]){if(h&&l.filter(c=>!c.isConnected||o(c)<2).length<2)break;this.waking=!h;let u=h?i:Math.max(i,this.gone);for(;u<s+i&&!(this.abort.signal.aborted||this.root.dataset.phase!=="open"||this.moved>t||this.pressed>t||performance.now()-t>(h?9e3:1500));u+=i){if(a(Math.min(u,s)),await new Promise(c=>requestAnimationFrame(()=>requestAnimationFrame(c))),this.halted>t)return;if(Md(e),!!h){if(await new Promise(c=>setTimeout(c,320)),this.halted>t)return;if(this.moved>t||this.pressed>t)break;this.stage.glance(),this.again(!1,!0)}}h||(this.gone=u<s+i?u:0)}if(!this.abort.signal.aborted){(this.moved>t||this.gone)&&++this.woken<6&&this.waits.push(window.setTimeout(this.wake,1500)),(this.pressed<t||Math.abs(e.top-this.put)<1)&&a(this.moved>t||this.pressed>t?Math.min(this.track.scrollTop,e.most):r);for(const h of[500,1200])this.waits.push(window.setTimeout(()=>{this.waking=!1,this.again(!1,!0),!(h<1e3||this.sweeping||!this.strolling)&&(this.strolling=!1,performance.now()-this.moved>300&&this.sync())},h))}};waking=!1;gone=0;rewaking=0;rewake(){clearTimeout(this.rewaking),this.woken=this.gone=0,this.waits.push(this.rewaking=window.setTimeout(this.wake,1300))}close=()=>{if(!this.ready)return this.remove();this.root.dataset.phase!=="closing"&&(this.sync(),this.root.dataset.phase="closing",this.stage.close())};remove(){this.abort.signal.aborted||(this.abort.abort(),clearTimeout(this.timer),clearTimeout(this.syncing),clearTimeout(this.naming),this.waits.forEach(clearTimeout),this.observers.forEach(e=>e.disconnect()),this.twins.dispose(),E1(),this.panes.dispose(),this.fronts.dispose(),this.hovers.dispose(),this.stage.dispose(),this.acts.dispose(),Lt.at=ri.at=null,this.host.remove(),this.unbar(),this.rename(),Ia?.is.close(),this.settings.onClose?.(),this.settled())}arrange(){const{stage:e,list:t}=this;this.length.style.height=`${e.most+e.scan.holds.reduce((s,{by:a})=>s+a,0)+this.root.clientHeight}px`;const i=e.scan.sections.map(s=>s.name);[...t.querySelectorAll(".name")].map(s=>s.textContent).join("|")!==i.join("|")&&t.replaceChildren(...i.map((s,a)=>{const o=document.createElement("li");return o.innerHTML='<button type="button"><span class="name"></span><span class="dot"></span></button>',o.querySelector(".name").textContent=s,o.querySelector("button").addEventListener("click",()=>this.goTo(a)),a===this.overlay.active&&o.firstElementChild.setAttribute("aria-current","true"),o}));const r=[t,this.back].map(s=>s.getBoundingClientRect()).filter(s=>s.width);e.keepClear(r.map(s=>({x0:s.left,y0:s.top,x1:s.right,y1:s.bottom}))),this.overlay.dots=[...t.querySelectorAll(".dot")].map(s=>s.getBoundingClientRect()).filter(s=>s.width).map(s=>({x:s.x+s.width/2,y:s.y+s.height/2}))}goTo(e){this.overlay.picked=e;const t=e===0?0:Oh(this.stage.scan.holds,this.stage.scrollFor(e));this.track.scrollTo({top:t,behavior:this.reduced?"instant":"smooth"})}sync=()=>{const e=Math.min(this.track.scrollTop,this.scroller.most);Math.abs(this.scroller.top-e)<=1||(this.scroller.to(e),this.put=this.scroller.top)};led=-1e4;trailed=-1;leads=()=>Math.abs(this.track.scrollTop-this.trailed)<2&&performance.now()-this.led<2e3;gliding=0;hands=0;put=-1;due=0;cost=0;lastRead=0;stirred=0;moved=0;pressed=-1e4;changed=!1;over=null;missed=!1;plays=!1;along=Js();steps={n:0,sum:0};pace(e){const t=e-this.paced;this.paced=e,!(!this.along||this.settings.debug||t>200||e-this.moved>100)&&(this.steps.n++,this.steps.sum+=t,!(this.steps.n<90)&&(this.steps.sum/this.steps.n>26&&(this.along=!1),this.steps={n:0,sum:0}))}paced=0;inScene=()=>!!kh(this.stage.scan?.holds??[],this.track.scrollTop);again=(e=!1,t=!1,i=0)=>{if(this.ready&&this.root.dataset.phase==="loading"&&(this.missed=!0),!this.ready||this.root.dataset.phase!=="open"||this.waking&&!e)return;const r=performance.now(),s=r+(i||(t?Math.max(20,this.lastRead+Math.min(400,80+this.cost*4)-r):e?140:350*2**this.busy));this.timer&&this.due<=s&&!e||(clearTimeout(this.timer),this.due=s,this.timer=window.setTimeout(async()=>{if(this.timer=0,!e&&(this.coming||this.acts.busy)&&this.kept<50)return this.kept++,this.again(e,t,90);if(this.kept=0,this.sweeping||this.waking&&this.stage.scan?.scene)return this.again(e,t,40);if(!e&&this.held<(this.rides()?36:12)&&this.turns())return this.held++,this.again(e,t,70);this.held=0;const a=performance.now()-this.moved,o=Xw+(this.stage.hard>200?Math.min(1500,this.stage.hard*1.5):0),l=()=>!this.plays&&performance.now()-this.pressed>1500&&performance.now()-this.moved<o;if(l()||performance.now()-this.pressed>1500&&!t&&!e&&performance.now()-this.stirred<450){this.changed=!0,this.due=performance.now()+Math.max(60,o-a),this.timer=window.setTimeout(()=>{this.timer=0,this.again(e,t)},this.due-performance.now());return}this.changed=!1,this.renew();const h=performance.now(),u=this.stage.refresh(e,l);this.watch?.takeRecords();const c=await u;if(c===null)return this.changed=!0,this.again(e,t);this.lastRead=performance.now(),this.cost=this.lastRead-h,this.busy=c&&!e&&!t?Math.min(5,this.busy+1):0,c&&this.arrange(),this.land(),c&&performance.now()-this.went<(this.settledIn===this.went?5e3:2e4)&&this.arrived()},s-r))};begin(){const{acts:e,stage:t}=this;if(this.sweeping)return;if(this.waking||this.root.dataset.phase!=="open")return e.clear(e.found);const i=e.found.filter(r=>t.shows(r.element));i.length&&t.set(i),e.found.length&&!e.leaves&&this.arrive()}renew(){const e=this.scroller.root;this.scroller.renew(this.settings.scroller)&&(this.grown?.unobserve(e),this.grown?.observe(this.scroller.root))}coming=!1;async arrive(){if(this.coming)return;this.coming=!0,clearTimeout(this.timer),this.timer=0,this.changed=!1,this.renew();const e=this.stage.refresh();this.watch?.takeRecords();const t=await e;this.lastRead=performance.now(),this.coming=!1,t&&this.arrange(),this.land(),performance.now()-this.went<(this.settledIn===this.went?5e3:2e4)&&this.arrived()}finish(){if(this.acts.all.some(e=>e.leaving))return void this.arrive();this.acts.clear(),this.stage.act(),this.again(!1,!0)}jump=-1;land(){this.jump<0||(this.track.scrollTo({top:this.jump,behavior:"instant"}),this.jump=-1)}went=-1e4;moveOn(){if(this.address===location.href)return;const[e,t]=[new URL(this.address),location];if(this.address=location.href,e.pathname===t.pathname&&e.search===t.search)return;this.went=this.stage.turned=performance.now(),this.busy=this.named=0,this.stage.hold(),this.hovers.renew(),this.acts.wake(3e3),this.overlay.leave(),this.sweeps=3;const i=this.stage.scan.ops.flatMap(r=>r.kind==="text"&&r.element&&r.text.trim().length>2&&!r.element.closest("nav,header,footer")?[[r.element,r.text.trim()]]:[]);this.old=i.length>5?i.slice(0,60):null,this.rewake()}old=null;late(){const{old:e}=this;if(!e)return!1;const t=performance.now();return t-this.went<3e4&&e.filter(([i,r])=>i.isConnected&&i.textContent.includes(r)).length>e.length*.7?!0:(this.old=null,t-this.went>300&&(this.went=this.stage.turned=t,this.sweeps=3,this.rewake()),!1)}settle(e,t=!1){if(Wr(e)||this.stage.carries(e))return!1;const i=ed(e,r=>this.stage.flat(r,e),t);return i==="found"&&this.again(!1,!0),i==="known"&&this.named<3&&e.closest("h1,h2")&&(clearTimeout(this.naming),this.naming=window.setTimeout(()=>{this.named++,this.again(!0,!0)},900)),i==="known"}naming=0;named=0;answer(e=!1){ea(1500),this.acts.wake(),this.pressed=performance.now(),ri.touched=0,this.waking=this.strolling=!1,this.busy=0,this.root.dataset.phase==="open"&&this.turns()&&!this.rides()&&this.now(),e||this.again(!1,!0);const{scan:t}=this.stage,i=new Set(t.ops.map(Up));this.waits.push(window.setTimeout(()=>{const r=rs(this.stage.scan.holds,this.scroller.top)+this.stage.scan.parts[0].shift;(this.stage.scan===t?[]:this.stage.scan.ops.filter(s=>!s.mover&&!i.has(Up(s))&&(s.y>r+window.innerHeight||s.y+s.h<r))).length>3&&this.rewake()},1100));for(const r of e?[900,1600]:[260,700,1400])this.waits.push(window.setTimeout(()=>this.again(!1,!0),r))}waits=[];turns=()=>this.stage.scan.ops.some(e=>e.mover&&hd(e.mover));get follows(){if(this.followed.of!==this.stage.scan){const e=this.stage.scan.ops.flatMap(({mover:t})=>t?.ride?[t.element,t.ride.ref,...t.slides??[]]:[]);this.followed={of:this.stage.scan,all:new Set(e)}}return this.followed.all}followed={of:null,all:new Set};rides=()=>this.stage.scan.ops.some(e=>e.mover&&ud(e.mover));now(){this.stage.refresh().then(e=>{this.watch?.takeRecords(),this.lastRead=performance.now(),e&&this.arrange()}),this.watch?.takeRecords()}kept=0;held=0;watch;grown;listen(){const{root:e,stage:t,overlay:i,track:r,scroller:s}=this,{signal:a}=this.abort;r.addEventListener("scroll",()=>{if(this.stirred=this.moved=performance.now(),t.moved=this.moved,ea(700),this.plays=this.inScene(),this.plays){this.halt(),performance.now()>Math.max(this.gliding,this.led+450)&&!this.leads()&&this.sync();const E=kh(t.scan.holds,r.scrollTop);(!E||!t.strips.livesIn(E.element))&&this.again(!1,!0)}else this.along&&!this.sweeping&&!this.waking&&!this.strolling&&performance.now()>Math.max(this.gliding,this.led+450)&&!this.leads()&&this.sync();clearTimeout(this.syncing),this.syncing=window.setTimeout(()=>{this.syncing=0,this.leads()||this.sync();const E=t.scan?.known;if(E&&(E.from>0&&r.scrollTop<E.from+innerHeight*6||r.scrollTop>E.to-innerHeight*8))return this.again(!1,!0);(this.changed||document.getAnimations().some(L=>L.timeline!==document.timeline))&&this.again()},Math.max(160,this.gliding-performance.now(),this.led+450-performance.now()))},{signal:a,passive:!0}),window.addEventListener("scroll",E=>{if(E.target!==(s.inner?s.root:document))return;const L=performance.now()-this.pressed,D=!this.sweeping&&(s.top<1&&this.put>40?L<4e3:L<700&&Math.abs(s.top-this.put)>40);if(this.fronts.open||Math.abs(s.top-this.put)<1||!D&&(this.sweeping||this.strolling||performance.now()-this.walked<500))return;this.put=-1;const N=performance.now(),O=Math.abs(s.top-Math.min(r.scrollTop,s.most));if(!(O<=1||N-this.hands<300)){if(this.led=N,this.moveOn(),N-this.went<1200){if(this.acts.leaves)return r.scrollTo({top:s.top,behavior:"instant"});this.jump=s.top,this.waits.push(window.setTimeout(()=>this.land(),1500));return}O>140&&(this.gliding=N+900),r.scrollTo({top:s.top,behavior:N<this.gliding&&!this.reduced?"smooth":"instant"}),this.trailed=r.scrollTop}},{signal:a,capture:!0,passive:!0});const o=()=>{this.hands=performance.now(),this.gliding=0,i.picked=-1};for(const E of["wheel","touchmove"])e.addEventListener(E,o,{signal:a,passive:!0});const l=E=>({x:E.clientX,y:E.clientY});let h=null,u=0;const c=(E,L)=>{const D=h??t.scrolls(L);D&&(h||D.style.setProperty("scroll-snap-type","none"),h=D,D.scrollBy({left:E,behavior:"instant"}),clearTimeout(u),u=window.setTimeout(()=>{h=null,D.style.removeProperty("scroll-snap-type")},180))},d=(E,L,D)=>{if(this.scroller.most>=4||this.fronts.open)return;const{x:N,y:O}=t.beneath(l(E)),F=document.elementsFromPoint(N,O).find(Y=>!this.host.contains(Y))??document.body;let B=F;for(;B&&!(B.scrollHeight>B.clientHeight+4&&/auto|scroll/.test(getComputedStyle(B).overflowY));)B=B.parentElement;F.dispatchEvent(new WheelEvent("wheel",{bubbles:!0,cancelable:!0,composed:!0,deltaX:L,deltaY:D,clientX:N,clientY:O,view:window}))&&B&&B!==document.documentElement&&B!==document.body&&B.scrollBy({top:D,behavior:"instant"})};e.addEventListener("wheel",E=>{Math.abs(E.deltaX)>Math.abs(E.deltaY)*1.2&&c(E.deltaX,l(E)),d(E,E.deltaX,E.deltaY)},{signal:a,passive:!0});let p=null;e.addEventListener("touchstart",({touches:[E]})=>p={x:E.clientX,y:E.clientY,sideways:!1},{signal:a,passive:!0}),e.addEventListener("touchmove",({touches:[E]})=>{if(!p)return;const[L,D]=[E.clientX-p.x,E.clientY-p.y];!p.sideways&&Math.abs(L)<Math.max(8,Math.abs(D)*1.5)||(c(-L,{x:p.x,y:p.y}),p={x:E.clientX,y:E.clientY,sideways:!0})},{signal:a,passive:!0}),r.addEventListener("pointerdown",o,{signal:a});let f=0,v=0;window.addEventListener("keydown",()=>this.fronts.expect(),{signal:a,capture:!0}),window.addEventListener("keydown",E=>{const L=this.root.getRootNode().activeElement?.matches("button");if(!/^(Arrow(Up|Down)|Page(Up|Down)|Home|End)$/.test(E.key)&&(E.key!==" "||L)||(o(),E.ctrlKey||E.metaKey||E.altKey||E.defaultPrevented))return;E.preventDefault();const D=r.scrollHeight-r.clientHeight,N=r.clientHeight*.875,O=E.timeStamp-v<400?f:r.scrollTop,F={ArrowUp:-40,ArrowDown:40,PageUp:-N,PageDown:N," ":E.shiftKey?-N:N,Home:-D,End:D}[E.key];f=Math.max(0,Math.min(D,O+(E.key==="Home"||E.key==="End"?F*2:F))),v=E.timeStamp,r.scrollTo({top:f,behavior:this.reduced?"instant":"smooth"})},{signal:a,capture:!0});const m=E=>E.composedPath()[0].closest?.("button")!=null;e.addEventListener("pointermove",E=>{if(E.pointerType!=="mouse")return;this.stirred=performance.now();const L=l(E),D=i.noteAt(L);this.over=m(E)?null:L,t.setPointer(m(E)||D?null:L),D?t.point(D.link):m(E)&&t.point(-1)},{signal:a}),e.addEventListener("pointerdown",E=>{if(this.holding=null,E.pointerType!=="mouse"||E.button!==0||m(E)||this.root.dataset.phase!=="open"||this.fronts.open)return;const L=l(E);if(this.panes.at(L)||i.noteAt(L))return;const D=t.pick(L).link,N=t.scan.links[D];if(N&&(N.field||N.element.ownerDocument!==document))return;const O=this.aimed(L);O&&(this.halt(),this.holding={index:D,on:O,x:L.x,y:L.y},this.fronts.expect(),this.hovers.press(O,E))},{signal:a}),window.addEventListener("pointerup",E=>{this.hovers.pressing&&this.hovers.release(t.under(l(E)),E)},{signal:a,capture:!0}),e.addEventListener("pointerleave",()=>{this.over=null,t.setPointer(null),t.point(-1)},{signal:a});for(const E of["wheel","touchmove","pointerdown","pointerup","mousedown","mouseup","touchstart","touchend","click","auxclick","dblclick","focusin","focusout"])this.host.addEventListener(E,L=>L.stopPropagation(),{signal:a,passive:!0});for(const E of["click","auxclick"])e.addEventListener(E,L=>{if(m(L)||E==="auxclick"&&L.button!==1)return;const D=l(L),N=E==="click"&&this.panes.at(D);if(N)return this.panes.bring(N);const{holding:O}=this;if(this.holding=null,O&&E==="click"&&Math.hypot(O.x-D.x,O.y-D.y)>6)return this.answer();this.heard=!!O,this.press(O?.index??i.noteAt(D)?.link??t.pick(D).link,L,O?.on??t.under(D)),this.heard=!1},{signal:a});document.addEventListener("click",()=>this.acts.wake(),{signal:a,capture:!0}),document.addEventListener("focusin",E=>{if(this.host.contains(E.target))return;t.setPointer(null);const L=t.scan.links.findIndex(N=>N.element===E.target);t.point(L);const D=t.scan.links[L]&&Pl(t.scan.links[L]);D?.w&&r.scrollTo({top:Oh(t.scan.holds,D.y-e.clientHeight*.45),behavior:this.reduced?"instant":"smooth"})},{signal:a});const g=E=>{E.key!=="Escape"||E.defaultPrevented||this.fronts.open||(this.panes.inFront?this.panes.release():this.close())};this.host.addEventListener("keydown",g,{signal:a}),window.addEventListener("keydown",E=>E.target!==this.host&&g(E),{signal:a});const w=new ResizeObserver(()=>{const E=`${e.clientWidth} ${e.clientHeight} ${s.height}`;if(E===S)return;const L=!S;S=E;const D=`${e.clientWidth} ${e.clientHeight}`;!L&&D!==y&&this.panes.dispose(),y=D,Na(this.settings).resize(),L||this.again(!0)});let S="",y="";w.observe(e),w.observe(document.body),s.inner?w.observe(s.root):w.observe(document.documentElement),this.grown=w;const _=new MutationObserver(E=>{if(this.moveOn(),this.late(),this.root.dataset.phase==="open"&&!this.waking){const D=performance.now()-this.moved<500;for(const N of E)this.host.contains(N.target)||this.fronts.own(N)||(D&&this.along&&N.type==="attributes"&&N.target!==document.documentElement&&N.target!==document.body&&!this.follows.has(N.target)&&!Wr(N.target)&&jy(N.target)&&this.again(!1,!0),this.hovers.answering&&N.type==="attributes"&&N.target.nodeType===1&&/^(style|class|data-state)$/.test(N.attributeName)&&!this.follows.has(N.target)&&Yw(N.target)&&this.answers(N.target),N.addedNodes.length?this.acts.enter(N.addedNodes):N.attributeName==="style"&&!this.follows.has(N.target)&&this.acts.note(N.target))}const L=E.filter(D=>this.panes.own(D)||this.fronts.own(D)?!1:D.attributeName!=="style"||D.target===document.documentElement?!0:this.host.contains(D.target)||Jp(D.target)||Vi.has(D.target)?!1:ar(D.target)?!0:this.follows.has(D.target)?!1:(a_(D.target)&&this.again(!1,!0),!o_(D.target))).filter(D=>{const N=D.target.nodeType===1?D.target:D.target.parentElement;if(!N||this.host.contains(N)||N===document.documentElement||N===document.body)return!0;const O=D.type==="attributes"&&Op.includes(D.attributeName);return!this.settle(D.type==="childList"?N.firstElementChild??N:N,O)&&!O});L.some(D=>!this.host.contains(D.target)&&!D.target.closest?.("[data-curved-3d-ignore]"))&&this.again(!1,performance.now()-this.went<1200&&L.some(D=>D.type==="childList"))});this.watch=_;const T=()=>{_.observe(document.body,{subtree:!0,childList:!0,characterData:!0,attributes:!0,attributeFilter:["style","class","src","open","hidden","aria-expanded","data-state",...Js()?Op:[]]}),_.observe(document.documentElement,{attributes:!0,attributeFilter:["class","data-theme","data-mode","style"]})};T();let{body:M}=document;const x=new MutationObserver(()=>{if(document.body===M||!document.body)return;w.unobserve(M),{body:M}=document;const{scrollTop:E}=r;M.append(this.host),_.disconnect(),T(),w.observe(M),this.unbar=wh(),s.renew(this.settings.scroller),this.moveOn(),this.acts.enter(M.childNodes),r.scrollTo({top:this.went>performance.now()-200?s.top:E,behavior:"instant"}),r.focus({preventScroll:!0}),this.again(!1,!0)});x.observe(document.documentElement,{childList:!0}),this.observers.push(x);const A=new WeakMap,P=window.setInterval(()=>{for(const E of this.stage.scan?.ops??[]){if(E.kind!=="image"||E.live?.tagName!=="CANVAS"||E.turn||!E.live.isConnected)continue;const L=E.live.getBoundingClientRect().width,D=A.get(E.live)??{was:L,times:0};A.set(E.live,D),!(Math.abs(D.was-L)<4||D.times>3)&&(Object.assign(D,{was:L,times:D.times+1}),this.again(!1,!0))}l_()&&this.again(!1,!0);for(const E of document.getAnimations()){const{effect:L}=E,{target:D,pseudoElement:N}=L??{};tn(E)&&D&&!N&&!this.host.contains(D)&&L.getComputedTiming().iterations!==1/0&&this.settle(D)}},300);for(const E of["transitionrun","transitionend","transitioncancel","animationstart","animationend"])document.addEventListener(E,L=>{this.host.contains(L.target)||ar(L.target)||(this.acts.wake(200),!(L instanceof TransitionEvent&&this.follows.has(L.target)&&/transform|translate|scale|opacity/.test(L.propertyName))&&(L instanceof TransitionEvent&&!/transform|translate|height|opacity|display|filter/.test(L.propertyName)||this.again(!1,!0)))},{signal:a,passive:!0});document.addEventListener("scroll",E=>{const L=E.target;L.nodeType===1&&L!==s.root&&!this.host.contains(L)&&m_(L)&&this.again(!1,!0)},{signal:a,capture:!0,passive:!0}),document.addEventListener("transitionrun",E=>{const L=E.target;E.propertyName==="opacity"&&!this.host.contains(L)&&g_(L)&&this.again(!1,!0)},{signal:a,capture:!0,passive:!0}),document.addEventListener("load",E=>{const{currentSrc:L}=E.target;L&&yr.retry(L)},{signal:a,capture:!0}),M1(()=>this.again(!1,!0)),document.addEventListener("playing",E=>{const L=E.target.parentElement?.querySelector(":scope>img,:scope>picture");if(L&&t.scan.ops.some(D=>D.element&&L.contains(D.element)))for(const D of[250,900])this.waits.push(window.setTimeout(()=>this.again(!1,!0),D));!this.host.contains(E.target)&&!Ri(t.scan.ops).some(D=>D.kind==="image"&&!!D.live&&$d(D.live)===E.target)&&this.again(!1,!0)},{signal:a,capture:!0}),this.observers.push(w,_,{disconnect:()=>clearInterval(P)})}press(e,t,i=null){this.halt(),this.hands=0;const r=this.stage.scan.links[e];if(!r)return t.type==="click"&&this.tap(i?.element??document.body,t,i),this.answer();const{element:s,field:a}=r;if(a&&s.ownerDocument===document){this.close(),this.closed.then(()=>s.focus());return}const{ctrlKey:o,metaKey:l,shiftKey:h,altKey:u,button:c}=t;if(s.ownerDocument!==document){const p=s.closest("a[href]");if(!p)return s.click(),this.answer();const f=document.createElement("a");return f.href=p.href,f.target=p.target,f.rel=p.rel,document.body.append(f),f.dispatchEvent(new MouseEvent("click",{bubbles:!0,cancelable:!0,ctrlKey:o,metaKey:l,shiftKey:h,altKey:u,button:c})),f.remove()}this.tap(i&&s.contains(i.element)?i.element:s,t,i&&s.contains(i.element)?i:null);const d=s.closest("a[href]");this.answer(!!d&&d.origin===location.origin&&d.pathname!==location.pathname)}tap(e,{ctrlKey:t,metaKey:i,shiftKey:r,altKey:s,button:a},o=null){this.fronts.expect(),this.hovers.expect();const{x:l,y:h}=o??kp(e),u={bubbles:!0,cancelable:!0,composed:!0,view:window,detail:1,ctrlKey:t,metaKey:i,shiftKey:r,altKey:s,button:a,clientX:l,clientY:h};if(this.heard)return void e.dispatchEvent(new MouseEvent("click",u));const c={...u,pointerId:1,pointerType:"mouse",isPrimary:!0};e.dispatchEvent(new PointerEvent("pointerdown",{...c,buttons:1})),e.dispatchEvent(new MouseEvent("mousedown",{...u,buttons:1})),e.dispatchEvent(new PointerEvent("pointerup",c)),e.dispatchEvent(new MouseEvent("mouseup",u)),e.dispatchEvent(new MouseEvent("click",u))}holding=null;heard=!1;report(){const{stage:e}=this,{scan:t,cost:i}=e,r={};for(const a of t.solids)r[a.kind]=(r[a.kind]??0)+1;const s=Na(this.settings).missing;return{sheet:{width:t.width,height:t.height,left:t.left},sections:t.sections.map(a=>({name:a.name,at:Math.round(a.y),lines:a.targets.map(o=>[Math.round(o.x),Math.round(o.y)])})),raised:{...r,outlines:t.cuts.length},links:t.links.length,pictures:{blocked:[...yr.blocked]},notes:[...new Set(t.remarks),...s.map(a=>`page not opened: ${a}`)],frame:{average:+(i.total/Math.max(1,i.frames)).toFixed(2),worst:+i.worst.toFixed(1),frames:i.frames,painted:i.tiles}}}proof(e=1){return this.stage.proof(e)}}export{Qw as View,Jw as warm};
